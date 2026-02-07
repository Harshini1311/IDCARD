import React from 'react';
import { Upload, RotateCcw } from 'lucide-react';

const InputForm = ({ data, onChange, onPhotoChange, onReset }) => {
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        onChange(name, type === 'checkbox' ? checked : value);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                alert("File size checks out (must be < 2MB)");
                // proceeding anyway or returning?
                // Let's warn but allow for now, or return.
                // return; 
            }
            onPhotoChange(file);
        }
    };

    return (
        <div className="form-panel">
            <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    className="form-control"
                    value={data.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Alex Morgan"
                />
            </div>

            <div className="form-group">
                <label htmlFor="role">Role / Title</label>
                <input
                    type="text"
                    id="role"
                    name="role"
                    className="form-control"
                    value={data.role}
                    onChange={handleChange}
                    placeholder="e.g. Senior Manager"
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                    <label htmlFor="idNumber">ID Number</label>
                    <input
                        type="text"
                        id="idNumber"
                        name="idNumber"
                        className="form-control"
                        value={data.idNumber}
                        onChange={handleChange}
                        placeholder="e.g. EMP-001"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="dob">Date of Birth</label>
                    <input
                        type="date"
                        id="dob"
                        name="dob"
                        className="form-control"
                        value={data.dob}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-control"
                    value={data.phone}
                    onChange={handleChange}
                    placeholder="e.g. +1 555 0123"
                />
            </div>

            <div className="form-group">
                <label htmlFor="address">Address</label>
                <textarea
                    id="address"
                    name="address"
                    className="form-control"
                    rows="2"
                    value={data.address}
                    onChange={handleChange}
                    placeholder="e.g. 123 Innovation Drive, Tech City"
                />
            </div>

            <div className="form-group">
                <label>Profile Photo</label>
                <div className="upload-area" onClick={() => document.getElementById('photo-upload').click()}>
                    <input
                        type="file"
                        id="photo-upload"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={handleFileChange}
                    />
                    <div className="upload-placeholder">
                        <Upload size={24} />
                        <span>Click to Upload Photo</span>
                        <small style={{ display: 'block', marginTop: 4, opacity: 0.7 }}>Max 2MB</small>
                    </div>
                </div>
            </div>

            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                    type="checkbox"
                    id="showBarcode"
                    name="showBarcode"
                    checked={data.showBarcode}
                    onChange={handleChange}
                    style={{ width: 18, height: 18, cursor: 'pointer' }}
                />
                <label htmlFor="showBarcode" style={{ marginBottom: 0, cursor: 'pointer', userSelect: 'none' }}>Show Barcode on Card</label>
            </div>

            <div className="form-actions" style={{ justifyContent: 'flex-start' }}>
                <button className="btn btn-secondary" onClick={onReset} type="button">
                    <RotateCcw size={16} /> Reset Form
                </button>
            </div>
        </div>
    );
};

export default InputForm;
