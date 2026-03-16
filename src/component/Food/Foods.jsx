import React, { useState } from 'react';
import './Foods.css';


const Foods = ({food,handleTotalCart,orderDone})=> {
const [bg,setBg]=useState(false);
const handleCartBtn=()=>{
     setBg(!bg);
     handleTotalCart(food);
     orderDone(food);
}
    return (
        <div>
           {
            <div >

            <div className={`food-cart ${bg&&'food-cart-selected'}`}>
                <img src={food.strMealThumb}></img>
                <p>Cafiteria name: {food.strMeal}</p>
                <p>Place: {food.strArea}</p>
                <p>Stall category: {food.strCategory}</p>
                <p><a href={food.strSource}>Visit to know</a></p>
                <button onClick={handleCartBtn} className='cart-btn'>{bg?"Add cart":"Not add cart"}</button>
            </div>
            </div>

            
           } 
        </div>
    );
};

export default Foods;