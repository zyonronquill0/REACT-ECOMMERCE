import React from 'react';
import { useCart } from '../context/useCart';

const ProductModal = ({ product, show, handleClose }) => {
    const { addToCart } = useCart();

    if (!product) return null;

    return (
        <div className={`modal fade ${show ? 'show d-block' : ''}`} tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content border-0 shadow-lg">
                    <div className="modal-header border-0">
                        <button type="button" className="btn-close" onClick={handleClose}></button>
                    </div>
                    <div className="modal-body p-4">
                        <div className="row">
                            <div className="col-md-6 text-center mb-3 mb-md-0">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="img-fluid rounded" 
                                    style={{ maxHeight: '350px', objectFit: 'contain' }} 
                                />
                            </div>
                            <div className="col-md-6">
                                <span className="badge bg-info mb-2 text-capitalize">{product.category}</span>
                                <h2 className="fw-bold mb-3">{product.name}</h2>
                                <p className="text-muted mb-4">
                                    {product.description || "Detailed information for this item is currently being updated. High-quality materials and premium design guaranteed."}
                                </p>
                                <h3 className="text-primary fw-bold mb-4">P{product.price}</h3>
                                
                                <div className="d-grid gap-2">
                                    <button 
                                        className="btn btn-primary btn-lg"
                                        onClick={() => {
                                            addToCart(product);
                                            handleClose(); // Close after adding
                                        }}
                                    >
                                        <i className="fas fa-cart-plus me-2"></i> Add to Cart
                                    </button>
                                    <button className="btn btn-outline-secondary" onClick={handleClose}>
                                        Continue Shopping
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;