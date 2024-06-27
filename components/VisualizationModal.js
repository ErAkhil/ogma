import React, { useState, useEffect } from "react";
import { Button, Modal, Menu } from "antd";
import { useNotification } from "./NotificationContext";
import LayoutGrid from "./LayoutGrid";

const ShowVisualOptions = ({ onSelect }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [responseData, setResponseData] = useState(null);

  const openNotification = useNotification();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8000/getQueries");

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const jsonData = await response.json();

        setResponseData(jsonData);
      } catch (error) {
        console.error("Error fetching data:", error);
        openNotification(
          "topRight",
          "Something went wrong.",
          "Please try again!"
        );
        // setResponseData(items);
      }
    };

    fetchData(); // Call the fetchData function when the component mounts
  }, []);

  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
    // Pass selected values to parent component
    onSelect(selectedOption);
  };

  const setOption = (option) => {
    setSelectedOption(option);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleMenuClick = (e) => {
    const selectedItem = responseData.find((item) => item.key === e.key);
    setSelectedOption(selectedItem.data);
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        Insert
      </Button>
      <Modal
        title="Chart library"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        width="auto"
        // theme="dark"
        // footer={null}
      >
        {/* <div
          style={{
            width: 750,
          }}
        > */}
        <LayoutGrid
          responseData={responseData}
          setOption={setOption}
          setSelectedOption={setSelectedOption}
        />
        {/* <Button
            type="primary"
            onClick={toggleCollapsed}
            style={{
              marginBottom: 16,
            }}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </Button> */}
        {/* <Menu
            defaultSelectedKeys={["1"]}
            defaultOpenKeys={["sub1"]}
            mode="inline"
            theme="dark"
            inlineCollapsed={collapsed}
            items={responseData}
            onClick={handleMenuClick}
          />
        </div> */}
      </Modal>
    </>
  );
};
export default ShowVisualOptions;
