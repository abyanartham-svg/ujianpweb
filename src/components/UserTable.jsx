import React, { useState } from 'react';

const UserTable = ({ users = [], deleteUser, editUser }) => {
  const [expandedUser, setExpandedUser] = useState(null);

  if (!Array.isArray(users)) {
    console.error('Users prop is not an array:', users);
    return (
      <div className="text-center py-8 text-red-500">
        Error: Data users tidak valid
      </div>
    );
  }

  const formatDate = (date) => {
    if (!date) return '-';
    
    try {
      const d = date?.toDate ? date.toDate() : new Date(date);
      if (isNaN(d.getTime())) return '-';
      
      return d.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      console.error('Error formatting date:', error);
      return '-';
    }
  };

  const toggleUserDetails = (userId) => {
    if (expandedUser === userId) {
      setExpandedUser(null);
    } else {
      setExpandedUser(userId);
    }
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider min-w-[200px]">
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                User Info
              </div>
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider min-w-[180px]">
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Kontak
              </div>
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider min-w-[180px]">
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Tanggal
              </div>
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider min-w-[200px] sticky right-0 bg-gradient-to-r from-gray-50 to-gray-100">
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM21 12h-6" />
                </svg>
                Actions
              </div>
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {users.length === 0 ? (
            <tr>
              <td colSpan="4" className="px-4 py-8 text-center text-gray-500">
                <div className="flex flex-col items-center justify-center">
                  <svg className="w-12 h-12 text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <p>Tidak ada data user</p>
                </div>
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <React.Fragment key={user.id}>
                <tr className="hover:bg-gray-50 transition-colors duration-150 group">
                  {/* User Info Column */}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-9 w-9 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center group-hover:from-blue-200 group-hover:to-indigo-200 transition-all duration-200">
                        <span className="text-blue-600 font-semibold text-sm">
                          {user.name?.charAt(0)?.toUpperCase() || '?'}
                        </span>
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-semibold text-gray-900 truncate max-w-[180px]">
                          {user.name || 'No Name'}
                        </div>
                        <div className="text-xs text-gray-500 truncate max-w-[180px]">
                          {user.email || 'No Email'}
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  {/* Contact Column */}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="text-sm text-gray-900 flex items-center">
                        <svg className="w-3.5 h-3.5 mr-1.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span className="truncate max-w-[140px]">{user.phone || '-'}</span>
                      </div>
                      <div className="text-sm text-blue-600 flex items-center">
                        <svg className="w-3.5 h-3.5 mr-1.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3" />
                        </svg>
                        <span className="truncate max-w-[140px]">{user.website || '-'}</span>
                      </div>
                    </div>
                  </td>
                  
                  {/* Date Column */}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="text-xs text-gray-600">
                        <div className="font-medium text-gray-700 mb-0.5">Dibuat:</div>
                        <div className="text-gray-900">{formatDate(user.createdAt)}</div>
                      </div>
                      <div className="text-xs text-gray-600">
                        <div className="font-medium text-gray-700 mb-0.5">Diupdate:</div>
                        <div className="text-gray-900">{formatDate(user.updatedAt)}</div>
                      </div>
                    </div>
                  </td>
                  
                  {/* Actions Column - Sticky Position */}
                  <td className="px-4 py-3 whitespace-nowrap sticky right-0 bg-white group-hover:bg-gray-50 transition-colors duration-150 border-l border-gray-200">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <button
                        onClick={() => toggleUserDetails(user.id)}
                        className={`inline-flex items-center justify-center px-3 py-1.5 border rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200 text-xs font-medium ${
                          expandedUser === user.id 
                            ? 'border-blue-500 text-blue-700 bg-blue-50 hover:bg-blue-100 focus:ring-blue-500' 
                            : 'border-gray-300 text-gray-700 bg-gray-50 hover:border-gray-400 focus:ring-gray-500'
                        }`}
                        title={expandedUser === user.id ? "Sembunyikan detail" : "Lihat detail"}
                      >
                        <svg className={`w-3.5 h-3.5 mr-1.5 sm:mr-1 transition-transform duration-200 ${expandedUser === user.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                        <span>{expandedUser === user.id ? 'Tutup' : 'Detail'}</span>
                      </button>
                      
                      <button
                        onClick={() => editUser(user)}
                        className="inline-flex items-center justify-center px-3 py-1.5 border border-yellow-300 text-yellow-700 bg-yellow-50 rounded-md hover:bg-yellow-100 hover:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-yellow-500 transition-all duration-200 text-xs font-medium"
                        title="Edit user"
                      >
                        <svg className="w-3.5 h-3.5 mr-1.5 sm:mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        <span>Edit</span>
                      </button>
                      
                      <button
                        onClick={() => deleteUser(user.id)}
                        className="inline-flex items-center justify-center px-3 py-1.5 border border-red-300 text-red-700 bg-red-50 rounded-md hover:bg-red-100 hover:border-red-400 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-red-500 transition-all duration-200 text-xs font-medium"
                        title="Delete user"
                      >
                        <svg className="w-3.5 h-3.5 mr-1.5 sm:mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        <span>Hapus</span>
                      </button>
                    </div>
                    
                    {/* Quick Info */}
                    <div className="mt-2 text-xs text-gray-500">
                      <div className="truncate max-w-[120px]">
                        ID: <span className="font-mono">{user.id.substring(0, 8)}...</span>
                      </div>
                    </div>
                  </td>
                </tr>
                
                {/* Expanded Details Row */}
                {expandedUser === user.id && (
                  <tr className="bg-blue-50 border-t border-blue-100">
                    <td colSpan="4" className="px-4 py-4">
                      <div className="bg-white rounded-lg border border-blue-200 p-4 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-sm font-semibold text-blue-800 flex items-center">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Detail User: {user.name}
                          </h3>
                          <button
                            onClick={() => setExpandedUser(null)}
                            className="text-xs text-gray-500 hover:text-gray-700"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Left Column */}
                          <div className="space-y-3">
                            <div>
                              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Informasi Pribadi</h4>
                              <div className="space-y-2">
                                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                  <span className="text-xs text-gray-600">Nama Lengkap:</span>
                                  <span className="text-sm font-medium text-gray-900">{user.name}</span>
                                </div>
                                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                  <span className="text-xs text-gray-600">Email:</span>
                                  <a href={`mailto:${user.email}`} className="text-sm font-medium text-blue-600 hover:text-blue-800">
                                    {user.email}
                                  </a>
                                </div>
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Kontak</h4>
                              <div className="space-y-2">
                                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                  <span className="text-xs text-gray-600">Telepon:</span>
                                  <span className="text-sm font-medium text-gray-900">{user.phone || '-'}</span>
                                </div>
                                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                  <span className="text-xs text-gray-600">Website:</span>
                                  {user.website ? (
                                    <a 
                                      href={user.website.startsWith('http') ? user.website : `https://${user.website}`} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="text-sm font-medium text-blue-600 hover:text-blue-800"
                                    >
                                      {user.website}
                                    </a>
                                  ) : (
                                    <span className="text-sm font-medium text-gray-900">-</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          {/* Right Column */}
                          <div className="space-y-3">
                            <div>
                              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Metadata</h4>
                              <div className="space-y-2">
                                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                  <span className="text-xs text-gray-600">User ID:</span>
                                  <span className="text-xs font-mono text-gray-900 truncate max-w-[120px]">{user.id}</span>
                                </div>
                                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                  <span className="text-xs text-gray-600">Dibuat:</span>
                                  <span className="text-xs font-medium text-gray-900">{formatDate(user.createdAt)}</span>
                                </div>
                                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                  <span className="text-xs text-gray-600">Diupdate:</span>
                                  <span className="text-xs font-medium text-gray-900">{formatDate(user.updatedAt)}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Quick Actions</h4>
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => {
                                    editUser(user);
                                    setExpandedUser(null);
                                  }}
                                  className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-yellow-300 text-yellow-700 bg-yellow-50 rounded-md hover:bg-yellow-100 hover:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-yellow-500 transition-all duration-200 text-xs font-medium"
                                >
                                  <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                  </svg>
                                  Edit
                                </button>
                                
                                <button
                                  onClick={() => {
                                    deleteUser(user.id);
                                    setExpandedUser(null);
                                  }}
                                  className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-red-300 text-red-700 bg-red-50 rounded-md hover:bg-red-100 hover:border-red-400 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-red-500 transition-all duration-200 text-xs font-medium"
                                >
                                  <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                  </svg>
                                  Hapus
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Copy ID Button */}
                        <div className="mt-4 pt-3 border-t border-gray-200">
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(user.id);
                              alert('User ID berhasil disalin!');
                            }}
                            className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-gray-700 bg-gray-50 rounded-md hover:bg-gray-100 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-gray-500 transition-all duration-200 text-xs font-medium"
                          >
                            <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                            Salin User ID
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))
          )}
        </tbody>
      </table>
      
      {/* Scroll Indicator */}
      <div className="flex justify-center items-center p-2 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center text-xs text-gray-500">
          <svg className="w-4 h-4 mr-1 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
          </svg>
          <span>Geser ke kanan untuk melihat actions</span>
        </div>
      </div>
    </div>
  );
};

export default UserTable;