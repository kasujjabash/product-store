import { useState } from 'react';
import Banner from './banner';
import ProductTile from './product_tile';
import { products } from '../data/product_tile.jsx';

/**
 * Main Screen Component
 * Displays products with category filtering functionality
 * Shows banner and filterable product grid
 */
function Main() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Get unique categories from products
  const categories = ['all', ...new Set(products.map(product => 
    product.name.toLowerCase().includes('smartphone') || product.name.toLowerCase().includes('samsung') ? 'Electronics' :
    product.name.toLowerCase().includes('macbook') ? 'Electronics' :
    product.name.toLowerCase().includes('coffee') ? 'Appliances' :
    product.name.toLowerCase().includes('nike') ? 'Fashion' :
    product.name.toLowerCase().includes('backpack') ? 'Travel' :
    'Other'
  ))];

  // Filter products based on selected category
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => {
        const productCategory = 
          product.name.toLowerCase().includes('smartphone') || product.name.toLowerCase().includes('samsung') ? 'Electronics' :
          product.name.toLowerCase().includes('macbook') ? 'Electronics' :
          product.name.toLowerCase().includes('coffee') ? 'Appliances' :
          product.name.toLowerCase().includes('nike') ? 'Fashion' :
          product.name.toLowerCase().includes('backpack') ? 'Travel' :
          'Other';
        return productCategory === selectedCategory;
      });

  /**
   * Handle category filter change
   * @param {string} category - Selected category
   */
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div>
      <Banner />

      {/* Category Filter */}
      <div className="filter-section">
        <h3>Filter by Category:</h3>
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => handleCategoryChange(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="product-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductTile key={product.id} product={product} />
          ))
        ) : (
          <div className="no-products">
            <p>No products found in this category.</p>
          </div>
        )}
      </div>

      {/* Product Count */}
      <div className="product-count">
        Showing {filteredProducts.length} of {products.length} products
      </div>
    </div>
  );
}

export default Main;
