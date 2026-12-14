import React from "react";
import { Navbar, Nav, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  return (
    <Navbar className="bg-dark w-100 px-3" variant="dark" expand="md">
      <Navbar.Brand as={Link} to="/">
        Employee System
      </Navbar.Brand>

      <Navbar.Toggle aria-controls="main-navbar" />
      <Navbar.Collapse id="main-navbar">
        <Nav className="ms-auto me-3 align-items-center">
          <Nav.Link as={Link} to="/" className="me-2">
            Home
          </Nav.Link>
          <Nav.Link as={Link} to="/" className="me-4">
            Directory
          </Nav.Link>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate("/employee/create")}
          >
            + Create Employee
          </Button>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default Header;