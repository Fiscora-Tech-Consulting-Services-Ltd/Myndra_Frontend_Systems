"use client";

import "./Teach.css";

export default function Teach() {
  return (
    <div className="teach">

      {/* 🔹 HERO SECTION */}
      <section className="hero">
        <div className="heroContent">
          <h1>Come teach with us</h1>
          <p>
            Become an instructor and change lives — including your own
          </p>
          <a href="/teacher/signup" class="button">Get started</a>
        </div>

        <img src="/teach-hero.png" alt="hero" />
      </section>

      {/* 🔹 STATS BAR */}
      <section className="stats">
        <div><h2>80M</h2><p>Students</p></div>
        <div><h2>75+</h2><p>Languages</p></div>
        <div><h2>1.1B</h2><p>Enrollments</p></div>
        <div><h2>180+</h2><p>Countries</p></div>
        <div><h2>17,200+</h2><p>Enterprise customers</p></div>
      </section>

      {/* 🔹 HOW TO BEGIN */}
      <section className="begin">
        <h2>How to begin</h2>

        <div className="tabs">
          <span className="active">Plan your curriculum</span>
          <span>Record your video</span>
          <span>Launch your course</span>
        </div>

        <div className="beginContent">
          <div className="text">
            <p>
              You start with your passion and knowledge. Then choose a promising topic
              with the help of our Marketplace Insights tool.
            </p>

            <p>
              The way that you teach and what you bring to it is sorely up to you.
            </p>

            <h4>How we help you</h4>

            <p>
              We offer plenty of resources on how to create your first course.
              And, our instructor dashboard and curriculum pages help keep you organized.
            </p>
          </div>

          <img src="/teach-begin.png" alt="begin" />
        </div>
      </section>

      {/* 🔹 TESTIMONIAL */}
      <section className="testimonial">
        <img src="/teach-person.png" alt="person" />

        <div className="quote">
          <p>
            “Every morning, I’m reminded that teaching isn’t just about sharing knowledge 
            it’s about unlocking potential in people I may never meet. 
            Watching students grow, succeed, and surpass their own expectations is the most 
            rewarding part of what I do. It’s not always easy, 
            but the freedom to create impact on my own terms makes 
            it worth it.”
          </p>

          <h4>Ikechukwu Nwamah</h4>
          <span>Software Engineering & Cloud Systems Instructor</span>
        </div>
      </section>

      {/* 🔹 SUPPORT SECTION */}
    <section className="support">

      <div className="supportWrapper">

    {/* LEFT IMAGE */}
        <img src="/teach-left.png" alt="left" className="sideImage left" />

    {/* CENTER CONTENT */}
        <div className="supportContent">
          <h2>You won’t have to do it alone</h2>

          <p>
            Our Instructor Support Team is here to answer your questions and review your
           test video, while our Teaching Center gives you plenty of resources to help
           you through the process. Plus, get the support of experienced instructors in
           our online community.
          </p>

          <a>Need more details before you start? Learn more.</a>
        </div>

    {/* RIGHT IMAGE */}
        <img src="/teach-right.png" alt="right" className="sideImage right" />

      </div>

    </section>
          {/* 🔹 FINAL CTA SECTION */}
      <section className="finalCta">
        <div className="ctaContent">
          <h2>Become an instructor today</h2>
          <p>
            Join one of the world’s largest online learning marketplaces.
          </p>
          <a href="/teacher/signup" class="button">Get started</a>
        </div>
      </section>
    </div>
  );
}