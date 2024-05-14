import React from "react";
import { Input } from "antd";
const { TextArea } = Input;

const InputBox = ({ ...props }) => (
  <TextArea rows={10} style={{ background: "#121416" }} {...props} />
);

export default InputBox;
