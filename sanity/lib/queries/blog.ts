import { groq } from 'next-sanity';

export const allBlogPostsQuery = groq`
  *[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    _createdAt,
    title,
    "slug": slug.current,
    excerpt,
    mainImage,
    publishedAt,
    author->{
      name,
      avatar
    },
    category,
    tags,
    seo
  }
`;

export const blogPostBySlugQuery = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    _createdAt,
    title,
    "slug": slug.current,
    excerpt,
    body,
    mainImage,
    publishedAt,
    author->{
      name,
      "slug": slug.current,
      bio,
      avatar,
      socialLinks
    },
    category,
    tags,
    seo
  }
`;

export const recentBlogPostsQuery = groq`
  *[_type == "blogPost"] | order(publishedAt desc) [0...3] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    mainImage,
    publishedAt,
    author->{
      name,
      avatar
    },
    category
  }
`;
