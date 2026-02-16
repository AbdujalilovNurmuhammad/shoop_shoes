import Header from './components/Header'
import PraductGrid from './components/PraductGrid'
import CardSeidbar from './components/CardSeidbar'
import React, { useState } from 'react'; // { useState } qo'shildi
import { Provider } from 'react-redux';
import { store } from './store/Store';
import Footer from './components/Footer';

const App = () => {
  const [isCardOpen, setCartItems] = useState(false);
  const toggleCard = () => {
    setCartItems(!isCardOpen);
  }
  return (
    <Provider store={store}>
     <Header ontoggleCart={toggleCard}/>
    <PraductGrid/>
    <CardSeidbar isCartOpen={isCardOpen} onclose={() => setCartItems(false) }  />
      <Footer/>
    </Provider>
  )
}

export default App
