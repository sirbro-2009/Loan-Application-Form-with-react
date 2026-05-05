export default function PopUp({finallResolution,causeOfreject,theFunction,obg,phoneNumber}){
function clouseWindows(){
theFunction({...obg,showPopUp:false})
}
if((finallResolution === true || causeOfreject === "") && phoneNumber.length===10){
return (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
<div className="bg-white -z-0 text-green-500
text-center self-center w-auto p-5 font-bold
mb-4 
rounded-xl
">
<h1>تم قبول طلبكم بنجاح</h1>
<button className="bg-red-400

text-white p-2 rounded-xl mt-5
duration-1000 transition-all hover:bg-red-600" dir="rtl" onClick={clouseWindows}> اغلاق  ❌ </button>
</div>
</div>
)
}
else{
return (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

<div className="bg-white -z-0 text-red-500 
text-center self-center w-auto p-5 font-bold
mb-4 
rounded-xl
">
<h1>{causeOfreject || `تحقق من رقم الهاتف او العمر`}</h1>
<button className="bg-red-400

text-white p-2 rounded-xl mt-5
duration-1000 transition-all hover:bg-red-600" dir="rtl" onClick={clouseWindows}> اغلاق  ❌ </button>
</div>
</div>
)
}
}