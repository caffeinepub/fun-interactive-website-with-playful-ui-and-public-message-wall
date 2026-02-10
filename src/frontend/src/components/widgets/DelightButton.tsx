import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

const phrases = [
  'Excellent choice! ✨',
  'Great decision! 🌟',
  'Well done! 🎯',
  'Fantastic! 🎉',
  'Brilliant! 💡',
  'Wonderful! 🌈',
  'Outstanding! 🎭',
  'Superb! 👑',
  'Impressive! 🚀',
  'Remarkable! 🏆',
];

export default function DelightButton() {
  const [clicks, setClicks] = useState(0);
  const [currentPhrase, setCurrentPhrase] = useState('Click me!');
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setClicks((prev) => prev + 1);
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    setCurrentPhrase(randomPhrase);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <Card className="hover:shadow-warm transition-all duration-300 border-2 border-hack-green/20 hover:border-hack-green/40">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-hack-green" />
          Engagement Button
        </CardTitle>
        <CardDescription>Click for instant feedback!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={handleClick}
          size="lg"
          className={`w-full text-lg font-bold bg-gradient-to-r from-hack-green to-hack-cyan hover:from-hack-green/90 hover:to-hack-cyan/90 text-white transition-all duration-300 ${
            isAnimating ? 'scale-110' : 'scale-100'
          }`}
        >
          {currentPhrase}
        </Button>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Clicks: <span className="font-bold text-hack-green text-lg">{clicks}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
