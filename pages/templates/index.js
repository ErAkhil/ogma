import { useContext } from "react";
import { Layout } from "antd";
import Headers from "../../components/Header";
import MenuBar from "../../components/Menu";
import LexicalEditor from "../../components/Lexical";
import TemplateOption from "../../components/TemplateOption";
import { TemplatesContext } from "./../../components/TemplatesContext";

const { Header, Content, Sider } = Layout;
import NoSSR from "react-no-ssr";
import dynamic from "next/dynamic";

// const LexicalEditor = dynamic(() => import("../../components/Lexical"), {
//   ssr: false,
// });

export default function Templates() {
  const { selectedTemplate } = useContext(TemplatesContext);

  return (
    <Layout>
      <MenuBar selectedOption="Template" />
      <Layout style={{ background: "#121416" }}>
        <Headers title="Template" />
        <Layout>
          <Content>
            <div
              style={{
                display: "flex",
                padding: 10,
                background: "#121416",
                height: "100%",
              }}
            >
              <TemplateOption style={{ widh: "200px" }} />
              {selectedTemplate && <LexicalEditor />}
            </div>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
}
