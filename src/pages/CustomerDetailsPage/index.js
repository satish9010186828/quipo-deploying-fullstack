

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams,Link } from "react-router-dom";
import AddressList from "../../components/AddressList";
import "./index.css";

const CustomerDetailsPage = () => {
  const { customerId } = useParams();
  console.log("customerId:",customerId)
  const [customer, setCustomer] = useState(null);
  const [addresses, setAddresses] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const fetchCustomerDetails = async () => {
      try {
        // Fetch customer info
        console.log("helloooooo",customerId)
        const resCustomer = await axios.get(
          `https://quipo-deploying-backend.onrender.com/api/customers1/${customerId}`
        );
        console.log(resCustomer)
        if (isMounted) setCustomer(resCustomer.data);

        // Fetch customer addresses
        const resAddresses = await axios.get(
          `https://quipo-deploying-backend.onrender.com/api/customers1/${customerId}/addresses1`
        );
        if (isMounted) setAddresses(resAddresses.data);
      } catch (error) {
        console.error("Error fetching customer details:", error);
      }
    };

    fetchCustomerDetails();

    return () => {
      isMounted = false;
    };
  }, [customerId]);

  if (!customer) return <p className="loading">Loading customer details...</p>;

  return (
    <div className="details-page-container">
      <h1 className="header">Customer Details</h1>

      <div className="customer-card">
        <h2>
          {customer.first_name} {customer.last_name}
        </h2>
        <p>
          <strong>Phone:</strong> {customer.phone_number}
        </p>
      </div>

      <h2 className="addresses-header">Addresses</h2>
      <AddressList addresses={addresses} />
    </div>
  );
};

export default CustomerDetailsPage;
