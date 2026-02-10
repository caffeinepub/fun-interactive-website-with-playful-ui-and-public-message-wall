import { useMessageWall } from '../hooks/useMessageWall';
import MessageForm from '../components/message-wall/MessageForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { formatRelativeTime } from '../lib/time';
import { MessageCircle } from 'lucide-react';

export default function MessageWallPage() {
  const { messages, isLoading, sendMessage, isSending, maxLength } = useMessageWall();

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-xl bg-gradient-to-br from-hack-green to-hack-cyan mb-6 shadow-warm">
            <MessageCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-4 text-foreground">
            Guestbook & Inquiries
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Leave us a message, ask a question, or share your tender requirements. We look forward to hearing from you!
          </p>
        </div>

        {/* Message Form */}
        <div className="mb-12">
          <MessageForm onSubmit={sendMessage} isSending={isSending} maxLength={maxLength} />
        </div>

        {/* Messages List */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Recent Messages</h2>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-4 w-32" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : messages.length === 0 ? (
            <Card className="border-2 border-dashed border-hack-green/30">
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground text-lg">
                  No messages yet. Be the first to leave a note!
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <Card
                  key={message.id.toString()}
                  className="hover:shadow-warm transition-all duration-200 border-l-4 border-l-hack-green"
                >
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-muted-foreground font-normal">
                      {formatRelativeTime(message.timestamp)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg leading-relaxed whitespace-pre-wrap break-words">
                      {message.content}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
