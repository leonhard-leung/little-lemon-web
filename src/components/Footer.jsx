import "../styles/Footer.css";
import Logo from "../assets/logo/logo-v2-mono.png"
import navigationLinks from "../data/navigationLinks";

const Footer = () => {
    return (
        <footer className="grid">
            <img src={Logo} alt=""/>

            <div className="footer-nav">
                <h3>Navigation</h3>
                <ul>
                    {navigationLinks.map((link, index) => (
                        <li key={index}>
                            <a href={link.href}>{link.label}</a>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="contact-container">
                <h3>Contact</h3>
                <p>
                    123 Mediterranean Avenue, Chicago, IL 70501<br/>
                    +1 (312) 555-0148<br/>
                    hello@littlelemon.example
                </p>
            </div>

            <div className="social-media-container">
                <h3>Social Media</h3>
                <ul>
                    <li><a>Facebook</a></li>
                    <li><a>Instagram</a></li>
                    <li><a>X</a></li>
                    <li><a>TikTok</a></li>
                </ul>
            </div>
        </footer>
    );
}

export default Footer;