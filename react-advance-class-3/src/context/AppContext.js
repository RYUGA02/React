import { useContext} from "react";
import { baseUrl } from "../baseUrl";
import { useState } from "react";
import { createContext } from "react";

// step-1 ==> Creation of UseContext Api
export const AppContext = createContext();

export default function AppContextProvider({children}){

  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(null);


  // data filling

   async function fetchBlogPosts(page = 1, tag=null , category){
    try{
      setLoading(true);
      let url = `${baseUrl}?page=${page}`;

      if(tag){
        url += `&tag=${tag}`
      }

      if(category){
        url += `&category=${category}`
      }

      const result = await fetch(url);
      const data = await result.json();
      console.log(data);
      setPage(data.page);
      setPosts(data.posts);
      setTotalPages(data.totalPages);
     
    }
    catch(error){
      console.log(error);
      setPage(1);
      setPosts([]);
      setTotalPages(null);

    }
    setLoading(false);
   }

 function handlePageChange (page) {
   setPage(page);
   fetchBlogPosts(page);
 }

 const value = {
  loading,
  setLoading,
  posts,
  setPosts,
  page,
  setPage,
  totalPages,
  setTotalPages, 
  fetchBlogPosts,
  handlePageChange
 }

 
// useEffect(()=>{
//  fetchBlogPosts();
// },[])

 // Step-2 ==> AppContext Providing 
 return <AppContext.Provider value={value} >
    {children}
 </AppContext.Provider>

 }