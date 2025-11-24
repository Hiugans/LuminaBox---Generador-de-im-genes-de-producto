import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, disabled }) => {
  return (
    <div className="w-full">
      <label htmlFor="prompt" className="block text-sm font-medium text-slate-700 mb-2">
        Creative Direction
      </label>
      <div className="relative">
        <textarea
          id="prompt"
          rows={6}
          className="w-full rounded-xl border-slate-200 border bg-white p-4 text-slate-700 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 disabled:bg-slate-50 disabled:text-slate-400 text-sm leading-relaxed resize-none transition-all duration-200"
          placeholder="Describe how you want to transform the product image..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
        />
        <div className="absolute bottom-3 right-3 text-xs text-slate-400">
          Powered by Gemini 2.5
        </div>
      </div>
    </div>
  );
};
