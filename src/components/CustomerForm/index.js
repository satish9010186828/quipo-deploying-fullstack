import React, { useState, useEffect } from "react";
import "./index.css";
import axios from "axios";

const CustomerForm = ({ customer, setCustomer }) => {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    // For phone_number, remove non-digit characters and limit to 10 digits
    let newValue = value;
    if (name === "phone_number") {
      newValue = value.replace(/\D/g, "").slice(0, 10);
    }

    setCustomer({ ...customer, [name]: newValue });

    // Real-time validation for phone number length only
    if (name === "phone_number" && touched[name]) {
      setErrors({
        ...errors,
        [name]: newValue.length !== 10 ? "Enter exactly 10 digits" : "",
      });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });

    let errMsg = "";
    if (!value.trim()) errMsg = "This field is required";
    else if (name === "phone_number" && value.length !== 10) errMsg = "Enter exactly 10 digits";

    setErrors({ ...errors, [name]: errMsg });
  };

  useEffect(() => {
  if (customer.id) {
    axios.get(`https://quipo-deploying-backend.onrender.com/api/customers1/${customer.id}`)
      .then((res) => {
        // Remove +91 if it exists
        const phone = res.data.phone_number?.startsWith("+91") 
          ? res.data.phone_number.slice(3) 
          : res.data.phone_number;
        setCustomer({ ...res.data, phone_number: phone });
      })
      .catch(console.error);
  }
}, [customer.id]);

  // Update form validity whenever errors or customer data changes
  useEffect(() => {
    const allValid =
      customer.first_name.trim() &&
      customer.last_name.trim() &&
      customer.phone_number.trim().length === 10 &&
      Object.values(errors).every((err) => !err);

    
  }, [errors, customer]);

  return (
    <div className="customer-form">
      <h2>Customer Details</h2>

      <input
        type="text"
        name="first_name"
        placeholder="First Name"
        value={customer.first_name}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.first_name && errors.first_name && (
        <div className="error-message">{errors.first_name}</div>
      )}

      <input
        type="text"
        name="last_name"
        placeholder="Last Name"
        value={customer.last_name}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.last_name && errors.last_name && (
        <div className="error-message">{errors.last_name}</div>
      )}

      <div className="phone-input-wrapper">
        <span className="country-code">+91</span>
        <input
          type="text"
          name="phone_number"
          placeholder="Phone Number"
          value={customer.phone_number}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      </div>
      {touched.phone_number && errors.phone_number && (
        <div className="error-message">{errors.phone_number}</div>
      )}

      <button type="button" className="submit-button" disabled={!customer.first_name || !customer.last_name || customer.phone_number.length !== 10 || Object.values(errors).some(e => e)}>
        Save Customer
      </button>
    </div>
  );
};

export default CustomerForm;


