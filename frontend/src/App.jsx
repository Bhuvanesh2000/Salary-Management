import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

function App() {
  const columns = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'employeeName', headerName: 'Employee Name', width: 250 },
    { field: 'salary', headerName: 'Salary', width: 150 },
  ];

  const rows = [
    { id: 1, employeeName: 'Placeholder Name', salary: 100000 },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-slate-100 font-sans">
      {/* Header */}
      <header className="px-6 py-4 border-b border-slate-700/50 bg-slate-800/80 backdrop-blur-md sticky top-0 z-50 shadow-sm flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight text-white">
          Salary Management System
        </h1>
        <div className="flex gap-4">
          <button className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Dashboard
          </button>
          <button className="text-sm font-medium bg-indigo-500 hover:bg-indigo-400 text-white px-4 py-2 rounded-lg transition-all shadow-lg hover:shadow-indigo-500/25">
            + Add Employee
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 md:px-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Stat Card */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm shadow-xl relative overflow-hidden">
            <h3 className="text-slate-400 text-sm font-medium mb-2">Total Employees</h3>
            <p className="text-3xl font-bold text-indigo-400">10,000</p>
          </div>
        </div>

        {/* MUI Data Grid Section */}
        <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl shadow-xl overflow-hidden backdrop-blur-md">
          <div className="p-6 border-b border-slate-700/50 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-white">Employee Directory</h2>
          </div>
          <div className="p-4" style={{ height: 500, width: '100%' }}>
            <Box sx={{ height: 400, width: '100%' }}>
              <DataGrid
                rows={rows}
                columns={columns}
                pageSizeOptions={[5, 10, 25]}
                initialState={{
                  pagination: { paginationModel: { page: 0, pageSize: 5 } },
                }}
                checkboxSelection
                disableRowSelectionOnClick
                sx={{
                  border: 0,
                  color: 'text.primary',
                  '& .MuiDataGrid-cell': { borderColor: 'rgba(255,255,255,0.05)' },
                  '& .MuiDataGrid-columnHeaders': { borderBottom: '1px solid rgba(255,255,255,0.1)' },
                  '& .MuiDataGrid-footerContainer': { borderTop: '1px solid rgba(255,255,255,0.1)' },
                  '& .MuiTablePagination-root': { color: '#f8fafc' }
                }}
              />
            </Box>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
