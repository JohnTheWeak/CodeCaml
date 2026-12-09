import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Code2,
  LayoutGrid,
  Moon,
  Package,
  Sun,
} from 'lucide-react';
import type { AppView, ThemeMode } from '../types';
import { PixelCamelLogo } from './PixelCamelLogo';

interface NavbarProps {
  view: AppView;
  onChangeView: (view: AppView) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  solvedCount: number;
  totalCount: number;
  canGoBack: boolean;
  canGoForward: boolean;
  onGoBack: () => void;
  onGoForward: () => void;
}

const NAV_TABS: { id: AppView; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'practice', label: 'Practice', icon: Code2 },
  { id: 'learn', label: 'Cheatsheets', icon: BookOpen },
  { id: 'kb', label: 'Knowledge Base', icon: BookMarked },
  { id: 'pylib', label: 'PyLib', icon: Package },
];

export function Navbar({
  view,
  onChangeView,
  theme,
  onToggleTheme,
  solvedCount,
  totalCount,
  canGoBack,
  canGoForward,
  onGoBack,
  onGoForward,
}: NavbarProps) {
  return (
    <header
      className="sticky top-0 z-40 h-14 border-b backdrop-blur-xl transition-colors"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-stretch justify-between px-3 sm:px-6">
        {/* Left: Back/Forward History + Brand */}
        <div className="flex items-center gap-3">
          {/* Back / Forward History Buttons */}
          <div className="flex items-center gap-1" aria-label="Page History Navigation">
            <motion.button
              type="button"
              disabled={!canGoBack}
              whileHover={canGoBack ? { x: -2 } : undefined}
              whileTap={canGoBack ? { scale: 0.94 } : undefined}
              onClick={onGoBack}
              title="Back"
              aria-label="Go back"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-35"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </motion.button>
            <motion.button
              type="button"
              disabled={!canGoForward}
              whileHover={canGoForward ? { x: 2 } : undefined}
              whileTap={canGoForward ? { scale: 0.94 } : undefined}
              onClick={onGoForward}
              title="Forward"
              aria-label="Go forward"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-35"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.button>
          </div>

          <motion.button
            type="button"
            onClick={() => onChangeView('overview')}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            className="group flex cursor-pointer items-center gap-2.5 text-left"
          >
            <motion.span
              whileHover={{ scale: 1.1, rotate: -4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              className="flex h-9 w-9 items-center justify-center"
            >
              <PixelCamelLogo size={36} />
            </motion.span>
            <span className="whitespace-nowrap text-[16px] font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              CodeCaml
            </span>
          </motion.button>
        </div>

        {/* Sharp/Square Top Tabs */}
        <nav className="flex items-stretch" aria-label="Primary Navigation">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = view === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                data-active={active}
                onClick={() => onChangeView(tab.id)}
                whileHover={{ y: -1 }}
                whileTap={{ y: 0 }}
                className="sharp-tab flex cursor-pointer items-center gap-1.5 whitespace-nowrap border-x border-transparent px-3 text-xs font-medium sm:gap-2 sm:px-5 sm:text-sm"
                style={{
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </motion.button>
            );
          })}
        </nav>

        {/* Right Controls: Progress Pill + Light/One Dark Switch */}
        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            onClick={() => onChangeView('overview')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="hidden cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium md:flex"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border)',
              color: 'var(--text-secondary)',
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: solvedCount > 0 ? 'var(--success)' : 'var(--text-muted)',
              }}
            />
            <span>
              {solvedCount} / {totalCount} done
            </span>
          </motion.button>

          <motion.button
            type="button"
            onClick={onToggleTheme}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            aria-label={theme === 'light' ? 'Switch to One Dark mode' : 'Switch to Light mode'}
            className="flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            <motion.span
              key={theme}
              initial={{ rotate: -30, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="flex items-center"
            >
              {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </motion.span>
            <span className="hidden lg:inline">
              {theme === 'light' ? 'One Dark' : 'Light Mode'}
            </span>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
