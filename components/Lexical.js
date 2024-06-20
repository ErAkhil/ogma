import { useState, useEffect, useContext } from "react";
import ExampleTheme from "./themes/ExampleTheme";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
// import { LexicalOnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import LexicalErrorBoundary from "@lexical/react/LexicalErrorBoundary";
import TreeViewPlugin from "./lexical_plugins/TreeViewPlugin";
import ToolbarPlugin from "./lexical_plugins/ToolbarPlugin";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { TableCellNode, TableNode, TableRowNode } from "@lexical/table";
import { ListItemNode, ListNode } from "@lexical/list";
import { CodeHighlightNode, CodeNode } from "@lexical/code";
import { AutoLinkNode, LinkNode } from "@lexical/link";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin";
import { TRANSFORMERS } from "@lexical/markdown";
import PropertyBar from "./PropertyBar";
import NoSSR from "react-no-ssr";
import ListMaxIndentLevelPlugin from "./lexical_plugins/ListMaxIndentLevelPlugin";
import CodeHighlightPlugin from "./lexical_plugins/CodeHighlightPlugin";
import AutoLinkPlugin from "./lexical_plugins/AutoLinkPlugin";
import styles from "../styles/Lexical.module.css";
import BarChart from "../components/echartsBar";
import CustomButton from "./Button";
// import { usePDF } from "react-to-pdf";
import { useNotification } from "./NotificationContext";
import { TemplatesContext } from "./TemplatesContext";
import ChartDash from "./PBar/ChartDash";
import generatePDF, { Resolution, Margin } from "react-to-pdf";
import ChartPlugin from "./lexical_plugins/ChartPlugin";
import { ChartNode } from "./lexical_nodes/ChartNode";

function Placeholder() {
  return (
    <div className={styles["editor-placeholder"]}>Enter some rich text...</div>
  );
}

export default function LexicalEditor() {
  const lexicalEditorConfig = {
    // editorState:
    //   '{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"jkdadjkdsk ","type":"text","version":1}],"direction":"ltr","format":"center","indent":0,"type":"paragraph","version":1,"textFormat":0}],"direction":"ltr","format":"","indent":0,"type":"root","version":1}}',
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
      ChartNode,
    ],
  };
  const { templatesData, saveTemplate, selectedTemplate, setSelectedTemplate } =
    useContext(TemplatesContext);
  const [editorConfig, setEditorConfig] = useState(lexicalEditorConfig);
  const [lexicalEditorState, setEditorState] = useState("");
  const [visId, setVisId] = useState(null);
  const [templateName, setTemplateName] = useState("Demo Template");
  const [barData, setBarData] = useState(null);
  // const [templatesData, setTemplatesData] = useState(null);
  // const { toPDF, targetRef } = usePDF({ filename: "page.pdf" });

  const [xValue, setXValue] = useState(0);
  const [yValue, setYValue] = useState(0);
  const [wValue, setWValue] = useState(0);
  const [hValue, setHValue] = useState(0);

  const openNotification = useNotification();

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch("http://localhost:8000/getTemplates");

  //       if (!response.ok) {
  //         throw new Error("Network response was not ok");
  //       }

  //       const jsonData = await response.json();
  //       setTemplatesData(jsonData);
  //     } catch (error) {
  //       console.error("Error fetching data:", error);
  //     }
  //   };

  //   fetchData(); // Call the fetchData function when the component mounts
  // }, []);

  useEffect(() => {
    if (selectedTemplate && selectedTemplate.template_data) {
      setEditorState(selectedTemplate.template_data.content || "");
      setBarData(selectedTemplate.template_data.vis_data || null);
      setVisId(selectedTemplate.id);
      setTemplateName(selectedTemplate.template_name);
    }
  }, [selectedTemplate]);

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
        // vis_data: barData,
      },
    };
    try {
      const savedTemplate = await saveTemplate(reqData);
      setVisId(savedTemplate.id);
      // const response = await fetch("http://localhost:8000/saveTemplate", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify(reqData),
      // });

      // if (!response.ok) {
      //   throw new Error("Network response was not ok");
      // }

      // const jsonData = await response.json();

      // setVisId(jsonData.id);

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
    setEditorState(JSON.stringify(editorState));
  };

  const handleBarClick = (params) => {
    // Do something with the clicked bar data
    console.log("Bar clicked:", params.value);
    setXValue(params.name);
    setYValue(params.value);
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
            {barData && <ChartPlugin chartData={barData} />}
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
            {/* {barData && (
              <div>
                <BarChart data={barData} onBarClick={handleBarClick}></BarChart>
                {/* <ChartDash /> 
              </div>
            )} */}
          </div>
          <div style={{ display: "flex" }}>
            <CustomButton text="Save Template" onClick={handleSave} />
            <div style={{ marginLeft: "1vh" }}>
              <CustomButton
                text="Download Template"
                onClick={handleDownloadPdf}
              />
            </div>
          </div>
        </div>
      </LexicalComposer>
      <PropertyBar x={xValue} y={yValue} />
    </>
  );
}
