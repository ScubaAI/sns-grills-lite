import { groq } from 'next-sanity';

// Todos los eventos próximos
export const upcomingEventsQuery = groq`
  *[_type == "event" && status in ["upcoming", "onsale"] && date >= now()] | order(date asc) {
    _id,
    title,
    "slug": slug.current,
    description,
    date,
    endDate,
    time,
    location,
    image,
    category,
    price,
    currency,
    maxAttendees,
    currentAttendees,
    status,
    instructor->{
      name,
      avatar
    },
    "spotsLeft": maxAttendees - currentAttendees,
    "isSoldOut": currentAttendees >= maxAttendees
  }
`;

// Eventos destacados (para homepage)
export const featuredEventsQuery = groq`
  *[_type == "event" && isFeatured == true && status in ["upcoming", "onsale"] && date >= now()] | order(date asc) [0...3] {
    _id,
    title,
    "slug": slug.current,
    description,
    date,
    time,
    location,
    image,
    category,
    price,
    currency,
    maxAttendees,
    currentAttendees,
    status,
    instructor->{
      name,
      avatar
    },
    "spotsLeft": maxAttendees - currentAttendees,
    "isSoldOut": currentAttendees >= maxAttendees
  }
`;

// Evento por slug
export const eventBySlugQuery = groq`
  *[_type == "event" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    description,
    longDescription,
    date,
    endDate,
    time,
    location,
    locationDetails,
    image,
    gallery,
    category,
    price,
    currency,
    maxAttendees,
    currentAttendees,
    status,
    includes,
    requirements,
    calLink,
    instructor->{
      _id,
      name,
      "slug": slug.current,
      bio,
      avatar,
      socialLinks
    },
    seo,
    "spotsLeft": maxAttendees - currentAttendees,
    "isSoldOut": currentAttendees >= maxAttendees
  }
`;

// Eventos por categoría
export const eventsByCategoryQuery = groq`
  *[_type == "event" && category == $category && status in ["upcoming", "onsale"] && date >= now()] | order(date asc) {
    _id,
    title,
    "slug": slug.current,
    description,
    date,
    time,
    location,
    image,
    price,
    currency,
    maxAttendees,
    currentAttendees,
    status,
    "spotsLeft": maxAttendees - currentAttendees
  }
`;

// Eventos pasados (para archivo/historial)
export const pastEventsQuery = groq`
  *[_type == "event" && date < now()] | order(date desc) [0...10] {
    _id,
    title,
    "slug": slug.current,
    date,
    image,
    category,
    status
  }
`;
