import React, { useState } from "react";
import { Layout, Input, Button, Row, Col, Menu } from "antd";
import QueryData from "./QueryData";
import BarChart from "./echartsBar";

const { Header, Sider, Content, Footer } = Layout;

const headerStyle = {
  textAlign: "center",
  color: "#fff",
  height: 64,
  lineHeight: "64px",
  backgroundColor: "#1a1a1a",
};

const contentStyle = {
  textAlign: "center",
  minHeight: 120,
  padding: 24,
  color: "#fff",
  backgroundColor: "#333",
};

const siderStyle = {
  textAlign: "left",
  color: "#fff",
  backgroundColor: "#2a2a2a",
  padding: 24,
};

const layoutStyle = {
  borderRadius: 8,
  overflow: "hidden",
  width: "calc(100% - 48px)",
  maxWidth: "1200px",
  margin: "24px auto",
  backgroundColor: "#1a1a1a",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
};

const itemStyle = {
  width: "100%",
  height: "200px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#444",
  borderRadius: "8px",
  overflow: "hidden",
  color: "#fff",
  flexDirection: "column",
  margin: "8px 0",
  cursor: "pointer",
  border: "2px solid transparent",
};

const selectedItemStyle = {
  ...itemStyle,
  borderColor: "#1a73e8",
};

const chartStyle = {
  width: "100%",
  height: "100%",
};
const footerStyle = {
  textAlign: "center",
  color: "#fff",
  backgroundColor: "#1a1a1a",
};

const LayoutGrid = ({ responseData, setOption }) => {
  const [theme] = useState("dark");
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("Bar");

  const onSelectItem = (item) => {
    setSelectedItem(item);
    setSelectedCategory(item.type);
    setOption(item.data);
  };

  const handleMenuClick = (e) => {
    const selected = responseData.find((item) => item.key === e.key);
    onSelectItem(selected);
  };

  const renderContent = () => {
    if (!selectedItem) {
      return (
        <div style={contentStyle}>
          <h3 style={{ color: "#fff" }}>Select a visualization</h3>
        </div>
      );
    }

    return (
      <Content style={contentStyle}>
        <QueryData
          columns={[]} // Add your columns definition here if needed
          responseData={selectedItem.data}
          queryId={selectedItem.key}
          chartType={selectedItem.type}
        />
      </Content>
    );
  };

  const renderGrid = () => {
    return responseData
      .filter((item) => item.type === selectedCategory)
      .map((item, index) => (
        <Col key={index} xs={24} sm={12} md={8} lg={6} className="gutter-row">
          <div
            style={
              item.key === selectedItem?.key ? selectedItemStyle : itemStyle
            }
            onClick={() => onSelectItem(item)}
          >
            <div style={chartStyle}>
              {item.type === "Bar" && <BarChart data={item.data} />}
              {/* Add rendering logic for other chart types here */}
            </div>
            <div>{item.name}</div>
          </div>
        </Col>
      ));
  };

  return (
    <Layout style={layoutStyle}>
      <Sider width="30%" style={siderStyle}>
        <Row gutter={[16, 16]} align="middle" style={{ marginBottom: 16 }}>
          <Col span={16}>
            <Input
              placeholder="Search chart"
              style={{
                color: "#fff",
                backgroundColor: "#444",
                borderColor: "#666",
                width: "100%",
              }}
            />
          </Col>
          <Col span={8}>
            <Button
              type="primary"
              style={{
                backgroundColor: "#555",
                borderColor: "#666",
                width: "100%",
              }}
            >
              Search
            </Button>
          </Col>
        </Row>
        <Menu
          theme={theme}
          mode="inline"
          onClick={handleMenuClick}
          selectedKeys={[selectedItem?.key]}
          defaultOpenKeys={["Bar"]}
        >
          <Menu.ItemGroup key="Bar" title="Bar Charts">
            {responseData
              .filter((item) => item.type === "Bar")
              .map((item) => (
                <Menu.Item key={item.key}>{item.name}</Menu.Item>
              ))}
          </Menu.ItemGroup>
          <Menu.ItemGroup key="Line" title="Line Charts">
            {responseData
              .filter((item) => item.type === "Line")
              .map((item) => (
                <Menu.Item key={item.key}>{item.name}</Menu.Item>
              ))}
          </Menu.ItemGroup>
          <Menu.ItemGroup key="Pie" title="Pie Charts">
            {responseData
              .filter((item) => item.type === "Pie")
              .map((item) => (
                <Menu.Item key={item.key}>{item.name}</Menu.Item>
              ))}
          </Menu.ItemGroup>
        </Menu>
      </Sider>
      <Layout>
        <Header style={headerStyle}>
          {selectedItem ? selectedItem.name : "Chart Library"}
        </Header>
        <Content style={contentStyle}>
          <Row gutter={[16, 16]}>{renderGrid()}</Row>
        </Content>
        {/* <Footer style={footerStyle}>
          <Button type="text" style={{ color: "#fff" }}>
            Cancel
          </Button>
          <Button type="text" style={{ color: "#fff" }}>
            Sure
          </Button>
        </Footer> */}
      </Layout>
    </Layout>
  );
};

export default LayoutGrid;
