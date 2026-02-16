import { useState } from 'react';
import { FiUser, FiMail, FiPhone, FiMapPin, FiPlus, FiTrash2, FiEdit2, FiSave } from 'react-icons/fi';
import toast from 'react-hot-toast';
import useAuthStore from '../../store/authStore';
import './Profile.css';

const Profile = () => {
    const { user, updateUserProfile, addAddress, removeAddress, loading } = useAuthStore();
    const [editing, setEditing] = useState(false);
    const [showAddressForm, setShowAddressForm] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        phone: user?.phone || ''
    });
    const [addressForm, setAddressForm] = useState({
        label: 'Home',
        street: '',
        city: '',
        state: '',
        pincode: '',
    });

    const handleSave = async () => {
        const result = await updateUserProfile(formData);
        if (result.success) {
            toast.success('Profile updated!');
            setEditing(false);
        } else {
            toast.error('Failed to update profile');
        }
    };

    const handleAddAddress = async () => {
        if (!addressForm.street || !addressForm.city || !addressForm.pincode) {
            toast.error('Please fill in all required fields');
            return;
        }
        const result = await addAddress(addressForm);
        if (result.success) {
            toast.success('Address added!');
            setShowAddressForm(false);
            setAddressForm({ label: 'Home', street: '', city: '', state: '', pincode: '' });
        }
    };

    const handleRemoveAddress = async (id) => {
        const result = await removeAddress(id);
        if (result.success) toast.success('Address removed');
    };

    return (
        <div className="profile-page">
            <div className="container">
                <h1 className="page-title">My Profile</h1>
                <p className="page-subtitle">Manage your personal information and addresses</p>

                <div className="profile-grid">
                    {/* Personal Info */}
                    <div className="card profile-card">
                        <div className="card-header">
                            <h3><FiUser size={18} /> Personal Information</h3>
                            <button className="btn btn-ghost btn-sm" onClick={() => setEditing(!editing)}>
                                {editing ? <><FiSave size={14} /> Cancel</> : <><FiEdit2 size={14} /> Edit</>}
                            </button>
                        </div>
                        <div className="profile-fields">
                            <div className="input-group">
                                <label>Full Name</label>
                                {editing ? (
                                    <input
                                        className="input-field"
                                        value={formData.name}
                                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                    />
                                ) : (
                                    <p className="profile-value"><FiUser size={16} /> {user?.name || 'Not set'}</p>
                                )}
                            </div>
                            <div className="input-group">
                                <label>Email Address</label>
                                <p className="profile-value"><FiMail size={16} /> {user?.email}</p>
                            </div>
                            <div className="input-group">
                                <label>Phone Number</label>
                                {editing ? (
                                    <input
                                        className="input-field"
                                        value={formData.phone}
                                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                                    />
                                ) : (
                                    <p className="profile-value"><FiPhone size={16} /> {user?.phone || 'Not set'}</p>
                                )}
                            </div>
                            {editing && (
                                <button className="btn btn-primary" onClick={handleSave} disabled={loading}>
                                    {loading ? <span className="btn-spinner"></span> : 'Save Changes'}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Addresses */}
                    <div className="card profile-card">
                        <div className="card-header">
                            <h3><FiMapPin size={18} /> Delivery Addresses</h3>
                            <button
                                className="btn btn-ghost btn-sm"
                                onClick={() => setShowAddressForm(!showAddressForm)}
                            >
                                <FiPlus size={14} /> Add Address
                            </button>
                        </div>

                        {showAddressForm && (
                            <div className="address-form animate-fade-in">
                                <div className="input-group">
                                    <label>Label</label>
                                    <select
                                        className="input-field"
                                        value={addressForm.label}
                                        onChange={(e) => setAddressForm(prev => ({ ...prev, label: e.target.value }))}
                                    >
                                        <option>Home</option>
                                        <option>Office</option>
                                        <option>Hostel</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Street Address *</label>
                                    <input
                                        className="input-field"
                                        placeholder="Street, building, house no."
                                        value={addressForm.street}
                                        onChange={(e) => setAddressForm(prev => ({ ...prev, street: e.target.value }))}
                                    />
                                </div>
                                <div className="address-row">
                                    <div className="input-group">
                                        <label>City *</label>
                                        <input className="input-field" placeholder="City"
                                            value={addressForm.city}
                                            onChange={(e) => setAddressForm(prev => ({ ...prev, city: e.target.value }))}
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label>State</label>
                                        <input className="input-field" placeholder="State"
                                            value={addressForm.state}
                                            onChange={(e) => setAddressForm(prev => ({ ...prev, state: e.target.value }))}
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label>Pincode *</label>
                                        <input className="input-field" placeholder="Pincode"
                                            value={addressForm.pincode}
                                            onChange={(e) => setAddressForm(prev => ({ ...prev, pincode: e.target.value }))}
                                        />
                                    </div>
                                </div>
                                <div className="address-form-actions">
                                    <button className="btn btn-primary" onClick={handleAddAddress} disabled={loading}>
                                        Save Address
                                    </button>
                                    <button className="btn btn-ghost" onClick={() => setShowAddressForm(false)}>
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="addresses-list">
                            {user?.addresses?.length > 0 ? (
                                user.addresses.map(addr => (
                                    <div key={addr.id} className="address-card">
                                        <div className="address-info">
                                            <span className="badge badge-primary">{addr.label}</span>
                                            <p>{addr.street}</p>
                                            <p>{addr.city}{addr.state ? `, ${addr.state}` : ''} - {addr.pincode}</p>
                                        </div>
                                        <button className="cart-remove-btn" onClick={() => handleRemoveAddress(addr.id)}>
                                            <FiTrash2 size={16} />
                                        </button>
                                    </div>
                                ))
                            ) : (
                                <p className="no-data">No addresses saved yet</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
