import { Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import PopLayout from "./layouts/POPLayout";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/admin/DashboardPage";
import ProductManagePage from "./pages/admin/ProductManagePage";
import WorkOrderPage from "./pages/admin/WorkOrderPage";
import OperationPanelPage from "./pages/pop/OperationPanelPage";
import WorkerLoginPage from "./pages/pop/WorkerLoginPage";
import PopScreen from "./pages/pop/PopScreen";
import AdminMainPage from "./pages/admin/AdminMainPage";

function App() {
  return (
    <Routes>
      {/* 1. 관리자용 (사이드바 있음) */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="test" element={<AdminMainPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="product" element={<ProductManagePage />} />
        <Route path="work-order" element={<WorkOrderPage />} />
      </Route>
      {/* 2. 현장용 (풀스크린, 큰 버튼) */}
      <Route path="/pop" element={<PopScreen />}>
        <Route path="login" element={<WorkerLoginPage />} />
        <Route path="operation" element={<OperationPanelPage />} />
        {/* <Route path="screen" element={<PopScreen />} /> */}
      </Route>
      {/* 기본 리다이렉트 */}
      <Route path="*" element={<LoginPage />} />
    </Routes>
  );
}

export default App;
