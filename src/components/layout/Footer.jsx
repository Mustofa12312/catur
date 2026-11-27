import React from 'react';
import { ShieldCheck, Cpu, HardDrive } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t border-arena-border/40 bg-arena-bg py-5 px-4 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1.5 text-emerald-400 font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>100% Client-Side & Private</span>
          </span>
          <span className="text-slate-600">•</span>
          <span className="flex items-center space-x-1.5 text-slate-400">
            <Cpu className="w-4 h-4 text-blue-400" />
            <span>Zero API / Backend Free</span>
          </span>
          <span className="text-slate-600">•</span>
          <span className="flex items-center space-x-1.5 text-slate-400">
            <HardDrive className="w-4 h-4 text-purple-400" />
            <span>Browser LocalStorage</span>
          </span>
        </div>

        <div className="text-slate-400">
          AI Chess Arena v1.0.0 &copy; {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
}
