import React from 'react'
import {useState, useEffect} from 'react'
import Product from '../components/Product'
import Spinner from '../components/Spinner'

const Home = () => {
 
  const API_URL = 'https://fakestoreapi.com/products';
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchStoreProduct () {
    setLoading(true);
   try{
    const res = await fetch (API_URL);
    const data = await res.json();
    setPosts(data);
   }
   catch(error){
     console.error("APKA KOI ERROR AAYA HAI!");
     setPosts([]);
   }
   setLoading(false);
  }
   

  useEffect(() => {
     fetchStoreProduct();
  },[])

  return (
    <div>
    
    {
      loading ?
       (<Spinner />)
        : 
       (posts.length > 0 ? 
        (<div className='grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-col-4  max-w-6xl p-2 mx-auto space-y-10 space-x-5 min-h-[80vh]'>{posts.map((post) => (<Product key={post.id} post={post} />))}</div>)
         : 
        (<div className='flex justify-center items-center'>No Post Found!</div>))
    }
    
    </div>
  )
}

export default Home