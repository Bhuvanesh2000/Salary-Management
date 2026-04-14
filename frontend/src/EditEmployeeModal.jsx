import React, { useState, useEffect } from 'react';

const EditEmployeeModal = ({ isOpen, onClose, onSuccess, employee }) => {
  const [formData, setFormData] = useState({
    id: null,
    full_name: '',
    email: '',
    job_title: '',
    department: '',
    country: '',
    currency: 'USD',
    grade: 'G1',
    salary: ''
  });

  useEffect(() => {
    if (employee) {
      setFormData({
        id: employee.id,
        full_name: employee.full_name || '',
        email: employee.email || '',
        job_title: employee.job_title || '',
        department: employee.department || '',
        country: employee.country || '',
        currency: employee.currency || 'USD',
        grade: employee.grade || 'G1',
        salary: employee.salary || ''
      });
    }
  }, [employee]);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [jobTitles, setJobTitles] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    if (isOpen) {
      fetch('http://localhost:5124/metadata')
        .then(res => res.json())
        .then(data => {
          if (data.job_titles) setJobTitles(data.job_titles.sort((a, b) => a.localeCompare(b)));
          if (data.departments) setDepartments(data.departments.sort((a, b) => a.localeCompare(b)));
          if (data.countries) setCountries(data.countries.sort((a, b) => a.localeCompare(b)));
        })
        .catch(err => console.error("Failed to load metadata", err));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const newData = { ...prev, [name]: value };
      
      if (name === 'country') {
        const countryCurrencyMap = {
          'USA': 'USD',
          'UK': 'GBP',
          'India': 'INR',
          'Germany': 'EUR',
          'Canada': 'CAD',
          'Australia': 'AUD',
          'France': 'EUR',
          'Japan': 'JPY',
          'Brazil': 'BRL',
          'Singapore': 'SGD'
        };
        if (countryCurrencyMap[value]) {
          newData.currency = countryCurrencyMap[value];
        }
      }
      
      return newData;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`http://localhost:5124/employees/${formData.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ employee: formData })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update employee');
      }

      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
      <div className="bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg border border-slate-700 overflow-hidden relative">
        <div className="flex justify-between items-center p-6 border-b border-slate-700/50">
          <h2 className="text-xl font-bold text-white">Edit Employee</h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
              <input required type="text" name="full_name" value={formData.full_name} onChange={handleChange} 
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors" 
                placeholder="John Doe" />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-300 mb-1">Email</label>
              <input readOnly type="email" name="email" value={formData.email} 
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-slate-500 cursor-not-allowed focus:outline-none" 
                placeholder="john@example.com" />
            </div>

            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-medium text-slate-300 mb-1">Job Title</label>
              <select required name="job_title" value={formData.job_title} onChange={handleChange} 
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors">
                <option value="" disabled>Select Job Title</option>
                {jobTitles.map(title => <option key={title} value={title}>{title}</option>)}
              </select>
            </div>

            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-medium text-slate-300 mb-1">Department</label>
              <select required name="department" value={formData.department} onChange={handleChange} 
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors">
                <option value="" disabled>Select Department</option>
                {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
              </select>
            </div>

            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-medium text-slate-300 mb-1">Country</label>
              <select required name="country" value={formData.country} onChange={handleChange} 
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors">
                <option value="" disabled>Select Country</option>
                {countries.map(country => <option key={country} value={country}>{country}</option>)}
              </select>
            </div>

            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-medium text-slate-300 mb-1">Grade</label>
              <select required name="grade" value={formData.grade} onChange={handleChange} 
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors">
                <option value="G1">G1</option>
                <option value="G2">G2</option>
                <option value="G3">G3</option>
                <option value="G4">G4</option>
                <option value="G5">G5</option>
                <option value="G6">G6</option>
              </select>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-300 mb-1">Salary</label>
              <div className="flex gap-2">
                <input required type="text" name="currency" value={formData.currency} onChange={handleChange} 
                  className="w-40 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors text-center" 
                  placeholder="USD" />
                <input required type="number" name="salary" value={formData.salary} onChange={handleChange} min="0" step="1000"
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors" 
                  placeholder="100000" />
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end gap-3">
            <button type="button" onClick={onClose} disabled={loading}
              className="px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 transition-colors font-medium">
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="px-6 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white transition-all font-medium shadow-lg hover:shadow-indigo-500/25 disabled:opacity-50 flex items-center justify-center">
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEmployeeModal;
