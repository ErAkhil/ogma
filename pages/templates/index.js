import { useContext } from "react";
import { Layout } from "antd";
import Headers from "../../components/Header";
import MenuBar from "../../components/Menu";
import LexicalEditor from "../../components/Lexical";
import TemplateOption from "../../components/TemplateOption";
import { TemplatesContext } from "./../../components/TemplatesContext";

const { Header, Content, Sider } = Layout;

export default function Templates() {
  const { selectedTemplate } = useContext(TemplatesContext);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider width={200} style={{ background: "#121416", minHeight: "100vh" }}>
        <MenuBar selectedOption="Template" />
      </Sider>
      <Layout style={{ background: "#121416" }}>
        <Header style={{ background: "#fff", padding: 0, width: "100vw" }}>
          <Headers />
        </Header>
        <Layout>
          <Content>
            <div
              style={{
                display: "flex",
                padding: 24,
                background: "#121416",
                height: "118vh",
              }}
            >
              <TemplateOption />
              {selectedTemplate && <LexicalEditor />}
            </div>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
}
