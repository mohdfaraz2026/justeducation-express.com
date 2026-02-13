const CoursesFeesSection = ({ courses, loading, onApply }) => {
    if (loading) {
        return (
            <div className="bg-white rounded-lg p-6">
                <div className="flex justify-center items-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            </div>
        );
    }

    if (!courses || courses.length === 0) {
        return (
            <div className="bg-white rounded-lg p-6">
                <h2 className="text-xl sm:text-2xl font-semibold mb-4">Courses & Fees</h2>
                <div className="text-center py-8">
                    <p className="text-gray-500">No course information available at the moment.</p>
                </div>
            </div>
        );
    }

    const formatFees = (min, max) => {
        if (!min && !max) return 'N/A';
        if (min === max) return `₹${(min / 100000).toFixed(2)} L`;
        return `₹${(min / 100000).toFixed(2)} L - ₹${(max / 100000).toFixed(2)} L`;
    };

    return (
        <div className="bg-white rounded-lg p-6">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">Courses & Fees</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Course</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Duration</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Fees</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Eligibility</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map((course, index) => (
                            <tr key={index} className="border-b hover:bg-gray-50">
                                <td className="px-4 py-3">
                                    <div className="font-medium text-gray-900">{course.name || course.specialization}</div>
                                    {course.exams && (
                                        <div className="text-sm text-gray-600">Exam: {course.exams}</div>
                                    )}
                                </td>
                                <td className="px-4 py-3 text-gray-700">{course.duration || '4 Years'}</td>
                                <td className="px-4 py-3 text-gray-700">
                                    {course.fees || formatFees(course.minFees, course.maxFees)}
                                </td>
                                <td className="px-4 py-3 text-gray-700 text-sm">
                                    {course.eligibility || '10+2 with PCM'}
                                </td>
                                <td className="px-4 py-3">
                                    <button
                                        className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                                        onClick={() => onApply(course.name || course.specialization)}
                                    >
                                        Apply
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CoursesFeesSection;
