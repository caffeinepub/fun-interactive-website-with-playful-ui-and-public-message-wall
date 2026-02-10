import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Send, AlertCircle } from 'lucide-react';

interface MessageFormProps {
  onSubmit: (message: string) => Promise<void>;
  isSending: boolean;
  maxLength: number;
}

export default function MessageForm({ onSubmit, isSending, maxLength }: MessageFormProps) {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    const trimmed = message.trim();

    if (!trimmed) {
      setError('Message cannot be empty. Share your fake genius with the world!');
      return;
    }

    if (trimmed.length > maxLength) {
      setError(`Message is too long. Maximum ${maxLength} characters allowed.`);
      return;
    }

    setError('');
    try {
      await onSubmit(trimmed);
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message. Please try again.');
    }
  };

  const remainingChars = maxLength - message.length;
  const isOverLimit = remainingChars < 0;

  return (
    <Card className="border-2 border-hack-green/30">
      <CardHeader>
        <CardTitle className="font-mono">{'> transmit_message()'}</CardTitle>
        <CardDescription className="font-mono">
          Post your fake project, imaginary breakthrough, or creative nonsense. Max {maxLength} chars.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="// TODO: Share your fake genius here... 🚀💡"
          className="min-h-[120px] resize-none text-lg font-mono"
          disabled={isSending}
        />
        <div className="flex items-center justify-between">
          <span
            className={`text-sm font-mono ${
              isOverLimit ? 'text-destructive font-semibold' : 'text-muted-foreground'
            }`}
          >
            {remainingChars} chars remaining
          </span>
          <Button
            onClick={handleSubmit}
            disabled={isSending || !message.trim() || isOverLimit}
            className="bg-gradient-to-r from-hack-green to-hack-cyan hover:from-hack-green/90 hover:to-hack-cyan/90 text-white font-mono"
          >
            {isSending ? (
              <>{'> sending...'}</>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Transmit
              </>
            )}
          </Button>
        </div>
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="font-mono">{error}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
