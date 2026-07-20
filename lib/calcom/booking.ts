// lib/calcom/booking.ts
import { calComClient } from './client';
import type { CalComBooking, CalComBookingResponse, CalComEventType } from '@/lib/types/calcom';

export interface CreateBookingParams {
  eventTypeId: number;
  startTime: string;
  endTime: string;
  name: string;
  email: string;
  phone?: string;
  timeZone?: string;
  guests?: string[];
  metadata?: Record<string, unknown>;
}

export async function createCalComBooking(
  params: CreateBookingParams
): Promise<CalComBookingResponse> {
  const booking: CalComBooking = {
    eventTypeId: params.eventTypeId,
    start: params.startTime,
    end: params.endTime,
    attendee: {
      name: params.name,
      email: params.email,
      timeZone: params.timeZone || 'America/Merida',
      phoneNumber: params.phone,
    },
    guests: params.guests,
    metadata: params.metadata,
  };

  console.log(`[Cal.com] 📝 Creating booking for ${params.email}`, {
    eventTypeId: params.eventTypeId,
    start: params.startTime,
    end: params.endTime,
  });

  const result = await calComClient.createBooking(booking);

  console.log(`[Cal.com] ✅ Booking created`, {
    bookingId: result.id,
    uid: result.uid,
    start: result.start,
    meetingUrl: result.meetingUrl,
  });

  return result;
}

export async function getCalComEventTypes(): Promise<CalComEventType[]> {
  const username = extractUsernameFromCalLink();
  return calComClient.getEventTypes(username);
}

export async function getCalComSlots(
  eventTypeId: number,
  startTime?: string,
  endTime?: string
): Promise<{ date: string; slots: { time: string }[] }[]> {
  if (!startTime) {
    const today = new Date();
    startTime = today.toISOString();
  }
  if (!endTime) {
    const future = new Date();
    future.setDate(future.getDate() + 30);
    endTime = future.toISOString();
  }

  const slots = await calComClient.getSlots(eventTypeId, startTime, endTime);
  
  return Object.entries(
    slots.reduce<Record<string, { time: string }[]>>((acc, slot) => {
      const date = slot.time.split('T')[0];
      if (!acc[date]) acc[date] = [];
      acc[date].push({ time: slot.time });
      return acc;
    }, {})
  ).map(([date, daySlots]) => ({ date, slots: daySlots }));
}

function extractUsernameFromCalLink(): string | undefined {
  const calLink = process.env.NEXT_PUBLIC_CALCOM_EMBED_URL || '';
  const match = calLink.match(/cal\.com\/([^\/]+)/);
  return match?.[1];
}
