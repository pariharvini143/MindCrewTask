// import React from "react";
// import { ListGroup, Badge, Card } from "react-bootstrap";
// import { FaReceipt, FaCalendarAlt, FaTag, FaStickyNote } from "react-icons/fa";

// function ExpenseList({ expenses }) {
//   if (!expenses.length) {
//     return (
//       <Card className="mt-4 shadow-sm text-center p-4">
//         <Card.Body>
//           <FaReceipt size={30} className="text-muted mb-2" />
//           <Card.Text className="text-muted">No expenses added yet.</Card.Text>
//         </Card.Body>
//       </Card>
//     );
//   }

//   return (
//     <Card className="mt-4 shadow-sm">
//       <Card.Body>
//         <Card.Title className="mb-3">
//           <FaReceipt className="me-2" />
//           <span className="fw-bold">Your Expenses</span>
//         </Card.Title>
//         <ListGroup variant="flush">
//           {expenses.map((e) => (
//             <ListGroup.Item key={e._id} className="d-flex justify-content-between align-items-center">
//               <div>
//                 <h6 className="mb-1">₹{e.amount}</h6>
//                 <small className="text-muted">
//                   <FaTag className="me-1" />
//                   {e.category} • <FaCalendarAlt className="me-1" />
//                   {new Date(e.date).toLocaleDateString()}
//                 </small>
//                 {e.note && (
//                   <div className="text-muted mt-1">
//                     <FaStickyNote className="me-1" />
//                     {e.note}
//                   </div>
//                 )}
//               </div>
//               <Badge bg="secondary">#{e.category}</Badge>
//             </ListGroup.Item>
//           ))}
//         </ListGroup>
//       </Card.Body>
//     </Card>
//   );
// }

// export default ExpenseList;



import React, { useState } from "react";
import axios from "axios";
import { ListGroup, Badge, Card, Button, Row, Col, Modal } from "react-bootstrap";
import { FaReceipt, FaCalendarAlt, FaTag, FaStickyNote, FaTrashAlt } from "react-icons/fa";

function ExpenseList({ expenses, onClear }) {
  const [showModal, setShowModal] = useState(false);

  const handleClearAll = async () => {
    try {
      await axios.delete("http://localhost:5000/api/clear-all");
      onClear(); // Refresh from parent
      setShowModal(false);
    } catch (err) {
      console.error("Clear failed:", err.message);
    }
  };

  if (!expenses.length) {
    return (
      <Card className="mt-4 shadow-sm text-center p-4">
        <Card.Body>
          <FaReceipt size={30} className="text-muted mb-2" />
          <Card.Text className="text-muted">No expenses added yet.</Card.Text>
        </Card.Body>
      </Card>
    );
  }

  return (
    <>
      <Card className="mt-4 shadow-sm">
        <Card.Body>
          <Row className="align-items-center mb-3">
            <Col>
              <Card.Title>
                <FaReceipt className="me-2" />
                <span className="fw-bold">Your Expenses</span>
              </Card.Title>
            </Col>
            <Col xs="auto">
              <Button variant="outline-danger" size="sm" onClick={() => setShowModal(true)}>
                <FaTrashAlt className="me-1" />
                Clear All
              </Button>
            </Col>
          </Row>

          <ListGroup variant="flush">
            {expenses.map((e) => (
              <ListGroup.Item key={e._id} className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="mb-1">₹{e.amount}</h6>
                  <small className="text-muted">
                    <FaTag className="me-1" />
                    {e.category} • <FaCalendarAlt className="me-1" />
                    {new Date(e.date).toLocaleDateString()}
                  </small>
                  {e.note && (
                    <div className="text-muted mt-1">
                      <FaStickyNote className="me-1" />
                      {e.note}
                    </div>
                  )}
                </div>
                <Badge bg="secondary">#{e.category}</Badge>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Card.Body>
      </Card>

      {/* 🔔 Confirmation Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Clear</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>all expenses and budget data</strong>? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleClearAll}>
            Yes, Clear All
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default ExpenseList;
