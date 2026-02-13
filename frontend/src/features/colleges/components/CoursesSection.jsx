import React, { useState, useMemo } from 'react';
import CourseCategories from './CourseCategories';
import CourseCard from './CourseCard';
import { GraduationCap, Search } from 'lucide-react';

const CoursesSection = ({ courses = [], loading }) => {
    const [activeCategory, setActiveCategory] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Extract unique categories from courses
    const categories = useMemo(() => {
        const categoryMap = new Map();

        courses.forEach(course => {
            if (course.category) {
                if (!categoryMap.has(course.category)) {
                    categoryMap.set(course.category, {
                        id: course.category,
                        name: course.categoryName || course.category.toUpperCase(),
                        displayName: course.categoryDisplayName || '',
                        courseCount: 0
                    });
                }
                const cat = categoryMap.get(course.category);
                cat.courseCount++;
            }
        });

        return Array.from(categoryMap.values()).sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }, [courses]);

    // Filter courses based on active category and search
    const filteredCourses = useMemo(() => {
        let filtered = courses;

        // Filter by category
        if (activeCategory) {
            filtered = filtered.filter(course => course.category === activeCategory);
        }

        // Filter by search query
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(course =>
                course.name?.toLowerCase().includes(query) ||
                course.category?.toLowerCase().includes(query)
            );
        }

        return filtered;
    }, [courses, activeCategory, searchQuery]);

    if (loading) {
        return (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-4">
                <div className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0B3C5D]"></div>
                </div>
            </div>
        );
    }

    if (!courses || courses.length === 0) {
        return (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3C5D] mb-4 flex items-center gap-2">
                    <GraduationCap className="w-6 h-6" />
                    Courses Offered
                </h2>
                <div className="text-center py-12">
                    <GraduationCap className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No courses available at the moment.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-4">
            {/* Header */}
            <div className="mb-6">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3C5D] mb-4 flex items-center gap-2">
                    <GraduationCap className="w-6 h-6" />
                    Courses Offered
                </h2>

                {/* Search Bar */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F57C00] focus:border-transparent"
                    />
                </div>
            </div>

            {/* Main Content: Sidebar + Courses Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Sidebar - Categories */}
                {categories.length > 0 && (
                    <div className="lg:col-span-1">
                        <CourseCategories
                            categories={categories}
                            activeCategory={activeCategory}
                            onCategoryChange={setActiveCategory}
                        />
                    </div>
                )}

                {/* Courses Grid */}
                <div className={categories.length > 0 ? 'lg:col-span-3' : 'lg:col-span-4'}>
                    {/* Results Count */}
                    <div className="mb-4 flex items-center justify-between">
                        <p className="text-sm text-gray-600">
                            Showing <span className="font-semibold">{filteredCourses.length}</span> course{filteredCourses.length !== 1 ? 's' : ''}
                            {activeCategory && (
                                <span className="ml-1">
                                    in <span className="font-semibold">
                                        {categories.find(c => c.id === activeCategory)?.name}
                                    </span>
                                </span>
                            )}
                        </p>
                        {(activeCategory || searchQuery) && (
                            <button
                                onClick={() => {
                                    setActiveCategory(null);
                                    setSearchQuery('');
                                }}
                                className="text-sm text-[#F57C00] hover:underline"
                            >
                                Clear filters
                            </button>
                        )}
                    </div>

                    {/* Courses Grid */}
                    {filteredCourses.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {filteredCourses.map((course, index) => (
                                <CourseCard key={course.id || index} course={course} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-gray-50 rounded-lg">
                            <GraduationCap className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-500">No courses found matching your criteria.</p>
                            <button
                                onClick={() => {
                                    setActiveCategory(null);
                                    setSearchQuery('');
                                }}
                                className="mt-3 text-sm text-[#F57C00] hover:underline"
                            >
                                Clear filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CoursesSection;
