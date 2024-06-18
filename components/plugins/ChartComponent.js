import React from "react";
import ReactECharts from "echarts-for-react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { ChartNode } from "./ChartNode";

const ChartComponent = ({ nodeKey, chartData }) => {
  const [editor] = useLexicalComposerContext();

  React.useEffect(() => {
    const removeListener = editor.registerNodeTransform(ChartNode, (node) => {
      if (node.getKey() === nodeKey) {
        node.setData(chartData);
      }
    });

    return () => {
      removeListener();
    };
  }, [editor, nodeKey, chartData]);

  return <ReactECharts option={chartData} />;
};

export default ChartComponent;
