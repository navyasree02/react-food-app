import Home from './Home';
import Veg from './Veg';
import NonVeg from './NonVeg';
import AboutUs from './AboutUs';
import { BrowserRouter, Route, Routes, Link} from 'react-router-dom';
import Cart from './Cart';
import { useSelector } from 'react-redux';


function App() {
  let cartItems = useSelector(globalState => globalState.cart);
  return (
    <>
     <BrowserRouter>
     <Link to='/home'> Home </Link>
     <Link to='/veg'> Veg </Link>
     <Link to='/nonveg'> NonVeg </Link>
     <Link to='/cart'> Cart {cartItems.length}</Link>
     <Link to='/aboutus'> AboutUs </Link>
     <Routes>
      <Route path="/home" element={<Home/>} />
      <Route path="/veg" element={<Veg/>} />
      <Route path="/nonveg" element={<NonVeg/>} />
      <Route path="/cart" element={<Cart/>} />
      <Route path="/aboutus" element={<AboutUs/>} />
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App;
