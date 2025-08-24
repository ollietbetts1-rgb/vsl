import React, { useMemo, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Trophy, Target, CheckCircle, AlertCircle, Clock, Users, TrendingUp, Award, Star, Zap, Shield, Heart, Sparkles, BookOpen, Timer, DollarSign, ChevronRight, Play, Video, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

// Enhanced helper components for better visuals
function Pill({ tone = "neutral", children }: { tone?: "good" | "warn" | "bad" | "neutral" | "premium"; children: React.ReactNode }) {
  const map: Record<string, string> = {
    good: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30",
    warn: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30",
    bad: "bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/30",
    neutral: "bg-zinc-700/30 text-zinc-200 ring-1 ring-zinc-600/50",
    premium: "bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-300 ring-1 ring-yellow-400/40 font-semibold",
  };
  return (
    <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${map[tone]}`}>{children}</span>
  );
}

function SlideWithSteps({ steps }: { steps: React.ReactNode[] }) {
  const [currentStep, setCurrentStep] = useState(0);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && currentStep < steps.length - 1) {
        e.stopPropagation();
        setCurrentStep(currentStep + 1);
      } else if (e.key === "ArrowLeft" && currentStep > 0) {
        e.stopPropagation();
        setCurrentStep(currentStep - 1);
      }
    };
    
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [currentStep, steps.length]);
  
  useEffect(() => {
    setCurrentStep(0);
  }, [steps]);
  
  return (
    <div key={currentStep}>
      {steps[currentStep]}
    </div>
  );
}

function SlideCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      key="card"
      initial={{ opacity: 0, y: 20, scale: 0.995 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.995 }}
      transition={{ duration: 0.2 }}
      className="mx-auto w-full max-w-5xl rounded-2xl bg-zinc-900/60 ring-1 ring-white/10 shadow-2xl p-8 md:p-10 backdrop-blur"
    >
      {children}
    </motion.div>
  );
}

function H({ k, title, subtitle }: { k: string; title: string | React.ReactNode; subtitle?: string }) {
  return (
    <div className="mb-6">
      {title && (
        <h1 className="text-2xl md:text-4xl font-semibold text-white leading-tight">
          {typeof title === 'string' ? <span dangerouslySetInnerHTML={{ __html: title }} /> : title}
        </h1>
      )}
      {subtitle ? (
        <p className="mt-2 text-zinc-300 text-base md:text-lg">{subtitle}</p>
      ) : null}
    </div>
  );
}

function List({ items, className = "" }: { items: React.ReactNode[]; className?: string }) {
  return (
    <ul className={`grid gap-3 md:gap-4 ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="text-zinc-200 text-base md:text-lg leading-relaxed flex items-start">
          <CheckCircle className="text-emerald-400 w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

// Enhanced Testimonial Component
function TestimonialCard({ name, achievement, quote, rating = 5 }: { name: string; achievement: string; quote: string; rating?: number }) {
  return (
    <div className="bg-zinc-800/50 rounded-xl p-6 border border-zinc-700/50">
      <div className="flex mb-3">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
        ))}
      </div>
      <p className="text-zinc-300 mb-4 italic">"{quote}"</p>
      <div className="border-t border-zinc-700/50 pt-3">
        <p className="text-white font-semibold">{name}</p>
        <p className="text-emerald-400 text-sm">{achievement}</p>
      </div>
    </div>
  );
}

// Slide data
interface Slide { id: string; section: string; title: string; subtitle?: string; content: React.ReactNode; }

const slides: Slide[] = [
  // Enhanced Title Slide with compelling headline
  {
    id: "title",
    section: "Welcome",
    title: "",
    content: (
      <div className="space-y-8">
        <div className="text-center">
          <div className="mb-4">
            <Pill tone="premium">⚡ LIMITED TIME OFFER</Pill>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
            Discover The <span className="bg-gradient-to-r from-yellow-300 to-amber-400 text-black px-2 py-1 rounded">SECRET METHOD</span> That Took Me From Complete Beginner to 
            <span className="text-emerald-400"> Championship Fighter</span> in Just 2 Years
          </h1>
          <p className="text-white text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            While 97% of beginners are still struggling with basic technique after 12 months...
          </p>
          <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4 max-w-2xl mx-auto">
            <p className="text-red-300 text-lg font-semibold">
              ⚠️ If you've ever walked out of training thinking "I should be way better than this by now" - this is for you
            </p>
          </div>
        </div>
        
        {/* Enhanced Method Comparison Chart */}
        <div className="mt-8 p-8 bg-gradient-to-b from-zinc-900 to-zinc-950 rounded-xl border border-zinc-700/30 shadow-2xl">
          <h3 className="text-white text-xl font-bold text-center mb-2 tracking-wide">The 4 Ways to Learn Boxing in 2025</h3>
          <p className="text-zinc-400 text-center mb-8">Which one will get YOU results the fastest?</p>
          
          <div className="relative">
            <div className="absolute inset-0 opacity-10">
              <div className="h-full flex flex-col justify-between">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-px bg-zinc-600"></div>
                ))}
              </div>
            </div>
            
            <div className="relative grid grid-cols-4 gap-6 px-4">
              {[
                { name: "YouTube", score: "2/10", height: "h-8", color: "red", label: "Free but Broken" },
                { name: "Local Gym", score: "5/10", height: "h-20", color: "amber", label: "Hit or Miss" },
                { name: "Personal Trainer", score: "6/10", height: "h-24", color: "blue", label: "Expensive" },
                { name: "???", score: "9/10", height: "h-36", color: "emerald", label: "The Secret", special: true }
              ].map((method, i) => (
                <div key={i} className="text-center">
                  <div className="h-40 flex items-end justify-center mb-3">
                    <div className={`w-16 ${method.height} bg-gradient-to-t from-${method.color}-700 to-${method.color}-500 rounded-t shadow-lg border-b-2 border-${method.color}-400 ${method.special ? 'animate-pulse' : ''}`}></div>
                  </div>
                  <div className={`p-3 ${method.special ? 'bg-emerald-900/30 border-emerald-500/40 shadow-lg' : 'bg-zinc-800/50 border-zinc-700/30'} rounded-lg border`}>
                    <div className="text-sm text-zinc-400 font-medium">{method.label}</div>
                    <div className={`text-xl font-bold text-${method.color}-400 mt-1`}>{method.score}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  },

  // Enhanced Hook with Personal Story
  {
    id: "personal-story",
    section: "My Story",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="story" title="From Zero to Champion: My Boxing Journey" />
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <img 
              src="https://media.oracleboxing.com/Website/ob_medal.jpg" 
              alt="Championship Medal"
              className="rounded-xl shadow-2xl w-full h-64 object-cover"
            />
            <p className="text-center text-zinc-400 text-sm">Regional Championship Gold Medal</p>
          </div>
          <div className="space-y-4">
            <img 
              src="https://media.oracleboxing.com/Website/ob_fight.jpg" 
              alt="In the Ring"
              className="rounded-xl shadow-2xl w-full h-64 object-cover"
            />
            <p className="text-center text-zinc-400 text-sm">30+ Amateur Fights</p>
          </div>
        </div>
        
        <div className="bg-zinc-800/50 rounded-xl p-6 border border-zinc-700/50">
          <p className="text-xl text-white leading-relaxed mb-4">
            Three years ago, I couldn't even throw a proper jab. I was that awkward guy in the gym everyone tried to avoid sparring with - not because I was good, but because I was so bad it was dangerous.
          </p>
          <p className="text-lg text-zinc-300 leading-relaxed">
            I tried everything: YouTube tutorials, expensive personal trainers, different gyms... Nothing worked. Until I discovered a training method that changed everything. In just 24 months, I went from complete beginner to competing at national level.
          </p>
        </div>
        
        <div className="text-center">
          <p className="text-2xl text-emerald-400 font-bold">Now I'm sharing this exact method with you...</p>
        </div>
      </div>
    ),
  },

  // Enhanced Credibility Section
  {
    id: "credibility",
    section: "Proof",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="cred" title="Why You Should Listen to Me" subtitle="The numbers don't lie..." />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Trophy, stat: "30+", label: "Amateur Fights" },
            { icon: Users, stat: "400K+", label: "Followers Cross-Platform" },
            { icon: Award, stat: "300+", label: "Students Coached" },
            { icon: Target, stat: "2 Years", label: "To Championship Level" }
          ].map((item, i) => (
            <div key={i} className="bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl p-6 border border-zinc-700/50 text-center">
              <item.icon className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
              <p className="text-3xl font-bold text-white">{item.stat}</p>
              <p className="text-zinc-400 text-sm mt-1">{item.label}</p>
            </div>
          ))}
        </div>
        
        <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-6">
          <h3 className="text-xl font-bold text-emerald-400 mb-4 flex items-center">
            <Shield className="w-6 h-6 mr-2" />
            My Coach's Legacy
          </h3>
          <ul className="space-y-2 text-zinc-300">
            <li className="flex items-start">
              <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 mt-0.5" />
              <span>70+ professional fights under his belt</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 mt-0.5" />
              <span>Trained multiple national champions from scratch</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 mt-0.5" />
              <span>Uses first principles approach - everything has a reason</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 mt-0.5" />
              <span>His methods form the foundation of our training system</span>
            </li>
          </ul>
        </div>

        <div className="text-center">
          <p className="text-lg text-zinc-300">
            We live, breathe, and eat boxing. Training all day, coaching at our gym, and preparing for the 
            <span className="text-emerald-400 font-bold"> National Championships in March 2025</span>
          </p>
        </div>
      </div>
    ),
  },

  // What You'll Discover Section
  {
    id: "what-youll-discover",
    section: "Discovery",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="discover" title="What You'll Discover in This Presentation" subtitle="The insider secrets nobody talks about..." />
        
        <div className="space-y-4">
          {[
            {
              icon: Zap,
              title: "The 'Film Study Method'",
              desc: "How world champion Oleksandr Usyk dedicates 4 hours weekly to video analysis - and how you can use this same technique"
            },
            {
              icon: Target,
              title: "The 7-Category Scorecard System",
              desc: "My proprietary framework for evaluating any training method - so you never waste time again"
            },
            {
              icon: TrendingUp,
              title: "The 10X Acceleration Formula",
              desc: "How to progress 10 times faster than anyone else in your gym (without training more hours)"
            },
            {
              icon: MessageCircle,
              title: "The 24/7 Feedback Loop",
              desc: "Get professional coaching feedback anytime, anywhere - even at 2 AM"
            },
            {
              icon: BookOpen,
              title: "The First Principles Approach",
              desc: "Why everything in boxing has a reason - and how understanding 'why' accelerates your learning"
            }
          ].map((item, i) => (
            <div key={i} className="flex items-start bg-zinc-800/30 rounded-xl p-5 border border-zinc-700/30 hover:border-emerald-500/30 transition-colors">
              <item.icon className="w-8 h-8 text-emerald-400 mr-4 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-zinc-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // Myth-Busting Section
  {
    id: "myths",
    section: "Truth",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="myths" title="Let's Bust Some Boxing Myths" subtitle="What they don't want you to know..." />
        
        <div className="space-y-6">
          {[
            {
              myth: "You need natural talent to be good at boxing",
              truth: "Boxing is 90% technique and practice. I had ZERO athletic background and still made it to championships.",
              icon: "🧬"
            },
            {
              myth: "You have to train 6 days a week to improve",
              truth: "Quality beats quantity. 3 focused sessions with proper feedback beats 6 random gym sessions.",
              icon: "⏰"
            },
            {
              myth: "You need expensive equipment to start",
              truth: "You can master fundamentals with just shadowboxing. Equipment comes later.",
              icon: "💰"
            },
            {
              myth: "Online training doesn't work for boxing",
              truth: "With modern technology and the right system, online coaching is MORE effective than in-person.",
              icon: "💻"
            },
            {
              myth: "It takes years to get good",
              truth: "With the right method, you can be competition-ready in 6-12 months.",
              icon: "📈"
            }
          ].map((item, i) => (
            <div key={i} className="bg-zinc-800/50 rounded-xl p-6 border border-zinc-700/50">
              <div className="flex items-start mb-3">
                <span className="text-3xl mr-4">{item.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <span className="text-red-400 font-bold mr-2">MYTH:</span>
                    <span className="text-zinc-300 line-through">{item.myth}</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-emerald-400 font-bold mr-2">TRUTH:</span>
                    <span className="text-white">{item.truth}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // Introduction to Methods Analysis
  {
    id: "methods-intro",
    section: "Analysis",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="methods" title="The 4 Ways to Learn Boxing" subtitle="Let's analyze each one scientifically..." />
        
        <div className="bg-zinc-800/50 rounded-xl p-6 border border-zinc-700/50">
          <h3 className="text-xl font-bold text-white mb-4">Our Scientific Scorecard System</h3>
          <p className="text-zinc-300 mb-4">
            I've tested every method personally and rated them across 7 critical categories:
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            {[
              "📚 Quality of Information",
              "💬 Feedback & Correction",
              "⏱️ Time Efficiency",
              "💵 Cost Effectiveness",
              "🎯 Personalization",
              "👥 Community Support",
              "🥊 Sparring Integration"
            ].map((cat, i) => (
              <div key={i} className="flex items-center text-zinc-300">
                <span className="mr-2">{cat}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center bg-gradient-to-r from-emerald-900/20 to-blue-900/20 rounded-xl p-6 border border-emerald-500/30">
          <p className="text-xl text-white mb-2">
            I'm about to show you exactly why most people fail...
          </p>
          <p className="text-lg text-emerald-400">
            And reveal the one method that changes everything
          </p>
        </div>
      </div>
    ),
  },

  // Method 1: YouTube (Enhanced with personal story)
  {
    id: "youtube-method",
    section: "Method 1",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Step 1: Introduction
        <div className="space-y-8">
          <H k="yt1" title="Method 1: YouTube Videos" subtitle="The free option everyone tries first..." />
          
          <div className="bg-zinc-800/50 rounded-xl p-6 border border-zinc-700/50">
            <h3 className="text-xl font-bold text-white mb-4">My YouTube Journey</h3>
            <p className="text-zinc-300 leading-relaxed">
              I spent my first 6 months watching every boxing channel imaginable. Tony Jeffries, FightTips, Precision Striking... 
              I had a playlist with 200+ videos. I practiced in my garage for hours every day.
            </p>
            <p className="text-zinc-300 leading-relaxed mt-3">
              Then I went to my first sparring session... and got absolutely destroyed. Everything I "learned" fell apart under pressure.
            </p>
          </div>
          
          <div className="bg-amber-900/20 border border-amber-500/30 rounded-xl p-6">
            <h3 className="text-amber-400 font-bold mb-3">The YouTube Trap</h3>
            <p className="text-zinc-300">
              You watch a video → Try to copy the technique → Think you've got it → But you're actually building bad habits
            </p>
          </div>
        </div>,
        
        // Step 2: Scorecard
        <div className="space-y-8">
          <H k="yt2" title="YouTube Scorecard" subtitle="Let's break down why it doesn't work..." />
          
          <div className="space-y-4">
            {[
              { category: "Quality of Information", score: "8/10", tone: "good", comment: "Amazing free content from world champions" },
              { category: "Feedback & Correction", score: "0/10", tone: "bad", comment: "ZERO feedback - you don't know what you're doing wrong" },
              { category: "Time Efficiency", score: "2/10", tone: "bad", comment: "Hours of searching for the right video" },
              { category: "Cost Effectiveness", score: "10/10", tone: "good", comment: "Completely free - can't beat that!" },
              { category: "Personalization", score: "0/10", tone: "bad", comment: "Generic advice for millions of viewers" },
              { category: "Community Support", score: "3/10", tone: "bad", comment: "Comments section isn't real community" },
              { category: "Sparring Integration", score: "0/10", tone: "bad", comment: "No way to practice with others" }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between bg-zinc-800/30 rounded-lg p-4 border border-zinc-700/30">
                <span className="text-zinc-300 font-medium">{item.category}</span>
                <div className="flex items-center gap-3">
                  <span className="text-zinc-400 text-sm">{item.comment}</span>
                  <Pill tone={item.tone as any}>{item.score}</Pill>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <div className="inline-block bg-red-900/30 rounded-xl px-6 py-3 border border-red-500/40">
              <p className="text-2xl font-bold text-red-400">Overall: 2/10</p>
              <p className="text-zinc-400 text-sm mt-1">Good for ideas, terrible for learning</p>
            </div>
          </div>
        </div>
      ]}/>
    ),
  },

  // Method 2: Local Gym (Enhanced)
  {
    id: "gym-method",
    section: "Method 2",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Step 1: Introduction
        <div className="space-y-8">
          <H k="gym1" title="Method 2: Local Boxing Gym" subtitle="The traditional route..." />
          
          <div className="bg-zinc-800/50 rounded-xl p-6 border border-zinc-700/50">
            <h3 className="text-xl font-bold text-white mb-4">My Gym Experience</h3>
            <p className="text-zinc-300 leading-relaxed">
              I joined my local boxing gym with high hopes. £60/month, seemed reasonable. The coach had 30 people to manage. 
              In a 2-hour session, I got maybe 2 minutes of actual coaching attention.
            </p>
            <p className="text-zinc-300 leading-relaxed mt-3">
              The worst part? The coach kept teaching "his way" which contradicted what I'd seen pros do. When I asked why, 
              he said "Just do it, don't ask questions." No explanation, no reasoning.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-4">
              <h4 className="text-emerald-400 font-bold mb-2">The Good</h4>
              <ul className="text-zinc-300 space-y-1 text-sm">
                <li>• Real equipment</li>
                <li>• Sparring partners</li>
                <li>• Group motivation</li>
              </ul>
            </div>
            <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4">
              <h4 className="text-red-400 font-bold mb-2">The Bad</h4>
              <ul className="text-zinc-300 space-y-1 text-sm">
                <li>• 30:1 student ratio</li>
                <li>• Outdated techniques</li>
                <li>• No individual attention</li>
              </ul>
            </div>
          </div>
        </div>,
        
        // Step 2: Scorecard
        <div className="space-y-8">
          <H k="gym2" title="Local Gym Scorecard" subtitle="Better than YouTube, but still problematic..." />
          
          <div className="space-y-4">
            {[
              { category: "Quality of Information", score: "6/10", tone: "warn", comment: "Varies wildly by coach quality" },
              { category: "Feedback & Correction", score: "4/10", tone: "warn", comment: "2 minutes of attention per session" },
              { category: "Time Efficiency", score: "3/10", tone: "bad", comment: "2-hour sessions, 10 minutes actual learning" },
              { category: "Cost Effectiveness", score: "5/10", tone: "warn", comment: "£60-100/month for minimal coaching" },
              { category: "Personalization", score: "2/10", tone: "bad", comment: "One-size-fits-all group classes" },
              { category: "Community Support", score: "7/10", tone: "good", comment: "Great training partners and atmosphere" },
              { category: "Sparring Integration", score: "9/10", tone: "good", comment: "Regular sparring opportunities" }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between bg-zinc-800/30 rounded-lg p-4 border border-zinc-700/30">
                <span className="text-zinc-300 font-medium">{item.category}</span>
                <div className="flex items-center gap-3">
                  <span className="text-zinc-400 text-sm">{item.comment}</span>
                  <Pill tone={item.tone as any}>{item.score}</Pill>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <div className="inline-block bg-amber-900/30 rounded-xl px-6 py-3 border border-amber-500/40">
              <p className="text-2xl font-bold text-amber-400">Overall: 5/10</p>
              <p className="text-zinc-400 text-sm mt-1">Good for sparring, poor for technique</p>
            </div>
          </div>
        </div>
      ]}/>
    ),
  },

  // Method 3: Personal Training (Enhanced)
  {
    id: "pt-method",
    section: "Method 3",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Step 1: Introduction
        <div className="space-y-8">
          <H k="pt1" title="Method 3: Personal Training" subtitle="The premium option..." />
          
          <div className="bg-zinc-800/50 rounded-xl p-6 border border-zinc-700/50">
            <h3 className="text-xl font-bold text-white mb-4">My £2,400 Mistake</h3>
            <p className="text-zinc-300 leading-relaxed">
              I hired a "boxing specialist" PT for £60/hour. Twice a week for 3 months. That's £2,400.
              He was a great motivator, knew his stuff, gave me full attention...
            </p>
            <p className="text-zinc-300 leading-relaxed mt-3">
              But between sessions? Nothing. No way to practice correctly. No feedback on homework. 
              By the time the next session came, I'd already built bad habits he had to correct again.
            </p>
          </div>
          
          <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-6">
            <h3 className="text-blue-400 font-bold mb-3">The Personal Training Paradox</h3>
            <p className="text-zinc-300">
              Great coaching for 2 hours a week... but boxing requires daily practice. 
              What about the other 166 hours?
            </p>
          </div>
        </div>,
        
        // Step 2: Scorecard
        <div className="space-y-8">
          <H k="pt2" title="Personal Training Scorecard" subtitle="Quality coaching, but at what cost?" />
          
          <div className="space-y-4">
            {[
              { category: "Quality of Information", score: "9/10", tone: "good", comment: "Expert knowledge and teaching" },
              { category: "Feedback & Correction", score: "8/10", tone: "good", comment: "Excellent during sessions only" },
              { category: "Time Efficiency", score: "7/10", tone: "good", comment: "Focused 1-on-1 learning" },
              { category: "Cost Effectiveness", score: "1/10", tone: "bad", comment: "£60-100 per hour!" },
              { category: "Personalization", score: "10/10", tone: "good", comment: "Completely tailored to you" },
              { category: "Community Support", score: "0/10", tone: "bad", comment: "Just you and the trainer" },
              { category: "Sparring Integration", score: "3/10", tone: "bad", comment: "Limited to light technical work" }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between bg-zinc-800/30 rounded-lg p-4 border border-zinc-700/30">
                <span className="text-zinc-300 font-medium">{item.category}</span>
                <div className="flex items-center gap-3">
                  <span className="text-zinc-400 text-sm">{item.comment}</span>
                  <Pill tone={item.tone as any}>{item.score}</Pill>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <div className="inline-block bg-blue-900/30 rounded-xl px-6 py-3 border border-blue-500/40">
              <p className="text-2xl font-bold text-blue-400">Overall: 6/10</p>
              <p className="text-zinc-400 text-sm mt-1">Great if you're rich, impractical for most</p>
            </div>
          </div>
        </div>
      ]}/>
    ),
  },

  // Method 4: The Big Reveal - Online Coaching
  {
    id: "online-reveal",
    section: "The Secret",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Step 1: The Mystery Build-up
        <div className="space-y-8">
          <H k="reveal1" title={
            <span>Method 4: <span className="text-emerald-400 animate-pulse">???</span></span>
          } subtitle="The game-changer nobody's talking about..." />
          
          <div className="text-center space-y-6">
            <div className="text-6xl animate-bounce">🤔</div>
            
            <div className="bg-gradient-to-r from-emerald-900/30 to-blue-900/30 rounded-xl p-8 border border-emerald-500/50">
              <p className="text-2xl text-white mb-4">
                What if I told you there's a method that:
              </p>
              <ul className="space-y-3 text-left max-w-2xl mx-auto">
                <li className="flex items-center text-zinc-300">
                  <CheckCircle className="w-6 h-6 text-emerald-400 mr-3" />
                  Gives you 24/7 access to professional coaching
                </li>
                <li className="flex items-center text-zinc-300">
                  <CheckCircle className="w-6 h-6 text-emerald-400 mr-3" />
                  Costs less than a gym membership
                </li>
                <li className="flex items-center text-zinc-300">
                  <CheckCircle className="w-6 h-6 text-emerald-400 mr-3" />
                  Gets you personalized feedback on every session
                </li>
                <li className="flex items-center text-zinc-300">
                  <CheckCircle className="w-6 h-6 text-emerald-400 mr-3" />
                  Has produced more success stories in 2 years than most gyms in 10
                </li>
              </ul>
            </div>
            
            <p className="text-xl text-emerald-400 font-bold">
              This is the exact method I used to go from beginner to champion...
            </p>
          </div>
        </div>,
        
        // Step 2: The Reveal
        <div className="space-y-8">
          <H k="reveal2" title={
            <span>Method 4: <span className="text-emerald-400">Online Video Coaching</span></span>
          } subtitle="The future of boxing training is here..." />
          
          <div className="bg-zinc-800/50 rounded-xl p-6 border border-zinc-700/50">
            <h3 className="text-xl font-bold text-white mb-4">My Discovery</h3>
            <p className="text-zinc-300 leading-relaxed">
              After struggling for months, I started recording myself and watching it back with my coach's advice in mind. 
              That's when everything clicked. I could SEE my mistakes. I could compare myself to pros frame by frame.
            </p>
            <p className="text-zinc-300 leading-relaxed mt-3">
              Then I thought: "What if a coach could review my videos and tell me exactly what to fix?" 
              That simple idea changed everything. Within weeks, I was improving faster than ever.
            </p>
          </div>
          
          <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-6">
            <h3 className="text-emerald-400 font-bold mb-3 flex items-center">
              <Sparkles className="w-6 h-6 mr-2" />
              Why This Is Revolutionary
            </h3>
            <p className="text-zinc-300 mb-4">
              Technology has finally caught up to make this possible:
            </p>
            <ul className="space-y-2 text-zinc-300">
              <li>• HD cameras in every phone</li>
              <li>• High-speed internet everywhere</li>
              <li>• Professional platforms like Skool for communities</li>
              <li>• Instant video sharing and analysis tools</li>
            </ul>
          </div>
        </div>,
        
        // Step 3: The Scorecard
        <div className="space-y-8">
          <H k="reveal3" title="Online Coaching Scorecard" subtitle="See why this changes everything..." />
          
          <div className="space-y-4">
            {[
              { category: "Quality of Information", score: "10/10", tone: "good", comment: "Pro coaches + video analysis + course library" },
              { category: "Feedback & Correction", score: "10/10", tone: "good", comment: "Detailed video breakdowns within 24 hours" },
              { category: "Time Efficiency", score: "9/10", tone: "good", comment: "Train on YOUR schedule, anywhere" },
              { category: "Cost Effectiveness", score: "9/10", tone: "good", comment: "Fraction of PT cost, 10x the value" },
              { category: "Personalization", score: "9/10", tone: "good", comment: "Custom feedback on YOUR technique" },
              { category: "Community Support", score: "10/10", tone: "good", comment: "24/7 community of dedicated boxers" },
              { category: "Sparring Integration", score: "7/10", tone: "warn", comment: "Combine with local gym for best results" }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between bg-zinc-800/30 rounded-lg p-4 border border-zinc-700/30">
                <span className="text-zinc-300 font-medium">{item.category}</span>
                <div className="flex items-center gap-3">
                  <span className="text-zinc-400 text-sm">{item.comment}</span>
                  <Pill tone={item.tone as any}>{item.score}</Pill>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <div className="inline-block bg-gradient-to-r from-emerald-900/50 to-emerald-800/50 rounded-xl px-8 py-4 border border-emerald-500/60 shadow-lg shadow-emerald-500/20">
              <p className="text-3xl font-bold text-emerald-400">Overall: 9/10</p>
              <p className="text-white text-sm mt-1">The clear winner for serious learners</p>
            </div>
          </div>
        </div>
      ]}/>
    ),
  },

  // Combined Method Strategy
  {
    id: "combined-strategy",
    section: "The Formula",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="combo" title="The 10X Progress Formula" subtitle="Combine methods for explosive growth..." />
        
        <div className="bg-gradient-to-br from-emerald-900/30 to-blue-900/30 rounded-xl p-8 border border-emerald-500/50">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">The Ultimate Stack</h3>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-zinc-800/50 rounded-lg p-4">
              <div className="flex items-center">
                <div className="bg-emerald-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4">1</div>
                <div>
                  <p className="text-white font-semibold">Online Coaching (Primary)</p>
                  <p className="text-zinc-400 text-sm">Daily technique development & feedback</p>
                </div>
              </div>
              <Pill tone="good">90%</Pill>
            </div>
            
            <div className="text-center text-3xl text-emerald-400">+</div>
            
            <div className="flex items-center justify-between bg-zinc-800/50 rounded-lg p-4">
              <div className="flex items-center">
                <div className="bg-amber-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4">2</div>
                <div>
                  <p className="text-white font-semibold">Local Gym (Supplement)</p>
                  <p className="text-zinc-400 text-sm">Weekly sparring to test your skills</p>
                </div>
              </div>
              <Pill tone="warn">10%</Pill>
            </div>
            
            <div className="text-center text-3xl text-emerald-400">=</div>
            
            <div className="bg-emerald-900/50 rounded-lg p-6 border border-emerald-500/60 text-center">
              <p className="text-3xl font-bold text-emerald-400 mb-2">10X FASTER PROGRESS</p>
              <p className="text-white">You'll destroy everyone in your gym who's training the "traditional" way</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },

  // Your Transformation Timeline
  {
    id: "timeline",
    section: "Your Journey",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="timeline" title="Your Transformation Timeline" subtitle="Here's exactly what to expect..." />
        
        <div className="space-y-6">
          {[
            {
              time: "Days 1-30",
              title: "Foundation Phase",
              icon: BookOpen,
              items: [
                "Master the basic stance and guard",
                "Develop proper jab and cross technique",
                "Build shadowboxing routine",
                "Establish daily training habit"
              ],
              color: "blue"
            },
            {
              time: "Days 31-60",
              title: "Skill Development",
              icon: TrendingUp,
              items: [
                "Add hooks and uppercuts to your arsenal",
                "Start basic defensive movements",
                "Begin light bag work with proper form",
                "Record and analyze your first videos"
              ],
              color: "amber"
            },
            {
              time: "Days 61-90",
              title: "Integration Phase",
              icon: Zap,
              items: [
                "Combine punches into fluid combinations",
                "Advanced footwork patterns",
                "Ready for first sparring sessions",
                "Noticeable transformation in technique"
              ],
              color: "emerald"
            }
          ].map((phase, i) => (
            <div key={i} className={`bg-${phase.color}-900/20 rounded-xl p-6 border border-${phase.color}-500/30`}>
              <div className="flex items-start mb-4">
                <phase.icon className={`w-8 h-8 text-${phase.color}-400 mr-3`} />
                <div>
                  <h3 className={`text-xl font-bold text-${phase.color}-400`}>{phase.time}</h3>
                  <p className="text-white font-semibold">{phase.title}</p>
                </div>
              </div>
              <ul className="space-y-2">
                {phase.items.map((item, j) => (
                  <li key={j} className="flex items-start text-zinc-300">
                    <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="text-center bg-gradient-to-r from-emerald-900/30 to-blue-900/30 rounded-xl p-6 border border-emerald-500/40">
          <p className="text-2xl font-bold text-white mb-2">After 90 Days:</p>
          <p className="text-xl text-emerald-400">You'll be technically better than 80% of people in any boxing gym</p>
        </div>
      </div>
    ),
  },

  // Social Proof Section (Enhanced)
  {
    id: "social-proof",
    section: "Success Stories",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="proof" title="Real People, Real Results" subtitle="These students followed the exact system I'm sharing with you..." />
        
        <div className="grid md:grid-cols-2 gap-6">
          <TestimonialCard 
            name="Marcus Chen"
            achievement="0 to Competition Ready in 8 months"
            quote="I went from never throwing a punch to winning my first amateur bout. The video analysis changed everything for me."
          />
          <TestimonialCard 
            name="James Williams"
            achievement="Lost 30kg and gained confidence"
            quote="Not only did I transform my body, but the technical skills I gained made me fall in love with boxing."
          />
          <TestimonialCard 
            name="David Thompson"
            achievement="From beginner to sparring pros"
            quote="After 6 months, I was holding my own with guys who'd been boxing for years. They couldn't believe my progress."
          />
          <TestimonialCard 
            name="Alex Rodriguez"
            achievement="Regional champion in 18 months"
            quote="The online coaching method gave me an edge nobody else had. While others trained harder, I trained smarter."
          />
        </div>
        
        <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-6 text-center">
          <p className="text-3xl font-bold text-emerald-400 mb-2">300+ Success Stories</p>
          <p className="text-white">Average time to competition level: 10 months</p>
          <p className="text-zinc-400 text-sm mt-2">Traditional gym average: 2-3 years</p>
        </div>
      </div>
    ),
  },

  // Module Heroes Showcase
  {
    id: "module-heroes",
    section: "The System",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="modules" title="The Oracle Boxing System" subtitle="6 comprehensive modules to mastery..." />
        
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { name: "Sentience", desc: "Mental game & fight IQ", icon: "🧠" },
            { name: "Anatomy", desc: "Body mechanics mastery", icon: "💪" },
            { name: "Formis", desc: "Perfect technique blueprint", icon: "🎯" },
            { name: "Gambit", desc: "Advanced combinations", icon: "⚡" },
            { name: "Engine", desc: "Elite conditioning", icon: "🔥" },
            { name: "Mentorship", desc: "1-on-1 video coaching", icon: "🎓" }
          ].map((module, i) => (
            <div key={i} className="bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl p-6 border border-zinc-700/50 hover:border-emerald-500/50 transition-all">
              <div className="text-3xl mb-3">{module.icon}</div>
              <h3 className="text-white font-bold text-lg mb-1">Module {i + 1}: {module.name}</h3>
              <p className="text-zinc-400 text-sm">{module.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="bg-gradient-to-r from-emerald-900/30 to-blue-900/30 rounded-xl p-6 border border-emerald-500/40">
          <h3 className="text-xl font-bold text-white mb-3">Each Module Includes:</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="flex items-center text-zinc-300">
              <Video className="w-5 h-5 text-emerald-400 mr-2" />
              HD video lessons
            </div>
            <div className="flex items-center text-zinc-300">
              <BookOpen className="w-5 h-5 text-emerald-400 mr-2" />
              Detailed workouts
            </div>
            <div className="flex items-center text-zinc-300">
              <MessageCircle className="w-5 h-5 text-emerald-400 mr-2" />
              Coach feedback
            </div>
            <div className="flex items-center text-zinc-300">
              <Users className="w-5 h-5 text-emerald-400 mr-2" />
              Community support
            </div>
          </div>
        </div>
      </div>
    ),
  },

  // FAQ Section
  {
    id: "faq",
    section: "Questions",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="faq" title="Common Questions" subtitle="Let me address your concerns..." />
        
        <div className="space-y-4">
          {[
            {
              q: "I've never boxed before. Is this for complete beginners?",
              a: "Absolutely! 70% of our students start with zero experience. The system is designed to take you from day 1 to competition level."
            },
            {
              q: "How much time do I need to commit?",
              a: "Just 30-45 minutes, 3-4 times per week. Quality over quantity is key."
            },
            {
              q: "What equipment do I need?",
              a: "Start with just enough space to shadowbox. You can add equipment as you progress."
            },
            {
              q: "How quickly will I see results?",
              a: "Most students see noticeable improvement within 2 weeks. Dramatic transformation by 90 days."
            },
            {
              q: "Is online coaching really as good as in-person?",
              a: "It's actually better for technique development. You get more frequent feedback and can train on your schedule."
            },
            {
              q: "What if I'm not tech-savvy?",
              a: "If you can use a smartphone camera, you're all set. We guide you through everything."
            }
          ].map((item, i) => (
            <div key={i} className="bg-zinc-800/50 rounded-xl p-5 border border-zinc-700/50">
              <h3 className="text-white font-bold mb-2 flex items-start">
                <AlertCircle className="w-5 h-5 text-emerald-400 mr-2 mt-0.5" />
                {item.q}
              </h3>
              <p className="text-zinc-300 ml-7">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // Final Method Comparison
  {
    id: "final-comparison",
    section: "Decision Time",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="compare" title="The Clear Winner" subtitle="Let's put them all side by side..." />
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-700">
                <th className="p-3 text-zinc-400">Method</th>
                <th className="p-3 text-zinc-400">Score</th>
                <th className="p-3 text-zinc-400">Cost</th>
                <th className="p-3 text-zinc-400">Time to Results</th>
                <th className="p-3 text-zinc-400">Best For</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-800">
                <td className="p-3 text-white">YouTube</td>
                <td className="p-3"><Pill tone="bad">2/10</Pill></td>
                <td className="p-3 text-zinc-300">Free</td>
                <td className="p-3 text-zinc-300">Never</td>
                <td className="p-3 text-zinc-400">Entertainment only</td>
              </tr>
              <tr className="border-b border-zinc-800">
                <td className="p-3 text-white">Local Gym</td>
                <td className="p-3"><Pill tone="warn">5/10</Pill></td>
                <td className="p-3 text-zinc-300">£60-100/mo</td>
                <td className="p-3 text-zinc-300">2-3 years</td>
                <td className="p-3 text-zinc-400">Social boxers</td>
              </tr>
              <tr className="border-b border-zinc-800">
                <td className="p-3 text-white">Personal Training</td>
                <td className="p-3"><Pill tone="warn">6/10</Pill></td>
                <td className="p-3 text-zinc-300">£500-1000/mo</td>
                <td className="p-3 text-zinc-300">12-18 months</td>
                <td className="p-3 text-zinc-400">Rich beginners</td>
              </tr>
              <tr className="bg-emerald-900/20">
                <td className="p-3 text-emerald-400 font-bold">Online Coaching</td>
                <td className="p-3"><Pill tone="good">9/10</Pill></td>
                <td className="p-3 text-emerald-400 font-bold">£47/mo</td>
                <td className="p-3 text-emerald-400 font-bold">3-6 months</td>
                <td className="p-3 text-emerald-400 font-bold">Serious learners</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="text-center bg-gradient-to-r from-emerald-900/30 to-blue-900/30 rounded-xl p-8 border border-emerald-500/40">
          <p className="text-2xl font-bold text-white mb-4">
            If you're serious about learning boxing properly...
          </p>
          <p className="text-xl text-emerald-400">
            The choice is obvious.
          </p>
        </div>
      </div>
    ),
  },

  // Urgency and Scarcity
  {
    id: "urgency",
    section: "Limited Offer",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="urgency" title="Important: Limited Spots Available" subtitle="We can only accept a limited number of new students..." />
        
        <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-red-400 mb-4 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 mr-3" />
            Only 47 Spots Remaining This Month
          </h3>
          <p className="text-white text-center mb-4">
            Why? Because each student gets personalized video feedback from our coaching team. 
            We maintain a strict coach-to-student ratio to ensure quality.
          </p>
          <div className="bg-zinc-800/50 rounded-lg p-4">
            <p className="text-zinc-300 text-center">
              Last month we had to turn away 130+ applicants after reaching capacity
            </p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-zinc-800/50 rounded-xl p-4 border border-zinc-700/50 text-center">
            <Clock className="w-8 h-8 text-amber-400 mx-auto mb-2" />
            <p className="text-white font-bold">24 Hours</p>
            <p className="text-zinc-400 text-sm">Special pricing ends</p>
          </div>
          <div className="bg-zinc-800/50 rounded-xl p-4 border border-zinc-700/50 text-center">
            <Users className="w-8 h-8 text-amber-400 mx-auto mb-2" />
            <p className="text-white font-bold">47 Spots</p>
            <p className="text-zinc-400 text-sm">Remaining this month</p>
          </div>
          <div className="bg-zinc-800/50 rounded-xl p-4 border border-zinc-700/50 text-center">
            <DollarSign className="w-8 h-8 text-amber-400 mx-auto mb-2" />
            <p className="text-white font-bold">£50 OFF</p>
            <p className="text-zinc-400 text-sm">First month discount</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-amber-900/30 to-red-900/30 rounded-xl p-6 border border-amber-500/40">
          <h3 className="text-xl font-bold text-amber-400 mb-3">Plus, If You Join Today:</h3>
          <ul className="space-y-2">
            <li className="flex items-start text-white">
              <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 mt-0.5" />
              <span><strong>FREE Bonus:</strong> 1-on-1 technique assessment call (£97 value)</span>
            </li>
            <li className="flex items-start text-white">
              <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 mt-0.5" />
              <span><strong>FREE Bonus:</strong> Custom 30-day training plan (£47 value)</span>
            </li>
            <li className="flex items-start text-white">
              <CheckCircle className="w-5 h-5 text-emerald-400 mr-2 mt-0.5" />
              <span><strong>FREE Bonus:</strong> Lifetime access to fundamentals course (£197 value)</span>
            </li>
          </ul>
          <p className="text-center text-zinc-400 text-sm mt-4">
            Total Bonus Value: £341 - Yours FREE today only
          </p>
        </div>
      </div>
    ),
  },

  // Final CTA
  {
    id: "final-cta",
    section: "Take Action",
    title: "",
    content: (
      <div className="space-y-8">
        <H k="cta" title="Your Choice: Stay Stuck or Start Winning" />
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-red-900/20 rounded-xl p-6 border border-red-500/30">
            <h3 className="text-red-400 font-bold text-xl mb-4">Option 1: Do Nothing</h3>
            <ul className="space-y-2 text-zinc-300">
              <li>• Keep struggling with bad techniques</li>
              <li>• Waste more months with no progress</li>
              <li>• Watch others improve while you stagnate</li>
              <li>• Always wonder "what if?"</li>
            </ul>
          </div>
          
          <div className="bg-emerald-900/20 rounded-xl p-6 border border-emerald-500/30">
            <h3 className="text-emerald-400 font-bold text-xl mb-4">Option 2: Join Today</h3>
            <ul className="space-y-2 text-zinc-300">
              <li>• Start improving from day 1</li>
              <li>• Get professional coaching immediately</li>
              <li>• Join a community of winners</li>
              <li>• Become the boxer you dreamed of</li>
            </ul>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-xl p-8 text-center shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Boxing?
          </h2>
          <p className="text-white/90 text-lg mb-6">
            Join 300+ students who are already getting results
          </p>
          
          <button className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-bold text-xl hover:bg-gray-100 transition-colors inline-flex items-center">
            <Play className="w-6 h-6 mr-2" />
            Start Your Journey Now
          </button>
          
          <div className="mt-6 space-y-2">
            <p className="text-white/80 text-sm">
              ✓ 30-Day Money Back Guarantee
            </p>
            <p className="text-white/80 text-sm">
              ✓ Cancel Anytime
            </p>
            <p className="text-white/80 text-sm">
              ✓ Instant Access
            </p>
          </div>
        </div>
        
        <div className="text-center">
          <p className="text-zinc-400 mb-2">Remember:</p>
          <p className="text-xl text-white">
            Every day you wait is another day you could have been improving.
          </p>
          <p className="text-emerald-400 font-bold mt-4 text-2xl">
            Don't let another year pass you by.
          </p>
        </div>
      </div>
    ),
  },
];

export default function VSLPresentation() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && current < slides.length - 1) {
        setCurrent(current + 1);
      } else if (e.key === "ArrowLeft" && current > 0) {
        setCurrent(current - 1);
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [current]);

  const progress = ((current + 1) / slides.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white overflow-hidden">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-zinc-800 z-50">
        <div 
          className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Slide Content */}
      <div className="flex items-center justify-center min-h-screen p-4 md:p-8">
        <AnimatePresence mode="wait">
          <SlideCard key={slide.id}>
            {slide.content}
          </SlideCard>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-40">
        <button
          onClick={() => setCurrent(Math.max(0, current - 1))}
          disabled={current === 0}
          className={`p-3 rounded-full bg-zinc-800/80 backdrop-blur transition-all ${
            current === 0 ? "opacity-30 cursor-not-allowed" : "hover:bg-zinc-700"
          }`}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        
        <div className="px-4 py-2 bg-zinc-800/80 backdrop-blur rounded-full">
          <span className="text-sm font-medium">
            {current + 1} / {slides.length}
          </span>
        </div>
        
        <button
          onClick={() => setCurrent(Math.min(slides.length - 1, current + 1))}
          disabled={current === slides.length - 1}
          className={`p-3 rounded-full bg-zinc-800/80 backdrop-blur transition-all ${
            current === slides.length - 1 ? "opacity-30 cursor-not-allowed" : "hover:bg-zinc-700"
          }`}
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Slide Info */}
      <div className="fixed top-6 left-6 z-40">
        <div className="bg-zinc-800/80 backdrop-blur rounded-lg px-3 py-1">
          <span className="text-xs text-zinc-400">{slide.section}</span>
        </div>
      </div>
    </div>
  );
}