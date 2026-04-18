# Quick Start: Email Configuration in 5 Minutes

## ⚡ QUICKEST WAY TO SET UP EMAIL

### Step 1: Get Gmail App Password (2 minutes)
1. Go to https://myaccount.google.com/apppasswords
2. **If you don't have 2FA enabled:**
   - Go to https://myaccount.google.com/security
   - Click "2-Step Verification" and complete setup
   - Then return to app passwords step
3. Select: App = "Mail", Device = "Windows Computer"
4. Click "Generate"
5. Copy the 16-character password: `xxxx xxxx xxxx xxxx`

### Step 2: Update application.properties (2 minutes)
File: `BackEnd/src/main/resources/application.properties`

Add these lines at the end:
```properties
# Email Configuration (Gmail/SMTP)
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=YOUR_GMAIL_ADDRESS@gmail.com
spring.mail.password=xxxx xxxx xxxx xxxx
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
spring.mail.properties.mail.smtp.starttls.required=true
spring.mail.properties.mail.smtp.connectiontimeout=5000
spring.mail.properties.mail.smtp.timeout=5000
spring.mail.properties.mail.smtp.writetimeout=5000
```

Replace:
- `YOUR_GMAIL_ADDRESS` with your Gmail email (e.g., john.doe@gmail.com)
- `xxxx xxxx xxxx xxxx` with the 16-character App Password you copied

### Step 3: Build & Run (1 minute)
```bash
cd BackEnd
mvn clean install
mvn spring-boot:run
```

### Step 4: Test Registration (Optional)
1. Open http://localhost:5173/register
2. Fill form and register
3. Check your email (including spam folder) for OTP
4. Enter OTP to verify

✅ **Done!** Email verification is now working.

---

## Example Configuration

```properties
# Real example:
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=john.doe@gmail.com
spring.mail.password=gwma afpk szmn ijcl
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
spring.mail.properties.mail.smtp.starttls.required=true
```

## Common Issues & Fixes

### ❌ "Authentication failed: 534, 5.7.8"
**Cause:** Gmail blocked the attempt  
**Fix:**
1. Go to https://myaccount.google.com/security
2. Scroll down to "Less secure app access"
3. Turn it ON (if available)
4. OR use fresh App Password

### ❌ "Connection timed out"
**Cause:** Firewall blocking port 587  
**Fix:**
1. Try different port in config: `port=465` + `mail.smtp.socketFactory.port=465`
2. Check with IT if port 587 is blocked
3. Use VPN if on corporate network

### ❌ "Invalid email from address"
**Cause:** Code trying to send from different email  
**Fix:** Check `EmailService.java` line with:
```java
message.setFrom("homeservice.provider@gmail.com");
```
Make sure this matches `spring.mail.username`

### ❌ "Email sent but not received"
**Cause:** Emails going to spam folder  
**Fix:**
1. Check spam/junk folder first
2. If using test email: Add to contacts first
3. Gmail may briefly throttle test emails

---

## Environment Variables (Safer for Production)

Instead of putting password in application.properties:

### Option A: Linux/Mac
```bash
export MAIL_USERNAME=your_email@gmail.com
export MAIL_PASSWORD=xxxx xxxx xxxx xxxx

# Then run:
mvn spring-boot:run
```

### Option B: Windows Batch
```batch
set MAIL_USERNAME=your_email@gmail.com
set MAIL_PASSWORD=xxxx xxxx xxxx xxxx

mvn spring-boot:run
```

### Option C: Windows PowerShell
```powershell
$env:MAIL_USERNAME='your_email@gmail.com'
$env:MAIL_PASSWORD='xxxx xxxx xxxx xxxx'

mvn spring-boot:run
```

### Option D: In Code (AppConfig.java)
```java
@Value("${MAIL_USERNAME:fallback@gmail.com}")
private String mailUsername;
```

---

## Verify Email Configuration Works

### Test 1: Spring Boot Startup Log
When you run `mvn spring-boot:run`, look for:
```
...
Initializing Mail properties
mail.smtp.host: smtp.gmail.com
mail.smtp.port: 587
...
Started HomeServiceProviderApplication in X.XXX seconds
```

✅ If you see this = Configuration is correct

### Test 2: Check Database Auto-Created
Look for tables created:
```
Created table: email_verification
Created table: password_reset_request
```

### Test 3: Simple Email Send Test
Create file `BackEnd/src/test/java/EmailTest.java`:
```java
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.junit.jupiter.api.Test;
import backend.HomeServiceProvider.Util.EmailService;

@SpringBootTest
public class EmailTest {
    @Autowired
    private EmailService emailService;
    
    @Test
    public void testEmail() {
        boolean sent = emailService.sendVerificationEmail(
            "your_test_email@gmail.com",
            "Test User",
            "123456"
        );
        System.out.println("Email sent: " + sent);
    }
}
```

Run:
```bash
cd BackEnd
mvn test -Dtest=EmailTest
```

---

## Test Email Credentials (If needed for testing)

If you don't have Gmail or want to test with a different provider:

### Option 1: Use Temporary Email Service
- https://tempmail.com (no phone needed)
- https://maildrop.cc (simple, no signup)
- https://10minutemail.com (10 min emails)

### Option 2: Use Different SMTP Provider

**Outlook/Office365:**
```properties
spring.mail.host=smtp.office365.com
spring.mail.port=587
spring.mail.username=your.email@outlook.com
spring.mail.password=your_password
```

**SendGrid:**
```properties
spring.mail.host=smtp.sendgrid.net
spring.mail.port=587
spring.mail.username=apikey
spring.mail.password=SG.your_api_key_here
```

---

## After Configuration: Test the Full Flow

### Step 1: Start Backend
```bash
cd HomeServiceProvider/BackEnd
mvn spring-boot:run
```
Wait for: `Tomcat started on port(s): 8080`

### Step 2: Start Frontend  
```bash
cd HomeServiceProvider/FrountEnd
npm run dev
```
Wait for: `Local: http://localhost:5173`

### Step 3: Register New Test Account
1. Go to http://localhost:5173/register
2. Fill in details:
   - Name: Test User
   - Email: your_email@gmail.com (change to yours)
   - Phone: 9876543210
   - Password: TestPassword123
3. Click "Register"

### Step 4: Check Email for OTP
1. Check inbox for email from:
   - Subject: "Email Verification - Home Service Provider"
   - Content: 6-digit OTP code
2. If not found, check **SPAM/JUNK folder** (Gmail sometimes puts test emails there)

### Step 5: Enter OTP
1. Return to browser
2. See OTP verification modal
3. Copy OTP from email
4. Paste into form field
5. Click "Verify Email"

### Step 6: Confirm Success
Browser should show: "Email verified successfully! You can now login."

### Step 7: Try Logging In
1. Click "Login"
2. Enter same email and password
3. Click "Login" button
4. Should see: Login successful, redirected to dashboard

✅ **Complete!** Email verification is working!

---

## Performance Tips

### Tip 1: Faster Email
Gmail SMTP in production can be slow. Consider:
- Async email sending (add @Async)
- Email queue system (RabbitMQ)
- Dedicated email service (SendGrid, Mailgun)

### Tip 2: Test Mode
During development, you can mock email:
In `EmailService.java`, replace actual send with:
```java
public boolean sendVerificationEmail(...) {
    System.out.println("OTP for " + recipientEmail + ": " + otp);
    return true;  // Pretend sent
}
```

Then check console for OTP instead of email.

### Tip 3: Batch Operations
For importing bulk users, disable email verification temporarily in config:
```java
if (System.getenv("SKIP_EMAIL_VERIFICATION") != null) {
    // Skip email verification
}
```

---

## Important Reminders

⚠️ **CRITICAL:**
1. Never commit application.properties with credentials to GitHub
2. Use `.gitignore` to exclude it:
   ```
   # Add to .gitignore
   **/application.properties
   .env
   ```
3. Share credentials via secure channel (1Password, LastPass, etc.)
4. Rotate App Passwords quarterly

✅ **BEST PRACTICES:**
1. Use environment variables in production
2. Use separate Gmail account (not personal)
3. Monitor Failed delivery in Gmail
4. Keep logs for debugging
5. Test after each deployment

---

## Support

If stuck:
1. ✅ Check logs: Look for SMTP errors in console
2. ✅ Verify credentials: Test on https://mailbox.org/en/send-test-email
3. ✅ Check firewall: Can you access smtp.gmail.com:587?
4. ✅ Review docs: https://spring.io/guides/gs/sending-email/
5. ✅ Ask support: Include full error message from logs

**You're all set! Registration and password reset with OTP are now live!** 🎉
