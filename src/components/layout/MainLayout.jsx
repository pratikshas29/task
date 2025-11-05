import React from "react";

import { Outlet } from "react-router-dom";
import Header from "../common/Header";
import Footer from "../common/Footer";
import ScrollToTop from "../../utils/ScrollTop";

export default function MainLayout() {
  return (
    <main className="min-h-screen  w-full ">
      <ScrollToTop />
      <Header />
      <div className="h-16 md:h-20"></div>
      <Outlet />
      {/* <Footer /> */}
    </main>
  );
}