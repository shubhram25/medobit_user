const { getDefaultConfig } = require('@expo/metro-config');

// Fix for Node.js < 19.4.0 compatibility
const os = require('os');
if (!os.availableParallelism) {
  os.availableParallelism = () => os.cpus().length;
}

const config = getDefaultConfig(__dirname);

module.exports = config;
