import React, { useContext, useEffect, useState } from "react";
import { SessionContext } from "../../context/SessionContext";
import axios from "axios";
import { Table } from "antd";

const AdminPage = () => {
  const { session, logout } = useContext(SessionContext);
  const [registerData, setRegisterData] = useState([]);

  useEffect(() => {
    if (!session) {
      logout();
    }
  }, [session, logout]);

  useEffect(() => {
    axios.get("http://192.168.18.118:5000/users").then((response) => {
      setRegisterData(response.data.data);
    });
  }, []);

  const columns = [
    {
      title: "Full Name",
      dataIndex: "fullName",
      key: "fullName",
      fixed: "left",
    },
    {
      title: "Gender",
      dataIndex: "gender",
      key: "gender",
    },
    {
      title: "ID Number",
      dataIndex: "idNumber",
      key: "idNumber",
    },
    {
      title: "Date of Birth",
      dataIndex: "dob",
      key: "dob",
    },
    {
      title: "Age",
      dataIndex: "age",
      key: "age",
    },
    {
      title: "E-Mail",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Phone Number",
      dataIndex: "phoneNumber",
      key: "phoneNumber",
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "Route",
      dataIndex: "route",
      key: "route",
    },
    {
      title: "Voucher Code",
      dataIndex: "voucherCode",
      key: "voucherCode",
    },
    {
      title: "Community",
      dataIndex: "community",
      key: "community",
    },
    {
      title: "Vest Size",
      dataIndex: "vest",
      key: "vest",
    },
    {
      title: "Jersey Size",
      dataIndex: "jersey",
      key: "jersey",
    },
    {
      title: "Blood Type",
      dataIndex: "bloodType",
      key: "bloodType",
    },
    {
      title: "Emergency Name",
      dataIndex: "emergencyName",
      key: "emergencyName",
    },
    {
      title: "Emergency Number",
      dataIndex: "emergencyNumber",
      key: "emergencyNumber",
    },
  ];

  return (
    <div className="admin-page" style={{ padding: "20px 50px" }}>
      <h1>Welcome, Admin</h1>
      <Table dataSource={registerData} columns={columns} />
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default AdminPage;
