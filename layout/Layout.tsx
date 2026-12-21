import Header from "./Header/Header";
import Footer from "@/layout/Footer/Footer";
import React from "react";

export default function Layout({children,}: { children: React.ReactNode }) {
    return <>
        <Header/>
        {children}
        <Footer/>
    </>;
}
