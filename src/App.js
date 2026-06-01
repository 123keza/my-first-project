import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ApplyForm from "./pages/ApplyForm";

import Home from "./pages/Home";
import About from "./pages/About";
import Student from "./pages/Student";
import Teacher from "./pages/Teacher";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/apply" element={<ApplyForm />} />
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/student" element={<Student />} />

        <Route path="/teacher" element={<Teacher />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;