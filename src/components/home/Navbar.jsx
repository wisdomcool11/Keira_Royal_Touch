
import keiraLogo from "/images/keira_logo_transp.webp"

export default function Navbar (){
    return (
        <nav>
            <TopNav />
            <BottomNav />
        </nav>
    )
}


function TopNav (){
    return (
        <div className="topNav">
            <div className="left__topNav">
                <p><span>Free Call: </span>+234 906 526 7379</p>
                <p><span>Opening Hours:</span> Mn-Fr: 10am - 8am</p>
            </div>

            <div className="social__media-icons">
                <i className="fa-brands fa-facebook-f"></i>
                <i className="fa-brands fa-x-twitter"></i>
                <i className="fa-brands fa-instagram"></i>
            </div>
        </div>
    )
}

function BottomNav (){
    return (
        <div className="bottomNav">
            <ul className="nav__link">
                <li><a href="#">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Service</a></li>
            </ul>

            <div className="logo__img">
                <img src={keiraLogo} alt="keira logo image" />
            </div>

            <ul className="nav__link">
                <li><a href="#">Blog</a></li>
                <li><a href="#">Contacts</a></li>
            </ul>
        </div>
    )
}
