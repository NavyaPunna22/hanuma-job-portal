# 🚀 Quick Deployment Guide - Job Portal Improvements

## Prerequisites
- MySQL running on localhost:3306
- Java 17+
- Node.js 18+
- Maven installed

---

## Step 1: Database Migration

### Option A: Fresh Database
If starting fresh, the schema.sql already includes all new fields.

```bash
cd hiring-portal-backend
mysql -u root -p
```

```sql
DROP DATABASE IF EXISTS job_portal;
CREATE DATABASE job_portal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE job_portal;
SOURCE database/schema.sql;
```

### Option B: Existing Database (Recommended)
If you have existing data, run the migration script:

```bash
cd hiring-portal-backend
mysql -u root -p job_portal < database/migration_add_address_consent.sql
```

This will:
- Add `address` column
- Add `consent_accepted` column
- Remove old consent columns
- Preserve existing application data

---

## Step 2: Backend Restart

### Stop Current Backend
Press `Ctrl+C` in the terminal running the backend

### Clean and Restart
```bash
cd hiring-portal-backend
mvn clean compile
mvn spring-boot:run
```

**Wait for:** "Started HiringPortalApplication" message

---

## Step 3: Frontend Restart (if needed)

```bash
cd job-portal-app
npm run dev
```

---

## Step 4: Test the Application

### 1. Login as Admin
- URL: http://localhost:3004/login
- Email: superadmin@jobportal.com
- Password: password123

### 2. Test Application Form
- Logout and login as regular user OR
- Navigate to /apply page
- Fill all fields including:
  ✅ Full Name
  ✅ Email
  ✅ Phone Number
  ✅ Role
  ✅ Experience
  ✅ **Address (NEW)** - textarea field
  ✅ Resume upload
  ✅ **Consent checkbox (NEW)** - must be checked

### 3. Submit and Verify
- Click "Submit Application"
- Should see success toast
- Check database:
  ```sql
  USE job_portal;
  SELECT id, full_name, address, consent_accepted FROM job_applications ORDER BY id DESC LIMIT 1;
  ```

### 4. Test Validation
Try submitting with:
- ❌ Empty address → Should show inline error
- ❌ Unchecked consent → Should show inline error
- ❌ No file uploaded → Should show toast error

---

## Expected Behavior

### ✅ Success Case
- Form submits successfully
- Toast: "Application submitted successfully!"
- Form resets
- Data saved in MySQL with address and consent_accepted = true

### ❌ Validation Errors
- Inline red text appears below each invalid field
- Error banner at top with clickable field links
- No toast for field validation (only for resume/network errors)

---

## Admin Dashboard Test

1. Login as admin
2. Navigate to dashboard
3. View applications table
4. Should see address and consent fields in application details (if implemented in admin view)

---

## Common Issues

### Issue: Backend fails to start
**Solution:** Run migration script to add missing columns
```bash
mysql -u root -p job_portal < hiring-portal-backend/database/migration_add_address_consent.sql
```

### Issue: "Column 'address' not found"
**Solution:** Database not migrated
```bash
mysql -u root -p job_portal
ALTER TABLE job_applications ADD COLUMN address TEXT NOT NULL DEFAULT '';
ALTER TABLE job_applications ADD COLUMN consent_accepted BOOLEAN NOT NULL DEFAULT FALSE;
```

### Issue: Frontend validation not showing
**Solution:** Clear browser cache and refresh (Ctrl+Shift+R)

### Issue: CORS errors persist
**Solution:** Backend SecurityConfig was fixed. Restart backend server.

---

## Verification Checklist

After deployment, verify:

- [ ] Backend starts without errors
- [ ] Frontend loads at http://localhost:3004
- [ ] Login works (admin and regular user)
- [ ] Application form shows address textarea
- [ ] Application form shows single consent checkbox
- [ ] Validation errors appear inline (red text below fields)
- [ ] Form submission includes address and consent fields
- [ ] Data persists in MySQL database
- [ ] No console errors in browser dev tools
- [ ] Admin dashboard loads applications

---

## Database Schema Verification

Run this to verify schema is correct:

```sql
USE job_portal;
DESCRIBE job_applications;
```

**Expected columns:**
- id
- full_name
- email
- mobile_number (nullable)
- phone_number
- role_applied
- years_of_experience
- **address (TEXT, NOT NULL)** ← NEW
- **consent_accepted (BOOLEAN, NOT NULL)** ← NEW
- resume_file_path
- application_status
- applied_at

---

## Rollback (if needed)

If you need to revert changes:

```sql
USE job_portal;
ALTER TABLE job_applications DROP COLUMN address;
ALTER TABLE job_applications DROP COLUMN consent_accepted;
```

Then rebuild backend and restart.

---

## Support

For issues:
1. Check IMPROVEMENTS_SUMMARY.md for detailed documentation
2. Review backend logs for errors
3. Check browser console for frontend errors
4. Verify MySQL database schema matches expected structure

---

## Summary

🎉 **Improvements Implemented:**
- ✅ Address field (textarea)
- ✅ Single consent checkbox
- ✅ Inline validation errors
- ✅ Backend validation with clean error responses
- ✅ Database schema updated
- ✅ Clean code following SOLID principles
- ✅ Production-ready error handling

**All authentication, CORS, file upload, and existing features maintained!**
