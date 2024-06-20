import React, { useState, useEffect, useContext } from "react";
import { Layout, Menu, Input } from "antd";
import { FileAddOutlined } from "@ant-design/icons";
import { TemplatesContext } from "./TemplatesContext";

const { Sider } = Layout;
const { Search } = Input;

function TemplateOption() {
  const {
    selectedTemplate,
    templatesData,
    saveTemplate,
    selectTemplate,
    setSelectedTemplate,
  } = useContext(TemplatesContext);
  const [items, setItems] = useState([]);
  const [newReport, setNewReport] = useState("");
  const [inputVisible, setInputVisible] = useState(false);

  useEffect(() => {
    const initialItems = templatesData.map((template, index) => ({
      key: String(index + 1),
      label: template.template_name,
    }));
    setItems(initialItems);
  }, [templatesData]);

  const onSearch = (value, _e, info) => {
    console.log(info?.source, value);
  };

  const handleInputChange = (e) => {
    setNewReport(e.target.value);
  };

  const addTemplate = () => {
    setInputVisible(true);
  };

  const handleAddReport = async (e) => {
    if (e.key === "Enter" && newReport) {
      const newItem = { key: String(items.length + 1), label: newReport };
      setItems([newItem, ...items]);
      setNewReport("");
      setInputVisible(false);

      const newTemplate = {
        id: null,
        template_name: newReport,
        template_data: {},
      };

      try {
        await saveTemplate(newTemplate);
      } catch (error) {
        console.error("Error saving new report:", error);
      }
    }
  };

  // const handleMenuClick = (e) => {
  //   selectTemplate(e.key);
  // };

  const handleMenuClick = (e) => {
    const template = templatesData.find((t) => t.id == e.key);
    selectTemplate(template);
    setSelectedTemplate(template);
    console.log(template, e.key, templatesData, selectedTemplate);
    return template;
  };

  return (
    <Sider>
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
          padding: "2px",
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
        onClick={handleMenuClick}
      />
    </Sider>
  );
}

export default TemplateOption;
