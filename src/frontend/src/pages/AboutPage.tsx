import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, MessageCircle, Target, Award } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-foreground">
            About TenderPro Solutions
          </h1>
          <p className="text-xl text-muted-foreground">
            Your trusted partner in tender and bid management
          </p>
        </div>

        {/* Privacy Notice */}
        <Alert className="mb-8 border-2 border-hack-cyan/30 bg-hack-cyan/5">
          <AlertTriangle className="h-5 w-5 text-hack-cyan" />
          <AlertTitle className="text-lg font-bold text-foreground">
            Privacy Notice
          </AlertTitle>
          <AlertDescription className="text-base mt-2 text-muted-foreground">
            Please note that all messages posted in our Guestbook are public and visible to everyone. 
            Do not include sensitive information, confidential business details, or personal data in your messages. 
            For private inquiries, please contact us directly through our secure channels.
          </AlertDescription>
        </Alert>

        <div className="space-y-8">
          <Card className="border-2 border-hack-green/20 hover:border-hack-green/40 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Target className="w-6 h-6 text-hack-green" />
                What We Do
              </CardTitle>
            </CardHeader>
            <CardContent className="text-lg leading-relaxed text-muted-foreground">
              <p className="mb-4">
                TenderPro Solutions specializes in helping businesses of all sizes win more government and private sector contracts. 
                We provide comprehensive tender and bid management services, from initial opportunity identification through to final submission.
              </p>
              <p>
                Our team of experienced professionals understands the complexities of the tendering process and works closely with 
                clients to develop compelling, compliant submissions that stand out from the competition.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-hack-cyan/20 hover:border-hack-cyan/40 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Award className="w-6 h-6 text-hack-cyan" />
                Our Approach
              </CardTitle>
            </CardHeader>
            <CardContent className="text-lg leading-relaxed text-muted-foreground">
              <p className="mb-4">
                We take a strategic, client-focused approach to every tender. Our process includes:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Detailed analysis of tender requirements and evaluation criteria</li>
                <li>Collaborative workshops to understand your unique value proposition</li>
                <li>Professional writing that clearly articulates your capabilities</li>
                <li>Rigorous compliance checking and quality assurance</li>
                <li>Timely submission management to meet all deadlines</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 border-hack-purple/20 hover:border-hack-purple/40 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <MessageCircle className="w-6 h-6 text-hack-purple" />
                Get In Touch
              </CardTitle>
            </CardHeader>
            <CardContent className="text-lg leading-relaxed text-muted-foreground">
              <p className="mb-4">
                We'd love to hear from you! Visit our Guestbook to leave a message, ask a question, or share your 
                tender requirements. While the Guestbook is public, it's a great way to start a conversation.
              </p>
              <p className="font-semibold text-foreground">
                For confidential discussions about specific tender opportunities, please use our secure contact channels 
                or request a private consultation through the Guestbook.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground text-lg">
            Ready to improve your tender success rate? Let's work together to win more contracts.
          </p>
        </div>
      </div>
    </div>
  );
}
