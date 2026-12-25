
import React from 'react';
import TimeTracker from '../components/TimeTracker';
import TimeLog from '../components/TimeLog';
import TimeSummary from '../components/TimeSummary';
import { useTimeEntries } from '../hooks/useTimeEntries';

const Index = () => {
  const { entries, storageMessage, addEntry, updateEntry, deleteEntry } = useTimeEntries();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">TimeFlow</h1>
          <p className="text-gray-600">Track your time, boost your productivity</p>
        </header>
        {storageMessage && <p role="alert" className="mb-4 text-gray-800">{storageMessage}</p>}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timer Section */}
          <div className="lg:col-span-2">
            <TimeTracker onSaveEntry={addEntry} />
          </div>
          
          {/* Summary Section */}
          <div>
            <TimeSummary entries={entries} />
          </div>
          
          {/* Log Section */}
          <div className="lg:col-span-3">
            <TimeLog 
              entries={entries} 
              onUpdateEntry={updateEntry}
              onDeleteEntry={deleteEntry}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
