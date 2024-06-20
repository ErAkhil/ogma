import { Layout, Modal } from "antd";
import Headers from "../../components/Header";
import MenuBar from "../../components/Menu";
import React, { useState, useEffect } from "react";

export default function Dashboard() {
  const [isModalVisible, setIsModalVisible] = useState(true);

  useEffect(() => {
    setIsModalVisible(true);
  }, []);

  const handleOk = () => {
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  return (
    <Layout>
      <MenuBar selectedOption="Dashboard" />
      <Layout style={{ background: "#121416" }}>
        <Headers title="Dashboard" />
        <div style={{ color: "white" }}>
          <h2>Dashboard</h2>
        </div>
        <Modal
          title="Welcome"
          visible={isModalVisible}
          onOk={handleOk}
          onCancel={handleCancel}
        >
          <p>Welcome to the Dashboard page!</p>
        </Modal>
      </Layout>
    </Layout>
  );
}
