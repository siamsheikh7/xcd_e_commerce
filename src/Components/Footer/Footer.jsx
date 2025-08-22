import react from "react";
import './Footer.css';
import footer_logo from '../Assets/logo-gld.png';
import payment1_img from '../Assets/payment-1.png';
import payment2_img from '../Assets/payment-2.png';
import payment3_img from '../Assets/payment-3.png';
import payment4_img from '../Assets/payment-4.png';
import payment5_img from '../Assets/payment-5.png';



const Footer =()=>{
    return(
        <div className="footer">
            <div className="footer-logo">
                <img src={footer_logo} alt="" />
            </div>
            <ul className="footer-links">
                <li>Company</li>
                <li>Products</li>
                <li>Offices</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
            <div className="footer-social-icons">
                <div className="footer-icons-container"> <img src={payment1_img} alt="" /></div>
                <div className="footer-icons-container"> <img src={payment2_img} alt="" /></div>
                <div className="footer-icons-container"> <img src={payment3_img} alt="" /></div>
                <div className="footer-icons-container"> <img src={payment4_img} alt="" /></div>
                <div className="footer-icons-container"> <img src={payment5_img} alt="" /></div>
            </div>
            <div className="footer-copyright">
                <hr />
                <p>Copyright @ 2025 - All Right Reserved</p>
            </div>


        </div>
    )
}
export default Footer;