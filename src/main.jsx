import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// import "antd/dist/reset.css"; // же 'antd/dist/antd.css' эгер эски версия колдонсоң

createRoot(document.getElementById("root")).render(
  <>
    <App />
  </>
);
