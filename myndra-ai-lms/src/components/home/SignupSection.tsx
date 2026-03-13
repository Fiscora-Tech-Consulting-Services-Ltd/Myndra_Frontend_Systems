import Image from "next/image";
import "./SignupSection.css";

export const SignupSection = () => {
  return (
    <section id="signup" className="signup-container">

      {/* Illustration */}
      <div className="signup-image">
        <Image
          src="/Studying-cuate.svg"
          alt="Signup illustration"
          width={400}
          height={400}
        />
      </div>

      {/* Signup Form */}
      <div className="signup-form">

        <h2>Sign up with email</h2>

        <input type="text" placeholder="Full name" />
        <input type="email" placeholder="Email" />

        <label className="checkbox">
          <input type="checkbox" defaultChecked />
          Send me special offers, personalized recommendations, and learning tips.
        </label>

        <button className="continue-btn">
          Continue
        </button>

        {/* Divider */}
        <div className="divider">
          Other sign up options
        </div>

        {/* Social Signup */}
        <div className="social-buttons">

          {/* Google */}
          <a
            href="https://accounts.google.com/signin"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
          >
            <img src="/google.svg" alt="Google sign in" />
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
          >
            <img src="/facebook.png" alt="Facebook sign in" />
          </a>

          {/* Apple */}
          <a
            href="https://appleid.apple.com/sign-in"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
          >
            <img src="/apple.png" alt="Apple sign in" />
          </a>

        </div>

      </div> {/* ✅ Missing closing div fixed */}

    </section>
  );
};
