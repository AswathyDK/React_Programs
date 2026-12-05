import { useState } from "react";

function Nmaechange(){

    const[name,setName]=useState("")

    return(
        <div>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)}></input>
            <h2>Welcome Back {name}</h2>
        </div>
    )
}
export default Nmaechange;