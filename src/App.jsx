import { HashRouter, Routes, Route } from "react-router"
import HomePage from './pages/home-page.jsx';
import ProductListPage from './pages/product-list-page.jsx';
import LoginPage from './pages/login-page.jsx';
import VerifyLoginPage from './pages/verify-page.jsx';
import CartListPage from './pages/cart-list-page.jsx';



const App = ()=>{

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/product-list" element={<ProductListPage/>}/>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/verify-login' element={<VerifyLoginPage/>}/>
        <Route path='/cart-list' element={<CartListPage/>}/>
      </Routes>
    </HashRouter>
  )
}

export default App
