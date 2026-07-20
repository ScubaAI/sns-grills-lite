export interface CalComEventType {
  id: number;
  title: string;
  slug: string;
  description?: string;
  length: number;
  price?: number;
  currency?: string;
  schedulingType?: string;
  hosts?: {
    id: number;
    name: string;
    email: string;
    username: string;
  }[];
  team?: {
    id: number;
    name: string;
    slug: string;
  };
}

export interface CalComSlot {
  time: string;
}

export interface CalComBookingAttendee {
  name: string;
  email: string;
  timeZone: string;
  phoneNumber?: string;
}

export interface CalComBooking {
  eventTypeId: number;
  start: string;
  end: string;
  attendee: CalComBookingAttendee;
  guests?: string[];
  metadata?: Record<string, unknown>;
}

export interface CalComBookingResponse {
  id: number | string;
  uid?: string;
  title: string;
  start: string;
  end: string;
  status: string;
  attendee: CalComBookingAttendee;
  eventTypeId: number;
  eventTypeSlug?: string;
  meetingUrl?: string;
  cancellationLink?: string;
}

export interface CalComError {
  message: string;
  statusCode?: number;
}

export interface CalComWebhookPayload {
  triggerEvent: string;
  createdAt: string;
  booking: CalComBookingResponse;
}
