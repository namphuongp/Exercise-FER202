import React from "react";
import Header from "../components/Header";
import { Badge, Button, Card, Col, Form, Row } from "react-bootstrap";
import { useSearchParams, useNavigate } from "react-router-dom";
import students from "../data/student";
import xeoAvatar from "../data/Xèo.jpg";

function Student() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const name = searchParams.get("name") || "";
  const sort = searchParams.get("sort") || "";
  const major = searchParams.get("major") || "";

  // Hàm cập nhật URL params 
  function updateParams(updates) {
    const nextParams = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value === "" || value === null || value === undefined) {
        nextParams.delete(key);
      } else {
        nextParams.set(key, value);
      }
    });

    setSearchParams(nextParams);
  }

  function keywordChangeHandler(e) {
    updateParams({ name: e.target.value, page: 1 });
  }

  function sortChangeHandler(e) {
    updateParams({ sort: e.target.value, page: 1 });
  }

  function majorChangeHandler(e) {
    updateParams({ major: e.target.value, page: 1 });
  }

  const majors = [...new Set(students.map((s) => s.major))];

  const filteredStudents = students
    .filter((s) => {
      const matchesKeyword = s.name
        .toLowerCase()
        .includes(name.toLowerCase());
      const matchesMajor = !major || s.major === major;
      return matchesKeyword && matchesMajor;
    })
    .sort((a, b) => {
      if (sort === "asc") return a.gpa - b.gpa;
      if (sort === "desc") return b.gpa - a.gpa;
      return 0;
    });

  // Cấu hình phân trang: 8 item / trang
  const page = Math.max(Number(searchParams.get("page") || 1), 1);
  const pageSize = 8;
  const totalPages = Math.max(Math.ceil(filteredStudents.length / pageSize), 1);
  const currentPage = Math.min(page, totalPages);

  // Cắt mảng lấy đúng 8 sinh viên cho trang hiện tại
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedStudents = filteredStudents.slice(
    startIndex,
    startIndex + pageSize
  );

  function goToPage(newPage) {
    updateParams({ page: newPage });
  }

  return (
    <div>
      <Header />
      <div className="d-flex flex-wrap align-items-center ms-5 mt-3 gap-3">
        <Form.Control
          type="text"
          placeholder="Search by name..."
          style={{ maxWidth: "500px" }}
          value={name}
          onChange={keywordChangeHandler}
        />

        <Form.Select
          style={{ width: "auto" }}
          value={major}
          onChange={majorChangeHandler}
        >
          <option value="">All Majors</option>
          {majors.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </Form.Select>

        <Form.Select
          style={{ width: "auto" }}
          value={sort}
          onChange={sortChangeHandler}
        >
          <option value="">Mặc định</option>
          <option value="asc">GPA thấp đến cao</option>
          <option value="desc">GPA cao đến thấp</option>
        </Form.Select>

        <div>Total: {filteredStudents.length}</div>
      </div>

      <Row className="mx-4 mt-4 g-3">
        {paginatedStudents.map((s) => (
          <Col key={s.id} md={4} lg={3}>
            <Card className="d-flex flex-column">
              <div className="d-flex flex-row">
                <Card.Img
                  src={xeoAvatar}
                  alt={s.name}
                  style={{
                    marginTop: "20px",
                    width: "110px",
                    height: "110px",
                    objectFit: "cover",
                   borderRadius: "50%",
                   border: "2px solid #ccc"
                  }}
                />
                <Card.Body>
                  <Card.Subtitle className="mt-2 mb-3">{s.id}</Card.Subtitle>
                  <Card.Title>{s.name}</Card.Title>
                  <div className="d-flex align-items-center justify-content-between mt-4">
                    <Badge bg="primary">{s.major}</Badge>
                    <span>GPA: {s.gpa}</span>
                  </div>
                </Card.Body>
              </div>

              <div className="d-flex justify-content-center mt-3 mb-3">
                <Button
                  className="me-2 btn btn-outline"
                  onClick={() => navigate(`/students/${s.id}`)}
                >
                  View Detail
                </Button>
                <Button variant="outline-danger">Favorite</Button>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Thanh phân trang */}
      {filteredStudents.length > 0 && (
        <div className="d-flex justify-content-center gap-2 mt-4 mb-4">
          <Button
            variant="outline-secondary"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => goToPage(Math.max(currentPage - 1, 1))}
          >
            Previous
          </Button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (pageNumber) => (
              <Button
                key={pageNumber}
                variant={
                  pageNumber === currentPage ? "primary" : "outline-primary"
                }
                size="sm"
                onClick={() => goToPage(pageNumber)}
              >
                {pageNumber}
              </Button>
            )
          )}

          <Button
            variant="outline-secondary"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => goToPage(Math.min(currentPage + 1, totalPages))}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}

export default Student;