import { Suspense } from 'react';
import './App.css'
import Food from './component/Food/Food'
import Navbar from './component/Navbar/Navbar'
const foodData=async()=>{
const res= await fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a');
return res.json();
}

function App() {
  const foodPromise=foodData();

  return (
    <>
     <Navbar></Navbar>
     <Suspense fallback={<p>Lo Lo loading</p>}>

     <Food foodPromise={foodPromise}></Food>
     </Suspense>
      
    </>
  )
}

export default App
