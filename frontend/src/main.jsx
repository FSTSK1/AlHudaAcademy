import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import UserContextProvider from "./context/UserContext";
import { CourseProvider } from "./context/CourseContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <UserContextProvider>
      <CourseProvider>
        <App />
      </CourseProvider>
    </UserContextProvider>
  </BrowserRouter>
);
