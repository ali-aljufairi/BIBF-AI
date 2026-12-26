import { useRouter } from "next/router";
import React from "react";
import Footer from "./footer";
import Header from "./header";

type Props = {
  children: React.ReactNode;
};

const Layout = ({ children }: Props) => {
  const router = useRouter();
  return (
    <div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)] overflow-hidden">
      <Header />
      <div key={router.query.slug?.toString()} className="min-w-0 overflow-auto [overflow-wrap:anywhere]">
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
