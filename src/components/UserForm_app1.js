import React, { useState } from 'react';
import './UserForm.css';

function UserForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    message: '',
    gender: '',
    subscribe: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submissions, setSubmissions] = useState([]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is not valid';
    }
    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (formData.age < 1 || formData.age > 120) {
      newErrors.age = 'Enter valid age (1-120)';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    if (!formData.gender) newErrors.gender = 'Please select gender';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmissions(prev => [
      { ...formData, id: Date.now(), time: new Date().toLocaleTimeString() },
      ...prev
    ]);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', age: '', message: '', gender: '', subscribe: false });
    setErrors({});
  };

  return (
    <div className="form-card">
      <h2 className="form-title">📋 User Registration Form</h2>

      {submitted && (
        <div className="success-banner">
          ✅ Form submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className={errors.name ? 'input-error' : ''}
          />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className={errors.email ? 'input-error' : ''}
          />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Age *</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Age"
              className={errors.age ? 'input-error' : ''}
            />
            {errors.age && <span className="error-msg">{errors.age}</span>}
          </div>

          <div className="form-group">
            <label>Gender *</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className={errors.gender ? 'input-error' : ''}
            >
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && <span className="error-msg">{errors.gender}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Message *</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message..."
            rows={4}
            className={errors.message ? 'input-error' : ''}
          />
          {errors.message && <span className="error-msg">{errors.message}</span>}
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            name="subscribe"
            id="subscribe"
            checked={formData.subscribe}
            onChange={handleChange}
          />
          <label htmlFor="subscribe">Subscribe to newsletter</label>
        </div>

        <button type="submit" className="submit-btn">
          🚀 Submit Form
        </button>
      </form>

      {submissions.length > 0 && (
        <div className="submissions-list">
          <h4>✅ Submitted Entries ({submissions.length})</h4>
          {submissions.map(sub => (
            <div key={sub.id} className="submission-item">
              <span>👤 {sub.name}</span>
              <span>📧 {sub.email}</span>
              <span>🕐 {sub.time}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserForm;
