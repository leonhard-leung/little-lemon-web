import navigationLinks from "../../data/navigationLinks";

const DesktopNav = () => {
    return (
        <nav className="desktop-nav">
            <ul>
                {navigationLinks.map((link, i) => (
                    <li key={i}><a href={link.href}>{link.label.toUpperCase()}</a></li>
                ))}
            </ul>
        </nav>
    );
}

export default DesktopNav;