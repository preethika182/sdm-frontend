import React from 'react'
import {useState,useEffect} from 'react'

export default function State() {
    // const [ state, setstate]=useState(Initialvalue)
    const [name,setname]=useState("mern")
    const [number,setnumber]=useState(0)
    const [dark,setdark]=useState(true)
   
    const addnumber= ()=>
        setnumber(number+1)

    const subnumber= ()=>
        setnumber(number-1)

    useEffect(()=>{
        console.log("Hi this is useEffect")
    },[number,dark])
    
    return (
    <div style={{backgroundColor: dark? "black":"white"}}>
    
        <p>{name}</p>
        <button onClick={()=>setname("mongodb express react")}>button</button>
        <br/>
        <button onClick={addnumber}>+</button>
        <p>{number}</p>
        <button onClick={subnumber}>-</button>
        
        <button onClick={()=>setdark(!dark)}>toggle</button>
     </div>
    )
}
