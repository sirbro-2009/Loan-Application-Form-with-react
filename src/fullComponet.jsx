import AllInfor from './informationsInput'

export default function FullComponet(){
return (<div className="bg-gray-700 w-full lg:w-1/2 p-2  rounded-xl">
<h1 className="font-bold text-4xl m-2 text-green-400 animate-bounce">طلب قرض شرعي</h1>
<h2 className="font-bold text-3xl my-2">املء البيانات التالية</h2>
<AllInfor></AllInfor>
</div>)
}