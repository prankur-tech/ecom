import React from 'react'
import { Link } from 'react-router-dom'

export default function SingleProduct({ item }) {
    return (
        <div className="service-item">

            <div className="service-image">
                <img
                    src="https://via.placeholder.com/300"
                    alt="Product"
                    className="img-fluid"
                />
            </div>

            <div className="service-content">
                <h6>Demo Product</h6>

                <p className='fs-5'>
                    <del>₹2000</del> ₹1500
                </p>

                <div className="service-features d-flex justify-content-between">
                    <span>Demo Brand</span>
                    <span>10 Left</span>
                </div>

                <Link to="/" className="service-btn">
                    Add to Cart
                </Link>
            </div>

        </div>
    )
}