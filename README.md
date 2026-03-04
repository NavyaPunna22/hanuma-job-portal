# Job Portal Application

A full-stack web application for managing job applications with role-based access control. Built with React and Spring Boot, featuring a modern UI and robust backend architecture.

## 🚀 Project Overview

This is a comprehensive job portal system that allows users to submit job applications and administrators to manage them efficiently. The application features intelligent form handling, multi-skill selection, and a powerful admin dashboard.

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Documentation](#documentation)
- [Database](#database)
- [API Endpoints](#api-endpoints)

## ✨ Features

### For Applicants
- **User Authentication**: Secure signup/login with JWT tokens
- **Smart Application Form**: 
  - Auto-fill user details from profile
  - Intelligent skill autocomplete with 200+ technologies
  - Visual skill tags (add/remove multiple skills)
  - Dual dropdown for experience (Years + Months)
  - Resume upload support (PDF/DOCX)
  - Real-time form validation
  - Error handling with user-friendly messages

### For Administrators
- **Dashboard**: View all submitted applications
- **Advanced Filtering**: Filter by role, status, experience, skills
- **Application Management**: Review, approve, or reject applications
- **User Management**: 30+ seeded users ready for testing
- **Data Insights**: Track application statistics

### Technical Features
- Responsive design (mobile, tablet, desktop)
- Glass-morphism UI with modern aesthetics
- Real-time validation feedback
- Secure file upload handling
- RESTful API architecture
- Clean separation of concerns

## 🛠 Technology Stack

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Form Management**: React Hook Form
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router
- **Notifications**: React Hot Toast

### Backend
- **Framework**: Spring Boot 3.x
- **Language**: Java 17
- **Database**: MySQL 8.0
- **Security**: Spring Security + JWT
- **ORM**: Spring Data JPA / Hibernate
- **DTO Mapping**: MapStruct
- **File Storage**: Local file system
- **Build Tool**: Maven

### Database
- **Type**: Relational (MySQL)
- **Tables**: users, job_applications
- **Features**: Indexing, constraints, audit timestamps

## 📁 Project Structure

```
Job_Portal_Website/
├── job-portal-app/              # React Frontend
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── SkillSelector.jsx    # Multi-skill autocomplete
│   │   │   ├── InputField.jsx
│   │   │   ├── Dropdown.jsx
│   │   │   └── ...
│   │   ├── pages/               # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── JobApplication.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── services/            # API service layer
│   │   ├── context/             # React Context (Auth)
│   │   ├── hooks/               # Custom React hooks
│   │   ├── data/                # Static data (technologies)
│   │   └── utils/               # Utility functions
│   ├── public/
│   └── package.json
│
├── hiring-portal-backend/       # Spring Boot Backend
│   ├── src/main/java/com/company/hiringportal/
│   │   ├── authentication/      # Auth module
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   ├── dto/
│   │   │   └── entity/
│   │   ├── jobapplication/      # Job application module
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   ├── repository/
│   │   │   ├── dto/
│   │   │   ├── entity/
│   │   │   └── mapper/
│   │   ├── common/              # Shared utilities
│   │   │   ├── exception/
│   │   │   └── security/
│   │   └── HiringPortalApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── database/                # SQL scripts
│   │   ├── schema.sql
│   │   └── seed_data.sql
│   └── pom.xml
│
├── START_SERVERS.ps1            # Start both servers
├── REBUILD_DATABASE.ps1         # Rebuild database
└── README.md                    # This file
```

## 🚦 Getting Started

### Prerequisites
- **Node.js** 18+ and npm/yarn
- **Java** 17+
- **Maven** 3.6+
- **MySQL** 8.0+

### Quick Start

1. **Clone the repository**
   ```bash
   cd Job_Portal_Website
   ```

2. **Setup Database**
   ```powershell
   .\REBUILD_DATABASE.ps1
   ```
   This creates the database, tables, and seeds initial data (3 admins + 30 users + 30 applications).

3. **Start Both Servers**
   ```powershell
   .\START_SERVERS.ps1
   ```
   This starts:
   - Frontend: http://localhost:5173
   - Backend: http://localhost:8080

### Manual Setup

#### Backend Setup
```bash
cd hiring-portal-backend
mvn clean install
mvn spring-boot:run
```

#### Frontend Setup
```bash
cd job-portal-app
npm install
npm run dev
```

## 📚 Documentation

- **[Frontend Quick Start](job-portal-app/QUICK_START.md)** - Frontend setup guide
- **[Backend Quick Start](hiring-portal-backend/QUICK_START.md)** - Backend setup guide
- **[API Documentation](hiring-portal-backend/API_DOCUMENTATION.md)** - REST API reference
- **[Deployment Guide](hiring-portal-backend/DEPLOYMENT_GUIDE.md)** - Production deployment

## 🗄 Database

### Users Table
- Pre-seeded with 4 admins and 30 regular users
- All passwords: `password123`
- Roles: `ADMIN`, `USER`

### Job Applications Table
- 30 sample applications with diverse data
- Fields: personal info, skills, experience, CTC, resume, status
- Indexed for optimal query performance

### Default Admin Credentials
```
Email: admin@company.com
Password: admin123

Email: admin.kumar@company.com
Password: password123

Email: admin.sharma@company.com
Password: password123

Email: admin.patel@company.com
Password: password123
```

## 🔌 API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - User login
- `GET /auth/user/{id}` - Get user details

### Job Applications
- `POST /applications` - Submit application (with file upload)
- `GET /applications` - Get all applications (Admin only)
- `GET /applications/{id}` - Get application by ID

For complete API documentation, see [API_DOCUMENTATION.md](hiring-portal-backend/API_DOCUMENTATION.md).

## 🎨 Key Features Implemented

### 1. Multi-Skill Autocomplete
- 200+ pre-loaded technology options
- Real-time filtering as you type
- Visual chip-based selection
- Duplicate prevention
- Easy removal of selected skills

### 2. Experience Tracking
- Separate dropdowns for Years (0-30) and Months (0-11)
- Stored as formatted string: "X Years Y Months"
- Optional calculated field for current experience

### 3. File Upload
- Resume upload with validation
- Supported formats: PDF, DOCX
- Size limit: 5MB
- Stored in server's `uploads/` directory

### 4. Form Security
- JWT-based authentication
- Protected routes
- CORS enabled for frontend
- Password hashing with BCrypt
- File upload validation

### 5. Admin Dashboard
- View all applications
- Filter by multiple criteria
- Responsive table design
- Status management

## 🧪 Testing

### Test Accounts
You can login with any of the 30 pre-seeded users:
- Email format: `[firstname].[lastname]@email.com`
- Password: `password123`

Examples:
- `aarav.mehta@email.com` / `password123`
- `diya.reddy@email.com` / `password123`

## 🔧 Configuration

### Backend Configuration
Edit `hiring-portal-backend/src/main/resources/application.properties`:
```properties
server.port=8080
spring.datasource.url=jdbc:mysql://localhost:3306/hiring_portal
spring.datasource.username=root
spring.datasource.password=your_password
```

### Frontend Configuration
Edit `job-portal-app/src/services/axios.js` for API base URL.

## 🤝 Contributing

This is a learning/portfolio project. Feel free to fork and modify as needed.

## 📄 License

This project is for educational purposes.

## 👨‍💻 Development

### Building for Production

**Frontend:**
```bash
cd job-portal-app
npm run build
```

**Backend:**
```bash
cd hiring-portal-backend
mvn clean package
```

The JAR file will be in `target/` directory.

## 🐛 Troubleshooting

### Backend won't start
- Check if MySQL is running
- Verify database credentials in `application.properties`
- Ensure port 8080 is free

### Frontend won't start
- Run `npm install` to install dependencies
- Check if port 5173 is available
- Clear node_modules and reinstall if needed

### CORS errors
- Ensure backend CORS configuration includes frontend URL
- Check if backend is running on port 8080

## 📞 Support

For issues or questions, check the documentation files in respective folders.
