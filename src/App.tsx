import { useEffect } from "react";
import "./App.css";

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("active", entry.isIntersecting);
        });
      },
      { threshold: 0.18 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <nav className="navbar">
        <div className="logo">
          Lendon<span>Paul</span>
        </div>

        <div className="navlinks">
          <a href="#overview">Overview</a>
          <a href="#features">Support</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="navBtn">
          Hire Me
        </a>
      </nav>

      <section id="overview" className="hero reveal">
        <div>
          <p className="eyebrow">Healthcare Virtual Assistant</p>

          <h1>
            Reliable Support.
            <br />
            Cleaner Workflow.
            <br />
            <span>Better Patient Operations.</span>
          </h1>

          <p className="heroSub">
            Premium healthcare admin support for busy U.S. providers — from
            eligibility verification to claims, authorizations, billing,
            appeals, and provider communication.
          </p>

          <div className="heroActions">
            <a href="#contact" className="primaryBtn">
              Let’s Work Together
            </a>
            <a
              href="/Lendon_Paul_Zorca_Resume.pdf"
              download
              className="secondaryBtn"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="heroVisual">
          <div className="glow"></div>
          <img src="/profile.jpg" alt="Lendon Paul Zorca" />
        </div>
      </section>

      <section className="specStrip reveal">
        <div>
          <h3>5+ Years</h3>
          <p>Healthcare Experience</p>
        </div>
        <div>
          <h3>HIPAA</h3>
          <p>Data Privacy Aware</p>
        </div>
        <div>
          <h3>Availity</h3>
          <p>Eligibility & Claims</p>
        </div>
        <div>
          <h3>AIMS</h3>
          <p>Authorization Support</p>
        </div>
      </section>

      <section id="features" className="featureHero dark reveal">
        <p className="eyebrow">Built for Busy Providers</p>
        <h2>
          No confusion. No missed details. Just organized healthcare support.
        </h2>
        <p>
          I help clinics reduce admin pressure by handling repetitive but
          important healthcare tasks with accuracy, confidentiality, and
          professionalism.
        </p>
      </section>

      <section className="featureGrid reveal">
        {[
          [
            "01",
            "Insurance Verification",
            "Check eligibility, benefits, coverage details, and patient insurance information before appointments.",
          ],
          [
            "02",
            "Claims Follow-Up",
            "Track claims, check statuses, assist with missing information, and support timely resolution.",
          ],
          [
            "03",
            "Prior Authorizations",
            "Assist with authorization requests, documentation, and follow-ups using provider portals.",
          ],
          [
            "04",
            "Billing Support",
            "Support billing concerns, claim discrepancies, payment issues, and provider inquiries.",
          ],
          [
            "05",
            "Appeals Assistance",
            "Help organize denial details, documentation, and appeal-related follow-ups.",
          ],
          [
            "06",
            "Provider Communication",
            "Communicate professionally with clinics, providers, insurance reps, and healthcare teams.",
          ],
        ].map((item) => (
          <div className="featureCard" key={item[0]}>
            <span>{item[0]}</span>
            <h3>{item[1]}</h3>
            <p>{item[2]}</p>
          </div>
        ))}
      </section>

      <section className="bigSplit reveal">
        <div>
          <p className="eyebrow">Premium Workflow Support</p>
          <h2>
            From eligibility to claims — your backend tasks handled with care.
          </h2>
        </div>

        <div className="splitCards">
          <div>Eligibility Checks</div>
          <div>Benefits Verification</div>
          <div>Authorization Follow-up</div>
          <div>Claims Resolution</div>
        </div>
      </section>

      <section id="experience" className="experience reveal">
        <p className="eyebrow">Real Healthcare Background</p>
        <h2>Experience with U.S. healthcare accounts.</h2>

        <div className="experienceGrid">
          <div className="experienceCard">
            <h3>Carelon</h3>
            <h4>Anthem Healthcare Account</h4>
            <p>
              Supported eligibility, benefits, claims, authorizations, appeals,
              billing concerns, and healthcare provider communication.
            </p>
          </div>

          <div className="experienceCard">
            <h3>Sagility</h3>
            <h4>Humana Healthcare Account</h4>
            <p>
              Assisted providers with claim status, payment issues,
              documentation, denied claims, and billing-related concerns.
            </p>
          </div>

          <div className="experienceCard highlight">
            <h3>Top Performer</h3>
            <h4>4 Consecutive Quarters</h4>
            <p>
              Recognized for strong performance, accuracy, attention to detail,
              communication, and reliability.
            </p>
          </div>
        </div>
      </section>

      <section className="steps reveal">
        <p className="eyebrow">Easy to Work With</p>
        <h2>Simple support process.</h2>

        <div className="stepGrid">
          <div>
            <span>Step 1</span>
            <h3>Send the task</h3>
            <p>
              Share the claims, authorization, billing, or admin support needed.
            </p>
          </div>
          <div>
            <span>Step 2</span>
            <h3>I organize and process</h3>
            <p>
              I review details carefully and handle the workflow professionally.
            </p>
          </div>
          <div>
            <span>Step 3</span>
            <h3>You get updates</h3>
            <p>
              You receive clear progress updates and organized documentation.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact reveal">
        <h2>Ready to make your workflow smoother?</h2>
        <p>
          Let’s discuss how I can support your clinic, healthcare team, or
          billing process.
        </p>

        <div className="premium-contact">
          <a
            href="mailto:mrlendonpaulzorca@gmail.com"
            className="contact-card email-card"
          >
            <span className="contact-icon">✉</span>
            <div>
              <small>Email Me</small>
              <strong>mrlendonpaulzorca@gmail.com</strong>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/mrlendonpaul"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card linkedin-card"
          >
            <span className="contact-icon">in</span>
            <div>
              <small>LinkedIn</small>
              <strong>View My Experience</strong>
            </div>
          </a>
        </div>
      </section>

      <footer>© 2026 Lendon Paul Zorca — Healthcare Virtual Assistant</footer>
    </main>
  );
}

export default App;
