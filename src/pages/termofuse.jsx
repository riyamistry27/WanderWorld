import React from "react";

export default function TeamOfUse() {
  return (
    <section className="page-container">
      <div className="page-banner">
        <h1>Terms of Use</h1>
        <p>Please read these terms before using the website.</p>
      </div>

      <article className="about-content">
        <h2>1. Website Purpose</h2>
        <p>
          WanderWorld is a student project created to demonstrate a travel
          package website. It is not a live travel agency.
        </p>

        <h2>2. Package Information</h2>
        <p>
          Destinations, package descriptions and prices are sample information.
          They are not confirmed offers or reservations.
        </p>

        <h2>3. Booking Forms</h2>
        <p>
          Submitting a form only demonstrates browser-side validation. It does
          not create a booking or send information to a travel provider.
        </p>

        <h2>4. External Images</h2>
        <p>
          Some destination images are provided through external image services
          and may be subject to their respective terms.
        </p>

        <h2>5. Updates</h2>
        <p>
          These terms may be updated if the demonstration project changes.
        </p>
      </article>
    </section>
  );
}