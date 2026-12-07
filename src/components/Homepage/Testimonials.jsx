import "../../styles/Testimonials.css";
import reviewList from "../../data/reviewList";
import ReviewCard from "../Card/ReviewCard";

const Testimonials = () => {
    return (
        <section id="testimonials" className="grid">
            <h2>TESTIMONIALS</h2>
            <div className="review-container">
                {reviewList.map((item) => (
                    <ReviewCard
                        rating={item.rating}
                        profile={item.profile}
                        name={item.name}
                        review={item.review}
                    />
                ))}
            </div>
        </section>
    );
}

export default Testimonials;