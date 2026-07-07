import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// ============================================
// 📋 ESQUEMA DE VALIDACIÓN
// ============================================

const leadSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(10).max(15),
  productSlug: z.string().optional(),
  productName: z.string().optional(),
  source: z.enum(['quote-form', 'contact-form', 'demo-form']),
  usage: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().max(500).optional(),
});

// ============================================
// 🏗️ POST HANDLER
// ============================================

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validar datos
    const validatedData = leadSchema.parse(body);

    // TODO: Fase 4 - Guardar en base de datos (Prisma/Neon)
    // const lead = await prisma.lead.create({
    //   data: {
    //     name: validatedData.name,
    //     email: validatedData.email,
    //     phone: validatedData.phone,
    //     productSlug: validatedData.productSlug,
    //     productName: validatedData.productName,
    //     source: validatedData.source,
    //     usage: validatedData.usage,
    //     budget: validatedData.budget,
    //     message: validatedData.message,
    //   },
    // });

    // TODO: Fase 4 - Enviar notificación por email
    // await sendEmail({
    //   to: 'ventas@snsgrillsmerida.com',
    //   subject: `Nuevo Lead: ${validatedData.productName || 'Cotización'}`,
    //   body: formatLeadEmail(validatedData),
    // });

    console.log('Lead recibido:', validatedData);

    return NextResponse.json(
      { success: true, message: 'Lead guardado correctamente' },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.errors },
        { status: 400 }
      );
    }

    console.error('Error al procesar lead:', error);
    return NextResponse.json(
      { success: false, message: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}