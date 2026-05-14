import { Shield, Search, Zap, ExternalLink } from 'lucide-react';

export const SetupGuide = () => {
  const steps = [
    {
      title: 'New Prompt',
      desc: 'Go to aistudio.google.com and click "New prompt" then "System instructions".',
      icon: <Search className="w-5 h-5" />
    },
    {
      title: 'Paste Instructions',
      desc: 'Copy the full system prompt from below and paste it into the "System instructions" field.',
      icon: <Zap className="w-5 h-5" />
    },
    {
      title: 'Select Model',
      desc: 'Choose Gemini 2.0 Flash (free & fast) or Gemini 1.5 Pro (complex reasoning).',
      icon: <Shield className="w-5 h-5" />
    },
    {
      title: 'Grounding (Optional)',
      desc: 'Turn on "Google Search" to give Sofia (Market Research) real-time data.',
      icon: <ExternalLink className="w-5 h-5" />
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="setup-guide">
      {steps.map((step, i) => (
        <div key={i} className="relative p-5 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            {step.icon}
          </div>
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-orange-700 text-sm font-bold mb-4 font-title">
            {i + 1}
          </div>
          <h4 className="font-bold text-gray-900 mb-2 font-title">{step.title}</h4>
          <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
        </div>
      ))}
    </div>
  );
};
