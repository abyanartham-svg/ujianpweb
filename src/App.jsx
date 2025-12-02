import React, { useState, useEffect } from 'react';
import { 
  db 
} from './firebase/config';
import { 
  collection,
  getDocs, 
  addDoc, 
  doc, 
  updateDoc, 
  deleteDoc,
  serverTimestamp 
} from 'firebase/firestore';
import UserForm from './components/UserForm';
import UserTable from './components/UserTable';

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch data dari Firebase
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      const usersData = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        usersData.push({
          id: doc.id,
          name: data.name || '',
          email: data.email || '',
          phone: data.phone || '',
          website: data.website || '',
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date()
        });
      });
      
      // Sort by creation time (terbaru pertama)
      usersData.sort((a, b) => b.createdAt - a.createdAt);
      setUsers(usersData);
    } catch (error) {
      console.error('Error fetching users:', error);
      setError('Gagal mengambil data user. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  // Create user
  const createUser = async (userData) => {
    try {
      if (!userData.name?.trim() || !userData.email?.trim()) {
        alert('Nama dan email harus diisi!');
        return;
      }

      const userWithTimestamp = {
        name: userData.name,
        email: userData.email,
        phone: userData.phone || '',
        website: userData.website || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      const docRef = await addDoc(collection(db, "users"), userWithTimestamp);
      
      // Tambahkan user baru ke state
      setUsers(prevUsers => [{ 
        ...userWithTimestamp, 
        id: docRef.id,
        createdAt: new Date(),
        updatedAt: new Date()
      }, ...prevUsers]);
      
      setError(null);
      alert('User berhasil ditambahkan!');
      
    } catch (error) {
      console.error('Error creating user:', error);
      setError('Gagal menambahkan user');
    }
  };

  // Update user
  const updateUser = async (id, userData) => {
    try {
      if (!userData.name?.trim() || !userData.email?.trim()) {
        alert('Nama dan email harus diisi!');
        return;
      }

      const userWithTimestamp = {
        name: userData.name,
        email: userData.email,
        phone: userData.phone || '',
        website: userData.website || '',
        updatedAt: serverTimestamp()
      };

      const userDoc = doc(db, "users", id);
      await updateDoc(userDoc, userWithTimestamp);
      
      // Update user di state
      setUsers(prevUsers => prevUsers.map(user => 
        user.id === id ? { 
          ...user, 
          ...userWithTimestamp, 
          updatedAt: new Date() 
        } : user
      ));
      
      setEditingUser(null);
      setError(null);
      alert('User berhasil diupdate!');
      
    } catch (error) {
      console.error('Error updating user:', error);
      setError('Gagal mengupdate user');
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus user ini?')) {
      return;
    }

    try {
      await deleteDoc(doc(db, "users", id));
      
      // Hapus user dari state
      setUsers(prevUsers => prevUsers.filter(user => user.id !== id));
      setError(null);
      alert('User berhasil dihapus!');
      
    } catch (error) {
      console.error('Error deleting user:', error);
      setError('Gagal menghapus user');
    }
  };

  // Edit user
  const editUser = (user) => {
    setEditingUser(user);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cancel edit
  const cancelEdit = () => {
    setEditingUser(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl md:text-3xl font-bold text-center">
            User Management System
          </h1>
          <p className="text-center text-blue-100 text-sm mt-1">
            CRUD Application with Firebase & Tailwind CSS
          </p>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {error && (
          <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-3 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Section - Kolom lebih kecil */}
          <div className="lg:col-span-1 bg-white rounded-xl shadow-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                {editingUser ? (
                  <span className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit User
                  </span>
                ) : (
                  <span className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Tambah User
                  </span>
                )}
              </h2>
              
              {editingUser && (
                <button
                  onClick={cancelEdit}
                  className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-gray-500 to-gray-600 text-white text-sm rounded-lg hover:from-gray-600 hover:to-gray-700 transition-all duration-200 shadow-sm"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Batal
                </button>
              )}
            </div>
            
            <div className="max-h-[500px] overflow-y-auto pr-2">
              <UserForm 
                createUser={createUser}
                updateUser={updateUser}
                editingUser={editingUser}
                cancelEdit={cancelEdit}
              />
            </div>
            
            {editingUser && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-700">
                  <span className="font-semibold">Sedang mengedit:</span> {editingUser.name}
                </p>
              </div>
            )}
          </div>

          {/* Table Section - Kolom lebih besar */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-4 border border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 mb-3 sm:mb-0 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Daftar User ({users.length})
              </h2>
              
              <div className="flex space-x-2">
                <button
                  onClick={fetchUsers}
                  disabled={loading}
                  className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm rounded-lg hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 transition-all duration-200 shadow-sm"
                >
                  <svg className={`w-4 h-4 mr-1 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  {loading ? 'Loading...' : 'Refresh'}
                </button>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-8">
                <div className="mx-auto w-20 h-20 text-gray-400 mb-3">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-gray-700 mb-1">Belum ada data user</h3>
                <p className="text-gray-500 text-sm">Mulai dengan menambahkan user baru di form sebelah</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <div className="min-w-full">
                  <UserTable 
                    users={users}
                    deleteUser={deleteUser}
                    editUser={editUser}
                  />
                </div>
              </div>
            )}
            
            {!loading && users.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-600">
                  Menampilkan <span className="font-semibold">{users.length}</span> user
                  {editingUser && (
                    <span className="ml-2 text-yellow-600">
                      • Sedang mengedit: {editingUser.name}
                    </span>
                  )}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-4 mt-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-300 text-sm">
            © {new Date().getFullYear()} User Management System • Built with React, Firebase & Tailwind CSS
          </p>
          <p className="text-gray-400 text-xs mt-1">
            Data tersimpan di Firebase Firestore secara real-time
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;