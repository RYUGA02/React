import logo from "./logo.svg";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Support from "./components/Support";
import Labs from "./components/Labs";
import NotFound from "./components/NotFound";
import { Link, NavLink } from "react-router-dom";
import MainHeader from "./components/MainHeader";

function App() {
  return (
    <div className="App">
      {/* <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/labs">Labs</Link></li>
          <li><Link to="/support">Support</Link></li>
        </ul>
      </nav> */}
      <nav>
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/labs">Labs</NavLink>
          </li>
          <li>
            <NavLink to="/support">Support</NavLink>
          </li>
        </ul>
      </nav>
    

      {/* /* Case 1 - Explicitly Defining the Routes */ }
      {/* <Routes>
        <Route path='/' element={<div>This is a Home Page.</div>} />
        <Route path='/about' element={<div>This is a About Page.</div>} />
        <Route path='/support' element={<div>This is a support Page.</div>} />
        <Route path='/labs' element={<div>This is a labs Page.</div>} />
        <Route path='*' element={<div>This is a Not Found Page.</div>} />
     </Routes>   */}

      {/* // Case 2 - Using Components in react Routes. */}

      {/* <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/support" element={<Support />} />
        <Route path="/labs" element={<Labs />} />
        <Route path="*" element={<NotFound />} />
      </Routes> */}

      {/* Case 3 - Nested Routing */}

      <Routes>
        <Route path="/" element={<MainHeader />}>
          {/* Default route */}
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/support" element={<Support/>} />
          <Route path="/labs" element={<Labs/>} />
          <Route path="*" element={<NotFound/>} />
        </Route>
      </Routes>
    
    </div>
  );
}

export default App;
