// Editor.js

// import React, { useRef, useEffect } from "react";
// import EditorJS from "@editorjs/editorjs";

// export default function Template() {
//   const editorInstance = useRef(null);

//   useEffect(() => {
//     // Initialize the EditorJS instance
//     editorInstance.current = new EditorJS({
//       holder: "editor",
//       autofocus: true,
//       tools: {},
//       data: {
//         blocks: [
//           // You can pre-fill the editor with some data if needed
//         ],
//       },
//     });

//     return () => {
//       // Cleanup function to destroy the EditorJS instance
//       if (editorInstance.current) {
//         editorInstance.current.destroy();
//       }
//     };
//   }, []);

//   return (
//     <div>
//       <input type="text" placeholder="Enter title..." />
//       <div id="editor"></div>
//     </div>
//   );
// }

import { Layout, Typography, Input } from "antd";
import styles from "../styles/Template.module.css";

const { Header } = Layout;

const { Title, Text } = Typography;

export default function CreateTemplate() {
  return (
    <Layout>
      <Header>
        <Text style={{ color: "white !important", left: 0 }}>Insert Chart</Text>
      </Header>
      <Layout className={styles.container}>
        <Title className={styles.title}>Template</Title>
        <Input className={styles.inputBox} placeholder="Enter your text here" />
        <div className={styles.visualizationContainer}>
          {/* Add your visualization components here */}
        </div>
      </Layout>
    </Layout>
  );
}
