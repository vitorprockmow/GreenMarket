import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "../App";
import Admin from "../pages/Admin/Admin";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;