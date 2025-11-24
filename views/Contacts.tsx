import React, { useState } from 'react';
import { Search, Mail, Phone, Filter, MoreVertical, User, Building2, Calendar, Plus, X, Loader2 } from 'lucide-react';
import { useToast } from '../App';

const CONTACTS_DATA = [
  { id: 1, name: 'Ahmed Al-Mansoor', type: 'Owner', property: 'Palm Villa N-42', email: 'ahmed.m@example.com', phone: '+971 50 123 4567', status: 'Active', lastContact: '2 days ago' },
  { id: 2, name: 'Sarah Jenkins', type: 'Tenant', property: 'Marina Heights 204', email: 'sarah.j@example.com', phone: '+971 52 987 6543', status: 'Renewal Due', lastContact: '1 week ago' },
  { id: 3, name: 'InvestCorp Global', type: 'Corporate', property: 'Multiple Units (5)', email: 'assets@investcorp.ae', phone: '+971 4 333 4444', status: 'Active', lastContact: 'Yesterday' },
  { id: 4, name: 'Khalid Al-Noor', type: 'Owner', property: 'Downtown Views II', email: 'khalid@example.com', phone: '+971 55 555 1212', status: 'Inspection Due', lastContact: '3 days ago' },
  { id: 5, name: 'Elena Popov', type: 'Owner', property: 'Bluewaters Bldg 2', email: 'elena.p@example.com', phone: '+971 58 234 9988', status: 'Active', lastContact: 'Today' },
];

export const Contacts: React.FC = () => {
  const [filter, setFilter] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [newContactName, setNewContactName] = useState('');
  
  const { showToast } = useToast();

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContactName) return;
    setIsSaving(true);
    setTimeout(() => {
        setIsSaving(false);
        setIsAdding(false);
        setNewContactName('');
        showToast('New contact added successfully.', 'success');
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Contact Management</h2>
          <p className="text-slate-500 text-sm mt-1">Manage Owners, Tenants, and Corporate entities.</p>
        </div>
        <button onClick={() => setIsAdding(true)} className="px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg hover:bg-brand-700 shadow-md flex items-center gap-2">
          <Plus size={16} /> Add Contact
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 flex gap-4 bg-slate-50/50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search contacts..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
          <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm font-medium bg-white flex items-center gap-2 hover:bg-slate-50">
            <Filter size={16} /> Filters
          </button>
        </div>

        {/* List */}
        <div className="divide-y divide-slate-100">
          {CONTACTS_DATA.filter(c => c.name.toLowerCase().includes(filter.toLowerCase())).map((contact) => (
            <div key={contact.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                  {contact.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{contact.name}</h4>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold ${contact.type === 'Owner' ? 'bg-indigo-50 text-indigo-600' : 'bg-amber-50 text-amber-600'}`}>
                      {contact.type}
                    </span>
                    <span className="flex items-center gap-1"><Building2 size={10} /> {contact.property}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                    <div className="text-xs text-slate-400 mb-1">Status</div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${contact.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                        {contact.status}
                    </span>
                </div>
                <div className="text-right hidden md:block">
                    <div className="text-xs text-slate-400 mb-1">Last Contact</div>
                    <div className="text-sm text-slate-700 flex items-center justify-end gap-1">
                        <Calendar size={12} /> {contact.lastContact}
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-full transition-colors">
                        <Mail size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors">
                        <Phone size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full">
                        <MoreVertical size={18} />
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Contact Modal */}
      {isAdding && (
         <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center backdrop-blur-sm">
             <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-scale-in">
                 <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-slate-900">Add New Contact</h3>
                    <button onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
                 </div>
                 <form onSubmit={handleSaveContact} className="p-6 space-y-4">
                     <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Full Name</label>
                        <input autoFocus value={newContactName} onChange={e => setNewContactName(e.target.value)} type="text" className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" placeholder="e.g. John Doe"/>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Type</label>
                            <select className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none">
                                <option>Owner</option>
                                <option>Tenant</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Status</label>
                            <select className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none">
                                <option>Active</option>
                                <option>Inactive</option>
                            </select>
                        </div>
                     </div>
                     <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Email</label>
                        <input type="email" className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" placeholder="email@example.com"/>
                     </div>
                     <div className="pt-4 flex justify-end gap-2">
                        <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-slate-500 hover:bg-slate-50 rounded-lg font-medium">Cancel</button>
                        <button type="submit" disabled={isSaving} className="px-6 py-2 bg-brand-600 text-white rounded-lg font-bold hover:bg-brand-700 flex items-center gap-2 disabled:opacity-70">
                            {isSaving ? <Loader2 size={16} className="animate-spin"/> : null}
                            {isSaving ? 'Saving...' : 'Save Contact'}
                        </button>
                     </div>
                 </form>
             </div>
         </div>
      )}
    </div>
  );
};