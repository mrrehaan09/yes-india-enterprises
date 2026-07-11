import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle2, Phone, MessageSquare, Send } from 'lucide-react';
import { Button } from '../ui/Button';
import { businessConfig } from '../../config/business';

interface QuoteFormProps {
  prefilledService?: string;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({ prefilledService }) => {
  // Centralized business config references
  const { phone, phoneHref, whatsappUrl } = businessConfig;

  // Form values state (kept intact upon errors)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  });

  // Honeypot state for spam prevention (invisible to visual users)
  const [honeypot, setHoneypot] = useState('');

  // Validation/UI states
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  // Clear developer warning on load if form is unconfigured
  useEffect(() => {
    const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT;
    if (!formEndpoint || formEndpoint.includes('your_form_id')) {
      console.warn(
        '--- YES INDIA ENTERPRISES DEVELOPER WARNING ---\n' +
        'Contact form submission endpoint (VITE_FORM_ENDPOINT) is not configured in .env.\n' +
        'Local submissions will trigger the fallback error state. Please configure a valid Formspree or Web3Forms URL.'
      );
    }
  }, []);

  // Prefill service selector if selected from services page
  useEffect(() => {
    if (prefilledService) {
      setFormData(prev => ({ ...prev, service: prefilledService }));
    }
  }, [prefilledService]);

  // Form input changes handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Normalize phone input to digit only
    if (name === 'phone') {
      const numbersOnly = value.replace(/\D/g, '');
      if (numbersOnly.length <= 10) {
        setFormData(prev => ({ ...prev, [name]: numbersOnly }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    // Clear validation error and reset stale error alert when field is updated
    setIsError(false);
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  // Submissions handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    // Basic sanitization
    const nameVal = formData.name.trim();
    const phoneVal = formData.phone.trim();
    const serviceVal = formData.service.trim();
    const messageVal = formData.message.trim();

    // Validate name
    if (!nameVal) {
      newErrors.name = 'Full Name is required';
    } else if (nameVal.length < 3) {
      newErrors.name = 'Please enter a valid name (at least 3 characters)';
    }

    // Validate Indian phone number (10 digits starting with 6-9)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneVal) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(phoneVal)) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number (starts with 6-9)';
    }

    // Validate service selection
    if (!serviceVal) {
      newErrors.service = 'Please select a required service';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Bot detection via honeypot field
    if (honeypot) {
      console.warn('Submission flagged by honeypot.');
      setIsSuccess(true); // Falsely show success to bots
      return;
    }

    // Process submission state
    setIsSubmitting(true);
    setIsError(false);

    // Retrieve endpoint from environment variables
    const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT || '';

    // Dev mode validation checks
    if (!formEndpoint || formEndpoint.includes('your_form_id')) {
      // Simulate network request error directly for testing
      setTimeout(() => {
        setIsError(true);
        setIsSubmitting(false);
      }, 1000);
      return;
    }

    // Prepare JSON payload
    const payload = {
      name: nameVal,
      phone: phoneVal,
      service: serviceVal,
      message: messageVal,
      submittedAt: new Date().toISOString()
    };

    fetch(formEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    })
      .then(async (response) => {
        if (response.ok) {
          setIsSuccess(true);
        } else {
          throw new Error('API server returned error status');
        }
      })
      .catch((err) => {
        console.error('Submission failed:', err);
        setIsError(true);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  // SUCCESS STATE (Only displayed after confirmed server response)
  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 bg-brand-card border border-brand-border rounded-2xl shadow-2xl h-full min-h-[400px] transition-colors duration-300">
        <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full flex items-center justify-center mb-6 status-pulse-dot">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-xl font-heading font-black text-brand-text uppercase tracking-wide mb-2">
          Enquiry Submitted
        </h3>
        <p className="text-xs sm:text-sm text-brand-muted leading-relaxed mb-8 max-w-sm font-sans">
          Thank you. Your enquiry has been submitted successfully. Our team will contact you regarding your requirement.
        </p>
        <div className="w-full flex flex-col gap-3">
          <a href={phoneHref} className="w-full">
            <Button variant="primary" fullWidth className="gap-2">
              <Phone className="w-4 h-4 fill-current" /> Call {phone}
            </Button>
          </a>
          <Button 
            variant="secondary" 
            fullWidth 
            onClick={() => {
              setFormData({ name: '', phone: '', service: '', message: '' });
              setIsSuccess(false);
              setIsError(false);
            }}
          >
            Submit Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-card border border-brand-border rounded-2xl shadow-2xl p-6 md:p-8 relative transition-colors duration-300">
      <div className="absolute top-0 right-10 w-20 h-[2px] bg-amber-500/40" />
      
      <div className="mb-6">
        <h3 className="text-xl sm:text-2xl font-heading font-black text-brand-text uppercase tracking-wide">
          Get A Custom Quote
        </h3>
        <p className="text-xs sm:text-sm text-brand-muted mt-1 font-sans">
          Tell us what you need and our team will contact you with the right power solution.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Honeypot field (hidden from screen and keyboard) */}
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            name="botcheck"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            autoComplete="off"
            tabIndex={-1}
          />
        </div>

        {/* Full Name */}
        <div>
          <label htmlFor="name" className="block text-xs font-sans font-bold text-brand-text uppercase tracking-wider mb-1.5">
            Full Name <span className="text-amber-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Rajesh Kumar"
            disabled={isSubmitting}
            className={`w-full bg-brand-bg border ${
              errors.name ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-550/20' : 'border-brand-border focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20'
            } rounded-lg text-sm text-brand-text py-3 px-4 focus:outline-none transition-colors duration-200 placeholder-zinc-500`}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-red-400 text-xs mt-1.5 font-medium">{errors.name}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phone" className="block text-xs font-sans font-bold text-brand-text uppercase tracking-wider mb-1.5">
            10-Digit Indian Mobile <span className="text-amber-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-mono text-brand-muted">
              +91
            </span>
            <input
              type="tel"
              id="phone"
              name="phone"
              autoComplete="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="9876543210"
              disabled={isSubmitting}
              className={`w-full bg-brand-bg border ${
                errors.phone ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-550/20' : 'border-brand-border focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20'
              } rounded-lg text-sm text-brand-text py-3 pl-12 pr-4 focus:outline-none transition-colors duration-200 placeholder-zinc-500 font-mono`}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
          </div>
          {errors.phone && (
            <p id="phone-error" className="text-red-400 text-xs mt-1.5 font-medium">{errors.phone}</p>
          )}
        </div>

        {/* Required Service Dropdown */}
        <div>
          <label htmlFor="service" className="block text-xs font-sans font-bold text-brand-text uppercase tracking-wider mb-1.5">
            Required Service <span className="text-amber-500">*</span>
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            disabled={isSubmitting}
            className={`w-full bg-brand-bg border ${
              errors.service ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-550/20' : 'border-brand-border focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20'
            } rounded-lg text-sm text-brand-text py-3 px-4 focus:outline-none transition-colors duration-200 appearance-none`}
            style={{
              backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23a1a1aa' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E")`,
              backgroundPosition: 'right 1rem center',
              backgroundSize: '1.25em',
              backgroundRepeat: 'no-repeat'
            }}
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "service-error" : undefined}
          >
            <option value="" disabled>Select Service Requirement</option>
            <option value="Old Generator Sale">Old Generator Sale</option>
            <option value="Old Generator Purchase">Old Generator Purchase</option>
            <option value="Generator on Rent / Hire">Generator on Rent / Hire</option>
            <option value="Generator Repair & Service">Generator Repair & Service</option>
            <option value="AMC / Preventive Maintenance">AMC / Preventive Maintenance</option>
            <option value="Emergency Breakdown Support">Emergency Breakdown Support</option>
            <option value="Other Requirement">Other Requirement</option>
          </select>
          {errors.service && (
            <p id="service-error" className="text-red-400 text-xs mt-1.5 font-medium">{errors.service}</p>
          )}
        </div>

        {/* Load Requirements / Message */}
        <div>
          <label htmlFor="message" className="block text-xs font-sans font-bold text-brand-text uppercase tracking-wider mb-1.5">
            Load Requirements / Message <span className="text-brand-muted">(Optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            placeholder="e.g. Need 125 kVA generator rental for a construction project in Noida..."
            disabled={isSubmitting}
            className="w-full bg-brand-bg border border-brand-border focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 rounded-lg text-sm text-brand-text py-3 px-4 focus:outline-none transition-colors duration-200 placeholder-zinc-500 resize-none font-sans"
          />
        </div>

        {/* Compact Inline Error Alert (keeps input data preserved) */}
        {isError && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-500 rounded-lg p-3.5 space-y-2.5 font-sans">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5 text-red-550" />
              <p className="text-xs leading-relaxed font-semibold">
                We could not submit your enquiry right now. Please try again or contact us directly.
              </p>
            </div>
            
            {/* Fallback Direct Contact Buttons inside Form Alert */}
            <div className="flex flex-wrap gap-2 pt-0.5">
              <a 
                href={phoneHref} 
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 text-zinc-950 rounded text-[10px] font-bold uppercase tracking-wider hover:bg-amber-400 transition-colors"
              >
                <Phone className="w-3 h-3 fill-current" />
                Call
              </a>
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-950 border border-zinc-800 text-zinc-200 rounded text-[10px] font-bold uppercase tracking-wider hover:border-zinc-700 transition-colors"
              >
                <MessageSquare className="w-3 h-3 text-emerald-400" />
                WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          fullWidth
          isLoading={isSubmitting}
          className="gap-2"
        >
          <Send className="w-4 h-4" /> {isError ? 'Retry Submission' : 'Send Request'}
        </Button>

        {/* Microcopy Policy agreement */}
        <div className="text-[10px] text-brand-muted text-center pt-2 font-sans">
          By submitting this form, you agree to be contacted regarding your enquiry.
        </div>
      </form>
    </div>
  );
};
export default QuoteForm;
