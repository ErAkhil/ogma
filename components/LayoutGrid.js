import React, { useState } from "react";
import { Layout, Input, Button, Row, Col, Menu } from "antd";

const items = [
  {
    key: "sub1",
    label: "Column chart",
    children: [
      { key: "1", label: "Clustered ct" },
      { key: "2", label: "Column chart" },
    ],
  },
  {
    key: "sub2",
    label: "Line chart",
    children: [
      { key: "5", label: "line 1" },
      { key: "6", label: "line 2" },
    ],
  },
  {
    key: "sub3",
    label: "Pie chart",
    children: [
      { key: "7", label: "Pie 1" },
      { key: "8", label: "Pie 2" },
    ],
  },
  {
    key: "sub4",
    label: "Bar chart",
    children: [
      { key: "9", label: "Bar 1" },
      { key: "10", label: "Bar 2" },
    ],
  },
];

const { Header, Footer, Sider, Content } = Layout;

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

const footerStyle = {
  textAlign: "center",
  color: "#fff",
  backgroundColor: "#1a1a1a",
};

const layoutStyle = {
  borderRadius: 8,
  overflow: "hidden",
  width: "calc(100% - 48px)",
  maxWidth: "800px",
  margin: "24px auto",
  backgroundColor: "#1a1a1a",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
};

const style = {
  background: "#444",
  padding: "16px 0",
  color: "#fff",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontSize: "24px",
};

const LayoutGrid = () => {
  const [theme, setTheme] = useState("dark");
  const [current, setCurrent] = useState("1");
  const [openKeys, setOpenKeys] = useState(["sub1"]);
  const [selectedContent, setSelectedContent] = useState("Clustered ct");

  const onClick = (e) => {
    setCurrent(e.key);
    const selectedItem = items
      .flatMap((item) => item.children)
      .find((child) => child.key === e.key);
    setSelectedContent(selectedItem?.label || "Clustered ct");
  };

  const onOpenChange = (keys) => {
    setOpenKeys(keys.length ? [keys[keys.length - 1]] : []);
  };

  const renderContent = () => {
    const contentItems = Array(9).fill(selectedContent);

    return contentItems.map((content, index) => (
      <Col key={index} className="gutter-row" span={8}>
        <div style={style}>
          {content === "Clustered ct" && (
            <div>
              <img src="" alt="Bar Chart" />
            </div>
          )}
          {content === "Column chart" && (
            <div>
              <img src="" alt="Column Chart" />
            </div>
          )}
          {/* Add other conditions for different charts here */}
          {content}
        </div>
      </Col>
    ));
  };

  return (
    <Layout style={layoutStyle}>
      <Sider width="30%" style={siderStyle}>
        <Row gutter={[16, 16]} align="middle">
          <Col span={16}>
            <Input
              placeholder="chart"
              style={{
                color: "#fff",
                backgroundColor: "#444",
                borderColor: "#666",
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
          onClick={onClick}
          onOpenChange={onOpenChange}
          openKeys={openKeys}
          style={{ width: "100%", marginTop: 16 }}
          selectedKeys={[current]}
          mode="inline"
          items={items}
        />
      </Sider>
      <Layout>
        <Header style={headerStyle}>Chart Library</Header>
        <Content style={contentStyle}>
          <Row gutter={[16, 16]}>{renderContent()}</Row>
        </Content>
        <Footer style={footerStyle}>
          <Button type="text" style={{ color: "#fff" }}>
            Cancel
          </Button>
          <Button type="text" style={{ color: "#fff" }}>
            Sure
          </Button>
        </Footer>
      </Layout>
    </Layout>
  );
};

export default LayoutGrid;
