// lib/calcom/webhook-handler.ts
import type { CalComBookingResponse } from '@/lib/types/calcom';

export interface CalComWebhookPayload {
  triggerEvent: string;
  createdAt: string;
  booking: CalComBookingResponse;
}

export async function handleCalComWebhook(payload: CalComWebhookPayload): Promise<void> {
  console.log(`[Cal.com] 📡 Received webhook: ${payload.triggerEvent}`, {
    bookingId: payload.booking.id,
    uid: payload.booking.uid,
    status: payload.booking.status,
    start: payload.booking.start,
  });

  switch (payload.triggerEvent) {
    case 'BOOKING_CREATED':
      await onBookingCreated(payload.booking);
      break;
    case 'BOOKING_RESCHEDULED':
      await onBookingRescheduled(payload.booking);
      break;
    case 'BOOKING_CANCELLED':
      await onBookingCancelled(payload.booking);
      break;
    case 'BOOKING_NO_SHOW':
      await onBookingNoShow(payload.booking);
      break;
    default:
      console.log(`[Cal.com] ℹ️  Unhandled event: ${payload.triggerEvent}`);
  }
}

async function onBookingCreated(booking: CalComBookingResponse) {
  console.log(`[Cal.com] ✅ Booking created: ${booking.id}`, {
    attendee: booking.attendee,
    start: booking.start,
  });

  const message =
    `📅 *NUEVA DEMO AGENDADA*\n\n` +
    `👤 Cliente: ${booking.attendee.name}\n` +
    `📧 Email: ${booking.attendee.email}\n` +
    `📱 Teléfono: ${booking.attendee.phoneNumber || 'N/A'}\n` +
    `📅 Fecha: ${new Date(booking.start).toLocaleString('es-MX', { timeZone: booking.attendee.timeZone || 'America/Merida' })}\n` +
    `🔗 Link: ${booking.meetingUrl || 'N/A'}\n` +
    `🆔 Booking ID: ${booking.uid || booking.id}`;

  try {
    const { sendTelegramNotification } = await import('@/lib/utils/telegram');
    await sendTelegramNotification(message);
  } catch (err) {
    console.error('[Cal.com] Telegram notification failed:', err);
  }
}

async function onBookingRescheduled(booking: CalComBookingResponse) {
  console.log(`[Cal.com] 🔄 Booking rescheduled: ${booking.id}`, {
    start: booking.start,
  });
}

async function onBookingCancelled(booking: CalComBookingResponse) {
  console.log(`[Cal.com] ❌ Booking cancelled: ${booking.id}`, {
    attendee: booking.attendee,
  });
}

async function onBookingNoShow(booking: CalComBookingResponse) {
  console.log(`[Cal.com] ⚠️  No show: ${booking.id}`, {
    attendee: booking.attendee,
  });
}
