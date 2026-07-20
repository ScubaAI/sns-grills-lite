import { describe, it, expect } from '@jest/globals';
import {
  quoteFormSchema,
  leadFormSchema,
  demoFormSchema,
  type QuoteFormData,
  type LeadFormData,
  type DemoFormData,
} from '@/lib/utils/validation';

describe('quoteFormSchema', () => {
  it('accepts valid data', () => {
    const result = quoteFormSchema.safeParse({
      name: 'Juan Perez',
      email: 'juan@example.com',
      phone: '5219991234567',
      usage: 'personal',
      budget: '15k-25k',
      message: 'Quiero una parrilla',
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual<QuoteFormData>({
        name: 'Juan Perez',
        email: 'juan@example.com',
        phone: '5219991234567',
        usage: 'personal',
        budget: '15k-25k',
        message: 'Quiero una parrilla',
      });
    }
  });

  it('uses default empty message when omitted', () => {
    const result = quoteFormSchema.safeParse({
      name: 'Juan Perez',
      email: 'juan@example.com',
      phone: '5219991234567',
      usage: 'semi-profesional',
      budget: 'mas-40k',
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.message).toBe('');
    }
  });

  it('rejects name shorter than 2 characters', () => {
    const result = quoteFormSchema.safeParse({
      name: 'J',
      email: 'juan@example.com',
      phone: '5219991234567',
      usage: 'personal',
      budget: 'menos-15k',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['name']);
      expect(result.error.issues[0].message).toBe(
        'El nombre debe tener al menos 2 caracteres'
      );
    }
  });

  it('rejects invalid email', () => {
    const result = quoteFormSchema.safeParse({
      name: 'Juan Perez',
      email: 'not-an-email',
      phone: '5219991234567',
      usage: 'personal',
      budget: 'menos-15k',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['email']);
      expect(result.error.issues[0].message).toBe('Ingresa un email válido');
    }
  });

  it('rejects phone with letters', () => {
    const result = quoteFormSchema.safeParse({
      name: 'Juan Perez',
      email: 'juan@example.com',
      phone: '1234567890abc',
      usage: 'personal',
      budget: 'menos-15k',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['phone']);
      expect(result.error.issues[0].message).toBe(
        'El teléfono solo puede contener números, +, espacios, paréntesis y guiones'
      );
    }
  });

  it('rejects invalid usage enum', () => {
    const result = quoteFormSchema.safeParse({
      name: 'Juan Perez',
      email: 'juan@example.com',
      phone: '5219991234567',
      usage: 'industrial',
      budget: 'menos-15k',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['usage']);
      expect(result.error.issues[0].message).toBe('Selecciona un tipo de uso');
    }
  });

  it('rejects invalid budget enum', () => {
    const result = quoteFormSchema.safeParse({
      name: 'Juan Perez',
      email: 'juan@example.com',
      phone: '5219991234567',
      usage: 'personal',
      budget: '100k+',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['budget']);
      expect(result.error.issues[0].message).toBe(
        'Selecciona un rango de presupuesto'
      );
    }
  });

  it('rejects message exceeding 500 characters', () => {
    const longMessage = 'a'.repeat(501);
    const result = quoteFormSchema.safeParse({
      name: 'Juan Perez',
      email: 'juan@example.com',
      phone: '5219991234567',
      usage: 'personal',
      budget: 'menos-15k',
      message: longMessage,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['message']);
      expect(result.error.issues[0].message).toBe(
        'El mensaje no puede exceder 500 caracteres'
      );
    }
  });
});

describe('leadFormSchema', () => {
  it('accepts valid data', () => {
    const result = leadFormSchema.safeParse({
      name: 'Ana Garcia',
      email: 'ana@example.com',
      phone: '5219991234567',
      message: 'Interesada en accesorios',
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual<LeadFormData>({
        name: 'Ana Garcia',
        email: 'ana@example.com',
        phone: '5219991234567',
        message: 'Interesada en accesorios',
      });
    }
  });

  it('uses default empty message when omitted', () => {
    const result = leadFormSchema.safeParse({
      name: 'Ana Garcia',
      email: 'ana@example.com',
      phone: '5219991234567',
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.message).toBe('');
    }
  });

  it('rejects short name', () => {
    const result = leadFormSchema.safeParse({
      name: 'A',
      email: 'ana@example.com',
      phone: '5219991234567',
    });
    expect(result.success).toBe(false);
  });

  it('rejects invalid email', () => {
    const result = leadFormSchema.safeParse({
      name: 'Ana Garcia',
      email: 'bad-email',
      phone: '5219991234567',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['email']);
    }
  });
});

describe('demoFormSchema', () => {
  it('accepts valid data', () => {
    const result = demoFormSchema.safeParse({
      name: 'Carlos Lopez',
      email: 'carlos@example.com',
      phone: '5219991234567',
      date: '2025-08-15',
      time: '10:00',
      attendees: 4,
      notes: 'Grupo de amigos',
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual<DemoFormData>({
        name: 'Carlos Lopez',
        email: 'carlos@example.com',
        phone: '5219991234567',
        date: '2025-08-15',
        time: '10:00',
        attendees: 4,
        notes: 'Grupo de amigos',
      });
    }
  });

  it('rejects missing date', () => {
    const result = demoFormSchema.safeParse({
      name: 'Carlos Lopez',
      email: 'carlos@example.com',
      phone: '5219991234567',
      time: '10:00',
      attendees: 2,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['date']);
      expect(result.error.issues[0].message).toBe('Required');
    }
  });

  it('rejects attendees outside 1-10 range', () => {
    const result = demoFormSchema.safeParse({
      name: 'Carlos Lopez',
      email: 'carlos@example.com',
      phone: '5219991234567',
      date: '2025-08-15',
      time: '10:00',
      attendees: 15,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['attendees']);
    }
  });

  it('rejects attendees below 1', () => {
    const result = demoFormSchema.safeParse({
      name: 'Carlos Lopez',
      email: 'carlos@example.com',
      phone: '5219991234567',
      date: '2025-08-15',
      time: '10:00',
      attendees: 0,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['attendees']);
    }
  });
});
