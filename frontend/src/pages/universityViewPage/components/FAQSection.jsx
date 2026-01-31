import { useState } from 'react';

const FAQSection = ({ faqs, loading }) => {
    const [openFAQ, setOpenFAQ] = useState(0);

    if (loading) {
        return (
            <div className="bg-white rounded-lg p-6">
                <div className="flex justify-center items-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            </div>
        );
    }

    if (!faqs || faqs.length === 0) {
        return (
            <div className="bg-white rounded-lg p-6">
                <h2 className="text-xl sm:text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
                <div className="text-center py-8 text-gray-500">
                    <p>No FAQs available at the moment.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg p-6">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Frequently Asked Questions</h2>
                <p className="text-gray-600">Everything you need to know about this college.</p>
            </div>

            <div className="space-y-0">
                {faqs.map((faq, index) => (
                    <div key={index} className="border-b border-gray-200">
                        <button
                            className="w-full flex items-center justify-between py-4 text-left"
                            onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                        >
                            <span className="font-semibold text-gray-900">{faq.question}</span>
                            <span className="text-gray-500 text-xl">
                                {openFAQ === index ? '−' : '+'}
                            </span>
                        </button>
                        {openFAQ === index && (
                            <div className="pb-4 text-gray-700">
                                <div dangerouslySetInnerHTML={{ __html: faq.answer }} />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQSection;
