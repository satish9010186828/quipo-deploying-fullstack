

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import CustomerForm from "../../components/CustomerForm";
import AddressForm from "../../components/AddressForm";
import "./index.css";

const CustomerFormPage = () => {
  const { customerId } = useParams(); // undefined for adding new customer
  const navigate = useNavigate();

  // ---------------------- STATE ----------------------
  const [customer, setCustomer] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
  });

  const [addresses, setAddresses] = useState([
    { address_details: "", city: "", state: "", pin_code: "" },
  ]);
  const [customerErrors, setCustomerErrors] = useState({});
  const [addressErrors, setAddressErrors] = useState([]);

  // ---------------------- FETCH EXISTING DATA IF EDIT ----------------------
  useEffect(() => {
    if (customerId) {
      axios
        .get(`https://quipo-deploying-backend.onrender.com/api/customers1/${customerId}`)
        .then((res) => setCustomer(res.data))
        .catch((err) => console.error(err));

      axios
        .get(`https://quipo-deploying-backend.onrender.com/api/customers1/${customerId}/addresses1`)
        .then((res) => setAddresses(res.data))
        .catch((err) => console.error(err));
    }
  }, [customerId]);

  // ---------------------- VALIDATION ----------------------
  useEffect(() => {
    const errors = {};
    if (!customer.first_name.trim()) errors.first_name = "First name required";
    if (!customer.last_name.trim()) errors.last_name = "Last name required";
    setCustomerErrors(errors);
  }, [customer]);

  useEffect(() => {
    const addrErrors = addresses.map((addr) => {
      const e = {};
      if (!addr.address_details.trim()) e.address_details = "Required";
      if (!addr.city.trim()) e.city = "Required";
      if (!addr.state.trim()) e.state = "Required";
      if (!addr.pin_code.trim()) e.pin_code = "Required";
      return e;
    });
    setAddressErrors(addrErrors);
  }, [addresses]);

  // ---------------------- HANDLE SUBMIT ----------------------
//   const handleSubmit = async () => {
//     if (
//       Object.keys(customerErrors).length > 0 ||
//       addressErrors.some((err) => Object.keys(err).length > 0)
//     ) {
//       alert("Please fix errors before submitting.");
//       return;
//     }

//     try {
//       let updatedCustomerId = customerId;

// if (customerId) {
//   await axios.put(
//     `hhttps://quipo-deploying-backend.onrender.com/api/customers1/${customerId}`,
//     customer
//   );
// } else {
//   console.log("Adding customer");
//   const res = await axios.post(
//     `https://quipo-deploying-backend.onrender.com/api/customers1`,
//     customer
//   );
//   updatedCustomerId = res.data.id;
// }
//       // Add or update addresses
//       for (const addr of addresses) {
//         if (addr.id) {
//           // Update existing address
//           await axios.put(
//             `https://quipo-deploying-backend.onrender.com/api/addresses1/${addr.id}`,
//             addr
//           );
//         } else {
//           // Add new address
//           await axios.post(
//             `https://quipo-deploying-backend.onrender.com/api/customers1/${updatedCustomerId}/addresses1`,
//             addr
//           );
//         }
//       }
//       navigate("/"); // redirect to customer list
//     } catch (err) {
//       console.error(err);
//       alert("Failed to save customer.");
//     }
//   };

const handleSubmit = async () => {
  if (
    Object.keys(customerErrors).length > 0 ||
    addressErrors.some((err) => Object.keys(err).length > 0)
  ) {
    alert("Please fix errors before submitting.");
    return;
  }

  try {
    let updatedCustomerId = customerId;

    if (customerId) {
      await axios.put(
        `https://quipo-deploying-backend.onrender.com/api/customers1/${customerId}`,
        customer
      );
    } else {
      console.log("Adding customer");
      const res = await axios.post(
        `https://quipo-deploying-backend.onrender.com/api/customers1`,
        customer
      );
      updatedCustomerId = res.data.id;
    }

    // Add or update addresses in parallel
    await Promise.all(
      addresses.map((addr) => {
        if (addr.id) {
          return axios.put(
            `https://quipo-deploying-backend.onrender.com/api/addresses1/${addr.id}`,
            addr
          );
        } else {
          return axios.post(
            `https://quipo-deploying-backend.onrender.com/api/customers1/${updatedCustomerId}/addresses1`,
            addr
          );
        }
      })
    );

    navigate("/"); // redirect to customer list
  } catch (err) {
    console.error(err);
    alert("Failed to save customer.");
  }
};


  const hasCustomerErrors = Object.keys(customerErrors).length > 0;
  const hasAddressErrors = addressErrors.some(
    (err) => Object.keys(err).length > 0
  );
  const isSubmitDisabled = hasCustomerErrors || hasAddressErrors;

  // ---------------------- RENDER ----------------------
  return (
    <div className="form-page-container">
      <h1>{customerId ? "Edit Customer" : "Add Customer"}</h1>

      <CustomerForm
        customer={customer}
        setCustomer={setCustomer}
      />

      <AddressForm
        addresses={addresses}
        setAddresses={setAddresses}
        
      />

      <button
        className="submit-button"
        onClick={handleSubmit}
        disabled={isSubmitDisabled}
      >
        {customerId ? "Update Customer" : "Add Customer"}
      </button>
    </div>
  );
};

export default CustomerFormPage;


     // Add or update customer
      // if (customerId) {
      //   await axios.put(
      //     `https://quipo-deploying-backend.onrender.com/api/customers1/${customerId}`,
      //     customer
      //   );
      // } else {
      //   console.log("added customer")
      //   const res = await axios.post(
      //     `https://quipo-deploying-backend.onrender.com/api/customers1`,
      //     customer
      //   );
      //   updatedCustomerId = res.data.id;
      // }