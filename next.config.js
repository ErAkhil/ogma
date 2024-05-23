// next.config.js
const path = require("path");

module.exports = {
  webpack: (config) => {
    config.resolve.alias["antd"] = path.join(__dirname, "node_modules/antd");
    return config;
  },
};
