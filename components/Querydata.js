import React, { useState } from "react";
import { Flex, Switch } from "antd";
import TabularDataContainer from "./Table";
// import BarChart from "./Bar";
import BarChart from "../components/echartsBar";
import styles from "../styles/Home.module.css";

const QueryData = ({ columns, responseData }) => {
  const [showSecond, setShowSecond] = useState(false);
  const [xAxis, setXAxis] = useState("date");
  const [yAxis, setYAxis] = useState("reviewer_id");

  const barData = responseData.map((item) => {
    const obj = {
      label: item[xAxis],
      value: item[yAxis],
    };

    return obj;
  });

  const handleSwitchChange = (checked) => {
    setShowSecond(checked);
  };

  return (
    <div>
      <div className={styles.switchContainer}>
        <Switch
          className={styles.customSwitch}
          checked={showSecond}
          onChange={handleSwitchChange}
          trackPadding={10}
        />
        <p>Visualization</p>
      </div>
      <br />
      {showSecond ? (
        // <BarChart data={responseData}></BarChart>
        <BarChart data={barData}></BarChart>
      ) : (
        <TabularDataContainer
          columns={columns}
          dataSource={responseData}
        ></TabularDataContainer>
      )}
    </div>
  );
};

export default QueryData;
