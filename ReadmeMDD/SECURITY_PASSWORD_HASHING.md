# Spring Boot Secure Password Hashing Implementation

## Summary
Your Spring Boot project has been updated to implement secure password hashing using BCrypt. This replaces the previous plain-text password storage system.

## Changes Made

### 1. **Dependencies Added** (`pom.xml`)
- Added `spring-security-crypto` dependency for BCrypt password encoding

### 2. **Configuration** (`AppConfig.java`)
- Added imports for `BCryptPasswordEncoder` and `PasswordEncoder`
- Created `passwordEncoder()` bean that provides BCrypt password encoding service

### 3. **New Utility Class** (`Util/PasswordUtil.java`)
- Created `PasswordUtil` component with two methods:
  - `encodePassword(String rawPassword)`: Hashes a plain text password using BCrypt
  - `verifyPassword(String rawPassword, String encodedPassword)`: Verifies that a plain text password matches the stored hash

### 4. **Database Handler Updates** (`DataBaseHandle/SQLiteHandler.java`)
- Added `PasswordUtil` autowiring
- Updated initialization to hash the default admin password (`Home@Services`)
- Modified `saveProvider()` method to hash passwords before storing
- Modified `saveCustomer()` method to hash passwords before storing
- Updated `login()` method to use secure password verification instead of plain text comparison
- Added `secureLogin()` method as an alias for secure login operations
- Modified `updateCustomerPassword()` method to hash passwords before updating

## How It Works

### Password Hashing Flow
1. User registers or changes password → Plain text password sent to backend
2. Backend receives plain text password
3. `PasswordUtil.encodePassword()` hashes it using BCrypt (with salt)
4. Hashed password stored in database

### Password Verification Flow
1. User logs in with username/email and password
2. Backend retrieves user record from database
3. `PasswordUtil.verifyPassword()` compares plain text input with stored hash
4. If match succeeds, login is authenticated

## Security Benefits

✓ **Salted Hashing**: BCrypt automatically generates and includes a salt, preventing rainbow table attacks
✓ **Irreversible**: Passwords cannot be reversed from their hash
✓ **Adaptive**: BCrypt includes a cost factor that can be increased over time as computing power increases
✓ **Industry Standard**: BCrypt is recommended by OWASP and industry security experts

## Database Considerations

**Important**: Existing passwords in the database are still plain text. When you run the application for the first time with these changes:
1. The default admin account will be re-hashed if it doesn't exist
2. Existing customer/provider passwords will NOT be automatically migrated
3. **Action Required**: You have two options:
   - Option A: Delete existing accounts and have users re-register (they'll get hashed passwords)
   - Option B: Create a migration script to hash existing passwords

### Example Migration Query (if needed):
```sql
UPDATE customer SET password = bcrypt(password) WHERE password NOT LIKE '$2a$%' AND password NOT LIKE '$2b$%';
```
(Note: SQLite doesn't have native BCrypt, so migration would need to happen in Java code)

## Testing the Changes

To verify secure hashing is working:

1. Register a new provider/customer through the API
2. Check the database - password should look like: `$2a$10$...` (BCrypt hash format)
3. Try logging in with correct credentials - should work
4. Try logging in with incorrect credentials - should fail

## API Endpoints - No Changes Required
All API endpoints work the same way from the frontend perspective:
- `/login` - POST request with username/email and password (still works the same)
- `/providers` - POST request to register (password gets hashed automatically)
- `/admin/login` - POST request with userId and password (uses secure verification)

The password hashing is transparent to the frontend.

## Next Steps (Recommended)

1. **Test the build**: `mvn clean package`
2. **Test the application** with new user registrations
3. **Verify database**: Check that new passwords are stored as BCrypt hashes
4. **Handle existing passwords**: Either delete old accounts or implement migration logic
5. **Consider HTTPS**: Ensure all communication is over HTTPS in production
6. **Consider additional security**:
   - Add password complexity requirements
   - Implement password reset functionality with secure tokens
   - Add rate limiting to login endpoints
   - Add account lockout after failed login attempts

## Files Modified
- `pom.xml` - Added Spring Security dependency
- `src/main/java/backend/HomeServiceProvider/AppConfig.java` - Added PasswordEncoder bean
- `src/main/java/backend/HomeServiceProvider/DataBaseHandle/SQLiteHandler.java` - Integrated password hashing
- `src/main/java/backend/HomeServiceProvider/Util/PasswordUtil.java` - NEW: Password utility class
