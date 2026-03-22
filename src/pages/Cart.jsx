import React from 'react';
import { useCart } from '../context/useCart';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity } = useCart();

    const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Shopping Cart</h2>

            {cart.length === 0 ? (
                <div className="text-center py-5">
                    <i className="fas fa-shopping-basket fa-4x text-muted mb-3"></i>
                    <p className="h4 text-muted">Your cart is currently empty.</p>
                    <Link to="/products" className="btn btn-primary mt-3">
                        Go Shopping
                    </Link>
                </div>
            ) : (
                <div className="row">
                    <div className="col-lg-8">
                        {cart.map((item) => (
                            <div className="card mb-3 shadow-sm border-0" key={item.id}>
                                <div className="card-body">
                                    <div className="row align-items-center">
                                        <div className="col-md-2">
                                            <img 
                                                src={item.image} 
                                                alt={item.name} 
                                                className="img-fluid rounded" 
                                                style={{ maxHeight: '80px', objectFit: 'contain' }}
                                            />
                                        </div>
                                        <div className="col-md-4">
                                            <h5 className="mb-0">{item.name}</h5>
                                            <small className="text-muted text-primary fw-bold">P{item.price}</small>
                                        </div>

                                        <div className="col-md-3 text-center">
                                            <div className="btn-group border rounded shadow-sm">
                                                <button 
                                                    className="btn btn-sm btn-light px-3" 
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                >
                                                    <i className="fas fa-minus"></i>
                                                </button>
                                                
                                                <span className="px-3 py-1 bg-white align-self-center fw-bold">
                                                    {item.quantity}
                                                </span>
                                                
                                                <button 
                                                    className="btn btn-sm btn-light px-3" 
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                >
                                                    <i className="fas fa-plus"></i>
                                                </button>
                                            </div>
                                            <div className="mt-2">
                                                <button 
                                                    className="btn btn-sm text-danger border-0 p-0" 
                                                    onClick={() => removeFromCart(item.id)}
                                                >
                                                    <i className="fas fa-trash-alt me-1"></i> Remove
                                                </button>
                                            </div>
                                        </div>

                                        <div className="col-md-3 text-end">
                                            <span className="fw-bold h5 text-primary">
                                                P{item.price * item.quantity}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="col-lg-4">
                        <div className="card shadow-sm border-0 p-4 sticky-top" style={{ top: '100px' }}>
                            <h4>Order Summary</h4>
                            <hr />
                            <div className="d-flex justify-content-between mb-2">
                                <span>Subtotal</span>
                                <span>P{totalPrice}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-4">
                                <span>Shipping</span>
                                <span className="text-success fw-bold">FREE</span>
                            </div>
                            <div className="d-flex justify-content-between h4 fw-bold">
                                <span>Total</span>
                                <span className="text-primary">P{totalPrice}</span>
                            </div>
                            <button className="btn btn-success btn-lg w-100 mt-3 shadow-sm">
                                <i className="fas fa-check-circle me-2"></i>
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;