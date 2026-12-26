//we import constant links , we use links that dont get deleted or offline
import {logoURL} from "../assets/Utils/constants";

 const Header= () =>{
  return (
  <div className='header'>
    <div className='logo-container'>
      <img className='header-logo'
      //this is hardcoded lang. we dont use this code , we use dynamic code
      //   src="https://i.pinimg.com/1200x/da/03/8e/da038e2a64c889e524c44348acbc99f0.jpg" />
         src={logoURL}/>
      </div>
    <div className = "search-bar">
      <input type="text" placeholder='Search for restaurants,cuisines..'/>
    </div>
    <div className='nav-items'>
      <ul>
      <li>Home</li>
      <li>About Us</li>
      <li>Contact Us</li>
      <li>Cart</li>
      </ul>
    </div>
  </div>
  )
 };






export default Header