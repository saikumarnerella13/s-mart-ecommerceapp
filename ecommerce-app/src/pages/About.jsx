import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import office from "../assets/office.png";
export const About = () => {
  return (
    <Container className="py-5">
      <Row className="mb-5 align-items-center">
        <Col md={6}>
          <h1 className="display-4 fw-bold mb-4">About Us</h1>
          <p
            className="lead text-muted mb-4"
            style={{ maxWidth: "700px", fontStyle: "italic" }}
          >
            From the runway to your living room and kitchen, we curate a seamless shopping
            experience. Whether it's the latest fashion trends, cutting-edge
            electronics, or farm-fresh groceries, our commitment remains the same:
            exceptional quality, unwavering dependability, and a unique selection
            designed just for you.
          </p>
          <Button variant="dark" href="/viewproducts">
            Shop Now
          </Button>
        </Col>
        <Col md={6}>
          <img
            src={office}
            alt="Team working at S-MART"
            className="img-fluid rounded shadow-lg"
            style={{ height: "400px", width: "100%", objectFit: "cover" }}
          />
        </Col>
      </Row>

      <Row className="mb-5">
        <Col className="text-center">
          <h2 className="mb-4">Our Mission</h2>
          <p
            className="text-secondary mx-auto"
            style={{ maxWidth: "700px", fontStyle: "italic" }}
          >
            Founded in 2026, our store is built on a passion for eco-friendly and
            high-quality products. This drive led us to do intense research so that we can
            offer you the world's most advanced products. We are thrilled to share our
            passion with you through this website.
          </p>
        </Col>
      </Row>

      <Row className="g-4">
        <Col md={4}>
          <div className="p-4 bg-light rounded h-100 text-center">
            <h3 className="h4 mb-3">Quality First</h3>
            <p className="text-muted">
              We ensure every product meets our high standards of quality and
              durability before it reaches your doorstep.
            </p>
          </div>
        </Col>
        <Col md={4}>
          <div className="p-4 bg-light rounded h-100 text-center">
            <h3 className="h4 mb-3">Fast Delivery</h3>
            <p className="text-muted">
              We work with the best logistics partners to ensure your orders get to
              you as quickly and safely as possible.
            </p>
          </div>
        </Col>
        <Col md={4}>
          <div className="p-4 bg-light rounded h-100 text-center">
            <h3 className="h4 mb-3">24/7 Support</h3>
            <p className="text-muted">
              Our customer service team is always here to help you with any
              questions or concerns you may have.
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};
