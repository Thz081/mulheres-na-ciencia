import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

const endpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT;
const websiteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID;
if (endpoint && websiteId) {
  const script = document.createElement("script");
  script.src = endpoint.replace(/\/$/, "") + "/umami";
  script.dataset.websiteId = websiteId;
  document.head.appendChild(script);
}
