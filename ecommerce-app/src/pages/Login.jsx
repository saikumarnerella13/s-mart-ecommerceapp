import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import axiosInstance from "../api/axiosInstance";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

export const Login = () => {
  const [loginDetails, setLoginDetails] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();

      const response = await axiosInstance.post("/login", loginDetails);
      toast.success("Login Successful");
      setLoginDetails({
        username: "",
        password: "",
      });

      setTimeout(() => {
        navigate("/addproduct");
      }, 2000);
    } catch (error) {
      toast.error("Failed to login");
    }
  };

  const handleChange = (e) => {
    setLoginDetails({ ...loginDetails, [e.target.name]: e.target.value });
  };

  return (
    <div id="login-container" className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5} xl={4}>
            <div className="p-4 rounded shadow bg-white">
              <h1 className="text-center mb-4 fw-bold">Login</h1>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Username / Email</Form.Label>
                  <Form.Control
                    type="text"
                    name="username"
                    placeholder="Enter email"
                    value={loginDetails.username}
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
                    value={loginDetails.password}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button variant="primary" type="submit" size="lg">
                    Sign In
                  </Button>
                  <div className="text-center mt-3">
                    Don't have an account? <Link to="/register">Register</Link>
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
