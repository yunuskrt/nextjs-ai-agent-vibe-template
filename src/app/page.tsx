import React from 'react';

type Props = PageProps<'/'>;

const HomePage = ({}: Props) => {
  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <h1 className="text-2xl font-semibold">&lt;Project Name&gt;</h1>
    </main>
  );
};

export default HomePage;
