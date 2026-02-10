import React from 'react'
import ImagesInterval from './ImagesInterval'
import ProductsGrid from './ProductsGrid'

export const Home = () => {
  return (
    <div className="home-page">
      <ImagesInterval />
      
      <div className="bg-light py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-3">Welcome to S-Mart</h1>
          <p className="lead text-muted mb-5 mx-auto" style={{ maxWidth: "600px" }}>
            Discover the best products at unbeatable prices. From fashion to electronics, 
            we have everything you need to upgrade your lifestyle.
          </p>
        </div>
      </div>

      <div className="container my-5">
        <h2 className="text-center mb-5 fw-bold border-bottom pb-3">Featured Products</h2>
        <ProductsGrid />
      </div>

      
    </div>
  )
}
