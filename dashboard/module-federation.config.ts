import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'app_dashboard',
  exposes: {
    './Dashboard': './src/Dashboard/Dashboard.tsx',
    './Login': './src/Login/Login.tsx'
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
    'react-router-dom': { singleton: true },
    'devextreme': { singleton: true },
    'devextreme-react': { singleton: true }
  },
});
