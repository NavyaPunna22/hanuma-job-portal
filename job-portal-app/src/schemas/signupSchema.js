/**
 * Signup Form Validation Schema
 * Using Zod for form validation - extracted from component
 */
import { z } from 'zod';

export const signupSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Full name is required')
    .min(3, 'Name must be at least 3 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  mobile: z
    .string()
    .min(1, 'Mobile number is required')
    .regex(/^[0-9]{10,15}$/, 'Mobile number must be 10-15 digits'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
  confirmPassword: z
    .string()
    .min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

// Default values for the form
export const signupDefaultValues = {
  fullName: '',
  email: '',
  mobile: '',
  password: '',
  confirmPassword: '',
};

