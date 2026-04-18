# HomeServiceProvider - Home Services Platform

## Project Overview

HomeServiceProvider is a comprehensive full-stack web application that connects customers with home service providers. The platform allows service providers (plumbers, electricians, carpenters, etc.) to register and offer their services, while customers can browse, book, and review services. The application features secure email-based OTP verification for registration and password reset, role-based access control, and a complete booking and review system.

## Features

### Customer Features
- **Secure Registration & Login**: Email OTP verification for account creation
- **Service Provider Discovery**: Browse providers by service categories
- **Booking System**: Schedule appointments with service providers
- **Review & Rating System**: Rate and review completed services
- **Profile Management**: Update personal information and view booking history
- **Feedback System**: Submit general app feedback
- **Password Reset**: Secure password recovery with email OTP

### Service Provider Features
- **Provider Registration**: Register with service details and profile image upload
- **Dashboard**: Manage bookings, view reviews, and update profile
- **Service Management**: Update service offerings and availability
- **Booking Management**: Accept/reject customer bookings
- **Review Management**: View and respond to customer reviews

### Admin Features
- **User Management**: View and manage all customers and providers
- **Content Moderation**: Moderate reviews and feedback
- **System Monitoring**: Oversee platform activity

### Security Features
- **Email OTP Verification**: Secure registration and password reset
- **Password Hashing**: BCrypt encryption for all passwords
- **Role-Based Access**: Separate interfaces for customers, providers, and admins
- **File Upload Security**: Secure image upload handling

## Technology Stack

| Component | Technology | Version |
|-----------|------------|---------|
| **Backend** | Spring Boot | 4.0.0 |
| **Language** | Java | 25 |
| **Database** | SQLite | - |
| **Build Tool** | Maven | - |
| **Email Service** | Spring Mail | - |
| **JSON Processing** | GSON | - |
| **Frontend** | React | 18+ |
| **Build Tool** | Vite | - |
| **Routing** | React Router | v7 |
| **HTTP Client** | Axios | - |
| **Styling** | CSS3 | - |

## Project Structure

```
HomeServiceProvider/
├── BackEnd/                          # Spring Boot Backend
│   ├── pom.xml                       # Maven dependencies
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/backend/HomeServiceProvider/
│   │   │   │   ├── HomeServiceProviderApplication.java    # Main application class
│   │   │   │   ├── PostGet/
│   │   │   │   │   └── ApiControll.java                   # REST API endpoints
│   │   │   │   ├── DataBaseHandle/
│   │   │   │   │   └── SQLiteHandler.java                 # Database operations
│   │   │   │   └── Util/
│   │   │   │       ├── EmailService.java                  # Email sending service
│   │   │   │       └── OTPService.java                    # OTP generation and verification
│   │   │   └── resources/
│   │   │       └── application.properties                # Application configuration
│   │   └── test/                      # Unit tests
│   └── target/                        # Build output
├── FrountEnd/                         # React Frontend
│   ├── package.json                   # Node.js dependencies
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   └── Nav.jsx            # Navigation component
│   │   │   ├── customer/
│   │   │   │   └── CustomerDashBord.jsx # Customer dashboard
│   │   │   └── provider/
│   │   │       └── ProviderDashBord.jsx # Provider dashboard
│   │   ├── pages/                     # Page components
│   │   │   ├── AllProviders.jsx       # Provider listing page
│   │   │   ├── Login.jsx              # Login page
│   │   │   ├── Register.jsx           # Registration page
│   │   │   └── Feedback.jsx           # Feedback page
│   │   ├── javaScript/
│   │   │   └── api.js                 # API helper functions
│   │   ├── css/                       # Stylesheets
│   │   ├── App.jsx                    # Main application component
│   │   └── main.jsx                   # Application entry point
│   ├── index.html                     # HTML template
│   └── vite.config.js                 # Vite configuration
├── Uploads/                           # File uploads directory
│   ├── Customer/                      # Customer profile images
│   ├── Provider/                      # Provider profile images
│   └── Review/                        # Review images
├── home_service.db                    # SQLite database file
├── README.md                          # This file
└── .gitignore                         # Git ignore rules
```

## Database Schema

The application uses SQLite with the following tables:

### Core Tables
- **customer** - Customer registration and profiles
- **provider** - Service provider information
- **booking** - Service bookings between customers and providers
- **review** - Customer reviews for providers
- **feedback** - General application feedback

### Authentication Tables
- **email_verification** - Stores unverified registration data with OTP
- **password_reset_request** - Tracks password reset requests

### Additional Tables
- **admin** - Admin user credentials

## API Endpoints

### Authentication
- `POST /login` - User login (customer/provider/admin)
- `POST /providers` - Provider registration with OTP verification
- `POST /customers` - Customer registration with OTP verification
- `POST /verify-email` - Verify email with OTP
- `POST /resend-verification-otp` - Resend verification OTP
- `POST /forgot-password` - Initiate password reset
- `POST /reset-password-with-otp` - Reset password with OTP

### Providers
- `GET /providers` - List all active providers
- `GET /providers/{id}` - Get provider details
- `PUT /providers/{id}` - Update provider profile
- `GET /providers/{id}/reviews` - Get provider reviews
- `POST /providers/{id}/reviews` - Submit review for provider

### Customers
- `GET /customers/{id}` - Get customer profile
- `PUT /customers/{id}` - Update customer profile

### Bookings
- `GET /providers/{id}/bookings` - Get provider bookings
- `POST /providers/{id}/bookings` - Create booking
- `PUT /bookings/{id}` - Update booking status
- `GET /customers/{id}/bookings` - Get customer bookings

### Reviews & Feedback
- `POST /feedback` - Submit app feedback
- `GET /admin/feedback` - Get all feedback (admin)

### Admin Endpoints
- `GET /admin/customers` - Get all customers
- `GET /admin/providers` - Get all providers
- `GET /admin/reviews` - Get all reviews
- `GET /admin/bookings` - Get all bookings

## Email OTP System

### Registration Flow
1. User submits registration form
2. Data stored temporarily in `email_verification` table
3. 6-digit OTP generated and sent via email
4. User enters OTP to verify email
5. Account created and marked as verified

### Password Reset Flow
1. User requests password reset with email
2. OTP sent to email
3. User verifies OTP and sets new password
4. Password updated securely

### OTP Features
- 6-digit numeric codes
- 10-minute expiration
- One-time use
- Secure storage with timestamps

## Setup Instructions

### Prerequisites
- Java JDK 25 or higher
- Node.js (v16 or higher)
- Maven
- Gmail account for email service (or SMTP provider)

### Backend Setup

1. **Navigate to Backend Folder**
   ```bash
   cd HomeServiceProvider/BackEnd
   ```

2. **Configure Email Service**
   Edit `src/main/resources/application.properties`:
   ```properties
   spring.mail.host=smtp.gmail.com
   spring.mail.port=587
   spring.mail.username=your-email@gmail.com
   spring.mail.password=your-app-password
   spring.mail.properties.mail.smtp.auth=true
   spring.mail.properties.mail.smtp.starttls.enable=true
   ```

3. **Install Dependencies**
   ```bash
   mvn clean install
   ```

4. **Start Backend Server**
   ```bash
   mvn spring-boot:run
   ```
   The backend will start on `http://localhost:8080`

### Frontend Setup

1. **Navigate to Frontend Folder**
   ```bash
   cd HomeServiceProvider/FrountEnd
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   The frontend will start on `http://localhost:5173`

## Accessing the Application

### Customer Portal
- **Registration**: Create account with email OTP verification
- **Login**: Secure login after email verification
- **Dashboard**: Browse providers by service category
- **Booking**: Schedule services with providers
- **Reviews**: Rate completed services

### Provider Portal
- **Registration**: Register as service provider with OTP
- **Dashboard**: Manage bookings and profile
- **Bookings**: Accept/reject customer requests

### Admin Panel
- Access via admin credentials
- Manage users, reviews, and system content

## File Upload Configuration

- **Customer Images**: Stored in `Uploads/Customer/`
- **Provider Images**: Stored in `Uploads/Provider/`
- **Review Images**: Stored in `Uploads/Review/`
- **Maximum File Size**: Configurable in Spring Boot
- **Access URL**: `http://localhost:8080/uploads/[folder]/[filename]`

## Security Features

- **Email Verification**: Mandatory for account activation
- **Password Hashing**: BCrypt with salt
- **OTP Security**: Time-limited, single-use codes
- **CORS Configuration**: Restricted to development origins
- **Input Validation**: Server-side validation on all endpoints

## Development Workflow

### Backend Changes
1. Edit Java files in `BackEnd/src/main/java`
2. Restart with `mvn spring-boot:run`

### Frontend Changes
1. Edit React files in `FrountEnd/src`
2. Vite hot-reloads automatically

## Building for Production

### Backend
```bash
cd BackEnd
mvn clean package -DskipTests
java -jar target/HomeServiceProvider-0.0.1-SNAPSHOT.jar
```

### Frontend
```bash
cd FrountEnd
npm run build
# Deploy dist/ folder
```

## Default Admin Credentials
- Username: `admin`
- Password: `admin123`

## Email Service Configuration

For Gmail SMTP:
1. Enable 2-factor authentication
2. Generate app password
3. Use app password in `application.properties`

## Troubleshooting

### Backend Issues
- **Email not sending**: Check SMTP credentials and Gmail settings
- **Database errors**: Ensure SQLite file permissions
- **Port conflicts**: Change port in `application.properties`

### Frontend Issues
- **API errors**: Verify backend is running on port 8080
- **CORS errors**: Check CORS configuration in backend

### OTP Issues
- **OTP not received**: Check spam folder, verify email configuration
- **OTP expired**: Request new OTP (60-second cooldown)
- **Invalid OTP**: Ensure correct 6-digit code entry

## Learning Outcomes

This project demonstrates:
- Full-stack web development with Spring Boot and React
- Email integration and OTP systems
- Role-based authentication and authorization
- RESTful API design
- SQLite database management
- File upload handling
- Security best practices
- User experience design

## License

This project is licensed under the MIT License.

## Author

Santosh Dhanvade

## Repository

https://github.com/SantoshDhanvade/Home_Services