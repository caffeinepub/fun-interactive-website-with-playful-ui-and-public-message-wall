import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

const phrases = [
  'You are amazing! ✨',
  'Keep shining! 🌟',
  'You rock! 🎸',
  'Fantastic! 🎉',
  'Brilliant! 💡',
  'Wonderful! 🌈',
  'Spectacular! 🎭',
  'Magnificent! 👑',
  'Incredible! 🚀',
  'Outstanding! 🏆',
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
    <Card className="hover:shadow-xl transition-all duration-300 border-2 border-fun-orange/30 hover:border-fun-orange">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-fun-orange" />
          Delight Button
        </CardTitle>
        <CardDescription>Click for instant joy!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={handleClick}
          size="lg"
          className={`w-full text-lg font-bold bg-gradient-to-r from-fun-orange to-fun-pink hover:from-fun-orange/90 hover:to-fun-pink/90 text-white transition-all duration-300 ${
            isAnimating ? 'scale-110' : 'scale-100'
          }`}
        >
          {currentPhrase}
        </Button>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Clicks: <span className="font-bold text-fun-orange text-lg">{clicks}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
