package backend.HomeServiceProvider.PostGet;

import backend.HomeServiceProvider.DataBaseHandle.SQLiteHandler;
import backend.HomeServiceProvider.Util.EmailService;
import backend.HomeServiceProvider.Util.OTPService;
import com.google.gson.Gson;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.*;

@RestController
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:5174", "http://localhost:5175" })
public class ApiControll {

    @Autowired
    private SQLiteHandler db;

    @Autowired
    private EmailService emailService;

    @Autowired
    private OTPService otpService;

    private String saveFile(MultipartFile file, String folder) {
        if (file == null || file.isEmpty()) return null;
        try {
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path uploadPath = Paths.get("Uploads/" + folder);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            return "http://localhost:8080/uploads/" + folder + "/" + fileName;
        } catch (IOException e) {
            e.printStackTrace();
            return null;
        }
    }

    private void deleteFileFromUrl(String url) {
        if (url == null || !url.contains("/uploads/")) return;
        try {
            String subPath = url.substring(url.lastIndexOf("uploads/") + 8);
            Path path = Paths.get("Uploads/" + subPath);
            Files.deleteIfExists(path);
        } catch (Exception e) { }
    }

    // ================= AUTH =================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> creds) {
        try {
            String role = creds.get("role");
            String email = creds.get("username");
            String password = creds.get("password");

            Map<String, Object> user;
            if ("Customer".equalsIgnoreCase(role)) user = db.login("customer", email, password);
            else user = db.login("provider", email, password);

            if (user != null) {
                if ("Provider".equalsIgnoreCase(role)) {
                    if (!db.isEmailVerified(email)) {
                        return ResponseEntity.status(403).body("{\"error\": \"Email not verified. Please verify your email first.\", \"email\": \"" + email + "\"}");
                    }
                }

                Object suspendedObj = user.get("suspended");
                boolean isSuspended = false;
                if (suspendedObj != null) {
                    if (suspendedObj instanceof Integer) isSuspended = ((Integer) suspendedObj) == 1;
                    if (suspendedObj instanceof Boolean) isSuspended = (Boolean) suspendedObj;
                }
                if (isSuspended) return ResponseEntity.status(403).body("{\"error\": \"Account Suspended by Admin.\"}");
                return ResponseEntity.ok(user);
            }
            return ResponseEntity.status(401).body("{\"error\": \"Invalid Credentials\"}");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("{\"error\": \"Login Error: " + e.getMessage() + "\"}");
        }
    }

    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@RequestBody Map<String, String> payload) {
        return ResponseEntity.ok("{\"message\": \"Password reset link sent (Mock).\"}");
    }

    // ================= EMAIL VERIFICATION & OTP =================
    @PostMapping("/verify-email")
    public ResponseEntity<String> verifyEmail(@RequestBody Map<String, String> payload) {
        try {
            String email = payload.get("email");
            String otp = payload.get("otp");

            if (email == null || otp == null) {
                return ResponseEntity.badRequest().body("{\"error\": \"Email and OTP are required\"}");
            }

            // Verify the OTP
            if (!otpService.verifyVerificationOTP(email, otp)) {
                return ResponseEntity.status(401).body("{\"error\": \"Invalid or expired OTP\"}");
            }

            // Get the stored user data
            Map<String, Object> verificationData = db.getUnverifiedEmailData(email);
            if (verificationData == null) {
                return ResponseEntity.status(400).body("{\"error\": \"No pending verification for this email\"}");
            }

            String role = (String) verificationData.get("role");
            String userData = (String) verificationData.get("user_data");

            // Parse user data and save to appropriate table
            Gson gson = new Gson();
            @SuppressWarnings("unchecked")
            Map<String, Object> userDataMap = gson.fromJson(userData, Map.class);

            if ("provider".equalsIgnoreCase(role)) {
                db.saveProvider(
                        (String) userDataMap.get("name"),
                        (String) userDataMap.get("email"),
                        (String) userDataMap.get("phone"),
                        (String) userDataMap.get("username"),
                        (String) userDataMap.get("password"),
                        (String) userDataMap.get("state"),
                        (String) userDataMap.get("district"),
                        (String) userDataMap.get("taluka"),
                        (String) userDataMap.get("services"),
                        (String) userDataMap.get("image"),
                        (String) userDataMap.get("shortDescription"),
                        (String) userDataMap.get("description"),
                        (String) userDataMap.get("experience"),
                        (String) userDataMap.get("education"),
                        (String) userDataMap.get("responseTime"),
                        (String) userDataMap.get("availability")
                );
            } else if ("customer".equalsIgnoreCase(role)) {
                db.saveCustomer(
                        (String) userDataMap.get("name"),
                        (String) userDataMap.get("email"),
                        (String) userDataMap.get("phone"),
                        (String) userDataMap.get("password"),
                        (String) userDataMap.get("state"),
                        (String) userDataMap.get("district"),
                        (String) userDataMap.get("taluka"),
                        (String) userDataMap.get("image")
                );
            } else {
                return ResponseEntity.status(400).body("{\"error\": \"Invalid role\"}");
            }

            // Mark email as verified
            db.markEmailAsVerified(email);
            
            // Send welcome email
            String userName = (String) userDataMap.get("name");
            emailService.sendWelcomeEmail(email, userName);

            return ResponseEntity.ok("{\"message\": \"Email verified successfully! You can now login.\"}");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("{\"error\": \"Verification failed: " + e.getMessage() + "\"}");
        }
    }

    @PostMapping("/resend-verification-otp")
    public ResponseEntity<String> resendVerificationOTP(@RequestBody Map<String, String> payload) {
        try {
            String email = payload.get("email");
            if (email == null) {
                return ResponseEntity.badRequest().body("{\"error\": \"Email is required\"}");
            }

            Map<String, Object> verificationData = db.getUnverifiedEmailData(email);
            if (verificationData == null) {
                return ResponseEntity.status(400).body("{\"error\": \"No pending verification for this email\"}");
            }

            String userData = (String) verificationData.get("user_data");
            Gson gson = new Gson();
            @SuppressWarnings("unchecked")
            Map<String, Object> userDataMap = gson.fromJson(userData, Map.class);

            // Generate and send new OTP
            String otp = otpService.generateOTP();
            otpService.storeVerificationOTP(email, otp);
            
            String userName = (String) userDataMap.get("name");
            boolean emailSent = emailService.sendVerificationEmail(email, userName, otp);
            
            if (!emailSent) {
                return ResponseEntity.status(500).body("{\"error\": \"Failed to send OTP\"}");
            }

            return ResponseEntity.ok("{\"message\": \"New OTP sent to your email\"}");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("{\"error\": \"Resend failed: " + e.getMessage() + "\"}");
        }
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(@RequestBody Map<String, String> payload) {
        try {
            String email = payload.get("email");
            if (email == null) {
                return ResponseEntity.badRequest().body("{\"error\": \"Email is required\"}");
            }

            // Check if email exists in either provider or customer table
            Map<String, Object> providerUser = db.getUserByEmail("provider", email);
            Map<String, Object> customerUser = db.getUserByEmail("customer", email);

            String role = null;
            String userName = null;

            if (providerUser != null) {
                role = "provider";
                userName = (String) providerUser.get("name");
            } else if (customerUser != null) {
                role = "customer";
                userName = (String) customerUser.get("name");
            } else {
                return ResponseEntity.status(404).body("{\"error\": \"Email not found\"}");
            }

            // Store password reset request
            db.storePasswordResetRequest(email, role);

            // Generate and send OTP
            String otp = otpService.generateOTP();
            otpService.storePasswordResetOTP(email, otp);
            
            boolean emailSent = emailService.sendPasswordResetEmail(email, userName, otp);
            
            if (!emailSent) {
                return ResponseEntity.status(500).body("{\"error\": \"Failed to send reset email\"}");
            }

            return ResponseEntity.ok("{\"message\": \"Password reset OTP sent to your email\"}");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("{\"error\": \"Forgot password failed: " + e.getMessage() + "\"}");
        }
    }

    @PostMapping("/reset-password-with-otp")
    public ResponseEntity<String> resetPasswordWithOTP(@RequestBody Map<String, String> payload) {
        try {
            String email = payload.get("email");
            String otp = payload.get("otp");
            String newPassword = payload.get("newPassword");

            if (email == null || otp == null || newPassword == null) {
                return ResponseEntity.badRequest().body("{\"error\": \"Email, OTP, and new password are required\"}");
            }

            // Verify OTP
            if (!otpService.verifyPasswordResetOTP(email, otp)) {
                return ResponseEntity.status(401).body("{\"error\": \"Invalid or expired OTP\"}");
            }

            // Check if email exists
            Map<String, Object> providerUser = db.getUserByEmail("provider", email);
            Map<String, Object> customerUser = db.getUserByEmail("customer", email);

            String userName = null;

            if (providerUser != null) {
                Long userId = ((Number) providerUser.get("id")).longValue();
                db.updateProviderPassword(userId, newPassword);
                userName = (String) providerUser.get("name");
            } else if (customerUser != null) {
                Long userId = ((Number) customerUser.get("id")).longValue();
                db.updateCustomerPassword(userId, newPassword);
                userName = (String) customerUser.get("name");
            } else {
                return ResponseEntity.status(404).body("{\"error\": \"Email not found\"}");
            }

            // Mark password reset as used
            db.markPasswordResetAsUsed(email);
            
            // Send confirmation email
            emailService.sendPasswordChangedEmail(email, userName);

            return ResponseEntity.ok("{\"message\": \"Password reset successful! You can now login with your new password.\"}");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("{\"error\": \"Password reset failed: " + e.getMessage() + "\"}");
        }
    }

    // ================= PROVIDERS =================
    @GetMapping("/providers")
    public List<Map<String, Object>> getProviders() { return db.getActiveProviders(); }

    @GetMapping("/providers/{id}")
    public ResponseEntity<Map<String, Object>> getProviderById(@PathVariable Long id) {
        Map<String, Object> res = db.getById("provider", id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PostMapping("/providers")
    public ResponseEntity<String> registerProvider(
            @RequestParam("name") String name, @RequestParam("email") String email, @RequestParam("phone") String phone,
            @RequestParam("username") String username, @RequestParam("password") String password,
            @RequestParam("state") String state, @RequestParam("district") String district, @RequestParam("taluka") String taluka,
            @RequestParam("services") String services,
            @RequestParam(value = "shortDescription", required = false) String shortDescription,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam(value = "experience", required = false) String experience,
            @RequestParam(value = "education", required = false) String education,
            @RequestParam(value = "responseTime", required = false) String responseTime,
            @RequestParam(value = "availability", required = false) String availability,
            @RequestParam(value = "image", required = false) MultipartFile image
    ) {
        try {
            // Check if email already exists
            if (db.getUserByEmail("provider", email) != null) {
                return ResponseEntity.status(409).body("{\"error\": \"Email already registered\"}");
            }

            // Store provider data for verification
            Map<String, Object> providerData = new HashMap<>();
            providerData.put("name", name);
            providerData.put("email", email);
            providerData.put("phone", phone);
            providerData.put("username", username);
            providerData.put("password", password);
            providerData.put("state", state);
            providerData.put("district", district);
            providerData.put("taluka", taluka);
            providerData.put("services", services);
            providerData.put("shortDescription", shortDescription);
            providerData.put("description", description);
            providerData.put("experience", experience);
            providerData.put("education", education);
            providerData.put("responseTime", responseTime);
            providerData.put("availability", availability);
            if (image != null) {
                String imgUrl = saveFile(image, "Provider");
                providerData.put("image", imgUrl);
            }

            // Store verification data
            Gson gson = new Gson();
            String userData = gson.toJson(providerData);
            db.storeEmailVerification(email, "provider", userData);

            // Generate and send OTP
            String otp = otpService.generateOTP();
            otpService.storeVerificationOTP(email, otp);
            
            boolean emailSent = emailService.sendVerificationEmail(email, name, otp);
            if (!emailSent) {
                return ResponseEntity.status(500).body("{\"error\": \"Failed to send verification email\"}");
            }

            return ResponseEntity.ok("{\"message\": \"Verification OTP sent to your email\", \"email\": \"" + email + "\", \"required\": \"Please verify email with OTP\"}");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("{\"error\": \"Registration Failed: " + e.getMessage() + "\"}");
        }
    }

    // @PostMapping("/providers")
    // public ResponseEntity<String> registerProvider(
    //         @RequestParam("name") String name, @RequestParam("email") String email, @RequestParam("phone") String phone,
    //         @RequestParam("username") String username, @RequestParam("password") String password,
    //         @RequestParam("state") String state, @RequestParam("district") String district, @RequestParam("taluka") String taluka,
    //         @RequestParam("services") String services,
    //         @RequestParam(value = "shortDescription", required = false) String shortDescription,
    //         @RequestParam(value = "description", required = false) String description,
    //         @RequestParam(value = "experience", required = false) String experience,
    //         @RequestParam(value = "education", required = false) String education,
    //         @RequestParam(value = "responseTime", required = false) String responseTime,
    //         @RequestParam(value = "availability", required = false) String availability,
    //         @RequestParam(value = "image", required = false) MultipartFile image
    // ) {
    //     try {
    //         // Check if email already exists
    //         if (db.getUserByEmail("provider", email) != null) {
    //             return ResponseEntity.status(409).body("{\"error\": \"Email already registered\"}");
    //         }

    //         String imgUrl = null;
    //         if (image != null) {
    //             imgUrl = saveFile(image, "Provider");
    //         }
            
    //         db.saveProvider(name, email, phone, username, password, state, district, taluka, services, imgUrl, shortDescription, description, experience, education, responseTime, availability);
            
    //         db.storeEmailVerification(email, "provider", "");
    //         db.markEmailAsVerified(email);

    //         return ResponseEntity.ok("{\"message\": \"Provider inserted directly via terminal!\", \"email\": \"" + email + "\"}");

    //     } catch (Exception e) {
    //         e.printStackTrace();
    //         return ResponseEntity.internalServerError().body("{\"error\": \"Registration Failed: " + e.getMessage() + "\"}");
    //     }
    // }

    @PutMapping("/providers/{id}/details")
    public ResponseEntity<String> updateProviderDetails(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        try {
            db.updateProviderDetails(id,
                    payload.get("shortDescription"), payload.get("description"),
                    payload.get("experience"), payload.get("education"),
                    payload.get("responseTime"), payload.get("availability"));
            return ResponseEntity.ok("{\"message\": \"Details Updated\"}");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("{\"error\": \"Update Failed: " + e.getMessage() + "\"}");
        }
    }

    @PutMapping("/providers/{id}/profile")
    public ResponseEntity<String> updateProviderProfile(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        try {
            db.updateProviderProfile(id, payload.get("name"), payload.get("phone"), payload.get("state"), payload.get("district"), payload.get("taluka"));
            return ResponseEntity.ok("{\"message\": \"Profile Updated\"}");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("{\"error\": \"Update Failed: " + e.getMessage() + "\"}");
        }
    }

    @PutMapping("/providers/{id}/status")
    public ResponseEntity<String> toggleProviderStatus(@PathVariable Long id, @RequestBody Map<String, Boolean> payload) {
        db.updateProviderVisibility(id, payload.get("active"));
        return ResponseEntity.ok("{\"message\": \"Status Updated\"}");
    }

    @DeleteMapping("/providers/{id}")
    public ResponseEntity<String> deleteProvider(@PathVariable Long id) {
        try {
            Map<String, Object> provider = db.getById("provider", id);
            if (provider != null) {
                deleteFileFromUrl((String) provider.get("image"));
                List<Map<String, Object>> reviews = db.getReviewsForProvider(id);
                for (Map<String, Object> r : reviews) {
                    // Check if images list exists before iterating
                    if (r.get("images") instanceof List) {
                        List<String> imgs = (List<String>) r.get("images");
                        if (imgs != null) for(String imgUrl : imgs) deleteFileFromUrl(imgUrl);
                    }
                }
                db.deleteReviewsByProviderId(id);
                db.delete("provider", id);
            }
            return ResponseEntity.ok("{\"message\": \"Deleted\"}");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("{\"error\": \"Delete Failed: " + e.getMessage() + "\"}");
        }
    }

    // ================= CUSTOMERS =================
    @GetMapping("/customers/{id}")
    public ResponseEntity<Map<String, Object>> getCustomerById(@PathVariable Long id) {
        Map<String, Object> res = db.getById("customer", id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PostMapping("/customers")
    public ResponseEntity<String> registerCustomer(
            @RequestParam("name") String name, @RequestParam("email") String email, @RequestParam("phone") String phone,
            @RequestParam("password") String password, @RequestParam("state") String state, @RequestParam("district") String district,
            @RequestParam("taluka") String taluka, @RequestParam(value = "image", required = false) MultipartFile image
    ) {
        try {
            // Check if email already exists
            if (db.getUserByEmail("customer", email) != null) {
                return ResponseEntity.status(409).body("{\"error\": \"Email already registered\"}");
            }

            // Create customer account immediately (no email verification needed)
            String imgUrl = saveFile(image, "Customer");
            db.saveCustomer(name, email, phone, password, state, district, taluka, imgUrl);
            
            // Mark email as verified since customer doesn't need verification
            db.storeEmailVerification(email, "customer", "");
            db.markEmailAsVerified(email);
            
            return ResponseEntity.ok("{\"message\": \"Customer Registered Successfully! You can now login.\", \"email\": \"" + email + "\"}");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("{\"error\": \"Registration Failed: " + e.getMessage() + "\"}");
        }
    }

    @PutMapping("/customers/{id}/profile")
    public ResponseEntity<String> updateCustomerProfile(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        try {
            db.updateCustomerProfile(id, payload.get("name"), payload.get("phone"), payload.get("state"), payload.get("district"), payload.get("taluka"));
            return ResponseEntity.ok("{\"message\": \"Profile Updated\"}");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("{\"error\": \"Update Failed: " + e.getMessage() + "\"}");
        }
    }

    @GetMapping("/customers/{id}/bookings")
    public List<Map<String, Object>> getCustomerBookings(@PathVariable Long id) { return db.getBookingsForCustomer(id); }

    @GetMapping("/customers/{id}/reviews")
    public List<Map<String, Object>> getCustomerReviews(@PathVariable Long id) { return db.getReviewsByCustomer(id); }

    @PutMapping("/customers/{id}/password")
    public ResponseEntity<String> changeCustomerPassword(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        db.updateCustomerPassword(id, payload.get("password"));
        return ResponseEntity.ok("{\"message\": \"Password Updated\"}");
    }

    @DeleteMapping("/customers/{id}")
    public ResponseEntity<String> deleteCustomer(@PathVariable Long id) {
        Map<String, Object> customer = db.getById("customer", id);
        if (customer != null) {
            deleteFileFromUrl((String) customer.get("image"));
            db.delete("customer", id);
        }
        return ResponseEntity.ok("{\"message\": \"Deleted\"}");
    }

    // ================= BOOKINGS =================
    @GetMapping("/providers/{id}/bookings")
    public List<Map<String, Object>> getProviderBookings(@PathVariable Long id) { return db.getBookingsForProvider(id); }

    @GetMapping("/bookings/{id}")
    public ResponseEntity<Map<String, Object>> getBookingById(@PathVariable Long id) {
        Map<String, Object> res = db.getById("booking", id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PostMapping("/providers/{id}/bookings")
    public ResponseEntity<String> createBooking(@PathVariable Long id, @RequestBody Map<String, Object> data) {
        try {
            Long custId = Long.valueOf(data.get("customerId").toString());
            db.saveBooking(id, custId, (String)data.get("customerName"), (String)data.get("service"), (String)data.get("date"), (String)data.get("notes"));
            return ResponseEntity.ok("{\"message\": \"Booked Successfully\"}");
        } catch (Exception e) { return ResponseEntity.internalServerError().body("{\"error\": \"Booking Failed\"}"); }
    }

    @PutMapping("/bookings/{id}/status")
    public ResponseEntity<String> updateBookingStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        db.updateBookingStatus(id, payload.get("status"));
        return ResponseEntity.ok("{\"message\": \"Updated\"}");
    }

    // ================= REVIEWS =================
    @GetMapping("/providers/{id}/reviews")
    public List<Map<String, Object>> getReviews(@PathVariable Long id) { return db.getReviewsForProvider(id); }

    @PostMapping("/providers/{id}/reviews")
    public ResponseEntity<String> postReview(
            @PathVariable Long id,
            @RequestParam("user") String user, @RequestParam("userId") Long userId, @RequestParam("rating") Integer rating,
            @RequestParam("feedback") String feedback, @RequestParam(value = "image", required = false) MultipartFile image
    ) {
        List<String> imgUrls = new ArrayList<>();
        if (image != null) {
            String url = saveFile(image, "Review");
            if(url != null) imgUrls.add(url);
        }
        db.saveReview(id, userId, user, rating, feedback, imgUrls);
        return ResponseEntity.ok("{\"message\": \"Review Posted\"}");
    }

    @DeleteMapping("/reviews/{id}")
    public ResponseEntity<String> deleteReview(@PathVariable Long id) {
        Map<String, Object> review = db.getById("review", id);
        if (review != null) {
            deleteFileFromUrl((String) review.get("image"));
            db.delete("review", id);
        }
        return ResponseEntity.ok("{\"message\": \"Review Deleted\"}");
    }

    @PostMapping("/feedback")
    public ResponseEntity<String> postAppFeedback(@RequestBody Map<String, Object> data) {
        db.saveFeedback((String)data.get("user"), (String)data.get("role"), Integer.parseInt(data.get("rating").toString()), (String)data.get("feedback"));
        return ResponseEntity.ok("{\"message\": \"Feedback Received\"}");
    }
}