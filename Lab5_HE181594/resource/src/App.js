import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Create from "./pages/Create";
import Edit from "./pages/Edit";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employee/create" element={<Create />} />
        <Route path="/employee/edit/:id" element={<Edit />} />
        {/* <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/invalid-url" element={<NotFound />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
