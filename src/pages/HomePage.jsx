import { useEffect, useState } from "react"
import Button from "../components/Button"
import Card from "../components/Card"
import Navbar from "../components/Navbar"
import axios from "axios"
function HomePage(){
    const [books, setBooks] = useState([])
   const fetchBooks = async()=>{
    const response = await axios.get("http://localhost:4000/books/")
    setBooks(response.data.datas)
   }
   useEffect(()=>{
    fetchBooks()
   },[])
    return(
   <>
   <Navbar/>
   <div className="flex flex-wrap ml-30">
    {
    //arrayToLoop.map(function(arrayKoEachItem){return( <Card/>)})
        books.map(function(book){ //books vanne state lai loop garyo using map higher order function //book ko nam j rakhda pani hunxa books array ko each item ho book jasle accept gareko xa 
            return (
                <Card book={book}/>
            )
        })
    }
   </div>
   </>
        
        
    )
}
export default HomePage