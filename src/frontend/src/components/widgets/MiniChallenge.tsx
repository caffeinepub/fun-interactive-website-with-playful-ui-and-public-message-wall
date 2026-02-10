import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy } from 'lucide-react';

export default function MiniChallenge() {
  const [targetNumber, setTargetNumber] = useState(0);
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('Guess a number between 1 and 10!');
  const [attempts, setAttempts] = useState(0);
  const [isWon, setIsWon] = useState(false);

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    setTargetNumber(Math.floor(Math.random() * 10) + 1);
    setGuess('');
    setMessage('Guess a number between 1 and 10!');
    setAttempts(0);
    setIsWon(false);
  };

  const handleGuess = () => {
    const guessNum = parseInt(guess);
    if (isNaN(guessNum) || guessNum < 1 || guessNum > 10) {
      setMessage('Please enter a number between 1 and 10!');
      return;
    }

    setAttempts((prev) => prev + 1);

    if (guessNum === targetNumber) {
      setMessage(`🎉 Correct! You won in ${attempts + 1} attempts!`);
      setIsWon(true);
    } else if (guessNum < targetNumber) {
      setMessage('📈 Too low! Try a higher number!');
    } else {
      setMessage('📉 Too high! Try a lower number!');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isWon) {
      handleGuess();
    }
  };

  return (
    <Card className="hover:shadow-warm transition-all duration-300 border-2 border-hack-purple/20 hover:border-hack-purple/40">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-hack-purple" />
          Number Challenge
        </CardTitle>
        <CardDescription>Test your intuition!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="min-h-[60px] flex items-center justify-center p-4 bg-gradient-to-br from-hack-purple/10 to-hack-green/10 rounded-lg">
          <p className="text-center font-medium">{message}</p>
        </div>
        <div className="flex gap-2">
          <Input
            type="number"
            min="1"
            max="10"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="1-10"
            disabled={isWon}
            className="text-center text-lg"
          />
          <Button
            onClick={isWon ? resetGame : handleGuess}
            className="bg-gradient-to-r from-hack-purple to-hack-green hover:from-hack-purple/90 hover:to-hack-green/90 text-white"
          >
            {isWon ? 'Play Again' : 'Guess'}
          </Button>
        </div>
        <div className="text-center text-sm text-muted-foreground">Attempts: {attempts}</div>
      </CardContent>
    </Card>
  );
}
