import React, { useState, useEffect } from "react";
import { Layout, Tabs, Input, Divider, Select } from "antd";
const { Sider } = Layout;
const { Option } = Select;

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

function PropertyBar({ chartData = {}, updateChartData, chartType }) {
  const [title, setTitle] = useState(chartData.title || "");
  const [legend, setLegend] = useState(
    Array.isArray(chartData.legend) ? chartData.legend.join(",") : ""
  );
  const [xAxis, setXAxis] = useState(
    Array.isArray(chartData.xAxis) ? chartData.xAxis.join(",") : ""
  );
  const [series, setSeries] = useState(
    (chartData.series || []).map((s) => s.data.join(",")).join(";")
  );
  const [toolboxFeature, setToolboxFeature] = useState(
    chartData.toolboxFeature || []
  );

  useEffect(() => {
    setTitle(chartData.title || "");
    setLegend(
      Array.isArray(chartData.legend) ? chartData.legend.join(",") : ""
    );
    setXAxis(Array.isArray(chartData.xAxis) ? chartData.xAxis.join(",") : "");
    setSeries((chartData.series || []).map((s) => s.data.join(",")).join(";"));
    setToolboxFeature(chartData.toolboxFeature || []);
  }, [chartData]);

  const handleUpdate = () => {
    updateChartData("title", title);
    updateChartData("legend", legend.split(","));
    updateChartData("xAxis", xAxis.split(","));
    updateChartData(
      "series",
      series.split(";").map((s, i) => ({
        ...chartData.series[i],
        data: s.split(",").map(Number),
      }))
    );
    updateChartData("toolboxFeature", toolboxFeature);
  };

  const renderCommonFields = () => (
    <>
      <Divider orientation="left" style={dividerStyle}>
        Title
      </Divider>
      <div style={inputContainerStyle}>
        <Input
          style={inputStyle}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleUpdate}
        />
      </div>
      <Divider orientation="left" style={dividerStyle}>
        Legend
      </Divider>
      <div style={inputContainerStyle}>
        <Input
          style={inputStyle}
          value={legend}
          onChange={(e) => setLegend(e.target.value)}
          onBlur={handleUpdate}
        />
      </div>
      <Divider orientation="left" style={dividerStyle}>
        X Axis
      </Divider>
      <div style={inputContainerStyle}>
        <Input
          style={inputStyle}
          value={xAxis}
          onChange={(e) => setXAxis(e.target.value)}
          onBlur={handleUpdate}
        />
      </div>
    </>
  );

  const renderLineBarFields = () => (
    <>
      <Divider orientation="left" style={dividerStyle}>
        Series Data
      </Divider>
      <div style={inputContainerStyle}>
        <Input
          style={inputStyle}
          value={series}
          onChange={(e) => setSeries(e.target.value)}
          onBlur={handleUpdate}
        />
      </div>
      <Divider orientation="left" style={dividerStyle}>
        Toolbox Feature
      </Divider>
      <div style={inputContainerStyle}>
        <Select
          mode="multiple"
          style={{ width: "100%" }}
          placeholder="Select features"
          value={toolboxFeature}
          onChange={(value) => setToolboxFeature(value)}
          onBlur={handleUpdate}
        >
          <Option value="saveAsImage">Save As Image</Option>
        </Select>
      </div>
    </>
  );

  const renderPieFields = () => (
    <>
      <Divider orientation="left" style={dividerStyle}>
        Series Data
      </Divider>
      <div style={inputContainerStyle}>
        <Input
          style={inputStyle}
          value={series}
          onChange={(e) => setSeries(e.target.value)}
          onBlur={handleUpdate}
        />
      </div>
    </>
  );

  const renderDataFields = () => {
    switch (chartType) {
      case "line":
      case "bar":
        return renderLineBarFields();
      case "pie":
        return renderPieFields();
      default:
        return null;
    }
  };

  return (
    <Sider width="300px" style={siderStyle}>
      <div style={headingStyle}>Property bar</div>
      <Tabs defaultActiveKey="format" tabBarStyle={tabBarStyle}>
        <Tabs.TabPane tab="Format" key="format">
          <div style={contentStyle}>{renderCommonFields()}</div>
        </Tabs.TabPane>
        {chartType !== "pie" && (
          <Tabs.TabPane tab="Data" key="data">
            <div style={contentStyle}>{renderDataFields()}</div>
          </Tabs.TabPane>
        )}
      </Tabs>
    </Sider>
  );
}

export default PropertyBar;
