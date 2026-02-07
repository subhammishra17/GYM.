import React, { useState } from "react";
import { BiSolidSun } from "react-icons/bi";

function Dark() {
  const [theme, setTheme] = useState("light");

  return (
    <div
      onClick={() =>
        setTheme(theme === "light" ? "dark" : "light")
      }
      className="text-2xl cursor-pointer"
    >
      <BiSolidSun />
    </div>
  );
}

export default Dark;
