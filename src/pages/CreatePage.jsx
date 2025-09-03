import { useState } from "react"
import Button from "../components/Button"
import Navbar from "../components/Navbar"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function CreatePage(){
  const navigate = useNavigate()
  //first apporach
  // const [bookName, setBookName] = useState("")
  // const [bookGenre, setBookGenre] = useState("")
  // const [bookAuthor, setBookAuthor] = useState("")
  // const [bookPrice, setBookPrice] = useState("")
  const[bookData,setBookData]=useState({
    bookName : "",
    bookGenre : "",
    bookAuthor : "",
    bookPrice : ""
  })
  const handelChange =(event)=>{
    let {name,value}=event.target //k ma type hane ,k type hane
   //console.log(name,value) //k ma type hane ,k type hane
    setBookData({
      ...bookData, // agadi j xa jsto xa testai hoss
      [name] : value
      
    })  
  }
  const submitData= async(event)=>{
    event.preventDefault()//url bta call nahuna ko lagi
    console.log("call vayo")
    //mathi state ma vako data lai api lai dine   localhost:400/books -post method
    // post grda deuta pathaunai parxa, pathaune data ko format always object hunu parxxa, jun at the end axios le json ma convert garera pathaidinxa
    const response = await axios.post("http://localhost:4000/books",bookData)
    if(response.status===200){
      alert("Book added sucessfully")
      navigate("/")
    }
    else{
      alert("something went wrong")
    }
  }
  console.log(bookData)
    return(
        <>
   <Navbar/>
<section className="bg-white p-1 xs:p-8">
  <div className=" max-w-96 sm:max-w-4xl mx-auto border border-[#4D7C0F] rounded-lg p-8 ">
    <h2 className="sm:text-xl text-[12px] font-bold mb-6">Create Book</h2>
    <form onSubmit={submitData}>
      <div className="space-y-6">
        <div className="grid sm:grid-cols-2 grid-cols-1 gap-6">
          <div>
            <label className="text-xs xs:text-sm font-medium text-gray-700 mb-1">Book Name</label>
            <input onChange={handelChange} name="bookName" type="text" id="title" className="h-[50px] rounded-[5px] text-xs xs:text-sm border border-[#D1D5DB] w-full px-2" />
          </div>
          <div>
            <label className="text-xs xs:text-sm font-medium text-gray-700 mb-1">Book Genre</label>
            <input onChange={handelChange} name="bookGenre" type="text" id="title" className="h-[50px] rounded-[5px] text-xs xs:text-sm border border-[#D1D5DB] w-full px-2" />
          </div>
          <div>
            <label htmlFor="title" className="text-xs xs:text-sm font-medium text-gray-700 mb-1 ">Author Name{/* */} </label>
            <input onChange={handelChange} name="bookAuthor" type="text" id="title" className="h-[50px] rounded-[5px] text-xs xs:text-sm border border-[#D1D5DB] w-full px-2" />
          </div>
           <div>
            <label htmlFor="title" className="text-xs xs:text-sm font-medium text-gray-700 mb-1 ">Price{/* */} </label>
            <input onChange={handelChange} name="bookPrice" type="text" id="title" className="h-[50px] rounded-[5px] text-xs xs:text-sm border border-[#D1D5DB] w-full px-2" />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 grid-cols-1 gap-6">
          
        </div>
      </div>
      <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end">
        <button type="submit" className=" sm:w-[86px] w-full h-[50px] text-xs sm:text-base bg-[#4D7C0F] rounded-[5px] p-[13px_25px] text-white">Create</button>
      </div>
    </form>
  </div>
</section>

   
   </>
        
    )
}
export default CreatePage