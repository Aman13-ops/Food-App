import Header from "./component/Header"
import { CartContextProvider } from "./store/CartContext"
import Meals from "./component/Meals"
import { UserProgressContextProvider } from "./store/userProgressContext"
import Cart from "./component/ui/Cart"
import Checkout from "./component/ui/Checkout";



function App() {

  return (
    <UserProgressContextProvider>

      <CartContextProvider>
        <Header />
        <Meals />
        <Cart/>
        <Checkout/>
      </CartContextProvider>

    </UserProgressContextProvider>
    
  )
}

export default App
