import React from "react";
import App from "./utils";
import reactDOM from "react-dom/client"

const $ = globalThis.document.querySelector.bind(document);

const root = $("#root")

const app = reactDOM.createRoot(root);

app.render(<App />);