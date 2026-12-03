import { ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";

const municipality = "https://tirurmunicipality.lsgkerala.gov.in/node/2";
export default function ServicesPage() {
  return <SiteLayout active="services" title="Public services" pageClass="services-page">
    <section className="page-heading"><div className="eyebrow"><span className="eyebrow-line" /> OFFICIAL LOCAL CONTACTS</div><h1>Public services,<br /><span>within reach.</span></h1><p>Contact Tirur Municipality directly or open its official citizen-service portal.</p></section>
    <section className="service-card">
      <div className="service-card-header"><div className="service-seal"><ShieldCheck size={20} /></div><div><div className="section-kicker">LOCAL SELF GOVERNMENT</div><h2>Tirur Municipality</h2><p>Tirur · Malappuram · Kerala</p></div><span className="official-stamp"><ShieldCheck size={12} /> OFFICIAL LISTING</span></div>
      <div className="service-contacts">
        <a href="tel:+914942422303" className="service-contact"><span className="contact-icon"><Phone size={17} /></span><span><small>TELEPHONE</small><strong>0494 242 2303</strong><em>Tap to call</em></span><ExternalLink size={14} /></a>
        <a href="mailto:secretarytirmun@gmail.com" className="service-contact"><span className="contact-icon"><Mail size={17} /></span><span><small>EMAIL</small><strong>secretarytirmun@gmail.com</strong><em>Tap to email</em></span><ExternalLink size={14} /></a>
      </div>
      <a className="services-button service-portal" href="https://ksmart.lsgkerala.gov.in/" target="_blank" rel="noreferrer"><span><strong>K-SMART citizen services</strong><small>Kerala local government services and certificates</small></span><ExternalLink size={15} /></a>
      <a className="official-page-link" href={municipality} target="_blank" rel="noreferrer">View municipality’s official listing <ExternalLink size={13} /></a>
    </section>
    <section className="postal-card"><div className="postal-heading"><MapPin size={17} /><div><div className="section-kicker">POSTAL DETAILS</div><h2>Two listings, two contexts</h2></div></div>
      <div className="postal-row"><span><strong>Chembra locality</strong><small>Reported by a secondary locality directory</small></span><b>676101</b></div>
      <div className="postal-row"><span><strong>Tirur Municipality office</strong><small>PIN shown on the municipality’s official contact listing</small></span><b>676104</b></div>
      <p className="postal-caveat">Postal PINs can vary by street and post office. Confirm the code for your exact address with India Post before using it on a form.</p>
      <a className="district-link" href="https://malappuram.nic.in/en/std-pin-codes/" target="_blank" rel="noreferrer">Malappuram District Administration · STD & PIN codes <ExternalLink size={13} /></a>
    </section>
  </SiteLayout>;
}
