import React, { useContext, useRef, useState } from 'react';
import './Navbar.css';
import logo from '../Assets/logo.png';
import card from '../Assets/bag.png';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';
import down_icon from '../Assets/down-drk.png';

const Navbar = ()=>{
    const [menu, SetMenu] = useState("shop");
    const {getTotalCartitems} = useContext(ShopContext);
    const menuRef = useRef();
    const dropdown_toggle = (e)=>{
       menuRef.current.classList.toggle('nav-menu-visible');
       e.target.classList.toggle('open');
    }

    return(
        <div className='navbar'>
            <div className='nav-logo'>
                <img src={logo} alt="" />               
            </div>
            <img className='dropdown-menu' onClick={dropdown_toggle}  src={down_icon} alt="" />
            <ul ref={menuRef} className='nav-menu'>
                <li onClick={()=>{SetMenu("shop")}}><Link style={{textDecoration: 'none'}} to='/'>Shop</Link>{menu==="shop"?<hr/>:<></>}</li>
                <li onClick={()=>{SetMenu("mens")}}><Link style={{textDecoration: 'none'}} to='/mens'>Men</Link> {menu==="mens"?<hr/>:<></>}</li>
                <li onClick={()=>{SetMenu("womens")}}><Link style={{textDecoration: 'none'}} to='womens'>Women</Link> {menu==="womens"?<hr/>:<></>}</li>
                <li onClick={()=>{SetMenu("kids")}}><Link style={{textDecoration: 'none'}} to='kids'>Kids</Link>  {menu==="kids"?<hr/>:<></>}</li>
            </ul>
            <div className='nav-login-cart'>
             <Link to='/login'>  <button>Login</button> </Link>
             <Link to='/cart'>  <img src={card} alt="" /> </Link>
              <div className='nav-card-count'>{getTotalCartitems()}</div>
            </div>
        </div>
    )
}
export default Navbar;