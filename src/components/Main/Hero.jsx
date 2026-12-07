import "../../styles/Hero.css";
import RestaurantFood from "../../assets/images/restaurant_food.jpg";
import Button from "../Button";

const Hero = () => {
    return (
        <section id="hero" className="grid">
            <div className="hero-heading">
                <h1>Little Lemon</h1>
                <h2>Chicago</h2>
            </div>
            <p>
                We are a family owned Mediterranean restaurant, focused on
                traditional recipes served with a modern twist
            </p>
            <Button>
                Reserve a Table
            </Button>
            <img src={RestaurantFood} alt="Restaurant Food" className="hero-image"/>
        </section>
    );
}

export default Hero;