import React from "react";
import { MenuOutlined } from "@ant-design/icons";
import logo from "../../src/assets/locallegend_logo.png";
import logo_mobile from "../../src/assets/logo_mobile.png";
import { Dropdown, Layout, Menu } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
const { Header } = Layout;

const menuItems = [
  {
    key: "/",
    label: "Home",
  },
  {
    key: "/about-us",
    label: "About Us",
  },
  {
    key: "/event",
    label: "Event",
    children: [
      {
        key: "main-event",
        label: "Main Event",
      },
      {
        key: "rules-regulation",
        label: "Rules & Regulation",
      },
      {
        key: "faq",
        label: "FAQ",
      },
    ],
  },
  {
    key: "/journal",
    label: "Journal",
  },
  {
    key: "/travel-info",
    label: "Travel Info",
  },
];

export const MobileHeader = (isMobile) => {
  const navigate = useNavigate();

  const renderMenuItems = (items) => {
    return items.map((item) => {
      if (item.children) {
        return (
          <Menu.SubMenu key={item.key} title={item.label}>
            {renderMenuItems(item.children)} {/* Recursively render children */}
          </Menu.SubMenu>
        );
      } else {
        return (
          <Menu.Item key={item.key} onClick={() => navigate(item.key)}>
            {item.label}
          </Menu.Item>
        );
      }
    });
  };
  return (
    <>
      <Header
        key={isMobile}
        className="header"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1,
          width: "100%",
          display: "flex",
          justifyContent: "space-between", // Distribute space between logo and menu
          alignItems: "center",
          backgroundColor: "#0050b1",
        }}
      >
        <div style={{ marginLeft: "10px" }}>
          <img
            src={logo_mobile} // Your logo file path here
            alt="Local Legend Logo"
            style={{
              height: "50px",
              padding: "0",
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => navigate("/")}
          />
        </div>
        {/* <div
            className="btn-register-small"
            onClick={() => navigate("/register")} // Direct navigation
          >
            Register
          </div> */}
        <Dropdown
          trigger={["click"]} // Open on click
          overlay={<Menu>{renderMenuItems(menuItems)}</Menu>}
        >
          <div
            onClick={(e) => e.preventDefault()}
            style={{ marginRight: "20px" }}
          >
            <MenuOutlined />
          </div>
        </Dropdown>
      </Header>
    </>
  );
};

export const DesktopHeader = (isMobile) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (e) => {
    navigate(e.key);
  };

  return (
    <>
      <Header
        key={isMobile}
        className="header"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1,
          width: "100%",
          display: "flex",
          justifyContent: "space-between", // Distribute space between logo and menu
          alignItems: "center",
          backgroundColor: "#0050b1",
          padding: "0 50px",
        }}
      >
        <div>
          <img
            src={logo} // Your logo file path here
            alt="Local Legend Logo"
            style={{
              height: "40px",
              padding: "5px",
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => navigate("/")}
          />
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <Menu
            theme="dark"
            mode="horizontal"
            key={isMobile}
            defaultSelectedKeys={[location.pathname]}
            items={menuItems}
            onClick={handleClick}
            style={{
              background: "#0050b1",
              color: "white",
              flexWrap: "nowrap", // Allow wrapping of menu items if needed
              overflow: "auto", // Prevent overflow
            }}
          />
        </div>
        <div
          className="btn-register-small"
          onClick={() => navigate("/register")} // Direct navigation
        >
          Register
        </div>
      </Header>
    </>
  );
};
