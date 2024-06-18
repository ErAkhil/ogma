import { Layout } from "antd";
import Headers from "../../components/Header";
import MenuBar from "../../components/Menu";
import Homepage from "../../components/Homepage";
import React from "react";

export default function QueryEditor() {
  return (
    <Layout>
      <MenuBar selectedOption="Query Editor" />
      <Layout style={{ background: "#121416" }}>
        <Headers />
        <Homepage />
      </Layout>
    </Layout>
  );
}
