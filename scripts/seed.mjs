import { createClient } from '@sanity/client';
import { nanoid } from 'nanoid';

const client = createClient({
  projectId: 'pqsszp19',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

// Helper to upload image from URL
async function uploadImageFromUrl(url, filename) {
  const response = await fetch(url);
  const buffer = await response.arrayBuffer();
  const asset = await client.assets.upload('image', Buffer.from(buffer), {
    filename,
  });
  return asset;
}

async function seed() {
  console.log('Starting seed...');

  // Create author
  const authorId = nanoid();
  const author = await client.createIfNotExists({
    _id: `author-${authorId}`,
    _type: 'author',
    name: 'Sarah Mitchell',
    slug: { _type: 'slug', current: 'sarah-mitchell' },
    role: 'Senior Editor',
    bio: 'Sarah Mitchell is a seasoned journalist with over 15 years of experience covering technology, business, and culture.',
  });
  console.log('Created author:', author.name);

  // Create second author
  const author2Id = nanoid();
  const author2 = await client.createIfNotExists({
    _id: `author-${author2Id}`,
    _type: 'author',
    name: 'James Chen',
    slug: { _type: 'slug', current: 'james-chen' },
    role: 'Technology Correspondent',
    bio: 'James Chen covers the intersection of technology and society, with a focus on emerging trends and innovation.',
  });
  console.log('Created author:', author2.name);

  // Create categories
  const techCategoryId = nanoid();
  const techCategory = await client.createIfNotExists({
    _id: `category-${techCategoryId}`,
    _type: 'category',
    title: 'Technology',
    slug: { _type: 'slug', current: 'technology' },
    description: 'Latest news and insights from the tech world',
    order: 1,
  });
  console.log('Created category:', techCategory.title);

  const businessCategoryId = nanoid();
  const businessCategory = await client.createIfNotExists({
    _id: `category-${businessCategoryId}`,
    _type: 'category',
    title: 'Business',
    slug: { _type: 'slug', current: 'business' },
    description: 'Business news, market updates, and economic analysis',
    order: 2,
  });
  console.log('Created category:', businessCategory.title);

  const lifestyleCategoryId = nanoid();
  const lifestyleCategory = await client.createIfNotExists({
    _id: `category-${lifestyleCategoryId}`,
    _type: 'category',
    title: 'Lifestyle',
    slug: { _type: 'slug', current: 'lifestyle' },
    description: 'Culture, travel, and everyday life',
    order: 3,
  });
  console.log('Created category:', lifestyleCategory.title);

  // Upload images for articles
  console.log('Uploading images...');
  const image1 = await uploadImageFromUrl(
    'https://picsum.photos/seed/tech1/1200/800',
    'ai-future.jpg'
  );
  const image2 = await uploadImageFromUrl(
    'https://picsum.photos/seed/business1/1200/800',
    'remote-work.jpg'
  );
  const image3 = await uploadImageFromUrl(
    'https://picsum.photos/seed/lifestyle1/1200/800',
    'sustainable-living.jpg'
  );
  console.log('Images uploaded');

  // Create Article 1
  const article1 = await client.create({
    _type: 'article',
    title: 'The Future of Artificial Intelligence: What to Expect in 2026',
    slug: { _type: 'slug', current: 'future-of-ai-2026' },
    excerpt: 'From advanced language models to autonomous systems, AI continues to reshape industries and daily life. Here\'s what experts predict for the coming year.',
    featuredImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: image1._id },
      alt: 'Futuristic AI concept with neural network visualization',
      caption: 'AI systems are becoming increasingly sophisticated',
    },
    author: { _type: 'reference', _ref: author._id },
    category: { _type: 'reference', _ref: techCategory._id },
    content: [
      {
        _type: 'block',
        _key: nanoid(),
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'Artificial intelligence has moved from science fiction to everyday reality, and 2026 promises to bring even more groundbreaking developments. Industry leaders and researchers are pointing to several key trends that will define the AI landscape in the coming year.',
            marks: [],
          },
        ],
      },
      {
        _type: 'block',
        _key: nanoid(),
        style: 'h2',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'Multimodal AI Takes Center Stage',
            marks: [],
          },
        ],
      },
      {
        _type: 'block',
        _key: nanoid(),
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'The next generation of AI systems will seamlessly process text, images, audio, and video simultaneously. This multimodal approach will enable more natural human-computer interactions and open new possibilities in fields ranging from healthcare to creative industries.',
            marks: [],
          },
        ],
      },
      {
        _type: 'block',
        _key: nanoid(),
        style: 'h2',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'AI in the Workplace',
            marks: [],
          },
        ],
      },
      {
        _type: 'block',
        _key: nanoid(),
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'Rather than replacing human workers, AI is increasingly being deployed as a collaborative tool. From code assistants to research aids, these systems are augmenting human capabilities and allowing professionals to focus on higher-value creative and strategic tasks.',
            marks: [],
          },
        ],
      },
    ],
    publishedAt: new Date().toISOString(),
    isFeatured: true,
    isBreakingNews: false,
    readingTime: 5,
  });
  console.log('Created article:', article1.title);

  // Create Article 2
  const article2 = await client.create({
    _type: 'article',
    title: 'Remote Work Revolution: How Companies Are Adapting to the New Normal',
    slug: { _type: 'slug', current: 'remote-work-revolution' },
    excerpt: 'Three years after the pandemic, remote and hybrid work models have become permanent fixtures. Here\'s how businesses are evolving.',
    featuredImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: image2._id },
      alt: 'Person working from home at a modern desk setup',
      caption: 'Remote work has transformed how we think about the workplace',
    },
    author: { _type: 'reference', _ref: author2._id },
    category: { _type: 'reference', _ref: businessCategory._id },
    content: [
      {
        _type: 'block',
        _key: nanoid(),
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'The workplace has undergone a fundamental transformation. What began as an emergency response to a global pandemic has evolved into a new paradigm for how we think about work, productivity, and work-life balance.',
            marks: [],
          },
        ],
      },
      {
        _type: 'block',
        _key: nanoid(),
        style: 'h2',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'The Hybrid Model Dominates',
            marks: [],
          },
        ],
      },
      {
        _type: 'block',
        _key: nanoid(),
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'Most companies have settled on hybrid arrangements, allowing employees to split time between home and office. This approach aims to capture the benefits of both remote flexibility and in-person collaboration.',
            marks: [],
          },
        ],
      },
      {
        _type: 'block',
        _key: nanoid(),
        style: 'h2',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'Technology Investments',
            marks: [],
          },
        ],
      },
      {
        _type: 'block',
        _key: nanoid(),
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'Businesses are investing heavily in collaboration tools, cybersecurity, and virtual meeting technologies. The goal is to create seamless experiences that make remote work as effective as being in the office.',
            marks: [],
          },
        ],
      },
    ],
    publishedAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    isFeatured: false,
    isBreakingNews: false,
    readingTime: 4,
  });
  console.log('Created article:', article2.title);

  // Create Article 3
  const article3 = await client.create({
    _type: 'article',
    title: 'Sustainable Living: Small Changes That Make a Big Difference',
    slug: { _type: 'slug', current: 'sustainable-living-guide' },
    excerpt: 'Environmental consciousness is more important than ever. Discover practical ways to reduce your carbon footprint without overhauling your lifestyle.',
    featuredImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: image3._id },
      alt: 'Eco-friendly products and plants in a sustainable home',
      caption: 'Sustainable choices can be both practical and beautiful',
    },
    author: { _type: 'reference', _ref: author._id },
    category: { _type: 'reference', _ref: lifestyleCategory._id },
    content: [
      {
        _type: 'block',
        _key: nanoid(),
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'Living sustainably doesn\'t require dramatic lifestyle changes. Small, consistent choices can add up to significant environmental impact over time. Here are practical steps anyone can take to live more eco-consciously.',
            marks: [],
          },
        ],
      },
      {
        _type: 'block',
        _key: nanoid(),
        style: 'h2',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'Start in the Kitchen',
            marks: [],
          },
        ],
      },
      {
        _type: 'block',
        _key: nanoid(),
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'Reducing food waste is one of the most impactful things you can do. Plan your meals, store food properly, and compost what you can\'t use. Consider buying local and seasonal produce to reduce transportation emissions.',
            marks: [],
          },
        ],
      },
      {
        _type: 'block',
        _key: nanoid(),
        style: 'h2',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'Rethink Transportation',
            marks: [],
          },
        ],
      },
      {
        _type: 'block',
        _key: nanoid(),
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: nanoid(),
            text: 'Walking, cycling, and public transit aren\'t just good for the planet—they\'re often better for your health and wallet too. For longer trips, consider carpooling or choosing trains over flights when possible.',
            marks: [],
          },
        ],
      },
    ],
    publishedAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    isFeatured: false,
    isBreakingNews: false,
    readingTime: 6,
  });
  console.log('Created article:', article3.title);

  console.log('\nSeed completed successfully!');
  console.log('Created:');
  console.log('- 2 authors');
  console.log('- 3 categories');
  console.log('- 3 articles with images');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
