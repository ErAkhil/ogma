import React, { useEffect, useState } from "react";
import { Layout } from "antd";
import InputBox from "./textArea";
import CustomButton from "./Button";
import QueryData from "./Querydata";

const { Header, Content, Sider } = Layout;
import Headers from "./Header";
import MenuBar from "../components/Menu";
// import Notify from "../components/notifications/Notify";
import { notification } from "antd";
import Notification from "./NotificationContext";
import { useNotification } from "./NotificationContext";

const App = () => {
  const [sqlQuery, setQuery] = useState("");
  const [responseData, setResponseData] = useState(null);
  const [queryData, setQueryData] = useState({
    id: null,
    queryTitle: "Untitled",
    sqlQuery: "",
  });
  const openNotification = useNotification();

  // const {
  //   token: { colorBgContainer, borderRadiusLG },
  // } = theme.useToken();

  const colorBgContainer = "#121416";
  const borderRadiusLG = "10px";

  // const Context = React.createContext({
  //   name: "Default",
  // });

  // const showNotify = (placement) => {
  //   const [api, contextHolder] = notification.useNotification();
  //   const openNotification = (placement) => {
  //     api.info({
  //       message: `Notification ${placement}`,
  //       description: (
  //         <Context.Consumer>{({ name }) => `Hello, ${name}!`}</Context.Consumer>
  //       ),
  //       placement,
  //     });
  //   };
  //   openNotification(placement);
  // };

  const handleQueryChange = (e) => {
    // setQuery(e.target.value);

    const updatedQueryData = { ...queryData, sqlQuery: e.target.value };
    setQueryData(updatedQueryData);
  };

  async function handleExecute() {
    try {
      console.log("", sqlQuery);
      const response = await fetch("http://localhost:8000/executeQuery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: queryData.sqlQuery }),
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

  async function handleSave() {
    try {
      const response = await fetch("http://localhost:8000/saveQuery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(queryData),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const jsonData = await response.json();

      setQueryData(jsonData);
      // showNotify("topRight");
    } catch (error) {
      console.error("Error fetching data:", error);
      openNotification("top", "Saved", "Your SQL query has been saved.");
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
      <Headers></Headers>
      <Layout>
        <Sider width={200}>
          <MenuBar></MenuBar>
        </Sider>
        <Layout
          style={{
            padding: "0 24px 24px",
            background: colorBgContainer,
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
            <InputBox
              value={queryData.sqlQuery}
              onChange={handleQueryChange}
            ></InputBox>

            <div
              style={{ display: "flex", justifyContent: "end", padding: 10 }}
            >
              {/* <CustomButton text="Save"></CustomButton> */}
              <div style={{ paddingLeft: 10 }}>
                <CustomButton text="Save" onClick={handleSave}></CustomButton>
              </div>
              <div style={{ paddingLeft: 10 }}>
                <CustomButton
                  text="Execute"
                  onClick={handleExecute}
                ></CustomButton>
              </div>
            </div>
          </Content>
          {responseData && (
            <QueryData
              columns={columns}
              responseData={responseData}
            ></QueryData>
          )}
        </Layout>
      </Layout>
      {/* {queryData && showNotify("topRight")} */}
    </Layout>
  );
};

export default App;
