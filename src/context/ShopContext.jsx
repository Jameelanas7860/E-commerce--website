import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { products } from '../assets/assets';

export const ShopContext = createContext();

const ShopContextProvider = (props) => {

   const currency = '$'; 
   const deliveryFee = 10;  
   const [search , setSearch] = useState('');
   const [showsearch , setShowsearch] = useState(false);
   const [cartitems , setcartitems] = useState([]);
   const navigate = useNavigate();

   const addtocart = (itemid , size) =>{
    if(!size){
        toast.error('Please select a size');
        return;
    }
let cartdata =structuredClone(cartitems);
if(cartdata[itemid]){
    if(cartdata[itemid][size]){
        cartdata[itemid][size] += 1;
    }
    else{
        cartdata[itemid][size] = 1;
    }
}

else{
    cartdata[itemid] = {};
    cartdata[itemid][size] = 1;
}
setcartitems(cartdata);
   }

const getcartcount = () => {
    let totalcount = 0;

    for(const items in cartitems){

        for(const item in cartitems[items]){
           try {
            
            if(cartitems[items][item] > 0){
                totalcount += cartitems[items][item];
            }
           } 
           catch (error) {

            } 
    

        }
    }
    return totalcount;
}
   
 const updatequantity = (itemid , size , quantity) => {
    let cartdata = structuredClone(cartitems);
    cartdata[itemid][size] = quantity;
    setcartitems(cartdata);
 }

 const getcartamount =() => {
    let totatamount = 0;
    for(const items in cartitems){
        let iteminfo = products.find((item) => item._id === items);
        for(const item in cartitems[items]){
            try {
                if(cartitems[items][item] > 0){
                    totatamount += iteminfo.price * cartitems[items][item];

                }
            } catch (error) {
                
            }
        }
    }
    return totatamount;
 }
   

    const value ={
        products , currency , deliveryFee , search , setSearch , showsearch , setShowsearch
        , cartitems ,  addtocart , getcartcount , updatequantity , getcartamount , navigate
    }
    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;