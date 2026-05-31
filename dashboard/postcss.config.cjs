const path = require('path');
const tw = require(path.join(__dirname, 'node_modules', 'tailwindcss'));
const ap = require(path.join(__dirname, 'node_modules', 'autoprefixer'));

module.exports = {
  plugins: [
    tw({ config: path.join(__dirname, 'tailwind.config.cjs') }),
    ap,
  ],
};
