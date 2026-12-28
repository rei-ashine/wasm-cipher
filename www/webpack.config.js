const CopyWebpackPlugin = require("copy-webpack-plugin");
const path = require("path");

// Tells webpack's minimizers to leave copied files alone. Bootstrap is already
// minified, and rewriting it would no longer match its source maps.
const COPY_AS_IS = { minimized: true };

module.exports = {
  // Resolve the entry and copy paths from www/, whatever the working directory
  context: __dirname,
  entry: "./bootstrap.js",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bootstrap.js",
    // Remove files from earlier builds, so deleted or renamed assets are
    // not still served from dist/
    clean: true,
  },
  // serve.js overrides this with "development"
  mode: "production",
  // Source maps are only fetched by dev tools, so their size does not matter
  performance: { assetFilter: (name) => !name.endsWith(".map") },
  plugins: [
    new CopyWebpackPlugin({
      patterns: [
        {
          from: "index.html",
          info: COPY_AS_IS,
        },
        {
          from: "public",
          info: COPY_AS_IS,
        },
        {
          from: "node_modules/bootstrap/dist/css/bootstrap.min.css{,.map}",
          to: "vendor/bootstrap/css/[name][ext]",
          info: COPY_AS_IS,
        },
        {
          from: "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js{,.map}",
          to: "vendor/bootstrap/js/[name][ext]",
          info: COPY_AS_IS,
        },
      ],
    }),
  ],
  experiments: {
    syncWebAssembly: true,
  },
};
