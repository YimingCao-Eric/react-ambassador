import React from 'react';
import './App.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import ProductFrontend from "./pages/ProductFrontend";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Stats from "./pages/Stats";
import Rankings from "./pages/Rankings";
import ProductBackend from "./pages/ProductBackend";

function App() {
  return (
      <BrowserRouter>
        <Routes>
            <Route path={"/"} element={<ProductFrontend/>}/>
            <Route path={"/backend"} element={<ProductBackend/>}/>
            <Route path={"/login"} element={<Login/>} />
            <Route path={"/register"} element={<Register/>} />
            <Route path={"/profile"} element={<Profile/>} />
            <Route path={"/stats"} element={<Stats/>} />
            <Route path={"/rankings"} element={<Rankings/>} />

        </Routes>
      </BrowserRouter>
)
    ;
}

export default App;
