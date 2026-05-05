import { useState } from "react"

function MyInput(){
let [inputValue,setInputvalue] = useState("")
return (
    <div>
    <input type="text"
    dir="rtl"
    className="animate-pulse rounded-xl font-bold
    focus:border-inherit"
    placeholder="اكتب اي شيء"
    value={inputValue}
    onInput={(event)=>{
    setInputvalue(event.target.value)
    }}
    />
    <h1>Your Name :{inputValue}</h1>
    </div>
)
}
export default MyInput