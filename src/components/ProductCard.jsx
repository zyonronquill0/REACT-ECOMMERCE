import React from 'react';
import { useCart } from '../context/useCart';

const ProductCard = ({ product }) => {

    const { addToCart } = useCart();

    return (
        <div className="card h-100 shadow-sm border-0">
            <div className="position-relative">
                {product.discount && (
                    <span className="badge bg-danger position-absolute top-0 start-0 m-2">
                        -{product.discount}% OFF
                    </span>
                )}
                <img
                    src={product.image}
                    className="card-img-top p-3"
                    alt={product.name}
                    style={{ height: "200px", objectFit: "contain" }}
                />
            </div>

            <div className="card-body d-flex flex-column">
                <h6 className="card-title fw-bold text-truncate">{product.name}</h6>

                <div className="mb-2 text-warning">
                    {[...Array(5)].map((_, index) => (
                        <i
                            key={index}
                            className={`${index < product.rating ? 'fas' : 'far'} fa-star`}
                        ></i>
                    ))}
                </div>

                <div className="mb-3">
                    {product.oldPrice && (
                        <span className="text-muted text-decoration-line-through me-2 small">
                            P{product.oldPrice}
                        </span>
                    )}
                    <span className="fw-bold text-primary h5 mb-0">
                        P{product.price}
                    </span>
                </div>

                <button 
                    className="btn btn-primary mt-auto w-100"
                    onClick={() => addToCart(product)}
                >
                    <i className="fas fa-cart-plus me-2"></i>
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;