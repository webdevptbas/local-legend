import React from "react";
import { Table } from "antd";

const columns = [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Age",
    dataIndex: "age",
    key: "age",
  },
  {
    title: "Age of Birth",
    dataIndex: "ageOfBirth",
    key: "ageOfBirth",
  },
];

const TableComponent = ({ title, tableData }) => (
  <div>
    <div className="table-title">{title}</div>
    <Table columns={columns} dataSource={tableData} pagination={false} />
  </div>
);

export default TableComponent;
