import React from 'react';
import { Helmet } from 'react-helmet';
import { headerData } from '../../data/headerData';

function SEO({
    title = `${headerData.name} | ${headerData.title}`,
    description = headerData.description,
    image = headerData.image,
    url = headerData.siteUrl,
    keywords = headerData.keywords,
    structuredData,
}) {
    const imageUrl = new URL(image, headerData.siteUrl).href;
    const defaultSchema = {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        name: title,
        url,
        mainEntity: {
            '@type': 'Person',
            name: headerData.name,
            jobTitle: headerData.title,
            description,
            url: headerData.siteUrl,
            image: imageUrl,
            sameAs: Object.values(headerData.socialLinks).filter(Boolean),
            knowsAbout: [
                'PHP', 'Symfony', 'Laravel', 'Python', 'Scrapy', 'Data engineering',
                'REST APIs', 'React', 'Next.js', 'Software architecture', 'Technical product leadership', 'Product discovery', 'Product delivery',
            ],
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Rawalpindi',
                addressCountry: 'PK',
            },
        },
    };

    return (
        <Helmet>
            <html lang="en" />
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <meta name="author" content={headerData.name} />
            <meta name="robots" content="index, follow, max-image-preview:large" />
            <link rel="canonical" href={url} />

            <meta property="og:site_name" content={headerData.name} />
            <meta property="og:locale" content="en_US" />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={imageUrl} />
            <meta property="og:image:alt" content={`${headerData.name} portfolio preview`} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content={headerData.twitterHandle} />
            <meta name="twitter:url" content={url} />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={imageUrl} />

            <script type="application/ld+json">{JSON.stringify(structuredData || defaultSchema)}</script>
        </Helmet>
    );
}

export default SEO;
