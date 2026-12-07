import "../../styles/ProductCard.css";
import DeliveryIcon from "../../assets/icons/delivery-icon.svg";

const ProductCard = ({ image, alt, name, price, desc }) => {
    return (
        <div className="product-card">
            <img src={image} alt={alt}/>
            <div className="product-content">
                <div>
                    <h3>{name}</h3>
                    <span>{price}</span>
                </div>
                <p>{desc}</p>
                <a href="#order">
                    Order a delivery <img src={DeliveryIcon} alt="Delivery Icon" />
                </a>
            </div>
        </div>
    );
}

export default ProductCard;