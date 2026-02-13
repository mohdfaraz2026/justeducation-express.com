import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

/**
 * Breadcrumbs - SEO-friendly breadcrumb navigation with Schema.org markup
 * 
 * @param {Array} items - Array of {name, url} objects
 */
const Breadcrumbs = ({ items }) => {
    if (!items || items.length === 0) return null;

    // Generate Schema.org BreadcrumbList
    const schema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": items.map((item, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": item.name,
            "item": item.url ? `https://justeducation.com${item.url}` : undefined
        }))
    };

    return (
        <>
            {/* Add Schema markup */}
            <Helmet>
                <script type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            </Helmet>

            {/* Visible breadcrumb navigation */}
            <nav aria-label="Breadcrumb" className="breadcrumbs py-3 text-sm text-gray-600">
                <ol className="flex items-center space-x-2">
                    {items.map((item, index) => (
                        <li key={index} className="flex items-center">
                            {index > 0 && (
                                <span className="mx-2 text-gray-400">›</span>
                            )}
                            {index === items.length - 1 ? (
                                <span className="font-semibold text-gray-900" aria-current="page">
                                    {item.name}
                                </span>
                            ) : (
                                <Link
                                    to={item.url}
                                    className="hover:text-blue-600 transition-colors"
                                >
                                    {item.name}
                                </Link>
                            )}
                        </li>
                    ))}
                </ol>
            </nav>
        </>
    );
};

Breadcrumbs.propTypes = {
    items: PropTypes.arrayOf(
        PropTypes.shape({
            name: PropTypes.string.isRequired,
            url: PropTypes.string
        })
    ).isRequired
};

export default Breadcrumbs;
