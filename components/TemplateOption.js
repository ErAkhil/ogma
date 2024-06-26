import React, { useState, useEffect, useContext } from "react";
import { Layout, Menu, Input } from "antd";
import { FileAddOutlined } from "@ant-design/icons";
import { TemplatesContext } from "./TemplatesContext";
import _ from "lodash";

const { Sider } = Layout;
const { Search } = Input;

function TemplateOption() {
  const {
    selectedTemplate,
    templatesData,
    saveTemplate,
    selectTemplate,
    setSelectedTemplate,
    setTemplatesData,
    fetchTemplates,
  } = useContext(TemplatesContext);
  const [items, setItems] = useState([]);
  const [newReport, setNewReport] = useState("");
  const [selectedOption, setSelectedOption] = useState("");
  const [inputVisible, setInputVisible] = useState(false);

  useEffect(() => {
    if (!_.isEmpty(templatesData)) {
      const initialItems = templatesData.map((template, index) => ({
        key: template.id,
        label: template.template_name,
      }));
      setItems(initialItems);

      console.log("selectedOption", selectedOption);

      if (!selectedOption) {
        const highestId = templatesData.reduce(
          (max, obj) => (obj.id > max ? obj.id : max),
          templatesData[0].id
        );
        setSelectedOption(highestId.toString());
      }
    }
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

      let nameCount = 0;
      // let updated_name = newReport;

      // Create an object to store the count of each name and its suffixes
      const nameCounts = templatesData.reduce((acc, template) => {
        const name = template.template_name;
        if (acc[name] === undefined) {
          acc[name] = 1;
        } else {
          acc[name]++;
        }
        return acc;
      }, {});

      let updated_name = newReport;

      // Find the next available suffix
      if (nameCounts[newReport] !== undefined) {
        let suffix = 1;
        while (nameCounts[`${newReport}(${suffix})`] !== undefined) {
          suffix++;
        }
        updated_name = `${newReport}(${suffix})`;
      }

      console.log("Updated Name", updated_name);
      const newTemplate = {
        id: null,
        template_name: updated_name,
        template_data: {
          content:
            '{"root":{"children":[{"children":[],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}',
        },
        // isSaved: false,
      };

      // setTemplatesData((prevState) => [...prevState, newTemplate]);
      // setSelectedTemplate(newTemplate);

      // console.log("isSaved", newTemplate.isSaved);

      try {
        await saveTemplate(newTemplate);
        // await fetchTemplates();
      } catch (error) {
        console.error("Error saving new report:", error);
      }
    }
  };

  const handleMenuClick = (e) => {
    const template = templatesData.find((t) => t.id.toString() == e.key);
    selectTemplate(template);
    setSelectedTemplate(template);
    setSelectedOption(template.id.toString());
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
          autoFocus
        />
      )}
      <Menu
        theme="dark"
        mode="inline"
        // defaultSelectedKeys={defaultSelectedOption}
        selectedKeys={[selectedOption]}
        items={items}
        onClick={handleMenuClick}
      />
    </Sider>
  );
}

export default TemplateOption;
