// pages/__app.js
import React from "react";
import App from "next/app";
import "../styles/global.css"; // import global styles
import { NotificationProvider } from "../components/NotificationContext";
import { TemplatesProvider } from "../components/TemplatesContext";

class MyApp extends App {
  render() {
    const { Component, pageProps } = this.props;
    return (
      <TemplatesProvider>
        <NotificationProvider>
          <Component {...pageProps} />;
        </NotificationProvider>
      </TemplatesProvider>
    );
  }
}

export default MyApp;
