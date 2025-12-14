import { useDispatch } from 'react-redux'
import './App.css'
import Header from "./components/Header"
import Product from './pages/Product'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Cart from './pages/Cart';

function App() {
  const dispatch = useDispatch();
  return (
    <>
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path='/' element={<Product/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
      </Routes>
    </BrowserRouter>
      
      
    </>
  )
}

export default App
