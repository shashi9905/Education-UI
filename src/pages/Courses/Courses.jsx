import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch, FiFilter, FiGrid, FiList } from 'react-icons/fi';
import CourseCard from '../../components/CourseCard/CourseCard';
import { coursesAPI } from '../../services/api';
import './Courses.css';

const Courses = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid');
    const [filters, setFilters] = useState({
        category: searchParams.get('category') || '',
        level: '',
        priceRange: '',
        search: ''
    });

    const categories = ['Programming', 'Design', 'Marketing', 'Business', 'Data Science', 'Personal Development'];
    const levels = ['Beginner', 'Intermediate', 'Advanced'];
    const priceRanges = [
        { label: 'Free', value: 'free' },
        { label: 'Under ₹1000', value: '0-1000' },
        { label: '₹1000 - ₹3000', value: '1000-3000' },
        { label: '₹3000 - ₹5000', value: '3000-5000' },
        { label: 'Above ₹5000', value: '5000+' }
    ];

    useEffect(() => {
        fetchCourses();
    }, [filters]);

    const fetchCourses = async () => {
        setLoading(true);
        try {
            const params = {};
            if (filters.category) params.category = filters.category;
            if (filters.level) params.level = filters.level;
            if (filters.search) params.search = filters.search;

            const response = await coursesAPI.getAll(params);
            setCourses(response.data.data || []);
        } catch (error) {
            console.error('Error fetching courses:', error);
            setCourses(demoCourses);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        if (key === 'category') {
            setSearchParams(value ? { category: value } : {});
        }
    };

    const clearFilters = () => {
        setFilters({ category: '', level: '', priceRange: '', search: '' });
        setSearchParams({});
    };

    return (
        <div className="courses-page">
            {/* Hero Banner */}
            <div className="courses-hero">
                <div className="container">
                    <h1>Explore Our Courses</h1>
                    <p>Discover courses that will help you achieve your career goals</p>
                    <div className="search-bar">
                        <FiSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search courses..."
                            value={filters.search}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="courses-layout">
                    {/* Sidebar Filters */}
                    <aside className="courses-sidebar">
                        <div className="filter-header">
                            <h3><FiFilter /> Filters</h3>
                            <button className="btn btn-ghost btn-sm" onClick={clearFilters}>
                                Clear All
                            </button>
                        </div>

                        {/* Category Filter */}
                        <div className="filter-group">
                            <h4>Category</h4>
                            <div className="filter-options">
                                {categories.map(cat => (
                                    <label key={cat} className="filter-option">
                                        <input
                                            type="radio"
                                            name="category"
                                            checked={filters.category === cat}
                                            onChange={() => handleFilterChange('category', cat)}
                                        />
                                        <span>{cat}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Level Filter */}
                        <div className="filter-group">
                            <h4>Level</h4>
                            <div className="filter-options">
                                {levels.map(level => (
                                    <label key={level} className="filter-option">
                                        <input
                                            type="radio"
                                            name="level"
                                            checked={filters.level === level}
                                            onChange={() => handleFilterChange('level', level)}
                                        />
                                        <span>{level}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Price Filter */}
                        <div className="filter-group">
                            <h4>Price Range</h4>
                            <div className="filter-options">
                                {priceRanges.map(range => (
                                    <label key={range.value} className="filter-option">
                                        <input
                                            type="radio"
                                            name="price"
                                            checked={filters.priceRange === range.value}
                                            onChange={() => handleFilterChange('priceRange', range.value)}
                                        />
                                        <span>{range.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Course Grid */}
                    <main className="courses-main">
                        <div className="courses-toolbar">
                            <span className="results-count">
                                {courses.length} {courses.length === 1 ? 'course' : 'courses'} found
                            </span>
                            <div className="view-toggle">
                                <button
                                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                    onClick={() => setViewMode('grid')}
                                >
                                    <FiGrid />
                                </button>
                                <button
                                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                                    onClick={() => setViewMode('list')}
                                >
                                    <FiList />
                                </button>
                            </div>
                        </div>

                        {loading ? (
                            <div className="loading-state">
                                <div className="spinner"></div>
                                <p>Loading courses...</p>
                            </div>
                        ) : courses.length > 0 ? (
                            <div className={`courses-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
                                {courses.map(course => (
                                    <CourseCard key={course._id} course={course} />
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <h3>No courses found</h3>
                                <p>Try adjusting your filters or search term</p>
                                <button className="btn btn-primary" onClick={clearFilters}>
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

const demoCourses = [
    {
        _id: '1',
        title: 'Complete Web Development Bootcamp',
        thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop',
        description: 'Learn HTML, CSS, JavaScript, React, Node.js and build real projects',
        price: 9999,
        discountPrice: 4999,
        duration: '40',
        level: 'Beginner',
        enrolledCount: 2340,
        rating: 4.8,
        category: 'Programming',
        coach: { name: 'John Smith', photo: 'https://i.pravatar.cc/100?img=1' }
    },
    {
        _id: '2',
        title: 'UI/UX Design Masterclass',
        thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
        description: 'Master Figma, design systems, and create stunning user interfaces',
        price: 7999,
        discountPrice: 3999,
        duration: '25',
        level: 'Intermediate',
        enrolledCount: 1520,
        rating: 4.9,
        category: 'Design',
        coach: { name: 'Sarah Johnson', photo: 'https://i.pravatar.cc/100?img=2' }
    },
    {
        _id: '3',
        title: 'Digital Marketing Complete Guide',
        thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
        description: 'SEO, Social Media, Google Ads, Email Marketing and Analytics',
        price: 6999,
        discountPrice: 2999,
        duration: '30',
        level: 'Beginner',
        enrolledCount: 3100,
        rating: 4.7,
        category: 'Marketing',
        coach: { name: 'Mike Wilson', photo: 'https://i.pravatar.cc/100?img=3' }
    },
    {
        _id: '4',
        title: 'Data Science with Python',
        thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
        description: 'Learn Python, Pandas, NumPy, Machine Learning and Data Visualization',
        price: 11999,
        discountPrice: 5999,
        duration: '50',
        level: 'Intermediate',
        enrolledCount: 1890,
        rating: 4.8,
        category: 'Data Science',
        coach: { name: 'Emily Chen', photo: 'https://i.pravatar.cc/100?img=4' }
    },
    {
        _id: '5',
        title: 'Business Strategy Fundamentals',
        thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop',
        description: 'Learn strategic thinking, business planning, and execution',
        price: 5999,
        discountPrice: 2499,
        duration: '20',
        level: 'Beginner',
        enrolledCount: 980,
        rating: 4.6,
        category: 'Business',
        coach: { name: 'David Brown', photo: 'https://i.pravatar.cc/100?img=5' }
    },
    {
        _id: '6',
        title: 'React & Next.js Masterclass',
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
        description: 'Build modern web applications with React and Next.js',
        price: 8999,
        discountPrice: 4499,
        duration: '35',
        level: 'Advanced',
        enrolledCount: 2100,
        rating: 4.9,
        category: 'Programming',
        coach: { name: 'Alex Turner', photo: 'https://i.pravatar.cc/100?img=6' }
    }
];

export default Courses;
