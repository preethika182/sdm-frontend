import React from 'react'
import Card from './Card'
import photo from '../assets/image.png'
import {useNavigate } from "react-router-dom"

export default function Product(image,name,price) {
  const nav=useNavigate();
  return (
    
    <div style={{display: "flex",gap:"10px"}}>
        <Card image={photo} name={"screenshot"} price={"100"}/>
        <Card image={photo} name={"screenshot"} price={"100"}/>
        <Card image={photo} name={"screenshot"} price={"100"}/>
        <button onClick={()=>nav("/About")}>About</button>
        <Card/>

    </div>
    
    
  )
}
