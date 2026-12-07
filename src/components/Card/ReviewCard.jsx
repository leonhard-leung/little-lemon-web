import "../../styles/ReviewCard.css"
import StarReview from "../StarReview";

const ReviewCard = ({rating, profile, name, review}) => {
    return (
        <article className="review-card">
            <StarReview rating={rating} />
            <div className="profile">
                <img src={profile} alt=""/>
                <h3>{name}</h3>
            </div>
            <p>"{review}"</p>
        </article>
    );
}

export default ReviewCard;