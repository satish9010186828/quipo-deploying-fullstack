
import React, { useEffect, useState } from "react";
import "./index.css";

const AddressForm = ({ addresses, setAddresses }) => {
  const [errors, setErrors] = useState([]);
  const [touched, setTouched] = useState([]);

  const handleChange = (index, e) => {
    const newAddresses = [...addresses];
    newAddresses[index][e.target.name] = e.target.value;
    setAddresses(newAddresses);
  };

  const handleBlur = (index, field) => {
    const newTouched = [...touched];
    if (!newTouched[index]) newTouched[index] = {};
    newTouched[index][field] = true;
    setTouched(newTouched);
  };

  const handleAddAddress = () => {
    setAddresses([...addresses, { address_details: "", city: "", state: "", pin_code: "" }]);
    setTouched([...touched, {}]); // add touched object for new address
  };

  const handleRemoveAddress = (index) => {
    setAddresses(addresses.filter((_, i) => i !== index));
    setTouched(touched.filter((_, i) => i !== index));
  };

  // Real-time validation
  useEffect(() => {
    const newErrors = addresses.map(addr => {
      const addrErrors = {};
      if (!addr.address_details.trim()) addrErrors.address_details = "Address is required";
      if (!addr.city.trim()) addrErrors.city = "City is required";
      if (!addr.state.trim()) addrErrors.state = "State is required";
      if (!addr.pin_code.trim()) addrErrors.pin_code = "Pin Code is required";
      return addrErrors;
    });

    setErrors(newErrors);

    // Form is valid if all addresses have no errors
    const allValid = newErrors.every(errObj => Object.keys(errObj).length === 0);
    
  }, [addresses]);

  return (
    <div className="address-form">
      <h2>Addresses</h2>
      {addresses.map((addr, index) => (
        <div key={index} className="address-card">
          <input
            type="text"
            name="address_details"
            placeholder="Address"
            value={addr.address_details}
            onChange={(e) => handleChange(index, e)}
            onBlur={() => handleBlur(index, "address_details")}
          />
          {touched[index]?.address_details && errors[index]?.address_details && (
            <span className="error">{errors[index].address_details}</span>
          )}

          <input
            type="text"
            name="city"
            placeholder="City"
            value={addr.city}
            onChange={(e) => handleChange(index, e)}
            onBlur={() => handleBlur(index, "city")}
          />
          {touched[index]?.city && errors[index]?.city && (
            <span className="error">{errors[index].city}</span>
          )}

          <input
            type="text"
            name="state"
            placeholder="State"
            value={addr.state}
            onChange={(e) => handleChange(index, e)}
            onBlur={() => handleBlur(index, "state")}
          />
          {touched[index]?.state && errors[index]?.state && (
            <span className="error">{errors[index].state}</span>
          )}

          <input
            type="text"
            name="pin_code"
            placeholder="Pin Code"
            value={addr.pin_code}
            onChange={(e) => handleChange(index, e)}
            onBlur={() => handleBlur(index, "pin_code")}
          />
          {touched[index]?.pin_code && errors[index]?.pin_code && (
            <span className="error">{errors[index].pin_code}</span>
          )}

          {addresses.length > 1 && (
            <button className="remove-address-button" onClick={() => handleRemoveAddress(index)}>
              Remove
            </button>
          )}
        </div>
      ))}

      <button className="add-address-button" onClick={handleAddAddress}>
        Add Address
      </button>
    </div>
  );
};

export default AddressForm;














