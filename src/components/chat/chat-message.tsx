import type { Message } from '@/components/chat/chat-interface';
import { Logo } from '@/components/icons/logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

interface ChatMessageProps {
  message: Message;
}

const botAvatar = PlaceHolderImages.find(p => p.id === 'bot-avatar');

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  return (
    <div className={cn('flex items-start gap-3', isUser && 'justify-end')}>
      {!isUser && (
        <Avatar className="h-8 w-8 border">
            {botAvatar && <AvatarImage src={botAvatar.imageUrl} alt={botAvatar.description} data-ai-hint={botAvatar.imageHint} />}
          <AvatarFallback>
            <Logo className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-[75%] rounded-lg p-3 text-sm shadow-md whitespace-pre-wrap',
          isUser ? 'bg-primary text-primary-foreground' : 'bg-card'
        )}
      >
        {message.content}
      </div>
    </div>
  );
}
