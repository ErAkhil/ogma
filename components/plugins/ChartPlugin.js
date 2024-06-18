import React from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $createChartNode, INSERT_CHART_COMMAND } from "./ChartNode";

const ChartPlugin = () => {
  const [editor] = useLexicalComposerContext();

  const addChart = () => {
    const chartData = {
      title: {
        text: "ECharts entry example",
      },
      tooltip: {},
      xAxis: {
        data: ["shirt", "cardigan", "chiffon", "pants", "heels", "socks"],
      },
      yAxis: {},
      series: [
        {
          name: "sales",
          type: "bar",
          data: [5, 20, 36, 10, 10, 20],
        },
      ],
    };

    editor.dispatchCommand(INSERT_CHART_COMMAND, chartData);
  };

  React.useEffect(() => {
    return editor.registerCommand(
      INSERT_CHART_COMMAND,
      (chartData) => {
        const chartNode = $createChartNode(chartData);
        const selection = $isNodeSelection() ? editor.getSelection() : null;
        if (selection !== null) {
          selection.insertNodes([chartNode]);
        }
        return true;
      },
      0
    );
  }, [editor]);

  return <button onClick={addChart}>Add Chart</button>;
};

export default ChartPlugin;
