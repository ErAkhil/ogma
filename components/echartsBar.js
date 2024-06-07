import React from "react";
import ReactEcharts from "echarts-for-react";

const BarChart = ({ data, onBarClick }) => {
  // Specify chart configuration and data
  // const l = data.map((item) => item.label);
  // const y = data.map((item) => item.value);
  console.log(data);

  const onEvents = {
    click: (params) => {
      console.log("hchchch", params, onBarClick);
      if (onBarClick) {
        onBarClick(params);
      }
    },
  };
  const options = {
    // title: {
    //   text: "Bar Chart Example",
    // },
    tooltip: {},
    xAxis: {
      data: data.map((item) => item.label),
      splitLine: {
        show: false,
      },
    },
    yAxis: {
      splitLine: {
        show: false,
      },
    },
    grid: {
      show: false, // Remove grid lines from the background
      backgroundColor: "transparent", // Set background color to transparent
    },
    series: [
      {
        name: "Value",
        type: "bar",
        data: data.map((item) => item.value),
        // itemStyle: {
        //   color: "color(srgb 0.2889 0.5705 0.9991)", // Set a single color for all bars
        //   // If you want to set different colors for each bar, use an array
        //   // color: ['#c23531', '#2f4554', '#61a0a8', '#d48265', '#91c7ae', '#749f83', '#ca8622', '#bda29a', '#6e7074', '#546570'],
        // },
      },
    ],
  };

  return (
    <ReactEcharts
      option={options}
      onEvents={onEvents}
      style={{ height: "400px" }}
    />
  );
};

export default BarChart;
