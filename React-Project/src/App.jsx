// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import React from 'react'
import ReactDOM from 'react-dom/client'
import './App.css'
//we import applayout
import Applayout from './AppLayout.jsx'
// // props is simply an object {}. { key: true }
// props {} => {resName: "Shah Ghouse", resLocation: "ShahAliBanda", resRating: 4}
//  props = {
//             resDetails: {
//                         resName: "Paradise",
//                         cuisine: ["Biryani", "Chinese", "Mughlai", "Tandoor"],
//                         avgRating: 4.2,
//                         delieveryTime: 38,
//                         costForTwo: 300,
//                         imgId: "ggbuknqzqc4qoqfnl2cr"
//                       },
//             key: "1"
//           }


//Shifted to Header folder


//  const Header= () =>{
//   return (
//   <div className='header'>
//     <div className='logo-container'>
//       <img className='header-logo'
//       src="https://i.pinimg.com/1200x/da/03/8e/da038e2a64c889e524c44348acbc99f0.jpg" />
//     </div>
//     <div className = "search-bar">
//       <input type="text" placeholder='Search for restaurants,cuisines..'/>
//     </div>
//     <div className='nav-items'>
//       <ul>
//       <li>Home</li>
//       <li>About Us</li>
//       <li>Contact Us</li>
//       <li>Cart</li>
//       </ul>
//     </div>
//   </div>
//   )
//  };



 // props is simply an object {}. { key: true }
// props {} => {resName: "Shah Ghouse", resLocation: "ShahAliBanda",resRating: 4}

// const RestaurantCard = ()=>{

  // const RestaurantCard = (props) =>{

    // const RestaurantCard = ({resName, resLocation , resRating})=>{

//shifted to restaurant card folder

//       const RestaurantCard = ({resDetails})=>{
//     // console.log(props.resName);//o/p : Fish Salmon, App.jsx:47 : Fish Shop
//      const { resName , cuisine , avgRating, delieveryTime, costForTwo, imgId }= resDetails;
//     return (
//     <div className='res-card'>
//       <img className='res-logo'
//       src = {"https://i.pinimg.com/736x/" + imgId}/>
//       <h3 className='res-title'>{resName}</h3>
//       <h4 className='res-cuisines'>{cuisine}</h4>

//       {/* <h4 className='res-cuisines'>roast fish, boneless fish , fish wrap</h4> */}
     
//       <h4 className='res-rating'>{avgRating}</h4>
//       <h4 className='res-delivery'>{delieveryTime } {costForTwo}</h4>
      
//       {/* <h4 className='res-location'>{resLocation}</h4> */}
//       {/* <h4 className='res-location'>{props.resLocation}</h4> */}
//       {/* <h4 className='res-location'>mandi</h4> */}
    
//     </div>
//   )
// }
// let resObj1 = {
//   resName : "Paradise",
//   cuisine : ["biryani","chinese","mughals","tandoor"],
//   avgRating: 4.2,
//   delieveryTime: 38,
//   costForTwo:300,
//   imgId:"89/bd/de/89bdde488ceddff66b01376dd296ba0e.jpg"
// }
// const resObj2={
//   resName : "FISH SALMON",
//   cuisine : ["North Indian", "Chinese", "Continental"],
//   avgRating : 4.1,
//   delieveryTime : 38,
//   costForTwo: 300,
//   imgId :"5b/f1/e4/5bf1e4b50241c8fc03b262a96b2e3146.jpg"
// }
// const resObj3 = {
//   resName: "Hotel Shadab",
//   cuisine: ["Biryani", "Chinese"],
//   avgRating: 4.2,
//   delieveryTime: 40,
//   costForTwo: 350,
//   imgId:
//     "4c/04/47/4c04474fa6b14368960ac48eb13141ea.jpg",
// };

// const resObj4 = {
//   id: "40377",
//   resName: "Lucky Restaurant",
//   cuisine: ["Biryani", "Tandoor"],
//   avgRating: 4.3,
//   delieveryTime: 36,
//   costForTwo: "₹300",
//   imgId: "35/f4/52/35f452b6ea030766d1ab114cc0b12a27.jpg",
  // location: "Santosh Nagar",
// };

//we can also use map function to render the restaurant cards dynamically
//we can create an array of restaurant objects and then use map to render the RestaurantCard component for each object in the array.

//shifted to mockdata folder

// const restaurantArr = [
// { //we are giving ID/ key because , when react want to chnage he can find it immediately and also to destinguse between same name retaurants
//   id:"40377",
//   resName : "Paradise",
//   cuisine : ["biryani","chinese","mughals","tandoor"],
//   avgRating: 4.2,
//   delieveryTime: 38,
//   costForTwo:300,
//   imgId:"89/bd/de/89bdde488ceddff66b01376dd296ba0e.jpg"
// },
// {
//     id: "797153",
//     resName: "Domino's Pizza",
//     cuisine: ["Pizzas", "Italian", "Pastas", "Desserts"],
//     avgRating: 4.5,
//     delieveryTime: 30,
//     costForTwo: "₹400 for two",
//     imgId:
//       "6f/48/52/6f48521251136531eed37fa42bcebdc8.jpg",
//     location: "Charminar",
//   },
// {
//   id: "79706",
//   resName : "FISH SALMON",
//   cuisine : ["North Indian", "Chinese", "Continental"],
//   avgRating : 4.1,
//   delieveryTime : 38,
//   costForTwo: 300,
//   imgId :"5b/f1/e4/5bf1e4b50241c8fc03b262a96b2e3146.jpg"
// },
// {
//   id:"150646",
//   resName: "Hotel Shadab",
//   cuisine: ["Biryani", "Chinese"],
//   avgRating: 4.2,
//   delieveryTime: 40,
//   costForTwo: 350,
//   imgId:"4c/04/47/4c04474fa6b14368960ac48eb13141ea.jpg",

// },
// {
//   id:"481967",
//   resName: "Lucky Restaurant",
//   cuisine: ["Biryani", "Tandoor"],
//   avgRating: 4.3,
//   delieveryTime: 36,
//   costForTwo: "₹300",
//   imgId: "35/f4/52/35f452b6ea030766d1ab114cc0b12a27.jpg",
//   location: "Santosh Nagar",
// },
//  {
//     id: "341437",
//     resName: "Onesta",
//     cuisine: ["Italian", "Desserts", "Pizzas", "American", "Snacks"],
//     avgRating: 3.6,
//     delieveryTime: 49,
//     costForTwo: "₹200 for two",
//     imgId:
//       "https://i.pinimg.com/1200x/4f/6e/9f/4f6e9f985bb14d4ebfec5721d47c8f7a.jpg",
//     location: "Banjara Hills",
//   },
// ];

//shifted body to body folder

//  const Body = () =>{
//   return (
//     <div>
//         <div className='res-container'>
          
          {/* <RestaurantCard resName = "Fish Salmon" resLocation ="mandi" resRating={2 + 2}/>
          <RestaurantCard resName= "Fish Shop" resLocation = "katta"/> */}
          {/* <RestaurantCard resDetails={resObj1}/>
          <RestaurantCard resDetails={resObj2}/>
          <RestaurantCard resDetails={resObj3}/>
          <RestaurantCard resDetails={resObj4}/> */}

{/* we create a machine for the machine to work for us and we give the machine the array of restaurant objects and it will give us the restaurant cards for each object in the array. */}
//           {
//             restaurantArr.map((resObj) => {
//               return <RestaurantCard key={resObj.id} resDetails={resObj} />
//             })
//           }

//           </div>   
//     </div>
//   )
//  }
//  const Footer = ()=>{
//   return (
//     <div className='footer'>
//       <h4>2026 Restaurant app. All rights reserved</h4>
//     </div>
//   )
//  }

//shifted to AppLayout.jsx

//  const Applayout = () =>{
//   return <div>
//     <Header />
//     <Body />
//     <Footer />
//   </div>
//  }


//  const web = ReactDOM.createRoot(document.querySelector("#app"))
//  web.render(<Applayout/>)
ReactDOM.createRoot(document.querySelector("#web")).render(<Applayout/>)
//shorthand