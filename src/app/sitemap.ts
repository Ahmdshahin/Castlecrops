import { MetadataRoute } from 'next';
import { supabaseAdmin as supabase } from '../services/supabaseAdmin';

const LOCALES = ['en', 'ar', 'fr', 'pl', 'tr'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://castlecrops.com';

  const { data: products } = await supabase.from('products').select('slug, updated_at');
  const { data: blogPosts } = await supabase.from('blog_posts').select('slug, updated_at').eq('status', 'published');

  const sitemap: MetadataRoute.Sitemap = [];

  const addRoute = (route: string, lastModified?: string | Date) => {
    
    LOCALES.forEach((locale) => { sitemap.push({
      url: `${baseUrl}/${locale}${route === "/" ? "" : route}`,
      lastModified: lastModified ? new Date(lastModified) : new Date(),
      alternates: {
        languages: LOCALES.reduce((acc, locale) => {
          acc[locale] = `${baseUrl}/${locale}${route === '/' ? '' : route}`;
          return acc;
        }, { "x-default": `${baseUrl}/en${route === "/" ? "" : route}` } as Record<string, string>),
      },
    }); });
  };

  // Core static routes
  ['/', '/about', '/products', '/farms', '/blog', '/contact'].forEach((route) => {
    addRoute(route);
  });

  // Dynamic products
  products?.forEach((product) => {
    addRoute(`/products/${product.slug}`, product.updated_at);
  });

  // Dynamic blog posts
  blogPosts?.forEach((post) => {
    addRoute(`/blog/${post.slug}`, post.updated_at);
  });

  return sitemap;
}
