'use client';

import { getCompanyInsightsResponse, getContactDetailsResponse, getInformationalQueryResponse } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Mail, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { z } from 'zod';
import { ChatInput, type formSchema } from './chat-input';
import { ChatMessage } from './chat-message';
import { LoadingBubble } from './loading-bubble';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: 'assistant',
      content: 'Hello! I am MachMate. How can I help you learn about MachDatum today?',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const addMessage = (role: 'user' | 'assistant', content: string) => {
    setMessages(prev => [...prev, { id: crypto.randomUUID(), role, content }]);
  };

  const handleResponse = async (promise: Promise<string>) => {
    setIsLoading(true);
    try {
      const response = await promise;
      addMessage('assistant', response);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Something went wrong. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleQuerySubmit = async (values: z.infer<typeof formSchema>) => {
    addMessage('user', values.message);
    await handleResponse(getInformationalQueryResponse(values.message));
  };

  const handleInsightsClick = async () => {
    addMessage('user', 'Can you give me some insights about the company?');
    await handleResponse(getCompanyInsightsResponse());
  };

  const handleContactClick = async () => {
    addMessage('user', 'How can I contact MachDatum?');
    await handleResponse(getContactDetailsResponse());
  };

  return (
    <Card className="w-full max-w-3xl h-full flex flex-col shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline">Chat with MachMate</CardTitle>
        <CardDescription>Ask me anything about MachDatum Pvt. Ltd.</CardDescription>
      </CardHeader>
      <CardContent ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map(message => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isLoading && <LoadingBubble />}
      </CardContent>
      <CardFooter className="p-4 border-t">
        <div className="flex flex-col gap-4 w-full">
            <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={handleInsightsClick} disabled={isLoading}>
                    <Sparkles className="mr-2" /> Company Insights
                </Button>
                <Button variant="outline" size="sm" onClick={handleContactClick} disabled={isLoading}>
                    <Mail className="mr-2" /> Contact Details
                </Button>
            </div>
            <ChatInput onSubmit={handleQuerySubmit} isLoading={isLoading} />
        </div>
      </CardFooter>
    </Card>
  );
}
