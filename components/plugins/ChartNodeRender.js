import React from "react";
import ChartComponent from "./ChartComponent";

const ChartNodeRenderer = ({ nodeKey, data }) => {
  return <ChartComponent nodeKey={nodeKey} chartData={data} />;
};

export default function ChartNodeView() {
  return {
    component: ChartNodeRenderer,
    isInline: false,
    isBlock: true,
    canDelete: true,
  };
}
