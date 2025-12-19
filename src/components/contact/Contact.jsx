import React from 'react'

export default function Contact() {
  return <>
    <div className="container text-center mycontact py-5 mt-3">
    <div className='mt-5'>
        <h1 className='position-relative fw-bold'>CONTACT SECTION</h1>
        <i className="fa-solid fa-star my-3"></i>
    </div>
    
    <div className="w-50 mx-auto text-start position-relative">
        <div class="form-floating ">
          <input type="email" class="form form-control my-5 bg-white border-0 border-bottom" id="floatingUsername" placeholder="userName" />
          <label for="floatingUsername">userName:</label>
        </div>
        <div class="form-floating ">
          <input type="email" class="form form-control my-5 bg-white border-0 border-bottom" id="floatingUsernage" placeholder="userAge" />
          <label for="floatingUsernage">userAge:</label>
        </div>
        <div class="form-floating ">
          <input type="email" class="form form-control my-5 bg-white border-0 border-bottom" id="floatingUseremail" placeholder="userEmail" />
          <label for="floatingUseremail">userEmail:</label>
        </div>
        <div class="form-floating ">
          <input type="email" class="form form-control my-5 bg-white border-0 border-bottom" id="floatingUserpassword" placeholder="userPassword" />
          <label for="floatingUserpassword">userPassword:</label>
        </div>
        <button className='btn btn-success'>Send Message</button>
    </div>
    </div>
  </>
}
