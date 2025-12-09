import React from "react";
import { createRoot } from "react-dom/client";

import Framework7React from "framework7-react";
import Framework7 from "./framework7-components";

import "./i18n";

// @ts-expect-error i know
import "framework7/css/bundle";

import "./app/styles/icons.css";
import "./app/styles/globals.css";
import dayjs from "dayjs";
import "dayjs/locale/uz-latn.js";

import App from "./App";
import { initSDK } from "./init";
import i18n from "./i18n";

Framework7.use(Framework7React);

dayjs.locale(i18n.language === "uz" ? "uz-latn" : i18n.language);

const renderRoot = () => {
  const root = createRoot(document.getElementById("app")!);
  root.render(React.createElement(App));
};

const renderLanding = () => {
  console.log("something went wrong");
};

initSDK()
  .then(() => {
    renderRoot();
  })
  .catch((e) => {
    renderLanding();
    console.error(e);
    return;
  });
