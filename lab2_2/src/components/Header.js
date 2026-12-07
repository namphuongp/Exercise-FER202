import React from "react";
import { Container, Navbar, Nav } from "react-bootstrap";
import { FaFilm } from "react-icons/fa";
function Header() {
  return (
    <div className="d-flex justify-content-center bg-dark text-white">
      <Navbar className="bg-dark" variant="dark">
        <Navbar.Brand href="#home">
          <FaFilm></FaFilm> Phạm Nam Phương Cinema
        </Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#home">Movies</Nav.Link>
          <Nav.Link href="#about-us">Now Showing</Nav.Link>
          <Nav.Link href="#contact">Coming Soon</Nav.Link>
          <Nav.Link href="#contact">My Tickets ({0})</Nav.Link>
        </Nav>
      </Navbar>
    </div>
  );
}

export default Header;
