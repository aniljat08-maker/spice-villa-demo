import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import App from "./App";
import { CartProvider } from "./lib/store";
import { theme } from "./data/siteConfig";
import "./index.css";

Object.entries(theme).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
ReactDOM.createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user"><BrowserRouter><CartProvider><App /></CartProvider></BrowserRouter></MotionConfig>
);
