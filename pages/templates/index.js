import { Layout } from "antd";
import Headers from "../../components/Header";
import MenuBar from "../../components/Menu";
// import CreateTemplate from "../../components/template";
import EditorComponent from "../../components/Editor";

export default function Templates() {
  return (
    <Layout>
      <Headers></Headers>
      <Layout style={{ background: "#121416" }}>
        <MenuBar></MenuBar>
        {/* <CreateTemplate></CreateTemplate> */}
        <EditorComponent></EditorComponent>
      </Layout>
    </Layout>
  );
}
