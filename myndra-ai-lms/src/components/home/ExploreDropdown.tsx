import "./ExploreDropdown.css";

const ExploreDropdown: React.FC = () => {
  return (
    <div className="explore-dropdown">
      <h4>Explore by Goal</h4>

      <a>Learn AI</a>
      <a>Launch a new career</a>
      <a>Prepare for a certification</a>
      <a>Practice with Role Play</a>

      <hr />

      <a>Development</a>
      <a>Business</a>
      <a>Finance & Accounting</a>
      <a>IT & Software</a>
      <a>Office Productivity</a>
      <a>Personal Development</a>
      <a>Design</a>
      <a>Marketing</a>
      <a>Lifestyle</a>
      <a>Photography & Video</a>
      <a>Health & Fitness</a>
      <a>Music</a>
      <a>Teaching & Academics</a>
    </div>
  );
};

export default ExploreDropdown;