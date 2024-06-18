"use client";
import {
  createCommand,
  LexicalNode,
  $applyNodeReplacement,
  $isNodeSelection,
} from "lexical";

export class ChartNode extends LexicalNode {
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

  createDOM(config) {
    const div = document.createElement("div");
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
}

export function $createChartNode(data) {
  return $applyNodeReplacement(new ChartNode(data));
}

export const INSERT_CHART_COMMAND = createCommand();
