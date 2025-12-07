import React from 'react';
import './ProductList.css';

const ProductList = ({ products, onEdit, onDelete }) => {
  if (products.length === 0) {
    return (
      <div className="alert alert-info text-center" role="alert">
        <i className="fas fa-inbox"></i> No products found. Create one to get started!
      </div>
    );
  }

  return (
    <div className="table-container">
      <h3 className="mb-4">Products List</h3>
      <div className="table-responsive">
        <table className="table table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <span className="badge bg-secondary">{product.id}</span>
                </td>
                <td className="fw-bold">{product.name}</td>
                <td>
                  {product.description ? (
                    <small>{product.description}</small>
                  ) : (
                    <span className="text-muted">N/A</span>
                  )}
                </td>
                <td>
                  <span className="badge bg-info">₹{product.price?.toFixed(2)}</span>
                </td>
                <td>
                  <span className="badge bg-warning text-dark">
                    {product.quantity} units
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => onEdit(product)}
                      title="Edit product"
                    >
                      <i className="fas fa-edit"></i> Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => onDelete(product.id)}
                      title="Delete product"
                    >
                      <i className="fas fa-trash"></i> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 text-muted">
        <small>Total Products: <strong>{products.length}</strong></small>
      </div>
    </div>
  );
};

export default ProductList;

