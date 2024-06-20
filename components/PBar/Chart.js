import React, { useEffect } from "react";
import * as echarts from "echarts";

const Chart = ({ chartData, chartType }) => {
  useEffect(() => {
    var chartDom = document.getElementById("main");
    var myChart = echarts.init(chartDom);
    var option;

    if (chartType === "line") {
      option = {
        title: {
          text: chartData.title,
        },
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: chartData.legend,
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          containLabel: true,
        },
        toolbox: {
          feature: {
            saveAsImage: {},
          },
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: chartData.xAxis,
        },
        yAxis: {
          type: "value",
        },
        series: chartData.series.map((s) => ({
          ...s,
          type: "line",
          stack: "Total",
        })),
      };
    } else if (chartType === "bar") {
      option = {
        xAxis: {
          type: "category",
          data: chartData.xAxis,
        },
        yAxis: {
          type: "value",
        },
        series: chartData.series.map((s) => ({
          ...s,
          type: "bar",
        })),
      };
    } else if (chartType === "pie") {
      option = {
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
            data: chartData.series[0].data,
          },
        ],
      };
    }

    option && myChart.setOption(option);
  }, [chartData, chartType]);

  return <div id="main" style={{ width: "100%", height: "100%" }} />;
};

export default Chart;
