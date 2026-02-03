import React from 'react';
import DataGrid, { Column, Pager, Paging } from 'devextreme-react/data-grid';
import 'devextreme/dist/css/dx.light.css';

const customers = [
  { ID: 1, Name: 'Super Mart', City: 'Tokyo' },
  { ID: 2, Name: 'Electronics Plus', City: 'San Jose' },
];

export interface DashboardProps {
  user: string | null;
  onLogout: () => void;
}

const Dashboard = ({ user, onLogout }: DashboardProps) => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h2 className="text-xl font-bold">Welcome to your Dashboard, {user}!</h2>
        <button
          className="dx-button dx-button-danger dx-button-mode-contained"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>

      <DataGrid
        dataSource={customers}
        showBorders={true}
        columnAutoWidth={true}
      >
        <Paging defaultPageSize={10} />
        <Pager showPageSizeSelector={true} allowedPageSizes={[5, 10, 20]} />
        <Column dataField="ID" width={50} />
        <Column dataField="Name" />
        <Column dataField="City" />
      </DataGrid>
    </div>
  );
};

export default Dashboard;
