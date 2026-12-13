import { useRef, useState } from 'react';
import { readEvents } from '@/lib/agent/ndjson';
import type { AgentEvent, ChatMessage } from '@/lib/agent/types';

// What the UI shows; only role and content are sent to the server
export type ChatItem = ChatMessage & { tools: string[] };

export const useAgentChat = () => {
  const [messages, setMessages] = useState<ChatItem[]>([]);
  const [isBusy, setIsBusy] = useState(false);
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const updateLast = (update: (last: ChatItem) => ChatItem) =>
    setMessages((prev) => [
      ...prev.slice(0, -1),
      update(prev[prev.length - 1]),
    ]);

  const appendText = (delta: string) =>
    updateLast((last) => ({ ...last, content: last.content + delta }));

  const appendNotice = (notice: string) =>
    updateLast((last) => ({
      ...last,
      content: last.content ? `${last.content}\n\n${notice}` : notice,
    }));

  const addTool = (name: string) =>
    updateLast((last) =>
      last.tools.includes(name)
        ? last
        : { ...last, tools: [...last.tools, name] },
    );

  const handleEvent = (event: AgentEvent) => {
    if (event.type === 'text') {
      // The model is writing again: the tool step is over
      setActiveTool(null);
      appendText(event.delta);
    }
    if (event.type === 'tool' && event.status === 'running') {
      setActiveTool(event.name);
      addTool(event.name);
    }
    if (event.type === 'error') appendNotice(event.message);
  };

  const send = async (text: string) => {
    const history: ChatMessage[] = [
      ...messages.map(({ role, content }) => ({ role, content })),
      { role: 'user', content: text },
    ];
    // The empty assistant message fills as the stream arrives
    setMessages([
      ...messages,
      { role: 'user', content: text, tools: [] },
      { role: 'assistant', content: '', tools: [] },
    ]);
    setIsBusy(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
      await readEvents(res.body, handleEvent);
    } catch {
      if (!controller.signal.aborted) appendNotice('Connection error.');
    } finally {
      setIsBusy(false);
      setActiveTool(null);
      abortRef.current = null;
    }
  };

  const stop = () => abortRef.current?.abort();

  return { messages, isBusy, activeTool, send, stop };
};
