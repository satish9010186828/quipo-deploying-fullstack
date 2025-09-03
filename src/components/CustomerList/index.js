


import React from "react";
import { Link } from "react-router-dom";
import "./index.css";

const CustomerList = ({ customers, onDelete }) => {
  return (
    <div className="list-container">
      {customers.length === 0 && <p className="no-data">No customers found</p>}

      {customers.map((customer) => (
        <Link to = {`/customers/${customer.id}`} key = {`/customers/${customer.id}`}   style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="customer-card" key={customer.id}>
          <div className="customer-info">
            <strong>
              {customer.first_name} {customer.last_name}
            </strong>
            <span>Phone: {customer.phone_number}</span>
          </div>

          <div className="customer-actions">
            {/* Add Button - navigates to empty form */}
            

            {/* Edit Button - navigates to form prefilled for this customer */}
            <Link  to={`/customers/edit/${customer.id}`}>
              <button className="action-button edit-button">Edit</button>
            </Link>
            

            {/* Delete Button */}
            <button
              className="action-button delete-button"
              onClick={() => onDelete(customer.id)}
            >
              Delete
            </button>
          </div>
        </div>  </Link>
      ))}
    </div>
  );
};

export default CustomerList;


