import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { links } from '../data/links.js'

const siteUrl = 'https://www.eastafricaoss.tech'
const logoUrl = `${siteUrl}/logo.svg`
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'EastAfricaOSS',
  url: `${siteUrl}/`,
  inLanguage: 'en'
}

function jsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

function usePlausibleAnalytics() {
  const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN

  useEffect(() => {
    if (!domain || document.querySelector('script[data-eastafricaoss-analytics]')) return

    const script = document.createElement('script')
    script.defer = true
    script.src = 'https://plausible.io/js/script.js'
    script.dataset.domain = domain
    script.dataset.eastafricaossAnalytics = 'true'
    document.head.appendChild(script)

    return () => script.remove()
  }, [domain])
}

export default function SEO({ title, description, path, schemas = [], breadcrumbs, noindex = false }) {
  usePlausibleAnalytics()

  const canonical = `${siteUrl}${path === '/' ? '/' : path}`
  const pageName = title.split('|')[0].trim()
  const crumbItems = breadcrumbs || [
    { name: 'Home', path: '/' },
    ...(path === '/' ? [] : [{ name: pageName, path }])
  ]
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'EastAfricaOSS',
    url: `${siteUrl}/`,
    logo: logoUrl,
    sameAs: [links.github, links.discord].filter((url) => /^https:\/\/\S+/.test(url))
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path === '/' ? '/' : item.path}`
    }))
  }

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="EastAfricaOSS" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${siteUrl}/og-image.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="EastAfricaOSS: open source and security community for East Africa" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}/og-image.png`} />
      <meta name="twitter:image:alt" content="EastAfricaOSS: open source and security community for East Africa" />
      {noindex && <meta name="robots" content="noindex,follow" />}
      {import.meta.env.VITE_GOOGLE_SITE_VERIFICATION && (
        <meta name="google-site-verification" content={import.meta.env.VITE_GOOGLE_SITE_VERIFICATION} />
      )}
      {import.meta.env.VITE_BING_SITE_VERIFICATION && (
        <meta name="msvalidate.01" content={import.meta.env.VITE_BING_SITE_VERIFICATION} />
      )}
      {[organizationSchema, websiteSchema, breadcrumbSchema, ...schemas].map((schema, index) => (
        <script key={`${schema['@type']}-${index}`} type="application/ld+json">{jsonLd(schema)}</script>
      ))}
    </Helmet>
  )
}
