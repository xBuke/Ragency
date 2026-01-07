import { useState, useEffect } from 'react';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { auth, db } from './firebase';
import ComplianceChecklist from './ComplianceChecklist';
import './Dashboard.css';

export default function Dashboard() {
  const [properties, setProperties] = useState([]);
  const [showAddProperty, setShowAddProperty] = useState(false);
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);
  const [newProperty, setNewProperty] = useState({
    address: '',
    type: 'apartment',
    size: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = async () => {
    try {
      const q = query(
        collection(db, 'properties'),
        where('userId', '==', auth.currentUser.uid)
      );
      const snapshot = await getDocs(q);
      setProperties(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (err) {
      console.error('Error loading properties:', err);
    }
  };

  const addProperty = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, 'properties'), {
        userId: auth.currentUser.uid,
        address: newProperty.address,
        type: newProperty.type,
        size: parseInt(newProperty.size),
        createdDate: new Date(),
        registrationNumber: '',
        complianceStatus: 0
      });

      setNewProperty({ address: '', type: 'apartment', size: '' });
      setShowAddProperty(false);
      loadProperties();
    } catch (err) {
      console.error('Error adding property:', err);
    } finally {
      setLoading(false);
    }
  };

  if (selectedPropertyId) {
    return (
      <ComplianceChecklist
        propertyId={selectedPropertyId}
        onBack={() => setSelectedPropertyId(null)}
      />
    );
  }

  return (
    <div className="dashboard">
      <div className="header">
        <h1>Compliance Hub</h1>
        <button onClick={() => auth.signOut()} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="content">
        <h2>Your Properties</h2>
        
        {!showAddProperty && (
          <button onClick={() => setShowAddProperty(true)} className="add-btn">
            + Add Property
          </button>
        )}

        {showAddProperty && (
          <form onSubmit={addProperty} className="add-property-form">
            <input
              type="text"
              placeholder="Property Address"
              value={newProperty.address}
              onChange={(e) => setNewProperty({ ...newProperty, address: e.target.value })}
              required
            />
            <select
              value={newProperty.type}
              onChange={(e) => setNewProperty({ ...newProperty, type: e.target.value })}
            >
              <option>apartment</option>
              <option>villa</option>
              <option>house</option>
              <option>studio</option>
            </select>
            <input
              type="number"
              placeholder="Size (sqm)"
              value={newProperty.size}
              onChange={(e) => setNewProperty({ ...newProperty, size: e.target.value })}
            />
            <div className="form-buttons">
              <button type="submit" disabled={loading}>
                {loading ? 'Adding...' : 'Add Property'}
              </button>
              <button
                type="button"
                onClick={() => setShowAddProperty(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="properties-grid">
          {properties.length === 0 ? (
            <p>No properties yet. Add one to get started!</p>
          ) : (
            properties.map(prop => (
              <div key={prop.id} className="property-card">
                <h3>{prop.address}</h3>
                <p><strong>Type:</strong> {prop.type}</p>
                <p><strong>Size:</strong> {prop.size} sqm</p>
                <p><strong>Compliance:</strong> {prop.complianceStatus}%</p>
                <button 
                  className="view-btn"
                  onClick={() => setSelectedPropertyId(prop.id)}
                >
                  View Checklist →
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="deadline-banner">
        <strong>⚠️ Regulatory Deadline:</strong> June 1, 2026 - 145 days remaining
      </div>
    </div>
  );
}
