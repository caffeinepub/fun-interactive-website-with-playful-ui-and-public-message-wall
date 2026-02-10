import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, MessageCircle, Code } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-hack-green via-hack-cyan to-hack-purple font-mono">
            {'// ABOUT FAKE HACK'}
          </h1>
          <p className="text-xl text-muted-foreground font-mono">
            {'> system.info()'}
          </p>
        </div>

        {/* IMPORTANT DISCLAIMER */}
        <Alert className="mb-8 border-2 border-destructive bg-destructive/10">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          <AlertTitle className="text-lg font-bold text-destructive">
            ⚠️ IMPORTANT DISCLAIMER
          </AlertTitle>
          <AlertDescription className="text-base mt-2">
            <strong>FAKE HACK is a PARODY and for entertainment purposes only.</strong> This site is NOT for real hacking, 
            illegal activities, or harmful behavior of any kind. It's a playful, fictional hackathon experience designed 
            for creativity and fun. Please use the internet responsibly and ethically. No actual hacking skills are taught 
            or encouraged here. Just good vibes and imagination! 🎭✨
          </AlertDescription>
        </Alert>

        <div className="space-y-8">
          <Card className="border-2 border-hack-green/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-mono">
                <Code className="w-6 h-6 text-hack-green" />
                {'> what_is_this()'}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-lg leading-relaxed">
              <p>
                FAKE HACK is the world's first (and only) completely fictional hackathon. It's a parody site where 
                you can pretend to build imaginary projects, share creative nonsense, and have fun without any of 
                the stress of real coding competitions. Think of it as a playground for your inner creative hacker—minus 
                the actual hacking!
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-hack-cyan/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-mono">
                <MessageCircle className="w-6 h-6 text-hack-cyan" />
                {'> the_hacker_wall()'}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-lg leading-relaxed">
              <p>
                The Hacker Wall is your public canvas for creativity. Share your fake project ideas, imaginary 
                breakthroughs, tech jokes, or just say hello in the most over-engineered way possible. Every message 
                is stored on the Internet Computer blockchain, making your creative contributions a permanent part of 
                this playful community. It's like a real message board, but way more fun and 100% fictional!
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-hack-purple/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-mono">
                <AlertTriangle className="w-6 h-6 text-hack-purple" />
                {'> remember()'}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-lg leading-relaxed">
              <p className="mb-4">
                This site is built on the Internet Computer using cutting-edge blockchain technology—but it's all in 
                good fun! We've combined real tech with playful design to create a unique parody experience.
              </p>
              <p className="font-semibold text-hack-purple">
                Please remember: FAKE HACK is satire. No real hacking. No illegal activities. Just creativity, 
                imagination, and a good laugh. Use your powers for good (and silly) things only! 🚀
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground font-mono">
            {'> Ready to join the fake revolution? Head back home or post on the Hacker Wall!'}
          </p>
        </div>
      </div>
    </div>
  );
}
