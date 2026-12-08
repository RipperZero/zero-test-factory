import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";

// polyfill for(lvh svh dvh)
// @see https://github.com/joppuyo/large-small-dynamic-viewport-units-polyfill
import "large-small-dynamic-viewport-units-polyfill";

import { AppRoot } from "./AppRoot";
import "./main.css";

let root: Root | undefined = undefined;

// const render = (props?: QiankunProps) => {
const render = () => {
  // const container = props?.container;

  // const rootContainer = !!container
  //   ? container.querySelector("#zero-test-factory-root")
  //   : document.getElementById("zero-test-factory-root");

  const rootContainer = document.getElementById("zero-test-factory-root");

  root = createRoot(rootContainer as HTMLElement);

  root.render(
    <StrictMode>
      <AppRoot />
    </StrictMode>,
  );
};

render();
