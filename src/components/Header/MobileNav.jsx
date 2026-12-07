import navigationLinks from "../../data/navigationLinks";

const MobileNav = ({ isOpen }) => {
    return (
        <nav className={`mobile-nav ${isOpen ? "mobile-nav--open" : ""}`} inert={true}>
            <ul>
                {navigationLinks.map((link, i) => (
                    <li key={i}><a href={link.href}>{link.label.toUpperCase()}</a></li>
                ))}
            </ul>
        </nav>
    );
}

export default MobileNav;