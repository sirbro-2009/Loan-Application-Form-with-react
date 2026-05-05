export default function Button({accept}){
if(accept.name.trim() && accept.phoneNumber.trim() && accept.Age.trim() && accept.salary.trim()){
return(
    <button type="submit" 
    className="bg-slate-600
    font-semibold  w-1/2 scale-110 self-center m-2 rounded-xl
    duration-1000
    transition-all
    cursor-pointer hover:bg-slate-700"
    >
    ارسال البيانات
    </button>
)
}
else{
return(    <button type="submit" 
    disabled
    className="bg-gray-400
    font-semibold  w-1/2 self-center m-2 rounded-xl
    duration-1000
    transition-all
    cursor-pointer hover:bg-gray-500"
    >
    ارسال البيانات
    </button>)
}
}