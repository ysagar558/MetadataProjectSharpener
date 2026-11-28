import Image from "next/image";
import React from "react";
// import { exportPages } from "next/dist/export/worker";

export const metadata={
  title:"This is Homepage",
  description:"Welcome to my blog page"
}

export default function Home() {
  return (
    <div>
      <h1>Welcome to my Blog</h1>
      <p>This is my homepage</p>
    </div>
  );
}
