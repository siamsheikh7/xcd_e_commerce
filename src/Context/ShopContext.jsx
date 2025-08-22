import React,{createContext, useState} from "react";
import all_prodcuts from "../Components/Assets/all_products";
export const ShopContext = createContext(null);
  const getDefaultCart =()=>{
        let cart ={};
        for(let index= 0; index<all_prodcuts.length+1; index++){
            cart[index]=0;
        }
        return cart;
    }
const ShopContextprovider = (props)=>{
    const [cartItems, setCartItems] = useState(getDefaultCart());
    const addToCart =(itemId)=>{setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))}
    const removeFromCart =(itemId)=>{setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1})); }
    const getTotalCartAmount =()=>{
        let totalAmount = 0;
        for(const item in cartItems){if(cartItems[item]>0){let itemInfo = all_prodcuts.find((product)=>product.id===Number(item)) 
            totalAmount += itemInfo.now_price * cartItems[item];}}return totalAmount;}    
    const getTotalCartitems = ()=>{
        let totalItems = 0;
        for(const item in cartItems){
            if(cartItems[item]>0){
                totalItems += cartItems[item];
            }
        }
        return totalItems;
    }
            const contextValue ={ getTotalCartitems ,getTotalCartAmount, all_prodcuts, cartItems, addToCart, removeFromCart};
    return(
        <ShopContext.Provider value={contextValue}>{props.children}</ShopContext.Provider>
    )
}
export default ShopContextprovider;
