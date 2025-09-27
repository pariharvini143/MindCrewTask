import React, { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import BudgetForm from "./components/BudgetForm";
import PredictionBox from "./components/PredictionBox";
import ExpenseList from "./components/ExpenseList";
import axios from "axios";
import { Container, Row, Col, Button } from "react-bootstrap";
import DashboardCards from "./components/DashboardCards";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [prediction, setPrediction] = useState(null);

  const fetchExpenses = async () => {
    const res = await axios.get("http://localhost:5000/api/expenses");
    setExpenses(res.data);
  };

  const fetchPrediction = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/predict?month=Sep 2025");
    setPrediction(res.data);
  } catch (err) {
    if (err.response?.status === 404) {
      console.warn("No budget found for Sep 2025");
      setPrediction(null);
    } else {
      console.error("Prediction fetch failed:", err.message);
    }
  }
};


  useEffect(() => {
    fetchExpenses();
    fetchPrediction();
  }, []);

 



  return (
    <Container fluid className="min-vh-100 bg-light py-4">
      <h1 className="text-center mb-4"> BudgetBuddy</h1>
      <Row>
        <Col md={6}><ExpenseForm onAdd={fetchExpenses} /></Col>
        <Col md={6}><BudgetForm onSet={fetchPrediction} /></Col>
      </Row>
      <PredictionBox data={prediction} />
<ExpenseList expenses={expenses} onClear={() => {
  setExpenses([]);
  setPrediction(null);
}} />
       

      <DashboardCards budget={prediction?.monthlyBudget || 0} prediction={prediction} />
    </Container>
  );
}

export default App;
