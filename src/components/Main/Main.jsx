import Hero from "./Hero";
import Specials from "./Specials";
import Testimonials from "./Testimonials";

const Main = () => {
    return (
        <main>
            <Hero />
            <Specials />
            <Testimonials />
            <section id="about"></section>
        </main>
    );
}

export default Main;