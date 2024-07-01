import React, { useEffect, useState } from "react";
import { Layout, Alert } from "antd";
import InputBox from "./textArea";
import CustomButton from "./Button";
import QueryData from "./QueryData";
import Headers from "./Header";
import MenuBar from "../components/Menu";
import { useNotification } from "./NotificationContext";
import { PoweroffOutlined } from "@ant-design/icons";
import { Button, Flex } from "antd";
import _ from "lodash";

const { Header, Content, Sider } = Layout;

const App = () => {
  const [sqlQuery, setQuery] = useState("");
  const [responseData, setResponseData] = useState([]);
  const [queryData, setQueryData] = useState({
    id: null,
    queryTitle: "Untitled",
    sqlQuery: "",
  });
  const [loadingSave, setLoadingSave] = useState(false);
  const [loadingExecute, setLoadingExecute] = useState(false);
  const [showErrorMessage, setShowError] = useState("");

  const openNotification = useNotification();

  const colorBgContainer = "#121416";
  const borderRadiusLG = "10px";

  const handleQueryChange = (e) => {
    const updatedQueryData = { ...queryData, sqlQuery: e.target.value };
    setQueryData(updatedQueryData);
  };

  async function handleExecute() {
    setLoadingExecute(true);
    try {
      const res = await fetch("http://localhost:8000/executeQuery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: queryData.sqlQuery }),
      });

      const jsonData = await res.json();

      if (!jsonData.success) {
        if (jsonData.code === 420) {
          setShowError(jsonData.message);
          return;
        }
      }

      openNotification("topRight", "", `${jsonData.message}`);
      setResponseData(jsonData.response);
    } catch (error) {
      console.error("Error fetching data:", error);
      openNotification(
        "topRight",
        "Something went wrong.",
        "Please try again!"
      );
    } finally {
      setLoadingExecute(false);
    }
  }

  async function handleSave() {
    setLoadingSave(true);
    try {
      const res = await fetch("http://localhost:8000/saveQuery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(queryData),
      });

      const jsonData = await res.json();
      const response = jsonData.response;

      if (jsonData.success) {
        const updatedJsonData = { ...queryData, id: response.id };
        setQueryData(updatedJsonData);
      }

      openNotification("topRight", "", `${jsonData.message}`);
      // openNotification("topRight", "Saved", "Your SQL query has been saved.");
    } catch (error) {
      console.error("Error fetching data:", error);
      openNotification(
        "topRight",
        "Something went wrong. Please try again!",
        ""
      );
    } finally {
      setLoadingSave(false);
    }
  }

  const onCloseAlert = () => {
    setShowError("");
  };

  // Define columns for the table
  const columns = !_.isEmpty(responseData)
    ? Object.keys(responseData[0]).map((key) => ({
        title: key,
        dataIndex: key,
      }))
    : [];

  const areButtonsDisabled = queryData.sqlQuery.length === 0;

  return (
    <Layout>
      <Layout>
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
            {showErrorMessage && (
              <Alert
                message={showErrorMessage}
                type="error"
                closable
                showIcon
                colorErrorBg="#ffccc7"
                onClose={onCloseAlert}
                style={{
                  backgroundColor:
                    "#f8d7da" /* Customize the background color */,
                  width: "fit-content",
                }}
              />
            )}

            <div
              style={{ display: "flex", justifyContent: "end", padding: 10 }}
            >
              <div style={{ paddingLeft: 10 }}>
                <CustomButton
                  text="Save"
                  onClick={handleSave}
                  disabled={areButtonsDisabled}
                  loading={loadingSave}
                  style={{ color: areButtonsDisabled ? "white" : undefined }}
                ></CustomButton>
              </div>
              <div style={{ paddingLeft: 10 }}>
                <CustomButton
                  text="Execute"
                  onClick={handleExecute}
                  disabled={areButtonsDisabled}
                  loading={loadingExecute}
                  style={{ color: areButtonsDisabled ? "white" : undefined }}
                ></CustomButton>
              </div>
            </div>
            <div style={{ paddingTop: "5vh" }}>
              {!_.isEmpty(responseData) && (
                <QueryData
                  columns={columns}
                  responseData={responseData}
                  queryId={queryData.id}
                ></QueryData>
              )}
            </div>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default App;
