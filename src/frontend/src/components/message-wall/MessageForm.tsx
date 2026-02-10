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
      setError('Please enter a message before submitting.');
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
    <Card className="border-2 border-hack-green/20">
      <CardHeader>
        <CardTitle>Leave a Message</CardTitle>
        <CardDescription>
          Share your thoughts, ask a question, or tell us about your tender needs. Maximum {maxLength} characters.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message here..."
          className="min-h-[120px] resize-none text-base"
          disabled={isSending}
        />
        <div className="flex items-center justify-between">
          <span
            className={`text-sm ${
              isOverLimit ? 'text-destructive font-semibold' : 'text-muted-foreground'
            }`}
          >
            {remainingChars} characters remaining
          </span>
          <Button
            onClick={handleSubmit}
            disabled={isSending || !message.trim() || isOverLimit}
            className="bg-gradient-to-r from-hack-green to-hack-cyan hover:from-hack-green/90 hover:to-hack-cyan/90 text-white"
          >
            {isSending ? (
              <>Sending...</>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </>
            )}
          </Button>
        </div>
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
