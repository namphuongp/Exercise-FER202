import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./Login"
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/invalid-url" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
