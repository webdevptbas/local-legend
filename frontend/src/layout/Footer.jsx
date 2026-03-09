import React from "react";
import {
  InstagramOutlined,
  MailOutlined,
  WhatsAppOutlined,
  YoutubeOutlined,
} from "@ant-design/icons";
import { Layout } from "antd";
import logoBlue from "../../src/assets/locallegend_blue.png";

const { Footer } = Layout;

const LayoutFooter = () => {
  return (
    <>
      <Footer
        style={{
          textAlign: "center",
          background: "#f1f1f1",
          color: "#252525",
          minHeight: "auto",
        }}
      >
        <div className="footer">
          <div className="logo">
            <img
              src={logoBlue} // Your logo file path here
              alt="Logo"
              style={{
                height: "81px",
                display: "flex",
                alignItems: "center",
              }}
            />
          </div>
          <div
            className="social-media"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            <a
              href="https://www.instagram.com/locallegend.id"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div style={{ fontSize: "14px" }}>
                @locallegend.id
                <InstagramOutlined style={{ marginLeft: "6px" }} />
              </div>
            </a>
            <a
              href="https://www.youtube.com/@LocalLegendIndonesia"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div style={{ fontSize: "14px", marginTop: "3px" }}>
                Local Legend Indonesia
                <YoutubeOutlined style={{ marginLeft: "6px" }} />
              </div>
            </a>
            <a
              href="mailto:info@locallegend.id"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                style={{
                  fontSize: "14px",
                  marginTop: "3px",
                  marginBottom: "3px",
                }}
              >
                info@locallegend.id
                <MailOutlined style={{ marginLeft: "6px" }} />
              </div>
            </a>
            <a
              href="https://wa.me/6285934242481?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20Local%20Legend"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div style={{ fontSize: "14px" }}>
                +62 859-3424-2481
                <WhatsAppOutlined style={{ marginLeft: "6px" }} />
              </div>
            </a>
          </div>
        </div>
      </Footer>
    </>
  );
};

export default LayoutFooter;
