import { useState } from 'react'
import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Start from './components/start/Start';
import About from './components/about/About';
import Portfolio from './components/portofolio/Portfolio';
import Contact from './components/contact/Contact';
import Layout from './components/layout/Layout';
import Notfound from './components/notfound/Notfound';

let x=createBrowserRouter([
  {path:"", element:<Layout/> , children:[
    {index:true,element:<Start/>},
    {path:"about", element:<About/>},
    {path:"portfolio", element:<Portfolio/>},
    {path:"contact", element:<Contact/>},
    {path:"*", element:<Notfound/>},
  ]}
])
function App() {
  return (
    <>
      <RouterProvider router={x}/>
    </>
  )
}

export default App
