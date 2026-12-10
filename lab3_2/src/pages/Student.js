import React from "react";
import Header from "../components/Header";
import { Badge, Button, Card, Col, Form, Row } from "react-bootstrap";
import { useSearchParams, useNavigate } from "react-router-dom";
import students from "../data/student";
import xeoAvatar from "../data/Xèo.jpg";
function Student() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const keyword = searchParams.get("keyword") || "";
  const sort = searchParams.get("sort") || "";
  const major = searchParams.get("major") || "";

  function updateParams(updates) {
    const nextParams = Object.fromEntries(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value === "" || value === null || value === undefined) {
        delete nextParams[key];
      } else {
        nextParams[key] = value;
      }
    });

    setSearchParams(nextParams);
  }

  function keywordChangeHandler(e) {
    updateParams({ keyword: e.target.value });
  }

  function sortChangeHandler(e) {
    updateParams({ sort: e.target.value });
  }

  function majorChangeHandler(e) {
    updateParams({ major: e.target.value });
  }

  const majors = [...new Set(students.map((s) => s.major))];

  const filteredStudents = students
    .filter((s) => {
      const matchesKeyword = s.name
        .toLowerCase()
        .includes(keyword.toLowerCase());
      const matchesMajor = !major || s.major === major;
      return matchesKeyword && matchesMajor;
    })
    .sort((a, b) => {
      if (sort === "asc") return a.gpa - b.gpa;
      if (sort === "desc") return b.gpa - a.gpa;
      return 0;
    });
  //lấy số phân trang từ url
  const page = Math.max(Number(searchParams.get("page") || 1), 1);
  const pageSize = 3;
  const totalPages = Math.ceil(filteredStudents.length / pageSize);
  const currentPage = Math.min(page, totalPages);
  //lấy sản phẩm cho trang hiện tại
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedProducts = filteredStudents.slice(
    startIndex,
    startIndex + pageSize,
  );
  //hàm cập nhật url
  function updateParams(changes) {
    //sao chép các tham số của url hiện tại
    const nextParams = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) => {
      if (value === undefined || value === null) {
        nextParams.delete(key);
      } else {
        nextParams.set(key, value);
      }
    });
    setSearchParams(nextParams);
  }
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
          value={keyword}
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
        {filteredStudents.map((s) => (
          <Col key={s.id} md={4} lg={3}>
            <Card className="d-flex flex-column">
              <div className="d-flex flex-row">
                <Card.Img
                  src={xeoAvatar}
                  alt={s.name}
                  style={{
                    width: "110px",
                    objectFit: "cover",
                  }}
                />
                <Card.Body className="flex-grow-1">
                  <Card.Subtitle className="mb-1x">
                    {s.id}
                  </Card.Subtitle>
                  <Card.Title className="fs-6">{s.name}</Card.Title>
                  <div className="d-flex align-items-center justify-content-between mt-2">
                    <Badge bg="secondary">{s.major}</Badge>
                    <span>GPA: {s.gpa.toFixed(2)}</span>
                  </div>
                </Card.Body>
              </div>

              <div className="d-flex justify-content-center mt-3 mb-3">
                <Button
                  className="me-2 "
                  onClick={() => navigate(`/students/${s.id}`)}
                >
                  View Detail
                </Button>
                <Button
                >
                  Favorite
                </Button>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
      <div className="d-flex justify-content-center mt-3 mb-3">
        <button
          disabled={page === 1}
          onClick={() => updateParams({ page: Math.max(page - 1, 1) })}
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (pageNumber) => (
            <button
              key={pageNumber}
              disabled={pageNumber === page}
              onClick={() => goToPage(pageNumber)}
              style={{ fontWeight: pageNumber === page ? "bold" : "normal" }}
            >
              {pageNumber}
            </button>
          ),
        )}
        <button
          disabled={page === totalPages}
          onClick={() => updateParams({ page: Math.min(page + 1, totalPages) })}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Student;
