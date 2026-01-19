export default function Marquee() {
    const content = "DEPLOY • SCALE • OPTIMIZE • RECURSIVE • AGENTS • SWARM • INTELLIGENCE • SELF-HEALING • AUTO-PATCHING • ";

    return (
        <div className="w-full bg-accent-acid text-black overflow-hidden py-3 font-mono font-bold text-lg border-y border-black relative z-20">
            <div className="whitespace-nowrap animate-marquee inline-block">
                {content.repeat(4)}
            </div>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-accent-acid/0 via-white/20 to-accent-acid/0 pointer-events-none" />
        </div>
    );
}
