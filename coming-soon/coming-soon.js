import { mountSands } from "./chromatic-sands.js";

const field = document.querySelector("[data-standalone-sands]");
const canvas = field?.querySelector("canvas");
if (canvas) mountSands(field, canvas);
