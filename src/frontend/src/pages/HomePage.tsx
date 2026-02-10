import DelightButton from '../components/widgets/DelightButton';
import RandomCard from '../components/widgets/RandomCard';
import MiniChallenge from '../components/widgets/MiniChallenge';
import { Terminal, Code, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center gap-8">
            <div className="relative">
              <img
                src="/assets/generated/fakehack-mascot.dim_512x512.png"
                alt="Fake Hack mascot - a playful hacker character"
                className="w-48 h-48 md:w-64 md:h-64 object-contain animate-bounce-slow"
              />
            </div>
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-hack-green via-hack-cyan to-hack-purple font-mono">
                {'<FAKE HACK />'}
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium">
                The world's most fictional hackathon. Where code meets creativity and nothing is real (but the fun is)!
              </p>
              <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground font-mono">
                <span className="flex items-center gap-1">
                  <Terminal className="w-4 h-4 text-hack-green" />
                  100% Parody
                </span>
                <span className="flex items-center gap-1">
                  <Code className="w-4 h-4 text-hack-cyan" />
                  0% Real Hacking
                </span>
                <span className="flex items-center gap-1">
                  <Zap className="w-4 h-4 text-hack-purple" />
                  Infinite Fun
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fake Tracks Section */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-8 font-mono">
            {'// CHALLENGE TRACKS'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 bg-card border-2 border-hack-green/30 rounded-lg">
              <h3 className="text-xl font-bold mb-2 text-hack-green font-mono">Track 1: Imaginary AI</h3>
              <p className="text-muted-foreground">
                Build an AI that doesn't exist. Bonus points for making it sound convincing!
              </p>
            </div>
            <div className="p-6 bg-card border-2 border-hack-cyan/30 rounded-lg">
              <h3 className="text-xl font-bold mb-2 text-hack-cyan font-mono">Track 2: Fake Blockchain</h3>
              <p className="text-muted-foreground">
                Create a blockchain that solves problems nobody has. Extra credit for buzzwords!
              </p>
            </div>
            <div className="p-6 bg-card border-2 border-hack-purple/30 rounded-lg">
              <h3 className="text-xl font-bold mb-2 text-hack-purple font-mono">Track 3: Pretend IoT</h3>
              <p className="text-muted-foreground">
                Connect things to the internet that should never be connected. Safety not guaranteed!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Widgets Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground font-mono">
            {'// WARM-UP CHALLENGES'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <DelightButton />
            <RandomCard />
            <MiniChallenge />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gradient-to-br from-hack-green/20 via-hack-cyan/20 to-hack-purple/20 rounded-lg p-12 text-center border-2 border-hack-green/30 shadow-glow-green">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">
              {'> JOIN THE FAKE REVOLUTION'}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Head to the Hacker Wall and leave your mark. Share your fake project ideas, pretend achievements, or just say hello in the most over-engineered way possible!
            </p>
            <p className="text-sm text-muted-foreground italic">
              Remember: This is a parody. No actual hacking, please. Just creativity and fun! 🎭
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
