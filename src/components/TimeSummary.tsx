
import React from 'react';
import { BarChart, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface TimeEntry {
  id: string;
  taskName: string;
  tags: string[];
  startTime: Date;
  endTime?: Date;
  duration: number;
}

interface TimeSummaryProps {
  entries: TimeEntry[];
}

const TimeSummary: React.FC<TimeSummaryProps> = ({ entries }) => {
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const getTotalTime = () => {
    return entries.reduce((total, entry) => total + entry.duration, 0);
  };

  const getTodayTime = () => {
    const today = new Date().toDateString();
    return entries
      .filter(entry => entry.startTime.toDateString() === today)
      .reduce((total, entry) => total + entry.duration, 0);
  };

  const getWeekTime = () => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    return entries
      .filter(entry => entry.startTime >= oneWeekAgo)
      .reduce((total, entry) => total + entry.duration, 0);
  };

  const getTopTasks = () => {
    const taskTotals = entries.reduce((acc, entry) => {
      acc[entry.taskName] = (acc[entry.taskName] || 0) + entry.duration;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(taskTotals)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([task, duration]) => ({ task, duration }));
  };

  const getTopTags = () => {
    const tagTotals = entries.reduce((acc, entry) => {
      entry.tags.forEach(tag => {
        acc[tag] = (acc[tag] || 0) + entry.duration;
      });
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(tagTotals)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([tag, duration]) => ({ tag, duration }));
  };

  const topTasks = getTopTasks();
  const topTags = getTopTags();

  return (
    <div className="space-y-6">
      {/* Time Statistics */}
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart className="h-5 w-5 text-blue-600" />
            Time Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">Today</div>
              <div className="text-2xl font-bold text-blue-600">
                {formatTime(getTodayTime())}
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">This Week</div>
              <div className="text-2xl font-bold text-green-600">
                {formatTime(getWeekTime())}
              </div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">Total Time</div>
              <div className="text-2xl font-bold text-purple-600">
                {formatTime(getTotalTime())}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top Tasks */}
      {topTasks.length > 0 && (
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              Top Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topTasks.map(({ task, duration }, index) => (
                <div key={task} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-500">
                      #{index + 1}
                    </span>
                    <span className="text-sm font-medium truncate">
                      {task}
                    </span>
                  </div>
                  <span className="text-sm font-mono text-blue-600">
                    {formatTime(duration)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Top Tags */}
      {topTags.length > 0 && (
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="text-lg">Popular Tags</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topTags.map(({ tag, duration }) => (
                <div key={tag} className="flex items-center justify-between">
                  <Badge variant="outline" className="text-sm">
                    {tag}
                  </Badge>
                  <span className="text-sm font-mono text-blue-600">
                    {formatTime(duration)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="text-lg">Quick Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Entries:</span>
              <span className="font-medium">{entries.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Average Session:</span>
              <span className="font-medium">
                {entries.length > 0 ? formatTime(Math.round(getTotalTime() / entries.length)) : '0h 0m'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Unique Tags:</span>
              <span className="font-medium">
                {new Set(entries.flatMap(e => e.tags)).size}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TimeSummary;
