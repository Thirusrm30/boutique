import { useEffect, useState } from 'react';
import { FiSearch, FiUser, FiMail, FiCalendar, FiShield, FiSlash } from 'react-icons/fi';
// Mock Data - no Firebase imports
import toast from 'react-hot-toast';
import './Admin.css';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            // Mock fetch
            await new Promise(r => setTimeout(r, 600));
            setUsers([
                { id: '1', name: 'Test User', email: 'test@example.com', role: 'customer', isBlocked: false, createdAt: new Date().toISOString() },
                { id: '2', name: 'Admin', email: 'admin@boutique.com', role: 'admin', isBlocked: false, createdAt: new Date().toISOString() },
                { id: '3', name: 'Blocked User', email: 'blocked@example.com', role: 'customer', isBlocked: true, createdAt: new Date().toISOString() }
            ]);
        } catch (error) {
            console.error('Error fetching users:', error);
            toast.error('Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    const toggleBlockUser = async (userId, currentStatus) => {
        try {
            // Mock update
            await new Promise(r => setTimeout(r, 400));
            setUsers(prev => prev.map(u => u.id === userId ? { ...u, isBlocked: !currentStatus } : u));
            toast.success(currentStatus ? 'User unblocked' : 'User blocked');
        } catch (error) {
            toast.error('Failed to update user');
        }
    };

    const filteredUsers = users.filter(u =>
        u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric'
    }) : 'N/A';

    if (loading) {
        return (
            <div>
                <h1 className="page-title">Users</h1>
                <div className="admin-stats-grid">
                    {[...Array(3)].map((_, i) => <div key={i} className="skeleton" style={{ height: '60px' }}></div>)}
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="admin-page-header">
                <div>
                    <h1 className="page-title">Users</h1>
                    <p className="page-subtitle">{users.length} registered users</p>
                </div>
                <div className="admin-search">
                    <FiSearch className="search-icon-inner" size={16} />
                    <input className="input-field" placeholder="Search users..."
                        value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                </div>
            </div>

            <div className="admin-table-wrapper">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Joined</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.length > 0 ? filteredUsers.map(user => (
                            <tr key={user.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{
                                            width: '36px', height: '36px', borderRadius: '50%',
                                            background: user.isBlocked ? 'rgba(239,68,68,0.15)' : 'linear-gradient(135deg, var(--primary-600), var(--accent-500))',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: '0.85rem', fontWeight: 700, color: user.isBlocked ? 'var(--error)' : 'white', flexShrink: 0
                                        }}>
                                            {user.name?.charAt(0)?.toUpperCase() || '?'}
                                        </div>
                                        <span style={{ fontWeight: 600, color: user.isBlocked ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                                            {user.name || 'Unknown'}
                                        </span>
                                    </div>
                                </td>
                                <td style={{ fontSize: '0.82rem' }}>{user.email}</td>
                                <td>
                                    <span className={`badge ${user.role === 'admin' ? 'badge-primary' : 'badge-info'}`}>
                                        {user.role || 'customer'}
                                    </span>
                                </td>
                                <td>
                                    <span className={`badge ${user.isBlocked ? 'badge-error' : 'badge-success'}`}>
                                        {user.isBlocked ? 'Blocked' : 'Active'}
                                    </span>
                                </td>
                                <td style={{ fontSize: '0.8rem' }}>{formatDate(user.createdAt)}</td>
                                <td>
                                    {user.role !== 'admin' && (
                                        <button
                                            className={`btn btn-sm ${user.isBlocked ? 'btn-secondary' : 'btn-danger'}`}
                                            onClick={() => toggleBlockUser(user.id, user.isBlocked)}
                                            style={{ fontSize: '0.75rem' }}
                                        >
                                            {user.isBlocked ? <><FiShield size={14} /> Unblock</> : <><FiSlash size={14} /> Block</>}
                                        </button>
                                    )}
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                    No users found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminUsers;
