import { BrowserRouter as Router } from 'react-router-dom';
import LandingPage from './pages/Landing/LandingPage';

/**
 * App is the root component that provides the Router context and
 * renders the full-page scrolling layout. The app is structured as
 * three full-viewport sections:
 *
 * 1. Landing – hero with animated heading and typing effect (this milestone)
 * 2. "What we offer" cards section (placeholder, completed in Milestone 2)
 * 3. "Read or see" glitch/buttons section (placeholder, completed in Milestone 2)
 */
function App() {
  return (
    <Router>
      <main className="w-full">
        {/* Section 1: Landing / Hero */}
        <LandingPage />

        {/* Section 2: "What we offer" cards – placeholder for Milestone 2 */}
        <section className="flex min-h-screen flex-col items-center justify-center">
          <div className="p-8">
            <h2 className="text-center text-3xl font-bold uppercase tracking-wide">
              What we offer
            </h2>
          </div>
          {/* Cards will be added in Milestone 2 */}
          <div className="flex flex-wrap justify-center gap-6">
            {/* Placeholder for Interior Design, Commercial territories,
                Public spaces design, and Exterior design cards */}
          </div>
        </section>

        {/* Section 3: "Read or see" glitch + buttons – placeholder for Milestone 2 */}
        <section
          className="relative min-h-screen p-0"
          style={{ background: '#EDEEE9' }}
        >
          <div className="freaking-wrapper">
            <div className="freaking-glitch">
              {/* Glitch text effect will be added in Milestone 2 */}
            </div>
            <div className="freaking-top-side">
              <div className="freaking-buttons">
                {/* Fancy buttons will be added in Milestone 2 */}
              </div>
            </div>
          </div>
        </section>
      </main>
    </Router>
  );
}

export default App;
