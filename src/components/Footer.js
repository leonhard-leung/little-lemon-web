import Logo from "../assets/logo/Logo.svg"

const Footer = () => {
    return (
        <footer>
            <div>
                <img src={Logo} alt="Little Lemon Logo"/>
            </div>
            <div>
                <h3>Navigation</h3>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/about">About</a></li>
                    <li><a href="/menu">Menu</a></li>
                    <li><a href="/reservations">Reservations</a></li>
                    <li><a href="/order-online">Order Online</a></li>
                    <li><a href="/login">Login</a></li>
                </ul>
            </div>
            <div>
                <h3>Contact</h3>
                <ul>
                    <li>Address: Chicago, Illinois</li>
                    <li>Phone: (312) 555-0142</li>
                    <li>Email: info@littlelemon.com</li>
                </ul>
            </div>
            <div>
                <h3>Social Media</h3>
                <ul>
                    <li><a href="https://facebook.com">Facebook</a></li>
                    <li><a href="https://instagram.com">Instagram</a></li>
                    <li><a href="https://twitter.com">Twitter</a></li>
                </ul>
            </div>
        </footer>
    );
}

export default Footer;