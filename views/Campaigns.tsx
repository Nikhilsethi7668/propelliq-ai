import React, { useState } from 'react';
import { Plus, Play, Pause, MoreVertical, MessageCircle, Mail, Clock, MousePointer, Sparkles, LayoutTemplate, Edit3, Save, Eye, ArrowRight, GitBranch, CheckCircle, ArrowUp, ArrowDown, Trash2 } from 'lucide-react';
import { Campaign, CampaignStep, Channel, Template } from '../types';
import { optimizeTemplateText } from '../services/geminiService';
import { useToast } from '../App';

// TEMPLATES FOCUSED ON INSPECTION LEAD GEN
const MOCK_TEMPLATES: Template[] = [
  { 
    id: 't1', 
    name: 'DLD Inspection Mandate', 
    channel: Channel.EMAIL, 
    category: 'Inspection',
    subject: 'Urgent: Annual Inspection Required for {{property_title}}',
    content: "Dear {{owner_name}},\n\nPer new DLD regulations, your property at {{location}} is due for its annual structural inspection by {{inspection_date}}.\n\nFailure to complete this may affect your Ejari renewal eligibility.\n\nWe have pre-approved slots available. Click here to book: [Link]\n\nRegards,\nCompliance Team",
    variables: ['owner_name', 'location', 'inspection_date', 'property_title'],
    lastModified: '2023-10-25'
  },
  { 
    id: 't2', 
    name: 'Inspection Follow-up (WhatsApp)', 
    channel: Channel.WHATSAPP, 
    category: 'Inspection',
    content: "Hi {{owner_name}} 👋, just a gentle reminder to book your inspection for {{property_title}}. Slots are filling up for next week! Book here: [Link] 📅",
    variables: ['owner_name', 'property_title'],
    lastModified: '2023-10-20'
  },
];

export const Campaigns: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'campaigns' | 'templates' | 'builder'>('campaigns');
  const [isCreating, setIsCreating] = useState(false);
  const [newCampaignName, setNewCampaignName] = useState('');
  
  // Template State
  const [templates, setTemplates] = useState<Template[]>(MOCK_TEMPLATES);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [aiInstruction, setAiInstruction] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Workflow State
  const [steps, setSteps] = useState<CampaignStep[]>([
    { id: '1', type: 'trigger', label: 'DLD Trigger: Inspection Due', stats: { processed: 0, converted: 0 } },
    { id: '2', type: 'action', label: 'Send Email: Mandate Notice', channel: Channel.EMAIL, stats: { processed: 0, converted: 0 } },
    { id: '3', type: 'delay', label: 'Wait 2 Days', stats: { processed: 0, converted: 0 } },
    { id: '4', type: 'condition', label: 'If Opened?', stats: { processed: 0, converted: 0 } },
    { id: '5', type: 'action', label: 'WhatsApp Follow-up', channel: Channel.WHATSAPP, stats: { processed: 0, converted: 0 } },
  ]);

  const { showToast } = useToast();

  const handleCreateCampaign = () => {
    if(!newCampaignName) return;
    setIsCreating(false);
    setActiveTab('builder');
    setSteps([
       { id: '1', type: 'trigger', label: 'Start Trigger', stats: { processed: 0, converted: 0 } }
    ]);
    showToast(`Campaign "${newCampaignName}" created. Configure workflow below.`, 'success');
    setNewCampaignName('');
  };

  const addStep = (type: 'action' | 'delay' | 'condition') => {
    const newStep: CampaignStep = {
        id: Date.now().toString(),
        type,
        label: type === 'action' ? 'New Message' : type === 'delay' ? 'Wait 1 Day' : 'Check Status',
        channel: type === 'action' ? Channel.EMAIL : undefined,
        stats: { processed: 0, converted: 0 }
    };
    setSteps([...steps, newStep]);
  };

  const moveStep = (index: number, direction: 'up' | 'down') => {
    const newSteps = [...steps];
    if (direction === 'up' && index > 1) { // Index 0 is trigger, can't move
       [newSteps[index], newSteps[index - 1]] = [newSteps[index - 1], newSteps[index]];
    } else if (direction === 'down' && index < newSteps.length - 1) {
       [newSteps[index], newSteps[index + 1]] = [newSteps[index + 1], newSteps[index]];
    }
    setSteps(newSteps);
  };

  const removeStep = (index: number) => {
    if (index === 0) {
      showToast("Cannot remove the start trigger.", "error");
      return;
    }
    const newSteps = steps.filter((_, i) => i !== index);
    setSteps(newSteps);
  };

  const handleOptimizeTemplate = async () => {
    if (!editingTemplate || !aiInstruction) return;
    setIsAiLoading(true);
    const newContent = await optimizeTemplateText(editingTemplate.content, aiInstruction);
    setEditingTemplate({ ...editingTemplate, content: newContent });
    setIsAiLoading(false);
    setAiInstruction('');
  };

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col relative">
       {/* New Campaign Modal */}
       {isCreating && (
         <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center backdrop-blur-sm">
            <div className="bg-white p-6 rounded-xl shadow-xl w-96 animate-scale-in">
               <h3 className="text-lg font-bold mb-4">Create New Campaign</h3>
               <input 
                 autoFocus
                 type="text" 
                 placeholder="Campaign Name (e.g. Marina Inspections Q4)" 
                 className="w-full p-2 border border-slate-300 rounded mb-4 focus:ring-2 focus:ring-brand-500 outline-none"
                 value={newCampaignName}
                 onChange={e => setNewCampaignName(e.target.value)}
               />
               <div className="flex justify-end gap-2">
                 <button onClick={() => setIsCreating(false)} className="px-4 py-2 text-slate-500 hover:bg-slate-50 rounded">Cancel</button>
                 <button onClick={handleCreateCampaign} className="px-4 py-2 bg-brand-600 text-white rounded hover:bg-brand-700 font-medium">Create</button>
               </div>
            </div>
         </div>
       )}

       <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-slate-900">Campaign Automation</h2>
            <div className="flex bg-slate-200 p-1 rounded-lg">
               <button onClick={() => setActiveTab('campaigns')} className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${activeTab === 'campaigns' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Overview</button>
               <button onClick={() => setActiveTab('templates')} className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${activeTab === 'templates' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Templates</button>
               <button onClick={() => setActiveTab('builder')} className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${activeTab === 'builder' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Workflow Builder</button>
            </div>
          </div>
          {activeTab === 'campaigns' && (
             <button onClick={() => setIsCreating(true)} className="px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg hover:bg-brand-700 shadow-md flex items-center gap-2">
               <Plus size={16} /> New Campaign
             </button>
          )}
        </div>

        {activeTab === 'templates' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                {templates.map(t => (
                <div key={t.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                    <div className="flex justify-between items-start mb-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.channel === Channel.EMAIL ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
                        {t.channel === Channel.EMAIL ? <Mail size={20} /> : <MessageCircle size={20} />}
                    </div>
                    <span className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] uppercase font-bold rounded tracking-wider">{t.category}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">{t.name}</h3>
                    <p className="text-xs text-slate-500 mb-4 line-clamp-3 font-mono bg-slate-50 p-3 rounded border border-slate-100 h-20">{t.content}</p>
                    <button onClick={() => { setEditingTemplate(t); }} className="w-full py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center justify-center gap-2">
                    <Edit3 size={14} /> Edit Template
                    </button>
                </div>
                ))}
            </div>
        )}

        {activeTab === 'campaigns' && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-fade-in">
             <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Campaign Name</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Trigger</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Conversion</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50 cursor-pointer" onClick={() => setActiveTab('builder')}>
                  <td className="px-6 py-4 font-medium text-brand-600">Inspection Reminder - Marina</td>
                  <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Active</span></td>
                  <td className="px-6 py-4 text-sm text-slate-500">Inspection Due {'<'} 30 Days</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-700">68%</td>
                  <td className="px-6 py-4 text-right"><Edit3 size={16} className="text-slate-400 hover:text-brand-600 inline"/></td>
                </tr>
                <tr className="hover:bg-slate-50 cursor-pointer" onClick={() => setActiveTab('builder')}>
                  <td className="px-6 py-4 font-medium text-brand-600">Renewal Drip - Villas</td>
                  <td className="px-6 py-4"><span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold">Draft</span></td>
                  <td className="px-6 py-4 text-sm text-slate-500">Lease Expiring</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-700">-</td>
                  <td className="px-6 py-4 text-right"><Edit3 size={16} className="text-slate-400 hover:text-brand-600 inline"/></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'builder' && (
          <div className="flex-1 flex gap-6 overflow-hidden animate-fade-in h-full">
            {/* Workflow Canvas */}
            <div className="flex-1 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 p-8 overflow-y-auto relative min-h-[500px]">
               <div className="absolute inset-0 pointer-events-none opacity-5" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
               <div className="max-w-xl mx-auto space-y-0 relative z-10">
                  <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-slate-300 -z-10"></div>
                  {steps.map((step, index) => (
                     <div key={step.id} className="group relative pl-20 pb-8 last:pb-0">
                        <div className="absolute left-[30px] top-6 -translate-x-1/2 flex flex-col items-center justify-center bg-white z-10 py-1 px-0.5">
                           {index > 0 && <ArrowRight className="text-slate-300 rotate-90" size={16} />}
                        </div>
                        <div className="p-4 rounded-xl shadow-sm border bg-white border-slate-200 hover:border-brand-400 hover:shadow-md transition-all relative">
                           {/* Step Actions */}
                           {index !== 0 && (
                             <div className="absolute right-2 top-2 hidden group-hover:flex items-center gap-1 bg-white border border-slate-200 rounded-lg shadow-sm p-1">
                               <button onClick={() => moveStep(index, 'up')} className="p-1 hover:bg-slate-100 rounded text-slate-500" title="Move Up"><ArrowUp size={14}/></button>
                               <button onClick={() => moveStep(index, 'down')} className="p-1 hover:bg-slate-100 rounded text-slate-500" title="Move Down"><ArrowDown size={14}/></button>
                               <div className="w-px h-3 bg-slate-200 mx-1"></div>
                               <button onClick={() => removeStep(index)} className="p-1 hover:bg-red-50 rounded text-red-500" title="Delete Step"><Trash2 size={14}/></button>
                             </div>
                           )}

                           <div className="flex items-center gap-4">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${step.type === 'trigger' ? 'bg-indigo-100 text-indigo-600' : 'bg-brand-50 text-brand-600'}`}>
                                 {step.type === 'trigger' ? <MousePointer size={20}/> : step.channel === Channel.WHATSAPP ? <MessageCircle size={20}/> : step.type === 'condition' ? <GitBranch size={20}/> : <Mail size={20}/>}
                              </div>
                              <div>
                                 <p className="text-sm font-bold text-slate-900">{step.label}</p>
                                 <p className="text-[10px] text-slate-400 uppercase">{step.type}</p>
                              </div>
                           </div>
                        </div>
                     </div>
                  ))}
                  
                  {/* Drop Zone Hint */}
                  <div className="pl-20">
                     <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 flex items-center justify-center text-slate-400 text-sm gap-2">
                       <Plus size={16} /> Add step from sidebar
                     </div>
                  </div>
               </div>
            </div>
            
            {/* Sidebar Tools */}
            <div className="w-64 bg-white border-l border-slate-200 p-4 flex flex-col gap-3">
               <h3 className="font-bold text-sm text-slate-900 mb-2">Tools</h3>
               <button onClick={() => addStep('action')} className="w-full p-3 border border-slate-200 rounded-lg hover:bg-slate-50 text-left text-sm flex items-center gap-2"><Mail size={16}/> Send Message</button>
               <button onClick={() => addStep('delay')} className="w-full p-3 border border-slate-200 rounded-lg hover:bg-slate-50 text-left text-sm flex items-center gap-2"><Clock size={16}/> Delay</button>
               <button onClick={() => addStep('condition')} className="w-full p-3 border border-slate-200 rounded-lg hover:bg-slate-50 text-left text-sm flex items-center gap-2"><GitBranch size={16}/> Condition</button>
               <div className="flex-1"></div>
               <button onClick={() => showToast('Workflow saved successfully.', 'success')} className="w-full py-3 bg-brand-600 text-white font-bold rounded-lg shadow-md hover:bg-brand-700 flex items-center justify-center gap-2">
                  <Save size={16}/> Save Workflow
               </button>
            </div>
          </div>
        )}

        {/* Template Editor Modal */}
        {editingTemplate && (
           <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
              <div className="bg-white w-full max-w-5xl h-[85vh] rounded-2xl shadow-2xl flex overflow-hidden">
                 <div className="w-1/2 p-8 border-r border-slate-100 flex flex-col">
                    <h3 className="font-bold text-xl mb-6">Edit Template</h3>
                    <textarea value={editingTemplate.content} onChange={e => setEditingTemplate({...editingTemplate, content: e.target.value})} className="flex-1 p-4 border border-slate-300 rounded-lg resize-none focus:ring-2 focus:ring-brand-500 outline-none mb-4"></textarea>
                    
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                        <div className="flex gap-2 mb-2">
                            <input type="text" placeholder="Make it more urgent..." value={aiInstruction} onChange={e => setAiInstruction(e.target.value)} className="flex-1 p-2 border rounded text-sm"/>
                            <button onClick={handleOptimizeTemplate} disabled={isAiLoading} className="px-3 bg-brand-600 text-white rounded text-sm">{isAiLoading ? '...' : 'Refine'}</button>
                        </div>
                        <p className="text-[10px] text-slate-400">AI-powered by Gemini</p>
                    </div>
                 </div>
                 <div className="w-1/2 bg-slate-100 p-8 relative">
                    <button onClick={() => setEditingTemplate(null)} className="absolute top-4 right-4 bg-white px-4 py-2 rounded shadow text-sm">Done</button>
                    <div className="bg-white p-6 rounded shadow-lg mt-12">
                        <p className="whitespace-pre-wrap text-sm text-slate-700">{editingTemplate.content}</p>
                    </div>
                 </div>
              </div>
           </div>
        )}
    </div>
  );
};