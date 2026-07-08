import { groq } from 'next-sanity';

// Configuración global del sitio (singleton)
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    _id,
    siteName,
    logo,
    heroTitle,
    heroSubtitle,
    heroImage,
    contactInfo,
    socialLinks,
    seo
  }
`;

// Información de contacto (para footer y páginas de contacto)
export const contactInfoQuery = groq`
  *[_type == "siteSettings"][0].contactInfo {
    phone,
    email,
    whatsapp,
    address
  }
`;

// Redes sociales (para footer)
export const socialLinksQuery = groq`
  *[_type == "siteSettings"][0].socialLinks {
    facebook,
    instagram,
    tiktok,
    youtube
  }
`;

// SEO global (para layout raíz)
export const globalSeoQuery = groq`
  *[_type == "siteSettings"][0].seo {
    title,
    description,
    image,
    keywords
  }
`;
