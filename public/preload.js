"use strict";
const fs = require("fs");
window.preload = window.preload || {};
const saveFile = async (filePath, buffer) => {
  await fs.promises.writeFile(filePath, buffer);
  return true;
};
const readFile = async (filePath) => {
  return fs.promises.readFile(filePath, { encoding: "utf-8" });
};
ztools.onPluginEnter((res) => {
  console.log('插件进入，接收数据：', res);
  window._ztools_entry = res;
});
Object.assign(window.preload, { saveFile, readFile });
