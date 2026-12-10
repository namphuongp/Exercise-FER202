import React from "react";
import { Container, Navbar, Nav, Button } from "react-bootstrap";
import {} from "react-icons";
function Header() {
  return (
    <Navbar className="bg-dark w-100 px-3" variant="dark">
      <Navbar.Brand href="/">Student Management System</Navbar.Brand>
      <Nav className="ms-auto me-3">
        <Nav.Link className="me-4" href="/">Home</Nav.Link>
        <Nav.Link className="me-4" href="/students">Students</Nav.Link>
        <Button>
          Favorite {(0)}
        </Button>
      </Nav>
    </Navbar>
  );
}

export default Header;
