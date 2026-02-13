const QuickFactsSidebar = ({ college }) => {
    if (!college) return null;

    const facts = [
        { label: 'Established', value: college.established || 'N/A' },
        { label: 'Type', value: college.ownership || 'N/A' },
        { label: 'Courses', value: college.coursesOffered || '0' },
        { label: 'Rating', value: college.rating ? `${college.rating.toFixed(1)}/5` : 'N/A' },
    ];

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
            <h2 className="text-lg font-extrabold text-[#0B3C5D] mb-4">Quick Facts</h2>
            <div className="grid grid-cols-2 gap-3">
                {facts.map((fact, index) => (
                    <div key={index} className="p-3 flex flex-col border border-gray-200 rounded-xl bg-gray-50">
                        <span className="text-gray-500 text-xs font-semibold mb-1">{fact.label}</span>
                        <span className="font-extrabold text-sm text-gray-900">{fact.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuickFactsSidebar;
