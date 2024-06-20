import React, { useState } from "react";
import { Layout } from "antd";
import PropertyBar from "../PropertyBar";
import Chart from "./Chart";

const { Content } = Layout;

const initialData = {
  title: "Stacked Line",
  legend: ["Email", "Union Ads", "Video Ads", "Direct", "Search Engine"],
  xAxis: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  series: [
    {
      name: "Email",
      type: "line",
      stack: "Total",
      data: [120, 132, 101, 134, 90, 230, 210],
    },
    {
      name: "Union Ads",
      type: "line",
      stack: "Total",
      data: [220, 182, 191, 234, 290, 330, 310],
    },
    {
      name: "Video Ads",
      type: "line",
      stack: "Total",
      data: [150, 232, 201, 154, 190, 330, 410],
    },
    {
      name: "Direct",
      type: "line",
      stack: "Total",
      data: [320, 332, 301, 334, 390, 330, 320],
    },
    {
      name: "Search Engine",
      type: "line",
      stack: "Total",
      data: [820, 932, 901, 934, 1290, 1330, 1320],
    },
  ],
};

function ChartDash() {
  const [chartData, setChartData] = useState(initialData);
  const [chartType, setChartType] = useState("line");

  const updateChartData = (key, value) => {
    setChartData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const handleChartTypeChange = (type) => {
    setChartType(type);
    // Update chart data based on the selected chart type
    if (type === "bar") {
      setChartData({
        xAxis: {
          type: "category",
          data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            data: [
              120,
              {
                value: 200,
                itemStyle: {
                  color: "#a90000",
                },
              },
              150,
              80,
              70,
              110,
              130,
            ],
            type: "bar",
          },
        ],
      });
    } else if (type === "pie") {
      setChartData({
        tooltip: {
          trigger: "item",
        },
        legend: {
          top: "5%",
          left: "center",
        },
        series: [
          {
            name: "Access From",
            type: "pie",
            radius: ["40%", "70%"],
            center: ["50%", "70%"],
            startAngle: 180,
            endAngle: 360,
            data: [
              { value: 1048, name: "Search Engine" },
              { value: 735, name: "Direct" },
              { value: 580, name: "Email" },
              { value: 484, name: "Union Ads" },
              { value: 300, name: "Video Ads" },
            ],
          },
        ],
      });
    }
  };

  return (
    <Layout style={{ height: "100vh" }}>
      {/* <PropertyBar
        chartData={chartData}
        updateChartData={updateChartData}
        chartType={chartType}
      /> */}
      <Layout>
        <Content style={{ padding: "16px" }}>
          <button onClick={() => handleChartTypeChange("line")}>
            Line Chart
          </button>
          <button onClick={() => handleChartTypeChange("bar")}>
            Bar Chart
          </button>
          <button onClick={() => handleChartTypeChange("pie")}>
            Pie Chart
          </button>
          <Chart chartData={chartData} chartType={chartType} />
        </Content>
      </Layout>
    </Layout>
  );
}

export default ChartDash;
