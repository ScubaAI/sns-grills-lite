// app/api/calcom/event-types/route.ts
import { NextResponse } from 'next/server';
import { getCalComEventTypes } from '@/lib/calcom/booking';

export async function GET() {
  try {
    const eventTypes = await getCalComEventTypes();
    return NextResponse.json({
      ok: true,
      data: eventTypes,
    });
  } catch (error) {
    console.error('[API] /api/calcom/event-types error:', error);
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : 'Error al obtener tipos de evento',
      },
      { status: 502 }
    );
  }
}
