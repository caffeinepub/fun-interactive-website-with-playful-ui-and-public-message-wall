import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Smile } from 'lucide-react';

const content = [
  { type: 'compliment', text: "You're doing better than you think! 💪" },
  { type: 'compliment', text: 'Your smile can light up a room! 😊' },
  { type: 'compliment', text: "You're one of a kind! 🌟" },
  { type: 'joke', text: 'Why did the scarecrow win an award? He was outstanding in his field! 🌾' },
  { type: 'joke', text: 'What do you call a bear with no teeth? A gummy bear! 🐻' },
  { type: 'joke', text: 'Why did the bicycle fall over? It was two tired! 🚲' },
  { type: 'compliment', text: 'You bring out the best in people! 🌈' },
  { type: 'joke', text: 'What did the ocean say to the beach? Nothing, it just waved! 🌊' },
  { type: 'compliment', text: 'Your creativity knows no bounds! 🎨' },
  { type: 'joke', text: 'Why did the math book look sad? It had too many problems! 📚' },
];

export default function RandomCard() {
  const [currentContent, setCurrentContent] = useState(content[0]);
  const [isFlipping, setIsFlipping] = useState(false);

  const getRandomContent = () => {
    setIsFlipping(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * content.length);
      setCurrentContent(content[randomIndex]);
      setIsFlipping(false);
    }, 300);
  };

  return (
    <Card className="hover:shadow-xl transition-all duration-300 border-2 border-fun-pink/30 hover:border-fun-pink">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Smile className="w-5 h-5 text-fun-pink" />
          Random Joy
        </CardTitle>
        <CardDescription>Get a compliment or joke!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          className={`min-h-[100px] flex items-center justify-center p-4 bg-gradient-to-br from-fun-pink/10 to-fun-yellow/10 rounded-lg transition-all duration-300 ${
            isFlipping ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}
        >
          <p className="text-center text-lg font-medium">{currentContent.text}</p>
        </div>
        <Button
          onClick={getRandomContent}
          variant="outline"
          className="w-full border-fun-pink hover:bg-fun-pink/10"
        >
          Get Another!
        </Button>
      </CardContent>
    </Card>
  );
}
