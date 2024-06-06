import React, { useEffect, useState } from "react";
import { Select, Switch } from "antd";
import TabularDataContainer from "./Table";
import BarChart from "../components/echartsBar";
import styles from "../styles/Home.module.css";
import CustomButton from "./Button";
import { useNotification } from "./NotificationContext";

const { Option } = Select;

const QueryData = ({ columns, responseData, queryId }) => {
  console.log("res", responseData);
  const [showSecond, setShowSecond] = useState(false);
  const [xAxis, setXAxis] = useState(null);
  const [yAxis, setYAxis] = useState(null);
  const [visId, setVisId] = useState(null);
  const [sqlQueryId, setQueryId] = useState(queryId);

  const openNotification = useNotification();

  // const [data, setData] = useState({
  //   id: queryId,
  //   type: "bar",
  //   barData: {
  //     label: "",
  //     value: "",
  //   },
  // });

  const barData = responseData.map((item) => {
    return {
      label: item[xAxis],
      value: item[yAxis],
    };
  });

  // useEffect(() => {
  //   const barData = responseData.map((item) => {
  //     return {
  //       label: item[xAxis],
  //       value: item[yAxis],
  //     };
  //   });

  //   const dataFormat = {
  //     id: queryId,
  //     type: "bar",
  //     barData: barData,
  //   };
  //   console.log("bar data", barData);

  //   setData(dataFormat);
  // }, []);

  const handleSwitchChange = (checked) => {
    setShowSecond(checked);
  };

  const handleXAxisChange = (value) => {
    setXAxis(value);
  };

  const handleYAxisChange = (value) => {
    setYAxis(value);
  };

  const handleSaveVisualisation = async () => {
    const data = {
      id: visId,
      queryId: queryId,
      type: "Bar",
      data: barData,
    };

    try {
      const response = await fetch("http://localhost:8000/saveVisualisation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const jsonData = await response.json();

      setVisId(jsonData.id);

      openNotification(
        "topRight",
        "Saved",
        "Visualisation has been saved successfully."
      );
      // showNotify("topRight");
    } catch (error) {
      console.error("Error fetching data:", error);
    }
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
      <br />
      {showSecond ? (
        <>
          <div style={{ display: "flex" }}>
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
            <div className={styles.saveVis}>
              <CustomButton
                text="Save Visualisation"
                onClick={handleSaveVisualisation}
                disabled={!queryId}
                style={!queryId && { background: "#1677ff", color: "white" }}
              ></CustomButton>
            </div>
          </div>
          <BarChart data={barData} />
        </>
      ) : (
        <TabularDataContainer columns={columns} dataSource={responseData} />
      )}
    </div>
  );
};

export default QueryData;
