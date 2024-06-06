import React from "react";
import { Layout, Tabs, Input, Divider } from "antd";
const { Sider } = Layout;
const { TabPane } = Tabs;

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

function PropertyBar() {
  return (
    <Sider width="300px" style={siderStyle}>
      <div style={headingStyle}>Property bar</div>
      <Tabs defaultActiveKey="1" tabBarStyle={tabBarStyle}>
        <TabPane tab="Format" key="1" style={{ color: "white" }}>
          <div style={contentStyle}>
            <Divider orientation="left" style={{ color: "white" }}>
              Position
            </Divider>
            <div style={controlStyle}>
              <span style={labelStyle}>X</span>
              <Input style={inputStyle} defaultValue="0" />
              <span style={labelStyle}>Y</span>
              <Input style={inputStyle} defaultValue="0" />
            </div>
            <Divider orientation="left" style={{ color: "white" }}>
              Size
            </Divider>
            <div style={controlStyle}>
              <span style={labelStyle}>W</span>
              <Input style={inputStyle} defaultValue="0" />
              <span style={labelStyle}>H</span>
              <Input style={inputStyle} defaultValue="0" />
            </div>
          </div>
        </TabPane>
        <TabPane tab="data" key="2">
          <div style={contentStyle}>
            <div style={{ marginBottom: "16px" }}>
              <div style={labelStyle}>Data Sources</div>
              <Input style={inputStyle} placeholder="Data Sources" />
            </div>
            <div style={{ marginBottom: "16px" }}>
              <div style={labelStyle}>Data Set</div>
              <Input style={inputStyle} placeholder="Data Set" />
            </div>
            <div style={{ marginBottom: "16px" }}>
              <div style={labelStyle}>Series Name</div>
              <Input style={inputStyle} placeholder="Series Name" />
            </div>
            <div style={{ marginBottom: "16px" }}>
              <div style={labelStyle}>Classification</div>
              <Input style={inputStyle} placeholder="Classification" />
            </div>
            <div style={{ marginBottom: "16px" }}>
              <div style={labelStyle}>Value</div>
              <Input style={inputStyle} placeholder="Value" />
            </div>
            <div style={{ marginBottom: "16px" }}>
              <div style={labelStyle}>Summary Method</div>
              <Input style={inputStyle} placeholder="Summary Method" />
            </div>
          </div>
        </TabPane>
      </Tabs>
    </Sider>
  );
}

export default PropertyBar;
