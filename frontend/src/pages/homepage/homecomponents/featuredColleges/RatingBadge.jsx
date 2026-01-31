const RatingBadge = ({ rating, reviewCount, size = 'md' }) => {
    const sizeClasses = {
        sm: 'px-2 py-1 text-xs',
        md: 'px-3 py-1.5 text-sm',
        lg: 'px-4 py-2 text-base'
    };

    const starSizeClasses = {
        sm: 'w-3 h-3',
        md: 'w-4 h-4',
        lg: 'w-5 h-5'
    };

    return (
        <div className="inline-flex items-center gap-2">
            <div className={`inline-flex items-center gap-1.5 bg-green-500 text-white font-bold rounded-lg ${sizeClasses[size]}`}>
                <span>{rating}</span>
                <svg className={starSizeClasses[size]} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            </div>
            {reviewCount && (
                <span className="text-slate-600 text-sm">
                    ({reviewCount.toLocaleString()} {reviewCount === 1 ? 'review' : 'reviews'})
                </span>
            )}
        </div>
    );
};

export default RatingBadge;
