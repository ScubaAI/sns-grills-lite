// app/api/chat/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { chatWithSirLoin } from '@/lib/ai/groq';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const { message, sessionId } = await req.json();

    if (!message || !sessionId) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      );
    }

    // Buscar o crear cliente (usamos sessionId como identificador temporal/anónimo)
    let customer = await prisma.customer.findFirst({
      where: { id: sessionId },
    });

    if (!customer) {
      customer = await prisma.customer.create({
        data: { id: sessionId, vibe: 'Curioso' },
      });
    }

    const response = await chatWithSirLoin(customer.id, message);

    return NextResponse.json(response);
  } catch (error) {
    console.error('[Sir-Loin] Error:', error);
    return NextResponse.json(
      { error: 'Sir-Loin se tomó un descanso. Intenta de nuevo.' },
      { status: 500 }
    );
  }
}