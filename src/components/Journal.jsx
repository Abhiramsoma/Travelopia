import './Journal.css';

function Journal() {
  return (
    <section className="journal">
      <h2>The Journal</h2>
      <p className="subtitle">
        Our favorite stories about public lands and opportunities for you to get involved.
      </p>

      <div className="journal-cards">
        <div className="journal-card">
          <img src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429" alt="" />
          <h3>An Unforgettable</h3>
          <p>
            If you only have one day to visit Yosemite National Park and you want to make the most out of it.
          </p>
        </div>

        <div className="journal-card">
          <img src="https://images.unsplash.com/photo-1491553895911-0055eca6402d" alt="" />
          <h3>Symphonies in Steel</h3>
          <p>
            Crossing the Golden Gate Bridge from San Francisco, you arrive in Marin even before landing on solid ground.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Journal;