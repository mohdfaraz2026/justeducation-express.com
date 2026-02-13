import { Helmet } from 'react-helmet-async';
import PropTypes from 'prop-types';

/**
 * DynamicHelmet - Professional SEO component for meta tags
 * 
 * @param {string} title - Page title (will be suffixed with "| JustEducation")
 * @param {string} description - Meta description for SEO
 * @param {string} keywords - Comma-separated keywords
 * @param {string} canonicalUrl - Canonical URL for this page
 * @param {string} image - OG image URL
 * @param {string} type - OG type (website, article, place, etc.)
 * @param {object} schema - JSON-LD structured data
 */
const DynamicHelmet = ({
    title,
    description,
    keywords,
    canonicalUrl,
    image,
    type = 'website',
    schema
}) => {
    const baseUrl = 'https://www.justeducation.com';
    const defaultDescription = 'Discover and compare 1000+ top colleges across India. Engineering, Medical, Management, Arts, Science. Complete admission guide.';
    const defaultImage = `${baseUrl}/og-default.jpg`;

    // Create full title
    const fullTitle = title
        ? `${title} | JustEducation`
        : 'JustEducation - Find Top Colleges in India';

    // Use provided values or defaults
    const metaDescription = description || defaultDescription;
    const metaImage = image || defaultImage;
    const canonical = canonicalUrl || (typeof window !== 'undefined' ? window.location.href : baseUrl);

    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{fullTitle}</title>
            <meta name="title" content={fullTitle} />
            <meta name="description" content={metaDescription} />
            {keywords && <meta name="keywords" content={keywords} />}
            <link rel="canonical" href={canonical} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:url" content={canonical} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:image" content={metaImage} />
            <meta property="og:site_name" content="JustEducation" />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={canonical} />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={metaDescription} />
            <meta name="twitter:image" content={metaImage} />

            {/* Schema.org JSON-LD */}
            {schema && (
                <script type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            )}
        </Helmet>
    );
};

DynamicHelmet.propTypes = {
    title: PropTypes.string,
    description: PropTypes.string,
    keywords: PropTypes.string,
    canonicalUrl: PropTypes.string,
    image: PropTypes.string,
    type: PropTypes.string,
    schema: PropTypes.object
};

export default DynamicHelmet;
