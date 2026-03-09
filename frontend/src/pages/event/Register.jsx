import React, { useEffect, useState } from "react";
import { Form, Input, Button, DatePicker, Select, Radio, Upload } from "antd";
import "./Register.css";
import { PlusOutlined } from "@ant-design/icons";
import ModalImage from "../../components/ViewImage";
import vestSize from "../../assets/VEST LOCAL LEGEND 2024.jpeg";
import jerseySize from "../../assets/jersey chart.jpg";
import axios from "axios";

const { Option } = Select;

const Register = () => {
  const [form] = Form.useForm();
  const [isMobile, setIsMobile] = useState(
    window.matchMedia("(max-width: 480px)").matches
  );
  const [vestModal, setVestModal] = useState(false);
  const [jerseyModal, setJerseyModal] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 480px)");

    const handleMediaChange = (e) => setIsMobile(e.matches);

    mediaQuery.addEventListener("change", handleMediaChange);

    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  const onFinish = async (values) => {
    try {
      console.log("Form values before transformation:", values);

      // Transforming date format if required
      const formattedValues = {
        ...values,
        dob: values.dob ? values.dob.format("YYYY-MM-DD") : null, // Formatting DatePicker value
      };

      console.log("Formatted form values:", formattedValues);

      // Sending POST request to the backend
      const response = await axios.post(
        "http://192.168.18.118:5000/register",
        formattedValues
      );

      // Checking response status
      if (response.status === 200) {
        alert("Registration successful!");
        form.resetFields(); // Resetting the form after successful submission
      } else {
        console.error("Unexpected response:", response);
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error during registration:", error);

      // Displaying a user-friendly error message
      if (error.response && error.response.data) {
        alert(`Registration failed: ${error.response.data.message}`);
      } else {
        alert(
          "An unexpected error occurred. Please check your connection and try again."
        );
      }
    }
  };

  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  return (
    <div className="register-layout">
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <div className="form-container">
          <div className="column-1">
            <div className="section-title" style={{ marginBottom: "20px" }}>
              Participant Information
            </div>
            {/* full name */}
            <Form.Item
              label="Full Name (According to ID Card)"
              name="fullName"
              rules={[
                { required: true, message: "Please enter your full name" },
              ]}
            >
              <Input placeholder="Enter your full name" />
            </Form.Item>
            {/* gender */}
            <Form.Item
              label="Gender"
              name="gender"
              rules={[{ required: true, message: "Please select your gender" }]}
            >
              <Select placeholder="Select gender">
                <Option value="male">Male</Option>
                <Option value="female">Female</Option>
              </Select>
            </Form.Item>
            {/* id number */}
            <Form.Item
              label="ID Number (KTP/PASSPORT)"
              name="idNumber"
              rules={[
                { required: true, message: "Please enter your ID number" },
              ]}
            >
              <Input placeholder="Enter your ID Number" />
            </Form.Item>

            {/* dob */}
            <Form.Item
              label="Date of Birth"
              name="dob"
              rules={[
                {
                  required: true,
                  message: "Please select your date of birth",
                },
              ]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
            {/* specific age */}
            <Form.Item
              label="Age on June 28, 2025"
              name="age"
              rules={[{ required: true, message: "Please enter your age" }]}
            >
              <Input placeholder="Enter your ID Number" />
            </Form.Item>

            {/* email */}
            <Form.Item
              label="Email"
              name="email"
              rules={[
                {
                  required: true,
                  message: "Please enter your email",
                  type: "email",
                },
              ]}
            >
              <Input placeholder="Enter your email" />
            </Form.Item>

            {/* phone number */}
            <Form.Item
              label="Phone Number"
              name="phoneNumber"
              rules={[
                { required: true, message: "Please enter your phone number" },
              ]}
            >
              <Input placeholder="Enter your phone number" />
            </Form.Item>
            {/* full name */}
            <Form.Item
              label="Domicile Address"
              name="address"
              rules={[
                {
                  required: true,
                  message: "Please enter your domicile address",
                },
              ]}
            >
              <Input placeholder="Enter your domicile address" />
            </Form.Item>

            <hr style={{ marginTop: "50px" }} />
            <div className="section-title" style={{ marginBottom: "20px" }}>
              Route and Cyclist Information
            </div>

            {/* route */}
            <Form.Item
              label="Route"
              name="route"
              rules={[{ required: true, message: "Please select your route" }]}
            >
              <Select placeholder="Select route">
                <Option value="Long route">Long Route</Option>
                <Option value="Short route">Short Route</Option>
              </Select>
            </Form.Item>
            {/* kode voucher */}
            <Form.Item
              label="Voucher Code"
              name="voucherCode"
              rules={[{ required: false }]}
            >
              <Input placeholder="Enter your Voucher code" />
            </Form.Item>
            {/* cycling community */}
            <Form.Item
              label="Cycling Community"
              name="community"
              rules={[
                {
                  required: true,
                  message: "Please enter your Cycling community",
                },
              ]}
            >
              <Input placeholder="Enter your Cycling community" />
            </Form.Item>
          </div>

          <div className="column-2">
            {isMobile && <hr style={{ marginTop: "20px" }} />}
            <div className="section-title" style={{ marginBottom: "20px" }}>
              Size Chart and Emergency
            </div>
            {/* vest size */}
            <ModalImage
              title={"Vest Size"}
              image={vestSize}
              open={vestModal}
              onCancel={() => setVestModal(false)}
              onOk={() => setVestModal(false)}
            />
            <div className="modal-show-btn" onClick={() => setVestModal(true)}>
              Show vest size chart
            </div>
            <Form.Item
              label="Vest Size"
              name="vest"
              rules={[{ required: true, message: "Please select your vest" }]}
            >
              <Radio.Group>
                <Radio value="xs">XS</Radio>
                <Radio value="s">S</Radio>
                <Radio value="m">M</Radio>
                <Radio value="l">L</Radio>
                <Radio value="xl">XL</Radio>
                <Radio value="xxl">XXL</Radio>
              </Radio.Group>
            </Form.Item>
            {/* jersey size */}
            <ModalImage
              title={"Jersey Size"}
              image={jerseySize}
              open={jerseyModal}
              onCancel={() => setJerseyModal(false)}
              onOk={() => setJerseyModal(false)}
            />
            <div
              className="modal-show-btn"
              onClick={() => setJerseyModal(true)}
            >
              Show jersey size chart
            </div>
            <Form.Item
              label="Jersey Size"
              name="jersey"
              rules={[{ required: true, message: "Please select your jersey" }]}
            >
              <Radio.Group>
                <Radio value="xxs">XXS</Radio>
                <Radio value="xs">XS</Radio>
                <Radio value="s">S</Radio>
                <Radio value="m">M</Radio>
                <Radio value="l">L</Radio>
                <Radio value="xl">XL</Radio>
                <Radio value="xxl">XXL</Radio>
              </Radio.Group>
            </Form.Item>
            {/* blood type */}
            <Form.Item
              label="Blood Type"
              name="bloodType"
              rules={[
                { required: true, message: "Please enter your blood type" },
              ]}
            >
              <Input placeholder="Enter your blood type" />
            </Form.Item>
            {/* emergency name */}
            <Form.Item
              label="Emergency Name"
              name="emergencyName"
              rules={[
                {
                  required: true,
                  message: "Please enter emergency contact name",
                },
              ]}
            >
              <Input placeholder="Enter emergency contact name" />
            </Form.Item>
            {/* emergency contact */}
            <Form.Item
              label="Emergency Contact Number"
              name="emergencyNumber"
              rules={[
                {
                  required: true,
                  message: "Please enter emergency contact number",
                },
              ]}
            >
              <Input placeholder="Enter emergency contact number" />
            </Form.Item>
            {/* upload ktp */}
            {/* <Form.Item
          label="Upload Identity Card (KTP) or Passport"
          valuePropName="fileList"
          getValueFromEvent={normFile}
        >
          <Upload action="/upload.do" listType="picture-card">
            <button
              style={{
                border: 0,
                background: "none",
              }}
              type="button"
            >
              <PlusOutlined />
              <div
                style={{
                  marginTop: 8,
                }}
              >
                Upload
              </div>
            </button>
          </Upload>
        </Form.Item> */}
            {/* <hr style={{ marginTop: "50px" }} />
            <div className="section-title" style={{ marginBottom: "20px" }}>
              Payment
            </div>
            payment
            <Form.Item
              label="Payment"
              name="payment"
              rules={[
                { required: true, message: "Have you already transfer yet?" },
              ]}
            >
              <Select placeholder="Select payment">
                <Option value="paid">Paid</Option>
                <Option value="not yet paid">Not yet paid</Option>
              </Select>
            </Form.Item>
            upload payment
            <Form.Item
              label="Upload Proof of Payment"
              valuePropName="fileList"
              getValueFromEvent={normFile}
            >
              <Upload action="/upload.do" listType="picture-card">
                <button
                  style={{
                    border: 0,
                    background: "none",
                  }}
                  type="button"
                >
                  <PlusOutlined />
                  <div
                    style={{
                      marginTop: 8,
                    }}
                  >
                    Upload
                  </div>
                </button>
              </Upload>
            </Form.Item> */}
          </div>
        </div>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Register
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Register;
