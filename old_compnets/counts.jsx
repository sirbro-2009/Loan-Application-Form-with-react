import { useState } from "react";
export default function Count(){
    let [count,setCount] = useState(0)
    return (
        <div>
            <h1 className="animate-bounce">this is the count : {count}</h1>
            <button 
            className="bg-white rounded-xl text-black p-2"
            onClick={()=>{
                setCount(count = count + 3)
                //setCount(++count)
            }}>Click + </button>
        </div>
    )
}