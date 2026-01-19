import { toHTML } from '@portabletext/to-html';
import { urlFor } from './sanity';

/**
 * Custom serializers for Portable Text content
 */
export const portableTextComponents = {
  types: {
    image: ({ value }: { value: any }) => {
      if (!value?.asset) return '';
      
      const imageUrl = urlFor(value).width(800).url();
      const caption = value.caption || '';
      const alt = value.alt || '';
      
      return `
        <figure class="content-image">
          <img src="${imageUrl}" alt="${alt}" loading="lazy" />
          ${caption ? `<figcaption>${caption}</figcaption>` : ''}
        </figure>
      `;
    },
    
    code: ({ value }: { value: any }) => {
      const { code, language, filename } = value;
      
      return `
        <div class="code-block">
          ${filename ? `<div class="code-filename">${filename}</div>` : ''}
          <pre><code class="language-${language || 'text'}">${escapeHtml(code)}</code></pre>
        </div>
      `;
    },
    
    youtube: ({ value }: { value: any }) => {
      const { url } = value;
      const videoId = extractYouTubeId(url);
      
      if (!videoId) return '';
      
      return `
        <div class="video-embed">
          <iframe 
            src="https://www.youtube.com/embed/${videoId}" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen
          ></iframe>
        </div>
      `;
    },
    
    callout: ({ value }: { value: any }) => {
      const { type, text } = value;
      return `
        <aside class="callout callout--${type || 'info'}">
          ${text}
        </aside>
      `;
    },
  },
  
  marks: {
    link: ({ children, value }: { children: string; value: any }) => {
      const href = value?.href || '';
      const isExternal = href.startsWith('http');
      
      return `<a href="${href}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ''}>${children}</a>`;
    },
    
    highlight: ({ children }: { children: string }) => {
      return `<mark>${children}</mark>`;
    },
  },
  
  block: {
    h2: ({ children }: { children: string }) => `<h2>${children}</h2>`,
    h3: ({ children }: { children: string }) => `<h3>${children}</h3>`,
    h4: ({ children }: { children: string }) => `<h4>${children}</h4>`,
    blockquote: ({ children }: { children: string }) => `<blockquote>${children}</blockquote>`,
    normal: ({ children }: { children: string }) => `<p>${children}</p>`,
  },
  
  list: {
    bullet: ({ children }: { children: string }) => `<ul>${children}</ul>`,
    number: ({ children }: { children: string }) => `<ol>${children}</ol>`,
  },
  
  listItem: {
    bullet: ({ children }: { children: string }) => `<li>${children}</li>`,
    number: ({ children }: { children: string }) => `<li>${children}</li>`,
  },
};

/**
 * Convert Portable Text to HTML
 */
export function renderPortableText(content: any[]): string {
  if (!content || !Array.isArray(content)) return '';
  
  return toHTML(content, { components: portableTextComponents });
}

/**
 * Helper: Escape HTML entities
 */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  
  return text.replace(/[&<>"']/g, (char) => map[char]);
}

/**
 * Helper: Extract YouTube video ID from URL
 */
function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  
  return null;
}
