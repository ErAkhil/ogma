import React, { useState, useEffect } from "react";
import { Layout, Menu, Avatar } from "antd";
import {
  DashboardOutlined,
  FormOutlined,
  UserOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/router";

const { Sider } = Layout;

const type = ["Query Editor", "Dashboard", "Template"];
const routes = ["/query", "/dashboard", "/templates"];

const MenuBar = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const currentRoute = router.pathname;
    const index = routes.findIndex((route) => route === currentRoute);
    if (index !== -1) {
      setSelectedOption(type[index]);
    }
  }, [router.pathname]);

  const items = [SearchOutlined, DashboardOutlined, FormOutlined].map(
    (icon, index) => ({
      key: type[index],
      label: type[index],
      icon: React.createElement(icon),
    })
  );

  const handleClick = (e) => {
    setSelectedOption(e.key);
    router.push(routes[type.indexOf(e.key)]);
  };

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Sider
      width={200}
      collapsible
      collapsed={collapsed}
      onCollapse={toggleCollapse}
      trigger={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "16px 0",
        }}
      >
        <Avatar size={80} icon={<UserOutlined />} />
      </div>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[selectedOption]}
        style={{
          height: "100vh",
          borderRight: 0,
        }}
        onClick={handleClick}
      >
        {items.map((item) => (
          <Menu.Item key={item.key} icon={item.icon}>
            {item.label}
          </Menu.Item>
        ))}
      </Menu>
    </Sider>
  );
};

export default MenuBar;
