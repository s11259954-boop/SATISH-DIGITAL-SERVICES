import React, { useState } from 'react';
import {
  Mail,
  Instagram,
  Phone,
  Edit3,
  Check,
  Copy,
  Send,
  AlertCircle,
  ExternalLink,
  MessageSquare,
  ClipboardList,
  Search,
  PenTool,
  RefreshCw,
  CheckCircle2,
  FileText,
  X,
} from 'lucide-react';
import { BRAND, ContactInfo } from '../../data/portfolioData';
import { CASE_STUDIES, WORKFLOW_STEPS } from '../../data/websiteData';
import { BrandLogoMark } from '../BrandLogo';

/* ========================================================================
   CASE STUDIES SECTION (Sample Blueprints Only — Zero Fake Clients)
   ======================================================================== */
export const CaseStudiesSection: React.FC = () => (
  <section className="bg-[#F3F6FA] py-20 lg:py-24 border-y border-[#E2E8F0]">
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
      <div className="max-w-[680px] mb-12">
        <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-2">
          Case Studies
        </div>
        <h2
          className="font-heading text-[28px] sm:text-[36px] font-bold text-[#101D38] leading-[1.15] tracking-[-0.02em]"
          style={{ textWrap: 'balance' }}
        >
          Sample Project Blueprints
        </h2>
        <p className="text-[14.5px] text-[#556275] mt-2.5 leading-[1.65]">
          Three structured scenarios showing how we approach business problems.
          These are illustrative sample projects—not commissioned client work.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {CASE_STUDIES.map((cs) => (
          <article
            key={cs.num}
            className="bg-white border border-[#DDE4EE] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#EBF0F6]">
                <span className="font-mono text-[12px] font-medium text-[#2563EB]">
                  Sample {cs.num}
                </span>
                <span className="text-[11px] font-medium text-[#556275]">
                  {cs.discipline.split(' · ')[0]}
                </span>
              </div>
              <h3 className="font-heading text-[20px] font-bold text-[#101D38] mb-5">
                {cs.title}
              </h3>

              <div className="space-y-3.5 text-[13px]">
                <div>
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#2563EB]">
                    Objective
                  </div>
                  <p className="text-[#202938] leading-[1.55] mt-0.5">{cs.objective}</p>
                </div>
                <div>
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#556275]">
                    Challenge
                  </div>
                  <p className="text-[#556275] leading-[1.55] mt-0.5">{cs.challenge}</p>
                </div>
                <div>
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#556275]">
                    Approach
                  </div>
                  <p className="text-[#556275] leading-[1.55] mt-0.5">{cs.approach}</p>
                </div>
                <div>
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#556275]">
                    Tools Used
                  </div>
                  <p className="text-[#101D38] font-medium mt-0.5">{cs.tools}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#EBF0F6] space-y-2.5 bg-[#F3F6FA] -mx-6 -mb-6 px-6 py-4 rounded-b-2xl">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#101D38]">
                  Deliverables
                </div>
                <p className="text-[12.5px] text-[#202938] font-medium mt-0.5">
                  {cs.deliverables}
                </p>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#2563EB]">
                  Expected Business Value
                </div>
                <p className="text-[12px] text-[#556275] leading-[1.5] mt-0.5">
                  {cs.value}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ========================================================================
   WORK PROCESS SECTION (6-Step Responsive Timeline)
   ======================================================================== */
const STEP_ICONS = [
  MessageSquare,
  ClipboardList,
  Search,
  PenTool,
  RefreshCw,
  CheckCircle2,
];

export const WorkProcessSection: React.FC = () => (
  <section className="bg-white py-20 lg:py-24">
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
      <div className="max-w-[660px] mb-12">
        <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-2">
          Work Process
        </div>
        <h2
          className="font-heading text-[28px] sm:text-[36px] font-bold text-[#101D38] leading-[1.15] tracking-[-0.02em]"
          style={{ textWrap: 'balance' }}
        >
          Six Clear Steps from Brief to Delivery
        </h2>
        <p className="text-[14.5px] text-[#556275] mt-2.5 leading-[1.65]">
          A straightforward workflow designed so every project stays transparent,
          accurate, and easy to review.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {WORKFLOW_STEPS.map((item, idx) => {
          const Icon = STEP_ICONS[idx];
          return (
            <div
              key={item.step}
              className="border border-[#DDE4EE] rounded-2xl p-6 bg-[#F3F6FA] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                      idx === 5
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#101D38] text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[13px] font-medium text-[#2563EB] tabular-nums">
                    Step {item.step}
                  </span>
                </div>
                <h3 className="font-heading text-[16px] font-bold text-[#101D38] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[#556275] leading-[1.6] mt-2">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

/* ========================================================================
   CONTACT SECTION (Editable Placeholders + Honest Validated Enquiry Form)
   ======================================================================== */
interface ContactSectionProps {
  contact: ContactInfo;
  onUpdateContact: (next: ContactInfo) => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  service?: string;
  details?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  contact,
  onUpdateContact,
}) => {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [draftContact, setDraftContact] = useState<ContactInfo>(contact);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Data Analytics');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (fullName.trim().length < 2) errs.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!service.trim()) errs.service = 'Please select a service.';
    if (details.trim().length < 15) {
      errs.details = 'Please share a brief description of your project (at least 15 characters).';
    }
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setSubmittedDraft(null);
      return;
    }

    const summary = [
      `Name: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      `Service Required: ${service}`,
      `Project Details: ${details.trim()}`,
    ].join('\n');

    setSubmittedDraft(summary);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedDraft) return;
    try {
      await navigator.clipboard.writeText(submittedDraft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const isRealEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim());
  const mailtoHref = submittedDraft
    ? `mailto:${isRealEmail ? encodeURIComponent(contact.email.trim()) : ''}?subject=${encodeURIComponent(
        `Project Enquiry: ${service} — ${fullName.trim()}`
      )}&body=${encodeURIComponent(submittedDraft)}`
    : undefined;

  return (
    <section
      id="contact"
      className="bg-[#101D38] text-white py-20 lg:py-24"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info & Editable Contact Details */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA] mb-2">
                Contact Us
              </div>
              <h2
                className="font-heading text-[30px] sm:text-[38px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white"
                style={{ textWrap: 'balance' }}
              >
                Let&rsquo;s Build Something Great Together.
              </h2>
              <p className="text-[14.5px] text-[#CBD5E1] leading-[1.65] mt-4">
                Have a spreadsheet to clean, a dashboard to design, or promotional
                creatives to launch? Reach out to discuss your project scope.
              </p>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-1 text-[13.5px]">
              <div>
                <span className="text-[#93A5C0]">Name:</span>{' '}
                <strong className="text-white">{BRAND.owner}</strong>
              </div>
              <div>
                <span className="text-[#93A5C0]">Brand:</span>{' '}
                <strong className="text-white">Satish Digital Services</strong>
              </div>
              <div>
                <span className="text-[#93A5C0]">Services:</span>{' '}
                <span className="text-[#DBEAFE]">Data Analytics and Graphic Design</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#60A5FA]">
                  Direct Channels (Editable)
                </span>
                <button
                  onClick={() => {
                    setDraftContact(contact);
                    setEditModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#93C5FD] hover:text-white cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit Placeholders
                </button>
              </div>

              {[
                { icon: Mail, label: 'Email', value: contact.email },
                { icon: Instagram, label: 'Instagram', value: contact.instagram },
                { icon: Phone, label: 'WhatsApp', value: contact.whatsapp },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="bg-white/6 border border-white/12 rounded-xl px-4 py-3.5 flex items-center gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10.5px] uppercase tracking-[0.1em] text-[#93C5FD]">
                        {item.label}
                      </div>
                      <div className="text-[13.5px] font-semibold text-white truncate">
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Contact Enquiry Form */}
          <div className="lg:col-span-7 bg-white text-[#202938] rounded-2xl p-6 sm:p-8 shadow-2xl">
            <h3 className="font-heading text-[20px] font-bold text-[#101D38]">
              Project Enquiry Form
            </h3>
            <p className="text-[12.5px] text-[#556275] mt-1">
              No backend email server is connected yet—submitting validates your message
              and prepares a ready-to-send email draft or copyable summary.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enq-name" className="block text-[12px] font-semibold text-[#101D38] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-[13.5px] bg-[#F8FAFC] text-[#101D38] focus:outline-none focus:bg-white transition-colors ${
                      errors.fullName ? 'border-[#DC2626]' : 'border-[#CBD5E1] focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-[11.5px] text-[#DC2626] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="enq-email" className="block text-[12px] font-semibold text-[#101D38] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-[13.5px] bg-[#F8FAFC] text-[#101D38] focus:outline-none focus:bg-white transition-colors ${
                      errors.email ? 'border-[#DC2626]' : 'border-[#CBD5E1] focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-[11.5px] text-[#DC2626] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="enq-service" className="block text-[12px] font-semibold text-[#101D38] mb-1.5">
                  Service Required
                </label>
                <select
                  id="enq-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-[13.5px] bg-[#F8FAFC] text-[#101D38] focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                >
                  <option value="Data Analytics">Data Analytics (Excel, Sheets, Dashboards)</option>
                  <option value="Graphic Design">Graphic Design (Posts, Posters, Menus, Branding)</option>
                  <option value="Data Analytics & Graphic Design">Both Data Analytics &amp; Graphic Design</option>
                  <option value="Business Report / Presentation">Business Performance Report / Deck</option>
                </select>
              </div>

              <div>
                <label htmlFor="enq-details" className="block text-[12px] font-semibold text-[#101D38] mb-1.5">
                  Project Details
                </label>
                <textarea
                  id="enq-details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Briefly describe your data source or design goals, preferred timeline, and required formats..."
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-[13.5px] bg-[#F8FAFC] text-[#101D38] focus:outline-none focus:bg-white transition-colors resize-y ${
                    errors.details ? 'border-[#DC2626]' : 'border-[#CBD5E1] focus:border-[#2563EB]'
                  }`}
                />
                {errors.details && (
                  <p className="mt-1 text-[11.5px] text-[#DC2626] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.details}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Prepare Enquiry Message
              </button>
            </form>

            {/* Honest Validation Outcome — never claims fake backend delivery */}
            {submittedDraft && (
              <div className="mt-5 p-4 rounded-xl bg-[#F3F6FA] border border-[#2563EB]/30 space-y-3">
                <div className="flex items-start gap-2.5 text-[12.5px] text-[#101D38]">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">Enquiry Validated &amp; Ready to Send</div>
                    <p className="text-[#556275] mt-0.5">
                      This website does not store or email form submissions automatically yet.
                      Copy your enquiry summary below or open it in your email app to send it directly.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#101D38] text-white text-[12px] font-semibold cursor-pointer hover:bg-[#1E335C]"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied Summary' : 'Copy Enquiry'}
                  </button>
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#DDE4EE] text-[#101D38] text-[12px] font-semibold hover:bg-[#EBF0F6]"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#2563EB]" />
                      Open Email Draft
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Contact Placeholders Modal */}
      {editModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1426]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditModalOpen(false)}
        >
          <div
            className="bg-white text-[#202938] rounded-2xl max-w-[460px] w-full p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setEditModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-lg hover:bg-[#F3F6FA] flex items-center justify-center text-[#556275] cursor-pointer"
              aria-label="Close contact editor"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-heading text-[20px] font-bold text-[#101D38]">
              Edit Contact Placeholders
            </h3>
            <p className="text-[12.5px] text-[#556275] mt-1">
              Saved locally in your browser and synced with the 18-page PDF/PPTX export.
            </p>
            <div className="mt-5 space-y-3.5">
              {[
                { key: 'email' as const, label: 'Email Placeholder' },
                { key: 'instagram' as const, label: 'Instagram Link / Handle' },
                { key: 'whatsapp' as const, label: 'WhatsApp / Contact Link' },
                { key: 'portfolio' as const, label: 'Portfolio Website Link' },
              ].map((f) => (
                <div key={f.key}>
                  <label className="block text-[11.5px] font-semibold text-[#101D38] mb-1">
                    {f.label}
                  </label>
                  <input
                    type="text"
                    value={draftContact[f.key]}
                    onChange={(e) =>
                      setDraftContact((prev) => ({ ...prev, [f.key]: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-[13px] rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] focus:outline-none focus:border-[#2563EB] focus:bg-white"
                  />
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                onClick={() => setEditModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-[#DDE4EE] text-[12.5px] font-medium text-[#556275] cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onUpdateContact(draftContact);
                  setEditModalOpen(false);
                }}
                className="px-5 py-2 rounded-lg bg-[#101D38] text-white text-[12.5px] font-semibold cursor-pointer hover:bg-[#2563EB]"
              >
                Save Details
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/* ========================================================================
   FOOTER
   ======================================================================== */
export const Footer: React.FC<{
  contact: ContactInfo;
  onOpenDeck?: () => void;
}> = ({ contact, onOpenDeck }) => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="no-print bg-[#0B1426] text-[#CBD5E1] border-t border-white/10">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <BrandLogoMark size={30} variant="light" />
              <span className="font-heading text-[15px] font-bold tracking-[0.04em] text-white">
                SATISH DIGITAL SERVICES
              </span>
            </div>
            <p className="text-[13.5px] text-[#93A5C0] leading-[1.6] max-w-[360px]">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
            {onOpenDeck && (
              <button
                onClick={onOpenDeck}
                className="mt-2 inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#60A5FA] hover:text-white transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Open 18-Page PDF / PowerPoint Portfolio
              </button>
            )}
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Quick Links
            </div>
            <ul className="space-y-2 text-[13px]">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'services', label: 'Services' },
                { id: 'projects', label: 'Projects' },
                { id: 'contact', label: 'Contact' },
              ].map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(l.id);
                    }}
                    className="text-[#93A5C0] hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Social &amp; Contact (Editable)
            </div>
            <ul className="space-y-2 text-[13px] text-[#93A5C0]">
              <li className="truncate">Email: {contact.email}</li>
              <li className="truncate">Instagram: {contact.instagram}</li>
              <li className="truncate">WhatsApp: {contact.whatsapp}</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#93A5C0]">
          <div>© 2026 Satish Digital Services. All Rights Reserved.</div>
          <div>Brand Owner: {BRAND.owner}</div>
        </div>
      </div>
    </footer>
  );
};
