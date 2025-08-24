import logo from './logo.svg';
import './App.css';
import Header from './components/header/Header';
import Products from './components/products/Products';
import Item from './components/item/Item';
import Services from './components/services/Services';
import Testimonials from './components/testimonials/Testimonials';


function App() {
  return (
    <>
    <Header/>
    <Products/>
    <Item/>
    <Services/>
    <Testimonials/>
    </>
  );
}

export default App;
