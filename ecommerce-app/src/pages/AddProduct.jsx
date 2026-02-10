import axiosInstance from "../api/axiosInstance";
import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import { toast, ToastContainer } from "react-toastify";
export const AddProduct = () => {
  const [productDetails, setProductDetails] = useState({
    productName: "",
    cost: 0,
    about: "",
    imageUrl: "",
    categories: "",
    quantity: 0,
    checkbox: false,
  });

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();


      const response = await axiosInstance.post(
        "/add-product",
        productDetails,
      );
      toast.success("Product added successfully 👍");

      setProductDetails({
        productName: "",
        cost: "",
        about: "",
        imageUrl: "",
        categories: "",
        quantity: "",
        checkbox: false,
      });
    } catch (error) {
      toast.error("failed to add Product Details");
    }
  };

  const handleChange = (e) => {
    setProductDetails({
      ...productDetails,
      [e.target.name]: e.target.value,
    });
  };
  const handleAgree = (e) => {
    setProductDetails({ ...productDetails, checkbox: e.target.checked });
  };
  return (
    <div id="form-container">
      <div className="container">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="text-center mb-4">
              <h2 className="fw-bold">{localStorage.getItem("Name")}</h2>
              <p className="text-muted">{localStorage.getItem("Email")}</p>
            </div>
            <Form onSubmit={handleSubmit} className="p-4 rounded shadow bg-white">
              <h1 className="text-center mb-4 bg-success-subtle p-2 rounded">
                Add Product Details
              </h1>
              <Row className="mb-3">
                <Form.Group as={Col} controlId="formGridEmail">
                  <Form.Label>Product Name</Form.Label>
                  <Form.Control
                    name="productName"
                    type="text"
                    placeholder="Enter Product Name"
                    onChange={handleChange}
                    value={productDetails.productName}
                    required
                  />
                </Form.Group>

                <Form.Group as={Col} controlId="formGridPassword">
                  <Form.Label>Product Cost</Form.Label>
                  <Form.Control
                    type="number"
                    name="cost"
                    placeholder="Enter Product Cost"
                    onChange={handleChange}
                    value={productDetails.cost}
                    required
                  />
                </Form.Group>
              </Row>

              <Form.Group className="mb-3" controlId="formGridAddress1">
                <Form.Label>About Product</Form.Label>
                <Form.Control
                  name="about"
                  onChange={handleChange}
                  placeholder="Describe product..."
                  value={productDetails.about}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formGridAddress1">
                <Form.Label>Product Image</Form.Label>
                <Form.Control
                  name="imageUrl"
                  type="url"
                  onChange={handleChange}
                  placeholder="Upload product image URL"
                  value={productDetails.imageUrl}
                  required
                />
              </Form.Group>

              <Row className="mb-3">
                <Form.Group as={Col} controlId="formGridState">
                  <Form.Label>Categories</Form.Label>
                  <Form.Select
                    id="categories"
                    name="categories"
                    defaultValue="Choose..."
                    value={productDetails.categories}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choose Categories</option>
                    <option>Cloths</option>
                    <option>Electronic Devices</option>
                    <option>Vehicle</option>
                    <option>Home Remedies</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group as={Col} controlId="formGridZip">
                  <Form.Label>Quantity</Form.Label>
                  <Form.Control
                    name="quantity"
                    onChange={handleChange}
                    type="number"
                    placeholder="+1"
                    value={productDetails.quantity}
                    required
                  />
                </Form.Group>
              </Row>

              <Form.Group className="mb-3" id="formGridCheckbox">
                <Form.Check
                  id="agree"
                  type="checkbox"
                  onChange={handleAgree}
                  checked={productDetails.checkbox || false}
                  label="Check me out"
                />
              </Form.Group>

              <div className="d-flex justify-content-center gap-3">
                <Button variant="primary" type="submit" size="lg" className="w-50">
                  Submit
                </Button>
                <Button
                  variant="warning"
                  onClick={() => {
                    setProductDetails({
                      productName: "",
                      cost: 0,
                      about: "",
                      imageUrl: "",
                      categories: "",
                      quantity: 0,
                      checkbox: false,
                    });
                    toast.warn("Product details reset.");
                  }}
                  type="button"
                  size="lg"
                  className="w-50"
                >
                  Reset
                </Button>
              </div>
            </Form>
          </Col>
        </Row>
      </div>
      <ToastContainer />
    </div>
  );
};
