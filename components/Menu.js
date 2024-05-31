import React, { useState } from "react";
import { Layout, Menu } from "antd";
import {
  LaptopOutlined,
  NotificationOutlined,
  UserOutlined,
} from "@ant-design/icons";
const { Sider } = Layout;
import { redirect } from "next/navigation";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function MenuBar() {
  const [selectedOption, setSelectedOption] = useState(["Query Editor"]);
  const type = ["Query Editor", "Dashboard", "Template"];
  const routes = ["/", "/", "/templates"];
  const router = useRouter();

  // const items1 = ["1", "2", "3"].map((key) => ({
  //   key,
  //   label: `nav ${key}`,
  // }));

  const items = [UserOutlined, LaptopOutlined, NotificationOutlined].map(
    (icon, index) => {
      const key = String(index + 1);
      return {
        // key: `sub${key}`,
        key: type[key - 1],
        // label: type[key - 1],
        label: <Link href={routes[key - 1]}>{type[key - 1]}</Link>,
        icon: React.createElement(icon),
      };
    }
  );

  function handleClick(e) {
    console.log("e", e.key);
    const selectedOption = [...selectedOption];
    selectedOption[0] = e.key;
    console.log("selectedOption", selectedOption);

    setSelectedOption(selectedOption);

    // if (e.key === "Template") {
    //   router.push("/templates");
    // }
  }

  return (
    <Sider width={200}>
      <Menu
        theme="dark"
        mode="inline"
        // defaultSelectedKeys={selectedOption}
        selectedKeys={selectedOption}
        style={{
          height: "100%",
          borderRight: 0,
        }}
        items={items}
        onClick={handleClick}
      />
    </Sider>
  );
}
