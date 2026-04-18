# Email Verification & OTP Implementation Guide

## Overview
This document outlines the email verification and OTP (One-Time Password) implementation for user registration and password reset in the Home Service Provider application.

## Features Implemented

### 1. **Email Verification on Registration**
- Users registering as Customer or Provider must verify their email before accessing the platform
- A 6-digit OTP is sent to the registered email
- OTP is valid for 10 minutes
- Users can resend OTP if not received
- Email verification prevents fraudulent registrations

### 2. **OTP-Based Password Reset**
- Users can reset forgotten passwords through OTP sent to their email
- 6-digit OTP valid for 15 minutes
- Password change confirmation email sent after successful reset
- Prevents unauthorized password changes

## Architecture

### Backend Components

#### 1. **EmailService** (`Util/EmailService.java`)
Handles all email communications:
- `sendVerificationEmail()` - Registration OTP
- `sendPasswordResetEmail()` - Password reset OTP
- `sendWelcomeEmail()` - Welcome message post-verification
- `sendPasswordChangedEmail()` - Password change confirmation

#### 2. **OTPService** (`Util/OTPService.java`)
Manages OTP generation and verification:
- `generateOTP()` - Creates random 6-digit OTP
- `storeVerificationOTP()` - Stores registration OTP with 10-min expiry
- `storePasswordResetOTP()` - Stores password reset OTP with 15-min expiry
- `verifyVerificationOTP()` - Validates registration OTP
- `verifyPasswordResetOTP()` - Validates password reset OTP

#### 3. **SQLiteHandler** Database Methods
New tables and methods:
- **email_verification** table - Stores unverified registration data
- **password_reset_request** table - Tracks password reset requests
- `storeEmailVerification()` - Store user data pending verification
- `markEmailAsVerified()` - Mark email as verified
- `isEmailVerified()` - Check if email is verified
- `updateProviderPassword()` / `updateCustomerPassword()` - Password updates

#### 4. **ApiController** New Endpoints

**Registration Flow:**
- `POST /providers` - Provider registration (sends OTP)
- `POST /customers` - Customer registration (sends OTP)
- `POST /verify-email` - Verify email with OTP
- `POST /resend-verification-otp` - Resend registration OTP

**Password Reset Flow:**
- `POST /forgot-password` - Initiate password reset (sends OTP)
- `POST /reset-password-with-otp` - Reset password with OTP verification

**Login Update:**
- `POST /login` - Enhanced to check email verification status

### Frontend Components

#### 1. **Register.jsx**
Updated registration flow:
1. User fills registration form
2. Submit triggers backend registration (stores data, sends OTP)
3. OTP verification modal appears
4. User enters 6-digit OTP
5. On success: Email verified, can now login
6. Option to resend OTP if expired

#### 2. **Login.jsx**
Enhanced with password reset flow:
1. "Forgot Password?" button opens reset flow
2. Step 1: Enter email → OTP sent
3. Step 2: Enter OTP received via email
4. Step 3: Enter new password
5. Success: Can login with new credentials

#### 3. **api.js**
New API functions:
- `verifyEmail(email, otp)` - Verify registration
- `resendVerificationOTP(email)` - Resend OTP for registration
- `forgotPassword(email)` - Initiate password reset
- `resetPasswordWithOTP(email, otp, newPassword)` - Reset password

## Configuration

### Email Setup (Gmail Example)

1. **Create Gmail App Password:**
   - Enable 2-Factor Authentication on Gmail account
   - Generate App Password: https://myaccount.google.com/apppasswords
   - Use this password in configuration (not your regular password)

2. **application.properties Configuration:**
```properties
# Email Configuration (Gmail/SMTP)
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your_email@gmail.com
spring.mail.password=your_app_password
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
spring.mail.properties.mail.smtp.starttls.required=true
```

3. **Environment Variables (Recommended):**
Instead of hardcoding credentials, use environment variables:
```bash
export MAIL_USERNAME=your_email@gmail.com
export MAIL_PASSWORD=your_app_password
```

Then reference in `application.properties`:
```properties
spring.mail.username=${MAIL_USERNAME:fallback@gmail.com}
spring.mail.password=${MAIL_PASSWORD:fallback_password}
```

### Dependencies Added

In `pom.xml`:
- `spring-boot-starter-mail` - Email sending
- `gson` - JSON processing for storing user data

## Database Schema Changes

### New Table: email_verification
```sql
CREATE TABLE email_verification (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    role TEXT,  -- 'provider' or 'customer'
    user_data TEXT,  -- JSON string of registration data
    verified BOOLEAN DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

### New Table: password_reset_request
```sql
CREATE TABLE password_reset_request (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT,
    role TEXT,  -- 'provider' or 'customer'
    is_used BOOLEAN DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

## User Flow Diagrams

### Registration Flow
```
User Registration Form
        ↓
   Validate Input
        ↓
Check Email Not Exists
        ↓
Store Data in email_verification Table
        ↓
Generate 6-digit OTP
        ↓
Send OTP via Email
        ↓
User Enters OTP (10 min timeout)
        ↓
Verify OTP Match
        ↓
Create User (provider/customer table)
        ↓
Mark Email as Verified
        ↓
Send Welcome Email
        ↓
User Can Login
```

### Password Reset Flow
```
User Clicks "Forgot Password"
        ↓
   Enter Email
        ↓
Check Email Exists
        ↓
Store Reset Request
        ↓
Generate 6-digit OTP
        ↓
Send OTP via Email
        ↓
User Enters OTP (15 min timeout)
        ↓
User Enters New Password
        ↓
Verify OTP + Password Strength
        ↓
Update Password in Database
        ↓
Mark Reset Request as Used
        ↓
Send Confirmation Email
        ↓
User Can Login with New Password
```

## Login Flow Update

```
User Submits Credentials
        ↓
Verify Password Correct
        ↓
Check Email Verified
        ↓
IF EMAIL NOT VERIFIED:
    Return Error: "Email not verified"
    Show message: "Check your inbox for OTP"
        ↓
IF EMAIL VERIFIED:
    Check Account Not Suspended
        ↓
    Grant Login
        ↓
    Redirect to Dashboard
```

## API Endpoints Summary

### Authentication & Registration
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/providers` | Register provider (sends OTP) |
| POST | `/customers` | Register customer (sends OTP) |
| POST | `/verify-email` | Verify email with OTP |
| POST | `/resend-verification-otp` | Resend OTP |
| POST | `/login` | Login (checks email verified) |

### Password Management
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/forgot-password` | Request password reset (sends OTP) |
| POST | `/reset-password-with-otp` | Reset password with OTP |

## Testing

### Test Scenario 1: Register as Customer
1. Go to Register page
2. Select "Customer" role
3. Fill form with valid data
4. Click Register
5. Enter OTP from email in modal
6. Verify: "Email verified successfully"
7. Go to Login page
8. Login should work

### Test Scenario 2: Register as Provider
1. Similar to Customer but select "Provider" role
2. Add provider-specific details
3. Select services
4. Proceed with OTP verification

### Test Scenario 3: Forgot Password
1. Go to Login page
2. Click "Forgot Password?"
3. Enter registered email
4. Check email for OTP
5. Enter OTP
6. Enter new password
7. Confirm: Login with new password works

### Test Scenario 4: Duplicate Email Prevention
1. Register with email: test@example.com
2. Verify email
3. Try to register again with same email
4. Should show: "Email already registered"

### Test Scenario 5: OTP Expiration
1. Start registration
2. Wait 10+ minutes
3. Try to verify with OTP
4. Should show: "Invalid or expired OTP"
5. Use "Resend OTP" and get new OTP

## Security Considerations

1. **OTP Expiration**: 
   - Registration OTP: 10 minutes
   - Password Reset OTP: 15 minutes
   - Automatically removed from memory after use

2. **Email Verification**:
   - Prevents fake email registrations
   - No account created until email verified
   - User data securely stored in database

3. **Password Reset**:
   - OTP + email verification ensures only account owner can reset
   - New password must be different from old one
   - Confirmation email sent after change

4. **Email Security**:
   - Credentials stored in environment variables
   - SMTP encryption enabled (TLS/STARTTLS)
   - No passwords transmitted in plain text

5. **Rate Limiting** (Future Enhancement):
   - Limit OTP resend attempts
   - Prevent brute force OTP guessing
   - Implement CAPTCHA on repeated failures

## Troubleshooting

### Issue: Emails not sending
**Solution:**
1. Check `application.properties` email configuration
2. Verify Gmail App Password is correct (not regular password)
3. Ensure 2FA is enabled on Gmail account
4. Check firewall allows port 587 (SMTP)
5. Review server logs for detailed error messages

### Issue: "Email already registered" error
**Solution:**
- User may have registered already but not verified
- Check database: `SELECT * FROM email_verification WHERE email = 'test@email.com'`
- If `verified = 0`, user can use "Resend OTP"
- If `verified = 1`, email is already in use

### Issue: OTP expires too quickly
**Solution:**
- Check OTP generation time in `OTPService.java`
- Adjust timeout constants:
  - `VERIFICATION_OTP_EXPIRY = 10 * 60 * 1000` (10 minutes)
  - `PASSWORD_RESET_OTP_EXPIRY = 15 * 60 * 1000` (15 minutes)

### Issue: Users not seeing OTP modal after registration
**Solution:**
1. Check browser console for JavaScript errors
2. Verify API response includes proper JSON
3. Check that `setShowOTPModal(true)` in Register.jsx is triggered

## Future Enhancements

1. **Email Verification Resend Limit**
   - Prevent spam by limiting resend attempts
   - Add cooldown period between resends

2. **Password Strength Validation**
   - Require uppercase, lowercase, numbers, special chars
   - Prevent common passwords

3. **Login Lockout**
   - Disable account after N failed password attempts
   - Auto-unlock after time period or admin action

4. **Two-Factor Authentication (2FA)**
   - Optional OTP on login
   - SMS verification as alternative

5. **Email Template Customization**
   - HTML formatted emails
   - Custom branding and styling
   - Multilingual support

6. **Audit Logging**
   - Track all registration and password reset attempts
   - Monitor suspicious activities

## Files Changed

### Backend
- `pom.xml` - Added email dependencies
- `application.properties` - Added email configuration
- `Util/EmailService.java` - NEW: Email sending service
- `Util/OTPService.java` - NEW: OTP management
- `DataBaseHandle/SQLiteHandler.java` - Added email/OTP methods & tables
- `PostGet/ApiControll.java` - Updated registration & login, added OTP endpoints
- `AppConfig.java` - No changes needed (PasswordEncoder already present)

### Frontend
- `javaScript/api.js` - Added OTP and password reset functions
- `pages/Register.jsx` - Added OTP verification modal
- `pages/Login.jsx` - Added forgot password flow with OTP
- `css/register.css` - OTP modal styling (included in Register.jsx)
- `css/login.css` - Password reset styling (included in Login.jsx)

## Deployment Notes

1. **Database Migration**: 
   - New tables auto-created on first run
   - No migration script needed for SQLite

2. **Email Provider Configuration**:
   - Gmail: Use App Passwords (recommended)
   - Other providers: Configure SMTP details accordingly

3. **Environment Variables**:
   - Set `MAIL_USERNAME` and `MAIL_PASSWORD` on deployment server
   - Never commit credentials to version control

4. **CORS Configuration**:
   - Already configured in `HomeServiceProviderApplication.java`
   - Works with http://localhost:5173, 5174, 5175, 5176

## Summary

This implementation provides a secure, user-friendly email verification system with OTP-based password reset. All changes maintain backward compatibility while significantly improving security and user experience.
