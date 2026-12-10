import React from "react";
import Header from "../components/Header";
import { Button, Card, CardTitle, Col, Row } from "react-bootstrap";
import student from "../data/student";
import { useNavigate } from "react-router-dom";
function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <Header></Header>
      <h2 className="text-center mt-3">
        <b>Student Management System</b>
      </h2>
      <p className="text-center mt-2">
        Manage and explore student infomation easily
      </p>
      <Row className="d-flex justify-content-center">
        <Col md={3} style={{ width: "300px" }}>
          <Card>
            <Card.Text>Total Students</Card.Text>
            <CardTitle>{student.length}</CardTitle>
          </Card>
        </Col>
        <Col md={3} style={{ width: "300px" }}>
          <Card>
            <Card.Text>SE</Card.Text>
            <CardTitle>
              {student.filter((s) => s.major === "SE").length}
            </CardTitle>
          </Card>
        </Col>
        <Col md={3} style={{ width: "300px" }}>
          <Card>
            <Card.Text>BA</Card.Text>
            <CardTitle>
              {student.filter((s) => s.major === "BA").length}
            </CardTitle>
          </Card>
        </Col>
        <Col md={3} style={{ width: "300px" }}>
          <Card>
            <Card.Text>MC</Card.Text>
            <CardTitle>
              {student.filter((s) => s.major === "MC").length}
            </CardTitle>
          </Card>
        </Col>
      </Row>
      <div className="d-flex justify-content-center mt-5">
        <Button onClick={() => navigate("/students")}>View Student List</Button>
      </div>
    </div>
  );
}

export default Home;
