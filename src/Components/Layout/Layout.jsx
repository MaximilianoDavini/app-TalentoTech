import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Style from "./Layout.module.css";

function Layout() {
  return (
    <div className={Style.app}>
      <Header />
      <main className={Style.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
