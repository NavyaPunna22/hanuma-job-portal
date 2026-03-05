# Setup and Installation Guide

Complete step-by-step guide to set up and run the Job Portal Application on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

### Required Software

1. **Node.js** (v18.0 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version`

2. **Java Development Kit (JDK)** (v17 or higher)
   - Download: https://www.oracle.com/java/technologies/downloads/
   - Verify: `java --version`

3. **Maven** (v3.6 or higher)
   - Download: https://maven.apache.org/download.cgi
   - Verify: `mvn --version`

4. **MySQL** (v8.0 or higher)
   - Download: https://dev.mysql.com/downloads/mysql/
   - Verify: `mysql --version`

5. **Git** (optional, for cloning)
   - Download: https://git-scm.com/downloads
   - Verify: `git --version`

### Recommended Tools

- **IDE for Frontend**: VS Code, WebStorm
- **IDE for Backend**: IntelliJ IDEA, Eclipse, VS Code
- **Database Client**: MySQL Workbench, DBeaver, TablePlus
- **API Testing**: Postman, Insomnia

---

## 🚀 Quick Start (Automated)

### Windows Users

1. **Navigate to project directory**:
   ```powershell
   cd C:\Path\To\Job_Portal_Website
   ```

2. **Configure MySQL credentials**:
   Edit `hiring-portal-backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.password=your_mysql_password
   ```

3. **Run database setup script**:
   ```powershell
   .\REBUILD_DATABASE.ps1
   ```
   This will:
   - Create `hiring_portal` database
   - Create tables with proper schema
   - Seed initial data (4 admins + 30 users + 30 applications)

4. **Start both servers**:
   ```powershell
   .\START_SERVERS.ps1
   ```
   This will:
   - Start frontend on http://localhost:5173
   - Start backend on http://localhost:8080

5. **Open browser**:
   Visit http://localhost:5173

---

## 🔧 Manual Setup (Step-by-Step)

### Step 1: Database Setup

#### 1.1 Start MySQL Server

**Windows:**
```powershell
# Check if MySQL service is running
Get-Service MySQL*

# Start MySQL service
Start-Service MySQL80
```

**Mac/Linux:**
```bash
# Start MySQL
sudo service mysql start
# or
sudo systemctl start mysql
```

#### 1.2 Create Database and Tables

**Option A: Using included script**

Navigate to project directory in MySQL client:
```sql
SOURCE C:/Path/To/Job_Portal_Website/hiring-portal-backend/database/schema.sql;
```

**Option B: Manual creation**

```bash
# Connect to MySQL
mysql -u root -p

# In MySQL prompt:
mysql> CREATE DATABASE hiring_portal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
mysql> USE hiring_portal;
mysql> SOURCE C:/Path/To/Job_Portal_Website/hiring-portal-backend/database/schema.sql;
```

#### 1.3 Seed Initial Data (Optional)

```sql
USE hiring_portal;
SOURCE C:/Path/To/Job_Portal_Website/hiring-portal-backend/database/seed_data.sql;
```

This creates:
- **4 Admin accounts**:
  - `admin@company.com` / `admin123`
  - `admin.kumar@company.com` / `password123`
  - `admin.sharma@company.com` / `password123`
  - `admin.patel@company.com` / `password123`

- **30 Regular users**:
  - Format: `[firstname].[lastname]@email.com` / `password123`
  - Examples: `aarav.mehta@email.com`, `diya.reddy@email.com`

- **30 Sample applications** with diverse data

#### 1.4 Verify Database

```sql
-- Check databases
SHOW DATABASES;

-- Use hiring_portal
USE hiring_portal;

-- Check tables
SHOW TABLES;

-- Verify data
SELECT COUNT(*) FROM users;        -- Should show 34 (4 admins + 30 users)
SELECT COUNT(*) FROM job_applications;  -- Should show 30
```

---

### Step 2: Backend Setup

#### 2.1 Navigate to Backend Directory

```bash
cd hiring-portal-backend
```

#### 2.2 Configure Application Properties

Edit `src/main/resources/application.properties`:

```properties
# Server Configuration
server.port=8080

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/hiring_portal
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD_HERE
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=none
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

# File Upload Configuration
spring.servlet.multipart.max-file-size=5MB
spring.servlet.multipart.max-request-size=10MB
file.upload-dir=uploads

# JWT Configuration
jwt.secret=YourSecretKeyHere_ChangeInProduction_MustBeLongAndSecure
jwt.expiration=86400000

# Logging
logging.level.root=INFO
logging.level.com.company.hiringportal=DEBUG
```

**Important**: Change `spring.datasource.password` to your MySQL password!

#### 2.3 Install Dependencies

```bash
mvn clean install
```

This will:
- Download all dependencies
- Compile Java code
- Run tests (if any)
- Package the application

Expected output:
```
[INFO] BUILD SUCCESS
[INFO] Total time: XX.XXX s
```

#### 2.4 Run Backend Server

**Option A: Using Maven**
```bash
mvn spring-boot:run
```

**Option B: Using JAR**
```bash
# First, package the application
mvn clean package

# Run the JAR
java -jar target/hiring-portal-1.0.0.jar
```

**Expected output:**
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::                (v3.x.x)

...
Started HiringPortalApplication in X.XXX seconds
Tomcat started on port(s): 8080 (http)
```

#### 2.5 Verify Backend

Open browser or Postman and test:

**Health Check:**
```
GET http://localhost:8080/actuator/health
# Should return: {"status":"UP"}
```

**Test Login:**
```
POST http://localhost:8080/auth/login
Content-Type: application/json

{
  "email": "admin@company.com",
  "password": "admin123"
}

# Should return JWT token and user data
```

---

### Step 3: Frontend Setup

#### 3.1 Navigate to Frontend Directory

```bash
cd job-portal-app
```

#### 3.2 Install Dependencies

```bash
npm install
# or
yarn install
```

This will install:
- React and ReactDOM
- Vite
- Tailwind CSS
- Axios
- React Router
- React Hook Form
- Framer Motion
- And all other dependencies

Expected duration: 1-3 minutes depending on internet speed.

#### 3.3 Configure API Base URL (Optional)

If your backend is running on a different port or host, edit:

`src/services/axios.js`:
```javascript
const api = axios.create({
  baseURL: 'http://localhost:8080', // Change if needed
  headers: {
    'Content-Type': 'application/json',
  },
});
```

#### 3.4 Run Development Server

```bash
npm run dev
# or
yarn dev
```

**Expected output:**
```
  VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

#### 3.5 Verify Frontend

1. Open browser: http://localhost:5173
2. You should see the Login page
3. Try logging in with admin credentials
4. Navigate to application form

---

## ✅ Post-Installation Verification

### 1. Test Complete Flow

#### Step 1: Login
- URL: http://localhost:5173/login
- Credentials: `admin@company.com` / `admin123`
- Should redirect to `/apply`

#### Step 2: Submit Application
- Fill all required fields
- Select skills from autocomplete
- Upload a PDF resume (sample PDF works)
- Set experience (e.g., 5 years 6 months)
- Submit form
- Should see success message

#### Step 3: View Applications (Admin)
- Navigate to Admin Dashboard
- Should see list of all applications
- Verify your submitted application appears

### 2. Verify Database

```sql
USE hiring_portal;

-- Check latest application
SELECT * FROM job_applications ORDER BY id DESC LIMIT 1;

-- Verify file was uploaded
SELECT resume_file_path FROM job_applications ORDER BY id DESC LIMIT 1;
```

### 3. Verify File Upload

Check if files are saved:
```bash
# Windows
dir hiring-portal-backend\uploads

# Mac/Linux
ls hiring-portal-backend/uploads
```

You should see uploaded PDFs like `resume_1234567890_uuid.pdf`.

---

## 🔥 Troubleshooting

### Issue 1: Backend won't start

**Error**: `Cannot load driver class: com.mysql.cj.jdbc.Driver`

**Solution**:
```bash
mvn clean install -U
```

**Error**: `Access denied for user 'root'@'localhost'`

**Solution**: Wrong MySQL password in `application.properties`

**Error**: `Port 8080 already in use`

**Solution**:
```bash
# Windows - Find and kill process
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :8080
kill -9 <PID>
```

### Issue 2: Frontend won't start

**Error**: `Cannot find module 'react'`

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

**Error**: `Port 5173 already in use`

**Solution**:
```bash
# Kill the process or change port in vite.config.js
```

### Issue 3: CORS Errors

**Error**: `CORS policy: No 'Access-Control-Allow-Origin' header`

**Solution**: Verify backend CORS configuration in `SecurityConfig.java` includes:
```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("http://localhost:5173")
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowCredentials(true);
    }
}
```

### Issue 4: Database Connection Failed

**Error**: `Communications link failure`

**Solution**:
1. Check MySQL service is running
2. Verify MySQL port (default 3306)
3. Test connection:
   ```bash
   mysql -u root -p -h localhost -P 3306
   ```

### Issue 5: File Upload Fails

**Error**: `Cannot upload file`

**Solution**:
1. Create uploads directory:
   ```bash
   mkdir hiring-portal-backend/uploads
   ```
2. Check file size (< 5MB)
3. Check file type (PDF or DOCX only)

---

## 🎯 Testing Credentials

### Admin Accounts
```
admin@company.com / admin123
admin.kumar@company.com / password123
admin.sharma@company.com / password123
admin.patel@company.com / password123
```

### Regular User Accounts (30 users)
```
aarav.mehta@email.com / password123
diya.reddy@email.com / password123
arjun.nair@email.com / password123
ananya.iyer@email.com / password123
vihaan.joshi@email.com / password123
... and 25 more
```

---

## 📁 Directory Structure After Setup

```
Job_Portal_Website/
├── hiring-portal-backend/
│   ├── src/
│   ├── target/                    # ← Generated after mvn install
│   │   └── hiring-portal-1.0.0.jar
│   ├── uploads/                   # ← Created for file uploads
│   │   └── resume_xxx.pdf
│   └── pom.xml
├── job-portal-app/
│   ├── src/
│   ├── node_modules/              # ← Generated after npm install
│   ├── dist/                      # ← Generated after npm run build
│   └── package.json
├── README.md
├── FEATURES.md
├── ARCHITECTURE.md
├── SETUP.md                       # ← This file
├── START_SERVERS.ps1
└── REBUILD_DATABASE.ps1
```

---

## 🚀 Development Workflow

### Daily Development

1. **Start MySQL** (if not auto-start)
2. **Start Backend**: `cd hiring-portal-backend && mvn spring-boot:run`
3. **Start Frontend**: `cd job-portal-app && npm run dev`
4. **Open Browser**: http://localhost:5173
5. **Code, Test, Repeat**

### Making Changes

**Frontend changes**: Hot Module Replacement (HMR) - changes reflect instantly

**Backend changes**: Restart Spring Boot server or use Spring DevTools

**Database changes**: Run SQL scripts or use migrations

### Building for Production

```bash
# Frontend
cd job-portal-app
npm run build
# Output: dist/ directory

# Backend
cd hiring-portal-backend
mvn clean package
# Output: target/hiring-portal-1.0.0.jar
```

---

## 📞 Need Help?

- Check [README.md](README.md) for project overview
- Check [FEATURES.md](FEATURES.md) for feature details
- Check [ARCHITECTURE.md](ARCHITECTURE.md) for technical details
- Review API documentation in `hiring-portal-backend/API_DOCUMENTATION.md`

---

**Setup complete! 🎉 You're ready to develop!**
