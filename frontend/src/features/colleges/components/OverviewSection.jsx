import React from 'react';

const OverviewSection = ({ overview, loading }) => {
    if (loading) {
        return (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-4">
                <div className="flex justify-center items-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0B3C5D]"></div>
                </div>
            </div>
        );
    }

    if (!overview || overview.length === 0) {
        return (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3C5D] mb-4">Overview</h2>
                <div className="text-center py-8">
                    <p className="text-gray-500">No overview information available at the moment.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3C5D] mb-4">Overview</h2>
            <div className="space-y-6">
                {overview.map((item, index) => (
                    <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0">
                        {item.title && <h3 className="text-lg font-extrabold text-gray-900 mb-3">{item.title}</h3>}
                        <div
                            className="wysiwyg-content"
                            dangerouslySetInnerHTML={{ __html: item.description || item }}
                        />
                    </div>
                ))}
            </div>

            {/* CSS for WYSIWYG content rendering */}
            <style>{`
                .wysiwyg-content {
                    color: #4B5563;
                    font-size: 0.875rem;
                    line-height: 1.625;
                }
                
                @media (min-width: 640px) {
                    .wysiwyg-content {
                        font-size: 1rem;
                    }
                }

                .wysiwyg-content h1 {
                    font-size: 1.875rem;
                    font-weight: 800;
                    margin-top: 1.5rem;
                    margin-bottom: 1rem;
                    color: #0B3C5D;
                    line-height: 1.2;
                }

                .wysiwyg-content h2 {
                    font-size: 1.5rem;
                    font-weight: 700;
                    margin-top: 1.25rem;
                    margin-bottom: 0.75rem;
                    color: #0B3C5D;
                    line-height: 1.3;
                }

                .wysiwyg-content h3 {
                    font-size: 1.25rem;
                    font-weight: 600;
                    margin-top: 1rem;
                    margin-bottom: 0.5rem;
                    color: #1F2937;
                    line-height: 1.4;
                }

                .wysiwyg-content h4 {
                    font-size: 1.125rem;
                    font-weight: 600;
                    margin-top: 0.875rem;
                    margin-bottom: 0.5rem;
                    color: #1F2937;
                }

                .wysiwyg-content p {
                    margin-bottom: 1rem;
                    line-height: 1.75;
                }

                .wysiwyg-content strong {
                    font-weight: 700;
                    color: #111827;
                }

                .wysiwyg-content em {
                    font-style: italic;
                    color: #374151;
                }

                .wysiwyg-content u {
                    text-decoration: underline;
                }

                .wysiwyg-content s {
                    text-decoration: line-through;
                }

                .wysiwyg-content ul {
                    list-style-type: disc;
                    margin-left: 1.5rem;
                    margin-bottom: 1rem;
                    padding-left: 0.5rem;
                }

                .wysiwyg-content ol {
                    list-style-type: decimal;
                    margin-left: 1.5rem;
                    margin-bottom: 1rem;
                    padding-left: 0.5rem;
                }

                .wysiwyg-content li {
                    margin-bottom: 0.5rem;
                    line-height: 1.625;
                }

                .wysiwyg-content li > p {
                    margin-bottom: 0.25rem;
                }

                .wysiwyg-content code {
                    background-color: #F3F4F6;
                    padding: 0.125rem 0.375rem;
                    border-radius: 0.25rem;
                    font-family: 'Courier New', monospace;
                    font-size: 0.875em;
                    color: #DC2626;
                }

                .wysiwyg-content pre {
                    background-color: #F9FAFB;
                    border: 1px solid #E5E7EB;
                    border-radius: 0.5rem;
                    padding: 1rem;
                    margin-bottom: 1rem;
                    overflow-x: auto;
                }

                .wysiwyg-content pre code {
                    background-color: transparent;
                    padding: 0;
                    color: #1F2937;
                }

                .wysiwyg-content a {
                    color: #F57C00;
                    text-decoration: underline;
                    font-weight: 500;
                }

                .wysiwyg-content a:hover {
                    color: #E67300;
                }

                .wysiwyg-content blockquote {
                    border-left: 4px solid #F57C00;
                    padding-left: 1rem;
                    margin-left: 0;
                    margin-bottom: 1rem;
                    color: #6B7280;
                    font-style: italic;
                }

                .wysiwyg-content hr {
                    border: none;
                    border-top: 2px solid #E5E7EB;
                    margin: 1.5rem 0;
                }

                .wysiwyg-content img {
                    max-width: 100%;
                    height: auto;
                    border-radius: 0.5rem;
                    margin: 1rem 0;
                }

                .wysiwyg-content video {
                    max-width: 100%;
                    height: auto;
                    border-radius: 0.5rem;
                    margin: 1rem 0;
                }

                /* Text alignment */
                .wysiwyg-content .ql-align-center {
                    text-align: center;
                }

                .wysiwyg-content .ql-align-right {
                    text-align: right;
                }

                .wysiwyg-content .ql-align-justify {
                    text-align: justify;
                }

                /* Font sizes */
                .wysiwyg-content .ql-size-small {
                    font-size: 0.75em;
                }

                .wysiwyg-content .ql-size-large {
                    font-size: 1.5em;
                }

                .wysiwyg-content .ql-size-huge {
                    font-size: 2em;
                }

                /* Indentation */
                .wysiwyg-content .ql-indent-1 {
                    padding-left: 3em;
                }

                .wysiwyg-content .ql-indent-2 {
                    padding-left: 6em;
                }

                .wysiwyg-content .ql-indent-3 {
                    padding-left: 9em;
                }
            `}</style>
        </div>
    );
};

export default OverviewSection;

