import "../../styles/Header.css"
import DesktopNav from "./DesktopNav";
import Logo from "../../assets/logo/logo-v1.png";
import HamburgerMenu from "../../assets/icons/hamburger-menu.svg";
import CloseIcon from "../../assets/icons/close-icon.png";
import MobileNav from "./MobileNav";
import React from "react";
import Button from "../Button";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="grid">
            <img src={Logo} alt="Little Lemon Logo"/>
            <DesktopNav />
            <Button
                onClick={toggleMenu}
                className="hamburger-menu"
            >
                <img src={isMenuOpen ? CloseIcon : HamburgerMenu} alt="hamburger-menu"/>
            </Button>
            <MobileNav isOpen={isMenuOpen} />
        </header>
    );
}

export default Header;