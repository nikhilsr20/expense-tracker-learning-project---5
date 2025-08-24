import React from "react";
import ReactDOM from 'react-dom/client'
import Nav from "./Nav";
import Footer from "./footer";
import Home from "./Home";
import { Routes,Route,Outlet,BrowserRouter } from "react-router-dom";


const Applayout=()=>{
    return (
        <>
        <Nav/>
        <Outlet/>
    
        </>
    )
}

function App(){
    return (
        <Routes >
            <Route path='/' element={<Applayout/>}>
                 <Route index element={<Home/>}></Route>
            </Route>

        </Routes>
    )
}

const root=ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);