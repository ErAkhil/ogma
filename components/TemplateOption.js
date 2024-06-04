import React, { useState } from "react";
import { Layout, Menu, Input } from "antd";
import { FileAddOutlined } from "@ant-design/icons";

const { Sider } = Layout;
const { Search } = Input;

function TemplateOption() {
  const [items, setItems] = useState([
    { key: "1", label: "Report 1" },
    { key: "2", label: "Report 2" },
    { key: "3", label: "Report 3" },
    { key: "4", label: "Report 4" },
  ]);
  const [newReport, setNewReport] = useState("");
  const [inputVisible, setInputVisible] = useState(false);

  const onSearch = (value, _e, info) => {
    console.log(info?.source, value);
  };

  const handleInputChange = (e) => {
    setNewReport(e.target.value);
  };

  const addTemplate = () => {
    setInputVisible(true);
  };

  const handleAddReport = (e) => {
    if (e.key === "Enter" && newReport) {
      const newKey = String(items.length + 1);
      setItems([{ key: newKey, label: newReport }, ...items]);
      setNewReport("");
      setInputVisible(false);
    }
  };

  return (
    <Sider theme="dark">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "10px",
          color: "white",
        }}
      >
        <h3 style={{ margin: 0, marginRight: "auto" }}>Template Option</h3>
        <FileAddOutlined onClick={addTemplate} />
      </div>
      <Search
        placeholder="Search Documents"
        onSearch={onSearch}
        style={{
          margin: "10px",
          color: "white",
          backgroundColor: "black",
        }}
      />
      {inputVisible && (
        <Input
          placeholder="New Report"
          value={newReport}
          onChange={handleInputChange}
          onKeyDown={handleAddReport}
          style={{ margin: "10px" }}
        />
      )}
      <Menu
        theme="dark"
        mode="inline"
        defaultSelectedKeys={["1"]}
        items={items}
      />
    </Sider>
  );
}

export default TemplateOption;
