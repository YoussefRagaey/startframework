import React from 'react'
import Nav from './nav/Nav'
import Footer from './footer/Footer'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return <>
    <Nav/>
    <Outlet/>
    <Footer/>
  </>
}
