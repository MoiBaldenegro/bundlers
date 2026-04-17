import React from 'react';
import * as reactDOM from "react-dom/client";

const $ = globalThis.document.querySelector.bind(document);
const root = $("#root");

const Component = () => {
    return <h1>Webpack is working!</h1>
}

const app = reactDOM.createRoot(root);

app.render(<Component />);