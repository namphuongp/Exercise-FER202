import React from "react";
import Header from "../components/Header";
import xeoAvatar from "../data/Xèo.jpg";
import { Badge, Button, Card, Col, Row } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import students from "../data/student";

function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <div>
        <Header />
        <div className="container mt-5 text-center">
          <h3>Không tìm thấy sinh viên có mã: {id}</h3>
          <Button
            className="mt-3"
            variant="primary"
            onClick={() => navigate("/students")}
          >
            Quay lại danh sách
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div>
        <h2 className="text-center mb-4">Student Detail Information</h2>

        <Row className="align-items-center">
          <Col md={6} className="text-center">
            <img
              src={xeoAvatar}
              alt="abc"
              style={{
                width: "400px",
                height: "400px",
              }}
            />
          </Col>

          <Col md={6}>
            <div>
              <div className="mb-3">
                <strong>Student ID: </strong>
                {student.id}
              </div>
              <div className="mb-3">
                <strong>Student name: </strong>
                {student.name}
              </div>
              <div className="mb-3">
                <strong>Major: </strong>
                {student.major}
              </div>

              <div className="mb-4">
                <strong>GPA: </strong>
                <span>{student.gpa}</span>
              </div>

              <div className="">
                <Button onClick={() => navigate("/students")}>
                  Go back to Student List
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
}

export default StudentDetail;
