import { Logo } from '@/components/icons/logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const botAvatar = PlaceHolderImages.find(p => p.id === 'bot-avatar');

export function LoadingBubble() {
  return (
    <div className="flex items-start gap-3">
      <Avatar className="h-8 w-8 border">
        {botAvatar && <AvatarImage src={botAvatar.imageUrl} alt={botAvatar.description} />}
        <AvatarFallback>
          <Logo className="h-5 w-5" />
        </AvatarFallback>
      </Avatar>
      <div className="max-w-[75%] rounded-lg bg-card p-3 text-sm shadow-md">
        <div className="flex items-center justify-center gap-1.5">
          <span className="h-2 w-2 animate-[pulse_1s_ease-in-out_infinite] rounded-full bg-muted-foreground [animation-delay:-0.3s]"></span>
          <span className="h-2 w-2 animate-[pulse_1s_ease-in-out_infinite] rounded-full bg-muted-foreground [animation-delay:-0.15s]"></span>
          <span className="h-2 w-2 animate-[pulse_1s_ease-in-out_infinite] rounded-full bg-muted-foreground"></span>
        </div>
      </div>
    </div>
  );
}
