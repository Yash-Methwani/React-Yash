import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter , RouterProvider , Outlet } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Error from "./components/Error";




const Applayout = () => {
    return (
        <div className="app">
            <Header />
           <Outlet />
        </div>
    )
}

const appRoutes = createBrowserRouter([
    {
        path : '/',
        element: <Applayout />,

        children:[
       {
        path: '/',
        element: <Body />
        },    
            {
        path: '/About',
        element: <About />
        },
        {
        path: '/Contact',
        element: <Contact />
        }
        ] ,

        errorElement: <Error />
    } 
    
])

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider  router={appRoutes}/>);