import React from "react";
import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import SMartLogo from "../assets/S-Mart.png";

export const NavBar = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-uppercase d-flex align-items-center">
          <img
            src={SMartLogo}
            alt="S-Mart"
            height="40"
            className="d-inline-block align-top me-2"
          />
          S-Mart
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>            
            <Nav.Link as={Link} to="/addproduct">
              Add Product
            </Nav.Link>
            <Nav.Link as={Link} to="/viewproducts">
              View Products
            </Nav.Link>
            <Nav.Link as={Link} to="/about">
              About
            </Nav.Link>
          </Nav>
          <Nav className="ms-2 gap-2">
            <Button variant="outline-light" as={Link} to="/login" size="sm">
              Login
            </Button>
            <Button variant="light" as={Link} to="/register" size="sm">
              Register
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};


