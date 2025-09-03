import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import CustomerListPage from "./pages/CustomerListPage";
import CustomerDetailsPage from "./pages/CustomerDetailsPage";
import CustomerFormPage from "./pages/CustomerFormPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route → Customer List */}
        <Route path="/" element={<CustomerListPage />} />
        <Route exact path="/customers/:customerId" element={<CustomerDetailsPage />} />
        {/* Add New Customer */}
        <Route path="/customers/add" element={<CustomerFormPage />} />

        {/* Edit Existing Customer */}
        <Route path="/customers/edit/:customerId" element={<CustomerFormPage />} />
        {/* Customer Routes */}
      </Routes>  
    </Router>
  );
}

export default App;
