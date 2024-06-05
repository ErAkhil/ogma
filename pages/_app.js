// pages/__app.js
import React from "react";
import App from "next/app";
import "../styles/global.css"; // import global styles
import { NotificationProvider } from "../components/NotificationContext";

class MyApp extends App {
  render() {
    const { Component, pageProps } = this.props;
    return (
      <NotificationProvider>
        <Component {...pageProps} />;
      </NotificationProvider>
    );
  }
}

export default MyApp;
