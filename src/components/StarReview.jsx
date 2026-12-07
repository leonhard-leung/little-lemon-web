import StarFill from "../assets/icons/star-fill-icon.svg";
import StarOutline from "../assets/icons/star-outline-icon.svg";

const StarReview = ({rating}) => {
    return (
        <div
            className="star-container"
            style={{
                display: "flex",
                flexDirection: "row",
                gap: "4px"
            }}>
            {Array.from({ length: 5 }, (_, index) => (
                <img
                    key={index}
                    src={index < rating ? StarFill : StarOutline}
                    alt=""
                />
            ))}
        </div>
    );
}

export default StarReview;