import { TypeAnimation } from 'react-type-animation';
import AnimatedHeading from '../../components/AnimatedHeading/AnimatedHeading';

/**
 * LandingPage renders the hero section with:
 * - Full-viewport background image
 * - Animated "tl-design" heading
 * - Typing effect sub-heading that types, backspaces, and retypes
 *
 * Replaces the original Grommet-based Landing PureComponent.
 */
function LandingPage() {
  return (
    <section className="h-screen w-full p-0">
      <div className="web-wrapper">
        <div className="shadow-overlay">
          <div className="landing-text">
            <AnimatedHeading />
            <div className="flex justify-center">
              <p className="mt-4 text-center text-base leading-relaxed md:text-lg">
                <TypeAnimation
                  sequence={[
                    'Architecture and design studio that fucks yo',
                    800,
                    'Architecture and design studio that ',
                    400,
                    'Architecture and design studio that meets your needs',
                  ]}
                  speed={60}
                  cursor={true}
                  repeat={0}
                />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LandingPage;
