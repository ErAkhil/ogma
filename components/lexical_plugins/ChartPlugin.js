import React, { useEffect } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $getSelection,
  $isRangeSelection,
  COMMAND_PRIORITY_EDITOR,
} from "lexical";
import {
  $createChartNode,
  INSERT_CHART_COMMAND,
} from "../lexical_nodes/ChartNode";

const ChartPlugin = ({ chartData }) => {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    const unregisterCommand = editor.registerCommand(
      INSERT_CHART_COMMAND,
      (chartData) => {
        const chartNode = $createChartNode(chartData);
        editor.update(() => {
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            const anchorNode = selection.anchor.getNode();
            const rootNode = anchorNode.getTopLevelElementOrThrow();
            rootNode.insertAfter(chartNode);
          }
        });
        return true;
      },
      COMMAND_PRIORITY_EDITOR
    );

    editor.dispatchCommand(INSERT_CHART_COMMAND, chartData);

    return () => unregisterCommand();
  }, [editor, chartData]);
};

export default ChartPlugin;
