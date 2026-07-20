// app/api/calcom/slots/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getCalComSlots } from '@/lib/calcom/booking';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const eventTypeId = searchParams.get('eventTypeId');
    const startTime = searchParams.get('startTime');
    const endTime = searchParams.get('endTime');

    if (!eventTypeId) {
      return NextResponse.json(
        { ok: false, error: 'eventTypeId is required' },
        { status: 400 }
      );
    }

    const slots = await getCalComSlots(
      Number(eventTypeId),
      startTime || undefined,
      endTime || undefined
    );

    return NextResponse.json({
      ok: true,
      data: slots,
    });
  } catch (error) {
    console.error('[API] /api/calcom/slots error:', error);
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : 'Error al obtener horarios disponibles',
      },
      { status: 502 }
    );
  }
}
