/**
 * Job Application Form Validation Schema
 * Using Zod for form validation - extracted from component
 */
import { z } from 'zod';

export const jobApplicationSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Full name is required')
    .min(3, 'Name must be at least 3 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  phoneNumber: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^[0-9]{10,15}$/, 'Phone number must be 10-15 digits'),
  role: z
    .string()
    .min(1, 'Role is required'),
  experience: z
    .string()
    .min(1, 'Years of experience is required')
    .regex(/^[0-9]+$/, 'Experience must be a valid number'),
  address: z
    .string()
    .min(1, 'Address is required')
    .min(10, 'Please provide a complete address'),
  currentCtc: z
    .string()
    .min(1, 'Current CTC is required'),
  expectedCtc: z
    .string()
    .min(1, 'Expected CTC is required'),
  noticePeriod: z
    .string()
    .min(1, 'Notice period is required'),
  currentCompany: z
    .string()
    .optional(),
  consentAccepted: z
    .boolean()
    .refine((val) => val === true, 'You must accept the consent'),
});

// Default values for the form
export const jobApplicationDefaultValues = {
  fullName: '',
  email: '',
  phoneNumber: '',
  role: '',
  experience: '',
  address: '',
  currentCtc: '',
  expectedCtc: '',
  noticePeriod: '',
  currentCompany: '',
  consentAccepted: false,
};

