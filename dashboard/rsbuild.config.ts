import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import moduleFederationConfig from './module-federation.config';

export default defineConfig({
  plugins: [pluginReact(), pluginModuleFederation({ ...moduleFederationConfig, dts: true })],
  server: {
    port: 3001,
    cors: true,
  },
  output: {
    // Crucial: ensures the Shell knows where to find Dashboard chunks
    assetPrefix: 'http://localhost:3001/',
  },
});
