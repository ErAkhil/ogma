import React, { useState } from "react";
import { Flex, Layout, Input, Button, Row, Col, Menu, Image } from "antd";
import barImage from "../public/images/b328.jpg";
const items = [
  {
    key: "sub1",
    label: "Column chart",
    children: [
      {
        key: "1",
        label: "Clustered ct",
      },
      {
        key: "2",
        label: "Column chart",
      },
    ],
  },
  {
    key: "sub2",
    label: "Line chart",
    children: [
      {
        key: "5",
        label: "line 1",
      },
      {
        key: "6",
        label: "line 2",
      },
    ],
  },
  {
    key: "sub3",
    label: "Pie chart",
    children: [
      {
        key: "7",
        label: "Pie 1",
      },
      {
        key: "8",
        label: "Pie 2",
      },
    ],
  },
  {
    key: "sub4",
    label: "Bar chart",
    children: [
      {
        key: "9",
        label: "Bar 1",
      },
      {
        key: "10",
        label: "Bar 2",
      },
    ],
  },
];
const { Header, Footer, Sider, Content } = Layout;
const headerStyle = {
  textAlign: "center",
  color: "#fff",
  height: 64,
  paddingInline: 48,
  lineHeight: "64px",
  backgroundColor: "#4096ff",
};
const contentStyle = {
  textAlign: "center",
  minHeight: 120,
  lineHeight: "120px",
  color: "#fff",
  backgroundColor: "#0958d9",
};
const siderStyle = {
  textAlign: "center",
  lineHeight: "120px",
  color: "#fff",
  backgroundColor: "#1677ff",
};
const footerStyle = {
  textAlign: "center",
  color: "#fff",
  backgroundColor: "#4096ff",
};
const layoutStyle = {
  borderRadius: 8,
  overflow: "hidden",
  width: "calc(50% - 8px)",
  maxWidth: "calc(50% - 8px)",
};
const style = { background: "#0092ff", padding: "8px 0" };
const LayoutGrid = () => {
  const [theme, setTheme] = useState("dark");
  const [current, setCurrent] = useState("1");
  const onClick = (e) => {
    console.log("click ", e);
    setCurrent(e.key);
  };
  return (
    <Flex gap="middle" wrap>
      <Layout style={layoutStyle}>
        <Sider width="25%" style={siderStyle}>
          <Row>
            <Col span={10}>
              <Input placeholder="chart" />
            </Col>
            <Col span={10}>
              <Button type="primary">search</Button>
            </Col>
          </Row>
          <Menu
            theme={theme}
            onClick={onClick}
            style={{
              width: 256,
            }}
            defaultOpenKeys={["sub1"]}
            selectedKeys={[current]}
            mode="inline"
            items={items}
          />
        </Sider>
        <Layout>
          <Header style={headerStyle}>Chart library</Header>
          <Content style={contentStyle}>
            {" "}
            <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
              <Col className="gutter-row" span={6}>
                <div style={style}>
                  col-6
                  {/* <Image width={200} src={barImage} /> */}
                </div>
              </Col>
              <Col className="gutter-row" span={6}>
                <div style={style}>col-6</div>
              </Col>
              <Col className="gutter-row" span={6}>
                <div style={style}>Bar</div>
              </Col>
            </Row>
            <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
              <Col className="gutter-row" span={6}>
                <div style={style}>Bar</div>
              </Col>
              <Col className="gutter-row" span={6}>
                <div style={style}>Bar</div>
              </Col>
              <Col className="gutter-row" span={6}>
                <div style={style}>Bar</div>
              </Col>
            </Row>
            <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
              <Col className="gutter-row" span={6}>
                <div style={style}>Bar</div>
              </Col>
              <Col className="gutter-row" span={6}>
                <div style={style}>Bar</div>
              </Col>
              <Col className="gutter-row" span={6}>
                <div style={style}>Bar</div>
              </Col>
            </Row>
          </Content>
          <Footer style={footerStyle}>
            <Button type="text">Cancel</Button>
            <Button type="text">Sure</Button>
          </Footer>
        </Layout>
      </Layout>
    </Flex>
  );
};
export default LayoutGrid;
