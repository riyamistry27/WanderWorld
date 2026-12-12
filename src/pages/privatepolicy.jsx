import React from "react";

export default function PrivatePolicy() {
  return (
    <section className="page-container">
      <div className="page-banner">
        <h1>Privacy Policy</h1>
        <p>Your privacy matters to us.</p>
      </div>

      <article className="about-content">
        <h2>1. Introduction</h2>
        <p>
          This privacy policy explains how the WanderWorld demonstration
          website handles information entered into its forms.
        </p>

        <h2>2. Information Collection</h2>
        <p>
          The current project uses frontend forms for demonstration purposes.
          Form data is not sent to or stored on a server.
        </p>

        <h2>3. Third-Party Services</h2>
        <p>
          Destination photographs and fonts may be loaded from external
          providers. Those providers may process standard connection data.
        </p>

        <h2>4. Security</h2>
        <p>
          This is a frontend demonstration and does not provide a live account
          system or booking service.
        </p>

        <h2>5. Contact</h2>
        <p>
          Use the Contact Us page to demonstrate the website's contact form.
          It does not currently send messages.
        </p>
      </article>
    </section>
  );
}