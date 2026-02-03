import React from 'react';
import Login from './Login/Login';
import Dashboard from './Dashboard/Dashboard';

const Content = () => {
  return false ? <Dashboard user={'test@user.com'} onLogout={() => { }} /> : <Login />;
};

const App = () => (
  <Content />
);

export default App;
