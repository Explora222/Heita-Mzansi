import { useState } from 'react';
import { Check, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

const tiers = [
  {
    name: 'Mobile',
    price: 'R49',
    period: '/month',
    features: ['Good video quality in SD (480p)', 'Watch on mobile phone or tablet', '1 supported device at a time', 'Ad-free streaming'],
    color: 'bg-zinc-800',
    savings: ''
  },
  {
    name: 'Standard',
    price: 'R159',
    period: '/month',
    features: ['Great video quality in Full HD (1080p)', 'Watch on any device', '2 supported devices at a time', 'Ad-free streaming', 'Downloads available'],
    color: 'bg-zinc-800',
    popular: true,
    savings: 'Most Popular'
  },
  {
    name: 'Premium',
    price: 'R199',
    period: '/month',
    features: ['Best video quality in Ultra HD (4K) and HDR', 'Watch on any device', '4 supported devices at a time', 'Ad-free streaming', 'Downloads available', 'Spatial audio'],
    color: 'bg-gradient-to-br from-[#4ade80] to-green-600',
    savings: 'Best Value'
  }
];

const faqs = [
  {
    question: 'Can I cancel anytime?',
    answer: 'Yes! You can cancel your subscription at any time with no cancellation fees. Your account will remain active until the end of your billing period.'
  },
  {
    question: 'Is there a free trial?',
    answer: 'Yes! All new subscribers get a 7-day free trial. You can explore all features and content before committing to a paid plan.'
  },
  {
    question: 'Can I change my plan later?',
    answer: 'Absolutely! You can upgrade or downgrade your plan at any time from your account settings. Changes take effect immediately.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, MasterCard), debit cards, and EFT. Payment is processed securely through our payment provider.'
  },
  {
    question: 'How many devices can I use?',
    answer: 'Mobile: 1 device, Standard: 2 devices simultaneously, Premium: 4 devices simultaneously. You can register unlimited devices on your account.'
  },
  {
    question: 'Do you offer student discounts?',
    answer: 'Yes! Students with a valid .edu email address get 20% off any plan. Contact our support team to verify your student status.'
  }
];

export default function Subscription() {
  const { user, subscriptionTier } = useAuth();
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubscribe = async (tierName: string) => {
    if (!user) return;
    setLoading(true);
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, { subscriptionTier: tierName });
      alert(`Successfully subscribed to ${tierName} plan!`);
      window.location.reload();
    } catch (error) {
      console.error('Error updating subscription:', error);
      alert('Failed to update subscription.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-black pt-24 pb-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 bg-[#4ade80]/10 border border-[#4ade80]/30 px-4 py-2 rounded-full mb-6">
            <span className="text-[#4ade80] text-xs font-bold uppercase tracking-wider">
              7-Day Free Trial
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Choose Your Perfect Plan
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 mb-4">
            Unlock unlimited access to world-class entertainment.
          </p>
          <p className="text-sm text-gray-500">
            All plans include a 7-day free trial • No credit card required
          </p>
        </motion.div>
      </div>

      {/* Pricing Tiers */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {tiers.map((tier, index) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative rounded-2xl p-6 sm:p-8 flex flex-col ${tier.color} border ${tier.popular ? 'border-[#4ade80] shadow-2xl shadow-[#4ade80]/20' : 'border-white/10'} transition-all hover:-translate-y-2`}
          >
            {/* Popular Badge */}
            {tier.savings && (
              <div className={`absolute -top-4 left-1/2 -translate-x-1/2 ${tier.popular ? 'bg-[#4ade80]' : 'bg-white'} text-black text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full whitespace-nowrap`}>
                {tier.savings}
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{tier.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl font-black text-white">{tier.price}</span>
                <span className="text-gray-400">{tier.period}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">Billed monthly</p>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {tier.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#4ade80] shrink-0 mt-0.5" />
                  <span className="text-sm leading-tight">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleSubscribe(tier.name)}
              disabled={loading || subscriptionTier === tier.name}
              className={`w-full py-3 sm:py-4 rounded-lg font-bold transition-all ${
                subscriptionTier === tier.name
                  ? 'bg-white/10 text-white cursor-not-allowed'
                  : tier.popular
                  ? 'bg-[#4ade80] hover:bg-[#22c55e] text-black hover:scale-105'
                  : 'bg-white hover:bg-gray-100 text-black hover:scale-105'
              }`}
            >
              {subscriptionTier === tier.name ? 'Current Plan' : 'Start Free Trial'}
            </button>
          </motion.div>
        ))}
      </div>

      {/* Features Comparison */}
      <div className="max-w-4xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">What's Included in All Plans</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '📱', title: 'Mobile App', desc: 'iOS & Android' },
              { icon: '🎬', title: 'Exclusive Content', desc: 'SA & International' },
              { icon: '🔒', title: 'Ad-Free', desc: 'Uninterrupted viewing' },
              { icon: '💳', title: 'No Commitment', desc: 'Cancel anytime' }
            ].map((item) => (
              <div key={item.title} className="text-center p-4 rounded-xl bg-white/5">
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="text-white font-bold text-sm">{item.title}</div>
                <div className="text-gray-500 text-xs">{item.desc}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-black text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400">
            Everything you need to know about Heita Mzansi subscriptions.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                <HelpCircle className={`w-5 h-5 text-[#4ade80] shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-5 pb-5 text-gray-400 text-sm leading-relaxed"
                >
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Money Back Guarantee */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto mt-16 text-center"
      >
        <div className="bg-gradient-to-r from-[#4ade80]/10 to-green-600/10 border border-[#4ade80]/30 rounded-2xl p-6">
          <p className="text-[#4ade80] font-bold text-sm uppercase tracking-wider mb-2">
            30-Day Money-Back Guarantee
          </p>
          <p className="text-gray-300 text-sm">
            Not satisfied? Get a full refund within 30 days, no questions asked. 
            We're confident you'll love Heita Mzansi.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
