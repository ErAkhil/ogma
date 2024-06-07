import React from "react";
import { Layout, Tabs, Input, Divider } from "antd";
const { Sider } = Layout;

const siderStyle = {
  backgroundColor: "#1F1F1F",
  color: "#fff",
  padding: "16px",
  height: "100vh",
  borderRight: "1px solid #444",
};

const tabBarStyle = {
  color: "#fff",
};

const contentStyle = {
  color: "#fff",
  marginTop: "16px",
};

const controlStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "8px",
  marginBottom: "8px",
  alignItems: "center",
};

const inputStyle = {
  backgroundColor: "#333",
  color: "#fff",
  border: "1px solid #555",
};

const headingStyle = {
  color: "#fff",
  fontSize: "16px",
  fontWeight: "bold",
  marginBottom: "16px",
};

const labelStyle = {
  color: "#fff",
  marginBottom: "4px",
};

const dividerStyle = {
  color: "white",
};

const inputContainerStyle = {
  marginBottom: "16px",
};

function PropertyBar({ x, y }) {
  const items = [
    {
      key: "1",
      label: "Format",
      children: (
        <div style={contentStyle}>
          <Divider orientation="left" style={dividerStyle}>
            Position
          </Divider>
          <div style={controlStyle}>
            <span style={labelStyle}>X</span>
            <Input style={inputStyle} value={x} />
            <span style={labelStyle}>Y</span>
            <Input style={inputStyle} value={y} />
          </div>
          <Divider orientation="left" style={dividerStyle}>
            Size
          </Divider>
          <div style={controlStyle}>
            <span style={labelStyle}>W</span>
            <Input style={inputStyle} defaultValue="0" />
            <span style={labelStyle}>H</span>
            <Input style={inputStyle} defaultValue="0" />
          </div>
        </div>
      ),
    },
    {
      key: "2",
      label: "Data",
      children: (
        <div style={contentStyle}>
          <div style={inputContainerStyle}>
            <div style={labelStyle}>Data Sources</div>
            <Input style={inputStyle} placeholder="Data Sources" />
          </div>
          <div style={inputContainerStyle}>
            <div style={labelStyle}>Data Set</div>
            <Input style={inputStyle} placeholder="Data Set" />
          </div>
          <div style={inputContainerStyle}>
            <div style={labelStyle}>Series Name</div>
            <Input style={inputStyle} placeholder="Series Name" />
          </div>
          <div style={inputContainerStyle}>
            <div style={labelStyle}>Classification</div>
            <Input style={inputStyle} placeholder="Classification" />
          </div>
          <div style={inputContainerStyle}>
            <div style={labelStyle}>Value</div>
            <Input style={inputStyle} placeholder="Value" />
          </div>
          <div style={inputContainerStyle}>
            <div style={labelStyle}>Summary Method</div>
            <Input style={inputStyle} placeholder="Summary Method" />
          </div>
        </div>
      ),
    },
  ];

  return (
    <Sider width="300px" style={siderStyle}>
      <div style={headingStyle}>Property bar</div>
      <Tabs defaultActiveKey="1" tabBarStyle={tabBarStyle} items={items} />
    </Sider>
  );
}

export default PropertyBar;
