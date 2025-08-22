import React from "react";
import './css/LoginSignup.css';
const LoginSignup = () =>{
    return(
        <div className="loginsignup">
            <div className="loginsignupcontainer">
                <h1>Sign Up</h1>
                <div className="loginsignupfields">
                    <input type="text" name="" id="" placeholder="Your Name Here.." />
                    <input type="email" name="" id="" placeholder="Email Address Here.."/>
                    <input type="password" name="" id="" placeholder="Password" />
                </div>
                <button>Continue</button>
                <p className="loginsignuplogin">
                    Already have an account? <span>Login here</span>
                </p>
                <div className="loginsignupagree">
                    <input type="checkbox" name="" id="" />
                    <p>By Continue, I agree to the terms of use & privacy policy</p>
                </div>
            </div>


        </div>
    )
}

export default LoginSignup;