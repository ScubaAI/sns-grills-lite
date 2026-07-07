import { z } from 'zod';

// ============================================
// 📋 ESQUEMAS DE VALIDACIÓN
// ============================================

/**
 * Esquema para formulario de cotización
 */
export const quoteFormSchema = z.object({
  name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  
  email: z
    .string()
    .email('Ingresa un email válido')
    .max(100, 'El email no puede exceder 100 caracteres'),
  
  phone: z
    .string()
    .min(10, 'El teléfono debe tener al menos 10 dígitos')
    .max(15, 'El teléfono no puede exceder 15 dígitos')
    .regex(/^[0-9+\s()-]+$/, 'El teléfono solo puede contener números, +, espacios, paréntesis y guiones'),
  
  usage: z
    .enum(['personal', 'semi-profesional', 'profesional', 'comercial'], {
      errorMap: () => ({ message: 'Selecciona un tipo de uso' }),
    }),
  
  budget: z
    .enum(['menos-15k', '15k-25k', '25k-40k', 'mas-40k'], {
      errorMap: () => ({ message: 'Selecciona un rango de presupuesto' }),
    }),
  
  message: z
    .string()
    .max(500, 'El mensaje no puede exceder 500 caracteres')
    .optional()
    .default(''),
});

/**
 * Tipo inferido del esquema
 */
export type QuoteFormData = z.infer<typeof quoteFormSchema>;

/**
 * Esquema para formulario de leads genérico
 */
export const leadFormSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(10).max(15),
  message: z.string().max(500).optional().default(''),
});

export type LeadFormData = z.infer<typeof leadFormSchema>;

/**
 * Esquema para formulario de demo
 */
export const demoFormSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(10).max(15),
  date: z.string().min(1, 'Selecciona una fecha'),
  time: z.string().min(1, 'Selecciona un horario'),
  attendees: z.number().min(1).max(10),
  notes: z.string().max(500).optional().default(''),
});

export type DemoFormData = z.infer<typeof demoFormSchema>;