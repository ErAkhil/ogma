import React from "react";
import { Button, Flex } from "antd";

const CustomButton = ({ ...props }) => (
  <Flex gap="small" wrap>
    {" "}
    {/* justify="flex-end" */}
    <Button type="primary" {...props}>
      {props.text}
    </Button>
  </Flex>
);

export default CustomButton;
