import React, { useState } from 'react';
import { Save, Shield, Database, Bell, Smartphone, Loader2 } from 'lucide-react';
import { useToast } from '../App';

export const Settings: React.FC = () => {
    const [isSaving, setIsSaving] = useState(false);
    const { showToast } = useToast();

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            showToast('Settings saved successfully.', 'success');
        }, 1500);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h2 className="text-2xl font-bold text-slate-900">System Settings</h2>
                <p className="text-slate-500 text-sm mt-1">Configure integrations, API keys, and notification preferences.</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-4 min-h-[500px]">
                    <div className="p-4 border-r border-slate-100 bg-slate-50/50 space-y-1">
                        <button className="w-full text-left px-4 py-2 bg-white border border-slate-200 shadow-sm rounded-lg text-sm font-bold text-slate-900">General</button>
                        <button className="w-full text-left px-4 py-2 text-slate-500 hover:bg-slate-100 rounded-lg text-sm font-medium">Integrations</button>
                        <button className="w-full text-left px-4 py-2 text-slate-500 hover:bg-slate-100 rounded-lg text-sm font-medium">Team & Roles</button>
                        <button className="w-full text-left px-4 py-2 text-slate-500 hover:bg-slate-100 rounded-lg text-sm font-medium">Billing</button>
                    </div>
                    <div className="col-span-3 p-8">
                        <h3 className="font-bold text-lg mb-6">General Configuration</h3>

                        <div className="space-y-6 max-w-xl">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Platform Name</label>
                                <input type="text" defaultValue="PropelliQ AI Enterprise" className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Time Zone</label>
                                <select className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none">
                                    <option>Dubai (GMT+4)</option>
                                    <option>London (GMT+0)</option>
                                    <option>New York (GMT-5)</option>
                                </select>
                            </div>

                            <div className="flex items-center gap-4 p-4 border border-slate-200 rounded-xl bg-slate-50">
                                <div className="p-2 bg-green-100 text-green-700 rounded-lg">
                                    <Database size={20} />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-sm">DLD API Status</h4>
                                    <p className="text-xs text-slate-500">Connected to Dubai Land Department Gateway v2.1</p>
                                </div>
                                <button className="text-xs text-brand-600 font-bold hover:underline">Re-authenticate</button>
                            </div>

                            <hr className="border-slate-100" />

                            <div className="flex justify-end">
                                <button
                                    onClick={handleSave}
                                    disabled={isSaving}
                                    className="px-6 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 flex items-center gap-2 disabled:opacity-70"
                                >
                                    {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                                    {isSaving ? 'Saving Changes...' : 'Save Changes'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};