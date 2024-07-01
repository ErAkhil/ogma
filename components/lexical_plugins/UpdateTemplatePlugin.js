/* This component will update the templates data on click of the templates option. */

import { useEffect, useContext } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { TemplatesContext } from "./../TemplatesContext";
import _ from "lodash";

const UpdateTemplatePlugin = () => {
  const [editor] = useLexicalComposerContext();

  const { templatesData, saveTemplate, selectedTemplate, setSelectedTemplate } =
    useContext(TemplatesContext);

  function updateLexicalEditorStates(editorState) {
    const parsedState = editor.parseEditorState(editorState);
    editor.setEditorState(parsedState);
  }

  useEffect(() => {
    if (selectedTemplate && !_.isEmpty(selectedTemplate.template_data)) {
      const editorStateJSONString = selectedTemplate.template_data.content;
      updateLexicalEditorStates(editorStateJSONString);
    } else {
      const initialState =
        '{"root":{"children":[{"children":[],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';
      updateLexicalEditorStates(initialState);
    }
  }, [selectedTemplate]);

  return;
};

export default UpdateTemplatePlugin;
