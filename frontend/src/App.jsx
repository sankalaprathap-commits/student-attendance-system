import { useState } from "react";
import AppRoutes from "./routes/AppRoutes";

function App() {

  const [darkMode, setDarkMode] =
  useState(false);

  return (

    <div
      className={
        darkMode
        ? "dark-theme"
        : ""
      }
    >

      <AppRoutes />

    </div>

  );

}

export default App;