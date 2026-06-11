import { useState } from 'react';

/**
 * Form component to add new users or edit existing ones.
 * Renders inside a modal panel overlay.
 */
export default function UserForm({ onAddUser, onUpdateUser, editingUser, onCancelEdit }) {
  const [name, setName] = useState(editingUser ? editingUser.name : '');
  const [email, setEmail] = useState(editingUser ? editingUser.email : '');
  const [role, setRole] = useState(editingUser ? editingUser.role : 'Developer');
  const [status, setStatus] = useState(editingUser ? editingUser.status : 'active');
  const [phone, setPhone] = useState(editingUser ? (editingUser.phone || '') : '');
  const [location, setLocation] = useState(editingUser ? (editingUser.location || 'Valsad') : 'Valsad');
  const [salary, setSalary] = useState(editingUser ? (editingUser.salary || '') : '');
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);

  const isEditMode = !!editingUser;

  const avatarSeed = name.trim().toLowerCase() || 'talentflow-default';
  const previewAvatarUrl = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(avatarSeed)}`;

  const validate = () => {
    const tempErrors = {};
    if (!name.trim()) {
      tempErrors.name = 'Full name is required';
    } else if (name.trim().length < 2) {
      tempErrors.name = 'Name must be at least 2 characters';
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!emailRegex.test(email.trim())) {
      tempErrors.email = 'Please enter a valid email address';
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phone.trim()) {
      tempErrors.phone = 'Mobile number is required';
    } else if (!phoneRegex.test(phone.trim())) {
      tempErrors.phone = 'Enter a valid 10-digit Indian mobile number';
    }

    if (salary === '' || salary === undefined || salary === null) {
      tempErrors.salary = 'Annual CTC is required';
    } else {
      const salaryNum = Number(salary);
      if (isNaN(salaryNum) || salaryNum <= 0) {
        tempErrors.salary = 'Enter a valid positive CTC amount';
      } else if (salaryNum < 100000) {
        tempErrors.salary = 'CTC must be at least ₹1,00,000 per annum';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      if (isEditMode) {
        const updatedUser = {
          ...editingUser,
          name: name.trim(),
          email: email.trim(),
          role,
          status,
          phone: phone.trim(),
          location,
          salary: Number(salary),
          avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name.trim().toLowerCase())}`
        };
        onUpdateUser(updatedUser);
      } else {
        const newUser = {
          name: name.trim(),
          email: email.trim(),
          role,
          status,
          phone: phone.trim(),
          location,
          salary: Number(salary),
          avatar: previewAvatarUrl
        };
        onAddUser(newUser);
      }
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  };

  return (
    <div className={shake ? 'shake-animation' : ''}>
      {/* Modal Header */}
      <div className="modal-header">
        <h2>{isEditMode ? 'Edit Member' : 'Add New User'}</h2>
        <button type="button" className="modal-close" onClick={onCancelEdit} title="Close">&times;</button>
      </div>

      {/* Avatar Preview */}
      <div className="avatar-preview">
        <div className="avatar-preview-img">
          <img src={previewAvatarUrl} alt="Avatar Preview" />
        </div>
        <div>
          <div className="avatar-preview-text">Live Avatar Preview</div>
          <div className="avatar-preview-seed">{avatarSeed}</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="user-name-input">Full Name</label>
          <input
            type="text"
            id="user-name-input"
            className={`form-input ${errors.name ? 'error' : ''}`}
            placeholder="Aarav Sharma"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors(prev => ({ ...prev, name: null }));
            }}
          />
          {errors.name && <div className="form-error">{errors.name}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="user-email-input">Email Address</label>
          <input
            type="email"
            id="user-email-input"
            className={`form-input ${errors.email ? 'error' : ''}`}
            placeholder="aarav.sharma@talentflow.co.in"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors(prev => ({ ...prev, email: null }));
            }}
          />
          {errors.email && <div className="form-error">{errors.email}</div>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="user-phone-input">Mobile Number</label>
            <div className="phone-input-group">
              <span className="phone-prefix">+91</span>
              <input
                type="tel"
                id="user-phone-input"
                className={`form-input ${errors.phone ? 'error' : ''}`}
                placeholder="98765 43210"
                maxLength="10"
                value={phone}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '');
                  setPhone(val);
                  if (errors.phone) setErrors(prev => ({ ...prev, phone: null }));
                }}
              />
            </div>
            {errors.phone && <div className="form-error">{errors.phone}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="user-location-select">Location</label>
            <select
              id="user-location-select"
              className="form-input"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              <option value="Valsad">Valsad</option>
              <option value="Pune">Pune</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Delhi NCR">Delhi NCR</option>
              <option value="Chennai">Chennai</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="user-role-select">Role</label>
            <select
              id="user-role-select"
              className="form-input"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="Developer">Developer</option>
              <option value="Designer">Designer</option>
              <option value="Product Manager">Product Manager</option>
              <option value="QA Engineer">QA Engineer</option>
              <option value="Marketing">Marketing</option>
              <option value="Data Scientist">Data Scientist</option>
              <option value="Tech Lead">Tech Lead</option>
              <option value="Operations">Operations</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="user-status-select">Status</label>
            <select
              id="user-status-select"
              className="form-input"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="user-salary-input">Annual CTC (₹)</label>
          <input
            type="number"
            id="user-salary-input"
            className={`form-input ${errors.salary ? 'error' : ''}`}
            placeholder="1200000"
            value={salary}
            onChange={(e) => {
              setSalary(e.target.value);
              if (errors.salary) setErrors(prev => ({ ...prev, salary: null }));
            }}
          />
          {errors.salary && <div className="form-error">{errors.salary}</div>}
        </div>

        <button type="submit" id="submit-user-btn" className="form-submit-btn">
          {isEditMode ? 'Save Changes' : 'Register User'}
        </button>
      </form>
    </div>
  );
}
