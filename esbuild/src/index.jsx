import * as reactDOM from 'react-dom/client';
import App from './App';
import React from "react";


const $ = globalThis.document.querySelector.bind(document);
const root = $("#root");

const app = reactDOM.createRoot(root);

app.render(<App/>);