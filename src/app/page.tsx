import { redirect } from "next/navigation";
import React from "react";

const Home: React.FC = () => {
  redirect("/login");
};

export default Home;
