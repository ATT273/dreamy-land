import React from "react";
import Nav from "../_components/layout/nav/Nav";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative w-full h-full">
      <Nav className="sticky bg-white dark:bg-slate-700" listClassName="bg-pink-200 dark:bg-zinc-700" />
      {children}
    </div>
  );
};

export default layout;
