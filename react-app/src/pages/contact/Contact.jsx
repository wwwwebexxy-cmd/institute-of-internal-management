import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { enquiryService } from '../../api/Enquiry';

function Contact() {
  const [formData, setFormData] = useState({ name: '', mobile: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, error: '', success: false });
  const [showModal, setShowModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);

  const handleChange = (e) => {
    if (e.target.name === 'mobile') {
      const numericValue = e.target.value.replace(/\D/g, '').slice(0, 10);
      setFormData({ ...formData, mobile: numericValue });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.mobile.length !== 10) {
      setStatus({
        loading: false,
        error: "Mobile number must be exactly 10 digits.",
        success: false
      });
      setShowErrorModal(true);
      return;
    }

    setStatus({ loading: true, error: '', success: false });

    const payload = {
      name: formData.name,
      mobile: formData.mobile,
      email: formData.email,
      message: formData.message,
      tenant: import.meta.env.VITE_API_TENANT_ID || 6
    };

    try {
      const response = await enquiryService.submitEnquiry(payload);
      const data = response.data;

      setStatus({ loading: false, error: '', success: true });
      setFormData({ name: '', mobile: '', email: '', message: '' });
      setShowModal(true);
    } catch (err) {
      const errorData = err.response?.data;
      const errorMessage = errorData ? JSON.stringify(errorData) : "Network error";
      setStatus({
        loading: false,
        error: errorMessage,
        success: false
      });
      setShowErrorModal(true);
    }
  };

  return (
    <>
      <title>Contact Team Ikigai | Get In Touch</title>
      <meta name="description" content="Have questions or want to collaborate with Team Ikigai? Get in touch with us. Send us a message via our contact form or reach out via email." />

      {/* Inner Banner */}
      <div className="breadcumb-area" style={{ backgroundImage: 'url("https://media.raihsuite.com/RS0002/web/contact/contact-ik.png")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="breadcrumb-overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="breadcumb-content">
                <h1>Contact</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="contact-us-page p-t120 p-b120">
        <div className="container">
          <div style={{ marginBottom: '60px' }} className="contact-us-details-columns p-b90">
            <div className="row">
              <div className="col-lg-3 col-md-6 wow fadeInDown" data-wow-duration="1000ms">
                <div className="con-icon-bx h-100">
                  <div className="con-icon-media d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px', background: 'rgba(64, 132, 110, 0.08)', borderRadius: '50%', margin: '0 auto 20px' }}>
                    <i className="bi bi-telephone-fill" style={{ fontSize: '28px', color: '#40846e' }}></i>
                  </div>
                  <div className="con-icon-info">
                    <h3 className="con-icon-bx-title">Contact Us</h3>
                    <p>843-K, IQ Tower, Pandikkad, Malappuram, 676521</p>
                    <p>+(91) 9496863242</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 wow fadeInDown" data-wow-duration="2000ms">
                <div className="con-icon-bx h-100">
                  <div className="con-icon-media d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px', background: 'rgba(64, 132, 110, 0.08)', borderRadius: '50%', margin: '0 auto 20px' }}>
                    <i className="bi bi-question-circle-fill" style={{ fontSize: '28px', color: '#40846e' }}></i>
                  </div>
                  <div className="con-icon-info">
                    <h3 className="con-icon-bx-title">Need Help</h3>
                    <p>Contact us for any assistance or information regarding our activities.</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 wow fadeInDown" data-wow-duration="3000ms">
                <div className="con-icon-bx h-100">
                  <div className="con-icon-media d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px', background: 'rgba(64, 132, 110, 0.08)', borderRadius: '50%', margin: '0 auto 20px' }}>
                    <i className="bi bi-envelope-fill" style={{ fontSize: '28px', color: '#40846e' }}></i>
                  </div>
                  <div className="con-icon-info">
                    <h3 className="con-icon-bx-title">Email Us</h3>
                    <p>teamikigai.india@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 wow fadeInDown" data-wow-duration="4000ms">
                <div className="con-icon-bx h-100">
                  <div className="con-icon-media d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px', background: 'rgba(64, 132, 110, 0.08)', borderRadius: '50%', margin: '0 auto 20px' }}>
                    <i className="bi bi-geo-alt-fill" style={{ fontSize: '28px', color: '#40846e' }}></i>
                  </div>
                  <div className="con-icon-info">
                    <h3 className="con-icon-bx-title">Address</h3>
                    <p>843-K, IQ Tower, Pandikkad, Malappuram, 676521</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-us-form-wrap p-b120 wow fadeInDown" data-wow-duration="2000ms">
            <div className="row justify-content-center">
              <div className="col-12 col-lg-10">
                <form id="contactForm" className="contact-form-card" onSubmit={handleSubmit}>
                  <h3 className="contact-form-title">Get In Touch</h3>
                  <p className="contact-form-subtitle">Have a question? Reach out to our team.</p>

                  <div className="row gy-3">
                    <div className="col-12 col-md-6">
                      <input type="text" name="name" className="form-control contact-form-input" placeholder="Full Name" value={formData.name} onChange={handleChange} required aria-label="Full Name" />
                    </div>
                    <div className="col-12 col-md-6">
                      <input type="text" name="mobile" className="form-control contact-form-input" placeholder="Mobile" value={formData.mobile} onChange={handleChange} pattern="[0-9]{10}" inputMode="numeric" required aria-label="Mobile Number" />
                    </div>
                    <div className="col-12">
                      <input type="email" name="email" className="form-control contact-form-input" placeholder="Your Email" value={formData.email} onChange={handleChange} required aria-label="Email Address" />
                    </div>
                    <div className="col-12">
                      <textarea className="form-control contact-form-input contact-form-textarea" name="message" rows="5" placeholder="Message" value={formData.message} onChange={handleChange} aria-label="Message Text"></textarea>
                    </div>


                    <div className="col-12 text-center mt-4">
                      <button type="submit" className="contact-submit-btn w-100" disabled={status.loading}>
                        {status.loading ? 'Sending...' : 'Send Message'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .contact-form-card {
          background: #ffffff;
          border: 1px solid #eef2f6;
          border-radius: 24px;
          padding: 50px 60px;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.05);
        }
        .contact-form-title {
          font-size: 30px;
          font-weight: 700;
          color: #1a202c;
          margin-bottom: 10px;
        }
        .contact-form-subtitle {
          font-size: 16px;
          color: #718096;
          margin-bottom: 35px;
        }
        .contact-form-input {
          background: #f7fafc;
          border: 2px solid #edf2f7;
          border-radius: 14px;
          padding: 16px 24px;
          font-size: 16px;
          color: #2d3748;
          transition: all 0.3s ease;
        }
        .contact-form-input:focus {
          background: #ffffff;
          border-color: #40846e;
          box-shadow: 0 0 0 4px rgba(64, 132, 110, 0.12);
          outline: none;
        }
        .contact-form-textarea {
          min-height: 150px;
          resize: vertical;
        }
        .contact-captcha-box {
          background: rgba(64, 132, 110, 0.04);
          border-left: 4px solid #40846e;
          border-radius: 8px;
          padding: 15px;
          text-align: left;
        }
        .contact-captcha-label {
          font-weight: 600;
          color: #40846e;
          font-size: 14px;
          margin-bottom: 0;
        }
        .contact-submit-btn {
          background: #40846e;
          color: #ffffff;
          font-size: 18px;
          font-weight: 600;
          padding: 16px 36px;
          border: none;
          border-radius: 14px;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .contact-submit-btn:hover {
          background: #35725f;
          transform: translateY(-1px);
        }
        .contact-submit-btn:active {
          transform: translateY(1px);
        }
        .contact-alert {
          padding: 12px 18px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 15px;
          text-align: center;
        }
        .contact-alert-info {
          background: rgba(64, 132, 110, 0.08);
          color: #40846e;
        }
        .contact-alert-danger {
          background: rgba(220, 53, 69, 0.08);
          color: #dc3545;
        }
        .contact-alert-success {
          background: rgba(40, 167, 69, 0.08);
          color: #28a745;
        }
        @media (max-width: 768px) {
          .contact-form-card {
            padding: 35px 25px;
            border-radius: 20px;
          }
          .contact-form-title {
            font-size: 24px;
          }
          .contact-form-subtitle {
            font-size: 14px;
            margin-bottom: 25px;
          }
          .contact-form-input {
            padding: 14px 20px;
            font-size: 15px;
          }
          .contact-submit-btn {
            padding: 14px 30px;
            font-size: 16px;
          }
        }

        .contact-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: fadeIn 0.3s ease-out;
        }
        .contact-modal-content {
          background: #ffffff;
          border-radius: 20px;
          padding: 40px;
          width: 90%;
          max-width: 420px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
          animation: slideUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .contact-modal-icon-wrap {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 80px;
          height: 80px;
          background: rgba(40, 167, 69, 0.1);
          border-radius: 50%;
        }
        .contact-modal-icon {
          font-size: 45px;
          color: #28a745;
        }
        .contact-modal-title {
          font-size: 22px;
          font-weight: 700;
          color: #1a202c;
        }
        .contact-modal-text {
          font-size: 15px;
          color: #4a5568;
          line-height: 1.5;
        }
        .contact-modal-close-btn {
          background: #40846e;
          color: #ffffff;
          font-size: 15px;
          font-weight: 600;
          padding: 12px 30px;
          border: none;
          border-radius: 10px;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .contact-modal-close-btn:hover {
          background: #35725f;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      ` }} />

      {/* Success Modal Popup */}
      {showModal && (
        <div className="contact-modal-overlay">
          <div className="contact-modal-content text-center">
            <div className="contact-modal-icon-wrap mb-3">
              <i className="bi bi-check-circle-fill contact-modal-icon"></i>
            </div>
            <h4 className="contact-modal-title mb-2">Message Sent!</h4>
            <p className="contact-modal-text mb-4">Your enquiry has been successfully submitted. We will contact you soon!</p>
            <button onClick={() => setShowModal(false)} className="contact-modal-close-btn w-100">
              Close
            </button>
          </div>
        </div>
      )}

      {/* Error Modal Popup */}
      {showErrorModal && (
        <div className="contact-modal-overlay">
          <div className="contact-modal-content text-center">
            <div className="contact-modal-icon-wrap mb-3" style={{ background: 'rgba(220, 53, 69, 0.1)' }}>
              <i className="bi bi-x-circle-fill contact-modal-icon" style={{ color: '#dc3545' }}></i>
            </div>
            <h4 className="contact-modal-title mb-2">Submission Error</h4>
            <p className="contact-modal-text mb-4">{status.error || "Something went wrong. Please try again."}</p>
            <button onClick={() => setShowErrorModal(false)} className="contact-modal-close-btn w-100" style={{ background: '#dc3545' }}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Contact;
