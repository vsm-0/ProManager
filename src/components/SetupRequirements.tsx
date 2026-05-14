import React from 'react';
import { Key, Globe, Shield, Lock } from 'lucide-react';

export const SetupRequirements = () => {
  const requirements = [
    {
      platform: 'Atlassian Jira',
      items: [
        'JIRA_DOMAIN (e.g., yourcompany)',
        'JIRA_USER_EMAIL',
        'JIRA_API_TOKEN (id.atlassian.com)',
        'JIRA_PROJECT_KEY'
      ],
      icon: <Globe size={24} className="text-orange-500" />
    },
    {
      platform: 'Google Workspace',
      items: [
        'ENABLE_DOCS_API',
        'OAUTH_CLIENT_ID',
        'OAUTH_CLIENT_SECRET',
        'GOOGLE_DOC_ID'
      ],
      icon: <Shield size={24} className="text-gray-700" />
    },
    {
      platform: 'n8n Automation',
      items: [
        'N8N_WEBHOOK_URL',
        'OPENAI_API_KEY',
        'CREWAI_PROCESS_MODE'
      ],
      icon: <Key size={24} className="text-black" />
    }
  ];

  return (
    <div className="space-y-8" id="setup-requirements">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {requirements.map((req, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-orange-200 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gray-50 rounded-lg">
                {req.icon}
              </div>
              <h3 className="font-bold text-gray-900">{req.platform}</h3>
            </div>
            <ul className="space-y-3">
              {req.items.map((item, j) => (
                <li key={j} className="flex items-center gap-2 text-sm text-gray-500">
                  <Lock size={12} className="text-gray-300" />
                  <code className="bg-gray-50 px-2 py-0.5 rounded text-[10px] font-sans text-gray-700">{item}</code>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-orange-50 border border-orange-100 p-6 rounded-2xl">
        <h4 className="font-bold text-orange-900 flex items-center gap-2 mb-2">
          <Shield size={18} />
          Authentication Best Practice
        </h4>
        <p className="text-sm text-orange-800 leading-relaxed">
          Never hardcode your API tokens. Use the <strong>Secrets Panel</strong> in AI Studio to inject <code>JIRA_API_TOKEN</code> and <code>GOOGLE_APPLICATION_CREDENTIALS</code> at runtime. For local n8n, use environment variables or n8n's internal credential manager.
        </p>
      </div>

      <div className="pt-12">
        <h3 className="text-xl font-black text-charcoal mb-6 font-title">The "100% Workable" AI Strategy</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h4 className="text-sm font-black uppercase tracking-widest text-orange-500 mb-6 font-title">Fully / Mostly Automatable</h4>
            <div className="space-y-4">
              {[
                { title: 'Documentation Drafting', desc: 'PRDs, User Stories, Release Notes, BRDs' },
                { title: 'Status & Reporting', desc: 'Report generation, Standup summaries, KPI insights' },
                { title: 'Data & SQL', desc: 'SQL generation, Data cleaning, Anomaly detection' },
                { title: 'Market Logic', desc: 'Competitor summaries, Web scraping, Trend detection' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-1.5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-gray-900 font-title">{item.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-charcoal p-8 rounded-3xl shadow-xl text-white">
            <h4 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-6 font-title">Hard to Fully Replace (Human Required)</h4>
            <div className="space-y-4">
              {[
                { title: 'Leadership & Trust', desc: 'Human emotion, team motivation, relationships' },
                { title: 'Negotiation', desc: 'Context, politics, and strategic tradeoffs' },
                { title: 'Conflict Resolution', desc: 'Psychology and social dynamics' },
                { title: 'Innovation Strategy', desc: 'Long-term judgment and business intuition' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 hover:bg-white/5 rounded-2xl transition-colors">
                  <div className="w-2 h-2 bg-gray-600 rounded-full mt-1.5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-white font-title">{item.title}</p>
                    <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
