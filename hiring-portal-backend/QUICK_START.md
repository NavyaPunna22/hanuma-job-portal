# Quick Start Guide - Job Hiring Portal Backend

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Java 17+ installed
- Maven 3.6+ installed

### Step 1: Navigate to Project Directory
```bash
cd hiring-portal-backend
```

### Step 2: Build the Project
```bash
mvn clean install
```

### Step 3: Run the Application
```bash
mvn spring-boot:run
```

Or run the JAR directly:
```bash
java -jar target/hiring-portal-1.0.0.jar
```

### Step 4: Verify Application is Running

Open your browser and visit:
- **Application:** http://localhost:8080
- **Swagger UI:** http://localhost:8080/swagger-ui.html
- **H2 Console:** http://localhost:8080/h2-console

### Step 5: Test the API

#### Default Users:
**Admin:**
- Email: `admin@company.com`
- Password: `admin123`

**User:**
- Email: `user@test.com`
- Password: `user123`

#### Test Login (using cURL):
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@company.com",
    "password": "admin123"
  }'
```

#### Test Login (using Postman):
1. Open Postman
2. Create new POST request to `http://localhost:8080/api/auth/login`
3. Set Body type to `raw` and format to `JSON`
4. Add request body:
```json
{
  "email": "admin@company.com",
  "password": "admin123"
}
```
5. Click Send
6. Copy the token from response

---

## 📋 Common Commands

### Build without tests
```bash
mvn clean install -DskipTests
```

### Run tests only
```bash
mvn test
```

### Package as JAR
```bash
mvn clean package
```

### Run with production profile
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=prod
```

Or:
```bash
java -jar -Dspring.profiles.active=prod target/hiring-portal-1.0.0.jar
```

---

## 🗄️ H2 Database Console

Access at: http://localhost:8080/h2-console

**Connection Details:**
- JDBC URL: `jdbc:h2:mem:hiringportal`
- Username: `sa`
- Password: (leave empty)

---

## 📚 API Endpoints Quick Reference

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/admin/users` - Get all users (Admin)

### Job Applications
- `POST /api/applications` - Submit application (Auth required)
- `GET /api/applications/admin` - Get all applications (Admin)
- `PUT /api/applications/admin/{id}/status` - Update status (Admin)

---

## 🧪 Test Workflow

### 1. Register a New User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Jane Doe",
    "email": "jane@example.com",
    "mobileNumber": "9876543210",
    "password": "jane123456"
  }'
```

Save the token from response.

### 2. Submit a Job Application
Create a test PDF file named `resume.pdf`, then:

```bash
curl -X POST http://localhost:8080/api/applications \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -F 'application={"fullName":"Jane Doe","email":"jane@example.com","mobileNumber":"9876543210","phoneNumber":"9876543210","roleApplied":"Backend Developer","yearsOfExperience":3,"consentEmailCommunication":true,"consentInformationAccuracy":true};type=application/json' \
  -F 'resume=@resume.pdf'
```

### 3. View Applications as Admin
First login as admin, then:

```bash
curl -X GET http://localhost:8080/api/applications/admin \
  -H "Authorization: Bearer ADMIN_TOKEN_HERE"
```

### 4. Update Application Status
```bash
curl -X PUT http://localhost:8080/api/applications/admin/1/status \
  -H "Authorization: Bearer ADMIN_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{"status": "REVIEWED"}'
```

---

## 🔧 Troubleshooting

### Port 8080 already in use
Change port in `application.properties`:
```properties
server.port=8081
```

### Out of memory
Increase heap size:
```bash
java -Xms512m -Xmx2g -jar target/hiring-portal-1.0.0.jar
```

### Cannot connect to database
Check if H2 is properly configured in `application.properties`

---

## 📖 Documentation

- **README:** [README.md](README.md)
- **API Documentation:** [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- **Deployment Guide:** [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

---

## 🎯 Project Structure

```
hiring-portal-backend/
├── src/
│   ├── main/
│   │   ├── java/com/company/hiringportal/
│   │   │   ├── authentication/      # Auth module
│   │   │   ├── jobapplication/      # Job app module
│   │   │   ├── common/              # Shared components
│   │   │   └── HiringPortalApplication.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── application-prod.properties
│   └── test/
├── database/
│   └── schema.sql
├── pom.xml
├── README.md
├── API_DOCUMENTATION.md
├── DEPLOYMENT_GUIDE.md
└── QUICK_START.md
```

---

## ✨ Features Checklist

✅ User Registration & Login  
✅ JWT Authentication  
✅ Role-based Authorization  
✅ Job Application Submission  
✅ File Upload (Resume)  
✅ Admin Dashboard APIs  
✅ Filtering & Pagination  
✅ Status Management  
✅ Global Exception Handling  
✅ API Documentation (Swagger)  
✅ Input Validation  
✅ Database Indexing  
✅ CORS Configuration  
✅ Production Ready  

---

## 📞 Need Help?

- Check the [README.md](README.md) for detailed information
- Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
- See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for production deployment

---

**Happy Coding! 🚀**

