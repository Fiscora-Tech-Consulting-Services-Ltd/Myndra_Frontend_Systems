import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Company */}
        <div>
          <h3>Fiscora Tech</h3>
          <p>
            Empowering businesses and professionals through
            innovative digital solutions and upskilling programs.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4>Services</h4>
          <ul>
            <li>Enterprise Solutions</li>
            <li>Cloud Consulting</li>
            <li>Data Analytics</li>
            <li>Professional Training</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4>Company</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Case Studies</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4>Support</h4>
          <ul>
            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Fiscora Tech Consulting Services Ltd. All rights reserved.
      </div>
    </footer>
  );
};