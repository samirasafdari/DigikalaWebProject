import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import ProductList from "./components/ProductList/ProductList";
import ProductDetails from "./components/ProductList/ProductDetails";
import AppLayout from "./components/Layout/Layout";
import './App.css';

function App() {
  return (
        <BrowserRouter>
        <Routes>
           <Route element={<AppLayout />}>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          </Route>
        </Routes>
        </BrowserRouter>
  );
}

export default App;
