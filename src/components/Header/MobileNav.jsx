import navigationLinks from "../../data/navigationLinks";
import {Link} from "react-router-dom";

const MobileNav = ({ isOpen }) => {
    return (
        <nav className={`mobile-nav ${isOpen ? "mobile-nav--open" : ""}`} inert={true}>
            <ul>
                {navigationLinks.map((link, i) => (
                    <li key={i}>
                        <Link to={link.href}>
                            {link.label.toUpperCase()}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default MobileNav;