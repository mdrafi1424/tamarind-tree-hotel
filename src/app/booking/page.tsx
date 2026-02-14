'use client';
import { useState, FormEvent } from 'react';
import { ROOMS, SITE_CONFIG } from '@/data/site-data';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';

interface FormData { name: string; phone: string; email: string; checkin: string; checkout: string; guests: string; roomType: string; specialRequests: string; }
interface FormErrors { [key: string]: string; }

export default function BookingPage() {
  const [formData, setFormData] = useState<FormData>({ name: '', phone: '', email: '', checkin: '', checkout: '', guests: '1', roomType: '', specialRequests: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const today = new Date().toISOString().split('T')[0];

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!/^[+]?[\d\s\-().]{7,20}$/.test(formData.phone)) e.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Please enter a valid email address.';
    if (!formData.checkin) e.checkin = 'Please select a check-in date.';
    else if (formData.checkin < today) e.checkin = 'Check-in cannot be in the past.';
    if (!formData.checkout) e.checkout = 'Please select a check-out date.';
    else if (formData.checkin && formData.checkout <= formData.checkin) e.checkout = 'Check-out must be after check-in.';
    const g = parseInt(formData.guests);
    if (isNaN(g) || g < 1 || g > 10) e.guests = 'Guests must be between 1 and 10.';
    if (!formData.roomType) e.roomType = 'Please select a room type.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = ev.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => { const u = { ...p }; delete u[name]; return u; });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    console.log('Booking:', formData);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    const room = ROOMS.find(r => r.id === formData.roomType);
    return (
      <>
        <PageHeader subtitle="Reservation" title="Booking Received!" />
        <section className="section-padding pb-20 md:pb-28">
          <div className="max-w-lg mx-auto text-center">
            <ScrollReveal>
              <div className="card-luxury p-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h2 className="heading-display text-2xl mb-3">Thank You, {formData.name.split(' ')[0]}!</h2>
                <p className="text-body mb-2">Your reservation request has been received. We will confirm via phone/WhatsApp within a few hours.</p>
                <div className="mt-6 p-4 bg-sand-100 rounded-lg text-left space-y-2 font-body text-sm text-bark-700">
                  <p><span className="font-semibold">Room:</span> {room?.name}</p>
                  <p><span className="font-semibold">Check-in:</span> {formData.checkin}</p>
                  <p><span className="font-semibold">Check-out:</span> {formData.checkout}</p>
                  <p><span className="font-semibold">Guests:</span> {formData.guests}</p>
                </div>
                <a href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(`Hi! I just submitted a booking for ${room?.name} from ${formData.checkin} to ${formData.checkout}. Name: ${formData.name}`)}`} target="_blank" rel="noopener noreferrer" className="btn-primary !bg-[#25D366] hover:!bg-[#1ebe5b] mt-6 w-full">
                  Confirm on WhatsApp
                </a>
                <button onClick={() => { setIsSubmitted(false); setFormData({ name: '', phone: '', email: '', checkin: '', checkout: '', guests: '1', roomType: '', specialRequests: '' }); }} className="btn-outline mt-4 w-full">
                  Make Another Booking
                </button>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader subtitle="Reservation" title="Book Your Stay" description="Reserve your room in just a few steps. We'll confirm availability on WhatsApp or phone." />
      <section className="section-padding pb-20 md:pb-28">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <form onSubmit={handleSubmit} noValidate className="card-luxury p-8 md:p-12">
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block font-sans text-xs tracking-wider uppercase text-bark-700/60 mb-2">Full Name <span className="text-red-400">*</span></label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className={`input-field ${errors.name ? '!border-red-400' : ''}`} placeholder="Your name" />
                    {errors.name && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="block font-sans text-xs tracking-wider uppercase text-bark-700/60 mb-2">Phone <span className="text-red-400">*</span></label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className={`input-field ${errors.phone ? '!border-red-400' : ''}`} placeholder="+91 98765 43210" />
                    {errors.phone && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.phone}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block font-sans text-xs tracking-wider uppercase text-bark-700/60 mb-2">Email <span className="text-red-400">*</span></label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={`input-field ${errors.email ? '!border-red-400' : ''}`} placeholder="you@example.com" />
                  {errors.email && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.email}</p>}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="checkin" className="block font-sans text-xs tracking-wider uppercase text-bark-700/60 mb-2">Check-in <span className="text-red-400">*</span></label>
                    <input type="date" id="checkin" name="checkin" value={formData.checkin} onChange={handleChange} min={today} className={`input-field ${errors.checkin ? '!border-red-400' : ''}`} />
                    {errors.checkin && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.checkin}</p>}
                  </div>
                  <div>
                    <label htmlFor="checkout" className="block font-sans text-xs tracking-wider uppercase text-bark-700/60 mb-2">Check-out <span className="text-red-400">*</span></label>
                    <input type="date" id="checkout" name="checkout" value={formData.checkout} onChange={handleChange} min={formData.checkin || today} className={`input-field ${errors.checkout ? '!border-red-400' : ''}`} />
                    {errors.checkout && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.checkout}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="guests" className="block font-sans text-xs tracking-wider uppercase text-bark-700/60 mb-2">Guests <span className="text-red-400">*</span></label>
                    <select id="guests" name="guests" value={formData.guests} onChange={handleChange} className={`input-field ${errors.guests ? '!border-red-400' : ''}`}>
                      {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n===1?'Guest':'Guests'}</option>)}
                    </select>
                    {errors.guests && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.guests}</p>}
                  </div>
                  <div>
                    <label htmlFor="roomType" className="block font-sans text-xs tracking-wider uppercase text-bark-700/60 mb-2">Room Type <span className="text-red-400">*</span></label>
                    <select id="roomType" name="roomType" value={formData.roomType} onChange={handleChange} className={`input-field ${errors.roomType ? '!border-red-400' : ''}`}>
                      <option value="">Select a room</option>
                      {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name} — ₹{r.price}/night</option>)}
                    </select>
                    {errors.roomType && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.roomType}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="specialRequests" className="block font-sans text-xs tracking-wider uppercase text-bark-700/60 mb-2">Special Requests</label>
                  <textarea id="specialRequests" name="specialRequests" value={formData.specialRequests} onChange={handleChange} rows={4} className="input-field resize-none" placeholder="Airport pickup, extra bed, dietary needs..." />
                </div>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed">
                  {isSubmitting ? <span className="flex items-center gap-2"><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Processing...</span> : 'Confirm Reservation'}
                </button>
              </div>
            </form>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="mt-10 flex flex-wrap justify-center gap-8 text-center">
              {[{ icon: '🍳', text: 'Free Breakfast' }, { icon: '🅿️', text: 'Free Parking' }, { icon: '📶', text: 'Free Wi-Fi' }, { icon: '💬', text: 'WhatsApp Support' }].map(item => (
                <div key={item.text} className="flex items-center gap-2">
                  <span>{item.icon}</span>
                  <span className="font-sans text-xs tracking-wider uppercase text-bark-700/50">{item.text}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
