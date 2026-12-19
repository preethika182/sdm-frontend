import React from 'react'
import axios from 'axios'

export default function Card({image, name, price,pid}) {
    const stl={backgroundColor:'yellow',
        color:'black',
        height:'150px',
        width:'150px',
        margin: '50px',
        border:'3px solid black'}
       
        const handleDelete=async(idd)=>{
          try {
            const del=await axios.delete(`http://localhost:5000/api/delete/${idd}`)
            console.log(del)
          } catch (error) {
            console.log(error)
          }
        }
  return (
    
    <div style={stl}>
        <img src={image} alt="" style={{height:"100px",width:"100px"}} />
        <h2>{name}</h2>
        <h3>{price}</h3>
        <button onClick={()=>handleDelete(pid)}>delete</button>
      </div>
  )
}

