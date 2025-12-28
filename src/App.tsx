import React from 'react';
import JobSwipeContainer from './features/discovery/JobSwipeContainer';
import Header from './components/layout/Header';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center">
      <Header />
      <main className="w-full max-w-md px-4 py-6">
        <JobSwipeContainer />
      </main>
    </div>
  );
};

export default App;