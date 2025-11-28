import Button from './ui/Button';
import logoImg from '../assets/logo.jpg';
import { useContext } from 'react';
import CartContext from '../store/CartContext';
import UserProgressContext from '../store/userProgressContext';
const Header = () => {
  const cartCtx = useContext(CartContext);
  const userProgressCtx = useContext(UserProgressContext)
  const totalCartItems = cartCtx.items.reduce((totalNumberOfItem, item)=>{
    return totalNumberOfItem + item.quantity;
  },0)

  const handleShowCart = () => {
    userProgressCtx.showCart();
  }
  return (
    <header id="main-header">
        <div id="title">
            <img src={logoImg} alt="A Resturant" />
            <h1>React Food</h1>
        </div>
        <nav>
            <Button textOnly onClick={handleShowCart} >Cart({totalCartItems})</Button>
        </nav>
    </header>
  )
}

export default Header