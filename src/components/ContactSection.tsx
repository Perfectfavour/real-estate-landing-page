import { useState, type FormEvent } from 'react';
import Button from './Button';

function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFullName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="position-relative py-5">
      <img
        src="/images/contact-bg.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
      />
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: 'rgba(18, 18, 22, 0.56)' }}
      ></div>

      <div className="container position-relative z-1 px-3 px-lg-4 py-lg-5">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-lg-6 text-white">
            <h2 className="section-heading fw-semibold lh-sm mb-3">
              Need a help to find your
              <br />
              comfort home?
            </h2>
            <p
              className="small lh-base mb-0"
              style={{ maxWidth: '28rem', color: 'rgba(255, 255, 255, 0.92)' }}
            >
              Don&apos;t hesitate to get in touch with us and begin your journey to owning your
              dream home. We&apos;re here to guide you every step of the way!
            </p>
          </div>

          <div className="col-lg-6">
            <div className="bg-white text-dark rounded-4 shadow-lg p-4 p-lg-5">
              <h3 className="contact-form-heading fw-semibold lh-sm mb-1">
                Haven&apos;t found what you&apos;re looking for? Fill this form
              </h3>
              <p className="text-secondary small mb-4">We will contact you in 24 hours</p>

              {submitted && (
                <div className="alert alert-success small py-2 mb-3" role="status">
                  Thank you! Our real estate team will contact you within 24 hours.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="contactName" className="form-label small fw-medium mb-1">
                    Full Name
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-white text-secondary border-end-0">
                      <i className="bi bi-person"></i>
                    </span>
                    <input
                      id="contactName"
                      type="text"
                      required
                      className="form-control border-start-0 ps-0"
                      placeholder="Enter your name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="contactEmail" className="form-label small fw-medium mb-1">
                    Email Address
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-white text-secondary border-end-0">
                      <i className="bi bi-envelope"></i>
                    </span>
                    <input
                      id="contactEmail"
                      type="email"
                      required
                      className="form-control border-start-0 ps-0"
                      placeholder="example@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="contactMessage" className="form-label small fw-medium mb-1">
                    Your message
                  </label>
                  <textarea
                    id="contactMessage"
                    rows={5}
                    required
                    className="form-control"
                    placeholder="Write text here ..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                </div>

                <div className="d-flex justify-content-end">
                  <Button type="submit">
                    <span>Submit</span>
                    <i className="bi bi-arrow-right"></i>
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
