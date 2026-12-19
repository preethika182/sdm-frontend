import React from 'react'
import {useNavigate } from "react-router-dom"


export default function Home() {
  const nav=useNavigate();
  return (
    <div>Home
     <button onClick={()=>nav("/About")}>About</button>
     <button onClick={()=>nav("/Product")}>Product</button>
     <button onClick={()=>nav("/State")}>state</button>
     <button onClick={()=>nav("/Form")}>Form</button>
    </div>
  )
}
