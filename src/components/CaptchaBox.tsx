import React, { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { generateCaptcha, CaptchaChallenge } from '../utils/captcha';

interface CaptchaBoxProps {
  value: string;
  onChange: (value: string) => void;
  expectedCodeRef?: (code: string) => void;
  onRefresh?: () => void;
  className?: string;
  placeholder?: string;
  required?: boolean;
}

export const CaptchaBox: React.FC<CaptchaBoxProps> = ({
  value,
  onChange,
  expectedCodeRef,
  onRefresh,
  className = '',
  placeholder = 'Enter code above',
  required = true,
}) => {
  const [challenge, setChallenge] = useState<CaptchaChallenge>(generateCaptcha);

  const refresh = () => {
    const next = generateCaptcha();
    setChallenge(next);
    if (expectedCodeRef) expectedCodeRef(next.code);
    if (onRefresh) onRefresh();
    onChange('');
  };

  useEffect(() => {
    if (expectedCodeRef) expectedCodeRef(challenge.code);
  }, [challenge, expectedCodeRef]);

  return (
    <div className={`space-y-1.5 ${className}`}>
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
        Security Verification (CAPTCHA) <span className="text-red-500">*</span>
      </label>
      <div className="flex items-center gap-2">
        <div
          className="px-3 py-1.5 bg-amber-300 border border-amber-400 select-none rounded text-slate-900 font-mono text-lg font-extrabold tracking-widest line-through shadow-inner flex items-center justify-center min-w-[120px]"
          title="Security Verification Code"
        >
          {challenge.displayText}
        </div>
        <button
          type="button"
          onClick={refresh}
          className="p-2 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors"
          title="Refresh CAPTCHA Code"
          aria-label="Refresh CAPTCHA Code"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          maxLength={6}
          className="flex-1 px-3 py-1.5 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none uppercase font-mono tracking-wider"
        />
      </div>
      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        Type the alphanumeric characters shown in the yellow badge. Case-insensitive.
      </p>
    </div>
  );
};
