import { useContext } from "react";

import { Layout } from "antd";
import Headers from "../../components/Header";
import MenuBar from "../../components/Menu";
// import CreateTemplate from "../../components/template";
import LexicalEditor from "../../components/Lexical";
import TemplateOption from "../../components/TemplateOption";
import PropertyBar from "../../components/PropertyBar";
import React, { useState } from "react";
import { TemplatesContext } from "./../../components/TemplatesContext";

export default function Templates() {
  // const [selectedTemplate, setSelectedTemplate] = useState(null);
  const {
    selectedTemplate,
    templatesData,
    saveTemplate,
    selectTemplate,
    setSelectedTemplate,
  } = useContext(TemplatesContext);
  return (
    <Layout>
      <Headers />
      <Layout style={{ background: "#121416" }}>
        <MenuBar />
        <TemplateOption />
        {/* {console.log(setSelectedTemplate, selectedTemplate)} */}
        {selectedTemplate && <LexicalEditor />}
        {/* <PropertyBar /> */}
      </Layout>
    </Layout>
  );
}
