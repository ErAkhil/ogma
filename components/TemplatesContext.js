import React, { createContext, useState, useEffect } from "react";

export const TemplatesContext = createContext();

export const TemplatesProvider = ({ children }) => {
  const [templatesData, setTemplatesData] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState({});

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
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

  const saveTemplate = async (template) => {
    try {
      const response = await fetch("http://localhost:8000/saveTemplate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(template),
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const jsonData = await response.json();
      setTemplatesData((prevData) => [...prevData, jsonData]);
      console.log(jsonData);
      return jsonData;
    } catch (error) {
      console.error("Error saving data:", error);
      throw error;
    }
  };

  const selectTemplate = (templateId) => {
    console.timeLog(templateId, "hj");
    const template = templatesData.find((t) => t.id == templateId.id);
    setSelectedTemplate(template);
  };

  return (
    <TemplatesContext.Provider
      value={{
        templatesData,
        selectedTemplate,
        fetchTemplates,
        saveTemplate,
        selectTemplate,
        setSelectedTemplate,
      }}
    >
      {children}
    </TemplatesContext.Provider>
  );
};
