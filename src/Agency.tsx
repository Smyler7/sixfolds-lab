import { ArrowRight, Check, Code2, PanelsTopLeft, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const agencyPackages = [
  { id: 'landing-page', name: 'Landing page', price: '$200', icon: PanelsTopLeft,
    description: 'A focused page for a campaign, launch or new business.',
    features: ['One responsive page', 'Enquiry or call-to-action setup', 'Basic search metadata and launch support'] },
  { id: 'business-website', name: 'Business website', price: '$500', icon: Code2,
    description: 'A complete website for a business or professional practice.',
    features: ['Up to five pages', 'Contact form and basic search setup', 'Content editing setup and handover'] },
  { id: 'online-store', name: 'Online store', price: '$900', icon: ShoppingCart,
    description: 'A storefront for selling products and managing orders online.',
    features: ['Storefront and product catalog', 'Checkout and payment integration', 'Order management handover'] },
];

export function AgencyContent() {
  return <>
    <section className="agency-services container" aria-label="Web agency services">
      <a className="button button-dark" href="#pricing">See packages and pricing <ArrowRight size={15}/></a>
      <p>We also take on redesigns, custom integrations and ongoing website maintenance. Share your requirements for a tailored quote.</p>
    </section>
    <section className="agency-pricing container" id="pricing">
      <h2>Website packages and pricing</h2>
      <p>Indicative starting prices in US dollars (USD). We confirm the project scope, final price and any recurring hosting or platform costs in your quote.</p>
      <div className="agency-grid">
        {agencyPackages.map(({ id, name, price, icon: Icon, description, features }) => (
          <article className="agency-card" key={id}>
            <Icon size={23} aria-hidden="true"/>
            <h3>{name}</h3>
            <p>{description}</p>
            <p className="agency-price">From <strong>{price}</strong></p>
            <ul>{features.map(feature => <li key={feature}><Check size={15} aria-hidden="true"/>{feature}</li>)}</ul>
            <Link className="button button-dark" to={`/contact?package=${id}`}>Request a quote <ArrowRight size={15}/></Link>
          </article>
        ))}
      </div>
      <Link className="text-link" to="/contact?package=custom">Ask about a custom project <ArrowRight size={15}/></Link>
    </section>
  </>;
}
