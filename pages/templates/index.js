import { Layout } from "antd";
import Headers from "../../components/Header";
import MenuBar from "../../components/Menu";
// import CreateTemplate from "../../components/template";
import LexicalEditor from "../../components/Lexical";
import ChartLibrary from "../../components/ChartLibrary";

export default function Templates() {
  return (
    <Layout>
      <Headers></Headers>
      <Layout style={{ background: "#121416" }}>
        <MenuBar></MenuBar>
        <LexicalEditor />
      </Layout>
    </Layout>
  );
}
