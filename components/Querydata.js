import React, { useState } from "react";
import { Select, Switch } from "antd";
import TabularDataContainer from "./Table";
import BarChart from "../components/echartsBar";
import styles from "../styles/Home.module.css";

const { Option } = Select;

const QueryData = ({ columns, responseData }) => {
  const [showSecond, setShowSecond] = useState(false);
  const [xAxis, setXAxis] = useState(null);
  const [yAxis, setYAxis] = useState(null);

  const barData = responseData.map((item) => {
    return {
      label: item[xAxis],
      value: item[yAxis],
    };
  });

  const handleSwitchChange = (checked) => {
    setShowSecond(checked);
  };

  const handleXAxisChange = (value) => {
    setXAxis(value);
  };

  const handleYAxisChange = (value) => {
    setYAxis(value);
  };

  return (
    <div>
      <div className={styles.switchContainer}>
        <Switch
          className={styles.customSwitch}
          checked={showSecond}
          onChange={handleSwitchChange}
          trackPadding={10}
          style={{ color: "white" }}
        />
        <p style={{ color: "white" }}>Visualization</p>
      </div>
      <br />
      {showSecond ? (
        <div>
          <Select
            style={{ width: 200 }}
            placeholder="Select X-Axis"
            onChange={handleXAxisChange}
            value={xAxis}
          >
            {Object.keys(responseData[0] || {}).map((key) => (
              <Option key={key} value={key}>
                {key}
              </Option>
            ))}
          </Select>
          <Select
            style={{ width: 200 }}
            placeholder="Select Y-Axis"
            onChange={handleYAxisChange}
            value={yAxis}
          >
            {Object.keys(responseData[0] || {}).map((key) => (
              <Option key={key} value={key}>
                {key}
              </Option>
            ))}
          </Select>
        </div>
      ) : (
        ""
      )}
      <br />
      {showSecond ? (
        <BarChart data={barData} />
      ) : (
        <TabularDataContainer columns={columns} dataSource={responseData} />
      )}
    </div>
  );
};

export default QueryData;
