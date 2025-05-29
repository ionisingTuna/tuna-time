
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Square, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface TimeEntry {
  id: string;
  taskName: string;
  tags: string[];
  startTime: Date;
  endTime?: Date;
  duration: number;
}

interface TimeTrackerProps {
  onSaveEntry: (entry: Omit<TimeEntry, 'id'>) => void;
}

const TimeTracker: React.FC<TimeTrackerProps> = ({ onSaveEntry }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [taskName, setTaskName] = useState('');
  const [currentTag, setCurrentTag] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, isPaused]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    if (!taskName.trim()) {
      toast({
        title: "Task name required",
        description: "Please enter a task name before starting the timer.",
        variant: "destructive"
      });
      return;
    }

    if (!isRunning) {
      setStartTime(new Date());
      setElapsedTime(0);
    }
    setIsRunning(true);
    setIsPaused(false);
    
    toast({
      title: "Timer started",
      description: `Tracking time for "${taskName}"`,
    });
  };

  const handlePause = () => {
    setIsPaused(true);
    toast({
      title: "Timer paused",
      description: "Timer has been paused. Click play to resume.",
    });
  };

  const handleStop = () => {
    if (isRunning && startTime) {
      const endTime = new Date();
      const entry: Omit<TimeEntry, 'id'> = {
        taskName,
        tags,
        startTime,
        endTime,
        duration: elapsedTime
      };
      
      onSaveEntry(entry);
      
      toast({
        title: "Time entry saved",
        description: `Saved ${formatTime(elapsedTime)} for "${taskName}"`,
      });
    }

    setIsRunning(false);
    setIsPaused(false);
    setElapsedTime(0);
    setTaskName('');
    setTags([]);
    setStartTime(null);
  };

  const addTag = () => {
    if (currentTag.trim() && !tags.includes(currentTag.trim())) {
      setTags(prev => [...prev, currentTag.trim()]);
      setCurrentTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(prev => prev.filter(tag => tag !== tagToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTag();
    }
  };

  return (
    <Card className="w-full animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-6 w-6 text-blue-600" />
          Current Session
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Timer Display */}
        <div className="text-center">
          <div className="text-6xl font-mono font-bold text-gray-800 mb-4">
            {formatTime(elapsedTime)}
          </div>
          <div className="flex justify-center gap-4">
            {!isRunning || isPaused ? (
              <Button
                onClick={handleStart}
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white px-8"
              >
                <Play className="h-5 w-5 mr-2" />
                {isPaused ? 'Resume' : 'Start'}
              </Button>
            ) : (
              <Button
                onClick={handlePause}
                size="lg"
                variant="outline"
                className="px-8"
              >
                <Pause className="h-5 w-5 mr-2" />
                Pause
              </Button>
            )}
            
            {isRunning && (
              <Button
                onClick={handleStop}
                size="lg"
                variant="destructive"
                className="px-8"
              >
                <Square className="h-5 w-5 mr-2" />
                Stop
              </Button>
            )}
          </div>
        </div>

        {/* Task Input */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Task Name *
            </label>
            <Input
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              placeholder="What are you working on?"
              className="w-full"
              disabled={isRunning && !isPaused}
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags (optional)
            </label>
            <div className="flex gap-2 mb-2">
              <Input
                value={currentTag}
                onChange={(e) => setCurrentTag(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Add a tag..."
                className="flex-1"
                disabled={isRunning && !isPaused}
              />
              <Button
                onClick={addTag}
                variant="outline"
                disabled={!currentTag.trim() || (isRunning && !isPaused)}
              >
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="cursor-pointer hover:bg-red-100"
                  onClick={() => removeTag(tag)}
                >
                  {tag} ×
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {isRunning && (
          <div className="text-center text-sm text-gray-600">
            {isPaused ? 'Timer paused' : `Started at ${startTime?.toLocaleTimeString()}`}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TimeTracker;
