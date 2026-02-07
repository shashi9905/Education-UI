import { Link } from 'react-router-dom';
import { FiClock, FiUsers, FiStar, FiArrowRight } from 'react-icons/fi';
import './CourseCard.css';

const CourseCard = ({ course }) => {
    const {
        _id,
        title,
        thumbnail,
        description,
        price,
        discountPrice,
        duration,
        level,
        enrolledCount,
        rating,
        category,
        coach
    } = course;

    const displayPrice = discountPrice || price;
    const hasDiscount = discountPrice && discountPrice < price;

    return (
        <div className="course-card">
            <div className="course-card-image">
                <img
                    src={thumbnail || 'https://via.placeholder.com/400x250?text=Course'}
                    alt={title}
                />
                {hasDiscount && (
                    <span className="course-discount-badge">
                        {Math.round((1 - discountPrice / price) * 100)}% OFF
                    </span>
                )}
                <span className="course-category-badge">{category}</span>
            </div>

            <div className="course-card-body">
                <div className="course-meta">
                    <span className="course-level">{level || 'Beginner'}</span>
                    <div className="course-rating">
                        <FiStar className="star-icon" />
                        <span>{rating?.toFixed(1) || '4.5'}</span>
                    </div>
                </div>

                <h3 className="course-title">
                    <Link to={`/courses/${_id}`}>{title}</Link>
                </h3>

                <p className="course-description">
                    {description?.length > 100
                        ? `${description.substring(0, 100)}...`
                        : description
                    }
                </p>

                <div className="course-stats">
                    <span className="stat">
                        <FiClock />
                        {duration || '10'} hours
                    </span>
                    <span className="stat">
                        <FiUsers />
                        {enrolledCount || 0} students
                    </span>
                </div>

                {coach && (
                    <div className="course-coach">
                        <img
                            src={coach.photo || `https://ui-avatars.com/api/?name=${coach.name}&background=random`}
                            alt={coach.name}
                            className="coach-avatar"
                        />
                        <span className="coach-name">{coach.name}</span>
                    </div>
                )}

                <div className="course-footer">
                    <div className="course-price">
                        <span className="current-price">₹{displayPrice}</span>
                        {hasDiscount && (
                            <span className="original-price">₹{price}</span>
                        )}
                    </div>
                    <Link to={`/courses/${_id}`} className="btn btn-primary btn-sm">
                        View Course <FiArrowRight />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;
