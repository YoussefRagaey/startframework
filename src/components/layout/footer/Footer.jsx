import React from 'react'

export default function Footer() {
  return <>
  <div className=''>
    <div className='text-white p-5 myfooter1'>
        <div className="container">
            <div className="row py-5">
                <div className="col-md-4 text-center">
                    <h3>LOCATION</h3>
                    <p>2215 John Daniel Drive</p>
                    <p>Clark, MO 65243</p>
                </div>
                <div className="col-md-4 text-center">
                    <h3>AROUND THE WEB</h3>
                    <ul className='list-unstyled d-flex justify-content-center fs-5'>
                        <li className='p-1 border border-white rounded-circle mx-2'><i className=" fa-brands fa-facebook"></i></li>
                        <li className='p-1 border border-white rounded-circle mx-2'><i className=" fa-brands fa-twitter"></i></li>
                        <li className='p-1 border border-white rounded-circle mx-2'><i className=" fa-brands fa-linkedin-in"></i></li>
                        <li className='p-1 border border-white rounded-circle mx-2'><i className=" fa-solid fa-globe"></i></li>
                    </ul>
                </div>
                <div className="col-md-4 text-center">
                    <h3>ABOUT FREELANCER</h3>
                    <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                </div>
            </div>
        </div>
    </div>
    <div className='myfooter2 text-white text-center py-2'>
        <p>Copyright © Your Website 2021</p>
    </div>
  </div>
  </>
}
