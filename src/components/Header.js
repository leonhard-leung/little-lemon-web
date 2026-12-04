import Nav from "./Nav";
import Logo from "../assets/logo/Logo.svg"

const Header = () => {
    return (
        <header>
            <img src={Logo} alt="Logo"/>
            <Nav />
        </header>
    );
}

export default Header;