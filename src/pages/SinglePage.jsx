import { Link, useNavigate, useParams } from "react-router-dom"
import Button from "../components/Button"
import Navbar from "../components/Navbar"
import axios from "axios"
import { useEffect, useState } from "react"

function SinglePage(){
  const navigate =useNavigate() //used to navigate routes //works as link but link can be use only in jsx //can be use in both inside and outside jsx
  const {id}=useParams() //used to get the parameter of rout.. or used to get dynamic route id such as: "/single-page/:id"
  const [book,setBook]=useState({})
  const fetchBook = async ()=>{
    const response = await axios.get("http://localhost:4000/books/" + id)
    console.log(response)
    setBook(response.data.datas) // syntax: response.data.datas network ko response ma j key ko nam aako x tei lekhne jo backend bata aako 
  }
  useEffect(()=>{
    fetchBook()

  },[])

  const deleteBook=async()=>{
    const response = await axios.delete("http://localhost:4000/books/" + id)
    if(response.status==200){
      navigate("/") //mathi ko navigate

    }else{
      alert("Something went wrong")
    }

  }
    return(
         <>
   <Navbar/>
{/* Blog post with featured image */}
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="max-w-3xl mx-auto">
    {/* Blog post header */}
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-2">{book.bookName}</h1>
      <p className="text-gray-500 text-sm">Published on <time dateTime="2022-04-05">April 5, 2022</time></p>
    </div>
    {/* Featured image */}
    <img src="https://images.unsplash.com/photo-1493723843671-1d655e66ac1c" alt="Featured image" className="w-full h-auto mb-8" />
    {/* Blog post content */}
    <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-xl mx-auto">
      <p>{book.bookPrice}</p>
      <p>{book.bookAuthor}</p>
        <div className="mt-5 flex space-x-4 justify-end">
           <Link to={`/edit-page/${book.id}`}>
           <Button color="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-600" title="Edit"/>
           </Link> 
            {/* <Button title="Delete"/> */}
            {/* <button className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-500 " onClick={deleteBook}>Delete</button> */}
            <Button deleteFunctionHo={deleteBook} color="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-500" title="Delete"/>
        </div>
        
    </div>
  </div>
</div>

   </>
        
    )
}
export default SinglePage

