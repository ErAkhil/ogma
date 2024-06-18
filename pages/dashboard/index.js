import { useContext } from "react";

import { Layout } from "antd";
import Headers from "../../components/Header";
import MenuBar from "../../components/Menu";
import React, { useState } from "react";
import { TemplatesContext } from "./../../components/TemplatesContext";

export default function Templates() {
  return (
    <Layout>
      <MenuBar />
      <Layout style={{ background: "#121416" }}>
        <Headers />
        <div style={{ color: "white" }}>
          <h2>Dashboard</h2>
        </div>
      </Layout>
    </Layout>
  );
}
