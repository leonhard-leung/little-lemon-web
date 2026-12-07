import RestaurantFood from "../../assets/images/restaurant_food.jpg"

const Main = () => {
    return (
        <main>
            {/* Hero Section -> Specials Section -> Testimonials Section -> About Section */}
            <section id="hero">
                <div>
                    <h1>Little Lemon</h1>
                    <sub>Chicago</sub>
                    <p>
                        We are a family owned Mediterranean restaurant, focused on
                        traditional recipes served with a modern twist
                    </p>
                </div>
                <img src={RestaurantFood}/>
            </section>

            <section id="specials"></section>

            <section id="testimonials"></section>

            <section id="about"></section>
        </main>
    );
}

export default Main;