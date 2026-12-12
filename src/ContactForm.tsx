import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, CircleHelp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { agencyPackages } from './Agency';

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || 'https://formspree.io/f/maejezpn';
const inquiryTypes = ['General Inquiry', 'Product Support', 'Business Collaboration', 'Engineering Services', 'Web Agency Quote', 'Partnerships', 'Other'];

export function ContactForm({ packageId }: { packageId: string | null }) {
  const selectedPackage = agencyPackages.find(plan => plan.id === packageId)?.name ??
    (packageId === 'custom' ? 'Custom project' : '');
  const [inquiry, setInquiry] = useState(selectedPackage ? 'Web Agency Quote' : '');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const pending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    const body = new FormData(form);
    pending.current = true;
    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      setInquiry(selectedPackage ? 'Web Agency Quote' : '');
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      pending.current = false;
    }
  }

  return <form className="contact-form" onSubmit={submit} onChange={() => {
    if (status === 'error' || status === 'sent') setStatus('idle');
  }}>
    <fieldset disabled={status === 'sending'}>
      <div className="form-grid">
        <label>Full name<input name="name" autoComplete="name" required maxLength={120} placeholder="Your name"/></label>
        <label>Email address<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@example.com"/></label>
      </div>
      <label>Company / organization <span className="optional">Optional</span>
        <input name="organization" autoComplete="organization" maxLength={160} placeholder="Where you work or study"/>
      </label>
      <label>What’s this about?
        <select name="inquiry" required value={inquiry} onChange={event => setInquiry(event.target.value)}>
          <option value="" disabled>Select an inquiry type</option>
          {inquiryTypes.map(type => <option key={type}>{type}</option>)}
        </select>
      </label>
      {inquiry === 'Web Agency Quote' && <label>Website package
        <select name="package" defaultValue={selectedPackage} required>
          <option value="" disabled>Select a package</option>
          {agencyPackages.map(plan => <option key={plan.id}>{plan.name}</option>)}
          <option>Custom project</option>
        </select>
      </label>}
      <label>Message<textarea name="message" rows={5} required minLength={15} maxLength={5000} placeholder="Tell us a little about your enquiry."/></label>
      <label className="consent"><input type="checkbox" name="consent" value="yes" required/>
        <span>I agree that my information may be used to respond to this enquiry. See our <Link to="/privacy">privacy policy</Link>.</span>
      </label>
      <button className="button button-dark form-submit" type="submit">{status === 'sending' ? 'Sending…' : 'Send enquiry'} <ArrowRight size={14}/></button>
    </fieldset>
    {status === 'error' && <div className="form-feedback error" role="alert"><CircleHelp size={17}/> We couldn’t confirm delivery. Your message is still here if you want to try again.</div>}
    {status === 'sent' && <div className="form-feedback" role="status"><Check size={17}/> Your enquiry was sent.</div>}
  </form>;
}
