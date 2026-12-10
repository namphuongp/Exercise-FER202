import React from "react";
import { Container, Navbar, Nav } from "react-bootstrap";
import { FaFilm } from "react-icons/fa";
function Header() {
  return (
    <Navbar className="bg-dark w-100 px-3" variant="dark">
      <Navbar.Brand href="#home">
        <FaFilm /> Phạm Nam Phương Cinema
      </Navbar.Brand>
      <Nav className="me-auto">
        <Nav.Link href="#home">Home</Nav.Link>
        <Nav.Link href="#movies">Movies</Nav.Link>
        <Nav.Link href="#now-showing">Now Showing</Nav.Link>
        <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
      </Nav>
      <Nav>
        <Nav.Link href="#my-tickets">My Tickets ({0})</Nav.Link>
      </Nav>
    </Navbar>
  );
}

export default Header;
