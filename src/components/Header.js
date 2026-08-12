import React from "react";
import { Navbar, Container, Nav, Badge } from "react-bootstrap";

const Header = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm mb-0">
      <Container>
        {/* Logo bên trái Navbar - Lấy trực tiếp từ file Images */}
        <Navbar.Brand href="#home" className="d-flex align-items-center fw-bold fs-4">
          <img
            src="/Images/logo.jpg"
            alt="Logo"
            width="42"
            height="42"
            className="d-inline-block align-top me-2 rounded-circle border border-2 border-warning p-1 bg-white"
          />
          <span className="text-warning me-1">Fashion</span>Store
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto ms-3">
            <Nav.Link href="#home" className="active fw-semibold">Home</Nav.Link>
            <Nav.Link href="#products" className="fw-semibold">Products</Nav.Link>
            <Nav.Link href="#men" className="fw-semibold">Men</Nav.Link>
            <Nav.Link href="#women" className="fw-semibold">Women</Nav.Link>
            <Nav.Link href="#contact" className="fw-semibold">Contact</Nav.Link>
          </Nav>

          {/* Message title SUMMER SALE UP TO 50% bên phải Navbar */}
          <div className="d-flex align-items-center ms-auto">
            <Badge bg="danger" className="px-3 py-2 fs-6 shadow-sm pulse-badge fw-bold">
              🔥 SUMMER SALE UP TO 50%
            </Badge>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
