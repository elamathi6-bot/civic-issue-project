import React, { useState } from 'react';
import axios from 'axios';

function ReportIssue() {
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('1');
  const [location, setLocation] = useState(null);
  const [message, setMessage] = useState('');

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
      },
      () => setMessage('Could not get location. Please allow location access.')
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!location) {
      setMessage('Please click "Get My Location" first.');
      return;
    }
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:5000/complaints',
        {
          category_id: categoryId,
          description,
          photo_url: '',
          latitude: location.latitude,
          longitude: location.longitude,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage('Issue reported successfully!');
      setDescription('');
    } catch (err) {
      setMessage(err.response?.data?.error || 'Failed to report issue');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '50px auto' }}>
      <h2>Report an Issue</h2>
      <form onSubmit={handleSubmit}>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          style={{ width: '100%', padding: 8, marginBottom: 10 }}
        >
          <option value="1">Pothole</option>
          <option value="2">Garbage</option>
          <option value="3">Water Leakage</option>
          <option value="4">Broken Streetlight</option>
        </select><br />
        <textarea
          placeholder="Describe the issue"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: '100%', padding: 8, marginBottom: 10 }}
        /><br />
        <button type="button" onClick={getLocation} style={{ padding: 10, width: '100%', marginBottom: 10 }}>
          Get My Location
        </button>
        {location && <p>Location captured: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</p>}
        <button type="submit" style={{ padding: 10, width: '100%' }}>Submit Report</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default ReportIssue;