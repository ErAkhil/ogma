import React, { useState } from "react";
import { Flex, Switch } from "antd";
import TabularDataContainer from "./Table";
import BarChart from "./Bar";
import styles from "../styles/Home.module.css";

const QueryData = ({ columns, responseData }) => {
  const [showSecond, setShowSecond] = useState(false);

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
        <BarChart data={responseData}></BarChart>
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
