import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { useLanguage } from "../../context/LanguageContext";

const policies = {
  refund: {
    title: "Cancellation, Refund & Order Policy",
    content: [
      {
        heading: "Introduction",
        body: "At Tiara's Bread Hub, we take pride in preparing fresh, delicious treats for every customer. Because our banana breads and parfaits are freshly prepared, we kindly ask customers to review our cancellation and refund policy before placing an order.",
      },
      {
        heading: "1. Order Cancellation",
        body: "Cancellations made at least 72 hours before the scheduled delivery or collection time are eligible for a full refund. Cancellations made less than 72 hours before the scheduled delivery or collection time may be subject to deductions for reasonable costs already incurred. Once preparation or baking has started, a full refund may no longer be possible. All cancellation requests must be communicated directly to us through our official contact channels.",
      },
      {
        heading: "2. Refunds",
        body: "Due to the fresh and perishable nature of our products, we do not accept returns of food products simply because a customer has changed their mind. However, if you receive an incorrect, damaged or defective product, please contact us as soon as possible so we can investigate and arrange an appropriate solution.",
      },
      {
        heading: "3. Damaged or Incorrect Orders",
        body: "If your order arrives damaged, or you receive something different from what you ordered, please contact us promptly with your order details and, where possible, a photograph of the product. We will review the issue and work towards a fair solution, which may include a replacement or refund where appropriate.",
      },
      {
        heading: "4. Changes to Orders",
        body: "Any changes to your order, including flavours, quantities, delivery dates or collection times, must be requested at least 72 hours in advance and are subject to availability.",
      },
      {
        heading: "5. Our Commitment",
        body: "Your satisfaction matters to us. We are committed to providing freshly baked products, quality service and a pleasant experience with every order. Thank you for choosing Tiara's Bread Hub. We appreciate your support!",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    content: [
      {
        heading: "Introduction",
        body: "Tiara's Bread Hub is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or make a purchase.",
      },
      {
        heading: "1. Information We Collect",
        body: "We collect information you provide directly to us, such as your name, email address, shipping address, and payment details when you place an order. We also collect browsing data automatically through cookies.",
      },
      {
        heading: "2. How We Use Your Information",
        body: "We use your information to process orders, send order confirmations and shipping updates, respond to customer service inquiries, and improve our website and offerings.",
      },
      {
        heading: "3. Sharing Your Information",
        body: "We do not sell or rent your personal information to third parties. We may share data with trusted service providers (e.g., payment processors, shipping carriers) solely to fulfil your orders.",
      },
      {
        heading: "4. Cookies",
        body: "Our website uses cookies to enhance your browsing experience, remember your cart contents, and analyse site traffic. You can disable cookies in your browser settings, though some features may not function properly.",
      },
      {
        heading: "5. Data Security",
        body: "We implement industry-standard security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.",
      },
      {
        heading: "6. Contact Us",
        body: "If you have questions about this Privacy Policy, contact us at tiarasbeadhub@gmail.com.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    content: [
      {
        heading: "Introduction",
        body: "Thank you for choosing Tiara's Bread Hub. These terms and conditions outline the rules and regulations for the use of our website and services. By accessing this website, you accept these terms and conditions in full. Please do not continue to use Tiara's Bread Hub's website if you do not accept all of the terms and conditions stated on this page.",
      },
      {
        heading: "1. User Agreement",
        body: "By using our website and making purchases, you affirm that you are at least 18 years old or visiting the site under the supervision of an adult or guardian. You also agree to comply with all applicable laws and regulations regarding online conduct and acceptable content.",
      },
      {
        heading: "2. Online Sales and Transactions",
        body: "We offer a range of banana bread products through our online store. All transactions are subject to our Refund and Replacement Policy, which outlines the conditions for refunds or replacements. We reserve the right to refuse service to anyone and to cancel orders at our discretion.",
      },
      {
        heading: "3. Product Information and Availability",
        body: "We strive to present the most accurate and up-to-date product information on our website. However, there may be instances where product details, pricing, or availability are not current. We reserve the right to modify product details without prior notice.",
      },
      {
        heading: "4. Intellectual Property",
        body: "All content on this website, including text, graphics, logos, and images, is the property of Tiara's Bread Hub and is protected by applicable intellectual property laws. You may not reproduce or distribute any content without our prior written permission.",
      },
      {
        heading: "5. Limitation of Liability",
        body: "Tiara's Bread Hub shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or website. Our liability is limited to the amount paid for the product in question.",
      },
      {
        heading: "6. Changes to Terms",
        body: "We reserve the right to update these terms at any time. Continued use of our website after changes constitutes acceptance of the revised terms.",
      },
    ],
  },
};

const policyTitleKeys = {
  refund: "footer.refundPolicy",
  privacy: "footer.privacyPolicy",
  terms: "footer.termsOfService",
};

export default function PolicyModals({ open, onClose }) {
  const { t } = useLanguage();
  if (!open) return null;
  const policy = policies[open];

  return (
    <Dialog open={!!open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl font-bold">
            {t(policyTitleKeys[open])}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-5 mt-2">
          {policy.content.map((section, i) => (
            <div key={i}>
              <h3 className="font-body font-bold text-sm text-foreground mb-1">
                {section.heading}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
