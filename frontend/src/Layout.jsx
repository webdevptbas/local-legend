import React, { useContext, useEffect, useState } from "react";
import { Layout, Menu, FloatButton, Dropdown, Button } from "antd";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import "../src/Layout.css";
import Home from "./pages/Home";
import About from "./pages/About";
import MainEvent from "./pages/event/MainEvent";
import RulesRegulation from "./pages/event/RulesRegulation";
import Journal from "./pages/Journal";
import TravelInfo from "./pages/TravelInfo";
import FAQ from "./pages/event/FAQ";
import { FormOutlined } from "@ant-design/icons";
import Register from "./pages/event/Register";
import ScrollToTop from "./components/ScrollToTop";
import AdminPage from "./pages/admin/Admin";
import AdminLogin from "./pages/admin/AdminLogin";
import { SessionContext } from "./context/SessionContext";
import LayoutFooter from "./layout/Footer.jsx";
import { DesktopHeader, MobileHeader } from "./layout/Header";
const { Content } = Layout;

const App = () => {
  const navigate = useNavigate();
  const { session } = useContext(SessionContext);
  const [isMobile, setIsMobile] = useState(
    window.matchMedia("(max-width: 480px)").matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 480px)");

    const handleMediaChange = (e) => setIsMobile(e.matches);

    mediaQuery.addEventListener("change", handleMediaChange);

    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  return (
    <Layout key={isMobile}>
      {isMobile ? (
        //MOBILE HEADER LAYOUT
        <MobileHeader isMobile={isMobile} />
      ) : (
        //DESKTOP HEADER LAYOUT
        <DesktopHeader isMobile={isMobile} />
      )}
      <Content
        className="content"
        style={{
          minHeight: isMobile ? "80vh" : "100vh",
          background: "#ffffff",
        }}
      >
        <div>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/main-event" element={<MainEvent />} />
            <Route path="/rules-regulation" element={<RulesRegulation />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/travel-info" element={<TravelInfo />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={session ? <AdminPage /> : <AdminLogin />}
            />
          </Routes>
        </div>
        <FloatButton.Group shape="circle">
          {isMobile && (
            <FloatButton
              icon={<FormOutlined />}
              tooltip={<div>Register</div>}
              shape="square"
              style={{ insetInlineEnd: 24 }}
              onClick={() => navigate("/register")}
            />
          )}
          <FloatButton.BackTop shape="square" />
        </FloatButton.Group>
      </Content>
      <LayoutFooter />
    </Layout>
  );
};
export default App;
