import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import {
  Users,
  Video,
  FileText,
  Calendar,
  CheckCircle2,
  Clock,
  Shield,
  Activity,
  AlertTriangle,
  Heart,
  Plus
} from 'lucide-react';

interface AssignedChild {
  id: string;
  name: string;
  age: number;
  pathway: 'Rehabilitation & Reintegration' | 'Everyday Support' | 'Developmental';
  routineAdherence: number; // %
  lastActive: string;
  nextAppointment: string;
  recentMood: string;
  activeGoal: string;
  alerts?: string[];
}

export const CounselorPortal: React.FC = () => {
  const [childrenList] = useState<AssignedChild[]>([
    {
      id: 'c1',
      name: 'Alex Chen',
      age: 14,
      pathway: 'Rehabilitation & Reintegration',
      routineAdherence: 85,
      lastActive: 'Today, 2:15 PM',
      nextAppointment: 'Tomorrow, 4:30 PM',
      recentMood: 'Calm / Steady',
      activeGoal: 'Complete 30-day sober school routine milestone'
    },
    {
      id: 'c2',
      name: 'Maya Sharma',
      age: 12,
      pathway: 'Everyday Support',
      routineAdherence: 92,
      lastActive: 'Today, 11:40 AM',
      nextAppointment: 'Thursday, 3:00 PM',
      recentMood: 'Joyful / Connected',
      activeGoal: 'Practise speaking up in science group work'
    },
    {
      id: 'c3',
      name: 'Jordan Lee',
      age: 15,
      pathway: 'Developmental',
      routineAdherence: 78,
      lastActive: 'Yesterday',
      nextAppointment: 'Friday, 5:00 PM',
      recentMood: 'Tired / Stressed',
      activeGoal: '4-4-4 breathing during exam stress',
      alerts: ['Voluntary request: Would like to discuss exam pressure']
    }
  ]);

  const [selectedChild, setSelectedChild] = useState<AssignedChild>(childrenList[0]);
  const [newNote, setNewNote] = useState('');
  const [notes, setNotes] = useState([
    {
      date: 'Nov 25, 2026',
      author: 'Dr. Sarah Jenkins (Lead Counselor)',
      text: 'Alex completed week 4 of community reintegration. Routine adherence is consistent (>80%). Decision story "The Unexpected Argument" completed with mature boundary choice.'
    }
  ]);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                Authorized Professional Workspace
              </Badge>
              <span className="text-xs text-slate-400">Strict Confidentiality Guard</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mt-1">Counselor Care Portal</h1>
            <p className="text-xs text-slate-500">
              Assigned caseload, structured rehabilitation plans, reviewed progress & video consultations.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button className="bg-emerald-700 hover:bg-emerald-800 text-white gap-2 text-xs font-semibold rounded-xl">
              <Video className="w-4 h-4" /> Start Video Room
            </Button>
          </div>
        </div>

        {/* Caseload & Child Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Assigned Children */}
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center justify-between">
                <span>Assigned Children ({childrenList.length})</span>
                <Users className="w-4 h-4 text-emerald-600" />
              </CardTitle>
              <CardDescription className="text-xs">
                Select a child to view reviewed care plan and clinical notes.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {childrenList.map((child) => (
                <div
                  key={child.id}
                  onClick={() => setSelectedChild(child)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    selectedChild.id === child.id
                      ? 'border-emerald-600 bg-emerald-50/50 shadow-sm'
                      : 'border-slate-100 bg-white hover:border-slate-200'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{child.name}</h4>
                      <p className="text-[11px] text-slate-500">Age: {child.age} yrs</p>
                    </div>
                    <Badge variant="outline" className="text-[10px] border-emerald-300 text-emerald-800">
                      {child.pathway}
                    </Badge>
                  </div>
                  <div className="mt-2 text-xs text-slate-600 flex justify-between">
                    <span>Routine: <strong>{child.routineAdherence}%</strong></span>
                    <span>Next: <strong>{child.nextAppointment}</strong></span>
                  </div>
                  {child.alerts && child.alerts.length > 0 && (
                    <div className="mt-2 p-1.5 rounded-lg bg-amber-50 border border-amber-200 text-[10px] text-amber-800 flex items-center gap-1 font-medium">
                      <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
                      {child.alerts[0]}
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Right Column (2 cols): Selected Child Case Overview */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardHeader className="pb-4 border-b border-slate-100">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{selectedChild.name}</h2>
                    <p className="text-xs text-slate-500">
                      Pathway: <strong className="text-emerald-700">{selectedChild.pathway}</strong> • Last Active: {selectedChild.lastActive}
                    </p>
                  </div>
                  <Button size="sm" variant="outline" className="text-xs gap-1 border-emerald-300 text-emerald-700">
                    <Calendar className="w-3.5 h-3.5" /> Schedule Follow-up
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                
                {/* Metrics Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-xs text-slate-500 block">Routine Adherence</span>
                    <span className="text-2xl font-bold text-emerald-700">{selectedChild.routineAdherence}%</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">High consistency</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-xs text-slate-500 block">Current Wellbeing State</span>
                    <span className="text-sm font-bold text-slate-800 mt-1 block">{selectedChild.recentMood}</span>
                    <span className="text-[10px] text-emerald-600 block mt-0.5">Reported via Feel check-in</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-xs text-slate-500 block">Next Video Session</span>
                    <span className="text-sm font-bold text-blue-700 mt-1 block">{selectedChild.nextAppointment}</span>
                    <span className="text-[10px] text-blue-600 block mt-0.5">Encrypted room link ready</span>
                  </div>
                </div>

                {/* Privacy Boundary Notice */}
                <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                  <Shield className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800">Child Safeguarding & Privacy Guarantee:</strong>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      SafeSpeak companion chats are not automatically transcribed into case notes. Counselors review aggregated wellbeing indicators and voluntary statements only, ensuring the child maintains a safe emotional haven.
                    </p>
                  </div>
                </div>

                {/* Clinical Notes Section */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-600" />
                    Professional Clinical Observations
                  </h3>

                  <div className="space-y-2">
                    {notes.map((n, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-white border border-slate-200 text-xs shadow-sm">
                        <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1">
                          <span className="font-semibold text-slate-700">{n.author}</span>
                          <span>{n.date}</span>
                        </div>
                        <p className="text-slate-700 leading-relaxed">{n.text}</p>
                      </div>
                    ))}
                  </div>

                  {/* Add Note Input */}
                  <div className="flex gap-2 pt-2">
                    <Input
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Add confidential clinical progress observation..."
                      className="text-xs"
                    />
                    <Button
                      onClick={() => {
                        if (newNote.trim()) {
                          setNotes([
                            ...notes,
                            {
                              date: 'Just now',
                              author: 'Dr. Sarah Jenkins',
                              text: newNote.trim()
                            }
                          ]);
                          setNewNote('');
                        }
                      }}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5 mr-1" /> Add Note
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounselorPortal;
