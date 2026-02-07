import { Link } from 'react-router-dom';
import {
    FiFacebook,
    FiTwitter,
    FiInstagram,
    FiLinkedin,
    FiYoutube,
    FiMail,
    FiPhone,
    FiMapPin,
    FiArrowRight
} from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { path: '/courses', label: 'All Courses' },
        { path: '/coaches', label: 'Our Coaches' },
        { path: '/about', label: 'About Us' },
        { path: '/testimonials', label: 'Success Stories' },
        { path: '/blog', label: 'Blog' },
        { path: '/contact', label: 'Contact' },
    ];

    const courses = [
        { path: '/courses?category=programming', label: 'Programming' },
        { path: '/courses?category=design', label: 'UI/UX Design' },
        { path: '/courses?category=business', label: 'Business' },
        { path: '/courses?category=marketing', label: 'Digital Marketing' },
        { path: '/courses?category=data', label: 'Data Science' },
    ];

    const socialLinks = [
        { icon: <FiFacebook />, url: '#', label: 'Facebook' },
        { icon: <FiTwitter />, url: '#', label: 'Twitter' },
        { icon: <FiInstagram />, url: '#', label: 'Instagram' },
        { icon: <FiLinkedin />, url: '#', label: 'LinkedIn' },
        { icon: <FiYoutube />, url: '#', label: 'YouTube' },
    ];

    return (
        <footer className="footer">
            {/* Newsletter Section */}
            <div className="footer-newsletter">
                <div className="container">
                    <div className="newsletter-content">
                        <div className="newsletter-text">
                            <h3>Subscribe to Our Newsletter</h3>
                            <p>Get the latest updates, courses, and exclusive offers directly in your inbox.</p>
                        </div>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="newsletter-input"
                            />
                            <button type="submit" className="btn btn-primary">
                                Subscribe <FiArrowRight />
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="footer-main">
                <div className="container">
                    <div className="footer-grid">
                        {/* Brand Column */}
                        <div className="footer-brand">
                            <Link to="/" className="footer-logo">
                                <div className="logo-icon">
                                    <span>E</span>
                                </div>
                                <span className="logo-text">EduCoach</span>
                            </Link>
                            <p className="footer-description">
                                Empowering learners worldwide with expert-led courses and personalized coaching
                                to achieve their career goals.
                            </p>
                            <div className="footer-social">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.url}
                                        className="social-link"
                                        aria-label={social.label}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="footer-links">
                            <h4>Quick Links</h4>
                            <ul>
                                {quickLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link to={link.path}>{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Popular Courses */}
                        <div className="footer-links">
                            <h4>Popular Courses</h4>
                            <ul>
                                {courses.map((course, index) => (
                                    <li key={index}>
                                        <Link to={course.path}>{course.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="footer-contact">
                            <h4>Contact Us</h4>
                            <ul>
                                <li>
                                    <FiMapPin />
                                    <span>123 Education Street, Learning City, 10001</span>
                                </li>
                                <li>
                                    <FiPhone />
                                    <a href="tel:+1234567890">+1 (234) 567-890</a>
                                </li>
                                <li>
                                    <FiMail />
                                    <a href="mailto:info@educoach.com">info@educoach.com</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <p>&copy; {currentYear} EduCoach. All rights reserved.</p>
                        <div className="footer-legal">
                            <Link to="/privacy">Privacy Policy</Link>
                            <Link to="/terms">Terms of Service</Link>
                            <Link to="/refund">Refund Policy</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
