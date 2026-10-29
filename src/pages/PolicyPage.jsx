import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, WhatsappLogo } from '@phosphor-icons/react';
import Shell from '../components/Shell';
import { WHATSAPP_NUMBER } from '../config';

const UPDATED = '29 October 2026';
const BUSINESS = "Jay's Lip Care and more (JLC)";

const WhatsApp = () => (
  <a className="text-link" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
    WhatsApp (+{WHATSAPP_NUMBER})
  </a>
);

export const POLICIES = {
  terms: {
    title: 'Terms & Conditions',
    body: (
      <>
        <p>These terms apply when you buy from {BUSINESS} on this website or through WhatsApp. By placing an order you agree to them.</p>
        <h2>Orders</h2>
        <ul>
          <li>Payment validates your order. An order is confirmed only once payment is received.</li>
          <li>Please be sure of your order before checking out. Orders cannot be changed or refunded after they have been packed.</li>
          <li>Prices are shown in Naira (₦) and are checked again at payment. If an item sells out while you are paying, we will contact you to swap it or refund you.</li>
        </ul>
        <h2>Payment</h2>
        <ul>
          <li>Online payments are processed by Paystack. Your card or bank details are entered on Paystack's page and are never seen or stored by this website.</li>
          <li>For WhatsApp orders, you pay by bank transfer after your order is confirmed.</li>
          <li>The price you pay on the site covers the products only. The delivery fee is separate, and orders are delivered within 5 days of payment. See the <Link className="text-link" to="/delivery">Delivery Policy</Link>.</li>
        </ul>
        <h2>Refunds</h2>
        <p>Refunds follow our <Link className="text-link" to="/refunds">Refund Policy</Link>.</p>
        <h2>Your details</h2>
        <p>We use the details you give at checkout only to process and deliver your order. See the <Link className="text-link" to="/privacy">Privacy Policy</Link>.</p>
        <h2>Contact</h2>
        <p>Questions about an order: <WhatsApp />.</p>
      </>
    ),
  },
  delivery: {
    title: 'Delivery Policy',
    body: (
      <>
        <h2>Delivery timeframe</h2>
        <ul>
          <li><strong>Estimated delivery time: within 5 days</strong> of your payment being confirmed.</li>
          <li>If you need your order by a specific date, tell us at the time of ordering (use the Notes box at checkout or mention it on WhatsApp).</li>
          <li>Otherwise, orders are sent out as fast as possible once payment is confirmed, and arrive within the 5-day timeframe.</li>
        </ul>
        <h2>Delivery fee</h2>
        <ul>
          <li>The delivery fee is not included in the price you pay on the site.</li>
          <li>The rider calls the phone number you gave at checkout, tells you the delivery fee, and you pay the rider.</li>
          <li>Please give a phone number that can always be reached. If the rider cannot reach you, delivery may be delayed.</li>
        </ul>
        <h2>Tracking</h2>
        <p>After paying online you get an order code. Use <Link className="text-link" to="/track">Track order</Link> with that code and your phone number to see when your order is on the way and when it has been delivered. WhatsApp orders are tracked in your chat with us.</p>
        <h2>Contact</h2>
        <p>Delivery questions: <WhatsApp />.</p>
      </>
    ),
  },
  refunds: {
    title: 'Refund Policy',
    body: (
      <>
        <ul>
          <li>No refunds after orders have been packed. Please be sure of your order before checking out.</li>
          <li>Refunds are only issued if the fault is entirely ours, the seller's (for example, a wrong item sent, or an item that sold out after you paid).</li>
          <li>If an item you paid for sells out before your order is packed, we will contact you to swap it for another item or refund you.</li>
        </ul>
        <h2>How to request a refund</h2>
        <p>Message us on <WhatsApp /> with your order code (for example JLC-3F2B8C1E) and a description of the problem, with photos where it helps.</p>
        <h2>How refunds are paid</h2>
        <p>Approved refunds for online payments are returned through Paystack to the card or account you paid with. Refunds for bank-transfer orders are paid back by bank transfer.</p>
      </>
    ),
  },
  privacy: {
    title: 'Privacy Policy',
    body: (
      <>
        <p>This policy explains what {BUSINESS} collects when you use this website and how it is used.</p>
        <h2>What we collect</h2>
        <ul>
          <li>At checkout: your name, phone number, email address, delivery address and city, and any notes you add.</li>
          <li>Your order: the items, quantities, amount paid, and delivery status.</li>
          <li>Your bag is saved in your own browser so it is still there when you come back. It is not sent to us until you check out.</li>
        </ul>
        <p>We do not collect or store card or bank details. Those are entered on Paystack's secure page.</p>
        <h2>How we use it</h2>
        <ul>
          <li>To process your payment and confirm your order.</li>
          <li>To deliver your order and let the rider contact you.</li>
          <li>To answer your questions and handle refunds.</li>
        </ul>
        <p>We do not sell your details or use them for advertising.</p>
        <h2>Who we share it with</h2>
        <ul>
          <li><strong>Paystack</strong>, to process online payments (your email and the amount).</li>
          <li><strong>The delivery rider</strong>, who receives your name, phone number and delivery address.</li>
          <li><strong>Google Firebase</strong>, where orders and products are stored, and <strong>Vercel</strong>, which hosts this website.</li>
          <li><strong>WhatsApp</strong>, if you choose to order or chat with us there.</li>
        </ul>
        <h2>How long we keep it</h2>
        <p>Order records are kept for as long as needed to deliver your order, handle refunds and keep business records.</p>
        <h2>Your choices</h2>
        <p>You can ask us to show, correct or delete the details we hold about you by messaging <WhatsApp />.</p>
      </>
    ),
  },
};

export default function PolicyPage({ slug: fixed }) {
  const { slug: param } = useParams();
  const policy = POLICIES[fixed || param];
  return (
    <Shell>
      <article className="faq policy">
        <Link to="/" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> Back to shop</Link>
        {policy ? (
          <>
            <h1 className="display faq-title">{policy.title}</h1>
            <p className="fine">Last updated {UPDATED}</p>
            <div className="policy-body">{policy.body}</div>
            <div className="faq-more">
              <p>Questions about this policy? Jay answers on WhatsApp.</p>
              <a className="btn btn-solid" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                <WhatsappLogo size={18} aria-hidden="true" /> Message Jay
              </a>
            </div>
          </>
        ) : (
          <h1 className="display faq-title">Page not found</h1>
        )}
      </article>
    </Shell>
  );
}
