import { motion } from 'framer-motion';
import { Plug, ExternalLink } from 'lucide-react';

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.05
        }
    }
};

// Integration logos with real brand colors
const integrations = [
    {
        name: 'Slack',
        color: '#4A154B',
        category: 'Communication',
        logo: 'https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg'
    },
    {
        name: 'Notion',
        color: '#000000',
        category: 'Productivity',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png'
    },
    {
        name: 'Google Docs',
        color: '#4285F4',
        category: 'Productivity',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/0/01/Google_Docs_logo_%282014-2020%29.svg'
    },
    {
        name: 'HubSpot',
        color: '#FF7A59',
        category: 'Marketing',
        logo: 'https://www.hubspot.com/hubfs/HubSpot_Logos/HubSpot-Inversed-Favicon.png'
    },
    {
        name: 'Salesforce',
        color: '#00A1E0',
        category: 'CRM',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg'
    },
    {
        name: 'WordPress',
        color: '#21759B',
        category: 'CMS',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/9/98/WordPress_blue_logo.svg'
    },
    {
        name: 'Shopify',
        color: '#96BF48',
        category: 'E-commerce',
        logo: 'https://cdn.worldvectorlogo.com/logos/shopify.svg'
    },
    {
        name: 'Zapier',
        color: '#FF4A00',
        category: 'Automation',
        logo: 'https://cdn.worldvectorlogo.com/logos/zapier.svg'
    },
    {
        name: 'Chrome',
        color: '#4285F4',
        category: 'Browser',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Google_Chrome_icon_%28February_2022%29.svg'
    },
    {
        name: 'Figma',
        color: '#F24E1E',
        category: 'Design',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg'
    },
    {
        name: 'Airtable',
        color: '#18BFFF',
        category: 'Database',
        logo: 'https://www.vectorlogo.zone/logos/airtable/airtable-icon.svg'
    },
    {
        name: 'Webflow',
        color: '#4353FF',
        category: 'CMS',
        logo: 'https://www.vectorlogo.zone/logos/webflow/webflow-icon.svg'
    },
    {
        name: 'LinkedIn',
        color: '#0077B5',
        category: 'Social',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png'
    },
    {
        name: 'X (Twitter)',
        color: '#000000',
        category: 'Social',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/X_icon_2.svg'
    },
    {
        name: 'Mailchimp',
        color: '#FFE01B',
        category: 'Email',
        logo: 'https://cdn.worldvectorlogo.com/logos/mailchimp-freddie-icon.svg'
    },
    {
        name: 'Intercom',
        color: '#1F8DED',
        category: 'Support',
        logo: 'https://www.vectorlogo.zone/logos/intercom/intercom-icon.svg'
    }
];

export default function IntegrationsSection() {
    return (
        <section className="py-24 px-6 relative overflow-hidden" id="integrations">
            {/* Background */}
            <div className="absolute inset-0 bg-surface/30" />
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-teal/10 to-transparent blur-3xl" />

            <div className="max-w-7xl mx-auto relative">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-soft border border-teal/20 text-teal text-sm font-medium mb-6">
                        <Plug className="w-4 h-4" />
                        <span>100+ Integrations</span>
                    </span>

                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                        Works With Your <span className="text-gradient">Favorite Tools</span>
                    </h2>

                    <p className="text-xl text-secondary max-w-2xl mx-auto">
                        Seamlessly connect with the tools you already use. No workflow disruption, just enhanced productivity.
                    </p>
                </motion.div>

                {/* Integrations Grid */}
                <motion.div
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    className="grid grid-cols-4 md:grid-cols-8 gap-4 mb-12"
                >
                    {integrations.map((integration) => (
                        <motion.div
                            key={integration.name}
                            variants={fadeInUp}
                            className="group relative"
                        >
                            <div className="aspect-square rounded-2xl bg-surface border border-border flex items-center justify-center p-4 transition-all duration-300 group-hover:border-teal/50 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-teal/10 cursor-pointer">
                                <img
                                    src={integration.logo}
                                    alt={integration.name}
                                    className="w-10 h-10 object-contain"
                                    loading="lazy"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.parentElement.classList.add('bg-accent-soft');
                                        const text = document.createElement('div');
                                        text.textContent = integration.name.substring(0, 2).toUpperCase();
                                        text.className = 'text-accent-primary font-bold text-lg';
                                        e.target.parentElement.appendChild(text);
                                    }}
                                />
                            </div>

                            {/* Tooltip */}
                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 translate-y-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                <div className="bg-background border border-border rounded-lg px-3 py-2 shadow-xl whitespace-nowrap">
                                    <p className="text-sm font-medium text-primary">{integration.name}</p>
                                    <p className="text-xs text-muted">{integration.category}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal to-green flex items-center justify-center">
                            <Zap className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-primary">100+</div>
                            <div className="text-sm text-muted">Native Integrations</div>
                        </div>
                    </div>

                    <div className="h-12 w-px bg-border hidden md:block" />

                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple to-pink-500 flex items-center justify-center">
                            <Plug className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-primary">5,000+</div>
                            <div className="text-sm text-muted">Via Zapier</div>
                        </div>
                    </div>

                    <div className="h-12 w-px bg-border hidden md:block" />

                    <a
                        href="/solutions"
                        className="inline-flex items-center gap-2 text-teal font-medium hover:gap-3 transition-all"
                    >
                        View All Integrations <ExternalLink className="w-4 h-4" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
