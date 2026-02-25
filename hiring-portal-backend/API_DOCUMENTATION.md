# API Documentation - Job Hiring Portal

## Base URL
```
Development: http://localhost:8080
Production: https://yourdomain.com
```

## Authentication

All protected endpoints require a JWT Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 📋 API Endpoints

### 1. Authentication APIs

#### 1.1 Register New User

**Endpoint:** `POST /api/auth/register`

**Description:** Register a new user account

**Access:** Public

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "mobileNumber": "9876543210",
  "password": "SecurePass123"
}
```

**Validation Rules:**
- `fullName`: Required, 3-100 characters
- `email`: Required, valid email format
- `mobileNumber`: Required, 10-15 digits
- `password`: Required, minimum 8 characters

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "type": "Bearer",
    "user": {
      "id": 1,
      "fullName": "John Doe",
      "email": "john@example.com",
      "mobileNumber": "9876543210",
      "role": "USER",
      "createdAt": "2026-02-24T10:30:00"
    }
  },
  "timestamp": "2026-02-24T10:30:00"
}
```

**Error Responses:**

*400 Bad Request - Email exists:*
```json
{
  "success": false,
  "message": "Email already exists",
  "data": null,
  "timestamp": "2026-02-24T10:30:00"
}
```

*400 Bad Request - Validation error:*
```json
{
  "success": false,
  "message": "Validation failed",
  "data": null,
  "errors": {
    "email": "Invalid email format",
    "password": "Password must be at least 8 characters"
  },
  "timestamp": "2026-02-24T10:30:00"
}
```

---

#### 1.2 Login User

**Endpoint:** `POST /api/auth/login`

**Description:** Authenticate user and get JWT token

**Access:** Public

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Success Response (200 OK):**
```json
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
      "role": "USER",
      "createdAt": "2026-02-24T10:30:00"
    }
  },
  "timestamp": "2026-02-24T10:30:00"
}
```

**Error Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Invalid email or password",
  "data": null,
  "timestamp": "2026-02-24T10:30:00"
}
```

---

#### 1.3 Get All Users (Admin Only)

**Endpoint:** `GET /api/auth/admin/users`

**Description:** Retrieve list of all registered users

**Access:** Admin only

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": [
    {
      "id": 1,
      "fullName": "Admin User",
      "email": "admin@company.com",
      "mobileNumber": "9999999999",
      "role": "ADMIN",
      "createdAt": "2026-02-24T10:00:00"
    },
    {
      "id": 2,
      "fullName": "John Doe",
      "email": "john@example.com",
      "mobileNumber": "9876543210",
      "role": "USER",
      "createdAt": "2026-02-24T10:30:00"
    }
  ],
  "timestamp": "2026-02-24T10:35:00"
}
```

**Error Response (403 Forbidden):**
```json
{
  "success": false,
  "message": "Access denied",
  "data": null,
  "timestamp": "2026-02-24T10:35:00"
}
```

---

### 2. Job Application APIs

#### 2.1 Submit Job Application

**Endpoint:** `POST /api/applications`

**Description:** Submit a new job application with resume

**Access:** Authenticated users only

**Headers:**
```
Authorization: Bearer <user_jwt_token>
Content-Type: multipart/form-data
```

**Request Body (Multipart Form Data):**

Form field `application` (JSON):
```json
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

Form field `resume` (File): PDF, DOC, or DOCX file (max 5MB)

**Validation Rules:**
- `fullName`: Required
- `email`: Required, valid email
- `mobileNumber`: Required, 10-15 digits
- `phoneNumber`: Optional, 10-15 digits if provided
- `roleApplied`: Required
- `yearsOfExperience`: Required, positive integer
- `consentEmailCommunication`: Required, must be true
- `consentInformationAccuracy`: Required, must be true
- `resume`: Required, PDF/DOC/DOCX, max 5MB

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "data": {
    "id": 1,
    "fullName": "John Doe",
    "email": "john@example.com",
    "mobileNumber": "9876543210",
    "phoneNumber": "9876543210",
    "roleApplied": "Full Stack Developer",
    "yearsOfExperience": 3,
    "resumeFilePath": "a1b2c3d4-e5f6-7890-abcd-ef1234567890.pdf",
    "consentEmailCommunication": true,
    "consentInformationAccuracy": true,
    "applicationStatus": "SUBMITTED",
    "appliedAt": "2026-02-24T11:00:00",
    "userId": 2,
    "userName": "John Doe"
  },
  "timestamp": "2026-02-24T11:00:00"
}
```

**Error Responses:**

*400 Bad Request - Missing resume:*
```json
{
  "success": false,
  "message": "Resume file is required",
  "data": null,
  "timestamp": "2026-02-24T11:00:00"
}
```

*400 Bad Request - File too large:*
```json
{
  "success": false,
  "message": "File size exceeds maximum limit of 5MB",
  "data": null,
  "timestamp": "2026-02-24T11:00:00"
}
```

*400 Bad Request - Invalid file type:*
```json
{
  "success": false,
  "message": "Only PDF, DOC, and DOCX files are allowed",
  "data": null,
  "timestamp": "2026-02-24T11:00:00"
}
```

---

#### 2.2 Get All Applications (Admin Only)

**Endpoint:** `GET /api/applications/admin`

**Description:** Get all job applications with filtering, pagination, and sorting

**Access:** Admin only

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| roleApplied | String | No | - | Filter by role |
| yearsOfExperience | Integer | No | - | Minimum years of experience |
| page | Integer | No | 0 | Page number (0-based) |
| size | Integer | No | 10 | Page size |
| sortBy | String | No | appliedAt | Field to sort by |
| sortDir | String | No | DESC | Sort direction (ASC/DESC) |

**Example Requests:**

Get all applications:
```
GET /api/applications/admin
```

Filter by role:
```
GET /api/applications/admin?roleApplied=Backend Developer
```

Filter by experience and paginate:
```
GET /api/applications/admin?yearsOfExperience=3&page=0&size=10
```

Full filtering with sorting:
```
GET /api/applications/admin?roleApplied=Full Stack Developer&yearsOfExperience=2&page=0&size=20&sortBy=yearsOfExperience&sortDir=DESC
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Applications retrieved successfully",
  "data": {
    "content": [
      {
        "id": 1,
        "fullName": "John Doe",
        "email": "john@example.com",
        "mobileNumber": "9876543210",
        "phoneNumber": "9876543210",
        "roleApplied": "Full Stack Developer",
        "yearsOfExperience": 3,
        "resumeFilePath": "a1b2c3d4-e5f6-7890-abcd-ef1234567890.pdf",
        "consentEmailCommunication": true,
        "consentInformationAccuracy": true,
        "applicationStatus": "SUBMITTED",
        "appliedAt": "2026-02-24T11:00:00",
        "userId": 2,
        "userName": "John Doe"
      }
    ],
    "pageable": {
      "sort": {
        "sorted": true,
        "unsorted": false,
        "empty": false
      },
      "pageNumber": 0,
      "pageSize": 10,
      "offset": 0,
      "paged": true,
      "unpaged": false
    },
    "totalPages": 1,
    "totalElements": 1,
    "last": true,
    "first": true,
    "size": 10,
    "number": 0,
    "sort": {
      "sorted": true,
      "unsorted": false,
      "empty": false
    },
    "numberOfElements": 1,
    "empty": false
  },
  "timestamp": "2026-02-24T11:05:00"
}
```

---

#### 2.3 Update Application Status (Admin Only)

**Endpoint:** `PUT /api/applications/admin/{id}/status`

**Description:** Update the status of a job application

**Access:** Admin only

**Headers:**
```
Authorization: Bearer <admin_jwt_token>
Content-Type: application/json
```

**Path Parameters:**
- `id`: Application ID (Long)

**Request Body:**
```json
{
  "status": "REVIEWED"
}
```

**Valid Status Values:**
- `SUBMITTED`
- `REVIEWED`
- `REJECTED`
- `ACCEPTED`

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Application status updated successfully",
  "data": {
    "id": 1,
    "fullName": "John Doe",
    "email": "john@example.com",
    "mobileNumber": "9876543210",
    "phoneNumber": "9876543210",
    "roleApplied": "Full Stack Developer",
    "yearsOfExperience": 3,
    "resumeFilePath": "a1b2c3d4-e5f6-7890-abcd-ef1234567890.pdf",
    "consentEmailCommunication": true,
    "consentInformationAccuracy": true,
    "applicationStatus": "REVIEWED",
    "appliedAt": "2026-02-24T11:00:00",
    "userId": 2,
    "userName": "John Doe"
  },
  "timestamp": "2026-02-24T11:10:00"
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Application not found with id: 999",
  "data": null,
  "timestamp": "2026-02-24T11:10:00"
}
```

---

### 3. File Access

#### 3.1 Download Resume

**Endpoint:** `GET /uploads/{filename}`

**Description:** Download uploaded resume file

**Access:** Public (in development), should be restricted in production

**Example:**
```
GET /uploads/a1b2c3d4-e5f6-7890-abcd-ef1234567890.pdf
```

**Response:** File download

---

## 🔒 Error Codes

| HTTP Status | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (validation errors) |
| 401 | Unauthorized (invalid credentials) |
| 403 | Forbidden (insufficient permissions) |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## 📝 Common Error Response Format

```json
{
  "success": false,
  "message": "Error message here",
  "data": null,
  "errors": {
    "field1": "Error for field1",
    "field2": "Error for field2"
  },
  "timestamp": "2026-02-24T10:30:00"
}
```

---

## 🧪 Testing with cURL

### Register User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "mobileNumber": "9876543210",
    "password": "Test123456"
  }'
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123456"
  }'
```

### Submit Application
```bash
curl -X POST http://localhost:8080/api/applications \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F 'application={"fullName":"Test User","email":"test@example.com","mobileNumber":"9876543210","roleApplied":"Backend Developer","yearsOfExperience":3,"consentEmailCommunication":true,"consentInformationAccuracy":true};type=application/json' \
  -F 'resume=@/path/to/resume.pdf'
```

### Get Applications (Admin)
```bash
curl -X GET http://localhost:8080/api/applications/admin \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN"
```

### Update Status (Admin)
```bash
curl -X PUT http://localhost:8080/api/applications/admin/1/status \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "REVIEWED"
  }'
```

---

## 📚 Additional Resources

- **Swagger UI:** http://localhost:8080/swagger-ui.html
- **API Docs:** http://localhost:8080/api-docs
- **H2 Console:** http://localhost:8080/h2-console

---

**Last Updated:** February 24, 2026

