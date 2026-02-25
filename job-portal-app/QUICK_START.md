# 🚀 Quick Start Guide

## Your Job Portal is Ready!

The development server is running at: **http://localhost:5173**

## 📋 Test the Application

### 1. Login as Regular User
- Email: `user@example.com`
- Password: `anything` (6+ characters)
- You'll be redirected to the **Job Application** page

### 2. Login as Admin
- Email: `admin@example.com` (or any email with "admin")
- Password: `anything` (6+ characters)
- You'll be redirected to the **Admin Dashboard**

### 3. Create New Account
- Click "Sign up" on login page
- Fill in the registration form
- After signup, login with your credentials

## 🎯 Features to Test

### Job Application Page
✅ Auto-filled user information  
✅ Drag & drop resume upload (PDF, DOC, DOCX only, max 5MB)  
✅ Role selection dropdown  
✅ Experience validation (only positive integers)  
✅ Required consent checkboxes  
✅ Form validation with error messages  
✅ Smooth animations

### Admin Dashboard
✅ Sidebar navigation  
✅ Search applications by name, email, or mobile  
✅ Filter by role  
✅ Pagination (5 items per page)  
✅ Status indicators  
✅ Hover effects on table rows  
✅ Responsive design

## 🎨 UI/UX Highlights

- **Glassmorphism cards** with backdrop blur
- **Gradient backgrounds** using indigo + slate palette
- **Smooth animations** powered by Framer Motion
- **No layout shifts** on hover (uses transform for scaling)
- **2xl rounded corners** for modern look
- **Custom scrollbars** with Tailwind styling
- **Toast notifications** for user feedback

## 🛠️ Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📱 Test Responsiveness

The app is fully responsive. Test it on:
- Desktop (full features)
- Tablet (optimized layout)
- Mobile (mobile-friendly navigation)

## 🔑 Key Pages & Routes

- `/` or `/login` - Login page (default)
- `/signup` - Registration page
- `/apply` - Job application (protected, user only)
- `/admin/dashboard` - Admin panel (protected, admin only)

## 💡 Tips

1. The app uses **localStorage** for authentication persistence
2. **Mock data** is used for demo purposes
3. Admin status is determined by email containing "admin"
4. All forms have **comprehensive validation**
5. File upload supports drag & drop

## 🎉 Enjoy Your Premium Job Portal!

Built with React, Tailwind CSS, Framer Motion, and modern best practices.
