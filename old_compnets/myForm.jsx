import { useState } from "react"
function MyForm(){
let [allInformations,setAllinform] = useState({
    email:'',
    password:'',
    gender:'male',
    article:``,
})
return(
<div className="bg-gradient-to-br from-slate-700 via-stone-600 to-gray-700 w-auto p-2 rounded-lg">
<h1 className="text-4xl font-bold mb-5">Salam Alikoum</h1>
<form  className="flex flex-col" action="" onSubmit={(event)=>{
event.preventDefault()
console.log(allInformations)
    }}>
<label className="text-left mb-0 ml-2 animate-pulse">Email</label>
<input autoFocus type="email" 
value={allInformations.email}
onInput={(event)=>{

setAllinform({...allInformations,email:event.target.value})

//event.target.value
}}
className="bg-white mx-2 rounded-xl text-black p-2 text-lg h-13" placeholder="name@email.xyz"/>
<label  className="text-left mb-0 ml-2  animate-pulse">Password</label>
<input type="password"
value={allInformations.password}
onInput={(event)=>{
setAllinform({...allInformations,password:event.target.value})

}}
className="bg-white mx-2 rounded-xl text-black p-2 h-13 text-2xl" placeholder="passowrd"/>
<label  className="text-left mb-0 ml-2  animate-pulse">Gender</label>
<select  value={allInformations.gender}  className="border-zinc-500 border rounded-xl mx-2 p-2"
onChange={(event)=>{
setAllinform({...allInformations,gender:event.target.value})
}}
>
<option value="male" className="bg-white text-black ">male ♂️</option>
<option value="fammel" className="bg-white text-black ">fammel 🚺</option>
</select>
<label  className="text-left mb-0 ml-2  animate-pulse">General info</label>
<textarea value={allInformations.article}
onChange={(event)=>{
setAllinform({...allInformations,article:event.target.value})
}}
 className="border-zinc-500 border rounded-xl mx-2 p-2"
 placeholder="Wright any think"
></textarea>

<button type="submit" className="bg-white mt-10  rounded-xl cursor-pointer  text-slate-800 transition-all
duration-1000 hover:bg-slate-400 w-1/2  self-center
">SUBMIT</button>
</form>
</div>
)
}
export default MyForm