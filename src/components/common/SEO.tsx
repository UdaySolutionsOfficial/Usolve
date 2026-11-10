import React, { useEffect } from 'react';
import { getSiteUrl, GLOBAL_SEO_KEYWORDS, getBreadcrumbSchema } from '../../utils/seo';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  breadcrumbs?: { name: string; path: string }[];
  ogType?: 'website' | 'article';
  ogImage?: string;
  structuredData?: Record<string, any> | Array<Record<string, any>>;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  path,
  keywords,
  breadcrumbs,
  ogType = 'website',
  ogImage = '/assets/brand/og-share-usolve.png',
  structuredData,
}) => {
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}${path === '/' ? '' : path}`;
  const absoluteImageUrl = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`;
  const effectiveKeywords = keywords ? `${keywords}, ${GLOBAL_SEO_KEYWORDS}` : GLOBAL_SEO_KEYWORDS;

  useEffect(() => {
    // 1. Set Title
    document.title = title;

    // Helper to set or update meta tag
    const setMetaTag = (attribute: string, attrValue: string, content: string) => {
      let element = document.querySelector(`meta[${attribute}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Set Meta Description & Keywords
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', effectiveKeywords);
    setMetaTag('name', 'author', 'Uday Kiran Tippani, USolve');
    setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMetaTag('name', 'googlebot', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMetaTag('name', 'bingbot', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMetaTag('name', 'geo.region', 'IN');
    setMetaTag('name', 'geo.placename', 'India');

    // 3. Set Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 4. Set Open Graph Tags
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:image', absoluteImageUrl);
    setMetaTag('property', 'og:image:alt', 'USolve — Code Meets Creativity');
    setMetaTag('property', 'og:image:width', '1200');
    setMetaTag('property', 'og:image:height', '630');
    setMetaTag('property', 'og:site_name', 'USolve');
    setMetaTag('property', 'og:locale', 'en_US');

    // 5. Set Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', absoluteImageUrl);
    setMetaTag('name', 'twitter:site', '@usolve_official');
    setMetaTag('name', 'twitter:creator', '@usolve_official');

    // 6. Set Structured Data (JSON-LD) with automatic breadcrumb integration
    let finalStructuredData: any = structuredData;
    if (breadcrumbs && breadcrumbs.length > 0) {
      const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);
      if (structuredData && typeof structuredData === 'object' && '@graph' in structuredData && Array.isArray(structuredData['@graph'])) {
        finalStructuredData = {
          ...structuredData,
          '@graph': [...structuredData['@graph'], breadcrumbSchema],
        };
      } else if (structuredData) {
        finalStructuredData = {
          '@context': 'https://schema.org',
          '@graph': [structuredData, breadcrumbSchema],
        };
      } else {
        finalStructuredData = breadcrumbSchema;
      }
    }

    if (finalStructuredData) {
      let scriptTag = document.getElementById('seo-structured-data') as HTMLScriptElement;
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'seo-structured-data';
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(finalStructuredData);
    }

    return () => {
      // Optional cleanup on unmount if needed
    };
  }, [title, description, canonicalUrl, ogType, absoluteImageUrl, effectiveKeywords, structuredData, breadcrumbs]);

  return null;
};
