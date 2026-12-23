import { HeroTerminal } from './HeroTerminal';

export const TerminalSection: React.FC = () => (
    <section id="terminal" className="mt-28 scroll-mt-20">
        <h2 className="text-[15px] text-soft">Terminal</h2>
        <p className="mt-3 text-[17px] text-soft">
            Click inside and type <code className="font-mono text-ink">help</code> to see what it can
            tell you about me.
        </p>

        <div className="mt-6 overflow-hidden rounded-lg bg-term-bg">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
                <span className="size-2.5 rounded-full bg-white/25" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/10" />
                <span className="ml-2 font-mono text-xs text-term-dim">ahmad@systems: zsh</span>
            </div>
            <HeroTerminal />
        </div>
    </section>
);
