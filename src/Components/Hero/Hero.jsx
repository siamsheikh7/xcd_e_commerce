import react from "react";
import './Hero.css';
import Star_icon from '../Assets/star-on.png';
import arrow_icon from '../Assets/down.png';
import hero_img from '../Assets/offer-2.png';


const Hero = () =>{
    return(
        <div className="hero">
            <div className="hero-left">
                <h2>NEW ARRIVALS ONLY</h2>
                <div>
                    <div className="hand-hand-icon">
                        <p>new</p>
                        <img src={Star_icon} alt="" />
                    </div>
                    <p>collections</p>
                    <p>for everyone</p>
                </div>
                <div className="hero-letest-btn">
                    <div>Latest Collection</div>
                    <img src={arrow_icon} alt="" />
                </div>

            </div>
            <div className="hero-right">
                <img src={hero_img} alt="" />

            </div>

        </div>
    )

}
export default Hero;