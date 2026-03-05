# Technical Architecture

Complete technical overview of the Job Portal Application architecture, design patterns, and implementation details.

## 🏗️ System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Client Browser                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │         React Application (Port 5173)             │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐ │  │
│  │  │   Pages    │  │ Components │  │  Services  │ │  │
│  │  └────────────┘  └────────────┘  └────────────┘ │  │
│  │         └──────────────┬──────────────┘          │  │
│  │                   Axios HTTP                      │  │
│  └─────────────────────────┬────────────────────────┘  │
└────────────────────────────┼──────────────────────────┘
                             │
                     REST API over HTTP
                             │
┌────────────────────────────┼──────────────────────────┐
│         Spring Boot Backend (Port 8080)               │
│  ┌──────────────────────────────────────────────────┐ │
│  │            Spring Security + JWT                  │ │
│  └─────────────────────┬────────────────────────────┘ │
│  ┌─────────────────────┴────────────────────────────┐ │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐ │ │
│  │  │Controllers │→ │  Services  │→ │Repositories│ │ │
│  │  └────────────┘  └────────────┘  └────────────┘ │ │
│  │         │              │                │        │ │
│  │    ┌────┴────┐    ┌────┴────┐    ┌────┴────┐  │ │
│  │    │  DTOs   │    │Entities │    │   JPA   │  │ │
│  │    └─────────┘    └─────────┘    └─────────┘  │ │
│  └──────────────────────────┬───────────────────────┘ │
└─────────────────────────────┼─────────────────────────┘
                              │
                         JDBC/JPA
                              │
┌─────────────────────────────┼─────────────────────────┐
│                    MySQL Database                     │
│  ┌──────────────┐         ┌──────────────────────┐   │
│  │ users table  │         │ job_applications     │   │
│  └──────────────┘         └──────────────────────┘   │
└───────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────┐
│              File System (uploads/)                    │
│         PDF and DOCX Resume Storage                   │
└───────────────────────────────────────────────────────┘
```

## 🎨 Frontend Architecture

### Technology Stack
- **Framework**: React 18.2
- **Build Tool**: Vite 5.x
- **Language**: JavaScript (ES6+)
- **Styling**: Tailwind CSS 3.x
- **UI Components**: Custom components
- **State Management**: React Context API + useState/useReducer
- **Form Management**: React Hook Form 7.x
- **HTTP Client**: Axios
- **Routing**: React Router DOM 6.x
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

### Folder Structure

```
src/
├── assets/              # Static assets (images, fonts)
├── components/          # Reusable UI components
│   ├── Checkbox.jsx
│   ├── Dropdown.jsx
│   ├── ErrorBoundary.jsx
│   ├── GlassCard.jsx
│   ├── GradientButton.jsx
│   ├── InputField.jsx
│   ├── LogoutModal.jsx
│   ├── ProtectedRoute.jsx
│   ├── SkillSelector.jsx     # ⭐ Custom skill autocomplete
│   ├── TextAreaField.jsx
│   └── UploadBox.jsx
├── context/             # React Context for global state
│   └── AuthContext.jsx       # Authentication state management
├── data/                # Static data and constants
│   ├── jobRoles.js           # 50+ job roles
│   └── technologies.js       # 200+ technologies for autocomplete
├── hooks/               # Custom React hooks
│   ├── index.js
│   ├── useApplications.js
│   ├── useLocalStorage.js
│   ├── useLogin.js
│   ├── useSignup.js
│   ├── useSubmitApplication.js
│   └── useUsers.js
├── layouts/             # Layout components
│   └── AuthLayout.jsx
├── pages/               # Page-level components
│   ├── AdminDashboard.jsx
│   ├── JobApplication.jsx
│   ├── Login.jsx
│   ├── QualifiedApplicants.jsx
│   ├── QualifiedApplicantsForRole.jsx
│   ├── QualifiedApplications.jsx
│   └── Signup.jsx
├── schemas/             # Validation schemas
│   ├── index.js
│   ├── jobApplicationSchema.js
│   ├── loginSchema.js
│   └── signupSchema.js
├── services/            # API service layer
│   ├── adminService.js
│   ├── api.js                # Axios instance with interceptors
│   ├── applicationService.js # Application CRUD operations
│   ├── authService.js        # Authentication API calls
│   └── axios.js              # Axios configuration
├── utils/               # Utility functions
│   ├── errorHandler.js       # Centralized error handling
│   └── validation.js         # Validation helpers
├── App.jsx              # Root component with routes
├── main.jsx             # Entry point
└── index.css            # Global styles
```

### Design Patterns

#### 1. Container/Presentational Pattern
- **Container components**: Handle logic and state (Pages)
- **Presentational components**: Handle UI rendering (Components)

#### 2. Custom Hooks Pattern
- Extract reusable logic into custom hooks
- Examples: `useLogin`, `useSignup`, `useApplications`

#### 3. Context API for Global State
```javascript
// AuthContext provides authentication state globally
const { user, token, login, logout } = useAuth();
```

#### 4. Service Layer Pattern
- Separate API calls from components
- Centralized error handling
- Request/response transformation

```javascript
// services/authService.js
export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};
```

#### 5. Protected Routes
```javascript
<Route
  path="/apply"
  element={
    <ProtectedRoute>
      <JobApplication />
    </ProtectedRoute>
  }
/>
```

### State Management Strategy

#### Local Component State
- Form inputs (React Hook Form)
- UI state (modals, dropdowns)
- Loading/error states

#### Context State
- Authentication (user, token)
- Shared across entire app

#### Server State
- Fetched via Axios
- Cached in component state
- Re-fetched on mount or explicit trigger

### Component Communication

```
Parent Component
    ├── Props Down ↓
    └── Callbacks Up ↑
Child Component
```

### Form Management

**React Hook Form** for:
- Form state management
- Validation
- Error handling
- Submission handling

```javascript
const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm({
  defaultValues: { /* ... */ }
});
```

### API Integration

**Axios Configuration:**
```javascript
// Request interceptor (add JWT token)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor (handle errors globally)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Logout user
    }
    return Promise.reject(error);
  }
);
```

## 🔧 Backend Architecture

### Technology Stack
- **Framework**: Spring Boot 3.2.x
- **Language**: Java 17
- **Build Tool**: Maven 3.9+
- **Database**: MySQL 8.0
- **ORM**: Hibernate (Spring Data JPA)
- **Security**: Spring Security + JWT
- **DTO Mapping**: MapStruct
- **Validation**: Jakarta Bean Validation
- **Server**: Embedded Tomcat

### Layered Architecture

```
┌─────────────────────────────────────────┐
│         Controller Layer                │  ← REST API endpoints
│  - Request validation                   │  ← @RestController
│  - Response formatting                  │  ← @RequestMapping
│  - Exception handling                   │
└──────────────┬──────────────────────────┘
               │
┌──────────────┴──────────────────────────┐
│           Service Layer                  │  ← Business logic
│  - Business rules                        │  ← @Service
│  - Transaction management                │  ← @Transactional
│  - DTO ↔ Entity conversion              │
└──────────────┬──────────────────────────┘
               │
┌──────────────┴──────────────────────────┐
│        Repository Layer                  │  ← Data access
│  - Database operations                   │  ← @Repository
│  - JPA queries                           │  ← extends JpaRepository
│  - Custom queries                        │
└──────────────┬──────────────────────────┘
               │
┌──────────────┴──────────────────────────┐
│          Database Layer                  │  ← MySQL
│  - Tables, indexes                       │
│  - Constraints, relationships            │
└─────────────────────────────────────────┘
```

### Module Structure

```
com.company.hiringportal/
├── authentication/              # Authentication module
│   ├── controller/
│   │   └── AuthController.java      # /auth/** endpoints
│   ├── dto/
│   │   ├── LoginRequest.java
│   │   ├── SignupRequest.java
│   │   └── AuthResponse.java
│   ├── entity/
│   │   └── User.java                # User entity
│   ├── repository/
│   │   └── UserRepository.java
│   └── service/
│       └── AuthService.java         # Authentication logic
│
├── jobapplication/              # Job application module
│   ├── controller/
│   │   └── JobApplicationController.java  # /applications/** endpoints
│   ├── dto/
│   │   ├── JobApplicationRequest.java     # Create application DTO
│   │   └── JobApplicationDto.java         # Response DTO
│   ├── entity/
│   │   └── JobApplication.java            # JobApplication entity
│   ├── mapper/
│   │   └── JobApplicationMapper.java      # MapStruct mapper
│   ├── repository/
│   │   └── JobApplicationRepository.java  # JPA repository
│   └── service/
│       └── JobApplicationService.java     # Business logic
│
├── common/                      # Shared utilities
│   ├── exception/
│   │   ├── GlobalExceptionHandler.java    # @ControllerAdvice
│   │   ├── ResourceNotFoundException.java
│   │   └── ValidationException.java
│   └── security/
│       ├── JwtAuthenticationFilter.java   # JWT filter
│       ├── JwtTokenProvider.java          # JWT utility
│       └── SecurityConfig.java            # Security configuration
│
└── HiringPortalApplication.java # Main application class
```

### Design Patterns

#### 1. Layered Architecture
- Clear separation of concerns
- Each layer has specific responsibility
- Dependencies flow downward only

#### 2. Repository Pattern
```java
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
}
```

#### 3. Service Pattern
```java
@Service
@Transactional
public class AuthService {
    private final UserRepository userRepository;
    private final JwtTokenProvider tokenProvider;
    
    public AuthResponse login(LoginRequest request) {
        // Business logic
    }
}
```

#### 4. DTO Pattern
- Separate API models from entities
- MapStruct for automatic mapping
- Request validation on DTOs

```java
@Data
public class JobApplicationRequest {
    @NotBlank
    private String firstName;
    
    @Email
    private String email;
    
    @NotNull
    private MultipartFile resume;
}
```

#### 5. Builder Pattern
```java
JobApplication application = JobApplication.builder()
    .firstName(request.getFirstName())
    .lastName(request.getLastName())
    .email(request.getEmail())
    .build();
```

### Security Architecture

#### JWT-Based Authentication Flow

```
1. User Login
   └→ POST /auth/login {email, password}
      └→ Validate credentials
         └→ Generate JWT token
            └→ Return {token, user}

2. Authenticated Request
   └→ GET /applications (with Authorization: Bearer <token>)
      └→ JwtAuthenticationFilter extracts token
         └→ Validate token signature & expiration
            └→ Extract user from token
               └→ Set SecurityContext
                  └→ Proceed to controller

3. Token Expiration
   └→ Token expires after 24 hours
      └→ User must login again
         └→ New token issued
```

#### Security Configuration

```java
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) {
        http
            .csrf().disable() // For REST API
            .cors().and() // Enable CORS
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/auth/**").permitAll()
                .requestMatchers("/applications/**").authenticated()
            )
            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }
}
```

### Database Design

#### Entity Relationships

```
┌─────────────────┐
│     User        │
│─────────────────│
│ id (PK)         │
│ full_name       │
│ email (UK)      │
│ mobile (UK)     │
│ password        │
│ role            │
│ created_at      │
│ updated_at      │
└─────────────────┘
        │
        │ (No FK relationship - intentional)
        │
        ↓
┌─────────────────────────┐
│   JobApplication        │
│─────────────────────────│
│ id (PK)                 │
│ first_name              │
│ last_name               │
│ email                   │ ← Stored separately
│ contact                 │
│ role_applied            │
│ location                │
│ skill_set               │
│ years_of_experience     │
│ current_experience_years│
│ current_ctc             │
│ expected_ctc            │
│ ready_to_relocate       │
│ about_yourself          │
│ resume_file_path        │
│ application_status      │
│ applied_at              │
└─────────────────────────┘
```

#### Indexing Strategy

**Users Table:**
- Primary Key: `id`
- Unique Index: `email`
- Unique Index: `mobile_number`

**Job Applications Table:**
- Primary Key: `id`
- Index: `email`
- Index: `role_applied`
- Index: `application_status`
- Index: `years_of_experience`
- Index: `current_experience_years`
- Index: `applied_at` (DESC)
- Composite Index: `(email, application_status)`

### File Upload Architecture

```
Client                Server                    File System
  │                      │                           │
  │ POST /applications   │                           │
  │ (multipart/form-data)│                           │
  ├─────────────────────→│                           │
  │                      │                           │
  │                      │ Validate file             │
  │                      │ (type, size)              │
  │                      │                           │
  │                      │ Generate unique filename  │
  │                      │                           │
  │                      │ Save file                 │
  │                      ├──────────────────────────→│
  │                      │                  uploads/ │
  │                      │                  resume_xxx.pdf
  │                      │                           │
  │                      │ Save path to DB           │
  │                      │                           │
  │  Success Response    │                           │
  │←─────────────────────┤                           │
```

**Storage:**
- Location: `uploads/` directory
- Filename: `resume_<timestamp>_<uuid>.<extension>`
- Access: Via file path stored in database

## 🔄 Data Flow

### Login Flow

```
1. User enters credentials
   ↓
2. Frontend validates form
   ↓
3. POST /auth/login
   ↓
4. Backend validates credentials
   ↓
5. Generate JWT token
   ↓
6. Return token + user data
   ↓
7. Store token in localStorage
   ↓
8. Set AuthContext state
   ↓
9. Redirect to application form
```

### Application Submission Flow

```
1. User fills form
   ↓
2. Select skills (autocomplete)
   ↓
3. Upload resume
   ↓
4. Frontend validation (React Hook Form)
   ↓
5. Convert skills array to comma-separated string
   ↓
6. Format experience: "X Years Y Months"
   ↓
7. Create FormData with file + JSON data
   ↓
8. POST /applications (with JWT token)
   ↓
9. Backend validates token
   ↓
10. Backend validates request DTO
    ↓
11. Save file to disk
    ↓
12. Save application to database
    ↓
13. Return success response
    ↓
14. Show success toast
    ↓
15. Reset form
```

### Admin Dashboard Data Flow

```
1. Admin logs in
   ↓
2. Navigate to dashboard
   ↓
3. GET /applications (with JWT token)
   ↓
4. Backend validates admin role
   ↓
5. Fetch all applications from DB
   ↓
6. Convert entities to DTOs
   ↓
7. Return application list
   ↓
8. Render table with data
   ↓
9. Apply filters/search (client-side)
   ↓
10. Display filtered results
```

## 🔐 Security Measures

### Authentication Security
- ✅ Password hashing with BCrypt (cost factor: 10)
- ✅ JWT with HMAC-SHA256 signature
- ✅ Token expiration (24 hours)
- ✅ Secure token storage (localStorage)
- ✅ Automatic logout on token expiration

### Input Validation
- ✅ Frontend: React Hook Form validation
- ✅ Backend: Jakarta Bean Validation annotations
- ✅ SQL Injection: Parameterized queries (JPA)
- ✅ XSS Prevention: Input sanitization

### File Upload Security
- ✅ MIME type validation
- ✅ File extension whitelist (PDF, DOCX)
- ✅ File size limit (5MB)
- ✅ Unique filename generation (prevents overwrite)
- ✅ Stored outside web root

### API Security
- ✅ CORS configuration
- ✅ JWT-based authentication
- ✅ Role-based access control
- ✅ HTTPS ready (production)

## 📊 Performance Optimizations

### Frontend
- Code splitting by route
- Lazy loading components
- Memoization (React.memo)
- Debounced autocomplete search
- Efficient re-renders
- Build optimization (Vite)

### Backend
- Database connection pooling (HikariCP)
- Query optimization with indexes
- Lazy loading for JPA relations
- Pagination support (ready)
- Transaction management

### Database
- Proper indexing on frequently queried columns
- Normalized schema
- Efficient data types
- Query optimization

## 🛠️ Development Tools

### Frontend
- **Vite**: Fast development server, HMR
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **React DevTools**: Component debugging

### Backend
- **Maven**: Dependency management, build
- **IntelliJ IDEA**: IDE
- **Postman**: API testing
- **MySQL Workbench**: Database management

## 📦 Build & Deployment

### Frontend Build
```bash
npm run build
# Output: dist/
# Contains: optimized HTML, CSS, JS
```

### Backend Build
```bash
mvn clean package
# Output: target/hiring-portal-1.0.0.jar
# Executable JAR with embedded Tomcat
```

### Deployment Options
- **Frontend**: Netlify, Vercel, AWS S3 + CloudFront
- **Backend**: AWS EC2, Heroku, DigitalOcean
- **Database**: AWS RDS, managed MySQL
- **Files**: AWS S3, Azure Blob Storage

---

This architecture ensures **scalability**, **maintainability**, **security**, and **performance** for the Job Portal Application.
