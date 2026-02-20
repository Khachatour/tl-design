const LETTERS = ['t', 'l', '-', 'd', 'e', 's', 'i', 'g', 'n'] as const;

/**
 * AnimatedHeading displays the "tl-design" brand name with a staggered
 * pop-up animation. Each letter animates 100ms after the previous one
 * using CSS `animation-delay`, matching the original component's timing.
 */
function AnimatedHeading() {
  return (
    <div className="flex justify-center">
      {LETTERS.map((letter, i) => (
        <span
          key={i}
          className="text-pop-up-top inline-block text-5xl font-bold uppercase text-black md:text-7xl"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          {letter}
        </span>
      ))}
    </div>
  );
}

export default AnimatedHeading;
