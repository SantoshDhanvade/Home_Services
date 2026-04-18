package backend.HomeServiceProvider.Util;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import java.util.logging.Logger;



@Service
public class EmailService {

    private static final Logger logger = Logger.getLogger(EmailService.class.getName());
    private static final String FROM_EMAIL = "homeservicesprovider80@gmail.com"; 
    @Autowired
    private JavaMailSender mailSender;

    public boolean sendVerificationEmail(String recipientEmail, String userName, String otp) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(FROM_EMAIL);
            message.setTo(recipientEmail);
            message.setText("Dear " + userName + ",\n\n" +
                    "Welcome to Home Service Provider!\n\n" +
                    "Your email verification OTP is: " + otp + "\n\n" +
                    "This OTP is valid for 10 minutes. Please do not share this code with anyone.\n\n" +
                    "If you did not request this email, please ignore it.\n\n" +
                    "Best regards,\n" +
                    "Home Service Provider Team");
            mailSender.send(message);
            logger.info("Verification email sent to: " + recipientEmail);
            return true;
        } catch (Exception e) {
            logger.severe("Failed to send verification email: " + e.getMessage());
            e.printStackTrace();
            return false;
        }
    }

    public boolean sendPasswordResetEmail(String recipientEmail, String userName, String otp) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(FROM_EMAIL);
            message.setTo(recipientEmail);
            message.setSubject("Password Reset - Home Service Provider");
            message.setText("Dear " + userName + ",\n\n" +
                    "We received a request to reset your password.\n\n" +
                    "Your password reset OTP is: " + otp + "\n\n" +
                    "This OTP is valid for 15 minutes. Please do not share this code with anyone.\n\n" +
                    "If you did not request a password reset, please ignore this email and your password will remain unchanged.\n\n" +
                    "Best regards,\n" +
                    "Home Service Provider Team");

            mailSender.send(message);
            logger.info("Password reset email sent to: " + recipientEmail);
            return true;
        } catch (Exception e) {
            logger.severe("Failed to send password reset email: " + e.getMessage());
            e.printStackTrace();
            return false;
        }
    }

    public boolean sendWelcomeEmail(String recipientEmail, String userName) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(FROM_EMAIL);
            message.setTo(recipientEmail);
            message.setSubject("Welcome to Home Service Provider!");
            message.setText("Dear " + userName + ",\n\n" +
                    "Your account has been successfully created and verified!\n\n" +
                    "You can now log in and start using our services.\n\n" +
                    "If you need any assistance, please contact our support team.\n\n" +
                    "Best regards,\n" +
                    "Home Service Provider Team");

            mailSender.send(message);
            logger.info("Welcome email sent to: " + recipientEmail);
            return true;
        } catch (Exception e) {
            logger.severe("Failed to send welcome email: " + e.getMessage());
            e.printStackTrace();
            return false;
        }
    }

    public boolean sendPasswordChangedEmail(String recipientEmail, String userName) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(FROM_EMAIL);
            message.setTo(recipientEmail);
            message.setSubject("Password Changed Successfully - Home Service Provider");
            message.setText("Dear " + userName + ",\n\n" +
                    "Your password has been changed successfully!\n\n" +
                    "If you did not make this change, please contact our support team immediately.\n\n" +
                    "Best regards,\n" +
                    "Home Service Provider Team");

            mailSender.send(message);
            logger.info("Password changed email sent to: " + recipientEmail);
            return true;
        } catch (Exception e) {
            logger.severe("Failed to send password changed email: " + e.getMessage());
            e.printStackTrace();
            return false;
        }
    }
    
}
