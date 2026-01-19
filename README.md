# News Magazine - Astro + Sanity.io

A modern news/magazine website built with Astro and Sanity.io CMS.

## 🚀 Features

- **Fast & SEO-friendly** - Static site generation with Astro
- **Headless CMS** - Sanity.io for content management
- **Responsive Design** - Mobile-first approach
- **Rich Content** - Portable Text with images, code blocks, and embeds
- **Dynamic Search** - Client-side search functionality
- **Newsletter Integration** - Ready for email service integration
- **Social Sharing** - Built-in share buttons

## 📁 Project Structure

```
news-magazine/
├── src/
│   ├── components/       # Reusable UI components
│   ├── layouts/          # Page layouts
│   ├── lib/              # Utilities and Sanity client
│   └── pages/            # Astro pages and routes
├── studio/               # Sanity Studio (CMS)
│   └── schemas/          # Content schemas
├── public/               # Static assets
└── .env.example          # Environment variables template
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Sanity.io account

### 1. Clone and Install

```bash
# Install Astro dependencies
cd news-magazine
npm install

# Install Sanity Studio dependencies
cd studio
npm install
```

### 2. Set Up Sanity

1. Create a new Sanity project at [sanity.io/manage](https://www.sanity.io/manage)
2. Copy your **Project ID** and **Dataset** name
3. Create `.env` file from the template:

```bash
cp .env.example .env
```

4. Update `.env` with your Sanity credentials:

```env
PUBLIC_SANITY_PROJECT_ID=your-project-id
PUBLIC_SANITY_DATASET=production
```

5. Update `studio/sanity.config.ts` with your project ID

### 3. Start Development

```bash
# Terminal 1 - Start Sanity Studio
cd studio
npm run dev
# Opens at http://localhost:3333

# Terminal 2 - Start Astro
cd ..
npm run dev
# Opens at http://localhost:4321
```

### 4. Add Initial Content

1. Open Sanity Studio at `http://localhost:3333`
2. Create **Site Settings** (required)
3. Add **Categories** (e.g., News, Technology, Opinion)
4. Add **Authors**
5. Create **Articles**

## 📝 Content Types

### Article
- Title, slug, excerpt
- Featured image with alt text
- Category and tags
- Rich text content (Portable Text)
- Author reference
- Publication date
- Featured/Breaking news flags

### Author
- Name, slug, photo
- Role/title
- Bio
- Social links

### Category
- Title, slug, description
- Accent colour
- Display order

### Tag
- Title, slug
- Optional description

### Site Settings
- Site name, tagline, logo
- Breaking news banner
- Social media links
- Newsletter configuration
- Footer content

## 🚢 Deployment

### Astro Site

Deploy to Vercel, Netlify, or any static host:

```bash
npm run build
```

Output is in `dist/` folder.

### Sanity Studio

```bash
cd studio
npm run deploy
```

## 🔧 Customisation

### Styling
- Global styles in `src/layouts/Layout.astro`
- Component styles use scoped CSS
- Uses Inter (sans-serif) and Merriweather (serif) fonts

### Adding New Pages
1. Create `.astro` file in `src/pages/`
2. Use `Layout.astro` wrapper
3. Fetch data using Sanity client

### Extending Schemas
1. Add/modify schemas in `studio/schemas/`
2. Update `studio/schemas/index.ts`
3. Add corresponding GROQ queries in `src/lib/queries.ts`

## 📚 Resources

- [Astro Documentation](https://docs.astro.build)
- [Sanity Documentation](https://www.sanity.io/docs)
- [GROQ Query Language](https://www.sanity.io/docs/groq)
- [Portable Text](https://www.sanity.io/docs/presenting-block-text)

## 📄 Licence

MIT Licence
