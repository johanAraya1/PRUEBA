const { getDefaultConfig } = require('expo/metro-config');

/**
 * Configuración de Metro simplificada para resolver problemas de módulos nativos
 * Especialmente importante para PlatformConstants y otros módulos de Expo
 */
const config = getDefaultConfig(__dirname);

// Configuración básica para resolver módulos nativos
config.resolver.sourceExts.push('cjs');
config.resolver.platforms = ['native', 'android', 'ios', 'web'];

// Asegurar que los módulos de Expo se resuelvan correctamente
config.resolver.nodeModulesPaths = [
  require('path').resolve(__dirname, 'node_modules'),
];

module.exports = config;