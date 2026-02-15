import Header from './components/Header'
import PraductGrid from './components/PraductGrid'
import CardSeidbar from './components/CardSeidbar'
import React, { useState } from 'react'; // { useState } qo'shildi

const App = () => {
  const [isCardOpen, setCartItems] = useState(false);
  const toggleCard = () => {
    setCartItems(!isCardOpen);
  }
  return (
    <div>
     <Header ontoggleCart={toggleCard}/>
    <PraductGrid/>
    <CardSeidbar isCartOpen={isCardOpen} onclose={() => setCartItems(false) }  />
    </div>
  )
}

export default App
