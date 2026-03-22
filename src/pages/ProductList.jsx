import React, { useEffect, useState, useMemo } from "react";
import ProductCard from '../components/ProductCard';
import Sidebar from '../components/Sidebar';
import ProductModal from '../components/ProductModal'; // Import the new Modal

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const filteredProducts = useMemo(() => {
        let result = products;

        if (selectedCategory !== "All") {
            result = result.filter(p => p.category === selectedCategory);
        }

        if (searchTerm) {
            result = result.filter(p => 
                p.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        return result;
    }, [products, searchTerm, selectedCategory]);

    useEffect(() => {
        fetch("https://react-ecommerce-backend-b6h5.onrender.com/api/products")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
            })
            .catch((err) => console.error(err));
    }, []);

    const handleOpenModal = (product) => {
        setSelectedProduct(product);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedProduct(null);
    };

    return (
        <div className="container mt-4 fade-in">
            <div className="row mb-4">
                <div className="col-md-6 offset-md-3">
                    <div className="input-group shadow-sm">
                        <span className="input-group-text bg-white border-end-0">
                            <i className="fas fa-search text-muted"></i>
                        </span>
                        <input 
                            type="text" 
                            className="form-control border-start-0" 
                            placeholder="Search products..." 
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-3">
                    <Sidebar 
                        selectedCategory={selectedCategory} 
                        setSelectedCategory={setSelectedCategory} 
                    />
                </div>
                <div className="col-lg-9">
                    <h2 className="mb-3 fw-bold">{selectedCategory} Products</h2>
                    <div className="row">
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <div className="col-lg-4 col-md-6 mb-4" key={product.id}>
                                    <ProductCard 
                                        product={product} 
                                        onView={() => handleOpenModal(product)} 
                                    />
                                </div>
                            ))
                        ) : (
                            <div className="text-center mt-5">
                                <i className="fas fa-box-open fa-3x text-muted mb-3"></i>
                                <p className="text-muted">No products found matching your criteria.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <ProductModal 
                product={selectedProduct} 
                show={showModal} 
                handleClose={handleCloseModal} 
            />
        </div>
    );
};

export default ProductList;
