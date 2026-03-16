import React, { use, useState } from 'react';
import Foods from './Foods';
import './Foods.css'
  import { ToastContainer, toast } from 'react-toastify';

const Food = ({ foodPromise }) => {
    const mealsDB = use(foodPromise);
    const foodData = mealsDB.meals;
    const [totalCart, setTotalCart] = useState([]);
    

    const handleTotalCart = (food) => {
        const newTotalCart = [...totalCart, food];
        setTotalCart(newTotalCart);
        
    }
    const handleOrder=(index)=>{
        const newOrder=totalCart.filter((item,i)=>i!==index);
        setTotalCart(newOrder);
         toast.success("Success to conform order")

        
    }




    return (

        <div className='food-root'>
            <div className='food-child'>
                {
                    foodData.map(food => <Foods food={food} handleTotalCart={handleTotalCart}></Foods>)


                }


            </div>
            <div className='total-cart'>
                <p>Total add cart:{totalCart.length}</p>
                {
                    totalCart.map((foodSection,index) => (
                        <div key={index} style={{ textAlign: "center", margin: "10px", border: "1px solid salmon", padding: "10px", borderRadius: "10px" }}>

                            <img style={{ width: "40px", height: "30px" }} src={foodSection.strMealThumb} alt="" />
                            <p style={{ fontSize: "16px", color: "red", fontWeight: "bold" }}>Food Name:{foodSection.strMeal}</p>
                            <button onClick={()=>handleOrder(index)} style={{ backgroundColor: "green", color: "white", padding: "8px", border: "none", borderRadius: "8px", margin: "5px", cursor: "pointer" }}>order</button>
                        </div>
                    ))
                }
            </div>
            <ToastContainer />

        </div>

    );
};

export default Food;