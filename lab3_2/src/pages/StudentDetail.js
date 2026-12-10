import React from "react";
import Header from "../components/Header";
import xeoAvatar from "../data/Xèo.jpg";
import { Badge, Button, Card, Col, Row, Table } from "react-bootstrap";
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

        <Row className="align-items-center g-4">
          <Col md={6} className="text-center">
            <img
              src={student.avatar || xeoAvatar}
              alt={student.name}
              className="rounded shadow-sm"
              style={{
                width: "100%",
                maxWidth: "400px",
                height: "400px",
                objectFit: "cover",
              }}
            />
          </Col>

          <Col md={6}>
            <Table bordered hover className="mb-4 w-50">
              <tbody>
                <tr>
                  <th>ID</th>
                  <td>{student.id}</td>
                </tr>
                <tr>
                  <th>Student Name</th>
                  <td>{student.name}</td>
                </tr>
                <tr>
                  <th>Major</th>
                  <td>{student.major}</td>
                </tr>
                <tr>
                  <th>GPA</th>
                  <td>{student.gpa}</td>
                </tr>
              </tbody>
            </Table>

            <div>
              <Button variant="primary" onClick={() => navigate("/students")}>
                Back to students list
              </Button>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
}

export default StudentDetail;
