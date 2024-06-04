import { Layout } from "antd";
import Headers from "../../components/Header";
import MenuBar from "../../components/Menu";
// import CreateTemplate from "../../components/template";
import LexicalEditor from "../../components/Lexical";
import TemplateOption from "../../components/TemplateOption";

export default function Templates() {
  return (
    <Layout>
      <Headers></Headers>
      <Layout style={{ background: "#121416" }}>
        <MenuBar></MenuBar>
        <TemplateOption></TemplateOption>
        <LexicalEditor />
      </Layout>
    </Layout>
  );
}
