import { useState, useEffect, useCallback } from 'react';
import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import AddEmployeeModal from './AddEmployeeModal';
import EditEmployeeModal from './EditEmployeeModal';

function App() {
  const columns = [
    { field: 'hash_id', headerName: 'ID', width: 120 },
    { field: 'full_name', headerName: 'Employee Name', flex: 1, minWidth: 200 },
    { field: 'email', headerName: 'Email', flex: 1, minWidth: 220 },
    { field: 'job_title', headerName: 'Job Title', width: 180 },
    { field: 'department', headerName: 'Department', width: 150 },
    { field: 'country', headerName: 'Country', width: 120 },
    { field: 'grade', headerName: 'Grade', width: 90 },
    { 
      field: 'salary', 
      headerName: 'Salary', 
      width: 130,
      renderCell: (params) => {
        return new Intl.NumberFormat('en-US', { 
          style: 'currency', 
          currency: params.row.currency || 'USD',
          maximumFractionDigits: 0
        }).format(params.value);
      }
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <div className="flex gap-2 items-center h-full">
          <button
            onClick={() => {
              setSelectedEmployee(params.row);
              setIsEditModalOpen(true);
            }}
            className="text-indigo-400 hover:text-indigo-300 font-medium px-2 rounded transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => handleDelete(params.row.id)}
            className="text-red-400 hover:text-red-300 font-medium px-2 rounded transition-colors"
          >
            Delete
          </button>
        </div>
      )
    }
  ];

  const [rows, setRows] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });

  const fetchEmployees = useCallback(async () => {
    let active = true;
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:5124/employees?page=${paginationModel.page}&pageSize=${paginationModel.pageSize}`);
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      
      if (!active) return;
      
      setRows(data.data || []);
      setTotalCount(data.total || 0);
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      if (active) setLoading(false);
    }

    return () => { active = false; };
  }, [paginationModel.page, paginationModel.pageSize]);

  useEffect(() => {
    const cleanup = fetchEmployees();
    return () => cleanup && typeof cleanup.then !== 'function' && cleanup;
  }, [fetchEmployees]);

  const handleModalSuccess = () => {
    setIsModalOpen(false);
    fetchEmployees(); // Immediately reload data when a new employee is added
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    
    try {
      const response = await fetch(`http://localhost:5124/employees/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) throw new Error('Failed to delete employee');
      
      fetchEmployees();
    } catch (error) {
      console.error('Error deleting employee:', error);
      alert('Error deleting employee.');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-slate-100 font-sans relative">
      {/* Header */}
      <header className="px-6 py-4 border-b border-slate-700/50 bg-slate-800/80 backdrop-blur-md sticky top-0 z-50 shadow-sm flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight text-white">
          Salary Management System
        </h1>
        <div className="flex gap-4">
          <button className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Dashboard
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="text-sm font-medium bg-indigo-500 hover:bg-indigo-400 text-white px-4 py-2 rounded-lg transition-all shadow-lg hover:shadow-indigo-500/25">
            + Add Employee
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 md:px-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Stat Card 1 */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm shadow-xl relative overflow-hidden flex justify-between items-center">
            <h3 className="text-slate-400 text-sm font-medium">Active Employees</h3>
            <p className="text-4xl font-bold text-indigo-400">{totalCount.toLocaleString()}</p>
          </div>
        </div>

        {/* MUI Data Grid Section */}
        <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl shadow-xl overflow-hidden backdrop-blur-md">
          <div className="p-6 border-b border-slate-700/50 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-white">Employee Directory</h2>
          </div>
          <div className="p-4" style={{ height: 600, width: '100%' }}>
            <Box sx={{ height: '100%', width: '100%' }}>
              <DataGrid
                rows={rows}
                columns={columns}
                rowCount={totalCount}
                loading={loading}
                pageSizeOptions={[5, 10, 25, 50, 100]}
                paginationModel={paginationModel}
                paginationMode="server"
                onPaginationModelChange={setPaginationModel}
                disableRowSelectionOnClick
                sx={{
                  border: 0,
                  color: 'text.primary',
                  '& .MuiDataGrid-cell': { borderColor: 'rgba(255,255,255,0.05)' },
                  '& .MuiDataGrid-columnHeaders': { borderBottom: '1px solid rgba(255,255,255,0.1)' },
                  '& .MuiDataGrid-footerContainer': { borderTop: '1px solid rgba(255,255,255,0.1)' },
                  '& .MuiTablePagination-root': { color: '#f8fafc' },
                  '& .MuiDataGrid-filler': { display: 'none' }
                }}
              />
            </Box>
          </div>
        </div>
      </main>

      <AddEmployeeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={handleModalSuccess} 
      />

      <EditEmployeeModal 
        isOpen={isEditModalOpen} 
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedEmployee(null);
        }} 
        onSuccess={() => {
          setIsEditModalOpen(false);
          setSelectedEmployee(null);
          fetchEmployees();
        }}
        employee={selectedEmployee}
      />
    </div>
  );
}

export default App;
