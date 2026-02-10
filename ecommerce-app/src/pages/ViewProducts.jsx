import axiosInstance from "../api/axiosInstance";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

export const ViewProducts = () => {
  const [productDetails, setProductDetails] = useState([]);
  const [slNo, setSlNo] = useState(1);
  const navigate=useNavigate();

  const fetchProducts = async () => {
    const response = await axiosInstance.get("/get-products");
    setProductDetails(response.data.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);



  const handleDelete = async (id) => {
    try {

      const response = await axiosInstance.delete(
        `/delete-product/${id}`,
      );
      toast.warn("product deleted");
       fetchProducts()
    } catch (err) {
      toast.error("failed to delete product");
    }
  };

  const handleEdit = (id) => {
    navigate("/editproduct");
    localStorage.setItem("ProductId", id);
  };

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4 border-bottom pb-3">
        All Product Details
      </h1>
      <div className="table-responsive shadow-sm rounded">
        <table className="table">
          <thead>
            <tr>
              <th className="text-center bg-light text-secondary">
                Id
              </th>
              <th className="bg-light text-secondary text-center">
                Name
              </th>
              <th className="bg-light text-secondary text-center">
                Price
              </th>
              <th className="bg-light text-secondary text-center">
                Categories
              </th>
              <th className="bg-light text-secondary text-center">
                Image
              </th>
              <th className="bg-light text-secondary text-center">
                Quantity
              </th>
              <th className="bg-light text-secondary text-center">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {productDetails.length > 0 ? (
              productDetails.map((product) => (
                <tr key={product._id} className="align-middle">
                  <td className="text-center text-muted">
                    {product._id}
                  </td>
                  <td className="text-center fw-bold">
                    {product.productName}
                  </td>
                  <td className="text-center">
                    ₹{product.cost}
                  </td>
                  <td className="text-center">
                    <span className="badge bg-secondary">{product.categories}</span>
                  </td>
                  <td className="text-center">
                    <img
                      src={product.imageUrl}
                      height={60}
                      width={60}
                      className="rounded shadow-sm object-fit-cover"
                      alt={product.productName}
                    />
                  </td>
                  <td className="text-center">
                    {product.quantity}
                  </td>
                  <td className="text-center">
                    <button className="btn btn-sm btn-dark me-2" onClick={()=>handleEdit(product._id)}>Edit</button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(product._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <th className="text-center border border-danger bg-danger-subtle" colSpan={7}>Products Not Found</th>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <ToastContainer/>
    </div>
  );
};
