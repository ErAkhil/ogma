import React, { useState } from "react";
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

const ShowVisualOptions = ({ onSelect }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const data = [
    {
      id: 1,
      name: "Query1",
      data: [
        { label: "Category 1", value: 20 },
        { label: "Category 2", value: 35 },
        { label: "Category 3", value: 48 },
        { label: "Category 4", value: 25 },
        { label: "Category 5", value: 40 },
      ],
    },
    [
      {
        id: 2,
        name: "Query2",
        data: [
          { label: "Category 1", value: 30 },
          { label: "Category 2", value: 45 },
          { label: "Category 3", value: 30 },
          { label: "Category 4", value: 65 },
          { label: "Category 5", value: 70 },
        ],
      },
    ],
    [
      {
        id: 3,
        name: "Query3",
        data: [
          { label: "Category 1", value: 64 },
          { label: "Category 2", value: 76 },
          { label: "Category 3", value: 34 },
          { label: "Category 4", value: 54 },
          { label: "Category 5", value: 76 },
        ],
      },
    ],
  ];

  const [queryData, setQueryData] = useState(data);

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
    const selectedItem = items.find((item) => item.key === e.key);
    setSelectedOption(selectedItem.data);
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        Insert
      </Button>
      <Modal
        title="Basic Modal"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <div
          style={{
            width: 256,
          }}
        >
          {/* <Button
            type="primary"
            onClick={toggleCollapsed}
            style={{
              marginBottom: 16,
            }}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </Button> */}
          <Menu
            defaultSelectedKeys={["1"]}
            defaultOpenKeys={["sub1"]}
            mode="inline"
            theme="dark"
            inlineCollapsed={collapsed}
            items={items}
            onClick={handleMenuClick}
          />
        </div>
      </Modal>
    </>
  );
};
export default ShowVisualOptions;
