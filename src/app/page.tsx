import { ChatInterface } from '@/components/chat/chat-interface';
import { Header } from '@/components/layout/header';

export default function Home() {
  return (
    <div className="flex flex-col h-full bg-background">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4 overflow-hidden">
        <ChatInterface />
      </main>
    </div>
  );
}
