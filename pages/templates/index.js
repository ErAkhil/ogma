"use client";
import { Layout } from "antd";
import Headers from "../../components/Header";
import MenuBar from "../../components/Menu";
import LexicalEditor from "../../components/Lexical";
import ChartLibrary from "../../components/ChartLibrary";
import NoSSR from "react-no-ssr";
import dynamic from "next/dynamic";

// const LexicalEditor = dynamic(() => import("../../components/Lexical"), {
//   ssr: false,
// });

export default function Templates() {
  return (
    <Layout>
      <Headers></Headers>
      <Layout style={{ background: "#121416" }}>
        <MenuBar></MenuBar>
        {/* <NoSSR> */}
        <LexicalEditor />
        {/* </NoSSR> */}
      </Layout>
    </Layout>
  );
}
