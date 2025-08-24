import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import './index.css';
import HomePage from './landing_page/home/HomePage';
import '@fortawesome/fontawesome-free/css/all.min.css';
import SignUp from './landing_page/signup/SignUp';

import About from "./landing_page/about/AboutPage";
import Product from "./landing_page/products/ProductsPage"

import PricingPage from './landing_page/pricing/PricingPage';
import Support from "./landing_page/support/SupportPage";
import Navbar from "./landing_page/Navbar";
import Footer from "./landing_page/Footer";
import NotFound from './landing_page/NotFound';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Navbar></Navbar>
    <Routes>
      <Route path="/" element={<HomePage></HomePage>}></Route>
      <Route path="/signup" element={<SignUp></SignUp>}></Route>
      <Route path="/about" element={<About></About>}></Route>
      <Route path="/product" element={<Product></Product>}></Route>
      <Route path="/pricing" element={<PricingPage></PricingPage>}></Route>
      <Route path="/support" element={<Support></Support>}></Route>
      <Route path="*" element={<NotFound></NotFound>}></Route>
    </Routes>
    <Footer></Footer>
  </BrowserRouter>
);


