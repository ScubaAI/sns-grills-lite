import { groq } from 'next-sanity';

// Todas las categorías ordenadas por nombre
export const allCategoriesQuery = groq`
  *[_type == "category"] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    image,
    icon,
    "productCount": count(*[_type == "product" && category._ref == ^._id])
  }
`;

// Categoría por slug
export const categoryBySlugQuery = groq`
  *[_type == "category" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    description,
    image,
    icon,
    "products": *[_type == "product" && category._ref == ^._id] | order(isFeatured desc, _createdAt desc) {
      _id,
      name,
      "slug": slug.current,
      description,
      price,
      currency,
      images[0],
      isFeatured
    }
  }
`;

// Categorías con productos destacados (para homepage)
export const categoriesWithFeaturedProductsQuery = groq`
  *[_type == "category"] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    image,
    icon,
    "productCount": count(*[_type == "product" && category._ref == ^._id]),
    "featuredProduct": *[_type == "product" && category._ref == ^._id && isFeatured == true][0] {
      _id,
      name,
      "slug": slug.current,
      price,
      images[0]
    }
  }
`;
