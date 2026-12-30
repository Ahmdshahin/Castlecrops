import { Metadata } from 'next';
import { locales } from '../i18n.config';

type GenerateLocalizedMetadataParams = {
  t: (key: string) => string;
  locale: string;
  page: 'home' | 'about' | 'farms' | 'products' | 'contact' | 'blog';
  path: string;
};

export function generateLocalizedMetadata({
  t,
  locale,
  page,
  path,
}: GenerateLocalizedMetadataParams): Metadata {
  const languages: Record<string, string> = {};
  
  // Build hreflang for each supported locale
  locales.forEach((l) => {
    // If path is '/', the link is `/${l}`. If path is `/about`, it's `/${l}/about`
    languages[l] = `/${l}${path === '/' ? '' : path}`;
  });
  
  // x-default is usually english
  languages['x-default'] = `/en${path === '/' ? '' : path}`;

  const canonicalUrl = `/${locale}${path === '/' ? '' : path}`;

  return {
    title: t(`${page}.title`),
    description: t(`${page}.description`),
    keywords: getExportCopy(locale).keywords,
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      title: t(`${page}.title`),
      description: t(`${page}.description`),
      url: canonicalUrl,
      siteName: 'Castle Crops',
      images: [
        {
          url: '/herosection.png',
          width: 1200,
          height: 630,
          alt: 'Castle Crops - Premium Dates, Olives & Olive Oil',
        }
      ],
      locale,
      type: 'website',
    },
    twitter: {
      title: t(`${page}.title`),
      description: t(`${page}.description`),
      images: ['/herosection.png'],
      card: 'summary_large_image',
    }
  };
}

export const SITE_URL = "https://castlecrops.com";
const EXPORT_COPY: Record<string, { alt: string; title: string; description: string; keywords: string[] }> = {
en: { alt: "wholesale export supplier Castle Crops", title: "Wholesale Export Supplier", description: "Available for B2B wholesale export from Castle Crops for importers and distributors.", keywords: ["dates exporter","olives exporter","olive oil exporter","wholesale dates","bulk olive oil","B2B food exporter"] },
ar: { alt: "مورّد تصدير بالجملة Castle Crops", title: "مورّد تصدير بالجملة", description: "متاح لتصدير B2B بالجملة من Castle Crops للمستوردين والموزعين.", keywords: ["مصدّر تمور","مصدّر زيتون","مصدّر زيت زيتون","تمور بالجملة","تصدير B2B"] },
tr: { alt: "toptan ihracat tedarikçisi Castle Crops", title: "Toptan İhracat Tedarikçisi", description: "Castle Crops tarafından ithalatçı ve distribütörler için B2B toptan ihracata uygundur.", keywords: ["hurma ihracatçısı","zeytin ihracatçısı","zeytinyağı ihracatçısı","toptan hurma","B2B ihracat"] },
pl: { alt: "hurtowy dostawca eksportowy Castle Crops", title: "Hurtowy dostawca eksportowy", description: "Dostępne w eksporcie hurtowym B2B Castle Crops dla importerów i dystrybutorów.", keywords: ["eksporter daktyli","eksporter oliwek","eksporter oliwy z oliwek","daktyle hurtowo","eksport B2B"] },
fr: { alt: "fournisseur export en gros Castle Crops", title: "Fournisseur export en gros", description: "Disponible à l’export B2B en gros chez Castle Crops pour importateurs et distributeurs.", keywords: ["exportateur de dattes","exportateur d’olives","exportateur d’huile d’olive","dattes en gros","export B2B"] },
};
export function getExportCopy(locale: string) { return EXPORT_COPY[locale] ?? EXPORT_COPY.en; }
export function getProductImageAlt(locale: string, name: string) { return `${name} – ${getExportCopy(locale).alt}`; }
export function getOrganizationJsonLd(locale: string, description: string) { return { "@context": "https://schema.org", "@type": "Organization", name: "Castle Crops", url: `${SITE_URL}/${locale}`, logo: `${SITE_URL}/logo.png`, email: "sales@castlecrops.com", description, contactPoint: { "@type": "ContactPoint", email: "sales@castlecrops.com", contactType: "sales" } }; }
export function getProductJsonLd(args: { locale: string; slug: string; name: string; description: string; image?: string | null; category?: string }) { const description = args.description.replace(/\bISO\b[^.]*\.?/gi, "").trim(); return { "@context": "https://schema.org", "@type": "Product", name: args.name, description, sku: args.slug, category: args.category, image: args.image ? [args.image.startsWith("http") ? args.image : `${SITE_URL}${args.image}`] : undefined, url: `${SITE_URL}/${args.locale}/products/${args.slug}`, brand: { "@type": "Brand", name: "Castle Crops" }, manufacturer: { "@type": "Organization", name: "Castle Crops", url: SITE_URL } }; }
