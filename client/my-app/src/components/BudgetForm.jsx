import React, { useState } from "react";
import axios from "axios";
import { Form, Button } from "react-bootstrap";
import { FaWallet } from "react-icons/fa";

function BudgetForm({ onSet }) {
  const [budget, setBudget] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/budget", {
      monthlyBudget: budget,
      month: "Sep 2025",
    });
    setBudget("");
    onSet();
  };

  return (
    <Form onSubmit={handleSubmit} className="border p-3 rounded shadow-sm">
      <h4>Set Budget <FaWallet /></h4>
      <Form.Group className="mb-2">
        <Form.Control type="number" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="₹ Monthly Budget" required />
      </Form.Group>
      <Button type="submit" variant="success">Set</Button>
    </Form>
  );
}

export default BudgetForm;


