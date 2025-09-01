import Head from 'next/head';

export default function SEOHead({
  title = "Archit's Portfolio - Anime Video Editor & Football Champion",
  description = "Professional anime-themed portfolio showcasing video editing skills, YouTube channel with 50K+ views, and CBSE football championship achievements.",
  keywords = "anime video editor, speed edits, JJK, Demon Slayer, Blue Lock, Naruto, DBZ, football champion, YouTube creator",
  ogImage = "/images/og-image.jpg",
  canonicalUrl,
  structuredData
}) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://archit-portfolio.vercel.app';
  const fullCanonicalUrl = canonicalUrl ? `${baseUrl}${canonicalUrl}` : baseUrl;

  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Archit" />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />

      {/* Canonical URL */}
      <link rel="canonical" href={fullCanonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={fullCanonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${baseUrl}${ogImage}`} />
      <meta property="og:site_name" content="Archit's Portfolio" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullCanonicalUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={`${baseUrl}${ogImage}`} />

      {/* Structured Data */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData)
          }}
        />
      )}

      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#00d4ff" />
      <meta name="msapplication-navbutton-color" content="#00d4ff" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    </Head>
  );
}
