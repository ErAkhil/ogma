import { Layout, Input } from "antd";
import { BellOutlined, ZoomInOutlined } from "@ant-design/icons";

const { Header } = Layout;
const { Search } = Input;

export default function Headers({ title }) {
  return (
    <Header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        // backgroundColor: "#1f1f1f",
        color: "#fff",
        paddingLeft: "16px",
        paddingRight: "16px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <div className="demo-logo" />
        <h2 style={{ marginLeft: "16px", color: "#fff" }}>{title}</h2>
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        <Search
          placeholder="Search Documents"
          // onSearch={onSearch}
          style={{
            maxWidth: "300px",
            marginRight: "16px",
            color: "white",
            backgroundColor: "#1f1f1f",
          }}
        />
        <BellOutlined style={{ color: "#fff", fontSize: "24px" }} />
        <ZoomInOutlined
          style={{ color: "#fff", fontSize: "16px", marginRight: "16px" }}
        />
        <span style={{ color: "#fff", marginRight: "16px" }}>100%</span>
      </div>
    </Header>
  );
}
