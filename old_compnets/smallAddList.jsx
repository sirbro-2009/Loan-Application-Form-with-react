import { use, useState } from "react"
export default function List(){
let [list,setList] = useState( ["samsung","iphon","infinix"])
let [div,setDiv] = useState(false)
let [newEdit,setEdit] = useState("")
let [newValue,setNewValue] = useState("")
let [valueIndex,setIndex] = useState("")
return(<div>
        {div === true?<div className="bg-zinc-300 w-auto  flex flex-col items-center z-[999] p-4 rounded-xl">
                        <label className="font-bold text-black">Edit</label>
                        <input 
                        type="text" 
                        className="bg-white text-black"
                        placeholder="enter"
                        value={newEdit}
                        onInput={(event)=>{
                            setEdit(event.target.value)
                        }}
                        onKeyDown={(event)=>{
                            if(event.key ==="Enter"){
                            let array = [...list]
                            array[valueIndex] = newEdit
                            setList(array)
                            }

                        }}
                        />
                        </div>:``
        
        }
        <ul className='list-disc'>
        {list.map((e,i)=>{
        return(<li key={i}>
            {e} - 
            <button onClick={
            ()=>{
                let array = [...list]
                array.splice(i,1)
                setList(array)
            }
        } className="bg-slate-50 m-2
            text-black rounded-xl">Delete
            </button>
            <button onClick={
            ()=>{
                setDiv(true)
                setIndex(i)
            }
        } className="bg-slate-50 m-2
            text-black rounded-xl p-1">
                edit
            </button>
            </li>)
        })}
        </ul>
        <input placeholder='add' className='border border-red-400'
        value={newValue} onInput={(event)=>{
        setNewValue(event.target.value)
        }}
        onKeyDown={(event)=>{
            if(event.key === "Enter"){
            setList([...list,newValue])
            setNewValue("")
            }
        }}
        />
        <button className='bg-white text-black mx-2 rounded-xl cursor-pointer'
        onClick={()=>{
        setList([...list,newValue])
        setNewValue("")
        }}
        >add</button>
</div>)
}