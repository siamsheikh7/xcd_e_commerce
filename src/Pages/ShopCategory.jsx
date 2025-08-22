import React, { useContext } from "react";
import './css/ShopCategory.css';
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from '../Components/Assets/list-2.png';
import Item from "../Components/Item/Item";

const ShopCategory = (props) =>{
    const {all_prodcuts} = useContext(ShopContext);
    return(
        <div className="shop-category">
            <img className="shopcategory-banner" src={props.banner} alt="" />
            <div className="shopcategory-indexSort">
                <p>
                    <span>Showing 1-12</span> Out of 36 products

                </p>
                <div className="shopcategory-sort">
                    Shot by <img src={dropdown_icon} alt="" />
                </div>
            </div>
            <div className="shopcategory-products">
                {all_prodcuts.map((item, i)=>{
                    if(props.category===item.category){
                     return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.now_price} old_price={item.old_price} />

                    }else{
                        return null;
                    }
                })}
            </div>
            <div className="shopcategory-loadmore">
                Explore More
            </div>
        </div>
    )
}

export default ShopCategory;