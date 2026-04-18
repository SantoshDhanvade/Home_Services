package backend.HomeServiceProvider.PostGet;

import backend.HomeServiceProvider.DataBaseHandle.SQLiteHandler;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.nio.file.*;
import java.util.*;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:5174", "http://localhost:5175" })
public class AdminApiControll {

    @Autowired
    private SQLiteHandler db;

    private boolean isTrue(Object value) {
        if (value == null) return false;
        if (value instanceof Boolean) return (Boolean) value;
        if (value instanceof Integer) return ((Integer) value) == 1;
        return false;
    }

    private Long getLongId(Object idObj) {
        if (idObj instanceof Integer) return ((Integer) idObj).longValue();
        if (idObj instanceof Long) return (Long) idObj;
        return null;
    }

    private void deleteFileFromUrl(String url) {
        if (url == null || !url.contains("/uploads/")) return;
        try {
            String subPath = url.substring(url.lastIndexOf("uploads/") + 8);
            Path path = Paths.get("Uploads/" + subPath);
            Files.deleteIfExists(path);
            System.out.println("Admin deleted file: " + path.toString());
        } catch (Exception e) {
            System.err.println("Failed to delete file: " + e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> adminLogin(@RequestBody Map<String, String> creds) {
        Map<String, Object> admin = db.login("admin", creds.get("userId"), creds.get("password"));
        return admin != null ? ResponseEntity.ok(admin) : ResponseEntity.status(401).body(Map.of("error", "Invalid Credentials"));
    }

    @GetMapping("/customers")
    public List<Map<String, Object>> getAllCustomers() { return db.getAll("customer"); }

    @PostMapping("/customers/{id}/suspend")
    public ResponseEntity<Map<String, Object>> suspendCustomer(@PathVariable Long id) {
        Map<String, Object> customer = db.getById("customer", id);
        if (customer == null) return ResponseEntity.notFound().build();

        boolean currentStatus = isTrue(customer.get("suspended"));
        boolean newStatus = !currentStatus;

        db.updateCustomerSuspension(id, newStatus);
        return ResponseEntity.ok(Map.of("message", newStatus ? "Suspended" : "Active", "suspended", newStatus));
    }

    @PostMapping("/customers/{id}/delete")
    public ResponseEntity<Map<String, String>> deleteCustomer(@PathVariable Long id) {
        Map<String, Object> customer = db.getById("customer", id);
        if (customer != null) {
            // 1. Delete Customer Profile Image
            deleteFileFromUrl((String) customer.get("image"));

            List<Map<String, Object>> reviews = db.getReviewsByCustomer(id);
            for (Map<String, Object> r : reviews) {
                deleteFileFromUrl((String) r.get("image"));
                Long rId = getLongId(r.get("id"));
                if (rId != null) db.delete("review", rId);
            }

            List<Map<String, Object>> bookings = db.getBookingsForCustomer(id);
            for (Map<String, Object> b : bookings) {
                Long bId = getLongId(b.get("id"));
                if (bId != null) db.delete("booking", bId);
            }

            db.delete("customer", id);
        }
        return ResponseEntity.ok(Map.of("message", "Customer and associated data Deleted"));
    }

    @GetMapping("/providers")
    public List<Map<String, Object>> getAllProviders() { return db.getAll("provider"); }

    @PostMapping("/providers/{id}/suspend")
    public ResponseEntity<Map<String, Object>> suspendProvider(@PathVariable Long id) {
        Map<String, Object> provider = db.getById("provider", id);
        if (provider == null) return ResponseEntity.notFound().build();

        boolean currentStatus = isTrue(provider.get("suspended"));
        boolean newStatus = !currentStatus;

        db.updateProviderSuspension(id, newStatus);
        return ResponseEntity.ok(Map.of("message", newStatus ? "Suspended" : "Active", "suspended", newStatus));
    }

    @PostMapping("/providers/{id}/delete")
    public ResponseEntity<Map<String, String>> deleteProvider(@PathVariable Long id) {
        Map<String, Object> provider = db.getById("provider", id);
        if (provider != null) {
            deleteFileFromUrl((String) provider.get("image"));

            List<Map<String, Object>> reviews = db.getReviewsForProvider(id);
            for (Map<String, Object> r : reviews) {
                deleteFileFromUrl((String) r.get("image"));
            }

            db.deleteReviewsByProviderId(id);

            List<Map<String, Object>> bookings = db.getBookingsForProvider(id);
            for (Map<String, Object> b : bookings) {
                Long bId = getLongId(b.get("id"));
                if (bId != null) db.delete("booking", bId);
            }

            db.delete("provider", id);
        }
        return ResponseEntity.ok(Map.of("message", "Provider and associated data Deleted"));
    }

    @GetMapping("/feedbacks")
    public List<Map<String, Object>> getAllFeedbacks() { return db.getAll("feedback"); }

    @PostMapping("/feedbacks/{id}/solve")
    public ResponseEntity<Map<String, String>> solveFeedback(@PathVariable Long id) {
        db.solveFeedback(id);
        return ResponseEntity.ok(Map.of("message", "Feedback Solved"));
    }
}