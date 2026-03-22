import React, { useState, useEffect } from 'react';

const Sidebar = ({ selectedCategory, setSelectedCategory }) => {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        // Fetch categories
        fetch("https://react-ecommerce-backend-b6h5.onrender.com/")
            .then((res) => res.json())
            .then((data) => setCategories(data))
            .catch((error) => console.error("Error fetching categories:", error));

        // Fetch all products to calculate counts for the badges
        fetch("https://react-ecommerce-backend-b6h5.onrender.com/")
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((error) => console.error("Error fetching products:", error));
    }, []);

    // Helper to count products in a specific category
    const getCount = (category) => {
        if (category === 'All') return products.length;
        return products.filter(p => p.category === category).length;
    };

    return (
        <aside className="bg-white p-3 border rounded shadow-sm sticky-top" style={{ top: '100px' }}>
            <h5 className="mb-4 fw-bold"><i className="fas fa-filter me-2 text-primary"></i>Categories</h5>
            <div className="list-group list-group-flush">
                
                {/* All Products Button */}
                <button 
                    className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center border-0 mb-1 ${selectedCategory === 'All' ? 'active rounded shadow-sm' : ''}`}
                    onClick={() => setSelectedCategory('All')}
                >
                    <span>All Products</span>
                    <span className={`badge rounded-pill ${selectedCategory === 'All' ? 'bg-white text-primary' : 'bg-secondary'}`}>
                        {getCount('All')}
                    </span>
                </button>
                
                {/* Dynamic Category Buttons */}
                {categories.map((category, index) => (
                    <button 
                        key={index} 
                        className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center border-0 mb-1 text-capitalize ${selectedCategory === category ? 'active rounded shadow-sm' : ''}`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        <span>{category}</span>
                        <span className={`badge rounded-pill ${selectedCategory === category ? 'bg-white text-primary' : 'bg-secondary'}`}>
                            {getCount(category)}
                        </span>
                    </button>
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;