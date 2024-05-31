import React from "react";
import { Input } from "antd";
const { TextArea } = Input;

const InputBox = ({ ...props }) => (
  <TextArea
    rows={10}
    style={{
      background: "#121416",
      color: "white",
      caretColor: "white",
    }}
    {...props}
  />
);

export default InputBox;
