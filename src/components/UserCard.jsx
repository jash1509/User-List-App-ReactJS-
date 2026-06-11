/**
 * Child component to display individual user details.
 * 
 * Props:
 * - user: Object representing the user (id, name, email, role, status, avatar)
 * - onToggleStatus: Function to toggle active/inactive status
 * - onDeleteUser: Function to delete the user from state
 * - onStartEdit: Function to initiate edit mode in the parent component
 * - isEditing: Boolean indicating if this user is currently being edited
 */
export default function UserCard({ 
  user, 
  onToggleStatus, 
  onDeleteUser, 
  onStartEdit,
  isEditing = false
}) {
  const { id, name, email, role, status, avatar, phone, location, salary } = user;
  const isActive = status === 'active';

  // Fallback initial character for avatar placeholder
  const initial = name ? name.charAt(0).toUpperCase() : '?';

  return (
    <div 
      className={`user-card card p-3 shadow-sm ${isActive ? 'active-user' : ''} ${isEditing ? 'is-editing-card' : ''}`} 
      id={`user-card-${id}`}
      style={isEditing ? { borderColor: 'var(--primary)', boxShadow: '0 0 0 1px var(--primary)' } : {}}
    >
      <div className="user-card-header d-flex align-items-center gap-3">
        <div className="avatar-wrapper flex-shrink-0">
          {avatar ? (
            <img 
              src={avatar} 
              alt={`${name}'s avatar`} 
              className="avatar-img" 
              onError={(e) => {
                e.target.style.display = 'none';
                const sibling = e.target.nextSibling || e.target.parentNode.querySelector('.avatar-placeholder');
                if (sibling) sibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div 
            className="avatar-placeholder" 
            style={avatar ? { display: 'none' } : { display: 'flex' }}
          >
            {initial}
          </div>
          <span className="status-dot"></span>
        </div>
        
        <div className="user-meta min-w-0 flex-grow-1">
          <h3 className="user-name h6 fw-bold mb-1 text-truncate" title={name}>
            {name}
          </h3>
          <div className="d-flex flex-wrap gap-1 align-items-center">
            <span className="user-role-badge">
              <svg 
                style={{ width: '10px', height: '10px', marginRight: '4px', display: 'inline-block' }}
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.43l-1.003.828c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.43l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
              {role}
            </span>
            {location && (
              <span className="user-location-badge">
                <svg
                  style={{ width: '10px', height: '10px' }}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
                {location}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="user-card-body d-flex flex-column gap-2 mt-3 fs-7">
        <div className="info-row text-truncate text-secondary d-flex align-items-center gap-2" title={email}>
          <svg
            className="info-icon flex-shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: '15px', height: '15px' }}
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span className="text-truncate">{email}</span>
        </div>

        {phone && (
          <div className="info-row text-truncate text-secondary d-flex align-items-center gap-2" title={`+91 ${phone}`}>
            <svg
              className="info-icon flex-shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ width: '15px', height: '15px' }}
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span className="text-truncate">+91 {phone}</span>
          </div>
        )}

        {salary !== undefined && salary !== null && (
          <div className="info-row text-truncate text-secondary d-flex align-items-center gap-2" title={`CTC: ₹${Number(salary).toLocaleString('en-IN')}`}>
            <span className="info-icon flex-shrink-0 fw-bold" style={{ width: '15px', height: '15px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}>₹</span>
            <span className="text-truncate fw-semibold text-primary">
              {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(salary)} <span className="text-secondary fw-normal fs-8">/ year</span>
            </span>
          </div>
        )}

        <div className="d-flex align-items-center justify-content-between mt-1">
          <span className={`user-status-badge d-inline-flex align-items-center gap-1 ${isActive ? 'status-active-badge' : 'status-inactive-badge'}`}>
            <span style={{ 
              display: 'inline-block', 
              width: '6px', 
              height: '6px', 
              borderRadius: '50%', 
              backgroundColor: isActive ? 'var(--success)' : 'var(--text-muted)' 
            }}></span>
            {isActive ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>

      <div className="user-card-actions d-flex justify-content-between align-items-center mt-3 pt-2 border-top gap-2">
        <div className="d-flex gap-1">
          <button
            type="button"
            id={`toggle-status-btn-${id}`}
            className="btn btn-secondary btn-sm py-1 px-2 fw-semibold"
            onClick={() => onToggleStatus(id)}
            title={`Toggle status to ${isActive ? 'Inactive' : 'Active'}`}
          >
            {isActive ? 'Set Inactive' : 'Set Active'}
          </button>
          
          <button
            type="button"
            id={`edit-user-btn-${id}`}
            className="btn btn-secondary btn-sm py-1 px-2 fw-semibold d-flex align-items-center gap-1"
            onClick={() => onStartEdit(user)}
            title="Edit user details"
            style={isEditing ? { backgroundColor: 'var(--primary-glow)', color: 'var(--primary)', borderColor: 'var(--primary-border)' } : {}}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="12" 
              height="12" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
            Edit
          </button>
        </div>
        
        <button
          type="button"
          id={`delete-user-btn-${id}`}
          className="btn btn-danger-text btn-sm p-1 border-0 rounded"
          onClick={() => {
            if (window.confirm(`Are you sure you want to remove ${name} from the directory?`)) {
              onDeleteUser(id);
            }
          }}
          aria-label={`Delete ${name}`}
          title="Delete user"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          </svg>
        </button>
      </div>
    </div>
  );
}
