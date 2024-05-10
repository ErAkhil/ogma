import React, { useState } from "react";
import {
  LaptopOutlined,
  NotificationOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Breadcrumb, Layout, Menu, theme, Table } from "antd";
import InputBox from "./textArea";
import CustomButton from "./Button";
import QueryData from "./Querydata";

const { Header, Content, Sider } = Layout;

const type = ["Query Editor", "Dashboard", "Template"];

const items1 = ["1", "2", "3"].map((key) => ({
  key,
  label: `nav ${key}`,
}));

const items2 = [UserOutlined, LaptopOutlined, NotificationOutlined].map(
  (icon, index) => {
    const key = String(index + 1);
    return {
      key: `sub${key}`,
      icon: React.createElement(icon),
      label: type[key - 1],
      children: new Array(4).fill(null).map((_, j) => {
        const subKey = index * 4 + j + 1;
        return {
          key: subKey,
          label: `option${subKey}`,
        };
      }),
    };
  }
);

const App = () => {
  const [sqlQuery, setQuery] = useState("");
  const [responseData, setResponseData] = useState(null);

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const handleQueryChange = (e) => {
    console.log("Query", e.target.value);
    setQuery(e.target.value);
  };

  async function handleExecute() {
    try {
      console.log("", sqlQuery);
      const response = await fetch("http://localhost:8000/executeQuery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: sqlQuery }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const jsonData = await response.json();
      console.log(jsonData);

      setResponseData(jsonData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  // Define columns for the table
  const columns = responseData
    ? Object.keys(responseData[0]).map((key) => ({
        title: key,
        dataIndex: key,
      }))
    : [];

  return (
    <Layout>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="demo-logo" />
        {/* <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={["2"]}
          items={items1}
          style={{
            flex: 1,
            minWidth: 0,
          }}
        /> */}
      </Header>
      <Layout>
        <Sider
          width={200}
          style={{
            background: colorBgContainer,
          }}
        >
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={["1"]}
            defaultOpenKeys={["sub1"]}
            style={{
              height: "100%",
              borderRight: 0,
            }}
            items={items2}
          />
        </Sider>
        <Layout
          style={{
            padding: "0 24px 24px",
          }}
        >
          <Content
            style={{
              padding: 24,
              margin: 0,
              minHeight: 280,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <InputBox value={sqlQuery} onChange={handleQueryChange}></InputBox>

            <div
              style={{ display: "flex", justifyContent: "end", padding: 10 }}
            >
              {/* <CustomButton text="Save"></CustomButton> */}
              <div style={{ paddingLeft: 10 }}>
                <CustomButton
                  text="Execute"
                  onClick={handleExecute}
                ></CustomButton>
              </div>
            </div>
          </Content>
        </Layout>
      </Layout>
      {responseData && (
        <QueryData columns={columns} responseData={responseData}></QueryData>
      )}
    </Layout>
  );
};

export default App;
