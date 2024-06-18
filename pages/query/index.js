import { useContext } from "react";

import { Layout } from "antd";
import Headers from "../../components/Header";
import MenuBar from "../../components/Menu";
import Homepage from "../../components/Homepage";
import React, { useState } from "react";

export default function Templates() {
  return (
    <Layout>
      <MenuBar />
      <Layout style={{ background: "#121416" }}>
        <Headers />
        <Homepage />
      </Layout>
    </Layout>
  );
}
