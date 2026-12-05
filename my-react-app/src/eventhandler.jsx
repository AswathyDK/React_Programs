import { useState } from "react";

function Event(){
    const [password,setpasw]=useState(false);
    return(
        <div>
            <input 
            type={password ? "text":"password"} 
            placeholder="Enter Your Password" />

            <button onClick={()=>setpasw(!password)}>Hide</button>
        </div>
    )

}
export default Event;