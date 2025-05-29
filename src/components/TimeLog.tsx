
import React, { useState } from 'react';
import { Edit, Trash2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

interface TimeEntry {
  id: string;
  taskName: string;
  tags: string[];
  startTime: Date;
  endTime?: Date;
  duration: number;
}

interface TimeLogProps {
  entries: TimeEntry[];
  onUpdateEntry: (id: string, updates: Partial<TimeEntry>) => void;
  onDeleteEntry: (id: string) => void;
}

const TimeLog: React.FC<TimeLogProps> = ({ entries, onUpdateEntry, onDeleteEntry }) => {
  const [editingEntry, setEditingEntry] = useState<TimeEntry | null>(null);
  const [editTaskName, setEditTaskName] = useState('');
  const [editTags, setEditTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const { toast } = useToast();

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleEdit = (entry: TimeEntry) => {
    setEditingEntry(entry);
    setEditTaskName(entry.taskName);
    setEditTags([...entry.tags]);
    setNewTag('');
  };

  const handleSaveEdit = () => {
    if (!editingEntry || !editTaskName.trim()) return;

    onUpdateEntry(editingEntry.id, {
      taskName: editTaskName,
      tags: editTags
    });

    setEditingEntry(null);
    toast({
      title: "Entry updated",
      description: "Time entry has been successfully updated.",
    });
  };

  const handleDelete = (id: string, taskName: string) => {
    onDeleteEntry(id);
    toast({
      title: "Entry deleted",
      description: `Deleted time entry for "${taskName}"`,
    });
  };

  const addEditTag = () => {
    if (newTag.trim() && !editTags.includes(newTag.trim())) {
      setEditTags(prev => [...prev, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeEditTag = (tagToRemove: string) => {
    setEditTags(prev => prev.filter(tag => tag !== tagToRemove));
  };

  const groupedEntries = entries.reduce((groups, entry) => {
    const date = entry.startTime.toDateString();
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(entry);
    return groups;
  }, {} as Record<string, TimeEntry[]>);

  const sortedDates = Object.keys(groupedEntries).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <Card className="w-full animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-6 w-6 text-blue-600" />
          Time Log
        </CardTitle>
      </CardHeader>
      <CardContent>
        {entries.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No time entries yet. Start tracking your first task!
          </div>
        ) : (
          <div className="space-y-6">
            {sortedDates.map(date => (
              <div key={date} className="space-y-3">
                <h3 className="font-semibold text-gray-700 border-b pb-2">
                  {new Date(date).toLocaleDateString(undefined, { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </h3>
                <div className="space-y-2">
                  {groupedEntries[date]
                    .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime())
                    .map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between p-4 bg-white rounded-lg border hover:shadow-md transition-shadow"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-medium text-gray-800">{entry.taskName}</h4>
                          <span className="font-mono text-sm text-blue-600 font-semibold">
                            {formatTime(entry.duration)}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <span>{formatDate(entry.startTime)}</span>
                          {entry.tags.length > 0 && (
                            <div className="flex gap-1">
                              {entry.tags.map((tag, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(entry)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Edit Time Entry</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-medium mb-2">Task Name</label>
                                <Input
                                  value={editTaskName}
                                  onChange={(e) => setEditTaskName(e.target.value)}
                                  placeholder="Task name"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium mb-2">Tags</label>
                                <div className="flex gap-2 mb-2">
                                  <Input
                                    value={newTag}
                                    onChange={(e) => setNewTag(e.target.value)}
                                    placeholder="Add tag..."
                                    onKeyPress={(e) => e.key === 'Enter' && addEditTag()}
                                  />
                                  <Button onClick={addEditTag} variant="outline">
                                    Add
                                  </Button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {editTags.map((tag, index) => (
                                    <Badge
                                      key={index}
                                      variant="secondary"
                                      className="cursor-pointer hover:bg-red-100"
                                      onClick={() => removeEditTag(tag)}
                                    >
                                      {tag} ×
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <div className="flex gap-2 justify-end">
                                <Button variant="outline" onClick={() => setEditingEntry(null)}>
                                  Cancel
                                </Button>
                                <Button onClick={handleSaveEdit}>
                                  Save Changes
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(entry.id, entry.taskName)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TimeLog;
