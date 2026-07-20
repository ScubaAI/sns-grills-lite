// app/api/calcom/bookings/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createCalComBooking } from '@/lib/calcom/booking';
import { z } from 'zod';

const BookingSchema = z.object({
  eventTypeId: z.number().positive(),
  startTime: z.string().min(1),
  endTime: z.string().min(1),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  timeZone: z.string().optional(),
  guests: z.array(z.string()).optional(),
  metadata: z.record(z.unknown()).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = BookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Datos inválidos',
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const booking = await createCalComBooking(parsed.data);

    // Save lead to internal API
    try {
      await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          phone: parsed.data.phone || null,
          source: 'demo',
          message: `Demo agendada: ${booking.title} - ${booking.start}`,
          metadata: {
            calComBookingId: booking.id,
            calComUid: booking.uid,
            eventTypeId: parsed.data.eventTypeId,
            startTime: parsed.data.startTime,
            endTime: parsed.data.endTime,
            meetingUrl: booking.meetingUrl,
          },
        }),
      });
    } catch (leadError) {
      console.error('[Cal.com] Failed to save lead:', leadError);
    }

    return NextResponse.json({
      ok: true,
      data: booking,
    });
  } catch (error) {
    console.error('[API] /api/calcom/bookings error:', error);
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : 'Error al crear la reserva',
      },
      { status: 502 }
    );
  }
}
