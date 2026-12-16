import { Routes, Route, Navigate } from "react-router-dom";
import { useApp } from "./context/AppContext";
import Header from "./components/Header";
import Protected from "./components/Protected";
import ServicesPage from "./pages/ServicesPage";
import AuthPage from "./pages/AuthPage";
import MyServicesPage from "./pages/MyServicesPage";
import ProfilePage from "./pages/ProfilePage";
import AdminPage from "./pages/AdminPage";

export default function App() {
  const { toast } = useApp();
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/services" replace />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route path="/my" element={<Protected><MyServicesPage /></Protected>} />
          <Route path="/profile" element={<Protected><ProfilePage /></Protected>} />
          <Route path="/admin" element={<Protected admin><AdminPage /></Protected>} />
          <Route path="*" element={<Navigate to="/services" replace />} />
        </Routes>
      </main>
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
