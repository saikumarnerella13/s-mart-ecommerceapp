/* cspell:ignore Dals */
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import blackT from "../assets/Black-T.png";
import whiteT from "../assets/White-T.png";
import pinkT from "../assets/Pink-T.png";
import BlueDenimJeans from "../assets/Blue-Denim-Jeans.png";
import LeeCooperWhiteJeans from "../assets/Lee-Cooper-White-jeans.png";
import typeCCable from "../assets/type-c-cable.png";
import macbook from "../assets/mac-book.png";
import chargingAdapter from "../assets/charging-adapter.png";
import iphone from "../assets/iphone.png";
import samsungTV from "../assets/samsung-smart-tv.png";
import mysoreDals from "../assets/Mysore-dal.png";
import onion from "../assets/Onions.png";
import tomato from "../assets/Tomatoes.png";
import potato from "../assets/Potatoes.png";
import brinjal from "../assets/Brinjals.png";

function ProductsGrid() {
  const clothingProducts = [
    {
      id: 1,
      image: blackT,
      name: "Black T-Shirt",
      desc: "100% Cotton",
      price: 999,
      discountedPrice: 599,
    },
    {
      id: 2,
      image: whiteT,
      name: "White T-Shirt",
      desc: "100% Cotton",
      price: 999,
      discountedPrice: 599,
    },
    {
      id: 3,
      image: pinkT,
      name: "Pink T-Shirt",
      desc: "100% Cotton",
      price: 999,
      discountedPrice: 599,
    },
    {
      id: 4,
      image: BlueDenimJeans,
      name: "Blue Denim Jeans",
      desc: "100% Cotton",
      price: 2999,
      discountedPrice: 1899,
    },
    {
      id: 5,
      image: LeeCooperWhiteJeans,
      name: "Lee Cooper White Jeans",
      desc: "100% Cotton",
      price: 2999,
      discountedPrice: 1999,
    },
  ];

  const electronicProducts = [
    {
      id: 6,
      image: typeCCable,
      name: "Type-C Cable",
      desc: "Reliable and high quality",
      price: 1599,
      discountedPrice: 799,
    },
    {
      id: 7,
      image: macbook,
      name: "MacBook",
      desc: "Apple M2 Chip, Retina Display",
      price: 189999,
      discountedPrice: 159999,
    },
    {
      id: 8,
      image: chargingAdapter,
      name: "Charging Adapter",
      desc: "Fast Charging 20W",
      price: 2499,
      discountedPrice: 1299,
    },
    {
      id: 9,
      image: iphone,
      name: "iPhone 14 Pro",
      desc: "Super Retina XDR display",
      price: 139999,
      discountedPrice: 119999,
    },
    {
      id: 10,
      image: samsungTV,
      name: "Samsung Smart TV",
      desc: "4K Ultra HD",
      price: 49999,
      discountedPrice: 39999,
    },
  ];

  const groceryProducts = [
    {
      id: 11,
      image: mysoreDals,
      name: "Mysore Dals",
      desc: "100% Natural",
      price: 1599,
      discountedPrice: 799,
    },
    {
      id: 12,
      image: tomato,
      name: "Tomatoes",
      desc: "100% Natural",
      price: 89,
      discountedPrice: 49,
    },
    {
      id: 13,
      image: onion,
      name: "Onions",
      desc: "100% Natural",
      price: 29,
      discountedPrice: 19,
    },
    {
      id: 14,
      image: brinjal,
      name: "Brinjals",
      desc: "100% Natural",
      price: 39,
      discountedPrice: 19,
    },
    {
      id: 15,
      image: potato,
      name: "Potatoes",
      desc: "100% Natural",
      price: 29,
      discountedPrice: 19,
    },
  ];


  const renderProductCard = (product) => (
    <Col key={product.id}>
      <Card className="h-100 border-0 shadow-sm hover-shadow transition-all">
        <div className="text-center p-4 bg-white rounded-top">
          <Card.Img
            variant="top"
            src={product.image}
            style={{ height: "180px", objectFit: "contain" }}
            className="transition-transform"
          />
        </div>
        <Card.Body className="d-flex flex-column">
          <Card.Title className="fw-bold text-dark">{product.name}</Card.Title>
          <Card.Text className="text-muted small mb-3 flex-grow-1">{product.desc}</Card.Text>
          <div className="d-flex align-items-center justify-content-between mt-auto">
            <div>
              <span className="h5 fw-bold mb-0 me-2">₹{product.discountedPrice}</span>
              <small className="text-muted text-decoration-line-through me-2">
                ₹{product.price}
              </small>
            </div>
            <span className="badge bg-success bg-opacity-10 text-success px-2 py-1">
              -{Math.floor(
                ((product.price - product.discountedPrice) / product.price) * 100
              )}%
            </span>
          </div>
          <button className="btn btn-dark w-100 mt-3 btn-sm rounded-pill fw-semibold">
             Add to Cart
          </button>
        </Card.Body>
      </Card>
    </Col>
  );

  return (
    <div className="container my-4">
      <h2 className="clothing">Clothing</h2>
      <Row xs={1} md={2} lg={3} xl={4} className="g-4 mb-5">
        {clothingProducts.map(renderProductCard)}
      </Row>

      <h2 className="electronics">Electronics</h2>
      <Row xs={1} md={2} lg={3} xl={4} className="g-4">
        {electronicProducts.map(renderProductCard)}
      </Row>

      <h2 className="grocery">Grocery</h2>
      <Row xs={1} md={2} lg={3} xl={4} className="g-4">
        {groceryProducts.map(renderProductCard)}
      </Row>
    </div>
  );
}

export default ProductsGrid;
