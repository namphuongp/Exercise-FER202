import React, { useState, useEffect } from "react";
import axios from "axios";
import { Card, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:9999";

function Create() {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [salary, setSalary] = useState("");
  const [gender, setGender] = useState("Male");
  const [birthDate, setBirthDate] = useState("");
  const [depId, setDepId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/departments`);
        setDepartments(res.data);
        if (res.data.length > 0) {
          setDepId(Number(res.data[0].id));
        }
      } catch (err) {
        console.error("Lỗi tải danh sách phòng ban:", err);
        setError("Không tải được danh sách phòng ban.");
      }
    };

    fetchDepartments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !lastName.trim() ||
      !firstName.trim() ||
      !salary ||
      !birthDate ||
      !depId
    ) {
      setError("Vui lòng nhập đầy đủ các trường bắt buộc.");
      return;
    }

    const newEmployee = {
      empName: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      },
      empSalary: Number(salary),
      empGender: gender,
      empBirthdate: birthDate,
      depId: Number(depId),
      supervisorId: null,
      dependents: [],
    };

    try {
      setSubmitting(true);
      setError(null);
      const response = await axios.post(`${BASE_URL}/employees`, newEmployee);
      navigate("/", { state: { createdEmployee: response.data } });
    } catch (err) {
      console.error("Lỗi khi tạo nhân viên:", err);
      setError("Không thể lưu nhân viên mới.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="mx-auto mt-4" style={{ maxWidth: "480px" }}>
      <Card.Text as="h5" className="text-center mt-3">Create New Employee</Card.Text>
      <Card.Body>
        {error && (
          <Alert variant="danger" onClose={() => setError(null)} dismissible>
            {error}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="empLastName">
            <Form.Label>Last Name</Form.Label>
            <Form.Control
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="empFirstName">
            <Form.Label>First Name</Form.Label>
            <Form.Control
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="empSalary">
            <Form.Label>Salary</Form.Label>
            <Form.Control
              type="number"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              min="0"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="empGender">
            <Form.Label>Gender</Form.Label>
            <Form.Select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3" controlId="empBirthDate">
            <Form.Label>Birthdate</Form.Label>
            <Form.Control
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="empDepartment">
            <Form.Label>Department</Form.Label>
            <Form.Select
              value={depId}
              onChange={(e) => setDepId(e.target.value)}
              required
            >
              {departments.map((dep) => (
                <option key={dep.id} value={dep.id}>
                  {dep.depName}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <div className="d-flex justify-content-end gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate("/")}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {submitting ? "Saving..." : "Save"}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default Create;