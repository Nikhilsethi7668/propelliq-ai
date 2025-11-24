import React, { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell
} from 'recharts';
import { MessageSquare, Users, Building, Zap, Activity, ArrowRight, GitBranch, AlertCircle, Download, Loader2, CheckCircle } from 'lucide-react';
import { StatCard } from '../components/StatCard';

// High-density chart data simulating realistic traffic spikes for Inspection Outreach
const chartData = [
  { name: 'Mon', email: 120, whatsapp: 40, sms: 20 },
  { name: 'Tue', email: 3400, whatsapp: 1200, sms: 800 }, // Campaign Launch
  { name: 'Wed', email: 3200, whatsapp: 2800, sms: 1500 },
  { name: 'Thu', email: 2100, whatsapp: 3500, sms: 1200 },
  { name: 'Fri', email: 1800, whatsapp: 4100, sms: 900 },
  { name: 'Sat', email: 500, whatsapp: 800, sms: 100 },
  { name: 'Sun', email: 300, whatsapp: 200, sms: 50 },
];

const funnelData = [
  { name: 'DLD Data Ingest', value: 15420 },
  { name: 'Inspection Due', value: 8750 },
  { name: 'Outreach Sent', value: 8100 },
  { name: 'Owner Engaged', value: 3240 },
  { name: 'Inspection Booked', value: 2100 },
  { name: 'Report Generated', value: 1950 },
];

const FUNNEL_COLORS = ['#0f172a', '#1e293b', '#334155', '#0ea5e9', '#38bdf8', '#10b981'];

const LIVE_FEED = [
  { time: 'Now', type: 'Trigger', msg: 'DLD Inspection Notice.', detail: 'License renewal due for Building 4A, City Walk.', icon: Building, color: 'text-indigo-400' },
  { time: '5s ago', type: 'AI Engine', msg: 'Lead Scoring.', detail: 'Owner "Sarah J." flagged as High Intent (Renewal likely).', icon: Zap, color: 'text-purple-400' },
  { time: '12s ago', type: 'WhatsApp', msg: 'Booking Confirmed.', detail: 'Inspection set for Oct 24th, 10:00 AM.', icon: CheckCircle, color: 'text-green-400' },
  { time: '45s ago', type: 'Inbound', msg: 'Reply Received.', detail: '"Is this mandatory by DLD?" - Auto-replied: Yes.', icon: ArrowRight, color: 'text-blue-400' },
  { time: '1m ago', type: 'Workflow', msg: 'Escalation.', detail: 'No response > 3 days. Triggered SMS Alert.', icon: GitBranch, color: 'text-orange-400' },
  { time: '2m ago', type: 'System', msg: 'DLD Sync Batch #442.', detail: 'Imported 450 new Title Deeds.', icon: Activity, color: 'text-slate-400' },
];

export const Dashboard: React.FC = () => {
  const [isExporting, setIsExporting] = useState(false);

  const handleDownloadReport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      // Simulate download behavior
      const link = document.createElement('a');
      link.href = '#';
      link.download = 'PropelliQ_Inspection_Report_Oct2023.pdf';
      // In a real app, this would trigger a file download
      alert("Report 'PropelliQ_Inspection_Report_Oct2023.pdf' downloaded successfully.");
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Inspection Command Center</h2>
          <p className="text-slate-500 text-sm mt-1">Real-time oversight of DLD Inspection leads and outreach performance.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold animate-pulse">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            System Live
          </div>
          <button 
            onClick={handleDownloadReport}
            disabled={isExporting}
            className="px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg hover:bg-brand-700 shadow-md shadow-brand-500/20 flex items-center gap-2 disabled:opacity-70"
          >
            {isExporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
            {isExporting ? 'Generating PDF...' : 'Export Compliance Report'}
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Inspections Targeted" 
          value="14,543" 
          trend="+12.5%" 
          trendUp={true} 
          icon={Building} 
        />
        <StatCard 
          title="Owner Engagement" 
          value="68.2%" 
          trend="+4.2%" 
          trendUp={true} 
          icon={Users} 
        />
        <StatCard 
          title="Booked Inspections" 
          value="2,842" 
          trend="+15.3%" 
          trendUp={true} 
          icon={CheckCircle} 
        />
        <StatCard 
          title="Action Required" 
          value="342" 
          trend="-5.2%" 
          trendUp={false} 
          icon={AlertCircle} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Area Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-slate-900">Outreach Velocity</h3>
              <p className="text-xs text-slate-400">Inspection Notices sent per day</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-xs text-slate-500"><div className="w-2 h-2 rounded-full bg-brand-500"></div>WhatsApp</span>
              <span className="flex items-center gap-1 text-xs text-slate-500"><div className="w-2 h-2 rounded-full bg-slate-400"></div>Email</span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorWhatsapp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEmail" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#64748b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 600 }}
                />
                <Area type="monotone" dataKey="whatsapp" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorWhatsapp)" strokeWidth={3} />
                <Area type="monotone" dataKey="email" stroke="#64748b" fillOpacity={1} fill="url(#colorEmail)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Funnel Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
          <h3 className="font-bold text-slate-900 mb-2">Conversion Funnel</h3>
          <p className="text-xs text-slate-500 mb-6">From DLD Data to Booked Inspection</p>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" barSize={20}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 11, fill: '#64748b'}} interval={0} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={FUNNEL_COLORS[index % FUNNEL_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Live AI Pulse Feed */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden text-white">
        <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
          <div className="flex items-center gap-2">
            <Activity size={16} className="text-brand-400" />
            <h3 className="font-semibold text-sm tracking-wide">Live AI Pulse: Property Events Stream</h3>
          </div>
          <div className="flex items-center gap-2">
             <span className="text-xs text-slate-400 font-mono">Latency: 24ms</span>
          </div>
        </div>
        <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
          {LIVE_FEED.map((item, i) => (
            <div key={i} className="p-4 border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors flex items-start gap-4 group">
              <div className={`mt-1 p-2 rounded-lg bg-slate-800 ${item.color} group-hover:scale-110 transition-transform`}>
                <item.icon size={16} />
              </div>
              <div className="flex-1">
                 <div className="flex justify-between">
                    <p className="text-sm font-medium text-slate-200">{item.msg}</p>
                    <span className="text-xs text-slate-500 font-mono">{item.time}</span>
                 </div>
                 <p className="text-xs text-slate-500 mt-1">{item.detail}</p>
                 <div className="mt-2 flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400 uppercase tracking-wider border border-slate-700">{item.type}</span>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};