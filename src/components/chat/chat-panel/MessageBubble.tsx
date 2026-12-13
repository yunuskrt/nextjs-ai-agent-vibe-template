import React from 'react';
import { cn } from '@/lib/utils';
import type { ChatItem } from '@/hooks/use-agent-chat';

type Props = { message: ChatItem; isPending: boolean };

const MessageBubble = ({ message, isPending }: Props) => {
  const isUser = message.role === 'user';

  return (
    <div className={cn('flex flex-col', isUser ? 'items-end' : 'items-start')}>
      <div
        className={cn(
          'max-w-[80%] rounded-2xl border px-4 py-2.5 break-words whitespace-pre-wrap',
          isUser && 'bg-current/5',
        )}
      >
        {isPending ? (
          <span aria-label="Thinking" className="animate-pulse">
            …
          </span>
        ) : (
          message.content
        )}
      </div>
      {message.tools.length > 0 && (
        <p className="mt-1 px-2 text-xs opacity-60">
          Used: <code>{message.tools.join(', ')}</code>
        </p>
      )}
    </div>
  );
};

export default MessageBubble;
