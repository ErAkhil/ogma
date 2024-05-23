// pages/__app.js
import React from "react";
import App from "next/app";
import "../styles/global.css"; // import global styles

class MyApp extends App {
  render() {
    const { Component, pageProps } = this.props;
    return <Component {...pageProps} />;
  }
}

export default MyApp;
