'use client';

import React, { useState } from 'react';
import MessageBubble from '@/components/chat/chat-panel/MessageBubble';
import { useAgentChat } from '@/hooks/use-agent-chat';

type Props = {};

const ChatPanel = ({}: Props) => {
  const [input, setInput] = useState('');
  const { messages, isBusy, activeTool, send, stop } = useAgentChat();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || isBusy) return;
    setInput('');
    void send(text);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* column-reverse keeps the newest message in view */}
      <div className="flex flex-1 flex-col-reverse overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl space-y-4 px-4 py-6">
          {messages.length === 0 && (
            <p className="py-24 text-center text-sm opacity-60">
              Ask something to start.
            </p>
          )}
          {messages.map((message, index) => (
            <MessageBubble
              key={index}
              message={message}
              isPending={
                isBusy && index === messages.length - 1 && !message.content
              }
            />
          ))}
          {activeTool && (
            <p role="status" className="text-xs opacity-60">
              Running tool: <code>{activeTool}</code>
            </p>
          )}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mx-auto flex w-full max-w-3xl gap-2 px-4 py-3"
      >
        <input
          aria-label="Message"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask something…"
          className="h-11 flex-1 rounded-lg border px-3"
        />
        {isBusy ? (
          <button
            type="button"
            onClick={stop}
            className="h-11 rounded-lg border px-4"
          >
            Stop
          </button>
        ) : (
          <button
            type="submit"
            disabled={!input.trim()}
            className="h-11 rounded-lg border px-4 font-medium disabled:opacity-40"
          >
            Send
          </button>
        )}
      </form>
    </div>
  );
};

export default ChatPanel;
