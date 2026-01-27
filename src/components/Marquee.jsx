export default function Marquee() {
    const content = "AI-POWERED GROWTH • CREATOR MATCHING • 24/7 CUSTOMER AI • TRANSPARENT ROI • FASHION SMB • MUMBAI FIRST • ";

    return (
        <div className="w-full bg-primary text-surface overflow-hidden py-4 font-sans font-bold text-sm tracking-wide border-y border-border relative z-20">
            <div className="whitespace-nowrap animate-marquee inline-block">
                {content.repeat(6)}
            </div>
        </div>
    );
}
