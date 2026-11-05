import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Table, Button, Badge, Card } from "react-bootstrap";

function Question() {
  const navigate = useNavigate();
  const { id } = useParams();
  const API_QUESTIONS = "http://localhost:9000/questions";
  const API_SUBJECTS = "http://localhost:9000/subjects";

  const [questions, setQuestions] = useState([]);
  const [subjectName, setSubjectName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const subRes = await axios
          .get(`${API_SUBJECTS}/${id}`)
          .catch(() => null);
        if (subRes && subRes.data) {
          setSubjectName(subRes.data.name || subRes.data.title || "");
        }

        const qRes = await axios.get(`${API_QUESTIONS}?subjectId=${id}`);
        setQuestions(qRes.data);
      } catch (err) {
        console.error("Lỗi khi tải dữ liệu câu hỏi:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleDelete = async (questionId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa câu hỏi này?")) {
      try {
        await axios.delete(`${API_QUESTIONS}/${questionId}`);
        setQuestions(questions.filter((q) => q.id !== questionId));
      } catch (err) {
        console.error("Lỗi khi xóa câu hỏi:", err);
      }
    }
  };

  return (
    <Container className="mt-4">
        <div>
          <h2>
            Bộ câu hỏi môn:{subjectName} ({id})
          </h2>
        </div>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <p>Tổng số câu hỏi: {questions.length}</p>
          <div>
            <Button variant="success" className="me-2">
              + Thêm câu hỏi mới
            </Button>
            <Button variant="secondary" onClick={() => navigate("/subjects")}>
              Quay lại danh sách môn
            </Button>
          </div>
        </div>
        {loading ? (
          <p>Đang tải dữ liệu...</p>
        ) : (
          <Table striped bordered hover responsive className="mt-3">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th >Nội dung câu hỏi</th>
                <th >Các đáp án</th>
                <th >Đáp án đúng</th>
                <th style={{ width: "15%" }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {questions.length > 0 ? (
                questions.map((q, index) => (
                  <tr key={q.id}>
                    <td>{index + 1}</td>
                    <td>{q.content || q.title || q.questionText}</td>
                    <td>
                      <ul className="mb-0 ps-3">
                        {q.options && Array.isArray(q.options) ? (
                          q.options.map((opt, optIndex) => (
                            <li key={optIndex}>{opt}</li>
                          ))
                        ) : (
                          <span className="text-muted">
                            Chưa có danh sách đáp án
                          </span>
                        )}
                      </ul>
                    </td>
                    <td>
                      <Badge bg="success">
                        {typeof q.correctAnswer === "number" && q.options
                          ? q.options[q.correctAnswer]
                          : q.correctAnswer || q.answer}
                      </Badge>
                    </td>
                    <td>
                      <Button
                        variant="warning"
                        size="sm"
                        className="me-2"
                        onClick={() =>
                          navigate(`/questions/${id}/edit/${q.id}`)
                        }
                      >
                        Sửa
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(q.id)}
                      >
                        Xóa
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">
                    Chưa có câu hỏi nào trong môn học này.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        )}
    </Container>
  );
}

export default Question;
