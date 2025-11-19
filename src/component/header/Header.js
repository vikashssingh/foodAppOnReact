import './Header.css'
import logo from '../../assets/logo.png'
const Header = () => {
    return (
        <div className="header">
            <div>
                <img src={logo} alt="logo" className="company-logo" />
            </div>
            <div className="nav-item">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>

    )
}
export default Header;