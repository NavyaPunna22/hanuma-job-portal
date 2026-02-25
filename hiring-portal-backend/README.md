# Job Hiring Portal - Backend

A production-ready Spring Boot 3 monolithic backend for a Job Hiring Portal with modular architecture.

## 🏗️ Architecture

**Architecture Style:** Modular Monolith (Domain-Based Packaging)

**Root Package:** `com.company.hiringportal`

## 📦 Package Structure

```
com.company.hiringportal
│
├── authentication          # Authentication & User Management Module
│   ├── controller         # REST Controllers
│   ├── service           # Business Logic
│   ├── repository        # Data Access Layer
│   ├── dto              # Data Transfer Objects
│   ├── entity           # JPA Entities
│   ├── security         # JWT & Security Components
│   └── config           # Security Configuration
│
├── jobapplication         # Job Application Module
│   ├── controller        # REST Controllers
│   ├── service          # Business Logic
│   ├── repository       # Data Access Layer
│   ├── dto             # Data Transfer Objects
│   ├── entity          # JPA Entities
│   └── config          # File Storage Configuration
│
└── common                # Shared Components
    ├── exception        # Global Exception Handling
    └── config          # CORS, OpenAPI, Web Config
```

## ✨ Features

### Authentication Module
- ✅ User Registration with validation
- ✅ JWT-based Login
- ✅ Role-based access control (USER, ADMIN)
- ✅ BCrypt password encryption
- ✅ Admin can view all users
- ✅ Secure stateless session management

### Job Application Module
- ✅ Authenticated users can submit applications
- ✅ Resume file upload (PDF, DOC, DOCX)
- ✅ File size validation (Max 5MB)
- ✅ Unique filename generation
- ✅ Admin can view all applications
- ✅ Filter by role and experience
- ✅ Pagination and sorting
- ✅ Update application status (SUBMITTED, REVIEWED, REJECTED, ACCEPTED)

### Security Features
- ✅ JWT Authentication
- ✅ Role-based authorization with @PreAuthorize
- ✅ Custom UserDetailsService
- ✅ JWT Filter for request validation
- ✅ Password encryption with BCrypt
- ✅ Secure endpoints

### Common Features
- ✅ Global Exception Handler
- ✅ Structured API Response wrapper
- ✅ CORS configuration
- ✅ JPA Auditing (createdAt, updatedAt)
- ✅ Swagger/OpenAPI documentation
- ✅ SLF4J logging
- ✅ Input validation with Bean Validation

## 🚀 Getting Started

### Prerequisites
- Java 17 or higher
- Maven 3.6+

### Installation

1. **Clone the repository**
   ```bash
   cd hiring-portal-backend
   ```

2. **Build the project**
   ```bash
   mvn clean install
   ```

3. **Run the application**
   ```bash
   mvn spring-boot:run
   ```

The application will start on `http://localhost:8080`

## 📚 API Documentation

Once the application is running, access the Swagger UI at:
- **Swagger UI:** http://localhost:8080/swagger-ui.html
- **API Docs:** http://localhost:8080/api-docs

## 🔑 Default Credentials

The application initializes with default users:

**Admin User:**
- Email: `admin@company.com`
- Password: `admin123`

**Test User:**
- Email: `user@test.com`
- Password: `user123`

## 🛠️ API Endpoints

### Authentication APIs

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/admin/users` | Get all users | Admin |

### Job Application APIs

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/applications` | Submit job application | User/Admin |
| GET | `/api/applications/admin` | Get all applications (with filters) | Admin |
| PUT | `/api/applications/admin/{id}/status` | Update application status | Admin |

## 📝 Request/Response Examples

### Register User
```json
POST /api/auth/register
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "mobileNumber": "9876543210",
  "password": "password123"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "type": "Bearer",
    "user": {
      "id": 1,
      "fullName": "John Doe",
      "email": "john@example.com",
      "mobileNumber": "9876543210",
      "role": "USER"
    }
  }
}
```

### Submit Job Application (Multipart Form Data)
```
POST /api/applications
Headers: Authorization: Bearer <token>

Form Data:
- application: {JSON object with application details}
- resume: {File}

application JSON:
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "mobileNumber": "9876543210",
  "phoneNumber": "9876543210",
  "roleApplied": "Full Stack Developer",
  "yearsOfExperience": 3,
  "consentEmailCommunication": true,
  "consentInformationAccuracy": true
}
```

### Get Applications (Admin)
```
GET /api/applications/admin?roleApplied=Backend Developer&yearsOfExperience=2&page=0&size=10&sortBy=appliedAt&sortDir=DESC
Headers: Authorization: Bearer <admin-token>
```

### Update Application Status (Admin)
```json
PUT /api/applications/admin/1/status
Headers: Authorization: Bearer <admin-token>

{
  "status": "REVIEWED"
}
```

## 🗄️ Database

The application uses H2 in-memory database for development.

**H2 Console:** http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:hiringportal`
- Username: `sa`
- Password: (empty)

### For Production

Update `application.properties` to use MySQL:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hiring_portal
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=validate
```

## 📂 File Upload

Resumes are stored in the `./uploads` directory. Access uploaded files at:
```
http://localhost:8080/uploads/{filename}
```

## 🔒 Security Configuration

- Stateless JWT authentication
- Password encryption with BCrypt
- CORS enabled for frontend origins
- Role-based access control
- Secure endpoints with proper authorization

## 🧪 Testing

Run tests with:
```bash
mvn test
```

## 📋 Database Schema

### Users Table
```sql
- id (Primary Key)
- full_name
- email (Unique)
- mobile_number (Unique)
- password (Encrypted)
- role (USER/ADMIN)
- created_at
- updated_at
```

### Job Applications Table
```sql
- id (Primary Key)
- full_name
- email
- mobile_number
- phone_number
- role_applied (Indexed)
- years_of_experience
- resume_file_path
- consent_email_communication
- consent_information_accuracy
- application_status (Indexed)
- applied_at
- user_id (Foreign Key)
```

## 🏗️ Technology Stack

- **Spring Boot 3.2.2**
- **Java 17**
- **Spring Security**
- **JWT (jjwt 0.12.3)**
- **Spring Data JPA**
- **Hibernate**
- **H2 Database** (Development)
- **MySQL Support** (Production)
- **Lombok**
- **Bean Validation**
- **Swagger/OpenAPI 3**
- **Maven**

## 🎯 Best Practices Implemented

✅ DTO Pattern - Never expose entities directly  
✅ Clean Code - Well-organized and readable  
✅ Exception Handling - Global exception handler  
✅ Validation - Input validation with Bean Validation  
✅ Security - JWT-based authentication  
✅ Logging - SLF4J logging throughout  
✅ REST API Standards - Proper HTTP status codes  
✅ Database Constraints - Unique constraints and indexes  
✅ Transaction Management - @Transactional where needed  
✅ Modular Architecture - Domain-based packaging  

## 📞 Support

For issues or questions, please contact: support@company.com

## 📄 License

This project is proprietary and confidential.

---

**Made with ❤️ for Job Hiring Portal**

