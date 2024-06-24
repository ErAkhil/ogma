import { Layout, Button } from "antd";
import Headers from "./Header";
import React from "react";
import { useRouter } from "next/router";
import MenuBar from "./Menu";
import {
  SearchOutlined,
  DashboardOutlined,
  FormOutlined,
} from "@ant-design/icons";

const { Content } = Layout;

function LandingPage() {
  const router = useRouter();

  function handleNavigation(route) {
    router.push(route);
  }

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <MenuBar />
      <Layout>
        <Headers />

        <Content
          style={{
            display: "table-caption",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            background: "#121416",
            padding: 24,
            minHeight: 280,
            color: "white",
          }}
        >
          <h1 style={{ fontSize: 36, marginBottom: 24 }}>Welcome to the App</h1>
          <div style={{ display: "table-caption" }}>
            <Button
              onClick={() => handleNavigation("/query")}
              type="link"
              icon={<SearchOutlined />}
              style={{
                color: "#1890ff",
                fontSize: 18,
              }}
            >
              Query
            </Button>
            <Button
              onClick={() => handleNavigation("/dashboard")}
              type="link"
              icon={<DashboardOutlined />}
              style={{
                color: "#1890ff",
                fontSize: 18,
              }}
            >
              Dashboard
            </Button>
            <Button
              onClick={() => handleNavigation("/templates")}
              type="link"
              icon={<FormOutlined />}
              style={{
                color: "#1890ff",
                fontSize: 18,
              }}
            >
              Templates
            </Button>
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}

export default LandingPage;
