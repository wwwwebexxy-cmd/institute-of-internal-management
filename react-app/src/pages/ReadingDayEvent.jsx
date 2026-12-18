import React, { useState, useEffect } from 'react';
import '../styles/ReadingDayEvent.css';

// SVG Icons for decorations
const BookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const QuillIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9"/>
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
  </svg>
);

const StarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const SearchableDropdown = ({ options, value, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  
  const filteredOptions = options.filter(opt => 
    opt.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          placeholder={placeholder}
          value={isOpen ? query : value}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onBlur={() => setTimeout(() => setIsOpen(false), 200)}
          className="rd-search-input"
        />
        <svg 
          style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'rgba(238, 214, 168, 0.5)' }} 
          width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </div>
      
      {isOpen && (
        <div className="rd-dropdown-menu">
          {filteredOptions.length > 0 ? filteredOptions.map(opt => (
            <div
              key={opt.id}
              onClick={() => {
                onChange(opt.name);
                setQuery('');
                setIsOpen(false);
              }}
              className="rd-dropdown-item"
            >
              {opt.name}
            </div>
          )) : (
            <div style={{ padding: '12px 24px', color: 'rgba(238, 214, 168, 0.5)' }}>No results found</div>
          )}
        </div>
      )}
    </div>
  );
};

const ReadingDayEvent = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    place: '',
    isIkigaiMember: 'yes',
    referredBy: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [referrers, setReferrers] = useState([]);
  const [programId, setProgramId] = useState(null);
  const [errors, setErrors] = useState({});

  // Helper to render error messages
  const renderError = (field) => {
    if (!errors[field]) return null;
    const msg = Array.isArray(errors[field]) ? errors[field][0] : errors[field];
    return <div style={{ color: '#ff6b6b', fontSize: '0.85rem', marginTop: '6px', marginLeft: '4px' }}>{msg}</div>;
  };

  // Fetch Program ID dynamically by Code
  useEffect(() => {
    const fetchProgramId = async () => {
      try {
        const response = await fetch('https://api.raihsuite.com/v1/programs/programs/?tenant=9');
        if (response.ok) {
          const data = await response.json();
          const programsList = data.results || data;
          const targetProgram = programsList.find(p => p.code === 'IRD-26');
          if (targetProgram) {
            setProgramId(targetProgram.id);
          }
        }
      } catch (error) {
        console.error("Failed to fetch program config:", error);
      }
    };
    fetchProgramId();
  }, []);

  // Fetch Referrers
  useEffect(() => {
    const fetchReferrers = async () => {
      try {
        const response = await fetch('https://api.raihsuite.com/v1/hrms/employees/?tenant=9&limit=100');
        if (response.ok) {
          const data = await response.json();
          if (data && data.results) {
            setReferrers(data.results);
          }
        }
      } catch (error) {
        console.error("Failed to fetch referrers:", error);
      }
    };
    fetchReferrers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const payload = {
        program: programId || '019eeebf-20c9-76de-8ed8-95f233b907aa',
        tenant: 9,
        first_name: formData.name,
        last_name: "",
        phone: formData.mobile,
        email: "",
        place: formData.place,
        custom_data: {
          is_ikigai_member: formData.isIkigaiMember === 'yes' ? 'Yes' : 'No',
          referred_by: formData.isIkigaiMember === 'no' ? formData.referredBy : ''
        }
      };

      const response = await fetch('https://api.raihsuite.com/v1/programs/participants/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setShowSuccessModal(true);
        setFormData({ name: '', mobile: '', place: '', isIkigaiMember: 'yes', referredBy: '' });
        setErrors({});
      } else {
        try {
          const errorData = await response.json();
          setErrors(errorData);
        } catch (err) {
          setErrors({ general: "Failed to submit registration. Please check your details and try again." });
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setErrors({ general: "A network error occurred. Please try again later." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rd-page">
      {/* Decorative Background Elements */}
      <div className="rd-bg-texture"></div>
      <div className="rd-floating-shape shape-1"><BookIcon /></div>
      <div className="rd-floating-shape shape-2"><QuillIcon /></div>
      <div className="rd-floating-shape shape-3"><StarIcon /></div>
      <div className="rd-floating-shape shape-4"><StarIcon /></div>
      
      {/* Ink splatters/blobs */}
      <div className="rd-ink-blob blob-top"></div>
      <div className="rd-ink-blob blob-bottom"></div>

      <section className="rd-split-layout" id="registration">
        <div className="rd-container">
          <div className="rd-split-card">
            <div className="rd-split-grid">
              
              {/* Left Side: Image */}
              <div className="rd-split-image">
                <img 
                  src="https://media.raihsuite.com/RS0002/web/ILA/reading%20day-hero-mobile.png?v=3" 
                  alt="Reading Day Hero" 
                />
              </div>

              {/* Right Side: Form or Success */}
              <div className="rd-split-form-wrapper" style={{ position: 'relative' }}>
                {showSuccessModal ? (
                  <div className="rd-success-wrapper">
                    <button 
                      onClick={() => setShowSuccessModal(false)}
                      className="rd-success-close"
                      title="Close"
                    >
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                    
                    <div style={{ color: 'var(--rd-paper)', marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
                      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                      </svg>
                    </div>
                    <h3 className="rd-success-title">Registration Successful!</h3>
                    <p className="rd-success-text">
                      Thank you for registering. We look forward to seeing you at the event.
                    </p>
                    <button 
                      onClick={() => setShowSuccessModal(false)} 
                      className="rd-submit-minimal" 
                      style={{ width: 'auto', padding: '12px 32px', fontSize: '1rem' }}
                    >
                      Register Another Person
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="rd-minimal-form">
                    <div className="rd-form-header">
                      <h3>Registration</h3>
                      <p>Vayana Dinacharanam</p>
                    </div>

                    {errors.general && (
                      <div style={{ padding: '12px', backgroundColor: 'rgba(255, 107, 107, 0.1)', border: '1px solid rgba(255, 107, 107, 0.3)', color: '#ff6b6b', borderRadius: '12px', marginBottom: '24px', fontSize: '0.95rem' }}>
                        {errors.general}
                      </div>
                    )}

                    <div className="rd-input-minimal">
                      <input type="text" id="rd_name" required value={formData.name} onChange={e => {setFormData({ ...formData, name: e.target.value }); setErrors({ ...errors, first_name: null })}} placeholder="Full Name" />
                      {renderError('first_name')}
                    </div>

                    <div className="rd-input-minimal">
                      <input type="tel" id="rd_mobile" required value={formData.mobile} onChange={e => {setFormData({ ...formData, mobile: e.target.value }); setErrors({ ...errors, phone: null })}} placeholder="Mobile Number" />
                      {renderError('phone')}
                    </div>

                    <div className="rd-input-minimal">
                      <input type="text" id="rd_place" required value={formData.place} onChange={e => {setFormData({ ...formData, place: e.target.value }); setErrors({ ...errors, place: null })}} placeholder="Place" />
                      {renderError('place')}
                    </div>

                    <div className="rd-input-minimal" style={{ display: 'flex', alignItems: 'center', gap: '16px', color: 'var(--rd-paper)', padding: '0 8px' }}>
                      <label>Are you an Ikigai member?</label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <input type="radio" name="isIkigaiMember" value="yes" checked={formData.isIkigaiMember === 'yes'} onChange={e => setFormData({ ...formData, isIkigaiMember: e.target.value })} /> Yes
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <input type="radio" name="isIkigaiMember" value="no" checked={formData.isIkigaiMember === 'no'} onChange={e => setFormData({ ...formData, isIkigaiMember: e.target.value })} /> No
                      </label>
                    </div>

                    {formData.isIkigaiMember === 'no' && (
                      <div className="rd-input-minimal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: '8px' }}>
                        <label style={{ color: 'var(--rd-paper)', fontSize: '1.05rem', paddingLeft: '8px' }}>Who referred you?</label>
                        <SearchableDropdown 
                          options={referrers}
                          value={formData.referredBy}
                          onChange={(val) => setFormData({ ...formData, referredBy: val })}
                          placeholder="Search & select a name..."
                        />
                      </div>
                    )}

                    <button type="submit" className="rd-submit-minimal" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting...' : 'Confirm Registration'}
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReadingDayEvent;
