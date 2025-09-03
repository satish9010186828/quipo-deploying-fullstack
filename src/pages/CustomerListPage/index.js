

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./index.css";

const CustomerListPage = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [sortBy, setSortBy] = useState("first_name");
  const [order, setOrder] = useState("asc");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const limit = 5;

  const fetchCustomers = async () => {
    try {
      const res = await axios.get("https://quipo-deploying-backend.onrender.com/api/customers1", {
        params: { search, city, sortBy, order, page, limit },
      });
      setCustomers(res.data.customers);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error("Error fetching customers:", error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, [search, city, sortBy, order, page]);

  const handleDelete = async (customerId) => {
    // const confirmDelete = window.confirm(
    //   "Are you sure you want to delete this customer and all their addresses?"
    // );
    // if (!confirmDelete) return;

    try {
      // Delete all addresses first
      const addrRes = await axios.get(
        `https://quipo-deploying-backend.onrender.com/api/customers1/${customerId}/addresses1`
      );
      const addresses = addrRes.data;
      for (const addr of addresses) {
        await axios.delete(`https://quipo-deploying-backend.onrender.com/api/addresses1/${addr.id}`);
      }

      // Delete customer
      await axios.delete(`https://quipo-deploying-backend.onrender.com/api/customers1/${customerId}`);

      // Optimistic UI update
      setCustomers((prev) => prev.filter((c) => c.id !== customerId));
    } catch (error) {
      console.error("Error deleting customer:", error);
      alert("Failed to delete customer.");
    }
  };

  return (
    <div className="page-container">
      {/* Header + Add Button */}
      <div className="header-container">
        <h1 className="header">Customer List</h1>
        <Link to="/customers/add">
          <button className="action-button add-button">Add Customer</button>
        </Link>
      </div>

      {/* Filters / Controls */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search by name or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          placeholder="Filter by city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="first_name">First Name</option>
          <option value="last_name">Last Name</option>
          <option value="phone_number">Phone Number</option>
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      {/* Customer List */}
      <div className="customer-list">
        {customers.length === 0 && <p>No customers found.</p>}
        {customers.map((customer) => (
           
          <div key={customer.id} className="customer-card">
           <Link   style={{ textDecoration: 'none', color: 'inherit' }} to = {`customers/${customer.id}`}>
            <div className="customer-info">
              <p>
                <strong>{customer.first_name} {customer.last_name}</strong>
              </p>
              <p>{customer.phone_number}</p>
              <p>{customer.city || "No city"}</p>
            </div>
            </Link>
            <div className="customer-actions">
              <Link to={`/customers/edit/${customer.id}`}>
                <button className="edit-btn">Edit</button>
              </Link>
              <button
                className="delete-btn"
                onClick={() => handleDelete(customer.id)}
              >
                Delete
              </button>
            </div>

            
          </div>
          
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
        >
          Previous
        </button>
        <span>Page {page} of {totalPages}</span>
        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CustomerListPage;
