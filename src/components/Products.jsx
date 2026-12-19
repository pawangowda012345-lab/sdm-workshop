import React from 'react'
import Card from './Card'
import ScreenImg from '../assets/image.png'
import { useNavigate } from 'react-router-dom'
export default function Products() {
  const nav =useNavigate();
  return (
    <>
 <div style={{display:"flex",flexDirection:"row", gap:"10px",justifyContent:"center",alignItem:"center"}}>Products
    <Card image={ScreenImg} name={"Sdm"} price={"100"} />
    <Card image={ ScreenImg} name={"Sdm"} price={"100"}/>
    <Card image={ScreenImg} name={"Sdm"} price={"100"}/>
     <button onClick={()=>nav("/sdm")}>About</button>
      <button onClick={()=>nav("/")}>Home</button>
    </div>  
 </>
 
  )
}
