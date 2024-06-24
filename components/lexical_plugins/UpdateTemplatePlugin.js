import { useEffect, useContext } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { TemplatesContext } from "./../TemplatesContext";

const UpdateTemplatePlugin = () => {
  const [editor] = useLexicalComposerContext();

  const { templatesData, saveTemplate, selectedTemplate, setSelectedTemplate } =
    useContext(TemplatesContext);

  useEffect(() => {
    if (selectedTemplate && selectedTemplate.template_data) {
      console.log("content", selectedTemplate.template_data.content);

      //   setEditorConfig((prevConfig) => ({
      //     ...prevConfig,
      //     editorState: selectedTemplate.template_data.content,
      //   }));

      const editorState = editor.parseEditorState(
        selectedTemplate.template_data.content
      );
      editor.setEditorState(editorState);
      // setEditorState(selectedTemplate.template_data.content || "");
      //   setBarData(selectedTemplate.template_data.vis_data || null);
      //   setTemplateId(selectedTemplate.id);
      //   setTemplateName(selectedTemplate.template_name);
    }
  }, [selectedTemplate]);

  return <div>{/* Your editor code here */}</div>;
};

export default UpdateTemplatePlugin;
