import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Smile } from 'lucide-react';

const content = [
  { type: 'tip', text: "Success in tendering comes from understanding the client's needs. 💼" },
  { type: 'tip', text: 'Always read the tender requirements carefully before starting. 📋' },
  { type: 'tip', text: "Compliance is key - one missed requirement can disqualify your bid. ✓" },
  { type: 'quote', text: '"The best preparation for tomorrow is doing your best today." - H. Jackson Brown Jr.' },
  { type: 'tip', text: 'Clear, concise writing wins more tenders than jargon. ✍️' },
  { type: 'quote', text: '"Quality is not an act, it is a habit." - Aristotle' },
  { type: 'tip', text: 'Start early - rushed submissions rarely win contracts. ⏰' },
  { type: 'quote', text: '"Success is where preparation and opportunity meet." - Bobby Unser' },
  { type: 'tip', text: 'Tailor each response to the specific evaluation criteria. 🎯' },
  { type: 'quote', text: '"Excellence is not a destination; it is a continuous journey." - Brian Tracy' },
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
    <Card className="hover:shadow-warm transition-all duration-300 border-2 border-hack-cyan/20 hover:border-hack-cyan/40">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Smile className="w-5 h-5 text-hack-cyan" />
          Tender Tips
        </CardTitle>
        <CardDescription>Get helpful advice and inspiration!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          className={`min-h-[100px] flex items-center justify-center p-4 bg-gradient-to-br from-hack-cyan/10 to-hack-purple/10 rounded-lg transition-all duration-300 ${
            isFlipping ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}
        >
          <p className="text-center text-base font-medium leading-relaxed">{currentContent.text}</p>
        </div>
        <Button
          onClick={getRandomContent}
          variant="outline"
          className="w-full border-hack-cyan hover:bg-hack-cyan/10"
        >
          Get Another Tip
        </Button>
      </CardContent>
    </Card>
  );
}
