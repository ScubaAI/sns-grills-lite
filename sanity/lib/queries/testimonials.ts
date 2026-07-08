import { groq } from 'next-sanity';

// Todos los testimonios
export const allTestimonialsQuery = groq`
  *[_type == "testimonial"] | order(_createdAt desc) {
    _id,
    quote,
    rating,
    location,
    featured,
    author->{
      _id,
      name,
      "slug": slug.current,
      bio,
      avatar,
      socialLinks
    }
  }
`;

// Testimonios destacados (para homepage)
export const featuredTestimonialsQuery = groq`
  *[_type == "testimonial" && featured == true] | order(_createdAt desc) [0...6] {
    _id,
    quote,
    rating,
    location,
    author->{
      _id,
      name,
      "slug": slug.current,
      avatar
    }
  }
`;

// Testimonio por ID (para página de detalle si se necesita)
export const testimonialByIdQuery = groq`
  *[_type == "testimonial" && _id == $id][0] {
    _id,
    quote,
    rating,
    location,
    featured,
    author->{
      _id,
      name,
      "slug": slug.current,
      bio,
      avatar,
      socialLinks
    }
  }
`;

// Testimonios por grillmaster (autor)
export const testimonialsByAuthorQuery = groq`
  *[_type == "testimonial" && author._ref == $authorId] | order(_createdAt desc) {
    _id,
    quote,
    rating,
    location,
    featured
  }
`;
