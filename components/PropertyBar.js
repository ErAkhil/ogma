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

const dividerStyle = {
  color: "white",
};

const inputContainerStyle = {
  marginBottom: "16px",
};

function PropertyBar({ chartData, updateChartData, chartType, onQuerySelect }) {
  const [title, setTitle] = useState((chartData && chartData.title) || "");

  const [legend, setLegend] = useState(
    Array.isArray(chartData && chartData.legend)
      ? chartData.legend.join(",")
      : ""
  );
  const [xAxis, setXAxis] = useState(
    Array.isArray(chartData && chartData.xAxis) ? chartData.xAxis.join(",") : ""
  );
  const [yAxis, setYAxis] = useState(
    Array.isArray(chartData && chartData.yAxis) ? chartData.yAxis.join(",") : ""
  );
  const [series, setSeries] = useState(
    ((chartData && chartData.series) || [])
      .map((s) => s.data.join(","))
      .join(";")
  );
  const [toolboxFeature, setToolboxFeature] = useState(
    (chartData && chartData.toolboxFeature) || []
  );
  const [queriesData, setQueriesData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8000/getQueries");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const jsonData = await response.json();
        setQueriesData(jsonData);
      } catch (error) {
        console.error("Error fetching data:", error);
        // Handle error notification
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (chartData) {
      setTitle(chartData.title || "");
      setLegend(
        Array.isArray(chartData.legend) ? chartData.legend.join(",") : ""
      );
    }
    setXAxis(
      Array.isArray(chartData && chartData.xAxis)
        ? chartData.xAxis.join(",")
        : ""
    );
    setYAxis(
      Array.isArray(chartData && chartData.yAxis)
        ? chartData.yAxis.join(",")
        : ""
    );
    setSeries(
      ((chartData && chartData.series) || [])
        .map((s) => s.data.join(","))
        .join(";")
    );
    setToolboxFeature((chartData && chartData.toolboxFeature) || []);
  }, [chartData]);

  const handleUpdate = () => {
    //updateChartData("title", title);
    //updateChartData("legend", legend.split(","));
    let data = [];
    let xLen = xAxis ? xAxis.split(",").length : 0;
    let yLen = yAxis ? yAxis.split(",").length : 0;
    for (let i = 0; i < xLen || i < yLen; i++) {
      let x = xAxis.split(",")[i] ? xAxis.split(",")[i] : "";
      let y = yAxis.split(",")[i] ? yAxis.split(",")[i] : "";
      data.push({ label: x, value: y });
    }
    chartData["data"] = data;
    chartData["title"] = title;
    chartData["legend"] = legend.split(",");
    chartData["xAxis"] = xAxis;
    chartData["yAxis"] = yAxis;
    updateChartData(chartData);
    // updateChartData(
    //   "series",
    //   series.split(";").map((s, i) => ({
    //     ...chartData.series[i],
    //     data: s.split(",").map(Number),
    //   }))
    // );
    //updateChartData("toolboxFeature", toolboxFeature);
  };

  const handleQuerySelect = (value) => {
    const selectedQuery = queriesData.find((query) => query.key === value);
    if (selectedQuery) {
      // const updatedChartData = {
      //   ...chartData,
      //   data: selectedQuery.data,
      // };
      onQuerySelect(selectedQuery.data);
      updateChartData("queryData", selectedQuery.data);
      console.log(selectedQuery);
    }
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
      <Divider orientation="left" style={dividerStyle}>
        Y Axis
      </Divider>
      <div style={inputContainerStyle}>
        <Input
          style={inputStyle}
          value={yAxis}
          onChange={(e) => setYAxis(e.target.value)}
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
      {/* <Divider orientation="left" style={dividerStyle}>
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
      </div> */}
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
            <Divider orientation="left" style={dividerStyle}>
              Select Query
            </Divider>
            <Select
              style={{ width: "100%" }}
              placeholder="Select a query"
              onChange={handleQuerySelect}
            >
              {queriesData.map((query) => (
                <Option key={query.key} value={query.key}>
                  {query.name}
                </Option>
              ))}
            </Select>
          </Tabs.TabPane>
        )}
      </Tabs>
    </Sider>
  );
}

export default PropertyBar;
