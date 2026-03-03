/**
 * Login Form Validation Schema
 * Using Zod for form validation - extracted from component
 */
import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

// Default values for the form
export const loginDefaultValues = {
  email: '',
  password: '',
};

