import React, { useState, useRef, useEffect } from 'react';
import { Search, RefreshCw, Upload, MapPin, ChevronDown, ChevronUp, Mail, Phone, Database, BrainCircuit, CheckCircle2, Zap, Loader2, AlertCircle } from 'lucide-react';
import { Property, PropertyStatus, Activity } from '../types';
import { useToast } from '../App';

// INITIAL MOCK DATA
const INITIAL_PROPERTIES: Property[] = [
  { id: '1', dldReference: 'DLD-230492', title: 'Luxury Villa, Palm Jumeirah', location: 'Frond N', price: 15000000, areaSqFt: 5000, status: PropertyStatus.ACTIVE, lastActionDate: '2h ago', leadScore: 94, predictedCloseProbability: 92, ownerName: 'Ahmed Al-Futtaim', nextRenewalDate: '2024-01-15' },
  { id: '2', dldReference: 'DLD-110293', title: '2BR Apartment, Downtown', location: 'Burj Khalifa Zone', price: 2800000, areaSqFt: 1250, status: PropertyStatus.PENDING, lastActionDate: '5h ago', leadScore: 78, predictedCloseProbability: 65, ownerName: 'Sarah Jenkins', nextRenewalDate: '2024-03-01' },
  { id: '3', dldReference: 'DLD-993821', title: 'Studio, JVC', location: 'District 12', price: 650000, areaSqFt: 450, status: PropertyStatus.LEASED, lastActionDate: '1d ago', leadScore: 30, predictedCloseProbability: 15, ownerName: 'InvestCorp Global', nextRenewalDate: '2023-12-20' },
  { id: '4', dldReference: 'DLD-773829', title: '3BR Penthouse, Marina', location: 'Dubai Marina Moon', price: 5500000, areaSqFt: 2200, status: PropertyStatus.ACTIVE, lastActionDate: '10m ago', leadScore: 98, predictedCloseProbability: 99, ownerName: 'Pierre Dubois', nextRenewalDate: '2024-06-10' },
  { id: '5', dldReference: 'DLD-882102', title: '4BR Townhouse, Dubai Hills', location: 'Maple 2', price: 4200000, areaSqFt: 3100, status: PropertyStatus.ACTIVE, lastActionDate: '3d ago', leadScore: 85, predictedCloseProbability: 80, ownerName: 'Wei Zhang', nextRenewalDate: '2024-02-28' },
  { id: '6', dldReference: 'DLD-332190', title: '1BR Loft, Business Bay', location: 'Executive Towers', price: 1400000, areaSqFt: 900, status: PropertyStatus.SOLD, lastActionDate: '1w ago', leadScore: 10, predictedCloseProbability: 0, ownerName: 'John Smith', nextRenewalDate: 'N/A' },
];

const MOCK_TIMELINE: Activity[] = [
  { id: 'a1', type: 'system', title: 'Inspection Scheduled', description: 'DLD System Auto-trigger.', timestamp: 'Today, 10:00 AM', status: 'completed' },
  { id: 'a2', type: 'whatsapp', title: 'WhatsApp Confirmed', description: 'Owner confirmed slot.', timestamp: 'Yesterday, 5:30 PM', status: 'completed' },
  { id: 'a3', type: 'ai', title: 'Lead Score Updated', description: 'High intent detected.', timestamp: 'Yesterday, 5:00 PM', status: 'completed' },
  { id: 'a4', type: 'dld', title: 'DLD Data Ingest', description: 'Title deed updated.', timestamp: 'Yesterday, 9:00 AM', status: 'completed' },
];

export const Properties: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingScore, setLoadingScore] = useState<string | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  // Simulate initial load to prevent "blank" feeling if data takes a moment
  useEffect(() => {
    setTimeout(() => {
        setProperties(INITIAL_PROPERTIES);
        setLoading(false);
    }, 500);
  }, []);

  const handleAIScore = async (propertyId: string) => {
    setLoadingScore(propertyId);
    setTimeout(() => {
        setLoadingScore(null);
        setProperties(prev => prev.map(p => p.id === propertyId ? { ...p, leadScore: Math.min(p.leadScore + 5, 99) } : p));
        showToast('AI Analysis complete. Lead score updated.', 'success');
    }, 1500);
  };

  const handleSyncDLD = () => {
    setIsSyncing(true);
    setTimeout(() => {
      const newProps: Property[] = [
        { id: `new_${Date.now()}_1`, dldReference: `DLD-${Math.floor(Math.random()*900000)}`, title: 'NEW: 5BR Villa, Meydan', location: 'District 1', price: 18500000, areaSqFt: 6200, status: PropertyStatus.ACTIVE, lastActionDate: 'Just now', leadScore: 88, predictedCloseProbability: 85, ownerName: 'Royal Estates LLC', nextRenewalDate: '2024-08-01' },
        { id: `new_${Date.now()}_2`, dldReference: `DLD-${Math.floor(Math.random()*900000)}`, title: 'NEW: 1BR, City Walk', location: 'Building 12', price: 1900000, areaSqFt: 950, status: PropertyStatus.PENDING, lastActionDate: '1m ago', leadScore: 65, predictedCloseProbability: 60, ownerName: 'Khalid Al-Noor', nextRenewalDate: '2024-02-15' }
      ];
      setProperties([...newProps, ...properties]);
      setIsSyncing(false);
      showToast('DLD Sync Complete: 2 New Inspections Found', 'success');
    }, 2000);
  };

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsImporting(true);
      setTimeout(() => {
        const newProp: Property = { id: `csv_${Date.now()}`, dldReference: `CSV-${Math.floor(Math.random()*900000)}`, title: 'IMPORTED: 3BR, Bluewaters', location: 'Building 2', price: 8500000, areaSqFt: 2100, status: PropertyStatus.ACTIVE, lastActionDate: 'Imported', leadScore: 50, predictedCloseProbability: 40, ownerName: 'External Lead', nextRenewalDate: '2024-05-20' };
        setProperties([newProp, ...properties]);
        setIsImporting(false);
        showToast(`Successfully imported ${e.target.files![0].name}`, 'success');
        if (fileInputRef.current) fileInputRef.current.value = '';
      }, 1500);
    }
  };

  const toggleRow = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const filteredProperties = properties.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.ownerName.toLowerCase().includes(search.toLowerCase()) ||
    p.dldReference.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
      return (
          <div className="flex items-center justify-center h-full">
              <div className="flex flex-col items-center gap-4">
                  <Loader2 size={32} className="animate-spin text-brand-600" />
                  <p className="text-slate-500 font-medium">Loading DLD Database...</p>
              </div>
          </div>
      )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Inspection & DLD Data Hub</h2>
          <p className="text-slate-500 text-sm mt-1">Central repository for Dubai Land Department property records.</p>
        </div>
        <div className="flex gap-3">
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept=".csv,.xlsx" 
            onChange={handleImportCSV}
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={isImporting}
            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 flex items-center gap-2 disabled:opacity-70"
          >
            {isImporting ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
            Import CSV
          </button>
          <button 
            onClick={handleSyncDLD}
            disabled={isSyncing}
            className="px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg hover:bg-brand-700 shadow-md shadow-brand-500/20 flex items-center gap-2 disabled:opacity-70"
          >
            {isSyncing ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}
            {isSyncing ? 'Syncing DLD...' : 'Sync DLD API'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Filters */}
        <div className="p-4 border-b border-slate-100 flex gap-4 bg-slate-50/50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Ref, Owner, or Location..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div className="flex gap-2">
             <select className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium bg-white focus:ring-2 focus:ring-brand-500 outline-none">
                <option>All Statuses</option>
                <option>Active</option>
                <option>Inspection Due</option>
            </select>
            <select className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium bg-white focus:ring-2 focus:ring-brand-500 outline-none">
                <option>Sort by Priority</option>
                <option>Sort by Date</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="w-10 px-6 py-4"></th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Property Details</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">AI Lead Score</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Owner Info</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Next Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredProperties.length === 0 ? (
                <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                        No properties found matching your search.
                    </td>
                </tr>
            ) : filteredProperties.map((p) => (
              <React.Fragment key={p.id}>
                <tr 
                    className={`hover:bg-slate-50 transition-colors group cursor-pointer ${expandedRow === p.id ? 'bg-slate-50' : ''} ${p.title.includes('NEW:') ? 'bg-blue-50/30' : ''}`} 
                    onClick={() => toggleRow(p.id)}
                >
                  <td className="px-6 py-4 text-slate-400">
                    {expandedRow === p.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-900 flex items-center gap-2">
                         {p.title}
                         {p.title.includes('NEW:') && <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded">NEW</span>}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                        <MapPin size={12} /> {p.location}
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5 font-mono">{p.dldReference}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                      p.status === PropertyStatus.ACTIVE ? 'bg-green-50 text-green-700 border-green-200' :
                      p.status === PropertyStatus.SOLD ? 'bg-slate-100 text-slate-600 border-slate-200' :
                      'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-full max-w-[80px] h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${
                            p.leadScore > 80 ? 'bg-green-500' : p.leadScore > 50 ? 'bg-yellow-500' : 'bg-red-500'
                          }`} 
                          style={{ width: `${p.leadScore}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-bold text-slate-700">{p.leadScore}</span>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleAIScore(p.id); }}
                      className="text-[10px] text-brand-600 hover:underline mt-1 flex items-center gap-1"
                      disabled={loadingScore === p.id}
                    >
                      {loadingScore === p.id ? <Loader2 size={10} className="animate-spin"/> : null}
                      {loadingScore === p.id ? 'Analyzing...' : 'Refresh AI Score'}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                     <div className="text-sm text-slate-700 font-medium">{p.ownerName}</div>
                     <div className="text-[10px] text-slate-400">Verified Owner</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`flex items-center gap-2 text-xs font-medium bg-white border px-3 py-1.5 rounded-md w-fit shadow-sm ${p.leadScore > 80 ? 'text-brand-600 border-brand-200' : 'text-slate-600 border-slate-200'}`}>
                        {p.leadScore > 80 ? <Phone size={12} /> : <Mail size={12} />}
                        {p.leadScore > 80 ? 'Schedule Inspection' : 'Send Reminder'}
                    </div>
                  </td>
                </tr>
                {/* Expanded Journey View */}
                {expandedRow === p.id && (
                  <tr className="animate-fade-in">
                    <td colSpan={6} className="px-0 py-0 border-t border-slate-200 bg-slate-50/50">
                      <div className="p-8 flex gap-8">
                        {/* Timeline Column */}
                        <div className="flex-1">
                          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <BrainCircuit size={20} className="text-brand-600"/> Inspection Journey
                          </h3>
                          <div className="relative pl-4 border-l-2 border-slate-200 space-y-8">
                            {MOCK_TIMELINE.map((activity, idx) => (
                              <div key={activity.id} className="relative pl-6">
                                <div className={`absolute -left-[23px] top-0 w-8 h-8 rounded-full border-4 border-slate-50 flex items-center justify-center ${
                                  activity.type === 'ai' ? 'bg-purple-100 text-purple-600' :
                                  activity.type === 'dld' ? 'bg-slate-200 text-slate-600' :
                                  activity.type === 'whatsapp' ? 'bg-green-100 text-green-600' :
                                  activity.type === 'system' ? 'bg-blue-100 text-blue-600' :
                                  'bg-brand-100 text-brand-600'
                                }`}>
                                   {activity.type === 'ai' && <BrainCircuit size={14} />}
                                   {activity.type === 'dld' && <Database size={14} />}
                                   {activity.type === 'whatsapp' && <Mail size={14} />}
                                   {activity.type === 'system' && <CheckCircle2 size={14} />}
                                </div>
                                <div className="flex justify-between items-start">
                                  <div>
                                    <h4 className="font-bold text-slate-900 text-sm">{activity.title}</h4>
                                    <p className="text-sm text-slate-600 mt-1">{activity.description}</p>
                                  </div>
                                  <span className="text-xs text-slate-400 font-mono">{activity.timestamp}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Summary / Metadata Column */}
                        <div className="w-1/3 space-y-6">
                          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                             <h4 className="font-bold text-slate-900 text-sm mb-4">Property Intelligence</h4>
                             <div className="space-y-4">
                                <div className="flex justify-between border-b border-slate-50 pb-2">
                                   <span className="text-xs text-slate-500 uppercase font-semibold">Last Sold</span>
                                   <span className="text-sm font-bold text-slate-900">AED {p.price.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-50 pb-2">
                                   <span className="text-xs text-slate-500 uppercase font-semibold">Inspection Due</span>
                                   <span className="text-sm font-medium text-red-600 font-bold">{p.nextRenewalDate}</span>
                                </div>
                                <div>
                                   <label className="text-xs text-slate-500 uppercase font-semibold">Response Probability</label>
                                   <div className="flex items-center gap-2 mt-1">
                                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                        <div className={`h-full ${p.leadScore > 80 ? 'bg-green-500 w-[85%]' : 'bg-red-500 w-[15%]'}`}></div>
                                      </div>
                                      <span className="text-xs font-bold text-slate-700">{p.leadScore > 80 ? 'High' : 'Low'}</span>
                                   </div>
                                </div>
                             </div>
                             <div className="mt-6 grid grid-cols-2 gap-3">
                                <button className="py-2 bg-brand-600 text-white rounded-lg text-xs font-bold hover:bg-brand-700 shadow-sm">
                                   Trigger Call
                                </button>
                                <button className="py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-50">
                                   Download Title Deed
                                </button>
                             </div>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};