import "../css/about.css";

export default function About() {
  return (
    <div className="about-main-container">
      <section className="about-section">
        <h2>About Us</h2>
        <p>
          We are a trusted home service provider dedicated to making everyday life easier. From plumbing and electrical repairs to cleaning and appliance maintenance, our platform connects you with skilled professionals who deliver reliable solutions right at your doorstep.<br/>
          Our mission is simple: to save you time and effort by offering quick, affordable, and high-quality services. Every professional on our platform is verified, ensuring safety and peace of mind for your family.<br/>
          Whether it’s a small repair or a major installation, we bring convenience, transparency, and professionalism to every job. With us, your home is always in good hands.
        </p>
      </section>
      <section className="contact-section">
        <h2>Contact Us</h2>
        <p>
          Email: <a href="mailto:homeserviceprovider80@gmail.com">homeserviceprovider80@gmail.com</a><br/>
          We value your feedback and inquiries. Reach out to us for any questions, support, or partnership opportunities!
        </p>
      </section>
    </div>
  );
}
