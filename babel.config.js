// babel.config.js
module.exports = function (api) {
  api.cache(true);

  const presets = ["next/babel"];
  const plugins = [];

  // Exclude rc-util from being transpiled
  const ignorePackages = ["rc-util"];

  return {
    presets,
    plugins,
    ignore: ignorePackages.map(
      (pkg) => new RegExp(`node_modules[\\\\/]${pkg}`)
    ),
  };
};
