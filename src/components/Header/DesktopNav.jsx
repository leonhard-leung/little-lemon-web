import navigationLinks from "../../data/navigationLinks";
import { Link } from "react-router-dom";

const DesktopNav = () => {
    return (
        <nav className="desktop-nav">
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

export default DesktopNav;