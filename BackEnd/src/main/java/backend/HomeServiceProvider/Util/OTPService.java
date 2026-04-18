package backend.HomeServiceProvider.Util;

import org.springframework.stereotype.Service;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.logging.Logger;

@Service
public class OTPService {

    private static final Logger logger = Logger.getLogger(OTPService.class.getName());
    
    private static final int OTP_LENGTH = 6;
    private static final long VERIFICATION_OTP_EXPIRY = 10 * 60 * 1000; // 10 minutes
    private static final long PASSWORD_RESET_OTP_EXPIRY = 15 * 60 * 1000; // 15 minutes

    private final Map<String, Map<String, Object>> verificationOTPs = new ConcurrentHashMap<>();
    private final Map<String, Map<String, Object>> passwordResetOTPs = new ConcurrentHashMap<>();

    public String generateOTP() {
        Random random = new Random();
        int otp = 100000 + random.nextInt(900000);
        return String.valueOf(otp);
    }

    public void storeVerificationOTP(String email, String otp) {
        Map<String, Object> otpData = new HashMap<>();
        otpData.put("otp", otp);
        otpData.put("expiryTime", System.currentTimeMillis() + VERIFICATION_OTP_EXPIRY);
        verificationOTPs.put(email, otpData);
        logger.info("Verification OTP stored for email: " + email);
    }

    public void storePasswordResetOTP(String email, String otp) {
        Map<String, Object> otpData = new HashMap<>();
        otpData.put("otp", otp);
        otpData.put("expiryTime", System.currentTimeMillis() + PASSWORD_RESET_OTP_EXPIRY);
        passwordResetOTPs.put(email, otpData);
        logger.info("Password reset OTP stored for email: " + email);
    }

    public boolean verifyVerificationOTP(String email, String otp) {
        if (!verificationOTPs.containsKey(email)) {
            logger.warning("No verification OTP found for email: " + email);
            return false;
        }

        Map<String, Object> otpData = verificationOTPs.get(email);
        String storedOtp = (String) otpData.get("otp");
        long expiryTime = (long) otpData.get("expiryTime");

        if (System.currentTimeMillis() > expiryTime) {
            verificationOTPs.remove(email);
            logger.warning("Verification OTP expired for email: " + email);
            return false;
        }

        if (storedOtp.equals(otp)) {
            verificationOTPs.remove(email);
            logger.info("Verification OTP verified successfully for email: " + email);
            return true;
        }

        logger.warning("Invalid verification OTP for email: " + email);
        return false;
    }

    public boolean verifyPasswordResetOTP(String email, String otp) {
        if (!passwordResetOTPs.containsKey(email)) {
            logger.warning("No password reset OTP found for email: " + email);
            return false;
        }

        Map<String, Object> otpData = passwordResetOTPs.get(email);
        String storedOtp = (String) otpData.get("otp");
        long expiryTime = (long) otpData.get("expiryTime");

        if (System.currentTimeMillis() > expiryTime) {
            passwordResetOTPs.remove(email);
            logger.warning("Password reset OTP expired for email: " + email);
            return false;
        }

        if (storedOtp.equals(otp)) {
            passwordResetOTPs.remove(email);
            logger.info("Password reset OTP verified successfully for email: " + email);
            return true;
        }

        logger.warning("Invalid password reset OTP for email: " + email);
        return false;
    }

    public boolean hasVerificationOTP(String email) {
        return verificationOTPs.containsKey(email);
    }

    public boolean hasPasswordResetOTP(String email) {
        return passwordResetOTPs.containsKey(email);
    }

    public void removeVerificationOTP(String email) {
        verificationOTPs.remove(email);
    }

    public void removePasswordResetOTP(String email) {
        passwordResetOTPs.remove(email);
    }
}
