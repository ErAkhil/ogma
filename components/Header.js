import { Layout } from "antd";
const { Header } = Layout;

export default function Headers() {
  return (
    <Header
      style={{
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="demo-logo" />
    </Header>
  );
}
