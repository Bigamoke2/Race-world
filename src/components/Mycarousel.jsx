
import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

const Mycarousel = () => {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-10 mx-auto">
            <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
       
        {/* Indicators */}
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="2"></button>
        </div>

        {/* Slides */}
        <div className="carousel-inner">

          <div className="carousel-item active">
            <img
              src="images/Alpha Romeo 155.jpg"
              className="d-block w-100"
              alt="First slide"
              height="450px"
            />
            <div className="carousel-caption d-none d-md-block bg-dark opacity-50">
              <h5></h5>
              <p></p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="images/BMW.webp"
              className="d-block w-100"
              alt=""
              height="450px"
            />
            <div className="carousel-caption d-none d-md-block bg-dark opacity-50">
              <h5>BMW</h5>
              <p>This is a world evelasting machine</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="images/Audi A4 Quattro.jpg"
              className="d-block w-100"
              alt="Third slide"
              height="450px"
            />
            <div className="carousel-caption d-none d-md-block bg-dark opacity-50">
              <h5>Audi A4 Quattro.jpg</h5>
              <p></p>
            </div>
          </div>

        </div>

        {/* Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>
        </div>
      </div>
    </div>
  )
}

export default Mycarousel
