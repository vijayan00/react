import react from "react";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import User from "./Components/User";
import Oldbooks from "./Components/Oldbooks";
import Newbooks from "./Components/Newbooks";


function App() {
  return (
    <>
      <BrowserRouter>

        <ul>
          <li><Link to='/'>H</Link> </li>
          <li><Link to='/About'>About</Link> </li>
          <li><Link to='/Contact'>Contact</Link> </li>
          {/*<li><Link to='/User'>User Page</Link></li>*/}
          <li><Link to='/User/1'>User1</Link></li>
          <li><Link to='/User/2'>User2</Link></li>
          <li><Link to='/books_types/Old_books'>Old Books</Link></li>
          <li><Link to='/books_types/New_books'>New Books</Link></li>

        </ul>

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/User/:id" element={<User />} />

          <Route path="/books_types">
            <Route path='Old_books' element={<Oldbooks />} />
            <Route path='New_books' element={<Newbooks />} />
          </Route>



        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;

