import React from "react";
import "./index.css";

const AddressList = ({ addresses }) => {
  if (addresses.length === 0) return <p className="no-address">No addresses found.</p>;

  return (
    <div className="address-list-container">
      {addresses.map((addr) => (
        <div className="address-card" key={addr.id}>
          <p><strong>Address:</strong> {addr.address_details}</p>
          <p><strong>City:</strong> {addr.city}</p>
          <p><strong>State:</strong> {addr.state}</p>
          <p><strong>Pin Code:</strong> {addr.pin_code}</p>
        </div>
      ))}
    </div>
  );
};

export default AddressList;
