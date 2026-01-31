import { useState } from 'react';
import { FaStar } from 'react-icons/fa';

const ReviewsSection = ({ reviews, onSubmitReview }) => {
    const [reviewInput, setReviewInput] = useState({
        name: '',
        email: '',
        course: '',
        title: '',
        overall: '',
        academics: 0,
        infrastructure: 0,
        faculty: 0,
        hostel: 0,
        accommodation: 0,
        socialLife: 0,
        placement: 0,
    });

    const handleInput = (e) => {
        const { name, value } = e.target;
        setReviewInput(prev => ({ ...prev, [name]: value }));
    };

    const handleStarClick = (field, value) => {
        setReviewInput(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (reviewInput.name && reviewInput.email && reviewInput.course && reviewInput.title && reviewInput.overall) {
            onSubmitReview(reviewInput);
            setReviewInput({
                name: '',
                email: '',
                course: '',
                title: '',
                overall: '',
                academics: 0,
                infrastructure: 0,
                faculty: 0,
                hostel: 0,
                accommodation: 0,
                socialLife: 0,
                placement: 0,
            });
        }
    };

    const ratingCategories = [
        { key: 'academics', label: 'Academics' },
        { key: 'faculty', label: 'Faculty' },
        { key: 'infrastructure', label: 'Infrastructure' },
        { key: 'hostel', label: 'Hostel' },
        { key: 'accommodation', label: 'Accommodation' },
        { key: 'socialLife', label: 'Social Life' },
        { key: 'placement', label: 'Placement' }
    ];

    const calculateAverageRating = (review) => {
        const ratings = [
            review.academics,
            review.faculty,
            review.infrastructure,
            review.hostel || 0,
            review.accommodation || 0,
            review.socialLife || 0,
            review.placement || 0
        ].filter(r => r > 0);

        return ratings.length > 0 ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1) : '0.0';
    };

    return (
        <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800">Student Reviews</h2>

            {/* Review Form */}
            <form onSubmit={handleSubmit} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 sm:p-8 mb-8 border border-blue-100">
                <h3 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                    <span className="text-2xl">✍️</span>
                    Write a Review
                </h3>

                {/* Personal Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2 text-sm">Name *</label>
                        <input
                            name="name"
                            value={reviewInput.name}
                            onChange={handleInput}
                            placeholder="Enter your full name"
                            className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2 text-sm">Email *</label>
                        <input
                            type="email"
                            name="email"
                            value={reviewInput.email}
                            onChange={handleInput}
                            placeholder="your.email@example.com"
                            className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            required
                        />
                    </div>
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2 text-sm">Course/Batch *</label>
                    <input
                        name="course"
                        value={reviewInput.course}
                        onChange={handleInput}
                        placeholder="e.g., B.Tech CSE 2020-2024"
                        className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2 text-sm">Review Title *</label>
                    <input
                        name="title"
                        value={reviewInput.title}
                        onChange={handleInput}
                        placeholder="Summarize your experience in one line"
                        className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                        required
                    />
                </div>

                <div className="mb-6">
                    <label className="block text-gray-700 font-semibold mb-2 text-sm">Overall Review *</label>
                    <textarea
                        name="overall"
                        value={reviewInput.overall}
                        onChange={handleInput}
                        placeholder="Share your detailed experience about the college..."
                        className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[100px] resize-y transition"
                        required
                    />
                </div>

                {/* Rating Categories */}
                <div className="mb-6">
                    <h4 className="text-gray-800 font-semibold mb-4 text-base">Rate Your Experience</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {ratingCategories.map(({ key, label }) => (
                            <div key={key} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                                <label className="block text-gray-700 font-medium mb-2 text-sm">{label}</label>
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <button
                                            type="button"
                                            key={star}
                                            onClick={() => handleStarClick(key, star)}
                                            className="focus:outline-none hover:scale-110 transition-transform"
                                        >
                                            <FaStar className={`w-6 h-6 ${reviewInput[key] >= star ? 'text-yellow-400' : 'text-gray-300'}`} />
                                        </button>
                                    ))}
                                    <span className="ml-2 text-sm font-semibold text-gray-600">
                                        {reviewInput[key] > 0 ? reviewInput[key].toFixed(1) : '-'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center">
                    <button
                        type="submit"
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-3 rounded-lg font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                        Submit Review
                    </button>
                </div>
            </form>

            {/* Reviews List */}
            <div className="space-y-6">
                {reviews && reviews.length > 0 ? (
                    reviews.map((review, idx) => (
                        <div key={idx} className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow p-6">
                            {/* Header Section */}
                            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-4 border-b border-gray-100">
                                <div className="flex-1">
                                    <h4 className="text-lg font-bold text-gray-900 mb-1">{review.title}</h4>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                                        <span className="font-medium text-gray-800">{review.name}</span>
                                        <span className="text-gray-400">•</span>
                                        <span>{review.course}</span>
                                    </div>
                                    {review.email && (
                                        <p className="text-xs text-gray-500 mt-1">{review.email}</p>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 bg-gradient-to-br from-amber-400 to-orange-500 text-white font-bold px-4 py-2 rounded-lg shadow-sm">
                                    <span className="text-2xl">{calculateAverageRating(review)}</span>
                                    <div className="flex flex-col items-start">
                                        <div className="flex">
                                            {[1, 2, 3, 4, 5].map(star => (
                                                <FaStar key={star} className={`w-3 h-3 ${parseFloat(calculateAverageRating(review)) >= star ? 'text-white' : 'text-white/40'}`} />
                                            ))}
                                        </div>
                                        <span className="text-[10px] font-normal opacity-90">Overall</span>
                                    </div>
                                </div>
                            </div>

                            {/* Review Text */}
                            <p className="text-gray-700 leading-relaxed py-4 text-sm">{review.overall}</p>

                            {/* Rating Badges - Compact Grid */}
                            <div className="pt-4 border-t border-gray-100">
                                <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Detailed Ratings</h5>
                                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                                    {[
                                        { label: 'Academic', value: review.academics, icon: '📚', color: 'from-blue-500 to-blue-600' },
                                        { label: 'Faculty', value: review.faculty, icon: '👨‍🏫', color: 'from-purple-500 to-purple-600' },
                                        { label: 'Infrastructure', value: review.infrastructure, icon: '🏛️', color: 'from-green-500 to-green-600' },
                                        { label: 'Hostel', value: review.hostel, icon: '🏠', color: 'from-orange-500 to-orange-600' },
                                        { label: 'Accommodation', value: review.accommodation, icon: '🛏️', color: 'from-pink-500 to-pink-600' },
                                        { label: 'Social Life', value: review.socialLife, icon: '🎉', color: 'from-indigo-500 to-indigo-600' },
                                        { label: 'Placement', value: review.placement, icon: '💼', color: 'from-teal-500 to-teal-600' },
                                    ].filter(r => r.value && r.value > 0).map(r => (
                                        <div key={r.label} className="flex items-center gap-2 bg-gray-50 rounded-lg p-3 border border-gray-200 hover:border-gray-300 transition-colors">
                                            <span className="text-xl">{r.icon}</span>
                                            <div className="flex-1 min-w-0">
                                                <div className="text-xs font-medium text-gray-700 truncate">{r.label}</div>
                                                <div className="flex items-center gap-1 mt-0.5">
                                                    <div className="flex">
                                                        {[1, 2, 3, 4, 5].map(star => (
                                                            <FaStar key={star} className={`w-2.5 h-2.5 ${r.value >= star ? 'text-amber-400' : 'text-gray-300'}`} />
                                                        ))}
                                                    </div>
                                                    <span className="text-xs font-bold text-gray-800 ml-1">{r.value.toFixed(1)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                        <div className="text-5xl mb-3">📝</div>
                        <p className="text-gray-600 font-medium">No reviews yet. Be the first to write one!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReviewsSection;
