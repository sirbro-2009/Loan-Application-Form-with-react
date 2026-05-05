import { useState } from "react"
 let name = "mouhamed"
 let count = 0
function MyButton(){
console.log("render")
let state = useState(name)
let [value,setValue] = state
let [number,setNumber] = useState(count)
function click(){
setNumber(++number)
if(number%2 === 0){
setValue("Mouhamed")
}
else {
setValue("ayoub")
}
}
return (
<div>
    <button className="bg-gradient-to-br from-slate-600 
    to-zinc-900 p-2 cursor-pointer
    text-white rounded-xl transition-all duration-1000 hover:scale-105"
    onClick={click}
    >Click me </button>
    <h1 className="text-3xl font-bold">{value}</h1>
</div>
)
}

export default MyButton