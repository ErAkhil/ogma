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
      const res = await fetch("http://localhost:8000/getTemplates");

      const jsonData = await res.json();

      if (jsonData.success) {
        const response = jsonData.response;
        setTemplatesData(response);
      }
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
      const res = await fetch("http://localhost:8000/saveTemplate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(template),
      });

      const jsonData = await res.json();

      const response = jsonData.response;
      if (jsonData.success) {
        setSelectedTemplate(response);
        fetchTemplates();
      }
      return response;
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
