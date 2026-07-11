// app/api/leads/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { sendTelegramNotification } from '@/lib/utils/telegram';

// ============================================
// 📋 VALIDACIÓN ZOD
// ============================================

const LeadSchema = z.object({
  name: z.string().min(2, 'Nombre requerido'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
  source: z.enum(['quote', 'demo', 'chat', 'pos', 'web']).default('web'),
  productSlug: z.string().optional(),
  message: z.string().optional(),
  metadata: z.record(z.unknown()).optional(),
});

// ============================================
// 📨 POST — CREAR LEAD
// ============================================

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = LeadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Datos inválidos', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // 1. Determinar prioridad automática
    let priority = 'medium';
    if (data.source === 'quote' && data.productSlug) priority = 'high';
    if (data.metadata?.budget === '30000+') priority = 'urgent';

    // 2. Persistir en DB
    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        source: data.source,
        productSlug: data.productSlug,
        message: data.message,
        metadata: data.metadata as Record<string, unknown>,
        priority,
        status: 'new',
      },
    });

    console.log(`[Leads] ✅ New lead created: ${lead.id}`, {
      name: lead.name,
      source: lead.source,
      priority: lead.priority,
    });

    // 3. Notificar por Telegram (no bloqueante)
    const emoji = priority === 'urgent' ? '🔥' : priority === 'high' ? '⚡' : '📩';
    const telegramMsg = 
      `${emoji} *NUEVO LEAD (${priority.toUpperCase()})*\n\n` +
      `👤 ${lead.name}\n` +
      `📧 ${lead.email}\n` +
      `📱 ${lead.phone || 'N/A'}\n` +
      `🎯 Fuente: ${lead.source}\n` +
      `🔗 Producto: ${lead.productSlug || 'General'}\n` +
      `💬 ${lead.message || 'Sin mensaje'}`;

    sendTelegramNotification(telegramMsg).catch((err) => {
      console.error('[Leads] Telegram notification failed:', err);
    });

    return NextResponse.json({
      ok: true,
      data: { id: lead.id },
      message: '¡Gracias! Nos pondremos en contacto pronto.',
    });
  } catch (error) {
    console.error('[Leads] Error creating lead:', error);
    return NextResponse.json(
      { ok: false, error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

// ============================================
// 📊 GET — LISTAR LEADS (Admin/API interna)
// ============================================

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const limit = Number(searchParams.get('limit')) || 50;

    const leads = await prisma.lead.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
      take: limit,
    });

    return NextResponse.json({ ok: true, data: leads });
  } catch (error) {
    console.error('[Leads] Error fetching leads:', error);
    return NextResponse.json(
      { ok: false, error: 'Error interno' },
      { status: 500 }
    );
  }
}