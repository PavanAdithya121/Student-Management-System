import { Component } from "react";
import "./App.css";
import "./index.css"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import StudentForm from "./components/StudentForm";
function App() {
   return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/student/:id"
          element={<StudentDetails />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
