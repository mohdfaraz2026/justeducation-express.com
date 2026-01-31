import { useState } from 'react';
import { FaStar } from 'react-icons/fa';

const ReviewsSection = ({ reviews, onSubmitReview }) => {
    const [reviewInput, setReviewInput] = useState({
        name: '',
        course: '',
        title: '',
        overall: '',
        academics: 0,
        infrastructure: 0,
        faculty: 0,
        campusLife: 0,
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
        if (reviewInput.name && reviewInput.course && reviewInput.title && reviewInput.overall) {
            onSubmitReview(reviewInput);
            setReviewInput({
                name: '',
                course: '',
                title: '',
                overall: '',
                academics: 0,
                infrastructure: 0,
                faculty: 0,
                campusLife: 0,
            });
        }
    };

    return (
        <div className="bg-white rounded-lg p-6">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">Reviews</h2>

            {/* Review Form */}
            <form onSubmit={handleSubmit} className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="text-lg font-semibold mb-4">Write a Review</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1 text-sm">Name</label>
                        <input
                            name="name"
                            value={reviewInput.name}
                            onChange={handleInput}
                            className="w-full border rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1 text-sm">Course/Batch</label>
                        <input
                            name="course"
                            value={reviewInput.course}
                            onChange={handleInput}
                            className="w-full border rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-1 text-sm">Review Title</label>
                    <input
                        name="title"
                        value={reviewInput.title}
                        onChange={handleInput}
                        className="w-full border rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-1 text-sm">Overall Review</label>
                    <textarea
                        name="overall"
                        value={reviewInput.overall}
                        onChange={handleInput}
                        className="w-full border rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[80px] resize-y"
                        required
                    />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                    {[
                        { key: 'academics', label: 'Academics' },
                        { key: 'infrastructure', label: 'Infrastructure' },
                        { key: 'faculty', label: 'Faculty' },
                        { key: 'campusLife', label: 'Campus Life' }
                    ].map(({ key, label }) => (
                        <div key={key}>
                            <label className="block text-gray-700 font-medium mb-1 text-sm">{label}</label>
                            <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <button
                                        type="button"
                                        key={star}
                                        onClick={() => handleStarClick(key, star)}
                                        className="focus:outline-none"
                                    >
                                        <FaStar className={`w-5 h-5 ${reviewInput[key] >= star ? 'text-orange-400' : 'text-gray-300'}`} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center">
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-8 py-2 rounded-lg font-semibold hover:bg-blue-700 transition text-sm"
                    >
                        Submit Review
                    </button>
                </div>
            </form>

            {/* Reviews List */}
            <div className="space-y-6">
                {reviews && reviews.length > 0 ? (
                    reviews.map((review, idx) => (
                        <div key={idx} className="bg-white border rounded-lg shadow p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="text-lg font-bold text-gray-800">{review.title}</h4>
                                    <p className="text-sm text-gray-600">By {review.name} | {review.course}</p>
                                </div>
                                <div className="bg-orange-400 text-white font-bold text-lg px-4 py-2 rounded">
                                    {((review.academics + review.infrastructure + review.faculty + review.campusLife) / 4).toFixed(1)}
                                </div>
                            </div>
                            <p className="text-gray-700 mb-4">{review.overall}</p>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {[
                                    { label: 'Academics', value: review.academics },
                                    { label: 'Infrastructure', value: review.infrastructure },
                                    { label: 'Faculty', value: review.faculty },
                                    { label: 'Campus Life', value: review.campusLife },
                                ].map(r => (
                                    <div key={r.label}>
                                        <div className="font-semibold text-gray-800 text-sm mb-1">{r.label}</div>
                                        <div className="flex items-center gap-1">
                                            {[1, 2, 3, 4, 5].map(star => (
                                                <FaStar key={star} className={`w-4 h-4 ${r.value >= star ? 'text-orange-400' : 'text-gray-300'}`} />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        <p>No reviews yet. Be the first to write one!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReviewsSection;
