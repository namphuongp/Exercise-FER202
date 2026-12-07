import React from "react";
import { Carousel } from "react-bootstrap";
import banner1 from "../data/banner1.jpg";
import banner2 from "../data/banner2.jpg";
import banner3 from "../data/banner3.jpg";

function Banner() {
  const imageStyle = {
    width: "100%",
    height: "420px",
    objectFit: "cover",
    display: "block",
  };

  return (
    <div>
      <div className="mx-auto" style={{ width: "100%" }}>
        <Carousel>
          <Carousel.Item>
            <img
              src={banner1}
              alt="Banner 1"
              style={{
                width: "100%",
                height: "420px",
                objectFit: "cover",
                display: "block",
              }}
            />
            <Carousel.Caption>
              <h2>DISCOVER YOUR MOVIE</h2>
              <p>Enjoy the lastest movies and exciting cinema experiences.</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              src={banner2}
              alt="Banner 2"
              style={{
                width: "100%",
                height: "420px",
                objectFit: "cover",
                display: "block",
              }}
            />
            <Carousel.Caption>
              <h2>SPECICAL MOVIE TICKET</h2>
              <p>
                Get special offers when booking your favorite movie tickets.
              </p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              src={banner3}
              alt="Banner 3"
              style={{
                width: "100%",
                height: "420px",
                objectFit: "cover",
                display: "block",
              }}
            />
            <Carousel.Caption>
              <h2>BOOK YOUR TICKETS NOW</h2>
              <p>
                Choose your favorite movie and book your tickets today.
              </p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </div>
    </div>
  );
}

export default Banner;
