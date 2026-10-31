'use client';

import { useState } from 'react';
import Reveal from '@/components/reveal';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        throw new Error('Message could not be sent');
      }

      setStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const contacts = [
    {
      icon: Mail,
      title: 'Email',
      value: 'aiinsmallbusiness@gmail.com',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+233 (0) 554 598 131'},
    {
      icon: MapPin,
      title: 'Location',
      value: 'Accra, Ghana',
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <Reveal>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Get in <span className="text-primary">Touch</span>
            </h1>
          </Reveal>
          <Reveal>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Have questions about our research? Interested in collaboration? We&apos;d love to hear from you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {contacts.map((contact, i) => {
              const Icon = contact.icon;
              return (
                <Reveal key={i}>
                  <div className="text-center p-8 border border-border rounded-xl bg-card/50 hover:bg-card transition-colors">
                    <Icon className="w-8 h-8 text-primary mx-auto mb-4" />
                    <h3 className="font-bold text-lg mb-2 text-foreground">{contact.title}</h3>
                    <p className="font-semibold text-primary mb-2">{contact.value}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-4 bg-secondary/20">
        <div className="max-w-2xl mx-auto">
          <Reveal>
            <h2 className="text-3xl font-bold mb-12 text-center">Send us a Message</h2>
          </Reveal>

          <Reveal>
            <form onSubmit={handleSubmit} className="space-y-6 p-8 border border-border rounded-xl bg-card">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-foreground">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-foreground">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Subject</label>
                <input
                  type="text"
                  placeholder="What is this about?"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Message</label>
                <textarea
                  placeholder="Tell us more..."
                  rows={6}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="w-4 h-4"/>
                {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
              </button>

              {status === 'success' && (
                <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg text-primary font-semibold text-center">
                  Thank you! We&apos;ll be in touch soon.
                </div>
              )}
              {status === 'error' && (
                <div role="alert" className="p-4 border border-destructive/30 rounded-lg text-destructive font-semibold text-center">
                  We couldn&apos;t send your message. Please try again or email us directly at aiinsmallbusiness@gmail.com.
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </section>

    </main>
  );
}
