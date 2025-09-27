import React, { useState } from "react";
import axios from "axios";
import { Form, Button } from "react-bootstrap";
import { FaPlusCircle } from "react-icons/fa";

function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState({ amount: "", category: "", note: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/expense", form);
    setForm({ amount: "", category: "", note: "" });
    onAdd();
  };

  return (
    <Form onSubmit={handleSubmit} className="border p-3 rounded shadow-sm">
      <h4>Add Expense <FaPlusCircle /></h4>
      <Form.Group className="mb-2">
        <Form.Control name="amount" type="number" placeholder="Amount" value={form.amount} onChange={handleChange} required />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Control name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Control name="note" placeholder="Note (optional)" value={form.note} onChange={handleChange} />
      </Form.Group>
      <Button type="submit" variant="primary">Add</Button>
    </Form>
  );
}

export default ExpenseForm;
