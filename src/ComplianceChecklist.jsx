import { useState, useEffect } from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';
import './ComplianceChecklist.css';

export default function ComplianceChecklist({ propertyId, onBack }) {
  const [property, setProperty] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const defaultTasks = [
    { id: 1, name: 'Building Consent (80% Rule)', description: 'Get written consent from 80% of building co-owners', completed: false, dueDate: '2026-04-01' },
    { id: 2, name: 'Government Registration', description: 'Register property with local authority and get registration number', completed: false, dueDate: '2026-05-15' },
    { id: 3, name: 'eVisitor System Registration', description: 'Register with national eVisitor system for guest tracking', completed: false, dueDate: '2026-05-20' },
    { id: 4, name: 'Safety Certificate', description: 'Get property safety/fitness-for-use certificate', completed: false, dueDate: '2026-05-15' },
    { id: 5, name: 'Tax Registration', description: 'Register for rental income tax obligations', completed: false, dueDate: '2026-05-01' },
    { id: 6, name: 'Insurance Documentation', description: 'Ensure property has valid rental liability insurance', completed: false, dueDate: '2026-04-15' }
  ];

  useEffect(() => {
    loadProperty();
  }, [propertyId]);

  const loadProperty = async () => {
    try {
      const docRef = doc(db, 'properties', propertyId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProperty(docSnap.data());
      }
      // For now, use default tasks
      setTasks(defaultTasks);
      setLoading(false);
    } catch (err) {
      console.error('Error:', err);
      setLoading(false);
    }
  };

  const toggleTask = (taskId) => {
    setTasks(tasks.map(t => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ));
  };

  const completionPercentage = Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="compliance-checklist">
      <div className="checklist-header">
        <button onClick={onBack} className="back-btn">← Back</button>
        <h2>{property?.address}</h2>
      </div>

      <div className="progress-section">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${completionPercentage}%` }}></div>
        </div>
        <p className="progress-text">{completionPercentage}% Complete</p>
      </div>

      <div className="deadline-warning">
        <strong>⚠️ Deadline: June 1, 2026</strong>
        <p>All properties must be registered by this date or cannot be listed on booking platforms.</p>
      </div>

      <div className="tasks-list">
        {tasks.map(task => (
          <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              className="task-checkbox"
            />
            <div className="task-content">
              <h3>{task.name}</h3>
              <p>{task.description}</p>
              <small>Due: {new Date(task.dueDate).toLocaleDateString()}</small>
            </div>
            <span className="task-status">{task.completed ? '✓ Done' : 'Pending'}</span>
          </div>
        ))}
      </div>

      <div className="registration-number-section">
        <h3>Government Registration Number</h3>
        <p>Once you receive your registration number from the local authority, enter it below:</p>
        <div className="reg-input-group">
          <input 
            type="text" 
            placeholder="e.g., HR-USTARAG-2026-00001"
            defaultValue={property?.registrationNumber || ''}
          />
          <button className="save-btn">Save Registration Number</button>
        </div>
      </div>
    </div>
  );
}
