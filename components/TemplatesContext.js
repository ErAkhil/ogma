import React, { createContext, useState, useEffect } from "react";
// import { useNotification } from "./NotificationContext";

export const TemplatesContext = createContext();

export const TemplatesProvider = ({ children }) => {
  // const openNotification = useNotification();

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
      // openNotification(
      //   "topRight",
      //   "Something went wrong.",
      //   "Please try again!"
      // );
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
      setSelectedTemplate(jsonData);
      fetchTemplates();
      return jsonData;
    } catch (error) {
      console.error("Error saving data:", error);
      // openNotification(
      //   "topRight",
      //   "Something went wrong.",
      //   "Please try again!"
      // );
      // throw error;
    }
  };

  const selectTemplate = (templateId) => {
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
        setTemplatesData,
      }}
    >
      {children}
    </TemplatesContext.Provider>
  );
};
