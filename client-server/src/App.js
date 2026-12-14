import { useEffect, useState } from "react";
import { Table, Button } from "react-bootstrap";
import axios from "axios";

const API = "http://localhost:9999/employees";
const EMPTY = {
  firstName: "",
  lastName: "",
  empSalary: "",
};

function App() {
  const [employees, setEmployees] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");

  const loadEmployee = async () => {
    try {
      const res = await axios.get(API);
      setEmployees(res.data);
    } catch (err) {
      setApiError("Không tải được dữ liệu. Hãy chạy JSON Server");
      console.error(err);
    }
  };

  useEffect(() => {
    loadEmployee();
  }, []);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.firstName.trim()) {
      newErrors.firstName = "Vui lòng nhập họ.";
    }
    if (!form.lastName.trim()) {
      newErrors.lastName = "Vui lòng nhập tên.";
    }
    if (!form.empSalary) {
      newErrors.empSalary = "Vui lòng nhập lương.";
    } else if (Number(form.empSalary) <= 0) {
      newErrors.empSalary = "Lương phải lớn hơn 0.";
    }

    return newErrors;
  };

  const save = async (e) => {
    e.preventDefault();
    setApiError("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      empName: {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
      },
      empSalary: Number(form.empSalary),
    };

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, { ...payload, id: editId });
      } else {
        await axios.post(API, payload);
      }
      await loadEmployee();
      reset();
    } catch (err) {
      setApiError(editId ? "Lỗi update." : "Lỗi thêm.");
      console.error(err);
    }
  };

  const startEdit = (emp) => {
    setEditId(emp.id);
    setForm({
      firstName: emp.empName?.firstName || "",
      lastName: emp.empName?.lastName || "",
      empSalary: emp.empSalary || "",
    });
    setErrors({});
    setApiError("");
  };

  const deleteRow = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xoá?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      await loadEmployee();
    } catch (err) {
      setApiError("Lỗi khi xoá.");
      console.error(err);
    }
  };

  const reset = () => {
    setForm(EMPTY);
    setEditId(null);
    setErrors({});
    setApiError("");
  };

  return (
    <div className="App container mt-4">
      <h1>Quản lý nhân viên</h1>

      <form
        onSubmit={save}
        className="d-flex gap-2 mt-4 mb-4 align-items-start"
      >
        <div className="flex-fill">
          <input
            type="text"
            name="firstName"
            placeholder="Họ"
            value={form.firstName}
            onChange={change}
            className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
          />
          {errors.firstName && (
            <div className="invalid-feedback">{errors.firstName}</div>
          )}
        </div>

        <div className="flex-fill">
          <input
            type="text"
            name="lastName"
            placeholder="Tên"
            value={form.lastName}
            onChange={change}
            className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
          />
          {errors.lastName && (
            <div className="invalid-feedback">{errors.lastName}</div>
          )}
        </div>

        <div className="flex-fill">
          <input
            type="number"
            name="empSalary"
            placeholder="Lương"
            value={form.empSalary}
            onChange={change}
            className={`form-control ${errors.empSalary ? "is-invalid" : ""}`}
          />
          {errors.empSalary && (
            <div className="invalid-feedback">{errors.empSalary}</div>
          )}
        </div>

        <Button type="submit" variant={editId ? "warning" : "primary"}>
          {editId ? "Sửa" : "Thêm"}
        </Button>
        {editId && (
          <Button type="button" variant="secondary" onClick={reset}>
            Cancel
          </Button>
        )}
      </form>
      {apiError && <p className="text-danger">{apiError}</p>}
      <h2 className="mt-3 mb-3">Danh sách nhân viên (GET)</h2>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Họ tên</th>
            <th>Lương</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>
                {employee.empName
                  ? `${employee.empName.firstName} ${employee.empName.lastName}`
                  : ""}
              </td>
              <td>{Number(employee.empSalary).toLocaleString("vi-VN")} đ</td>
              <td className="d-flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => startEdit(employee)}
                >
                  Sửa
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteRow(employee.id)}
                >
                  Xoá
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <div>Tổng số nhân viên: {employees.length}</div>
    </div>
  );
}

export default App;
