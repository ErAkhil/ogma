import React, { useState, useEffect } from "react";
import { Button, Modal, Menu } from "antd";

import {
  AppstoreOutlined,
  ContainerOutlined,
  DesktopOutlined,
  MailOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PieChartOutlined,
} from "@ant-design/icons";
import LayoutGrid from "./LayoutGrid";

const ShowVisualOptions = ({ onSelect }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [responseData, setResponseData] = useState(items);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8000/getQueries");

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const jsonData = await response.json();
        console.log(jsonData);

        setResponseData(jsonData);
      } catch (error) {
        //console.error("Error fetching data:", error);
        setResponseData(items);
      }
    };

    fetchData(); // Call the fetchData function when the component mounts
  }, []);

  // const [queryData, setQueryData] = useState(data);

  const items = [
    {
      key: "1",
      // icon: <PieChartOutlined />,
      label: "Option 1",
      data: [
        { label: "Category 1", value: 20 },
        { label: "Category 2", value: 35 },
        { label: "Category 3", value: 48 },
        { label: "Category 4", value: 25 },
        { label: "Category 5", value: 40 },
      ],
    },
    {
      key: "2",
      // icon: <DesktopOutlined />,
      label: "Option 2",
      data: [
        { label: "Category 1", value: 30 },
        { label: "Category 2", value: 45 },
        { label: "Category 3", value: 30 },
        { label: "Category 4", value: 65 },
        { label: "Category 5", value: 70 },
      ],
    },
    {
      key: "3",
      // icon: <ContainerOutlined />,
      label: "Option 3",
      data: [
        { label: "Category 1", value: 20 },
        { label: "Category 2", value: 35 },
        { label: "Category 3", value: 48 },
        { label: "Category 4", value: 25 },
        { label: "Category 5", value: 40 },
      ],
    },
  ];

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
      >
        <div
          style={{
            width: 1500,
          }}
        >
          <LayoutGrid />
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
          /> */}
        </div>
      </Modal>
    </>
  );
};
export default ShowVisualOptions;
