import React, { useState } from "react";
import { Layout, Input, Button, Row, Col, Menu } from "antd";
import * as echarts from "echarts";

const { Header, Sider, Content } = Layout;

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

const chartsData = {
  Bar: [
    {
      key: "basicBar",
      name: "Basic Bar",
      type: "Bar",
      data: [
        { label: "Mon", value: 120 },
        { label: "Tue", value: 200 },
        { label: "Wed", value: 150 },
        { label: "Thu", value: 80 },
        { label: "Fri", value: 70 },
        { label: "Sat", value: 110 },
        { label: "Sun", value: 130 },
      ],
    },
    {
      key: "styledBar",
      name: "Set Style of Single",
      type: "Bar",
      data: [
        { label: "Mon", value: 120 },
        { label: "Tue", value: 200 },
        { label: "Wed", value: 150 },
        { label: "Thu", value: 80 },
        { label: "Fri", value: 70 },
        { label: "Sat", value: 110 },
        { label: "Sun", value: 130 },
      ],
    },
  ],
  Line: [
    {
      key: "basicLine",
      name: "Basic Line",
      type: "Line",
      data: [150, 230, 224, 218, 135, 147, 260],
    },
    {
      key: "stackedLine",
      name: "Stacked Line",
      type: "Line",
      data: [120, 132, 101, 134, 90, 230, 210],
    },
  ],
  Pie: [
    {
      key: "basicPie",
      name: "Basic Pie",
      type: "Pie",
      data: [1048, 735, 580, 484, 300],
    },
    {
      key: "donutPie",
      name: "Donut Pie",
      type: "Pie",
      data: [1048, 735, 580, 484, 300],
    },
  ],
};

const renderChart = (type, data) => {
  const chartDom = document.createElement("div");
  chartDom.style.width = "100%";
  chartDom.style.height = "100%";
  const myChart = echarts.init(chartDom);

  let option;
  if (type === "Bar") {
    option = {
      xAxis: {
        type: "category",
        data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      },
      yAxis: { type: "value" },
      series: [{ data: data, type: "bar" }],
    };
  } else if (type === "Line") {
    option = {
      xAxis: {
        type: "category",
        data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      },
      yAxis: { type: "value" },
      series: [{ data: data, type: "line" }],
    };
  } else if (type === "Pie") {
    option = {
      series: [
        {
          type: "pie",
          radius: "50%",
          data: data.map((value, index) => ({
            value,
            name: `Data ${index + 1}`,
          })),
        },
      ],
    };
  }

  myChart.setOption(option);
  return chartDom;
};

const LayoutGrid = ({ setOption, setSelectedOption }) => {
  const [theme] = useState("dark");
  const [selectedCategory, setSelectedCategory] = useState("Bar");
  const [selectedItem, setSelectedItem] = useState(null);

  const handleMenuClick = (e) => {
    setSelectedCategory(e.keyPath[1]);
    const selectedChart = chartsData[e.keyPath[1]].find(
      (item) => item.key === e.key
    );
    setSelectedItem(selectedChart);
    setSelectedOption(selectedChart);
    setOption(selectedChart.data);
  };

  const renderGrid = () => {
    return chartsData[selectedCategory].map((item, index) => (
      <Col key={index} xs={24} sm={12} md={8} lg={6} className="gutter-row">
        <div
          style={item.key === selectedItem?.key ? selectedItemStyle : itemStyle}
          onClick={() => (
            setSelectedItem(item), setSelectedOption(item), setOption(item.data)
          )}
        >
          <div
            style={chartStyle}
            ref={(el) =>
              el && el.appendChild(renderChart(item.type, item.data))
            }
          ></div>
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
        >
          <Menu.SubMenu key="Bar" title="Bar Charts">
            {chartsData.Bar.map((item) => (
              <Menu.Item key={item.key}>{item.name}</Menu.Item>
            ))}
          </Menu.SubMenu>
          <Menu.SubMenu key="Line" title="Line Charts">
            {chartsData.Line.map((item) => (
              <Menu.Item key={item.key}>{item.name}</Menu.Item>
            ))}
          </Menu.SubMenu>
          <Menu.SubMenu key="Pie" title="Pie Charts">
            {chartsData.Pie.map((item) => (
              <Menu.Item key={item.key}>{item.name}</Menu.Item>
            ))}
          </Menu.SubMenu>
        </Menu>
      </Sider>
      <Layout>
        <Header style={headerStyle}>
          {selectedCategory === "Bar"
            ? "Bar Charts"
            : selectedCategory === "Line"
            ? "Line Charts"
            : "Pie Charts"}
        </Header>
        <Content style={contentStyle}>
          <Row gutter={[16, 16]}>{renderGrid()}</Row>
        </Content>
      </Layout>
    </Layout>
  );
};

export default LayoutGrid;
