import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X, Save, ChevronDown, ChevronRight } from 'lucide-react';

const CourseManager = ({ programs = [], onChange }) => {
    const [expandedCategories, setExpandedCategories] = useState({});
    const [showCategoryForm, setShowCategoryForm] = useState(false);
    const [showCourseForm, setShowCourseForm] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [editingCourse, setEditingCourse] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const [categoryData, setCategoryData] = useState({ name: '', displayName: '' });
    const [courseData, setCourseData] = useState({
        name: '',
        duration: '',
        seats: '',
        exams: '',
        medianSalary: '',
        fees: { min: '', max: '' },
        eligibility: '',
        rating: ''
    });

    // Predefined category options
    const categoryOptions = [
        { value: 'btech', label: 'B.Tech', displayName: 'Bachelor of Technology' },
        { value: 'mtech', label: 'M.Tech', displayName: 'Master of Technology' },
        { value: 'bsc', label: 'B.Sc', displayName: 'Bachelor of Science' },
        { value: 'msc', label: 'M.Sc', displayName: 'Master of Science' },
        { value: 'ba', label: 'BA', displayName: 'Bachelor of Arts' },
        { value: 'ma', label: 'MA', displayName: 'Master of Arts' },
        { value: 'bba', label: 'BBA', displayName: 'Bachelor of Business Administration' },
        { value: 'mba', label: 'MBA', displayName: 'Master of Business Administration' },
        { value: 'bca', label: 'BCA', displayName: 'Bachelor of Computer Applications' },
        { value: 'mca', label: 'MCA', displayName: 'Master of Computer Applications' },
        { value: 'diploma', label: 'Diploma', displayName: 'Diploma Programs' },
        { value: 'phd', label: 'Ph.D', displayName: 'Doctor of Philosophy' }
    ];

    // Group programs by category
    const groupedPrograms = programs.reduce((acc, program) => {
        const category = program.category || 'uncategorized';
        if (!acc[category]) {
            acc[category] = {
                name: program.categoryName || category.toUpperCase(),
                displayName: program.categoryDisplayName || '',
                courses: []
            };
        }
        acc[category].courses.push(program);
        return acc;
    }, {});

    // Derive active categories from existing programs + manually added ones
    const [activeCategories, setActiveCategories] = useState(new Set());

    // Sync active categories with programs
    React.useEffect(() => {
        const programCategories = new Set(programs.map(p => p.category));
        setActiveCategories(prev => {
            const newSet = new Set(prev);
            programCategories.forEach(c => newSet.add(c));
            return newSet;
        });
    }, [programs]);

    const toggleCategory = (category) => {
        setExpandedCategories(prev => ({
            ...prev,
            [category]: !prev[category]
        }));
    };

    // Category Management
    const handleAddCategory = () => {
        setShowCategoryForm(true);
        setEditingCategory(null);
        setCategoryData({ name: '', displayName: '' });
    };

    const handleSaveCategory = () => {
        if (!categoryData.name) {
            alert('Please select a category');
            return;
        }

        const selectedOption = categoryOptions.find(opt => opt.value === categoryData.name);

        // Check if category already exists in active list
        if (activeCategories.has(categoryData.name) && !editingCategory) {
            alert('This category already exists!');
            return;
        }

        // If editing, update all courses in that category
        if (editingCategory) {
            const updated = programs.map(p =>
                p.category === editingCategory
                    ? { ...p, categoryName: selectedOption.label, categoryDisplayName: selectedOption.displayName }
                    : p
            );
            onChange({ target: { name: 'programs', value: updated } });

            // Update active categories set if name changed (though here we only seem to support renaming display names, not keys easily without migration)
        } else {
            // Adding new empty category
            setActiveCategories(prev => new Set(prev).add(categoryData.name));
            setExpandedCategories(prev => ({ ...prev, [categoryData.name]: true }));
        }

        setShowCategoryForm(false);
    };

    const handleDeleteCategory = (categoryKey) => {
        const categoryName = groupedPrograms[categoryKey]?.name || categoryOptions.find(o => o.value === categoryKey)?.label || categoryKey;
        if (window.confirm(`Delete category "${categoryName}" and all its courses?`)) {
            const updated = programs.filter(p => p.category !== categoryKey);
            onChange({ target: { name: 'programs', value: updated } });

            // Remove from active categories
            setActiveCategories(prev => {
                const newSet = new Set(prev);
                newSet.delete(categoryKey);
                return newSet;
            });
        }
    };

    // Course Management
    const handleAddCourse = (categoryKey) => {
        setSelectedCategory(categoryKey);
        setShowCourseForm(true);
        setEditingCourse(null);
        setCourseData({
            name: '',
            duration: '',
            seats: '',
            exams: '',
            medianSalary: '',
            fees: { min: '', max: '' },
            eligibility: '',
            rating: ''
        });
    };

    const handleEditCourse = (course, categoryKey) => {
        setSelectedCategory(categoryKey);
        setEditingCourse(course);
        setShowCourseForm(true);
        setCourseData({
            ...course,
            exams: Array.isArray(course.exams) ? course.exams.join(', ') : course.exams || '',
            fees: course.fees || { min: '', max: '' }
        });
    };

    const handleSaveCourse = () => {
        if (!courseData.name) {
            alert('Please enter course name');
            return;
        }

        // Get category info safely - handle case where category just added (not in groupedPrograms yet)
        let categoryInfo = groupedPrograms[selectedCategory];
        if (!categoryInfo) {
            const option = categoryOptions.find(o => o.value === selectedCategory);
            categoryInfo = {
                name: option?.label || selectedCategory?.toUpperCase(),
                displayName: option?.displayName || ''
            };
        }

        const newCourse = {
            ...courseData,
            category: selectedCategory,
            categoryName: categoryInfo.name,
            categoryDisplayName: categoryInfo.displayName,
            exams: courseData.exams.split(',').map(e => e.trim()).filter(e => e),
            seats: parseInt(courseData.seats) || 0,
            rating: parseFloat(courseData.rating) || 0,
            fees: {
                min: parseInt(courseData.fees.min) || 0,
                max: parseInt(courseData.fees.max) || 0
            }
        };

        let updated;
        if (editingCourse) {
            updated = programs.map(p =>
                p === editingCourse ? newCourse : p
            );
        } else {
            updated = [...programs, newCourse];
        }

        onChange({ target: { name: 'programs', value: updated } });
        setShowCourseForm(false);
    };

    const handleDeleteCourse = (course) => {
        if (window.confirm(`Delete course "${course.name}"?`)) {
            const updated = programs.filter(p => p !== course);
            onChange({ target: { name: 'programs', value: updated } });
        }
    };

    // Helper to get category display info
    const getCategoryInfo = (key) => {
        if (groupedPrograms[key]) return groupedPrograms[key];
        const option = categoryOptions.find(o => o.value === key);
        return {
            name: option?.label || key.toUpperCase(),
            displayName: option?.displayName || '',
            courses: []
        };
    };

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Course Categories & Programs</h3>
                <button
                    type="button"
                    onClick={handleAddCategory}
                    className="flex items-center gap-2 px-4 py-2 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    Add Category
                </button>
            </div>

            {/* Categories List */}
            {activeCategories.size > 0 ? (
                <div className="space-y-3">
                    {Array.from(activeCategories).map(categoryKey => {
                        const categoryInfo = getCategoryInfo(categoryKey);
                        return (
                            <div key={categoryKey} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                                {/* Category Header */}
                                <div className="bg-gray-50 border-b border-gray-200 p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3 flex-1">
                                            <button
                                                type="button"
                                                onClick={() => toggleCategory(categoryKey)}
                                                className="p-1 hover:bg-gray-200 rounded transition-colors"
                                            >
                                                {expandedCategories[categoryKey] ? (
                                                    <ChevronDown className="w-5 h-5 text-gray-600" />
                                                ) : (
                                                    <ChevronRight className="w-5 h-5 text-gray-600" />
                                                )}
                                            </button>
                                            <div className="flex-1">
                                                <h4 className="font-bold text-gray-900">{categoryInfo.name}</h4>
                                                {categoryInfo.displayName && (
                                                    <p className="text-sm text-gray-600">{categoryInfo.displayName}</p>
                                                )}
                                            </div>
                                            <span className="px-3 py-1 bg-[#F57C00] text-white rounded-full text-sm font-semibold">
                                                {categoryInfo.courses.length} {categoryInfo.courses.length === 1 ? 'Course' : 'Courses'}
                                            </span>
                                        </div>
                                        <div className="flex gap-2 ml-4">
                                            <button
                                                type="button"
                                                onClick={() => handleAddCourse(categoryKey)}
                                                className="px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                                            >
                                                + Add Course
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteCategory(categoryKey)}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                title="Delete Category"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Courses List */}
                                {expandedCategories[categoryKey] && (
                                    <div className="p-4 space-y-2">
                                        {categoryInfo.courses.length > 0 ? (
                                            categoryInfo.courses.map((course, idx) => (
                                                <div key={idx} className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                                                    <div className="flex items-start justify-between">
                                                        <div className="flex-1">
                                                            <h5 className="font-semibold text-gray-900">{course.name}</h5>
                                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2 text-xs text-gray-600">
                                                                {course.duration && (
                                                                    <div><span className="font-medium">Duration:</span> {course.duration}</div>
                                                                )}
                                                                {course.seats > 0 && (
                                                                    <div><span className="font-medium">Seats:</span> {course.seats}</div>
                                                                )}
                                                                {course.fees?.min && (
                                                                    <div><span className="font-medium">Fees:</span> ₹{course.fees.min} - ₹{course.fees.max}</div>
                                                                )}
                                                                {course.rating > 0 && (
                                                                    <div><span className="font-medium">Rating:</span> ⭐ {course.rating}</div>
                                                                )}
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-2 ml-4">
                                                            <button
                                                                type="button"
                                                                onClick={() => handleEditCourse(course, categoryKey)}
                                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                                title="Edit"
                                                            >
                                                                <Edit2 className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleDeleteCourse(course)}
                                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                                title="Delete"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center py-4 text-gray-500 text-sm">
                                                No courses in this category yet. Click "+ Add Course" to add one.
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <p className="text-gray-500">No course categories added yet. Click "Add Category" to get started.</p>
                </div>
            )}

            {/* Add Category Modal */}
            {showCategoryForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
                        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                            <h3 className="text-xl font-bold text-gray-900">Add Course Category</h3>
                            <button
                                type="button"
                                onClick={() => setShowCategoryForm(false)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Select Category *
                                </label>
                                <select
                                    value={categoryData.name}
                                    onChange={(e) => {
                                        const selected = categoryOptions.find(opt => opt.value === e.target.value);
                                        setCategoryData({
                                            name: e.target.value,
                                            displayName: selected?.displayName || ''
                                        });
                                    }}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                    required
                                >
                                    <option value="">Choose a category...</option>
                                    {categoryOptions.map(opt => (
                                        <option key={opt.value} value={opt.value} disabled={!!groupedPrograms[opt.value]}>
                                            {opt.label} - {opt.displayName} {groupedPrograms[opt.value] ? '(Already added)' : ''}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="bg-gray-50 border-t border-gray-200 px-6 py-4 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setShowCategoryForm(false)}
                                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleSaveCategory}
                                className="flex items-center gap-2 px-6 py-2 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors"
                            >
                                <Save className="w-4 h-4" />
                                Add Category
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add/Edit Course Modal */}
            {showCourseForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                            <h3 className="text-xl font-bold text-gray-900">
                                {editingCourse ? 'Edit Course' : `Add Course to ${groupedPrograms[selectedCategory]?.name}`}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowCourseForm(false)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            {/* Course Name */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Course Name *
                                </label>
                                <input
                                    type="text"
                                    value={courseData.name}
                                    onChange={(e) => setCourseData(prev => ({ ...prev, name: e.target.value }))}
                                    placeholder="e.g., B.Tech in Artificial Intelligence & Machine Learning"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                    required
                                />
                            </div>

                            {/* Duration & Seats */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Duration</label>
                                    <input
                                        type="text"
                                        value={courseData.duration}
                                        onChange={(e) => setCourseData(prev => ({ ...prev, duration: e.target.value }))}
                                        placeholder="e.g., 4 Years"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Seats Offered</label>
                                    <input
                                        type="number"
                                        value={courseData.seats}
                                        onChange={(e) => setCourseData(prev => ({ ...prev, seats: e.target.value }))}
                                        placeholder="e.g., 60"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                    />
                                </div>
                            </div>

                            {/* Fees */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Min Fees (₹)</label>
                                    <input
                                        type="number"
                                        value={courseData.fees.min}
                                        onChange={(e) => setCourseData(prev => ({ ...prev, fees: { ...prev.fees, min: e.target.value } }))}
                                        placeholder="e.g., 50000"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Max Fees (₹)</label>
                                    <input
                                        type="number"
                                        value={courseData.fees.max}
                                        onChange={(e) => setCourseData(prev => ({ ...prev, fees: { ...prev.fees, max: e.target.value } }))}
                                        placeholder="e.g., 100000"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                    />
                                </div>
                            </div>

                            {/* Exams & Eligibility */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Exams Accepted (comma-separated)</label>
                                <input
                                    type="text"
                                    value={courseData.exams}
                                    onChange={(e) => setCourseData(prev => ({ ...prev, exams: e.target.value }))}
                                    placeholder="e.g., JEE Main, JEE Advanced"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Eligibility</label>
                                <input
                                    type="text"
                                    value={courseData.eligibility}
                                    onChange={(e) => setCourseData(prev => ({ ...prev, eligibility: e.target.value }))}
                                    placeholder="e.g., 10+2 with Physics, Chemistry, Mathematics"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                />
                            </div>

                            {/* Median Salary & Rating */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Median Salary</label>
                                    <input
                                        type="text"
                                        value={courseData.medianSalary}
                                        onChange={(e) => setCourseData(prev => ({ ...prev, medianSalary: e.target.value }))}
                                        placeholder="e.g., 12 LPA"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Rating (0-5)</label>
                                    <input
                                        type="number"
                                        value={courseData.rating}
                                        onChange={(e) => setCourseData(prev => ({ ...prev, rating: e.target.value }))}
                                        placeholder="e.g., 4.5"
                                        step="0.1"
                                        min="0"
                                        max="5"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setShowCourseForm(false)}
                                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleSaveCourse}
                                className="flex items-center gap-2 px-6 py-2 bg-[#F57C00] text-white rounded-lg hover:bg-[#E67300] transition-colors"
                            >
                                <Save className="w-4 h-4" />
                                {editingCourse ? 'Update' : 'Add'} Course
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CourseManager;
