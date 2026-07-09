import React from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { Check, Sparkles } from 'lucide-react';

export const PricingPage: React.FC = () => {
  const { country, setCountry, addXP, triggerNotification } = useKidVerse();

  const isUSA = country === 'USA';

  const plans = [
    {
      name: 'Starter Sprout',
      badge: 'POPULAR FREE',
      price: isUSA ? '$0' : '₹0',
      period: 'forever free',
      desc: 'Perfect introduction to magical custom AI education engines.',
      features: [
        '3 Custom AI Stories per day',
        'Basic Block Coding Modules',
        'Standard Math & Memory Arcades',
        'Basic Parent Reports access',
        'Ad-Free guarantee'
      ],
      buttonText: 'Current Active Tier',
      popular: false,
      buttonColor: 'bg-slate-100 text-slate-700 hover:bg-slate-200'
    },
    {
      name: 'Magic Plus 🦄',
      badge: 'BEST VALUE',
      price: isUSA ? '$7.99' : '₹399',
      period: 'per month',
      desc: 'Unlock infinite creative expression channels for avid fast readers.',
      features: [
        'Unlimited AI Story Generations',
        'Full HTML Playground Access',
        'Multiplayer High-FPS Arcade Mode',
        'Voice Narration audio downloads',
        'Printable keepsakes badges',
        'Priority AI safety guardrails'
      ],
      buttonText: 'Upgrade Magic Plus ✨',
      popular: true,
      buttonColor: 'bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-white shadow-md hover:opacity-95'
    },
    {
      name: 'Supercharger Star',
      badge: 'FAMILY PACK',
      price: isUSA ? '$14.99' : '₹799',
      period: 'per month',
      desc: 'Ideal for siblings or classroom micro-schools requiring multi-profiles.',
      features: [
        'Everything in Magic Plus plan',
        'Up to 4 custom Child Profiles',
        'Direct human educator review portal',
        'Custom assignment scheduler logic',
        'Stripe Secure Billing framework'
      ],
      buttonText: 'Start Supercharger 🚀',
      popular: false,
      buttonColor: 'bg-slate-900 text-white hover:bg-slate-800'
    }
  ];

  const handleSubscribe = (planName: string) => {
    if (planName.includes('Starter')) {
      triggerNotification('You are already registered on the Starter tier! Let\'s learn!');
      return;
    }
    addXP(150, `Subscribed to premium mock plan: ${planName}!`);
    triggerNotification(`💎 Activated ${planName} demo state! Unlimited stories enabled.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>TRANSPARENT REGIONAL PRICING</span>
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-800 font-['Fredoka']">
          Invest in Your Child's Brain
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 font-medium">
          Choose a plan perfectly adapted for target global standard audiences. Switch billing currency below instantly:
        </p>

        <div className="pt-2 flex items-center justify-center gap-3">
          <button
            onClick={() => setCountry('USA')}
            className={`px-5 py-2 rounded-xl text-xs font-black transition-all border-2 ${
              isUSA 
                ? 'bg-blue-600 text-white border-blue-700 shadow-xs scale-105' 
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            🇺🇸 United States (USD $)
          </button>
          <button
            onClick={() => setCountry('India')}
            className={`px-5 py-2 rounded-xl text-xs font-black transition-all border-2 ${
              !isUSA 
                ? 'bg-orange-600 text-white border-orange-700 shadow-xs scale-105' 
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            🇮🇳 India Regional (INR ₹)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
        {plans.map((p, idx) => (
          <div
            key={idx}
            className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative border-4 ${
              p.popular 
                ? 'bg-white border-orange-400 shadow-xl scale-102 ring-4 ring-orange-100' 
                : 'bg-white border-slate-100 hover:border-slate-300 shadow-xs'
            }`}
          >
            {p.popular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-sm">
                {p.badge}
              </span>
            )}

            <div>
              <div className="text-center pb-6 border-b-2 border-slate-100">
                <span className="text-[10px] font-black text-slate-400 block uppercase tracking-widest mb-1">
                  {!p.popular && p.badge}
                </span>
                <h3 className="text-xl font-black text-slate-800 font-['Fredoka'] mb-2">{p.name}</h3>
                
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-black text-slate-900 tracking-tight font-['Fredoka']">{p.price}</span>
                  <span className="text-xs text-slate-400 font-bold">/{p.period}</span>
                </div>
                
                <p className="text-xs text-slate-500 font-medium mt-3 leading-relaxed">
                  {p.desc}
                </p>
              </div>

              <div className="pt-6 space-y-3">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Included parameters:</p>
                {p.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-700 font-bold">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-slate-50">
              <button
                onClick={() => handleSubscribe(p.name)}
                className={`w-full py-3.5 rounded-xl font-black text-xs transition-all uppercase tracking-wider ${p.buttonColor}`}
              >
                {p.buttonText}
              </button>
              <p className="text-[9px] text-slate-400 text-center mt-2">
                Cancel anytime. Encrypted connection.
              </p>
            </div>

          </div>
        ))}
      </div>

      <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border-2 border-slate-200/80 max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <h3 className="text-lg font-black text-slate-800 font-['Fredoka']">Got Questions? Premium Assurance</h3>
          <p className="text-xs text-slate-500 font-medium">Simple parent review guidelines</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="space-y-1">
            <h4 className="font-bold text-slate-800">Is there any third-party app advertising?</h4>
            <p className="text-slate-600 font-medium leading-relaxed">Absolutely zero. KidVerse AI operates entirely independently without embedded promotional popups to preserve focused brain development states.</p>
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-slate-800">How do multi-region subscriptions work?</h4>
            <p className="text-slate-600 font-medium leading-relaxed">Payments scale dynamically. Indian families process via trusted UPI/Cards while USA transactions flow cleanly through integrated Stripe network checkouts.</p>
          </div>
        </div>
      </div>

    </div>
  );
};
