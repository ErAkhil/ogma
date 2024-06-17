import { useState, useEffect } from "react";
import ExampleTheme from "./themes/ExampleTheme";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
// import { LexicalOnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import LexicalErrorBoundary from "@lexical/react/LexicalErrorBoundary";
import TreeViewPlugin from "./plugins/TreeViewPlugin";
import ToolbarPlugin from "./plugins/ToolbarPlugin";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { TableCellNode, TableNode, TableRowNode } from "@lexical/table";
import { ListItemNode, ListNode } from "@lexical/list";
import { CodeHighlightNode, CodeNode } from "@lexical/code";
import { AutoLinkNode, LinkNode } from "@lexical/link";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin";
import { TRANSFORMERS } from "@lexical/markdown";
import NoSSR from "react-no-ssr";

import ListMaxIndentLevelPlugin from "./plugins/ListMaxIndentLevelPlugin";
import CodeHighlightPlugin from "./plugins/CodeHighlightPlugin";
import AutoLinkPlugin from "./plugins/AutoLinkPlugin";
import styles from "../styles/Lexical.module.css";
// import { LexicalAutoEmbedPlugin } from "@lexical/react/LexicalAutoEmbedPlugin";
import BarChart from "../components/echartsBar";
import CustomButton from "./Button";
// import { usePDF } from "react-to-pdf";
import { useNotification } from "./NotificationContext";
import generatePDF, { Resolution, Margin } from "react-to-pdf";

function Placeholder() {
  return (
    <div className={styles["editor-placeholder"]}>Enter some rich text...</div>
  );
}

// const editorConfig = {
//   // editorState:
//   //   '{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"jkdadjkdsk ","type":"text","version":1}],"direction":"ltr","format":"center","indent":0,"type":"paragraph","version":1,"textFormat":0}],"direction":"ltr","format":"","indent":0,"type":"root","version":1}}',

//   // The editor theme
//   theme: ExampleTheme,
//   // Handling of errors during update
//   onError(error) {
//     throw error;
//   },

//   // Any custom nodes go here
//   nodes: [
//     HeadingNode,
//     ListNode,
//     ListItemNode,
//     QuoteNode,
//     CodeNode,
//     CodeHighlightNode,
//     TableNode,
//     TableCellNode,
//     TableRowNode,
//     AutoLinkNode,
//     LinkNode,
//   ],
// };

export default function LexicalEditor() {
  const lexicalEditorConfig = {
    // editorState:
    //   '{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"jkdadjkdsk ","type":"text","version":1}],"direction":"ltr","format":"center","indent":0,"type":"paragraph","version":1,"textFormat":0}],"direction":"ltr","format":"","indent":0,"type":"root","version":1}}',

    // The editor theme
    theme: ExampleTheme,
    // Handling of errors during update
    onError(error) {
      throw error;
    },

    // Any custom nodes go here
    nodes: [
      HeadingNode,
      ListNode,
      ListItemNode,
      QuoteNode,
      CodeNode,
      CodeHighlightNode,
      TableNode,
      TableCellNode,
      TableRowNode,
      AutoLinkNode,
      LinkNode,
    ],
  };

  const [editorConfig, setEditorConfig] = useState(lexicalEditorConfig);
  const [lexicalEditorState, setEditorSate] = useState("");
  const [visId, setVisId] = useState(null);
  const [templateName, setTemplateName] = useState("Demo Template");
  const [barData, setBarData] = useState(null);
  const [templatesData, setTemplatesData] = useState(null);
  // const { toPDF, targetRef } = usePDF({ filename: "page.pdf" });

  const openNotification = useNotification();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8000/getTemplates");

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const jsonData = await response.json();
        setTemplatesData(jsonData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData(); // Call the fetchData function when the component mounts
  }, []);

  const handleChildStateChange = (visData) => {
    // Do something with the new state received from the child
    setBarData(visData);
  };

  const handleSave = async () => {
    const reqData = {
      id: visId,
      template_name: templateName,
      template_data: {
        content: lexicalEditorState,
        vis_data: barData,
      },
    };
    try {
      const response = await fetch("http://localhost:8000/saveTemplate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(reqData),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const jsonData = await response.json();

      setVisId(jsonData.id);

      openNotification(
        "topRight",
        "Template Saved",
        "Template has been saved successfully."
      );
      // showNotify("topRight");
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleChange = (editorState) => {
    // const editorData = JSON.stringify(editorState);
    setEditorSate(JSON.stringify(editorState));
  };

  const handleDownloadPdf = () => {
    const options = {
      filename: "template.pdf",
      method: "save",
      // default is Resolution.MEDIUM = 3, which should be enough, higher values
      // increases the image quality but also the size of the PDF, so be careful
      // using values higher than 10 when having multiple pages generated, it
      // might cause the page to crash or hang.
      resolution: Resolution.HIGH,
      page: {
        // margin is in MM, default is Margin.NONE = 0
        margin: Margin.SMALL,
        // default is 'A4'
        format: "letter",
        // default is 'portrait'
        orientation: "landscape",
      },
      canvas: {
        // default is 'image/jpeg' for better size performance
        mimeType: "image/png",
        qualityRatio: 1,
      },
      // Customize any value passed to the jsPDF instance and html2canvas
      // function. You probably will not need this and things can break,
      // so use with caution.
      overrides: {
        // see https://artskydj.github.io/jsPDF/docs/jsPDF.html for more options
        pdf: {
          compress: true,
        },
        // see https://html2canvas.hertzen.com/configuration for more options
        canvas: {
          useCORS: true,
        },
      },
    };

    const getTargetElement = () => document.getElementById("lexical-editor");
    generatePDF(getTargetElement, options);
  };

  return (
    <>
      <LexicalComposer initialConfig={editorConfig}>
        <div className={styles["editor-container"]}>
          <NoSSR>
            <ToolbarPlugin onSelectState={handleChildStateChange} />
          </NoSSR>
          <button onClick={handleDownloadPdf}>Download PDF</button>
          <div
            id="lexical-editor"
            className={styles["editor-inner"]}
            // ref={targetRef}
          >
            <RichTextPlugin
              contentEditable={
                <ContentEditable
                  className={styles["editor-input"]}
                  onChange={handleChange}
                />
              }
              placeholder={<Placeholder />}
              ErrorBoundary={LexicalErrorBoundary}
            />
            {/* <LexicalOnChangePlugin onChange={handleChange} /> */}
            <OnChangePlugin onChange={handleChange} />
            <HistoryPlugin />
            {/* <TreeViewPlugin /> */}
            <AutoFocusPlugin />
            <CodeHighlightPlugin />
            <ListPlugin />
            <LinkPlugin />
            <AutoLinkPlugin />
            <ListMaxIndentLevelPlugin maxDepth={7} />
            <MarkdownShortcutPlugin transformers={TRANSFORMERS} />
            {barData && (
              <div>
                <BarChart data={barData}></BarChart>
              </div>
            )}
          </div>
          <CustomButton text="Save" onClick={handleSave} />
        </div>
      </LexicalComposer>
    </>
  );
}
