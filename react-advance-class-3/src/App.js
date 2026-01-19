import "./App.css";
import { useContext, useEffect } from "react";
import { AppContext } from "./context/AppContext";
import Header from "./components/Header";
import Blogs from "./components/Blogs";
import Pagination from "./components/Pagination";
import { Routes,Route } from "react-router-dom";
import Home from './components/Home'
import BlogPage from './components/BlogPage'
import TagPage from './components/TagPage'
import CategoryPage from "./components/CategoryPage";



export default function App() {
  const { fetchBlogPosts } = useContext(AppContext);

  useEffect(() => {
    // Fetch the inital Blogposts data
    fetchBlogPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
   <Routes>
    
    <Route path='/' element={<Home />} />
    <Route path='/blog/:blogId' element={<BlogPage />} />
    <Route path='/tags/:tag' element={<TagPage />} />
    <Route path='/categories/:category' element={<CategoryPage />} />

   </Routes>
  );
}
