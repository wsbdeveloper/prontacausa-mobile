const { getDefaultConfig } = require('expo/metro-config');
const exclusionList = require('metro-config/src/defaults/exclusionList');
const path = require('path');

const projectRoot = __dirname;

const config = getDefaultConfig(projectRoot);

// Reduce file watchers by excluding large/unrelated directories from the bundler
config.resolver = config.resolver || {};
config.resolver.blockList = exclusionList([
  new RegExp(`${path.resolve(projectRoot, 'lib')}/.*`),
  new RegExp(`${path.resolve(projectRoot, '..', 'backend')}/.*`),
  new RegExp(`${path.resolve(projectRoot, '..', 'web')}/.*`),
]);

module.exports = config;

