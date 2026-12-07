import "../../styles/About.css";
import ImageA from "../../assets/images/mario_and_adrian_A.jpg";
import ImageB from "../../assets/images/mario_and_adrian_B.jpg";

const About = () => {
    return (
        <section id="about" className="grid">
            <div className="about-heading">
                <h1>Little Lemon</h1>
                <h2>Chicago</h2>
            </div>
            <p>
                Little Lemon is a charming neighborhood bistro that serves simple
                food and classic cocktails in a lively but casual environment.
                The restaurant features a locally-sourced menu with daily specials.
            </p>
            <img src={ImageA} alt="Mario and Adrian at the restaurant" className="image-a"/>
            <img src={ImageB} alt="Mario and Adrian at the restaurant" className="image-b"/>
        </section>
    );
}

export default About;