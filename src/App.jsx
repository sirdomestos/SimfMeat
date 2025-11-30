import "./App.css";
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css'
import MainPage from './MainPage.jsx'
import ProductsPage from './ProductsPage.jsx'
import BusinessPage from './BusinessPage.jsx'
import ContactsPage from './ContactsPage.jsx'


export default function App() {
  return (
    <div>
      <Routes>
        
        <Route path="*" element={<h2>404: Страница не найдена</h2>} />
        
        <Route path="/" element={<MainPage/>}/>

        <Route path="/products" element={<ProductsPage/>}/>

        <Route path="/business" element={<BusinessPage/>}/>

        <Route path="/contacts" element={<ContactsPage/>}/>       

      </Routes>
    </div>
  )
}


