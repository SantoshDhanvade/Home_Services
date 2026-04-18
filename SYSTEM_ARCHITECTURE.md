# System Flow Diagrams & Architecture

## 1. User Registration with Email Verification

```
┌─────────────────────────────────────────────────────────────────────┐
│                    REGISTRATION FLOW                                 │
└─────────────────────────────────────────────────────────────────────┘

FRONTEND (Register.jsx)
├─ User fills registration form
├─ User clicks "Register"
└─ Submit FormData to backend
         │
         ↓
BACKEND (ApiControl.java - POST /providers or /customers)
├─ Validate input
├─ Check email not exists
├─ Store data in email_verification table
├─ Generate 6-digit OTP (OTPService)
├─ Send verification email (EmailService)
└─ Return: email + message "Check email for OTP"
         │
         ↓
FRONTEND (Register.jsx - OTP Modal)
├─ Show OTP verification modal
├─ User enters 6-digit OTP
└─ User clicks "Verify Email"
         │
         ↓
BACKEND (ApiControl.java - POST /verify-email)
├─ Verify OTP with OTPService
│  ├─ Check OTP matches
│  └─ Check OTP not expired (10 min timeout)
├─ Parse stored user data from JSON
├─ Create user in provider/customer table
├─ Mark email as verified
├─ Send welcome email
└─ Return: "Email verified successfully"
         │
         ↓
FRONTEND (Register.jsx)
├─ Show success message
├─ Redirect to /login
└─ User can now login

┌──────────────────────────────────────┐
│        CONCURRENT: OTP Resend        │
├──────────────────────────────────────┤
│ User clicks "Resend OTP"             │
│ └─ Generate new OTP                  │
│ └─ Send new verification email       │
│ └─ Start 60-second cooldown timer    │
└──────────────────────────────────────┘
```

## 2. Login with Email Verification Check

```
┌─────────────────────────────────────────────────────────────────────┐
│                      LOGIN FLOW                                      │
└─────────────────────────────────────────────────────────────────────┘

FRONTEND (Login.jsx)
├─ User enters email & password
├─ Select role (Customer/Provider)
└─ Click "Login"
         │
         ↓
BACKEND (ApiControl.java - POST /login)
├─ Find user by email
├─ Verify password (BCrypt)
├─ Check email is verified
│  ├─ IF NOT VERIFIED:
│  │  └─ Return 403: "Email not verified"
│  │
│  └─ IF VERIFIED:
│     ├─ Check account not suspended
│     └─ Return user data
         │
         ↓
FRONTEND (Login.jsx)
├─ IF 403 error:
│  └─ Show error "Please verify email first"
│  └─ Offer to resend OTP
│
└─ IF success:
   ├─ Store userId, username, role in localStorage
   ├─ Redirect to dashboard
   └─ User logged in ✓

┌──────────────────────────────────────┐
│   Unverified User Cannot Login        │
├──────────────────────────────────────┤
│ User Data: email_verification.verified = 0
│ Result: 403 Forbidden response
│ Action: Must verify email first
└──────────────────────────────────────┘
```

## 3. Forgot Password with OTP Reset

```
┌─────────────────────────────────────────────────────────────────────┐
│               PASSWORD RESET FLOW                                    │
└─────────────────────────────────────────────────────────────────────┘

FRONTEND (Login.jsx - Forgot Password)
├─ User clicks "Forgot Password?"
└─ Show Step 1: Enter email
         │
         ↓
BACKEND (ApiControl.java - POST /forgot-password)
├─ Check email exists in provider/customer table
├─ Store reset request in password_reset_request table
├─ Generate 6-digit OTP (OTPService)
├─ Send password reset email (EmailService)  
└─ Return: "OTP sent to email"
         │
         ↓
FRONTEND (Login.jsx)
├─ Show Step 2: Enter 6-digit OTP
├─ User receives email with OTP
├─ Enters OTP (15 min timeout)
└─ Click Submit
         │
         ↓
BACKEND (ApiControl.java - POST /reset-password-with-otp)
├─ Verify OTP matches (password_reset_request)
│  ├─ Check OTP not expired (15 min timeout)
│  └─ Check OTP not already used
├─ IF OTP valid:
│  ├─ Accept new password
│  ├─ Update user password (BCrypt hash)
│  ├─ Mark reset request as used
│  ├─ Send confirmation email
│  └─ Return: "Password reset successful"
│
└─ IF OTP invalid:
   └─ Return 401: "Invalid OTP"
         │
         ↓
FRONTEND (Login.jsx)
├─ Show Step 3: Enter new password & confirm
│
└─ IF success:
   ├─ Clear form
   ├─ Redirect to login
   └─ User can login with new password ✓

┌──────────────────────────────────────┐
│    Resend OTP on Same Page           │
├──────────────────────────────────────┤
│ User clicks "Resend OTP"             │
│ └─ Generate new OTP                  │
│ └─ Send new email                    │
│ └─ Show 60-sec cooldown              │
└──────────────────────────────────────┘
```

## 4. System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND LAYER (React)                       │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐      ┌──────────────────┐                │
│  │  Register.jsx   │      │  Login.jsx       │                │
│  │                 │      │                  │                │
│  │ ┌─────────────┐ │      │ ┌──────────────┐ │                │
│  │ │ Registration│ │      │ │ Login Form   │ │                │
│  │ │ Form        │ │      │ │              │ │                │
│  │ └──────┬──────┘ │      │ │ Forgot Pwd   │ │                │
│  │        │        │      │ │ ├─ Email     │ │                │
│  │ ┌──────▼──────┐ │      │ │ ├─ OTP       │ │                │
│  │ │ OTP Modal   │ │      │ │ ├─ Password  │ │                │
│  │ │ Verification│ │      │ └──────────────┘ │                │
│  │ └─────────────┘ │      │                  │                │
│  └─────────────────┘      └──────────────────┘                │
└────────────────────┬────────────────────────────────────────────┘
                     │
        ┌────────────┴───────────────┐
        │                            │
        ▼                            ▼
    ┌──────────────────┐     ┌──────────────────┐
    │  api.js          │     │  api.js          │
    │  Functions:      │     │  Functions:      │
    │  - register      │     │  - login         │
    │  - verifyEmail   │     │  - forgotPassword│
    │  - resend OTP    │     │  - resetPwd OTP  │
    └────────┬─────────┘     └────────┬─────────┘
             │                        │
             └────────────┬───────────┘
                          │
         HTTP/REST API (JSON)
                          │
        ┌─────────────────▼──────────────────┐
        │                                    │
┌───────────────────────────────────────────────────────────────┐
│              BACKEND LAYER (Spring Boot)                     │
├───────────────────────────────────────────────────────────────┤
│         ┌──────────────────────────────────┐                 │
│         │    ApiControll.java              │                 │
│         │  Routes:                         │                 │
│         │  POST /providers          ┐      │                 │
│         │  POST /customers          │      │                 │
│         │  POST /verify-email       │ New  │                 │
│         │  POST /resend-verification-otp  │                 │
│         │  POST /forgot-password    │      │                 │
│         │  POST /reset-password-with-otp  │                 │
│         │  POST /login   (Enhanced) │      │                 │
│         └────────┬───────────────────┘      │                 │
│                  │                          │                 │
│    ┌─────────────┼──────────────────┐       │                 │
│    │             │                  │       │                 │
│    ▼             ▼                  ▼       │                 │
│ ┌─────────┐  ┌──────────┐  ┌────────────┐ │                 │
│ │Email    │  │OTP       │  │SQLiteHandler                  │
│ │Service  │  │Service   │  │ Database   │ │                 │
│ │         │  │          │  │ Methods    │ │                 │
│ │-send... │  │-generate │  │-store Email│ │                 │
│ │-notify  │  │-verify   │  │-mark      │ │                 │
│ │-confirm │  │-store    │  │-verified  │ │                 │
│ └─────────┘  └──────────┘  └────────────┘ │                 │
│                  │                                            │
└──────────────────┼────────────────────────────────────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
        ▼                     ▼
┌──────────────────┐  ┌──────────────────┐
│  SQLite Database │  │  SMTP Server     │
│  ┌────────────┐  │  │  (Gmail)         │
│  │provider    │  │  │                  │
│  │customer    │  │  │ Sends:           │
│  │email_verif │  │  │ - Verify OTP     │
│  │password_   │  │  │ - Reset OTP      │
│  │reset_req   │  │  │ - Welcome email  │
│  └────────────┘  │  │ - Confirm change │
└──────────────────┘  └──────────────────┘
```

## 5. Data Flow: User Registration

```
┌─────────────────────────────────────────────────────────────┐
│              USER REGISTRATION DATA FLOW                    │
└─────────────────────────────────────────────────────────────┘

Timestamp: T0 - User submits registration

FRONTEND
  └─ name, email, phone, password, ... [FormData]
     
BACKEND - ApiControl.registerProvider()
  ├─ CHECK: email not in provider table
  └─ CREATE: FormData map
     │
     ├─ Store in: email_verification table
     │  ├─ email: "user@email.com"
     │  ├─ role: "provider"
     │  ├─ user_data: JSON.stringify(map)  ◄─── FULL FORM DATA
     │  └─ verified: 0
     │
     ├─ Generate: OTP with OTPService
     │  ├─ Random 6 digits: "123456"
     │  └─ Store in memory: email -> {otp, expiryTime}
     │       └─ Expiry: Current + 10 minutes
     │
     ├─ Send: Verification email with EmailService
     │  └─ To: user@email.com
     │     ├─ Subject: Email Verification
     │     └─ Body: "Your OTP: 123456"
     │
     └─ RETURN: {message, email, required}

Timestamp: T1 - User enters OTP (within 10 min)

FRONTEND
  └─ email: "user@email.com"
     otp: "123456"

BACKEND - ApiControl.verifyEmail()
  ├─ RETRIEVE: OTP from memory
  │  └─ Check: OTP = "123456" ✓
  │  └─ Check: Current time < expiryTime ✓
  │
  ├─ RETRIEVE: User data from email_verification
  │  └─ JSON.parse(user_data) = {name, email, phone, ...}
  │
  ├─ CREATE: User in provider table
  │  └─ INSERT INTO provider (name, email, phone, ...)
  │     └─ password: BCrypt(password)
  │
  ├─ UPDATE: email_verification
  │  └─ verified = 1
  │
  ├─ DELETE: OTP from memory
  │
  ├─ SEND: Welcome email
  │
  └─ RETURN: {message: "Email verified successfully"}

DATABASE STATE AFTER VERIFICATION:
┌───────────────────────────────────────────┐
│ email_verification table:                 │
│ ┌─────┬──────────────┬────────────────┐  │
│ │ id  │ email        │ verified       │  │
│ ├─────┼──────────────┼────────────────┤  │
│ │ 1   │ user@email.c │ 1 (VERIFIED) ✓│  │
│ └─────┴──────────────┴────────────────┘  │
│                                           │
│ provider table:                           │
│ ┌─────┬──────────────┬───────────────┐  │
│ │ id  │ email        │ password      │  │
│ ├─────┼──────────────┼───────────────┤  │
│ │ 1   │ user@email.c │ $2a$10$...    │  │
│ └─────┴──────────────┴───────────────┘  │
└───────────────────────────────────────────┘

Timestamp: T2+ - User can login

FRONTEND (Login.jsx)
  └─ email: "user@email.com"
     password: "password123"

BACKEND - ApiControl.login()
  ├─ FIND: User in provider table
  ├─ VERIFY: BCrypt password match ✓
  ├─ CHECK: isEmailVerified("user@email.com") = true ✓
  └─ RETURN: {id, name, email, ...}

FRONTEND
  └─ Save to localStorage
  └─ Redirect to dashboard ✓
```

## 6. Data Models

```
┌─────────────────────────────────────────────────────────────┐
│             DATABASE SCHEMA RELATIONSHIPS                   │
└─────────────────────────────────────────────────────────────┘

DURING REGISTRATION (BEFORE VERIFICATION):
┌──────────────────────────────────────────┐
│ email_verification                       │
├──────────────────────────────────────────┤
│ id (PK)                                  │
│ email (UNIQUE)      ○──────┐             │
│ role                │       │             │
│ user_data (JSON)    │ TEMP  │ Only until │
│ verified (0)        │ DATA  │ verified  │
│ created_at          │       │             │
└──────────────────────────────────────────┘
                      │
                      ▼ (on verification)
AFTER VERIFICATION:
┌──────────────────────────────────────────┐
│ provider / customer                      │
├──────────────────────────────────────────┤
│ id (PK)                                  │
│ name                │ From user_data     │
│ email               │ of email_verif.    │
│ phone               │ table              │
│ password            │                    │
│ ...more fields...   │                    │
│ active (1)          │                    │
│ suspended (0)       └─────────────────── │
└──────────────────────────────────────────┘

PASSWORD RESET:
┌────────────────────────────┐
│ password_reset_request      │
├────────────────────────────┤
│ id (PK)                    │
│ email          ○────┐      │
│ role           │ Points      │
│ is_used (0)    │ to user   │
│ created_at     │ to reset  │
└────────────────────────────┘
                │
                ▼
        ┌──────────────────┐
        │ provider table   │
        ├──────────────────┤
        │ ... | password| ... (UPDATE)
        └──────────────────┘
```

## 7. Security Flows

```
┌─────────────────────────────────────────────────────────────┐
│                   SECURITY CHECKS                           │
└─────────────────────────────────────────────────────────────┘

REGISTRATION SECURITY:
User Input
  │
  ├─ Check 1: Email format validation ✓
  │
  ├─ Check 2: Email not already registered ✓
  │  └─ Query provider/customer table
  │
  ├─ Check 3: Email not already pending verification ✓
  │  └─ Query email_verification table
  │
  ├─ Check 4: OTP stored only in memory (not DB) ✓
  │
  ├─ Check 5: OTP expires after 10 minutes ✓
  │  └─ Timestamp comparison
  │
  ├─ Check 6: Password hashed with BCrypt ✓
  │  └─ Never stored in plain text
  │
  └─ Check 7: User data stored as JSON, not exposed ✓
      └─ Only used after OTP verification

LOGIN SECURITY:
Credentials Input
  │
  ├─ Check 1: User exists ✓
  │
  ├─ Check 2: Password matches (BCrypt) ✓
  │
  ├─ Check 3: Email is verified ✓
  │  └─ IF NOT: Return 403 Forbidden
  │
  ├─ Check 4: Account not suspended ✓
  │
  └─ Check 5: User data returned (no password) ✓

PASSWORD RESET SECURITY:
Reset Request
  │
  ├─ Check 1: Email exists ✓
  │
  ├─ Check 2: OTP generated and sent ✓
  │  └─ OTP in memory only, 15 min expiry
  │
  ├─ Check 3: OTP verified on next step ✓
  │
  ├─ Check 4: OTP marked used after use ✓
  │  └─ Cannot reuse same OTP
  │
  ├─ Check 5: Password hashed before storage ✓
  │
  └─ Check 6: Confirmation email sent ✓
```

These diagrams show the complete system architecture and data flows for the email verification and OTP implementation.
