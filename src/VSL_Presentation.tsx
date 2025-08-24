import React, { useMemo, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

// Single-file, keyboard-navigable slide deck
// Controls: ←/→ arrows or on-screen buttons. "Print" exports to PDF nicely.
// Tailwind styling, clean aesthetic, minimal dependencies.

// Small helper components
function Pill({ tone = "neutral", children }: { tone?: "good" | "warn" | "bad" | "neutral"; children: React.ReactNode }) {
  const map: Record<string, string> = {
    good: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30",
    warn: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30",
    bad: "bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/30",
    neutral: "bg-zinc-700/30 text-zinc-200 ring-1 ring-zinc-600/50",
  };
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${map[tone]}`}>{children}</span>
  );
}

// Component for slides with step-by-step reveal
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
  
  // Reset when slide changes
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
        <h1 className="text-2xl md:text-4xl font-semibold text-white leading-tight" dangerouslySetInnerHTML={{ __html: typeof title === 'string' ? title : '' }}></h1>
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
        <li key={i} className="text-zinc-200 text-base md:text-lg leading-relaxed">
          {it}
        </li>
      ))}
    </ul>
  );
}

// Slide data
interface Slide { id: string; section: string; title: string; subtitle?: string; content: React.ReactNode; }

const slides: Slide[] = [
  {
    id: "title",
    section: "Welcome",
    title: "",
    content: (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
            The <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">FASTEST</span> Way to Learn Boxing as a Beginner in 2025
          </h1>
          <p className="text-white text-left md:text-2xl mb-8">
            If you've ever walked out of training and thought "<span className="underline decoration-red-500 decoration-2">I should be way better than this by now</span>" - this video is for you
          </p>
        </div>
        
        {/* Method Comparison Chart - Enhanced with Gemini AI design guidance */}
        <div className="mt-8 p-8 bg-gradient-to-b from-zinc-900 to-zinc-950 rounded-xl border border-zinc-700/30 shadow-2xl">
          <h3 className="text-white text-xl font-bold text-center mb-8 tracking-wide">Boxing Learning Methods Effectiveness Comparison</h3>
          
          {/* Subtle grid background */}
          <div className="relative">
            <div className="absolute inset-0 opacity-10">
              <div className="h-full flex flex-col justify-between">
                <div className="h-px bg-zinc-600"></div>
                <div className="h-px bg-zinc-600"></div>
                <div className="h-px bg-zinc-600"></div>
                <div className="h-px bg-zinc-600"></div>
                <div className="h-px bg-zinc-600"></div>
              </div>
            </div>
            
            <div className="relative grid grid-cols-4 gap-6 px-4">
              {/* Method A - YouTube (2/10) */}
              <div className="text-center">
                <div className="h-40 flex items-end justify-center mb-3">
                  <div className="w-16 h-8 bg-gradient-to-t from-red-700 to-red-500 rounded-t shadow-lg border-b-2 border-red-400"></div>
                </div>
                <div className="p-3 bg-zinc-800/50 rounded-lg border border-zinc-700/30">
                  <div className="text-sm text-zinc-400 font-medium">Method A</div>
                  <div className="text-xl font-bold text-red-400 mt-1">2/10</div>
                </div>
              </div>
              
              {/* Method B - Local Gym (5/10) */}
              <div className="text-center">
                <div className="h-40 flex items-end justify-center mb-3">
                  <div className="w-16 h-20 bg-gradient-to-t from-amber-700 to-amber-500 rounded-t shadow-lg border-b-2 border-amber-400"></div>
                </div>
                <div className="p-3 bg-zinc-800/50 rounded-lg border border-zinc-700/30">
                  <div className="text-sm text-zinc-400 font-medium">Method B</div>
                  <div className="text-xl font-bold text-amber-400 mt-1">5/10</div>
                </div>
              </div>
              
              {/* Method C - Personal Training (6/10) */}
              <div className="text-center">
                <div className="h-40 flex items-end justify-center mb-3">
                  <div className="w-16 h-24 bg-gradient-to-t from-blue-700 to-blue-500 rounded-t shadow-lg border-b-2 border-blue-400"></div>
                </div>
                <div className="p-3 bg-zinc-800/50 rounded-lg border border-zinc-700/30">
                  <div className="text-sm text-zinc-400 font-medium">Method C</div>
                  <div className="text-xl font-bold text-blue-400 mt-1">6/10</div>
                </div>
              </div>
              
              {/* Method D - Online Coaching (9/10) - The Winner */}
              <div className="text-center">
                <div className="h-40 flex items-end justify-center mb-3">
                  <div className="w-16 h-36 bg-gradient-to-t from-emerald-800 to-emerald-500 rounded-t shadow-xl border-b-2 border-emerald-400"></div>
                </div>
                <div className="p-3 bg-emerald-900/30 rounded-lg border border-emerald-500/40 shadow-lg">
                  <div className="text-sm text-zinc-300 font-medium">Method D</div>
                  <div className="text-xl font-bold text-emerald-400 mt-1">9/10</div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    ),
  },
  {
    id: "hook-1",
    section: "The Problem",
    title: "",
    content: (
      <div className="space-y-8">
        <div className="text-left">
          <p className="text-white text-xl leading-relaxed mb-8">
            If you're not progressing as fast as you expected, your technique still isn't up to scratch, and you're not getting the feedback that you actually need to improve...
          </p>
        </div>
        
        {/* Simple Progress Chart */}
        <div className="mt-8 p-8 bg-gradient-to-r from-red-900/20 to-amber-900/20 rounded-xl border border-red-500/30">
          <h3 className="text-white text-2xl font-bold text-center mb-8">Expectations vs Reality</h3>
          
          <div className="relative bg-zinc-900/80 rounded-lg p-10" style={{ height: '400px' }}>
            {/* Simple Grid */}
            <div className="absolute inset-10">
              {/* Faint horizontal lines */}
              <div className="absolute inset-0 flex flex-col justify-between">
                <div className="h-px bg-zinc-700/20"></div>
                <div className="h-px bg-zinc-700/20"></div>
                <div className="h-px bg-zinc-700/20"></div>
              </div>
            </div>
            
            {/* Y-axis label */}
            <div className="absolute left-2 top-1/2 -rotate-90 text-sm text-zinc-400 font-medium">
              SKILL LEVEL →
            </div>
            
            {/* X-axis label */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-sm text-zinc-400 font-medium">
              TIME →
            </div>
            
            {/* Chart - Simplified and larger */}
            <svg className="absolute inset-10" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: 'calc(100% - 80px)', height: 'calc(100% - 80px)' }}>
              {/* Shaded frustration zone */}
              <polygon 
                points="0,100 20,65 40,35 60,15 80,8 100,2 100,75 80,77 60,78 40,82 20,88 0,100" 
                fill="#f59e0b"
                opacity="0.15"
              />
              
              {/* Expected Progress (Green Dashed) */}
              <polyline 
                points="0,100 20,65 40,35 60,15 80,8 100,2" 
                stroke="#10b981" 
                strokeWidth="5" 
                fill="none"
                strokeDasharray="8,4"
                vectorEffect="non-scaling-stroke"
              />
              
              {/* Reality (Red Solid) */}
              <polyline 
                points="0,100 20,88 40,82 60,78 80,77 100,75" 
                stroke="#ef4444" 
                strokeWidth="6" 
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            
            {/* Labels next to lines */}
            <div className="absolute" style={{ right: '12%', top: '22%' }}>
              <span className="text-green-400 font-bold text-lg">Expectation</span>
            </div>
            <div className="absolute" style={{ right: '12%', bottom: '35%' }}>
              <span className="text-red-400 font-bold text-lg">Reality</span>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-zinc-300 text-base">
              You're not alone - this is the #1 reason people quit boxing.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "hook-2",
    section: "The Problem",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Step 1: Show photos and first paragraph
        <div className="space-y-8">
          <div className="flex justify-center mb-6 gap-4">
            <div className="shadow-2xl rounded-xl overflow-hidden">
              <img 
                src="https://media.oracleboxing.com/Website/ob_medal.jpg" 
                alt="Oracle Boxing Medal"
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                loading="eager"
                className="h-64 w-auto object-cover"
              />
            </div>
            <div className="shadow-2xl rounded-xl overflow-hidden">
              <img 
                src="https://media.oracleboxing.com/Website/ob_fight.jpg" 
                alt="Oracle Boxing Fight"
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                loading="eager"
                className="h-64 w-auto object-cover"
              />
            </div>
          </div>
          
          <div className="text-left">
            <p className="text-white text-xl leading-relaxed">
              ...then I know how you're feeling. Feeling behind the curve myself I've always wanted to accelerate my progress as fast as possible so I've spent my entire boxing journey analyzing what actually works and from doing so have managed to go from novice fights to top amateur competitions in just a couple years.
            </p>
          </div>
        </div>,
        
        // Step 2: Show photos and first two paragraphs
        <div className="space-y-8">
          <div className="flex justify-center mb-6 gap-4">
            <div className="shadow-2xl rounded-xl overflow-hidden">
              <img 
                src="https://media.oracleboxing.com/Website/ob_medal.jpg" 
                alt="Oracle Boxing Medal"
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                loading="eager"
                className="h-64 w-auto object-cover"
              />
            </div>
            <div className="shadow-2xl rounded-xl overflow-hidden">
              <img 
                src="https://media.oracleboxing.com/Website/ob_fight.jpg" 
                alt="Oracle Boxing Fight"
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                loading="eager"
                className="h-64 w-auto object-cover"
              />
            </div>
          </div>
          
          <div className="text-left space-y-8">
            <p className="text-white text-xl leading-relaxed">
              ...then I know how you're feeling. Feeling behind the curve myself I've always wanted to accelerate my progress as fast as possible so I've spent my entire boxing journey analyzing what actually works and from doing so have managed to go from novice fights to top amateur competitions in just a couple years.
            </p>
            
            <p className="text-white text-xl leading-relaxed">
              If you watch this channel, you know how I break down boxing - from what's objectively true, not opinion. You don't want flashy gimmicks. You just want the core objective truths about how you should do something.
            </p>
          </div>
        </div>,
        
        // Step 3: Show all three paragraphs with photos
        <div className="space-y-8">
          <div className="flex justify-center mb-6 gap-4">
            <div className="shadow-2xl rounded-xl overflow-hidden">
              <img 
                src="https://media.oracleboxing.com/Website/ob_medal.jpg" 
                alt="Oracle Boxing Medal"
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                loading="eager"
                className="h-64 w-auto object-cover"
              />
            </div>
            <div className="shadow-2xl rounded-xl overflow-hidden">
              <img 
                src="https://media.oracleboxing.com/Website/ob_fight.jpg" 
                alt="Oracle Boxing Fight"
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                loading="eager"
                className="h-64 w-auto object-cover"
              />
            </div>
          </div>
          
          <div className="text-left space-y-8">
            <p className="text-white text-xl leading-relaxed">
              ...then I know how you're feeling. Feeling behind the curve myself I've always wanted to accelerate my progress as fast as possible so I've spent my entire boxing journey analyzing what actually works and from doing so have managed to go from novice fights to top amateur competitions in just a couple years.
            </p>
            
            <p className="text-white text-xl leading-relaxed">
              If you watch this channel, you know how I break down boxing - from what's objectively true, not opinion. You don't want flashy gimmicks. You just want the core objective truths about how you should do something.
            </p>
            
            <p className="text-white text-xl leading-relaxed">
              And I assume if you're watching this, you think like me. You understand that you need a system. You need the science. You need to train smarter, not just harder. So why don't we apply that same first-principles approach to the actual strategy of how we learn boxing?
            </p>
          </div>
        </div>
      ]} />
    ),
  },
  {
    id: "hook-3",
    section: "The Solution",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Step 1: First paragraph
        <div className="space-y-8">
          <div className="text-left">
            <p className="text-white text-xl leading-relaxed">
              I've compiled all the metrics for all the different ways of learning boxing. We're going to bottom out, once and for all, what is <span className="underline decoration-red-500 decoration-2">actually the fastest way</span> to get as good as possible as a beginner in boxing.
            </p>
          </div>
        </div>,
        
        // Step 2: Second paragraph
        <div className="space-y-8">
          <div className="text-left">
            <p className="text-white text-xl leading-relaxed mb-8">
              I've compiled all the metrics for all the different ways of learning boxing. We're going to bottom out, once and for all, what is <span className="underline decoration-red-500 decoration-2">actually the fastest way</span> to get as good as possible.
            </p>
            
            <p className="text-white text-xl leading-relaxed">
              Because if you don't have the right system, you'll spend the next year drilling bad habits that will take ten years to undo. <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">The fundamentals you need will slip further away while you think you're making progress.</span>
            </p>
          </div>
        </div>,
        
        // Step 3: All three paragraphs
        <div className="space-y-8">
          <div className="text-left">
            <p className="text-white text-xl leading-relaxed mb-8">
              I've compiled all the metrics for all the different ways of learning boxing. We're going to bottom out, once and for all, what is <span className="underline decoration-red-500 decoration-2">actually the fastest way</span> to get as good as possible.
            </p>
            
            <p className="text-white text-xl leading-relaxed mb-8">
              Because if you don't have the right system, you'll spend the next year drilling bad habits that will take ten years to undo. <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">The fundamentals you need will slip further away while you think you're making progress.</span>
            </p>
            
            <p className="text-white text-xl leading-relaxed">
              So we're going through all the systems - all the different ways people learn boxing - and figure out which one is genuinely the fastest system. And I'm going to review each method in ascending order, from worst to best, so we can see exactly how they stack up.
            </p>
          </div>
        </div>
      ]} />
    ),
  },
  {
    id: "scorecard-setup",
    section: "The Analysis",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Step 1: Introduction
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              My <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Scientific Scorecard</span> Method
            </h1>
          </div>
          
          <div className="text-left">
            <p className="text-white text-xl leading-relaxed">
              I've identified the 6 most important factors that determine how fast you actually get good at boxing.
            </p>
          </div>
        </div>,
        
        // Step 2: Category 1 - Sparring Access
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              My <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Scientific Scorecard</span> Method
            </h1>
          </div>
          
          <div className="text-left">
            <h3 className="text-white font-bold text-2xl mb-4">Category 1: Sparring Access</h3>
            <p className="text-white text-xl leading-relaxed">Can you test what you're learning under pressure? But more importantly - and this is crucial - are you actually prepared when you do? Your body's natural tendencies to box are completely wrong, and if you keep sparring with those natural tendencies, you won't be able to get out of those bad habits. This is extremely common in gyms that don't have the other categories sorted - they throw you in unprepared and you actually get worse.</p>
          </div>
        </div>,
        
        // Step 3: Category 2 - Feedback
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              My <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Scientific Scorecard</span> Method
            </h1>
          </div>
          
          <div className="text-left space-y-6">
            <div>
              <p className="text-gray-400 text-lg">Category 1: Sparring Access</p>
            </div>
            <div>
              <h3 className="text-white font-bold text-2xl mb-4">Category 2: Feedback</h3>
              <p className="text-white text-xl leading-relaxed">How quickly and accurately you get corrected when you're doing something wrong. This is the most important factor — you can't improve what you can't see.</p>
            </div>
          </div>
        </div>,
        
        // Step 4: Category 3 - Time Invested
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              My <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Scientific Scorecard</span> Method
            </h1>
          </div>
          
          <div className="text-left space-y-6">
            <div>
              <p className="text-gray-400 text-lg">Category 1: Sparring Access</p>
              <p className="text-gray-400 text-lg">Category 2: Feedback</p>
            </div>
            <div>
              <h3 className="text-white font-bold text-2xl mb-4">Category 3: Time Invested</h3>
              <p className="text-white text-xl leading-relaxed">How much of your time gets wasted vs. how much actually contributes to improvement. The more efficient, the more you can invest and exponentially improve faster.</p>
            </div>
          </div>
        </div>,
        
        // Step 5: Category 4 - Price
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              My <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Scientific Scorecard</span> Method
            </h1>
          </div>
          
          <div className="text-left space-y-6">
            <div>
              <p className="text-gray-400 text-lg">Category 1: Sparring Access</p>
              <p className="text-gray-400 text-lg">Category 2: Feedback</p>
              <p className="text-gray-400 text-lg">Category 3: Time Invested</p>
            </div>
            <div>
              <h3 className="text-white font-bold text-2xl mb-4">Category 4: Price</h3>
              <p className="text-white text-xl leading-relaxed">Not just upfront cost, but what you're paying for each bit of progress. Plus the hidden cost of bad habits — paying to learn things you'll have to pay even more to unlearn.</p>
            </div>
          </div>
        </div>,
        
        // Step 6: Category 5 - Information Quality
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              My <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Scientific Scorecard</span> Method
            </h1>
          </div>
          
          <div className="text-left space-y-6">
            <div>
              <p className="text-gray-400 text-lg">Category 1: Sparring Access</p>
              <p className="text-gray-400 text-lg">Category 2: Feedback</p>
              <p className="text-gray-400 text-lg">Category 3: Time Invested</p>
              <p className="text-gray-400 text-lg">Category 4: Price</p>
            </div>
            <div>
              <h3 className="text-white font-bold text-2xl mb-4">Category 5: Information Quality</h3>
              <p className="text-white text-xl leading-relaxed">Are you learning vague techniques they haven't questioned, or systematic first-principles? Is this opinion-based ("this worked for me") or grounded in biomechanics that actually works? Has this coach thought about what they're teaching from first principles, or are they just repeating what someone repeated to them?</p>
            </div>
          </div>
        </div>,
        
        // Step 7: Category 6 - Community Quality
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              My <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Scientific Scorecard</span> Method
            </h1>
          </div>
          
          <div className="text-left space-y-6">
            <div>
              <p className="text-gray-400 text-lg">Category 1: Sparring Access</p>
              <p className="text-gray-400 text-lg">Category 2: Feedback</p>
              <p className="text-gray-400 text-lg">Category 3: Time Invested</p>
              <p className="text-gray-400 text-lg">Category 4: Price</p>
              <p className="text-gray-400 text-lg">Category 5: Information Quality</p>
            </div>
            <div>
              <h3 className="text-white font-bold text-2xl mb-4">Category 6: Community Quality</h3>
              <p className="text-white text-xl leading-relaxed">Do you have access to other people who accelerate your learning? But here's the key - if the information quality is wrong, the community becomes an epistemic tribe that reinforces bad knowledge until it becomes gospel. You end up with entire gyms teaching the same flawed approach because they're all reinforcing each other's mistakes.</p>
            </div>
          </div>
        </div>
      ]} />
    ),
  },
  {
    id: "method-youtube",
    section: "Method Analysis",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Step 1: Introduction
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #1: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">YouTube Self-Study</span>
            </h1>
            <p className="text-white text-left md:text-xl mb-8">
              Free information overload with zero feedback loop - the worst of both worlds
            </p>
          </div>
          
          <div className="text-left">
            <p className="text-white text-xl leading-relaxed">
              Let's start with the most common method. Most beginners try learning from YouTube before they step into the gym. Here's how it scores:
            </p>
          </div>
        </div>,
        
        // Step 2: Reveal Sparring Access
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #1: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">YouTube Self-Study</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-3xl font-bold text-red-400">
                Sparring Access: 🔴 Disaster
                <p className="text-xl text-gray-300 mt-2 font-normal">You'll get destroyed because nothing you learned actually works under pressure</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 3: Reveal Feedback
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #1: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">YouTube Self-Study</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Sparring Access: 🔴 Disaster
              </div>
              <div className="text-3xl font-bold text-red-400">
                Feedback: 🔴 Non-existent
                <p className="text-xl text-gray-300 mt-2 font-normal">You have absolutely no idea if you're doing anything correctly</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 4: Reveal Time Invested
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #1: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">YouTube Self-Study</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Sparring Access: 🔴 Disaster
              </div>
              <div className="text-xl text-gray-400">
                Feedback: 🔴 Non-existent
              </div>
              <div className="text-3xl font-bold text-red-400">
                Time Invested: 🔴 Wasteful
                <p className="text-xl text-gray-300 mt-2 font-normal">Hours watching random videos with no systematic progression. A lot of what you think is productive time learning is actually just entertainment</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 5: Reveal Price
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #1: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">YouTube Self-Study</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Sparring Access: 🔴 Disaster
              </div>
              <div className="text-xl text-gray-400">
                Feedback: 🔴 Non-existent
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🔴 Wasteful
              </div>
              <div className="text-3xl font-bold text-green-400">
                Price: 🟢 Free
                <p className="text-xl text-gray-300 mt-2 font-normal">Look, it's free. You could argue that without feedback you're developing bad habits which costs you time, but we'll give YouTube this one</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 6: Reveal Information Quality
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #1: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">YouTube Self-Study</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Sparring Access: 🔴 Disaster
              </div>
              <div className="text-xl text-gray-400">
                Feedback: 🔴 Non-existent
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🔴 Wasteful
              </div>
              <div className="text-xl text-gray-400">
                Price: 🟢 Free
              </div>
              <div className="text-3xl font-bold text-amber-400">
                Information Quality: 🟠 Variable
                <p className="text-xl text-gray-300 mt-2 font-normal">There's an abundance of information that no one person could ever teach you, but there's also lot of contradicting information that can confuse you. Unless you find a good creator, you'll struggle</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 7: Reveal Community Quality
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #1: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">YouTube Self-Study</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Sparring Access: 🔴 Disaster
              </div>
              <div className="text-xl text-gray-400">
                Feedback: 🔴 Non-existent
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🔴 Wasteful
              </div>
              <div className="text-xl text-gray-400">
                Price: 🟢 Free
              </div>
              <div className="text-xl text-gray-400">
                Information Quality: 🟠 Variable
              </div>
              <div className="text-3xl font-bold text-red-400">
                Community Quality: 🔴 Non-existent
                <p className="text-xl text-gray-300 mt-2 font-normal">Comment sections and Reddit threads don't count as coaching</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 8: Overall Score
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #1: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">YouTube Self-Study</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Sparring Access: 🔴 Disaster
              </div>
              <div className="text-xl text-gray-400">
                Feedback: 🔴 Non-existent
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🔴 Wasteful
              </div>
              <div className="text-xl text-gray-400">
                Price: 🟢 Free
              </div>
              <div className="text-xl text-gray-400">
                Information Quality: 🟠 Variable
              </div>
              <div className="text-xl text-gray-400">
                Community Quality: 🔴 Non-existent
              </div>
              <div className="mt-6 pt-6 border-t border-gray-600">
                <div className="text-5xl font-bold text-red-400">
                  Overall Score: 2/10
                  <p className="text-xl text-gray-300 mt-2 font-normal">Free education that keeps you a beginner forever</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ]} />
    ),
  },
  {
    id: "method-gym",
    section: "Method Analysis",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Step 1: Introduction
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #2: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Local Boxing Gym</span>
            </h1>
            <p className="text-white text-left md:text-xl mb-8">
              Most local gyms are businesses first, boxing gyms second. One coach managing 20-30 people in a class. The ones that aren't - the real fight gyms - are so hard to find and they're not really open for beginners to just walk in and start learning.
            </p>
          </div>
        </div>,
        
        // Step 2: Reveal Feedback
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #2: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Local Boxing Gym</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-3xl font-bold text-amber-400">
                Feedback: 🟠 Limited
                <p className="text-xl text-gray-300 mt-2 font-normal">You might get "hands up" or "good job" but no real technical correction</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 3: Reveal Time Invested
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #2: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Local Boxing Gym</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟠 Limited
              </div>
              <div className="text-3xl font-bold text-amber-400">
                Time Invested: 🟠 Inefficient
                <p className="text-xl text-gray-300 mt-2 font-normal">Lots of conditioning, less actual boxing skill development. There's not enough time in that one-hour session for everyone to get proper feedback, so they rely on fitness workouts instead</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 4: Reveal Price
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #2: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Local Boxing Gym</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟠 Limited
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟠 Inefficient
              </div>
              <div className="text-3xl font-bold text-green-400">
                Price: 🟢 Good value
                <p className="text-xl text-gray-300 mt-2 font-normal">£50-100/month is decent value for what you get. Unless you're favored by a specific coach who's actually good, then you might be lucky and get great value, but that's unlikely</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 5: Reveal Information Quality
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #2: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Local Boxing Gym</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟠 Limited
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟠 Inefficient
              </div>
              <div className="text-xl text-gray-400">
                Price: 🟢 Good value
              </div>
              <div className="text-3xl font-bold text-amber-400">
                Information Quality: 🟠 Questionable
                <p className="text-xl text-gray-300 mt-2 font-normal">As Chris Eubank said, a lot of modern boxing teachers are actually just PE teachers. They focus on fitness over teaching the actual boxing skill. Boxing coaches nowadays don't know what they're talking about - they don't know how to teach the actual art</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 6: Reveal Community Quality
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #2: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Local Boxing Gym</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟠 Limited
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟠 Inefficient
              </div>
              <div className="text-xl text-gray-400">
                Price: 🟢 Good value
              </div>
              <div className="text-xl text-gray-400">
                Information Quality: 🟠 Questionable
              </div>
              <div className="text-3xl font-bold text-amber-400">
                Community Quality: 🟠 Variable
                <p className="text-xl text-gray-300 mt-2 font-normal">If it's a good gym focused on learning the art of boxing, it could be an amazing community. But most people coming from YouTube end up in commercial gyms with 20-30 people and coaches who don't really know what they're talking about. The community can only be as good as the information quality, and bad knowledge spreads fast in big classes</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 7: Reveal Sparring Access
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #2: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Local Boxing Gym</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟠 Limited
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟠 Inefficient
              </div>
              <div className="text-xl text-gray-400">
                Price: 🟢 Good value
              </div>
              <div className="text-xl text-gray-400">
                Information Quality: 🟠 Questionable
              </div>
              <div className="text-xl text-gray-400">
                Community Quality: 🟠 Variable
              </div>
              <div className="text-3xl font-bold text-green-400">
                Sparring Access: 🟢 Available
                <p className="text-xl text-gray-300 mt-2 font-normal">You get variety of different skill levels to spar against, which is valuable for testing yourself. Yes, there are ego issues and it's more of a test than direct improvement, but this is where you're most likely to get actual sparring experience</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 8: Overall Score
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #2: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Local Boxing Gym</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟠 Limited
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟠 Inefficient
              </div>
              <div className="text-xl text-gray-400">
                Price: 🟢 Good value
              </div>
              <div className="text-xl text-gray-400">
                Information Quality: 🟠 Questionable
              </div>
              <div className="text-xl text-gray-400">
                Community Quality: 🟠 Variable
              </div>
              <div className="text-xl text-gray-400">
                Sparring Access: 🟢 Available
              </div>
              <div className="mt-6 pt-6 border-t border-gray-600">
                <div className="text-5xl font-bold text-amber-400">
                  Overall Score: 5/10
                  <p className="text-xl text-gray-300 mt-2 font-normal">Better than nothing, but you're rolling the dice</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ]} />
    ),
  },
  {
    id: "method-pt",
    section: "Method Analysis",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Step 1: Introduction
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #3: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">1-on-1 Personal Trainers</span>
            </h1>
            <p className="text-white text-left md:text-xl mb-8">
              It's completely dependent on who the 1-on-1 is with. Anyone advertising personal training is there to make money, but here's how to tell if they're actually good: 1) What's their actual experience? 2) Can they spot and correct mistakes immediately? 3) Most importantly - does their feedback destroy your ego or blow smoke up your ass? If they're constantly correcting you, they probably know what they're talking about.
            </p>
          </div>
        </div>,
        
        // Step 2: Reveal Feedback
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #3: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">1-on-1 Personal Trainers</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-3xl font-bold text-amber-400">
                Feedback: 🟠 Variable
                <p className="text-xl text-gray-300 mt-2 font-normal"><strong>Best case:</strong> Constant feedback on every combination you throw, immediate corrections.</p>
                <p className="text-xl text-gray-300 mt-2 font-normal"><strong>Worst case:</strong> Just hold pads without any real feedback - basically an expensive bag workout</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 3: Reveal Time Invested
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #3: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">1-on-1 Personal Trainers</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟠 Variable
              </div>
              <div className="text-3xl font-bold text-green-400">
                Time Invested: 🟢 Efficient
                <p className="text-xl text-gray-300 mt-2 font-normal">Always focused only on you. It's still dependent on the coach but yes it's pretty efficient as most of the time they should be giving some sort of feedback as long as they're good enough of a coach</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 4: Reveal Price
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #3: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">1-on-1 Personal Trainers</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟠 Variable
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟢 Efficient
              </div>
              <div className="text-3xl font-bold text-red-400">
                Price: 🔴 Variable but expensive
                <p className="text-xl text-gray-300 mt-2 font-normal"><strong>Best case:</strong> £40/hour to learn from someone world-class is worth it.</p>
                <p className="text-xl text-gray-300 mt-2 font-normal"><strong>Worst case:</strong> £40/hour for someone to just hold pads without teaching you anything - terrible value per improvement</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 5: Reveal Information Quality
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #3: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">1-on-1 Personal Trainers</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟠 Variable
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟢 Efficient
              </div>
              <div className="text-xl text-gray-400">
                Price: 🔴 Variable but expensive
              </div>
              <div className="text-3xl font-bold text-amber-400">
                Information Quality: 🟠 Variable
                <p className="text-xl text-gray-300 mt-2 font-normal"><strong>Best case:</strong> World-class coach making you improve rapidly.</p>
                <p className="text-xl text-gray-300 mt-2 font-normal"><strong>Worst case:</strong> They're constantly making you worse with bad habits</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 6: Reveal Community Quality
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #3: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">1-on-1 Personal Trainers</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟠 Variable
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟢 Efficient
              </div>
              <div className="text-xl text-gray-400">
                Price: 🔴 Variable but expensive
              </div>
              <div className="text-xl text-gray-400">
                Information Quality: 🟠 Variable
              </div>
              <div className="text-3xl font-bold text-red-400">
                Community Quality: 🔴 Isolated
                <p className="text-xl text-gray-300 mt-2 font-normal">Always the same regardless - just you and the coach, no peer learning</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 7: Reveal Sparring Access
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #3: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">1-on-1 Personal Trainers</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟠 Variable
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟢 Efficient
              </div>
              <div className="text-xl text-gray-400">
                Price: 🔴 Variable but expensive
              </div>
              <div className="text-xl text-gray-400">
                Information Quality: 🟠 Variable
              </div>
              <div className="text-xl text-gray-400">
                Community Quality: 🔴 Isolated
              </div>
              <div className="text-3xl font-bold text-red-400">
                Sparring Access: 🔴 Not authentic
                <p className="text-xl text-gray-300 mt-2 font-normal">Sparring with a coach who's more experienced than you isn't that authentic. If they don't want to spar you they probably can't practice what they preach and therefore are less likely to know what they're talking about - though not all coaches should be sparring as they may be older or have injuries</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 8: Overall Score
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #3: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">1-on-1 Personal Trainers</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟠 Variable
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟢 Efficient
              </div>
              <div className="text-xl text-gray-400">
                Price: 🔴 Variable but expensive
              </div>
              <div className="text-xl text-gray-400">
                Information Quality: 🟠 Variable
              </div>
              <div className="text-xl text-gray-400">
                Community Quality: 🔴 Isolated
              </div>
              <div className="text-xl text-gray-400">
                Sparring Access: 🔴 Not authentic
              </div>
              <div className="mt-6 pt-6 border-t border-gray-600">
                <div className="text-5xl font-bold text-amber-400">
                  Overall Score: 6/10
                  <p className="text-xl text-gray-300 mt-2 font-normal">Depends entirely on finding the right coach</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ]} />
    ),
  },
  {
    id: "method-online-1",
    section: "The Winner",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Step 1: Introduction
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #4: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Online Coaching</span>
            </h1>
            <p className="text-white text-left md:text-xl mb-8">
              The new method that's only just emerging in 2025 - never been seen before!
            </p>
          </div>
          
          <div className="text-left">
            <p className="text-white text-xl leading-relaxed mb-8">
              Online coaching is something new that's only just emerging. It works with VFRs (video feedback reviews), live calls, community feedback, comprehensive courses, and call and feedback recordings that you can reference anytime. Most people haven't heard of online boxing coaching because they assume boxing has to be physical and in-person.
            </p>
          </div>
        </div>,
        
        // Step 2: Reveal Feedback
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #4: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Online Coaching</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-3xl font-bold text-green-400">
                Feedback: 🟢 Excellent
                <p className="text-xl text-gray-300 mt-2 font-normal">Think CCTV - coaches can see everyone's full body in perfect view without walking around a gym. They can review 10 people in 30 seconds. You get recordings you can watch back, feedback attached to your videos, demonstrations recorded specifically for your mistakes. You can type a message instantly any time of day and get responses from multiple perspectives. It's like having a team of coaches available 24/7</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 3: Reveal Time Invested
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #4: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Online Coaching</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟢 Excellent
              </div>
              <div className="text-3xl font-bold text-green-400">
                Time Invested: 🟢 Highly efficient
                <p className="text-xl text-gray-300 mt-2 font-normal">You don't need to go anywhere. The knowledge is always with you. You can ask questions all the time. No travel, no waiting around, no wasted time on conditioning when you want to learn technique</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 4: Reveal Price
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #4: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Online Coaching</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟢 Excellent
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟢 Highly efficient
              </div>
              <div className="text-3xl font-bold text-green-400">
                Price: 🟢 Outstanding value
                <p className="text-xl text-gray-300 mt-2 font-normal">Same price as local boxing gyms (£50-100/month) but with all the additional benefits. You need literally just your body - no equipment, no fuel for your car, just shorts and a t-shirt. The value per improvement is unmatched</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 5: Reveal Information Quality
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #4: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Online Coaching</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟢 Excellent
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟢 Highly efficient
              </div>
              <div className="text-xl text-gray-400">
                Price: 🟢 Outstanding value
              </div>
              <div className="text-3xl font-bold text-green-400">
                Information Quality: 🟢 Market-tested
                <p className="text-xl text-gray-300 mt-2 font-normal">No online coach can be successful without being good, because the market decides if they're successful. Local gyms become monopolies in their area with no alternatives, but online all the secrets are out there. You've got nothing to defend yourself against - you have to have the right knowledge or you won't get subscribers and no one will listen to you. Comments will destroy you if you don't know what you're talking about. You can tell who's legitimate by their audience size and response</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 6: Reveal Community Quality
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #4: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Online Coaching</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟢 Excellent
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟢 Highly efficient
              </div>
              <div className="text-xl text-gray-400">
                Price: 🟢 Outstanding value
              </div>
              <div className="text-xl text-gray-400">
                Information Quality: 🟢 Market-tested
              </div>
              <div className="text-3xl font-bold text-green-400">
                Community Quality: 🟢 Accelerated learning
                <p className="text-xl text-gray-300 mt-2 font-normal">Online coaching has the ability to create a culture of coaching and mentoring as opposed to every boxer having this individuality and ego, only caring for themselves. The ease of it being online means that it's literally no effort for someone to critique or give feedback to other boxers to help them in the community. If the community is built and set up correctly, this culture will make progression in boxing thrive. Everyone becomes a coach, knowledge spreads quickly, and beginners get taken care of immediately instead of being ignored</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 7: Reveal Sparring Access
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #4: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Online Coaching</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟢 Excellent
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟢 Highly efficient
              </div>
              <div className="text-xl text-gray-400">
                Price: 🟢 Outstanding value
              </div>
              <div className="text-xl text-gray-400">
                Information Quality: 🟢 Market-tested
              </div>
              <div className="text-xl text-gray-400">
                Community Quality: 🟢 Accelerated learning
              </div>
              <div className="text-3xl font-bold text-red-400">
                Sparring Access: 🔴 No direct sparring
                <p className="text-xl text-gray-300 mt-2 font-normal">You can't spar online - that's the elephant in the room. But here's what online coaching does: it gets you properly prepared BEFORE you spar. You arrive at your local gym with proper fundamentals instead of learning bad habits under pressure. Plus, big communities have sparring meet-ups where members can practice together</p>
              </div>
            </div>
          </div>
        </div>,
        
        // Step 8: Overall Score
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Method #4: <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Online Coaching</span>
            </h1>
          </div>
          <div className="bg-gray-900/30 border border-gray-500/30 rounded-xl p-6">
            <div className="space-y-4">
              <div className="text-xl text-gray-400">
                Feedback: 🟢 Excellent
              </div>
              <div className="text-xl text-gray-400">
                Time Invested: 🟢 Highly efficient
              </div>
              <div className="text-xl text-gray-400">
                Price: 🟢 Outstanding value
              </div>
              <div className="text-xl text-gray-400">
                Information Quality: 🟢 Market-tested
              </div>
              <div className="text-xl text-gray-400">
                Community Quality: 🟢 Accelerated learning
              </div>
              <div className="text-xl text-gray-400">
                Sparring Access: 🔴 No direct sparring
              </div>
              <div className="mt-6 pt-6 border-t border-gray-600">
                <div className="text-5xl font-bold text-green-400">
                  Overall Score: 9/10
                  <p className="text-xl text-gray-300 mt-2 font-normal">The systematic approach that actually gets results</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ]} />
    ),
  },
  {
    id: "winner",
    section: "The Winner",
    title: "",
    content: (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
            The Winner Is Crystal Clear
          </h1>
          <p className="text-white text-left md:text-xl mb-8">
            Online coaching dominates every single category except direct sparring
          </p>
        </div>
        
        <div className="text-left">
          <div className="text-6xl font-bold text-emerald-400 mb-4 text-center">9/10</div>
          <p className="text-2xl text-emerald-300 font-semibold text-center mb-8">Online Coaching Wins</p>
        </div>
        
        <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-6">
          <h3 className="text-emerald-400 font-semibold text-lg mb-4">Why it's the fastest improvement engine:</h3>
          <List
            items={[
              <><strong>Feedback density:</strong> Ultra-dense feedback loop that you can't get anywhere else</>,
              <><strong>Time efficiency:</strong> Every minute you invest actually compounds your skill</>,
              <><strong>Market-filtered information:</strong> Only the highest quality instruction survives online</>,
              <><strong>Scalable community:</strong> Global network for peer acceleration and accountability</>,
              <><strong>Best preparation:</strong> You arrive at sparring sessions actually prepared instead of learning bad habits under pressure</>,
            ]}
          />
        </div>
        
        <div className="text-center">
          <p className="text-zinc-300 text-xl">
            The numbers don't lie. But let me show you what this looks like in practice...
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "proof-1",
    section: "Proof",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Intro
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Proof: Transformations
            </h1>
          </div>
          
          <div className="text-left">
            <p className="text-white text-xl leading-relaxed mb-8">
              Look, I know you're skeptical. You should be. But here's the truth - these transformations are from regular people who started just like you. Watch what happened when they stopped following bad advice and switched to online coaching.
            </p>
            
            <p className="text-white text-xl leading-relaxed mb-8">
              Not actors. Not sponsored athletes. Real members who decided to trust the process.
            </p>
          </div>
        </div>,
        
        // Sha-Lyn - 24 weeks
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Sha-Lyn's 24 Week Transformation
            </h1>
          </div>
          
          <div className="aspect-video w-full max-w-3xl mx-auto rounded-xl overflow-hidden bg-black/50">
            <video
              className="w-full h-full object-contain"
              poster="https://media.oracleboxing.com/Website/transformations/sha-lyn.webp"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://media.oracleboxing.com/Website/transformations/sha-lyn.mp4" type="video/mp4" />
            </video>
          </div>
        </div>,
        
        // Charlie - 24 weeks
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Charlie's 24 Week Transformation
            </h1>
          </div>
          
          <div className="aspect-video w-full max-w-3xl mx-auto mb-6 rounded-xl overflow-hidden bg-black/50">
            <video
              className="w-full h-full object-contain"
              poster="https://media.oracleboxing.com/Website/transformations/charlie.webp"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://media.oracleboxing.com/Website/transformations/charlie.mp4" type="video/mp4" />
            </video>
          </div>
        </div>,
        
        // Maria - 26 weeks
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Maria's 26 Week Transformation
            </h1>
          </div>
          
          <div className="aspect-video w-full max-w-3xl mx-auto mb-6 rounded-xl overflow-hidden bg-black/50">
            <video
              className="w-full h-full object-contain"
              poster="https://media.oracleboxing.com/Website/transformations/maria.webp"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://media.oracleboxing.com/Website/transformations/maria.mp4" type="video/mp4" />
            </video>
          </div>
        </div>,
        
        // Nico - 40 weeks
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Nico's 40 Week Transformation
            </h1>
          </div>
          
          <div className="aspect-video w-full max-w-3xl mx-auto mb-6 rounded-xl overflow-hidden bg-black/50">
            <video
              className="w-full h-full object-contain"
              poster="https://media.oracleboxing.com/Website/transformations/nico.webp"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://media.oracleboxing.com/Website/transformations/nico.mp4" type="video/mp4" />
            </video>
          </div>
        </div>,
        
        // Daniel - 24 weeks
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Daniel's 24 Week Transformation
            </h1>
          </div>
          
          <div className="aspect-video w-full max-w-3xl mx-auto mb-6 rounded-xl overflow-hidden bg-black/50">
            <video
              className="w-full h-full object-contain"
              poster="https://media.oracleboxing.com/Website/transformations/daniel.webp"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://media.oracleboxing.com/Website/transformations/daniel.mp4" type="video/mp4" />
            </video>
          </div>
        </div>,
        
        // Zyginta - 20 weeks
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Žyginta's 20 Week Transformation
            </h1>
          </div>
          
          <div className="aspect-video w-full max-w-3xl mx-auto mb-6 rounded-xl overflow-hidden bg-black/50">
            <video
              className="w-full h-full object-contain"
              poster="https://media.oracleboxing.com/Website/transformations/zyginta.webp"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://media.oracleboxing.com/Website/transformations/zyginta.mp4" type="video/mp4" />
            </video>
          </div>
        </div>,
        
        // Beat - 10 weeks
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Beat's 10 Week Transformation
            </h1>
          </div>
          
          <div className="aspect-video w-full max-w-3xl mx-auto mb-6 rounded-xl overflow-hidden bg-black/50">
            <video
              className="w-full h-full object-contain"
              poster="https://media.oracleboxing.com/Website/transformations/beat.webp"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://media.oracleboxing.com/Website/transformations/beat.mp4" type="video/mp4" />
            </video>
          </div>
        </div>,
        
        // Peter - 11 weeks
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Peter's 11 Week Transformation
            </h1>
          </div>
          
          <div className="aspect-video w-full max-w-3xl mx-auto mb-6 rounded-xl overflow-hidden bg-black/50">
            <video
              className="w-full h-full object-contain"
              poster="https://media.oracleboxing.com/Website/transformations/peter.webp"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://media.oracleboxing.com/Website/transformations/peter.mp4" type="video/mp4" />
            </video>
          </div>
        </div>,
        
        // Alex - 11 weeks
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Alex's 11 Week Transformation
            </h1>
          </div>
          
          <div className="aspect-video w-full max-w-3xl mx-auto mb-6 rounded-xl overflow-hidden bg-black/50">
            <video
              className="w-full h-full object-contain"
              poster="https://media.oracleboxing.com/Website/transformations/alex.webp"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://media.oracleboxing.com/Website/transformations/alex.mp4" type="video/mp4" />
            </video>
          </div>
        </div>,
        
        // Balal - 11 weeks
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Balal's 11 Week Transformation
            </h1>
          </div>
          
          <div className="aspect-video w-full max-w-3xl mx-auto mb-6 rounded-xl overflow-hidden bg-black/50">
            <video
              className="w-full h-full object-contain"
              poster="https://media.oracleboxing.com/Website/transformations/balal.webp"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://media.oracleboxing.com/Website/transformations/balal.mp4" type="video/mp4" />
            </video>
          </div>
        </div>,
        
        // Andreas - 11 weeks
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              Andreas's 11 Week Transformation
            </h1>
          </div>
          
          <div className="aspect-video w-full max-w-3xl mx-auto mb-6 rounded-xl overflow-hidden bg-black/50">
            <video
              className="w-full h-full object-contain"
              poster="https://media.oracleboxing.com/Website/transformations/andreas.webp"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://media.oracleboxing.com/Website/transformations/andreas.mp4" type="video/mp4" />
            </video>
          </div>
        </div>,
      ]} />
    ),
  },
  {
    id: "proof-charlie",
    section: "Proof",
    title: "",
    content: (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
            Charlie's Sparring Story (The Missing Link)
          </h1>
        </div>
        
        <div className="text-left">
          <p className="text-white text-xl leading-relaxed mb-8">
            Everyone asks: "But can you really learn without sparring?" Charlie proved you can. Started with zero experience, trained online for 90 days. When he finally walked into a local gym, the coaches were stunned. "Where have you been training?" they asked. "How long have you been boxing?" They couldn't believe he'd never stepped foot in a gym before. That's the power of learning the fundamentals correctly first.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "proof-2",
    section: "Proof",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // MeiYan Chiang
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              What Our Members Say
            </h1>
          </div>
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-purple-500/30 rounded-xl p-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-4 mb-4">
              <img src="https://storage.googleapis.com/msgsndr/zSgmakL06jyvfii49n3y/media/684b91a0869388af4112e05b.jpeg" 
                   alt="MeiYan Chiang" 
                   className="w-16 h-16 rounded-full object-cover" />
              <div>
                <h3 className="text-xl font-semibold text-white">MeiYan Chiang</h3>
                <p className="text-gray-400">Community Member</p>
              </div>
            </div>
            <p className="text-white text-lg leading-relaxed">
              "In just 2 months, I've improved more than I did with 4 trips to Thailand. The coaching is extraordinary. You can feel their genuine care. If I'm quiet for a bit, a coach will proactively reach out for a 1:1 chat."
            </p>
          </div>
        </div>,
        
        // Luke Wieladek
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              What Our Members Say
            </h1>
          </div>
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-purple-500/30 rounded-xl p-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-4 mb-4">
              <img src="https://storage.googleapis.com/msgsndr/zSgmakL06jyvfii49n3y/media/684b9ac107bcd34dc05c2dc3.jpeg" 
                   alt="Luke Wieladek" 
                   className="w-16 h-16 rounded-full object-cover" />
              <div>
                <h3 className="text-xl font-semibold text-white">Luke Wieladek</h3>
                <p className="text-gray-400">Community Member</p>
              </div>
            </div>
            <p className="text-white text-lg leading-relaxed">
              "The live coaching calls and 1-on-1 sessions are absolute game changers. You might assume online training lacks direct connection, but in reality, it delivers far more feedback than a typical gym class with 10 other people."
            </p>
          </div>
        </div>,
        
        // Chris Bilcz
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              What Our Members Say
            </h1>
          </div>
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-purple-500/30 rounded-xl p-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-4 mb-4">
              <img src="https://media.oracleboxing.com/Website/testimonials/chris.webp" 
                   alt="Chris Bilcz" 
                   className="w-16 h-16 rounded-full object-cover" />
              <div>
                <h3 className="text-xl font-semibold text-white">Chris Bilcz</h3>
                <p className="text-gray-400">Parent-Coach</p>
              </div>
            </div>
            <p className="text-white text-lg leading-relaxed">
              "I'm a parent-coach with no boxing experience, and this program has completely changed the game for us. We send in videos of our training, and the coaches actually break it down in detail. It's like having a private coach in your corner every step of the way."
            </p>
          </div>
        </div>,
        
        // Sha-Lyn Boo
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              What Our Members Say
            </h1>
          </div>
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-purple-500/30 rounded-xl p-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-4 mb-4">
              <img src="https://media.oracleboxing.com/Website/testimonials/sha-lyn.webp" 
                   alt="Sha-Lyn Boo" 
                   className="w-16 h-16 rounded-full object-cover" />
              <div>
                <h3 className="text-xl font-semibold text-white">Sha-Lyn Boo</h3>
                <p className="text-gray-400">Community Member</p>
              </div>
            </div>
            <p className="text-white text-lg leading-relaxed">
              "2 months with HWE is better than 9 months at a local gym. The video review feedback is detailed, instructional, things you can work on until the next video. This gives you something precise to focus on and measure week by week."
            </p>
          </div>
        </div>,
        
        // Cain Mcgary
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              What Our Members Say
            </h1>
          </div>
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-purple-500/30 rounded-xl p-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-4 mb-4">
              <img src="https://media.oracleboxing.com/Website/testimonials/cain.webp" 
                   alt="Cain Mcgary" 
                   className="w-16 h-16 rounded-full object-cover" />
              <div>
                <h3 className="text-xl font-semibold text-white">Cain Mcgary</h3>
                <p className="text-gray-400">Community Member</p>
              </div>
            </div>
            <p className="text-white text-lg leading-relaxed">
              "It's like having a whole boxing gym—in your pocket. I'm aware of stuff I would have never even knew I was doing wrong. My actual boxing coach often tells me he can tell I've been practicing at home."
            </p>
          </div>
        </div>,
        
        // Mike G
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              What Our Members Say
            </h1>
          </div>
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-purple-500/30 rounded-xl p-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-4 mb-4">
              <img src="https://media.oracleboxing.com/Website/testimonials/mike.webp" 
                   alt="Mike G" 
                   className="w-16 h-16 rounded-full object-cover" />
              <div>
                <h3 className="text-xl font-semibold text-white">Mike G</h3>
                <p className="text-gray-400">Community Member</p>
              </div>
            </div>
            <p className="text-white text-lg leading-relaxed">
              "I would give HWE 10 out of 10 for far exceeding my expectations. Within weeks, I saw improvements in my technique, stamina, and confidence. It truly felt like having a full gym in my pocket—anywhere, anytime."
            </p>
          </div>
        </div>,
        
        // Rod Keher
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              What Our Members Say
            </h1>
          </div>
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-purple-500/30 rounded-xl p-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-4 mb-4">
              <img src="https://media.oracleboxing.com/Website/testimonials/rod.webp" 
                   alt="Rod Keher" 
                   className="w-16 h-16 rounded-full object-cover" />
              <div>
                <h3 className="text-xl font-semibold text-white">Rod Keher</h3>
                <p className="text-gray-400">Community Member</p>
              </div>
            </div>
            <p className="text-white text-lg leading-relaxed">
              "The attention to detail here is unmatched. The coaches' level of detail and involvement is a huge part of what makes this special. Their passion and obsession with boxing, technique, and constant improvement are obvious—and contagious."
            </p>
          </div>
        </div>,
        
        // Andrei I
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              What Our Members Say
            </h1>
          </div>
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-purple-500/30 rounded-xl p-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-4 mb-4">
              <img src="https://storage.googleapis.com/msgsndr/zSgmakL06jyvfii49n3y/media/684b97f651bfbe1810246be4.jpeg" 
                   alt="Andrei I" 
                   className="w-16 h-16 rounded-full object-cover" />
              <div>
                <h3 className="text-xl font-semibold text-white">Andrei I</h3>
                <p className="text-gray-400">Community Member</p>
              </div>
            </div>
            <p className="text-white text-lg leading-relaxed">
              "Initially I was skeptical… but this program is totally different. The live Zoom classes, which happen multiple times per week, are fantastic. I get real-time feedback as I work through drills. I'm really happy I joined — zero regrets."
            </p>
          </div>
        </div>,
      ]} />
    ),
  },
  {
    id: "cta-1",
    section: "CTA",
    title: "",
    content: (
      <SlideWithSteps steps={[
        // Step 1: The Problem
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              The Fastest Way to Learn Boxing as a Beginner in 2025
            </h1>
          </div>
          
          <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-6">
            <h3 className="text-red-400 font-semibold text-2xl mb-4">The Problem:</h3>
            <p className="text-white text-xl leading-relaxed">
              You know online coaching is the best method. The data proves it. But knowing and doing are two different things. The biggest reason people fail isn't the method - it's lack of commitment.
            </p>
          </div>
        </div>,
        
        // Step 2: The Solution
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              The Fastest Way to Learn Boxing as a Beginner in 2025
            </h1>
          </div>
          
          <div className="bg-amber-900/20 border border-amber-500/30 rounded-xl p-6">
            <h3 className="text-amber-400 font-semibold text-2xl mb-4">The Solution:</h3>
            <p className="text-white text-xl leading-relaxed">
              We're going to remove the risk AND give you an incentive. A challenge that pays you to get good at boxing. Complete 90 days, win back your entire investment.
            </p>
          </div>
        </div>,
        
        // Step 3: How It Works
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
              The Fastest Way to Learn Boxing as a Beginner in 2025
            </h1>
          </div>
          
          <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-6">
            <h3 className="text-emerald-400 font-semibold text-2xl mb-4">How It Works:</h3>
            <ul className="text-white text-xl space-y-2">
              <li>• Pay $297 for 90 days of coaching</li>
              <li>• Show up to 2 calls per week</li>
              <li>• Post 1 video per week for feedback</li>
              <li>• Win back your FULL $297 when you complete it</li>
            </ul>
          </div>
        </div>,
      ]} />
    ),
  },
  {
    id: "cta-2",
    section: "Your Opportunity",
    title: "",
    content: (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
            The 90-Day <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Win-Your-Money-Back</span> Challenge
          </h1>
          <p className="text-white text-left md:text-xl mb-8">
            $297 for 90 days — win back the full $297 if you complete these simple requirements:
          </p>
        </div>
        
        <div className="text-left">
          <div className="text-4xl font-bold text-amber-400 mb-2 text-center">$297</div>
          <p className="text-zinc-300 text-xl text-center mb-8">3 months of the fastest boxing learning system on the planet</p>
        </div>
        
        <div className="bg-amber-900/20 border border-amber-500/30 rounded-xl p-6">
          <h3 className="text-amber-400 font-semibold text-lg mb-4">Win back your FULL $297 by doing this:</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-zinc-800/40 rounded-lg">
              <div className="text-amber-300 font-semibold mb-2">📞 Attend 2 calls/week</div>
              <p className="text-zinc-400 text-sm">Show up and learn from live coaching</p>
            </div>
            <div className="p-4 bg-zinc-800/40 rounded-lg">
              <div className="text-amber-300 font-semibold mb-2">📹 Post 1 video/week</div>
              <p className="text-zinc-400 text-sm">Get video feedback on your technique</p>
            </div>
            <div className="p-4 bg-zinc-800/40 rounded-lg">
              <div className="text-amber-300 font-semibold mb-2">📱 1 social post/week</div>
              <p className="text-zinc-400 text-sm">Share your progress and tag us</p>
            </div>
            <div className="p-4 bg-zinc-800/40 rounded-lg">
              <div className="text-amber-300 font-semibold mb-2">📊 30-day progress call</div>
              <p className="text-zinc-400 text-sm">Check in on your development</p>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <p className="text-emerald-400 text-2xl font-bold">
            We will literally PAY YOU to get good at boxing.
          </p>
          <p className="text-zinc-300 mt-2">
            This is probably the strongest offer you'll see in 2025 for rapid skill acquisition.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "cta-3",
    section: "CTA",
    title: "",
    content: (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
            <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Accountability</span> & Reality
          </h1>
        </div>
        
        <div className="text-left">
          <List
            items={[
              <>We'll literally <strong>pay you</strong> to get good — if you do the work.</>,
              <>This is likely the strongest offer you'll see in 2025 for rapid skill acquisition.</>,
              <>Global network: [Oracle Boxing Map] — members near you for meetups and sparring.</>,
            ]}
          />
        </div>
      </div>
    ),
  },
  {
    id: "upsells",
    section: "CTA",
    title: "",
    content: (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
            Built‑In <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Sales Flow</span> & Upsells
          </h1>
        </div>
        
        <div className="text-left">
          <List
            items={[
              <>Price: <strong>$297</strong> (3 months). Cashback: full $297 if requirements are met.</>,
              <>Day‑30 Progress Call → <strong>upsell</strong> (6–12 months) or Toni's <strong>1:1</strong>; optional <strong>downsell</strong> to another 3 months.</>,
              <>Benefits: <em>Customer</em> gets risk‑free gamified challenge; <em>Business</em> gets guaranteed engagement + marketing reach + upsell opportunities.</>,
            ]}
          />
        </div>
      </div>
    ),
  },
  {
    id: "recap",
    section: "Final Decision",
    title: "",
    content: (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
            You Have <span className="bg-yellow-300 text-black px-1 py-0.5 rounded">Two Choices</span> Right Now
          </h1>
          <p className="text-white text-left md:text-xl mb-8">
            Either way, you win
          </p>
        </div>
        
        <div className="text-left">
          <p className="text-white text-xl leading-relaxed mb-8">
            You've seen the scientific breakdown. You know what works and what doesn't. Now you have a decision to make.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-red-900/20 border border-red-500/30 rounded-xl">
            <h3 className="text-red-400 font-semibold text-lg mb-4">Choice 1: Do Nothing</h3>
            <p className="text-zinc-300 mb-4">Keep training the old way. Spend the next year drilling bad habits that will take ten years to undo.</p>
            <p className="text-red-300 font-medium">Result: Same frustration, slow progress, wasted time.</p>
          </div>
          
          <div className="p-6 bg-emerald-900/20 border border-emerald-500/30 rounded-xl">
            <h3 className="text-emerald-400 font-semibold text-lg mb-4">Choice 2: Take the Challenge</h3>
            <p className="text-zinc-300 mb-4">Join the fastest boxing learning system, commit to the process, and either level up rapidly or win your money back.</p>
            <p className="text-emerald-300 font-medium">Result: Either you improve faster than you thought possible, or you get paid $297.</p>
          </div>
        </div>
        
        <div className="text-center bg-gradient-to-r from-amber-900/30 to-emerald-900/30 border border-amber-500/30 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Either Way, You Win</h2>
          <p className="text-zinc-200 text-xl mb-6">
            Win by leveling up your boxing faster than you thought possible... or win by making your money back.
          </p>
          <div className="text-4xl font-bold text-amber-400">
            The choice is yours.
          </div>
        </div>
      </div>
    ),
  },
];

export default function VSL_Fastest_Boxing_2025_Slides() {
  const [idx, setIdx] = useState(0);
  const total = slides.length;
  const current = useMemo(() => slides[idx], [idx]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") setIdx((i) => Math.min(total - 1, i + 1));
      if (e.key === "ArrowLeft" || e.key === "PageUp" || e.key === "Backspace") setIdx((i) => Math.max(0, i - 1));
      if (e.key.toLowerCase() === "home") setIdx(0);
      if (e.key.toLowerCase() === "end") setIdx(total - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  return (
    <div className="min-h-screen w-full bg-zinc-950 text-zinc-50 selection:bg-emerald-500/30">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-white/10 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-center">
          <img 
            src="https://media.oracleboxing.com/Website/logo_site_white.png" 
            alt="Oracle Boxing" 
            className="h-8"
          />
        </div>
      </header>

      {/* Slide viewport */}
      <main className="mx-auto max-w-6xl px-4 py-6 md:py-10 pb-24">
        <AnimatePresence mode="wait">
          <SlideCard key={current.id}>
            <H k={current.section} title={current.title} subtitle={current.subtitle} />
            <div className="prose prose-invert prose-zinc max-w-none">
              {current.content}
            </div>
          </SlideCard>
        </AnimatePresence>

      </main>

      {/* Bottom navigation */}
      <footer className="fixed bottom-0 left-0 right-0 z-10 border-t border-white/10 bg-zinc-950/90 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3">
          {/* Navigation controls */}
          <div className="flex items-center justify-center gap-4 mb-3">
            <button
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              className="rounded-xl p-2 ring-1 ring-white/10 bg-zinc-900/70 hover:bg-zinc-800/70"
              aria-label="Previous slide"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="text-xs tabular-nums text-zinc-400">
              {idx + 1} / {total}
            </div>
            <button
              onClick={() => setIdx((i) => Math.min(total - 1, i + 1))}
              className="rounded-xl p-2 ring-1 ring-white/10 bg-zinc-900/70 hover:bg-zinc-800/70"
              aria-label="Next slide"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center flex-wrap gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setIdx(i)}
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  i === idx ? "bg-emerald-400 w-6" : "bg-zinc-700 hover:bg-zinc-600"
                }`}
                title={`${s.section}: ${s.title}`}
              />
            ))}
          </div>
        </div>
      </footer>

      {/* Print styles hint */}
      <style>{`
        @media print {
          header, .mt-6.flex, .mt-4.text-xs { display: none !important; }
          main { padding: 0 !important; }
          .mx-auto.max-w-6xl { max-width: 100% !important; }
          .rounded-2xl { border-radius: 0 !important; }
          .ring-1 { box-shadow: none !important; border: none !important; }
          .p-8, .md\:p-10 { padding: 2rem !important; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>
    </div>
  );
}