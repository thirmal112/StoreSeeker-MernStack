import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LoadingSpinner from './LoadingSpinner';

const MallManagement = ({ userId, onShowToast }) => {
    const [malls, setMalls] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingMall, setEditingMall] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        description: '',
        image: '',
        rating: 4.5
    });

    const fetchMalls = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/malls');
            const data = Array.isArray(res.data) ? res.data : (res.data.data || []);
            setMalls(data);
            setLoading(false);
        } catch (err) {
            console.error('Failed to fetch malls', err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMalls();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Pass userId in header as simple auth mechanism for our prototype
        const config = {
            headers: { 'x-user-id': userId }
        };

        try {
            if (editingMall) {
                await axios.put(`http://localhost:5000/api/malls/${editingMall._id}`, formData, config);
                onShowToast('Mall updated successfully', 'success');
            } else {
                await axios.post('http://localhost:5000/api/malls', formData, config);
                onShowToast('Mall created successfully', 'success');
            }
            setEditingMall(null);
            setFormData({ name: '', location: '', description: '', image: '', rating: 4.5 });
            fetchMalls();
        } catch (err) {
            console.error(err);
            onShowToast(err.response?.data?.message || 'Operation failed', 'error');
            setLoading(false);
        }
    };

    const handleEdit = (mall) => {
        setEditingMall(mall);
        setFormData({
            name: mall.name,
            location: mall.location,
            description: mall.description,
            image: mall.image,
            rating: mall.rating
        });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this mall?')) return;

        try {
            await axios.delete(`http://localhost:5000/api/malls/${id}`, {
                headers: { 'x-user-id': userId }
            });
            onShowToast('Mall deleted', 'info');
            fetchMalls();
        } catch (err) {
            onShowToast('Failed to delete mall', 'error');
        }
    };

    if (loading) return <LoadingSpinner message="Loading Admin Dashboard..." />;

    return (
        <div className="container py-5 fade-in">
            <div className="d-flex justify-content-between align-items-center mb-5">
                <h1 className="fw-bold text-white">Mall Management</h1>
                <span className="badge bg-danger rounded-pill px-3">Admin Zone</span>
            </div>

            <div className="row g-5">
                {/* Form Section */}
                <div className="col-lg-4">
                    <div className="glass-card p-4">
                        <h4 className="fw-bold mb-4 text-white">{editingMall ? 'Edit Mall' : 'Add New Mall'}</h4>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label text-white-50">Mall Name</label>
                                <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-white-50">Location</label>
                                <input type="text" className="form-control" name="location" value={formData.location} onChange={handleChange} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-white-50">Rating (0-5)</label>
                                <input type="number" step="0.1" max="5" className="form-control" name="rating" value={formData.rating} onChange={handleChange} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-white-50">Image URL</label>
                                <input type="text" className="form-control" name="image" value={formData.image} onChange={handleChange} placeholder="https://..." />
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-white-50">Description</label>
                                <textarea className="form-control" rows="3" name="description" value={formData.description} onChange={handleChange}></textarea>
                            </div>

                            <div className="d-flex gap-2">
                                <button type="submit" className="btn btn-primary w-100">{editingMall ? 'Update Mall' : 'Create Mall'}</button>
                                {editingMall && (
                                    <button type="button" className="btn btn-secondary" onClick={() => {
                                        setEditingMall(null);
                                        setFormData({ name: '', location: '', description: '', image: '', rating: 4.5 });
                                    }}>Cancel</button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>

                {/* List Section */}
                <div className="col-lg-8">
                    <div className="glass-card p-4">
                        <h4 className="fw-bold mb-4 text-white">Existing Malls</h4>
                        <div className="list-group">
                            {malls.map(mall => (
                                <div key={mall._id} className="list-group-item bg-transparent border-secondary text-white d-flex justify-content-between align-items-center mb-2 rounded p-3" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                                    <div className="d-flex align-items-center gap-3">
                                        <img src={mall.image || 'https://via.placeholder.com/50'} alt="" className="rounded" style={{ width: 50, height: 50, objectFit: 'cover' }} />
                                        <div>
                                            <h5 className="mb-0 fw-bold">{mall.name}</h5>
                                            <small className="text-white-50">{mall.location}</small>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-sm btn-outline-info" onClick={() => handleEdit(mall)}>Edit</button>
                                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(mall._id)}>Delete</button>
                                    </div>
                                </div>
                            ))}
                            {malls.length === 0 && <p className="text-muted text-center py-4">No malls found. Add one to get started.</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MallManagement;
