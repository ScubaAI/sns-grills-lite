import type { CalComEventType, CalComSlot, CalComBooking, CalComBookingResponse, CalComError } from '@/lib/types/calcom';

const API_KEY = process.env.CALCOM_API_KEY;
const ORG = process.env.NEXT_PUBLIC_CAL_COM_ORG || '';
const CAL_LINK = process.env.NEXT_PUBLIC_CALCOM_EMBED_URL || '';

if (!API_KEY) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('[Cal.com] CALCOM_API_KEY is required');
  }
  console.warn('[Cal.com] ⚠️  CALCOM_API_KEY not configured');
}

const BASE_URL = 'https://api.cal.com/v1';

class CalComClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${BASE_URL}${endpoint}`;

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(API_KEY ? { 'cal-api-key': API_KEY } : {}),
        ...options.headers,
      },
    });

    if (!response.ok) {
      let errorBody: CalComError = { message: 'Unknown error' };
      try {
        errorBody = await response.json();
      } catch {
        errorBody = { message: await response.text() };
      }
      console.error(
        `[Cal.com] Request failed: ${response.status} ${response.statusText}`,
        errorBody
      );
      const error = new Error(errorBody.message || `Cal.com API error: ${response.status}`) as Error & { statusCode: number };
      error.statusCode = response.status;
      throw error;
    }

    if (response.status === 204) {
      return {} as T;
    }

    return response.json() as Promise<T>;
  }

  async getEventTypes(username?: string): Promise<CalComEventType[]> {
    const params = new URLSearchParams();
    if (username) params.set('username', username);
    if (ORG) params.set('org', ORG);

    const query = params.toString();
    const endpoint = `/event-types${query ? `?${query}` : ''}`;

    const response = await this.request<{ event_types: CalComEventType[] }>(endpoint);
    return response.event_types || [];
  }

  async getSlots(eventTypeId: number, startTime?: string, endTime?: string): Promise<CalComSlot[]> {
    const params = new URLSearchParams();
    params.set('eventTypeId', String(eventTypeId));
    if (startTime) params.set('startTime', startTime);
    if (endTime) params.set('endTime', endTime);

    const query = params.toString();
    const response = await this.request<{ slots: Record<string, CalComSlot[]> }>(`/slots?${query}`);
    
    const allSlots: CalComSlot[] = [];
    for (const day of Object.values(response.slots || {})) {
      allSlots.push(...day);
    }
    return allSlots;
  }

  async createBooking(booking: CalComBooking): Promise<CalComBookingResponse> {
    const response = await this.request<CalComBookingResponse>('/bookings', {
      method: 'POST',
      body: JSON.stringify(booking),
    });
    return response;
  }

  async cancelBooking(bookingId: number | string, reason?: string): Promise<void> {
    await this.request(`/bookings/${bookingId}/cancel`, {
      method: 'POST',
      body: JSON.stringify({ reason: reason || 'Cancelled by user' }),
    });
  }
}

export const calComClient = new CalComClient();
