import { useEffect, useState } from "react"

export default function MyHooks(){
const [state,setState]=useState('Hello')
const [change,setchage]=useState('Hello')
useEffect(()=>{
    alert(' you Entry Hooks ')
 return()=>{
        alert('Stop function')
    }
},[ ])
useEffect(()=>{

    alert('Change Name')
    
},[change])
const addfun=()=>{
    setchage('MAnoj')
   
}

return(
<>
<h1> My Name -{change}</h1>
<button className="btn btn-danger " onClick={()=>addfun()}>Change</button>
</>

    )}