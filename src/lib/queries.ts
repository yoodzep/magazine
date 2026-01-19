// ============================================
// SITE SETTINGS
// ============================================

export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  siteName,
  tagline,
  logo,
  breakingNews{
    enabled,
    text,
    link->{
      "slug": slug.current
    }
  },
  socialLinks,
  newsletter,
  footer
}`;

// ============================================
// NAVIGATION
// ============================================

export const categoriesQuery = `*[_type == "category"] | order(order asc){
  title,
  "slug": slug.current,
  icon,
  color
}`;

// ============================================
// HOMEPAGE QUERIES
// ============================================

export const featuredArticlesQuery = `*[_type == "article" && isFeatured == true] | order(publishedAt desc)[0...5]{
  title,
  "slug": slug.current,
  excerpt,
  featuredImage,
  publishedAt,
  readingTime,
  author->{
    name,
    "slug": slug.current,
    photo
  },
  category->{
    title,
    "slug": slug.current,
    color
  }
}`;

export const latestArticlesQuery = `*[_type == "article"] | order(publishedAt desc)[0...12]{
  title,
  "slug": slug.current,
  excerpt,
  featuredImage,
  publishedAt,
  readingTime,
  author->{
    name,
    "slug": slug.current,
    photo
  },
  category->{
    title,
    "slug": slug.current,
    color
  }
}`;

export const breakingNewsQuery = `*[_type == "article" && isBreakingNews == true] | order(publishedAt desc)[0]{
  title,
  "slug": slug.current,
  excerpt
}`;

// ============================================
// ARTICLE QUERIES
// ============================================

export const allArticlesQuery = `*[_type == "article"] | order(publishedAt desc){
  title,
  "slug": slug.current,
  excerpt,
  featuredImage,
  publishedAt,
  readingTime,
  author->{
    name,
    "slug": slug.current,
    photo
  },
  category->{
    title,
    "slug": slug.current,
    color
  }
}`;

export const articleQuery = `*[_type == "article" && slug.current == $slug][0]{
  title,
  "slug": slug.current,
  excerpt,
  featuredImage,
  content,
  publishedAt,
  readingTime,
  author->{
    name,
    "slug": slug.current,
    photo,
    bio,
    role,
    social
  },
  category->{
    title,
    "slug": slug.current,
    color
  },
  tags[]->{
    title,
    "slug": slug.current
  }
}`;

export const articleSlugsQuery = `*[_type == "article"]{ "slug": slug.current }`;

export const relatedArticlesQuery = `*[_type == "article" && category->slug.current == $categorySlug && slug.current != $currentSlug] | order(publishedAt desc)[0...4]{
  title,
  "slug": slug.current,
  featuredImage,
  publishedAt,
  readingTime,
  category->{
    title,
    "slug": slug.current,
    color
  }
}`;

// ============================================
// CATEGORY QUERIES
// ============================================

export const categoryQuery = `*[_type == "category" && slug.current == $slug][0]{
  title,
  "slug": slug.current,
  description,
  color
}`;

export const categorySlugsQuery = `*[_type == "category"]{ 
  "slug": slug.current, 
  title, 
  description,
  color
}`;

export const articlesByCategoryQuery = `*[_type == "article" && category->slug.current == $categorySlug] | order(publishedAt desc){
  title,
  "slug": slug.current,
  excerpt,
  featuredImage,
  publishedAt,
  readingTime,
  author->{
    name,
    "slug": slug.current,
    photo
  },
  category->{
    title,
    "slug": slug.current,
    color
  }
}`;

// ============================================
// AUTHOR QUERIES
// ============================================

export const authorQuery = `*[_type == "author" && slug.current == $slug][0]{
  name,
  "slug": slug.current,
  photo,
  bio,
  role,
  email,
  social,
  "articles": *[_type == "article" && author->slug.current == ^.slug.current] | order(publishedAt desc){
    title,
    "slug": slug.current,
    excerpt,
    featuredImage,
    publishedAt,
    readingTime,
    category->{
      title,
      "slug": slug.current,
      color
    }
  }
}`;

export const authorSlugsQuery = `*[_type == "author"]{ "slug": slug.current }`;

export const allAuthorsQuery = `*[_type == "author"] | order(name asc){
  name,
  "slug": slug.current,
  photo,
  role,
  "articleCount": count(*[_type == "article" && author->slug.current == ^.slug.current])
}`;

// ============================================
// TAG QUERIES
// ============================================

export const tagQuery = `*[_type == "tag" && slug.current == $slug][0]{
  title,
  "slug": slug.current
}`;

export const tagSlugsQuery = `*[_type == "tag"]{ "slug": slug.current, title }`;

export const articlesByTagQuery = `*[_type == "article" && $tagSlug in tags[]->slug.current] | order(publishedAt desc){
  title,
  "slug": slug.current,
  excerpt,
  featuredImage,
  publishedAt,
  readingTime,
  author->{
    name,
    "slug": slug.current,
    photo
  },
  category->{
    title,
    "slug": slug.current,
    color
  }
}`;

// ============================================
// SEARCH QUERIES
// ============================================

export const searchArticlesQuery = `*[_type == "article" && (
  title match $searchTerm ||
  excerpt match $searchTerm ||
  pt::text(content) match $searchTerm
)] | order(publishedAt desc)[0...20]{
  title,
  "slug": slug.current,
  excerpt,
  featuredImage,
  publishedAt,
  category->{
    title,
    "slug": slug.current,
    color
  }
}`;

// ============================================
// PAGINATION HELPERS
// ============================================

export const articlesCountQuery = `count(*[_type == "article"])`;

export const paginatedArticlesQuery = `*[_type == "article"] | order(publishedAt desc)[$start...$end]{
  title,
  "slug": slug.current,
  excerpt,
  featuredImage,
  publishedAt,
  readingTime,
  author->{
    name,
    "slug": slug.current,
    photo
  },
  category->{
    title,
    "slug": slug.current,
    color
  }
}`;
