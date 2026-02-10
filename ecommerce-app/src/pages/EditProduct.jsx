import axiosInstance from "../api/axiosInstance";
import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
const EditProduct = () => {
  const [productDetails, setProductDetails] = useState([]);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setProductDetails({
      ...productDetails,
      [e.target.name]: e.target.value,
    });
  };
  const handleAgree = (e) => {
    setProductDetails({ ...productDetails, checkbox: e.target.checked });
  };
  const fetchProductBasedOnID = async () => {
    try {
      const id = localStorage.getItem("ProductId");
      const response = await axiosInstance.get(
        `/get-product/${id}`,
      );

      setProductDetails(response.data.product);

    } catch (err) {
        toast.warn("product not found")
    }
  };

  useEffect(()=>{
    fetchProductBasedOnID ()
  },[])

  const handleUpdate = async () => {
    try {
           const id = localStorage.getItem("ProductId");
      const response = await axiosInstance.put(
        `/update-product/${id}`,
        productDetails,
      );
      toast.success("details updated successfully");

      setTimeout(() => {
        navigate("/viewproducts");
      }, 3000);
    } catch (error) {
      toast.error("failed update product details");
    }
  };
  return (
    <div id="form-container">
      <div className="container">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Form onSubmit={handleUpdate} className="p-4 rounded shadow bg-white">
              <h1 className="text-center mb-4 bg-light p-2 rounded border-bottom">
                Update Product Details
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
                <Button variant="dark" type="submit" size="lg" className="w-50">
                  Update
                </Button>
                <Button
                  variant="outline-secondary"
                  onClick={() => navigate("/viewproducts")}
                  type="button"
                  size="lg"
                  className="w-50"
                >
                  Cancel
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

export default EditProduct;
