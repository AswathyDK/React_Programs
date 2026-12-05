import { useState } from "react";

function Count(){
    const [count,setCount]=useState(0);

    return(

        <div>
            <h4>count:{count}</h4>
            <button onClick={()=>setCount(count+1)}>Increse</button>

            <button onClick={()=>setCount(count-1)}>Decrese</button>

            <button onClick={()=>setCount(0)}>Reset</button>
        </div>
    )
}
export default Count;