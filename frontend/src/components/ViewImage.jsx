import React from "react";
import { Modal } from "antd";

const ModalImage = ({ title, image, open, onOk, onCancel, width }) => (
  <div>
    <Modal
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      title={title}
      width={width || "900px"} // Allow dynamic width if passed as a prop
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <img
        src={image}
        alt={title}
        style={{ width: "100%", height: "auto" }} // Scale the image
      />
    </Modal>
  </div>
);
export default ModalImage;
