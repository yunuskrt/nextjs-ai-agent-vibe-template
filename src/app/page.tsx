import React from 'react';
import ChatPanel from '@/components/chat/ChatPanel';

type Props = PageProps<'/'>;

const HomePage = ({}: Props) => {
  return (
    <main className="flex h-dvh flex-col">
      <header className="border-b px-4 py-3">
        <h1 className="text-base font-semibold">&lt;Project Name&gt;</h1>
      </header>
      <ChatPanel />
    </main>
  );
};

export default HomePage;
