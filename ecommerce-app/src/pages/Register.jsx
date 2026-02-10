import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import axiosInstance from "../api/axiosInstance";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";

const Register = () => {
  const [registerDetails, setRegisterDetails] = useState({
    fname: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setRegisterDetails({ ...registerDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();

      const response = await axiosInstance.post(
        "/register",
        registerDetails
      );

      localStorage.setItem("Name", registerDetails.fname);
      localStorage.setItem("Email", registerDetails.email);
      toast.success("Registration Successful");

      setRegisterDetails({
        fname: "",
        email: "",
        phone: "",
        password: "",
      });
    } catch (err) {
      toast.error("Failed to register");
    }
  };

  return (
    <div id="register-container" className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6} xl={5}>
            <div className="p-4 rounded shadow bg-white">
              <h1 className="text-center mb-4 fw-bold">Register</h1>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formBasicName">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="fname"
                    placeholder="Enter Name"
                    value={registerDetails.fname}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={registerDetails.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPhone">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    placeholder="+91"
                    pattern="[6-9]{1}[0-9]{9}"
                    value={registerDetails.phone}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="formBasicPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={registerDetails.password}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button variant="primary" type="submit" size="lg">
                    Register
                  </Button>
                  <div className="text-center mt-3">
                     Already have an account? <Link to="/login">Login</Link>
                  </div>
                </div>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
      <ToastContainer />
    </div>
  );
};

export default Register;
