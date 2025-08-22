import React, { useContext } from "react";
import './ProductDisplay.css';
import star_icon from '../Assets/star-on.png';
import star_dull_icon from '../Assets/star-off.png';
import { ShopContext } from "../../Context/ShopContext";
const ProductDisplay =(props)=>{
    const {product} = props;
    const {addToCart} = useContext(ShopContext);
    return(
       <div className="ProductDisplay">
          <div className="productDisplay-left"> 
            <div className="productDisplay-img-list"><img src={product.image} alt="" /><img src={product.image} alt="" /><img src={product.image} alt="" /><img src={product.image} alt="" /></div>
            <div className="productDisplay-img"><img className="productDisplay-main-img" src={product.image} alt="" /></div>
          </div>
           <div className="productDisplay-right"> 
            <h1>{product.name}</h1>
            <div className="productDisplay-right-star">
                <img src={star_icon} alt="" /><img src={star_icon} alt="" /><img src={star_icon} alt="" /><img src={star_icon} alt="" /><img src={star_dull_icon} alt="" />
                <p>(122)</p>
            </div>
            <div className="productDisplay-right-prices">
                <div className="productDisplay-right-price-old">${product.old_price}</div>
                <div className="productDisplay-right-price-now">${product.now_price}</div>
            </div>
            <div className="productDisplay-right-des">
                dignissimos nulla beatae tenetur sed. Excepturi quidem dolorum aut quae cum perspiciatis quam voluptate odio nam ipsum, quasi tenetur fugiat ab.
                
            </div>
            <div className="productDisplay-right-size">
                <h1>Select Size</h1>
                <div className="productDisplay-right-sizes">
                    <div>S</div>
                    <div>M</div>
                    <div>L</div>
                    <div>XL</div>
                    <div>XXl</div>
                </div>
            </div>
            <button onClick={()=>{addToCart(product.id)}}>ADD TO CART</button>
            <p className="productDisplay-right-category"><span>Category :</span> Women, T-Shirt, Crop-top</p>
            <p className="productDisplay-right-category"><span>Tags :</span> Modern, Latest</p>
          </div>
       </div>
    )
}
export default ProductDisplay;