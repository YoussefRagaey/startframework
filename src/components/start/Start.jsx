import React from "react";
import avatar from "../../../images/avataaars.svg";

export default function Start() {
  return (
    <>
      <div className="text-center mysuccess p-5 text-white mt-5">
        <div className="container">
          <figure className="w-100 py-5">
            <img src={avatar} alt="" className="w-25" />
          </figure>
          <h1 className="fw-bold position-relative">START FRAMEWORK</h1>
          <i className="fa-solid fa-star my-3"></i>
          <p>Graphic Artist - Web Designer - Illustrator</p>
        </div>
      </div>
    </>
  );
}
