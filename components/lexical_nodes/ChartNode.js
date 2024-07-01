import { createCommand, LexicalNode, $applyNodeReplacement } from "lexical";
import { DecoratorBlockNode } from "@lexical/react/LexicalDecoratorBlockNode";
import BarChart from "../echartsBar";

export class ChartNode extends DecoratorBlockNode {
  static getType() {
    return "chart";
  }

  static clone(node) {
    return new ChartNode(node.__data);
  }

  constructor(data) {
    super();
    this.__data = data;
  }

  // createDOM(config) {
  //   const div = document.createElement("div");
  //   return div;
  // }

  createDOM(config) {
    const div = document.createElement("div");
    div.classList.add("chart-node");
    div.setAttribute("data-lexical-node-key", this.getKey());
    return div;
  }

  updateDOM(prevNode, dom) {
    return false;
  }

  static importJSON(serializedNode) {
    const node = $createChartNode(serializedNode.data);
    return node;
  }

  exportJSON() {
    return {
      type: "chart",
      data: this.__data,
      version: 1,
    };
  }

  setData(data) {
    this.__data = data;
  }

  getData() {
    return this.__data;
  }

  decorate() {
    return <BarChart data={this.__data}></BarChart>;
  }
}

export function $createChartNode(data) {
  return $applyNodeReplacement(new ChartNode(data));
}

export const INSERT_CHART_COMMAND = createCommand();
