import "../../styles/header.css"
import DesktopNav from "./DesktopNav";
import Logo from "../../assets/logo/logo-v1.png";
import HamburgerMenu from "../../assets/icons/hamburger-menu.svg";
import CloseIcon from "../../assets/icons/close-icon.png";
import MobileNav from "./MobileNav";
import React from "react";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="grid">
            <img src={Logo} alt="Little Lemon Logo"/>
            <DesktopNav />
            <button className="hamburger-menu" type="button" onClick={toggleMenu}>
                <img src={isMenuOpen ? CloseIcon : HamburgerMenu}/>
            </button>
            <MobileNav isOpen={isMenuOpen} />
        </header>
    );
}

export default Header;