# Email Configuration Setup Guide

## Quick Start: Gmail SMTP Setup

### Step 1: Enable 2-Factor Authentication on Gmail
1. Go to https://myaccount.google.com/security
2. Click on "2-Step Verification"
3. Follow the setup wizard to enable 2FA
4. Verify your recovery email and phone number

### Step 2: Generate App Password
1. Go to https://myaccount.google.com/apppasswords
2. Select App: "Mail"
3. Select Device: "Windows Computer" (or your device)
4. Click "Generate"
5. Google will generate a 16-character password
6. **Copy this password - you'll need it next**

### Step 3: Configure Your Email in application.properties

#### Option A: Direct Configuration (Development Only)
Edit `BackEnd/src/main/resources/application.properties`:
```properties
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your_email@gmail.com
spring.mail.password=xxxx xxxx xxxx xxxx
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
spring.mail.properties.mail.smtp.starttls.required=true
```

Replace:
- `your_email@gmail.com` with your actual Gmail address
- `xxxx xxxx xxxx xxxx` with the 16-character App Password (without spaces)

#### Option B: Environment Variables (Production - Recommended)
Create `.env` file in project root:
```bash
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=xxxx xxxx xxxx xxxx
```

Or set as system environment variables.

### Step 4: Update Email From Address
In `Util/EmailService.java`, update the sender email if different from configured username:
```java
message.setFrom("your_configured_email@gmail.com");
```

## Testing Email Configuration

### Method 1: Using Your Application
1. Start Spring Boot server
2. Go to http://localhost:5173/register
3. Fill registration form and submit
4. Check your email for OTP
5. Verify email with OTP

### Method 2: Using Java Test
Create a test file `BackEnd/src/test/java/EmailTest.java`:
```java
import backend.HomeServiceProvider.Util.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.junit.jupiter.api.Test;

@SpringBootTest
public class EmailTest {
    
    @Autowired
    private EmailService emailService;
    
    @Test
    public void testSendEmail() {
        boolean sent = emailService.sendVerificationEmail(
            "your_test_email@gmail.com", 
            "Test User", 
            "123456"
        );
        System.out.println("Email sent: " + sent);
    }
}
```

Run with: `mvn test`

## Troubleshooting Email Issues

### Problem: "Authentication failed"
**Cause**: Wrong password or app password not generated
**Solution**:
1. Verify Gmail App Password is correct (no spaces in password field)
2. Make sure 2FA is enabled
3. Use actual App Password, not Gmail password

### Problem: "Connection timed out"
**Cause**: Firewall blocking SMTP port 587
**Solution**:
1. Check if port 587 is open: `telnet smtp.gmail.com 587`
2. Contact your network admin to open port 587
3. Try alternative SMTP port: 465 (SSL) instead of 587 (TLS)

### Problem: "Emails send but arrive in spam"
**Cause**: Gmail DKIM/SPF not configured
**Solution**:
1. Add SPF record to your domain DNS:
   ```
   v=spf1 include:gmail.com ~all
   ```
2. Enable DKIM in your email provider settings
3. Use a from address that matches the configured email

### Problem: Rate limiting / Too many requests
**Cause**: Sending too many emails quickly
**Solution**:
1. Add delay between email sends
2. Implement queue system for bulk emails
3. Check Gmail account for security alerts

## Alternative Email Providers

### Microsoft/Office365
```properties
spring.mail.host=smtp.office365.com
spring.mail.port=587
spring.mail.username=your_email@outlook.com
spring.mail.password=your_password
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

### SendGrid
```properties
spring.mail.host=smtp.sendgrid.net
spring.mail.port=587
spring.mail.username=apikey
spring.mail.password=SG.xxxxxxxxxxxxxxxxxxxxxx
```

### AWS SES
```properties
spring.mail.host=email-smtp.region.amazonaws.com
spring.mail.port=587
spring.mail.username=your_smtp_username
spring.mail.password=your_smtp_password
```

## Email Customization

### Changing Email Templates
Edit email content in `Util/EmailService.java`:

#### Verification Email Template
```java
message.setText("Dear " + userName + ",\n\n" +
        "Welcome to Home Service Provider!\n\n" +
        "Your email verification OTP is: " + otp + "\n\n" +
        "This OTP is valid for 10 minutes.\n\n" +
        "Best regards,\n" +
        "Home Service Provider Team");
```

Customize:
- Greeting message
- OTP format
- Company branding
- Additional instructions

### HTML Emails (Advanced)
For HTML formatted emails, use `MimeMessage`:

```java
MimeMessage mimeMessage = mailSender.createMimeMessage();
MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true);
helper.setFrom("noreply@homeservice.com");
helper.setTo(recipientEmail);
helper.setSubject("Email Verification");
helper.setText("<html><body>" +
    "<h2>Welcome!</h2>" +
    "<p>Your OTP: <strong>" + otp + "</strong></p>" +
    "</body></html>", true);
mailSender.send(mimeMessage);
```

## Security Best Practices

1. **Never hardcode credentials**
   - Always use environment variables
   - Use `.gitignore` to exclude config files with secrets

2. **Use App Passwords instead of Account Passwords**
   - More secure for third-party apps
   - Can be revoked individually
   - Limits damage if compromised

3. **Enable SMTP TLS**
   - Encrypts email transmission
   - Should always be enabled

4. **Monitor Email Logs**
   - Check server logs for delivery issues
   - Monitor for abuse/spam sent from your account
   - Set up Gmail security alerts

5. **Rate Limiting**
   - Implement cooldown between resends
   - Prevent abuse of OTP sending

## Configuration for Docker/Kubernetes

If deploying in Docker, pass environment variables:

```dockerfile
ENV MAIL_USERNAME=${MAIL_USERNAME}
ENV MAIL_PASSWORD=${MAIL_PASSWORD}
```

Run with:
```bash
docker run -e MAIL_USERNAME=your_email@gmail.com \
           -e MAIL_PASSWORD=xxxx_xxxx_xxxx_xxxx \
           your_app:latest
```

## Monitoring & Logging

### Check Email Sending in Logs
Look for lines like:
```
INFO: Verification email sent to: user@example.com
INFO: Password reset email sent to: user@example.com
```

### Enable Debug Logging
Add to `application.properties`:
```properties
logging.level.org.springframework.mail=DEBUG
logging.level.org.springframework.mail.javamail=DEBUG
```

This will show detailed SMTP communication logs.

## Contact Support
If you face issues:
1. Check the logs in `target/logs/` directory
2. Verify email configuration with test script
3. Check Gmail account for security alerts
4. Ensure port 587 is not blocked by firewall
