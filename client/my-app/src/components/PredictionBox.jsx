import React from "react";
import { Card, Row, Col, Badge } from "react-bootstrap";
import { FaExclamationTriangle, FaCheckCircle, FaChartLine, FaMoneyBillWave, FaCalendarAlt } from "react-icons/fa";

function PredictionBox({ data }) {
  if (!data) return null;

  const isOverspending = data.projectedSpend > data.monthlyBudget;
  const variant = isOverspending ? "danger" : "success";
  const icon = isOverspending ? <FaExclamationTriangle className="text-danger me-2" /> : <FaCheckCircle className="text-success me-2" />;

  return (
    <Card className="mt-4 shadow-sm">
      <Card.Body>
        <Card.Title className="mb-3">
          {icon}
          <span className="fw-bold">Prediction Overview</span>
        </Card.Title>

        <Row className="mb-3 text-center">
          <Col>
            <FaMoneyBillWave className="text-primary mb-1" />
            <h6>Total Spent</h6>
            <Badge bg="primary">₹{data.totalSpent}</Badge>
          </Col>
          <Col>
            <FaChartLine className="text-warning mb-1" />
            <h6>Avg Daily Spend</h6>
            <Badge bg="warning" text="dark">₹{data.avgDailySpend.toFixed(2)}</Badge>
          </Col>
          <Col>
            <FaCalendarAlt className="text-info mb-1" />
            <h6>Projected Spend</h6>
            <Badge bg="info">₹{data.projectedSpend.toFixed(2)}</Badge>
          </Col>
        </Row>

        <Card.Text className={`fw-bold text-${variant}`}>
          {icon} {data.warning}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default PredictionBox;
