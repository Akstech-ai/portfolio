import React, { useState } from 'react';
import { MacWindow } from './MacWindow';
import { DeveloperProfile } from '../types';
import { Mail, Send, Copy, Check, Terminal, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactFormProps {
  profile: DeveloperProfile;
}

export const ContactForm: React.FC<ContactFormProps> = ({ profile }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Technical Collaboration Inquiry',
    interest: 'Full-Stack / AI Role',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sendingState, setSendingState] = useState<'idle' | 'transmitting' | 'sent'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    setSendingState('transmitting');

    setTimeout(() => {
      setSendingState('sent');
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 600);
  };

  const handleReset = () => {
    setSendingState('idle');
    setFormData({
      name: '',
      email: '',
      subject: 'Technical Collaboration Inquiry',
      interest: 'Full-Stack / AI Role',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-mono text-xs border border-cyan-500/20">
          <Mail className="w-3.5 h-3.5" />
          <span>Direct Contact Portal</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Let's Build Something Impactful
        </h2>
        <p className="text-sm text-slate-400 font-mono">
          Send a direct message or copy developer contact details below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Contact Info & Quick Actions */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5 font-mono text-xs shadow-sm">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Direct Developer Inbox</span>
            </h3>

            {/* Email Copy Card */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <p className="text-slate-400 text-[11px]">Primary Email Address:</p>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-cyan-400 truncate">
                  {profile.email}
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Availability Badge */}
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Current Status
              </p>
              <p className="text-[11px] font-sans text-slate-300 leading-relaxed">
                {profile.status}. Typically responds within 2 hours.
              </p>
            </div>

            {/* Social Links */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <p className="text-slate-400 text-[11px]">Connect on Platforms:</p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 flex items-center justify-center transition-colors font-bold"
                >
                  GitHub
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 flex items-center justify-center transition-colors font-bold"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form Window */}
        <div className="lg:col-span-7">
          <MacWindow
            title="send_message.sh"
            path={`~/contact/send_message.sh`}
          >
            {sendingState === 'sent' ? (
              <div className="p-8 text-center space-y-4 font-mono">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white">Message Transmitted!</h3>
                  <p className="text-xs text-slate-300">
                    Thank you, <strong className="text-cyan-400">{formData.name}</strong>. Your message was successfully dispatched to {profile.name}.
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                {errorMessage && (
                  <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-semibold">Your Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 font-semibold">Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sarah@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Interest & Subject */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-semibold">Collaboration Type</label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 outline-none focus:border-cyan-500 transition-colors"
                    >
                      <option value="Full-Stack / AI Role">Full-Stack / AI Role</option>
                      <option value="Technical Consulting">Technical Consulting</option>
                      <option value="Contract Development">Contract Development</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 font-semibold">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Message Payload *</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your project, team role, or inquiry..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 outline-none focus:border-cyan-500 transition-colors leading-relaxed"
                  />
                </div>

                {/* Progress Status or Submit Button */}
                {sendingState === 'transmitting' ? (
                  <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/40 space-y-2 text-cyan-300 font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-cyan-400 animate-spin" />
                      <span className="font-bold">Transmitting message payload...</span>
                    </div>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-cyan-600/30 transition-all cursor-pointer text-xs"
                  >
                    <Send className="w-4 h-4" />
                    <span>Transmit Message Payload</span>
                  </button>
                )}
              </form>
            )}
          </MacWindow>
        </div>
      </div>
    </section>
  );
};
