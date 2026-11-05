import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Form, Button, Table } from "react-bootstrap";

function Subject({ user, onLogout }) {
  const API = "http://localhost:9000/subjects";
  const [subjects, setSubjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const loadSubjects = async () => {
    try {
      const res = await axios.get(API);
      setSubjects(res.data);
    } catch (err) {
      console.error("Lỗi khi tải danh sách môn học:", err);
    }
  };

  useEffect(() => {
    loadSubjects();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    if (onLogout) onLogout();
    navigate("/login");
  };

  const filteredSubjects = subjects.filter((item) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    const matchName = item.name?.toLowerCase().includes(term);
    const matchId = String(item.id || "").toLowerCase().includes(term);
    const matchCode = item.code?.toLowerCase().includes(term);
    return matchName || matchId || matchCode;
  });

  return (
    <Container className="mt-4">
      <Form className="mb-3">
        <Form.Group>
          <Form.Control
            type="text"
            value={`Xin chào ${user?.name || user?.email || "Sinh viên"} (${user?.role || "student"})`}
            readOnly
          />
        </Form.Group>
      </Form>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Danh sách môn học</h2>
        <Button variant="danger" onClick={handleLogout}>
          Logout
        </Button>
      </div>

      <Form className="mb-3">
        <Form.Group>
          <Form.Control
            type="text"
            placeholder="Tìm kiếm môn học..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Form.Group>
      </Form>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Mã môn</th>
            <th>Tên môn học</th>
            <th>Số lượng câu hỏi</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {filteredSubjects.length > 0 ? (
            filteredSubjects.map((item) => (
              <tr key={item.id}>
                <td>{item.code || item.id}</td>
                <td>{item.name}</td>
                <td>{item.questionsCount ?? item.questions?.length ?? 0}</td>
                <td>
                  <Button
                    variant="primary"
                    size="sm"
                    className="me-3"
                    onClick={() => navigate(`/questions/${item.id}`)}
                  >
                    Truy cập bộ câu hỏi
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                  >
                    Thông tin
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center text-muted">
                Không tìm thấy môn học nào.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
}

export default Subject;