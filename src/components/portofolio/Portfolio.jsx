import React, { useState } from 'react'
import p1 from '../../../images/poert1.png'
import p2 from '../../../images/port2.png'
import p3 from '../../../images/port3.png'
export default function Portfolio() {
    console.log(p1);
    const [imgpath, setImgpath] = useState(p1)
  return <>
    <div className="myportfolio py-5 mt-5">
        <div className="container text-center py-3">
            <h1 className='fw-bold position-relative'>PORTFOLIO COMPONENT</h1>
            <i className="fa-solid fa-star my-3"></i>
            <div className="row g-5 py-2">
                <div className="col-md-4 ">
                    <div className="inner position-relative mycard" onClick={(e)=>{
                    let x=e.target.parentElement.querySelector("img").getAttribute("src")
                    console.log(x);
                    setImgpath(x)
                    }} data-bs-toggle="modal" data-bs-target="#exampleModal">
                        <img className='w-100 rounded-3' src={p1} alt="photo" />
                        <div className='myhover rounded-3 position-absolute top-0 bottom-0 start-0 end-0 d-flex align-items-center justify-content-center'><i className="fa-solid fa-plus text-white fs-1"></i></div>
                    </div>
                </div>
                <div className="col-md-4 ">
                    <div className="inner position-relative mycard" onClick={(e)=>{
                    let x=e.target.parentElement.querySelector("img").getAttribute("src")
                    console.log(x);
                    setImgpath(x)
                    }} data-bs-toggle="modal" data-bs-target="#exampleModal">
                        <img className='w-100 rounded-3' src={p2} alt="photo" />
                        <div className='myhover rounded-3 position-absolute top-0 bottom-0 start-0 end-0 d-flex align-items-center justify-content-center'><i className="fa-solid fa-plus text-white fs-1"></i></div>
                    </div>
                </div>
                <div className="col-md-4 ">
                    <div className="inner position-relative mycard" onClick={(e)=>{
                    let x=e.target.parentElement.querySelector("img").getAttribute("src")
                    console.log(x);
                    setImgpath(x)
                    }} data-bs-toggle="modal" data-bs-target="#exampleModal">
                        <img className='w-100 rounded-3' src={p3} alt="photo" />
                        <div className='myhover rounded-3 position-absolute top-0 bottom-0 start-0 end-0 d-flex align-items-center justify-content-center'><i className="fa-solid fa-plus text-white fs-1"></i></div>
                    </div>
                </div>
                <div className="col-md-4 ">
                    <div className="inner position-relative mycard" onClick={(e)=>{
                    let x=e.target.parentElement.querySelector("img").getAttribute("src")
                    console.log(x);
                    setImgpath(x)
                    }} data-bs-toggle="modal" data-bs-target="#exampleModal">
                        <img className='w-100 rounded-3' src={p1} alt="photo" />
                        <div className='myhover rounded-3 position-absolute top-0 bottom-0 start-0 end-0 d-flex align-items-center justify-content-center'><i className="fa-solid fa-plus text-white fs-1"></i></div>
                    </div>
                </div>
                <div className="col-md-4 ">
                    <div className="inner position-relative mycard" onClick={(e)=>{
                    let x=e.target.parentElement.querySelector("img").getAttribute("src")
                    console.log(x);
                    setImgpath(x)
                    }} data-bs-toggle="modal" data-bs-target="#exampleModal">
                        <img className='w-100 rounded-3' src={p2} alt="photo" />
                        <div className='myhover rounded-3 position-absolute top-0 bottom-0 start-0 end-0 d-flex align-items-center justify-content-center'><i className="fa-solid fa-plus text-white fs-1"></i></div>
                    </div>
                </div>
                <div className="col-md-4 ">
                    <div className="inner position-relative mycard" onClick={(e)=>{
                    let x=e.target.parentElement.querySelector("img").getAttribute("src")
                    console.log(x);
                    setImgpath(x)
                    }} data-bs-toggle="modal" data-bs-target="#exampleModal">
                        <img className='w-100 rounded-3' src={p3} alt="photo" />
                        <div className='myhover rounded-3 position-absolute top-0 bottom-0 start-0 end-0 d-flex align-items-center justify-content-center'><i className="fa-solid fa-plus text-white fs-1"></i></div>
                    </div>
                </div>
            </div>
        </div>
    </div>

<div className="modal" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-body p-0">
        <img className='w-100' src={imgpath} alt="" />
      </div>
    </div>
  </div>
</div>


  </>
}
