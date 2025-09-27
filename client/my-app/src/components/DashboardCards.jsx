import React from "react";
import { Card, Row, Col } from "react-bootstrap";
import { FaWallet, FaChartLine, FaMoneyBillWave } from "react-icons/fa";

function DashboardCards({ budget, prediction }) {
  const percentUsed = prediction ? Math.round((prediction.totalSpent / budget) * 100) : 0;

  return (
    <Row className="mb-4">
      <Col md={4}>
        <Card className="text-center shadow-sm">
          <Card.Body>
            <FaWallet size={30} className="text-success mb-2" />
            <Card.Title>Monthly Budget</Card.Title>
            <Card.Text>₹{budget}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="text-center shadow-sm">
          <Card.Body>
            <FaMoneyBillWave size={30} className="text-primary mb-2" />
            <Card.Title>Total Spent</Card.Title>
            <Card.Text>₹{prediction?.totalSpent}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="text-center shadow-sm">
          <Card.Body>
            <FaChartLine size={30} className="text-warning mb-2" />
            <Card.Title>Projected Spend</Card.Title>
            <Card.Text>₹{prediction?.projectedSpend?.toFixed(2)}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

export default DashboardCards;
