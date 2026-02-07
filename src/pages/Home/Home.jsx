import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    FiArrowRight,
    FiPlay,
    FiUsers,
    FiAward,
    FiBookOpen,
    FiCheck,
    FiStar
} from 'react-icons/fi';
import CourseCard from '../../components/CourseCard/CourseCard';
import TestimonialCard from '../../components/TestimonialCard/TestimonialCard';
import { coursesAPI, testimonialsAPI, coachesAPI } from '../../services/api';
import './Home.css';

const Home = () => {
    const [courses, setCourses] = useState([]);
    const [testimonials, setTestimonials] = useState([]);
    const [coaches, setCoaches] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [coursesRes, testimonialsRes, coachesRes] = await Promise.all([
                coursesAPI.getAll({ limit: 6, featured: true }),
                testimonialsAPI.getAll({ featured: true, limit: 3 }),
                coachesAPI.getAll({ limit: 4 })
            ]);
            setCourses(coursesRes.data.data || []);
            setTestimonials(testimonialsRes.data.data || []);
            setCoaches(coachesRes.data.data || []);
        } catch (error) {
            console.error('Error fetching data:', error);
            // Set demo data for preview
            setCourses(demoCoures);
            setTestimonials(demoTestimonials);
            setCoaches(demoCoaches);
        } finally {
            setLoading(false);
        }
    };

    const stats = [
        { icon: <FiUsers />, value: '10,000+', label: 'Students Enrolled' },
        { icon: <FiBookOpen />, value: '150+', label: 'Expert Courses' },
        { icon: <FiAward />, value: '98%', label: 'Success Rate' },
        { icon: <FiStar />, value: '4.9', label: 'Average Rating' },
    ];

    const features = [
        {
            title: 'Expert Instructors',
            description: 'Learn from industry professionals with years of real-world experience.',
            icon: '👨‍🏫'
        },
        {
            title: 'Flexible Learning',
            description: 'Study at your own pace with lifetime access to all course materials.',
            icon: '⏰'
        },
        {
            title: 'Live Sessions',
            description: 'Interactive live classes and Q&A sessions with instructors.',
            icon: '🎥'
        },
        {
            title: 'Certification',
            description: 'Earn recognized certificates upon course completion.',
            icon: '🏆'
        },
        {
            title: 'Community Support',
            description: 'Join our vibrant community of learners and mentors.',
            icon: '🤝'
        },
        {
            title: 'Career Guidance',
            description: 'Get personalized career advice and job placement assistance.',
            icon: '🚀'
        }
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background">
                    <div className="hero-gradient"></div>
                    <div className="hero-shapes">
                        <div className="shape shape-1"></div>
                        <div className="shape shape-2"></div>
                        <div className="shape shape-3"></div>
                    </div>
                </div>
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-text animate-slideUp">
                            <span className="hero-badge">
                                🎓 #1 Online Learning Platform
                            </span>
                            <h1 className="hero-title">
                                Master New Skills &
                                <span className="gradient-text"> Transform Your Career</span>
                            </h1>
                            <p className="hero-description">
                                Join thousands of students learning from expert instructors.
                                Unlock your potential with our comprehensive courses designed
                                for real-world success.
                            </p>
                            <div className="hero-actions">
                                <Link to="/courses" className="btn btn-primary btn-lg">
                                    Explore Courses <FiArrowRight />
                                </Link>
                                <button className="btn btn-secondary btn-lg">
                                    <FiPlay /> Watch Demo
                                </button>
                            </div>
                            <div className="hero-trust">
                                <div className="trust-avatars">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <img
                                            key={i}
                                            src={`https://i.pravatar.cc/48?img=${i + 10}`}
                                            alt="Student"
                                            className="trust-avatar"
                                        />
                                    ))}
                                </div>
                                <div className="trust-text">
                                    <strong>10,000+</strong> students already enrolled
                                </div>
                            </div>
                        </div>
                        <div className="hero-image animate-fadeIn">
                            <div className="hero-image-wrapper">
                                <img
                                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=700&fit=crop"
                                    alt="Students learning"
                                />
                                <div className="floating-card card-1">
                                    <div className="card-icon">📚</div>
                                    <div>
                                        <strong>150+</strong>
                                        <span>Courses</span>
                                    </div>
                                </div>
                                <div className="floating-card card-2">
                                    <div className="card-icon">⭐</div>
                                    <div>
                                        <strong>4.9</strong>
                                        <span>Rating</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-card">
                                <div className="stat-icon">{stat.icon}</div>
                                <div className="stat-value">{stat.value}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Courses */}
            <section className="section featured-courses">
                <div className="container">
                    <div className="section-header">
                        <span className="section-subtitle">Featured Courses</span>
                        <h2 className="section-title">Start Your Learning Journey</h2>
                        <p className="section-description">
                            Explore our most popular courses and kickstart your career today
                        </p>
                    </div>
                    <div className="courses-grid">
                        {courses.length > 0 ? (
                            courses.map(course => (
                                <CourseCard key={course._id} course={course} />
                            ))
                        ) : (
                            <p className="text-center text-muted">No courses available</p>
                        )}
                    </div>
                    <div className="section-cta">
                        <Link to="/courses" className="btn btn-primary btn-lg">
                            View All Courses <FiArrowRight />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section why-us">
                <div className="container">
                    <div className="why-us-grid">
                        <div className="why-us-content">
                            <span className="section-subtitle">Why Choose Us</span>
                            <h2 className="section-title">
                                Learn From The Best,
                                <br />Achieve Your Goals
                            </h2>
                            <p className="section-description">
                                We provide the best learning experience with expert instructors,
                                flexible schedules, and career support.
                            </p>
                            <ul className="why-us-list">
                                {[
                                    'Industry-recognized certifications',
                                    'Personalized learning paths',
                                    '24/7 support from mentors',
                                    'Real-world projects & assignments',
                                    'Job placement assistance'
                                ].map((item, index) => (
                                    <li key={index}>
                                        <FiCheck className="check-icon" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/about" className="btn btn-primary">
                                Learn More About Us <FiArrowRight />
                            </Link>
                        </div>
                        <div className="why-us-image">
                            <img
                                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=500&fit=crop"
                                alt="Learning experience"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="section features">
                <div className="container">
                    <div className="section-header">
                        <span className="section-subtitle">Our Features</span>
                        <h2 className="section-title">Everything You Need to Succeed</h2>
                    </div>
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card">
                                <div className="feature-icon">{feature.icon}</div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section testimonials">
                <div className="container">
                    <div className="section-header">
                        <span className="section-subtitle">Testimonials</span>
                        <h2 className="section-title">What Our Students Say</h2>
                        <p className="section-description">
                            Hear from thousands of satisfied learners who transformed their careers
                        </p>
                    </div>
                    <div className="testimonials-grid">
                        {testimonials.length > 0 ? (
                            testimonials.map(testimonial => (
                                <TestimonialCard key={testimonial._id} testimonial={testimonial} />
                            ))
                        ) : (
                            <p className="text-center text-muted">No testimonials available</p>
                        )}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Start Your Journey?</h2>
                        <p>Join thousands of students who have already transformed their careers with our courses.</p>
                        <div className="cta-buttons">
                            <Link to="/register" className="btn btn-primary btn-lg">
                                Get Started Free <FiArrowRight />
                            </Link>
                            <Link to="/contact" className="btn btn-secondary btn-lg">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

// Demo data for preview
const demoCoures = [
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
    }
];

const demoTestimonials = [
    {
        _id: '1',
        name: 'Priya Sharma',
        photo: 'https://i.pravatar.cc/100?img=20',
        role: 'Software Developer at Google',
        rating: 5,
        review: 'This platform completely transformed my career. The courses are well-structured, and the instructors are incredibly supportive. I went from zero coding knowledge to landing my dream job!'
    },
    {
        _id: '2',
        name: 'Rahul Patel',
        photo: 'https://i.pravatar.cc/100?img=21',
        role: 'UX Designer at Microsoft',
        rating: 5,
        review: 'The UI/UX course was exactly what I needed. The practical projects helped me build an impressive portfolio that got me interviews at top tech companies.'
    },
    {
        _id: '3',
        name: 'Anita Desai',
        photo: 'https://i.pravatar.cc/100?img=22',
        role: 'Marketing Manager',
        rating: 5,
        review: 'I learned more in this digital marketing course than in my entire college degree. The real-world strategies they teach are immediately applicable.'
    }
];

const demoCoaches = [];

export default Home;
