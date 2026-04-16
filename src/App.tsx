import { motion } from "motion/react";
import { 
  PhoneCall, 
  MessageSquare, 
  RefreshCw, 
  BarChart3, 
  Zap,
  Check,
  X
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-text-main overflow-x-hidden">
      {/* Navigation */}
      <nav className="px-12 py-6 flex justify-between items-center border-b border-border">
        <div className="text-xl font-extrabold tracking-tighter flex items-center gap-2">
          SAUTRA<span className="text-accent">.AI</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm text-text-dim items-center">
          <span className="hover:text-text-main cursor-pointer transition-colors">Platform</span>
          <span className="hover:text-text-main cursor-pointer transition-colors">Solutions</span>
          <span className="hover:text-text-main cursor-pointer transition-colors">Pricing</span>
          <span className="text-text-main font-semibold cursor-pointer">Login</span>
        </div>
      </nav>

      {/* Main Content - Split Layout */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[440px_1fr] bg-border gap-[1px]">
        {/* Left Pane - Hero */}
        <section className="bg-bg p-12 flex flex-col justify-center">
          <motion.div 
            {...fadeIn}
            className="text-[11px] text-accent font-bold uppercase tracking-widest mb-4"
          >
            Now in Beta 2.0
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold leading-[1.1] mb-6 tracking-[-1.5px]"
          >
            Find customers. Automatically.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base leading-relaxed text-text-dim mb-8"
          >
            Sautra is an agentic voice-first platform designed to automate customer interactions and business workflows for small businesses across Africa
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <button className="btn-primary w-full sm:w-auto">
              Get More Customers →
            </button>
            <div className="mt-6 text-xs text-text-dim">
              ★ Rated 4.9/5 by 200+ SMEs
            </div>
          </motion.div>
        </section>

        {/* Right Pane - Comparison & Features */}
        <section className="bg-bg p-12 grid grid-rows-[auto_1fr_auto] gap-8">
          {/* Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div 
              {...fadeIn}
              className="comp-box bg-red-500/5 border-red-500/20"
            >
              <span className="text-[10px] uppercase tracking-widest font-bold text-red-500 mb-3 block">The Old Way</span>
              <div className="space-y-2">
                {[
                  "Missed calls & messages",
                  "Slow response times",
                  "Expensive sales teams"
                ].map((item, i) => (
                  <div key={i} className="text-sm text-text-dim flex items-center gap-2">
                    <X className="w-3.5 h-3.5 text-red-500" /> {item}
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              {...fadeIn}
              className="comp-box bg-emerald-500/5 border-emerald-500/20"
            >
              <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-500 mb-3 block">The Sautra Way</span>
              <div className="space-y-2">
                {[
                  "Instant AI callbacks",
                  "24/7 Automated follow-ups",
                  "Zero headcount needed"
                ].map((item, i) => (
                  <div key={i} className="text-sm text-text-dim flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500" /> {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { 
                icon: PhoneCall, 
                title: "Sautra Voice", 
                desc: "AI calls your leads instantly and speaks with human-like intelligence." 
              },
              { 
                icon: MessageSquare, 
                title: "Sautra Reach", 
                desc: "Automated WhatsApp + SMS nurturing that stays top of mind." 
              },
              { 
                icon: RefreshCw, 
                title: "Smart Follow-ups", 
                desc: "Never lose a lead again — Sautra persists until they respond." 
              },
              { 
                icon: BarChart3, 
                title: "Lead Tracking", 
                desc: "Visual dashboard to see who is ready to buy right now." 
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="feature-card"
              >
                <h3 className="text-[15px] font-semibold mb-2 flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-accent" /> {feature.title}
                </h3>
                <p className="text-sm text-text-dim leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Value Bar */}
          <motion.div 
            {...fadeIn}
            className="value-bar"
          >
            <div className="text-lg font-semibold">Turn missed leads into revenue.</div>
            <button className="text-accent font-semibold text-sm hover:underline">
              Start Free Trial →
            </button>
          </motion.div>
        </section>
      </main>

      {/* Footer CTA */}
      <footer className="text-[12px] text-text-dim uppercase tracking-[2px] text-center py-4 border-t border-border">
        Let Sautra bring you customers 24/7 — Trusted by Modern SMEs Globally
      </footer>
    </div>
  );
}
