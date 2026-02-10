import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <Container>
        <Row>
          <Col md={4} className="S-MART">
            <h5 className="mb-3">S-Mart</h5>
            <p className="text-secondary">
              Your one-stop shop for the latest fashion trends, cutting-edge
              electronics, and daily groceries. Quality products, fast delivery,
              and excellent support.
            </p>
          </Col>
          <Col md={4} className="QUICK-LINKS">
            <h5 className="QUICK-LINKS">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="Home">
                <Link to="/" className="text-decoration-none text-secondary hover-light">
                  Home
                </Link>
              </li>
              <li className="Products">
                <Link to="/viewproducts" className="text-decoration-none text-secondary hover-light">
                  Products
                </Link>
              </li>
              <li className="About">
                <Link to="/about" className="text-decoration-none text-secondary hover-light">
                  About Us
                </Link>
              </li>
              <li className="Login">
                <Link to="/login" className="text-decoration-none text-secondary hover-light">
                  Login
                </Link>
              </li>
            </ul>
          </Col>
          <Col md={4} className="CONTACT-US">
            <h5 className="CONTACT-US">Contact Us</h5>
            <div className="text-secondary">
              <p className="LOCATION">
                <i className="LOCATION-ADDRESS"></i> HiTech City, Hyderabad.
              </p>
              <p className="EMAIL">
                <i className="EMAIL-ADDRESS"></i> support@s-mart.com
              </p>
              <p className="MOBILE">
                <i className="MOBILE-NUMBER"></i> +91 9876543210
              </p>
            </div>
          </Col>
        </Row>
        <hr className="border-secondary" />
        <Row>
          <Col className="text-center text-secondary">
            <small>&copy; {new Date().getFullYear()} S-Mart. All rights reserved.</small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};
