# Job Portal - Premium Hiring Platform

A modern, premium job hiring portal built with React, featuring a beautiful UI with glassmorphism effects, smooth animations, and a fully responsive design.

## ✨ Features

- **Premium Authentication Flow**
  - Login & Signup pages with split-screen design
  - Gradient backgrounds with elegant animations
  - Form validation with React Hook Form
  - JWT token-based authentication

- **Job Application System**
  - Auto-filled user information
  - Drag & drop resume upload
  - Role selection dropdown
  - Experience validation
  - Consent checkboxes
  - Beautiful form animations

- **Admin Dashboard**
  - Modern SaaS-style layout
  - Sidebar navigation
  - Search & filter functionality
  - Paginated application table
  - Status management
  - Responsive design

- **Premium UI/UX**
  - Glassmorphism cards
  - Soft gradient color palette (indigo + slate)
  - Smooth hover transitions
  - Framer Motion animations
  - Custom Tailwind components
  - Lucide React icons

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd job-portal-app
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:3004`

## 👥 Demo Credentials

### Regular User
- Email: `user@example.com`
- Password: `password`
- Access: Job Application Page

### Admin User
- Email: `admin@example.com`
- Password: `admin123`
- Access: Admin Dashboard

**Note:** Any email containing "admin" will be treated as an admin account for demo purposes.

## 📁 Project Structure

```
job-portal-app/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Checkbox.jsx
│   │   ├── Dropdown.jsx
│   │   ├── GlassCard.jsx
│   │   ├── GradientButton.jsx
│   │   ├── InputField.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── UploadBox.jsx
│   ├── pages/              # Page components
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── JobApplication.jsx
│   │   └── AdminDashboard.jsx
│   ├── layouts/            # Layout components
│   │   └── AuthLayout.jsx
│   ├── context/            # React Context
│   │   └── AuthContext.jsx
│   ├── services/           # API services
│   │   ├── axios.js
│   │   └── api.js
│   ├── hooks/              # Custom hooks
│   │   └── useLocalStorage.js
│   ├── utils/              # Utility functions
│   │   └── validation.js
│   ├── App.jsx             # Main App component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🎨 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router** - Routing
- **React Hook Form** - Form handling
- **Axios** - HTTP client
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎯 Key Features Breakdown

### Authentication
- Email/password authentication
- Form validation
- Remember me functionality
- Protected routes based on user role

### Job Application
- Personal information fields
- Role selection with dropdown
- Experience validation (positive integers only)
- Resume upload with drag & drop
- File validation (PDF, DOC, DOCX, max 5MB)
- Consent checkboxes with validation
- Auto-fill from user profile

### Admin Dashboard
- Statistics overview
- Application list with search
- Filter by role
- Pagination (5 items per page)
- Sortable table
- Status indicators
- Resume download links

## 🌈 UI Components

### Reusable Components
- **InputField** - Floating label input with icons
- **GradientButton** - Animated gradient button
- **GlassCard** - Glassmorphism card container
- **UploadBox** - Drag & drop file upload
- **Checkbox** - Custom styled checkbox
- **Dropdown** - Select dropdown with icons

### Design Principles
- 2xl rounded corners
- Soft shadows
- No layout shifts on hover
- Smooth transitions
- Clean spacing hierarchy
- Elegant typography

## 🔐 Authentication Flow

1. User lands on login page (default route)
2. Can navigate to signup page
3. After login:
   - Regular users → Job Application page
   - Admin users → Admin Dashboard
4. Routes are protected based on authentication status

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## 🚧 API Integration

Currently using mock data for demonstration. To integrate with a real backend:

1. Create a `.env` file with: `VITE_API_URL=your_api_url`
2. Implement actual API calls in `src/services/api.js`
3. Update authentication logic in `src/context/AuthContext.jsx`

## 📝 Notes

- The application uses localStorage for persisting authentication state
- Axios interceptors are configured for JWT token management
- All forms include comprehensive validation
- Toast notifications provide user feedback
- Admin access is determined by user role in the mock data

## 🎉 Highlights

- **Zero Layout Shifts** - All hover effects use transform for smooth animations
- **Glassmorphism** - Modern glass-like UI elements with backdrop blur
- **Gradient Palette** - Carefully crafted indigo + slate color scheme
- **Micro-interactions** - Subtle animations enhance user experience
- **Accessibility** - Semantic HTML and keyboard navigation support

---

Built with ❤️ using React and modern web technologies

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
