import { groq } from 'next-sanity';

export const allProductsQuery = groq`
  *[_type == "product"] | order(isFeatured desc, _createdAt desc) {
    _id,
    _createdAt,
    name,
    "slug": slug.current,
    description,
    longDescription,
    price,
    currency,
    sku,
    stock,
    images,
    category->{
      _id,
      name,
      "slug": slug.current
    },
    specs,
    isFeatured,
    relatedProducts[]->{
      _id,
      name,
      "slug": slug.current,
      price,
      currency,
      images[0]
    },
    seo
  }
`;

export const productBySlugQuery = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    _createdAt,
    name,
    "slug": slug.current,
    description,
    longDescription,
    price,
    currency,
    sku,
    stock,
    images,
    category->{
      _id,
      name,
      "slug": slug.current
    },
    specs,
    isFeatured,
    relatedProducts[]->{
      _id,
      name,
      "slug": slug.current,
      price,
      currency,
      images[0],
      category->{
        name
      }
    },
    seo
  }
`;

export const productsByCategoryQuery = groq`
  *[_type == "product" && category._ref == $categoryId] | order(isFeatured desc, _createdAt desc) {
    _id,
    name,
    "slug": slug.current,
    description,
    price,
    currency,
    images[0],
    isFeatured,
    specs
  }
`;

export const featuredProductsQuery = groq`
  *[_type == "product" && isFeatured == true] | order(_createdAt desc) [0...6] {
    _id,
    name,
    "slug": slug.current,
    description,
    price,
    currency,
    images[0],
    category->{
      name
    },
    isFeatured,
    specs
  }
`;
