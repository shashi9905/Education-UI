import { Link } from 'react-router-dom';
import { FiStar } from 'react-icons/fi';
import './TestimonialCard.css';

const TestimonialCard = ({ testimonial }) => {
    const { name, photo, role, course, rating, review } = testimonial;

    const renderStars = (count) => {
        return [...Array(5)].map((_, i) => (
            <FiStar
                key={i}
                className={`star ${i < count ? 'active' : ''}`}
            />
        ));
    };

    return (
        <div className="testimonial-card">
            <div className="testimonial-rating">
                {renderStars(rating)}
            </div>

            <p className="testimonial-text">"{review}"</p>

            <div className="testimonial-author">
                <img
                    src={photo || `https://ui-avatars.com/api/?name=${name}&background=random`}
                    alt={name}
                    className="author-avatar"
                />
                <div className="author-info">
                    <h4 className="author-name">{name}</h4>
                    <p className="author-role">{role || 'Student'}</p>
                    {course && (
                        <Link to={`/courses/${course._id}`} className="author-course">
                            {course.title}
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TestimonialCard;
