import React from "react";
import Header from "../components/Header";
import { Badge, Card, Col, Form, Row } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import students from "../data/student";

function Student() {
  const [searchParams, setSearchParams] = useSearchParams();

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
          <Col key={s.id} md={3}>
            <Card>
              <Card.Body>
                <Card.Subtitle className="mb-1 text-muted">
                  {s.id}
                </Card.Subtitle>
                <Card.Title>{s.name}</Card.Title>
                <div className="d-flex align-items-center justify-content-between mt-2">
                  <Badge bg="secondary">{s.major}</Badge>
                  <span>GPA: {s.gpa.toFixed(2)}</span>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Student;
