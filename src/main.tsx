import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./portfolio.css";
import "lenis/dist/lenis.css";
import "./work.css";

createRoot(document.getElementById("root")!).render(<App />);
