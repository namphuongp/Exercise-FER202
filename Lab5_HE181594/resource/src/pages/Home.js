import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header";
import { Col, Row, Form, Table, Button, Badge } from "react-bootstrap";

const BASE_URL = "http://localhost:9999";

export default function Home() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepart, setSelectedDepart] = useState([]);
  const [error, setError] = useState(null);

  const fetchList = async () => {
    try {
      setError(null);

      const [empRes, depRes, proRes, workRes] = await Promise.all([
        axios.get(`${BASE_URL}/employees`),
        axios.get(`${BASE_URL}/departments`),
        axios.get(`${BASE_URL}/projects`),
        axios.get(`${BASE_URL}/workons`),
      ]);

      setEmployees(empRes.data);
      setDepartments(depRes.data);
      setProjects(proRes.data);
      setWorkons(workRes.data);
    } catch (err) {
      console.error("Lỗi khi tải dữ liệu:", err);
      setError("Không thể tải dữ liệu từ json-server.");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const handleAddEmployee = async (newEmployee) => {
    try {
      const response = await axios.post(`${BASE_URL}/employees`, newEmployee);
      setEmployees((prev) => [...prev, response.data]);
      return response.data;
    } catch (err) {
      console.error("Lỗi khi thêm nhân viên:", err);
    }
  };

  const handleDepartChange = (depId) => {
    const numericId = Number(depId);
    setSelectedDepart((prev) =>
      prev.includes(numericId)
        ? prev.filter((id) => id !== numericId)
        : [...prev, numericId],
    );
  };

  const getDepartmentName = (depId) => {
    const found = departments.find((d) => Number(d.id) === Number(depId));
    return found.depName;
  };

  const getEmployeeProjects = (empId) => {
    const empWorkons = workons.filter((w) => Number(w.empId) === Number(empId));

    return empWorkons.map((w) => {
      const pro = projects.find((p) => Number(p.id) === Number(w.proId));
      return {
        workId: w.id,
        proName: pro ? pro.proName : `Project #${w.proId}`,
        workHours: Number(w.workHours) || 0,
      };
    });
  };

  const filteredList = employees
    .filter((emp) => {
      const fullName =
        `${emp.empName?.lastName || ""} ${emp.empName?.firstName || ""}`.toLowerCase();
      const matchText =
        !searchTerm.trim() ||
        fullName.includes(searchTerm.trim().toLowerCase());

      const matchDepart =
        selectedDepart.length === 0 ||
        selectedDepart.includes(Number(emp.depId));

      return matchText && matchDepart;
    })
    .sort((a, b) => Number(b.empSalary) - Number(a.empSalary));

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa nhân viên này?")) {
      try {
        await axios.delete(`${BASE_URL}/employees/${id}`);
        setEmployees((prev) =>
          prev.filter((emp) => String(emp.id) !== String(id)),
        );
      } catch (err) {
        console.error("Lỗi khi xóa nhân viên:", err);
      }
    }
  };

  if (error) return <div>{error}</div>;

  return (
    <div>
      <Header />
      <Row>
        <Col md={3}>
          <div
            className="d-flex justify-content-between mt-3 bg-dark text-white"
            style={{
              padding: "10px",
              marginLeft: "100px",
              border: "1px solid",
            }}
          >
            Departments Filter
          </div>
          <div className="mt-2" style={{ marginLeft: "100px" }}>
            {departments.map((dep) => {
              const depIdNum = Number(dep.id);
              return (
                <div key={dep.id} className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id={`dep-${dep.id}`}
                    checked={selectedDepart.includes(depIdNum)}
                    onChange={() => handleDepartChange(depIdNum)}
                  />
                  <label className="form-check-label" htmlFor={`dep-${dep.id}`}>
                    {dep.depName}
                  </label>
                </div>
              );
            })}
          </div>
        </Col>

        <Col md={9} className="mt-3">
          <h2>Employee Directory</h2>
          <div className="mt-3">
            <Form.Control
              type="text"
              placeholder="Search by name..."
              style={{ maxWidth: "500px" }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="me-3 mt-3">
            <Table bordered hover striped>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Full Name</th>
                  <th>Salary</th>
                  <th>Department</th>
                  <th>Dependents</th>
                  <th>Participating Projects (Total Hours)</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredList.map((e) => {
                  const empProjects = getEmployeeProjects(e.id);
                //   const totalHours = empProjects.reduce(
                //     (sum, item) => sum + item.workHours,
                //     0,
                //   );

                  return (
                    <tr key={e.id}>
                      <td>{e.id}</td>
                      <td>
                        {e.empName?.lastName} {e.empName?.firstName}
                      </td>
                      <td>{Number(e.empSalary).toLocaleString("vi-VN")} VNĐ</td>
                      <td>{getDepartmentName(e.depId)}</td>
                      <td>
                        <Badge>{e.dependents?.length || 0}</Badge>
                      </td>
                      <td>
                        {empProjects.length > 0 ? (
                          <div>
                            {empProjects.map((p) => (
                              <div key={p.workId}>
                                {p.proName} ({p.workHours}h)
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span>No Project</span>
                        )}
                      </td>
                      <td>
                        <Button size="sm" className="me-1">
                          Detail
                        </Button>
                        <Button size="sm" variant="warning" className="me-1">
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => handleDelete(e.id)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </div>
        </Col>
      </Row>
    </div>
  );
}
