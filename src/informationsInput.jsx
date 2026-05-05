import { useState } from "react";
import Button from './button'
import PopUp from './popUp'
function AllInfor(){
let [informObg,setInform] = useState({
    name:"",
    phoneNumber:"",
    Age:"",
    isEmployee:false,
    salary:"",
    finallResolution:false,
    causeOfreject:"تحقق من شيء اخر",
    showPopUp:false
})

return (

<div className="w-full">
{informObg.showPopUp === true?
<PopUp finallResolution={informObg.finallResolution}
causeOfreject = {informObg.causeOfreject} theFunction={setInform} obg={informObg} phoneNumber={informObg.phoneNumber}
></PopUp>:``}
<form  className="flex flex-col" onSubmit={(event)=>{
event.preventDefault(
setInform({...informObg,showPopUp:true})
)
    }}>
    <div dir="rtl" className="grid grid-cols-2  ">
            <div className="border-r-gray-600 p-2 rounded-xl">
                    <h3 className="font-semibold text-3xl my-2"> 
                        الاسم
                            </h3>
                                <input type="text" 
                                    className="bg-white text-black font-medium w-30 xl:w-auto p-2  rounded-xl text-center"
                                        placeholder="ادخل الاسم" 
                                        value={informObg.name}
                                    onInput={(event)=>{
                                
                                setInform({...informObg,
                                    name:event.target.value,
                                    causeOfreject:event.target.value.trim()?``:"تحقق من الاسم"})
                            }}
                        autoFocus
                    />
            
            </div>
            <div className="border-r-gray-600 p-2 rounded-xl">
                    <h3 className="font-semibold text-3xl my-2"> 
                        رقم الهاتف
                            </h3>
                                <input type="number" 
                                    className="bg-white text-black font-medium w-30 xl:w-auto p-2 rounded-xl text-center"
                                        placeholder="0660066066" 
                                        value={informObg.phoneNumber}
                                    onInput={(event)=>{
                                setInform({...informObg,
                                    phoneNumber:event.target.value,
                                    causeOfreject:event.target.value.length===10?``:"تحقق من رقم الهاتف"})
                            }}
                        autoFocus
                    />
                    
            </div>
            <div className="border-r-gray-600 p-2 rounded-xl">
                    <h3 className="font-semibold text-3xl my-2"> 
                        العمر
                            </h3>
                                <input type="number" 
                                    className="bg-white text-black font-medium w-30 xl:w-auto p-2 rounded-xl text-center"
                                        placeholder=" ادخل عمرك " 
                                        value={informObg.Age}
                                    onInput={(event)=>{
                                let age = parseInt(event.target.value)
                                setInform({...informObg,Age:event.target.value,
                                    causeOfreject:(age < 113 && age>14)?``:"تحقق من العمر"})
                            }}
                        autoFocus
                    />
            </div>
            <div className="border-r-gray-600 p-2 rounded-xl">
                    <h3 className="font-semibold text-3xl my-2"> 
                        هل انت موظف؟
                            </h3>
                                <input  type="checkbox"
                                    className="accent-green-500 w-10 h-10 m-2"
                                        
                                        
                                    onInput={(event)=>{
                                setInform({...informObg,isEmployee:event.target.checked})
                            }}
                        autoFocus
                    />
            </div>
    </div>
    <div>
                    <h3 className="font-semibold text-3xl my-2"> 
                        قيمة القرض
                    </h3>
                    <select value={informObg.salary}
                    className="bg-gray-400 text-gray-800
                    rounded-xl p-2 text-center m-2"
                    onChange={(event)=>{
                        setInform({...informObg,salary:event.target.value})}}>
                        <option value="" disabled >-- اختر قيمة القرض --</option>
                        <option value="500 $">500 $</option>
                        <option value="1000 $">1000 $</option>
                        <option value="2000 $">2000 $</option>
                    </select>

    </div>
    <Button accept={informObg}></Button>
    
</form>

</div>

)
}

export default AllInfor