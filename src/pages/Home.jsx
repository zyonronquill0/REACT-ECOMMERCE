import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const Home = () => {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("https://react-ecommerce-backend-b6h5.onrender.com/api/products")
            .then((res) => res.json())
            .then((data) => {
                const formatted = data.map(item => ({
                    id: item.id,
                    name: item.name,
                    oldPrice: item.price * 1.25,
                    price: item.price,
                    discount: 20,
                    rating: item.rating,
                    image: "https://react-ecommerce-backend-b6h5.onrender.com" + item.image
                }));
                setProducts(formatted);
            })
            .catch((error) => console.error("Error fetching products:", error));
    }, []);

    return (
        <div>
            <div className="container-fluid mb-4 px-0">
                <div id="homeCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
                    <div className="carousel-indicators">
                        <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                        <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
                        <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    </div>
                    
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src="/banner1.webp" className="d-block w-100" alt="Slide 1" />
                        </div>
                        <div className="carousel-item">
                            <img src="/banner2.jpg" className="d-block w-100" alt="Slide 2" />
                        </div>
                        <div className="carousel-item">
                            <img src="/banner3.jpeg" className="d-block w-100" alt="Slide 3" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <h2 className="mb-3">Featured Products</h2>
                <div className="row">
                    {products.map((product, index) => (
                        <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={index}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;