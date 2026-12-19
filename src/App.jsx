import React from "react";
import Card from "./components/Card"
import {BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./components/Home";
import About from "./components/About";
import Product from "./components/Product";
import State from "./components/State";
import Form from "./components/Form";


export default function App(){
  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/"  element={<Home/>}/>
      <Route path="/preethi"   element={<About/>}/>
      <Route path="/Product"   element={<Product/>}/>
      <Route path="/About"   element={<About/>}/>
      <Route path="/State"     element={<State/>}/>
      <Route path="/Form"      element={<Form/>}/>

    </Routes>
    </BrowserRouter>
    </>
   )
  }
