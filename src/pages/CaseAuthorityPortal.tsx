import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Scale,
  Calendar,
  CheckCircle2,
  Clock,
  ShieldAlert,
  FileCheck,
  Search,
  Lock,
  History
} from 'lucide-react';

interface AssignedCase {
  id: string;
  caseNumber: string;
  childAlias: string;
  age: number;
  rehabilitationStatus: 'Active Community Care' | 'Court Review Pending' | 'Graduated';
  assignedCounselor: string;
  assignedOfficer: string;
  courtReviewDate: string;
  adherenceRate: number; // %
  milestones: Array<{ title: string; date: string; status: 'verified' | 'pending' }>;
  counselorSummary: string;
}

export const CaseAuthorityPortal: React.FC = () => {
  const [cases] = useState<AssignedCase[]>([
    {
      id: 'case-8841',
      caseNumber: 'CJ-2026-8841',
      childAlias: 'Minor Subject A-4',
      age: 14,
      rehabilitationStatus: 'Active Community Care',
      assignedCounselor: 'Dr. Sarah Jenkins (Licensed Rehabilitation Psychologist)',
      assignedOfficer: 'Insp. R. Verma (Juvenile Justice Board Liaison)',
      courtReviewDate: 'Dec 15, 2026',
      adherenceRate: 88,
      milestones: [
        { title: 'Safe Reintegration Home Intake Completed', date: 'Oct 12, 2026', status: 'verified' },
        { title: 'Phase 1 Routine & Education Adherence (>85%)', date: 'Nov 10, 2026', status: 'verified' },
        { title: 'Substance Abstinence & Health Screen Validated', date: 'Nov 24, 2026', status: 'verified' },
        { title: '60-Day Comprehensive Judicial Review', date: 'Dec 15, 2026', status: 'pending' }
      ],
      counselorSummary: 'Alex has maintained consistent daily routine adherence (>88%) and positive school attendance. Active participation in non-punitive decision games and weekly counseling consultations indicates healthy reintegration. No safety flags reported.'
    }
  ]);

  const [selectedCase, setSelectedCase] = useState<AssignedCase>(cases[0]);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <Badge className="bg-blue-100 text-blue-900 hover:bg-blue-100 flex items-center gap-1">
                <Lock className="w-3 h-3" /> Authorised Case Management Portal
              </Badge>
              <span className="text-xs text-slate-400">Section 8 Compliance • Access Audited</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mt-1">Juvenile Case & Rehabilitation Oversight</h1>
            <p className="text-xs text-slate-500">
              Assigned judicial cases, reviewed rehabilitation progress timelines, and milestone verification.
            </p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <span>Authorised Officer ID: <strong>JJB-OFFICER-4412</strong></span>
            <span className="block text-emerald-600 font-semibold">● Session Encrypted & Logged</span>
          </div>
        </div>

        {/* Legal Safeguard Notice */}
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong>Restricted Access Policy (Child Protection Act):</strong>
            <p className="text-[11px] text-amber-800 leading-snug">
              Authorised case officers may view reviewed rehabilitation milestones, court review schedules, and formal professional assessments for legally assigned cases only. Unrestricted browsing across other children and raw private AI companion diaries are legally prohibited.
            </p>
          </div>
        </div>

        {/* Case Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Assigned Cases */}
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center justify-between">
                <span>Assigned Cases ({cases.length})</span>
                <Scale className="w-4 h-4 text-blue-600" />
              </CardTitle>
              <CardDescription className="text-xs">
                Cases with active judicial oversight mandates.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {cases.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setSelectedCase(c)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    selectedCase.id === c.id
                      ? 'border-blue-600 bg-blue-50/40 shadow-sm'
                      : 'border-slate-100 bg-white hover:border-slate-200'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-mono font-bold text-xs text-slate-900">{c.caseNumber}</span>
                    <Badge variant="outline" className="text-[10px] border-blue-300 text-blue-800">
                      {c.rehabilitationStatus}
                    </Badge>
                  </div>
                  <p className="text-xs font-semibold text-slate-700 mt-1">{c.childAlias}</p>
                  <div className="mt-2 text-[11px] text-slate-500 flex justify-between">
                    <span>Next Review: <strong>{c.courtReviewDate}</strong></span>
                    <span>Compliance: <strong>{c.adherenceRate}%</strong></span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Right Column: Case Progress Timeline & Official Review */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardHeader className="pb-4 border-b border-slate-100">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <span className="font-mono text-blue-700">{selectedCase.caseNumber}</span>
                      <Badge className="bg-emerald-100 text-emerald-800">{selectedCase.rehabilitationStatus}</Badge>
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Alias: {selectedCase.childAlias} • Age: {selectedCase.age} • Liaison: {selectedCase.assignedOfficer}
                    </p>
                  </div>
                  <Button size="sm" className="bg-blue-700 hover:bg-blue-800 text-white text-xs gap-1">
                    <FileCheck className="w-3.5 h-3.5" /> Submit Case Report
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                
                {/* Rehabilitation Milestone Timeline */}
                <div>
                  <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                    <History className="w-4 h-4 text-blue-600" />
                    Verified Rehabilitation Timeline
                  </h3>
                  <div className="space-y-3">
                    {selectedCase.milestones.map((m, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          {m.status === 'verified' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                          )}
                          <span className="font-medium text-slate-800">{m.title}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[11px] text-slate-500">{m.date}</span>
                          <span
                            className={`block text-[10px] font-bold ${
                              m.status === 'verified' ? 'text-emerald-700' : 'text-amber-600'
                            }`}
                          >
                            {m.status === 'verified' ? 'VERIFIED' : 'UPCOMING'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Professional Counselor Assessment Summary */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800">Licensed Professional Progress Summary</span>
                    <span className="text-slate-400">Signed: {selectedCase.assignedCounselor}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {selectedCase.counselorSummary}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseAuthorityPortal;
