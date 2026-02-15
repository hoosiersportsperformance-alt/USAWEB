import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  ShieldCheck, 
  Zap, 
  Users, 
  Trophy, 
  ChevronRight, 
  Instagram, 
  Twitter, 
  Facebook, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight,
  MessageSquare,
  Sparkles,
  Send,
  Loader2,
  Image as ImageIcon,
  Key,
  Quote,
  Play,
  Activity,
  Maximize2,
  Settings2,
  Target,
  Dna,
  Layers,
  Download,
  Focus,
  Award,
  Star,
  Clock,
  Calendar,
  Volume2,
  VolumeX,
  BookOpen,
  ChevronDown,
  ExternalLink,
  ClipboardList,
  Search,
  UserCheck,
  CheckCircle2,
  BarChart3,
  Dna as DnaIcon,
  CircleDot,
  Wind
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { STANDARDS, STANDARDS_INTRO, TRAINING_PROGRAMS, COLORS, NAVBAR_LOGO_URL, HERO_BACKGROUND_IMAGE, IMAGES, OUR_REASON_VIDEOS } from './constants';

const BASEBALL_BUTTON_IMAGE = 'https://res.cloudinary.com/dc3xqv19b/image/upload/v1771079882/shiny-baseball-button-icon-vector-1725984_fb8dyd.avif';
const WES_WHISLER_IMAGE = 'https://res.cloudinary.com/dc3xqv19b/image/upload/v1771046824/Screenshot_2026-02-14_at_12.26.38_AM_rngbmo.png';
const BOOKING_LINK = 'https://wes.skedda.com/booking';

// --- Team Roster Data ---

const ROSTER_17U = [
  { name: "Derek Ai", number: "0", school: "Park Tudor" },
  { name: "Luke Regashus", number: "2", school: "Brownsburg" },
  { name: "Garrett Dixon", number: "4", school: "Noblesville" },
  { name: "Kade Dill", number: "5", school: "Northwestern" },
  { name: "Jack Clarke", number: "7", school: "Park Tudor" },
  { name: "Will Countryman", number: "10", school: "Guerin Catholic" },
  { name: "Sam Sponseller", number: "12", school: "Heritage Christian" },
  { name: "Luke Tatum", number: "13", school: "Lawrence North" },
  { name: "Trent Smith", number: "14", school: "Rushville" },
  { name: "DJ Segraves", number: "15", school: "Wapahani" },
  { name: "Dillon Hendrix", number: "17", school: "Noblesville" },
  { name: "Ashton Sommer", number: "18", school: "Guerin Catholic" },
  { name: "Layne Walters", number: "20", school: "Guerin Catholic" },
  { name: "Mason Brumetet", number: "27", school: "Twin Lakes" },
  { name: "Kyle Anderson", number: "33", school: "Wapahani" },
  { name: "Griffin Hughes", number: "34", school: "Cathedral" },
  { name: "Jack Stoner", number: "55", school: "Guerin Catholic" }
];

const COACHES = ["Brian Clarke", "Shawn Hendrix", "Andy Stoner", "Sean Brummett"];

// --- Hitting Manual Data ---

const HITTING_MANUAL_DATA = [
  {
    id: 1,
    title: "Philosophy & Mental Approach",
    content: "Playing deeper means maintaining posture slightly back rather than lunging. This helps hitters recognize fastballs vs. off-speed, extend time to adjust, and drive balls to opposite field.",
    focus: ["Confidence", "Controlling the Zone", "Fouling off tough pitches"],
    link: "https://www.drivelinebaseball.com/2022/03/push-swing-training-point-of-contact-deeper-in-the-zone/"
  },
  {
    id: 2,
    title: "Setup, Load, Stride, Timing",
    content: "Stance should be balanced and athletic, with soft knees and hands relaxed. Load should be controlled with minimal head movement. Stride softly, keeping weight centered.",
    focus: ["Athletic Stance", "Minimal Head Movement", "Consistent Rhythm"],
    link: "https://www.drivelinebaseball.com/2022/08/developing-a-baseball-hitting-approach/"
  },
  {
    id: 3,
    title: "Hand Path & Staying Inside",
    content: "Hands should lead the swing path, keeping the barrel inside the ball. The knob should work slightly inside to the ball, preventing casting.",
    focus: ["Knob to Ball", "Prevent Casting", "Middle/Opposite Field Focus"],
    link: "https://www.hitstreak.com/instruction-lessons"
  },
  {
    id: 4,
    title: "Two-Strike Hitting",
    content: "Hitters must shorten their swing, battle to foul off tough pitches, and stay disciplined. Focus on putting the ball in play and avoiding chase swings.",
    focus: ["Shorten Swing", "Zone Control", "Battle Mentality"],
    link: "https://probaseballinsider.com/baseball-instruction/fundamentals-of-hitting/two-strike-hitting/"
  },
  {
    id: 5,
    title: "Opposite-Field Hitting",
    content: "Learn to drive the ball to the opposite field by keeping the barrel inside and letting the ball travel deeper. Builds adjustability and prevents being 'pull-only'.",
    focus: ["See it Deep", "Inside-Out Swing", "Adjustability"],
    link: "https://www.cornerstonecoachingacademy.com/opposite-field-hitting-theory-cues-and-drills/"
  },
  {
    id: 6,
    title: "Avoiding Lunges & Head Movement",
    content: "Lunging forward disrupts timing and reduces power. Head movement makes pitch recognition difficult.",
    focus: ["Chin Above Back Knee", "Stride Softly", "Track with Eyes"],
    link: "https://athletesuntapped.com/blog/baseball-opposite-field-hitting-drills/"
  },
  {
    id: 7,
    title: "Drill Library (Step-by-Step)",
    content: "A variety of drills reinforce hitting principles. Use tee work, front toss, and live BP to target specific mechanical or mental cues.",
    focus: ["Tee Work", "Front Toss", "Live BP Targets"],
    link: "https://thehittingvault.com/two-strike-hitting/"
  },
  {
    id: 8,
    title: "Cue Sheets & Reminders",
    content: "Simple cue sheets allow athletes to recall key principles quickly. These can be posted in cages or carried by players.",
    focus: ["'See it Deep'", "'Hands Inside'", "'Soft Stride'", "'Stay Balanced'"],
    link: "https://www.abca.org/magazine/magazine/2019-5-September_October/The_Hot_Corner_Effective_Methods_in_Two_Strike_Hitting.aspx"
  },
  {
    id: 9,
    title: "Practice Templates & Schedules",
    content: "Structured templates balance tee work, front toss, BP, and situational drills. 15–20 swings per station, progressing to live game reps.",
    focus: ["Station Progression", "Volume Control", "Game Transition"],
    link: "https://www.drivelinebaseball.com/2022/08/developing-a-baseball-hitting-approach/"
  },
  {
    id: 10,
    title: "Situational Hitting",
    content: "Simulated counts and pressure situations help players transfer cage work to games. Execute with RISP, move runners, and control the zone under stress.",
    focus: ["RISP Execution", "Moving Runners", "Pressure Management"],
    link: "https://probaseballinsider.com/baseball-instruction/fundamentals-of-hitting/two-strike-hitting/"
  },
  {
    id: 11,
    title: "Advanced Approach Strategies",
    content: "Adjust based on pitcher tendencies, sequencing, and scouting reports. Includes zoning up and adjusting to situational demands.",
    focus: ["Pitcher Tendencies", "Zoning Up", "Scouting Intel"],
    link: "https://thehittingvault.com/two-strike-hitting/"
  },
  {
    id: 12,
    title: "Quick Reference Cue Sheets",
    content: "Final reminder sheets with key phrases act as pre-game mental prep cards for athletes.",
    focus: ["'Play Deep'", "'Hands Inside'", "'Soft Stride'", "'Balance Over Back Knee'"],
    link: "https://www.hitstreak.com/instruction-lessons"
  }
];

// --- Types ---

interface VisualPopup {
  type: string;
  title: string;
  prompt: string;
}

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  popups?: Record<string, VisualPopup>;
}

interface PresetTemplate {
  id: string;
  label: string;
  icon: React.ReactNode;
  prompt: string;
}

// --- Constants & Configs ---

const VISUAL_PRESETS: PresetTemplate[] = [
  { 
    id: 'hitting', 
    label: 'Hitting', 
    icon: <Zap size={14} />, 
    prompt: 'Ultra-high detail biomechanical analysis of an elite baseball hitter at the point of contact. Technical focus on the kinetic chain: firm front leg block, 90-degree rear leg angle, palm-up/palm-down hand position, and "V" shape in the arms. Visual highlight on bat-path entry and barrel-to-ball alignment with cinematic lighting.' 
  },
  { 
    id: 'pitching', 
    label: 'Pitching', 
    icon: <Target size={14} />, 
    prompt: 'Professional technical render of a pitcher at maximum external rotation. Biomechanical markers: 90-degree elbow height, leather leg extension for energy transfer, hip-shoulder separation (the "X-Factor"), and uphill shoulder orientation. Clear focus on the drive leg pushing off the rubber with dirt flying.' 
  },
  { 
    id: 'fielding', 
    label: 'Fielding', 
    icon: <Layers size={14} />, 
    prompt: 'Instructional view of an elite infielder at the "funnel" stage of a ground ball. Technical requirements: flat back, eyes behind the glove, "triangle" footwork setup, and glove open to the ball at the midline. Detailed focus on soft hands and the transfer to the throwing hand near the chest.' 
  },
  { 
    id: 'baserunning', 
    label: 'Base Running', 
    icon: <Activity size={14} />, 
    prompt: 'Technical capture of a base runner at the peak of the second step of a sprint. High-intensity biomechanics: 45-degree body lean for force application, explosive arm drive with hands passing the face, low heel recovery, and triple extension (ankle, knee, hip) of the drive leg.' 
  }
];

// --- Sub-components ---

const NavLinkContent = ({ name }: { name: string }) => {
  const redNames = ['Standards', 'Inside The Zone', 'Baseball IQ', 'Start Training'];
  if (redNames.includes(name)) {
    return <span style={{ color: COLORS.CRIMSON }}>{name}</span>;
  }
  return <>{name}</>;
};

const SectionHeader = ({ subtitle, title, centered = true, light = false }: any) => (
  <div className={`mb-12 sm:mb-20 ${centered ? 'text-center' : 'text-left'}`}>
    <h2 className={`text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-3 sm:mb-4 leading-tight ${light ? 'text-white' : 'text-[#0A192F]'}`}>
      {title}
    </h2>
    {subtitle && (
      <span className={`font-medium uppercase tracking-[0.4em] sm:tracking-[0.8em] text-[10px] sm:text-[14px] block mb-4 sm:mb-6 ${centered ? 'sm:translate-x-[0.4em]' : ''} text-[#FF1E1E]`}>
        {subtitle}
      </span>
    )}
    <div className={`h-1 w-10 sm:w-12 bg-[#FF1E1E] ${centered ? 'mx-auto' : ''}`}></div>
  </div>
);

// --- AI Components ---

const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Elite AI Lab online. Describe a specific mechanic, technical deficiency, or advanced drill you want to optimize. I am programmed with pro-grade biomechanical data to enhance your output.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [popupLoading, setPopupLoading] = useState<string | null>(null);
  const [popupImages, setPopupImages] = useState<Record<string, string>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, popupImages, popupLoading]);

  const extractJson = (text: string) => {
    try {
      const match = text.match(/\{[\s\S]*"visualPopups"[\s\S]*\}/);
      if (match) {
        const jsonStr = match[0];
        const data = JSON.parse(jsonStr);
        const cleanText = text.replace(jsonStr, '').trim();
        return { cleanText, popups: data.visualPopups };
      }
    } catch (e) {
      console.error("Failed to parse visual popups JSON", e);
    }
    return { cleanText: text, popups: null };
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-pro-preview',
        config: {
          systemInstruction: `You are the USAthletic Elite AI Lab, a High-Performance Baseball Biomechanics Specialist. 
          Your mission is to provide professional-grade, actionable instruction to serious athletes and coaches.
          
          RULES:
          1. STRUCTURE: Analyze movement through the Kinetic Chain (Ground Force -> Hip/Torso Separation -> Delivery).
          2. TERMINOLOGY: Use advanced coaching terms (e.g., Scap Load, Uphill Shoulder, Firm Front Side, Bat Path Entry, Kinetic Sequencing).
          3. FEEDBACK: Be direct, objective, and evidence-based.
          4. DRILLS: Every response must include at least one "High-Transfer Drill" with specific set-up and objective.
          5. VISUALS: Always suggest technical visuals in the JSON format below to illustrate mechanics.
          
          RESPONSE FORMAT:
          - Biomechanical Breakdown
          - Common Leak (What goes wrong)
          - Elite Adjustment
          - Pro-Transfer Drill
          - JSON Visual Request: {"visualPopups": {"mechanic_view": {"title": "Technical Mechanic View", "prompt": "Technical close-up showing [specific mechanic details]"}}}`,
        },
      });
      const response = await chat.sendMessage({ message: userMessage });
      const { cleanText, popups } = extractJson(response.text || "");
      
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: cleanText || "Analysis complete. Review the technical data provided.",
        popups 
      }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "System recalibrating. Focus on your foundational process while I reconnect to the database." }]);
    } finally {
      setLoading(false);
    }
  };

  const generatePopupVisual = async (msgIndex: number, popupKey: string, prompt: string) => {
    const uniqueKey = `${msgIndex}-${popupKey}`;
    if (popupImages[uniqueKey] || popupLoading === uniqueKey) return;
    
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await (window as any).aistudio.openSelectKey();
      return;
    }

    setPopupLoading(uniqueKey);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: `Instructional technical baseball training visual for high-performance development. 
        Focus: ${prompt}. 
        Style: Professional sports photography, cinematic lighting, 8k resolution, photorealistic, intense focus on biomechanical accuracy.` }] },
        config: { imageConfig: { aspectRatio: "16:9", imageSize: "1K" } },
      });

      const candidates = (response as any).candidates;
      if (candidates?.[0]?.content?.parts) {
        for (const part of candidates[0].content.parts) {
          if (part.inlineData) {
            setPopupImages(prev => ({ ...prev, [uniqueKey]: `data:image/png;base64,${part.inlineData.data}` }));
            break;
          }
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setPopupLoading(null);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="bg-white w-[350px] sm:w-[500px] h-[700px] shadow-2xl border border-slate-200 flex flex-col rounded-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-[#0A192F] p-4 flex justify-between items-center border-b border-[#FF1E1E]/30">
            <div className="flex items-center gap-2">
              <Activity className="text-[#FF1E1E] animate-pulse" size={18} />
              <span className="text-white font-black uppercase tracking-widest text-xs">Elite AI Lab Dashboard</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-8 bg-slate-50 no-scrollbar">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[95%] p-5 text-sm leading-relaxed rounded-sm ${msg.role === 'user' ? 'bg-[#FF1E1E] text-white font-bold' : 'bg-white text-[#0A192F] shadow-sm font-medium border border-slate-100'}`}>
                  <div className="whitespace-pre-wrap mb-4">{msg.text}</div>
                  {msg.popups && (
                    <div className="mt-6 pt-6 border-t border-slate-100 space-y-4">
                      {Object.entries(msg.popups).map(([key, popup]) => {
                        const uniqueKey = `${i}-${key}`;
                        const isGenerated = !!popupImages[uniqueKey];
                        const isLoading = popupLoading === uniqueKey;
                        return (
                          <div key={key} className="space-y-2">
                            <button 
                              onClick={() => generatePopupVisual(i, key, popup.prompt)}
                              className="w-full flex items-center justify-between p-3 rounded-sm border bg-white border-[#FF1E1E]/20 hover:border-[#FF1E1E] transition-colors"
                            >
                              <div className="flex items-center gap-2">
                                <ImageIcon size={14} className="text-[#FF1E1E]" />
                                <span className="font-black uppercase tracking-widest text-[9px]">{popup.title}</span>
                              </div>
                              {isLoading ? <Loader2 size={14} className="animate-spin text-[#FF1E1E]" /> : <Sparkles size={14} className="text-[#FF1E1E]" />}
                            </button>
                            {isGenerated && <img src={popupImages[uniqueKey]} className="w-full rounded-sm shadow-md animate-in fade-in slide-in-from-top-2" />}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
               <div className="flex justify-start">
                 <div className="bg-white p-4 shadow-sm border border-slate-100 rounded-sm">
                   <Loader2 className="animate-spin text-[#FF1E1E]" />
                 </div>
               </div>
            )}
          </div>
          <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Query technical data..."
              className="flex-1 text-sm outline-none border-b border-slate-200 focus:border-[#FF1E1E] py-2 transition-colors"
            />
            <button onClick={handleSend} className="bg-[#0A192F] text-white p-3 rounded-sm hover:bg-[#1B263B] transition-all">
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)} className="bg-[#0A192F] text-white p-4 rounded-full border-2 border-[#FF1E1E] hover:scale-110 transition-transform shadow-xl"><Activity className="text-[#FF1E1E]" /></button>
      )}
    </div>
  );
};

const AIImageLab = () => {
  const [prompt, setPrompt] = useState('');
  const [cameraAngle, setCameraAngle] = useState('Technical Detail (Macro)');
  const [lighting, setLighting] = useState('Cinematic Studio');
  const [athleteType, setAthleteType] = useState('Elite Performance');
  const [visualType, setVisualType] = useState('Mechanical Detail (Grip/Hand)');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasKey, setHasKey] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    const checkKey = async () => {
      const selected = await (window as any).aistudio.hasSelectedApiKey();
      setHasKey(selected);
    };
    checkKey();
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true);

    const statuses = [
      "Isolating Biomechanical Parameters...",
      "Analyzing Kinetic Force Vectors...",
      "Rendering Joint Articulation...",
      "Finalizing Elite Instructional Visual..."
    ];
    let statusIndex = 0;
    const statusInterval = setInterval(() => {
      setStatusMessage(statuses[statusIndex % statuses.length]);
      statusIndex++;
    }, 2000);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const technicalContext = visualType === 'Mechanical Detail (Grip/Hand)' 
        ? "Macro-focus photography intensely centered on hand-to-ball interface or grip mechanics. Clear visibility of finger pressure points and seam alignment."
        : "Full kinetic chain view showing the total body movement. Emphasize energy transfer from the ground up through the core and to the extremities.";

      const finalPrompt = `Professional technical baseball developmental visual. 
      Subject: ${prompt}. ${technicalContext}.
      Style: High-fidelity sports photography, 8k resolution, cinematic lighting to highlight muscle definition and mechanical precision.
      Perspective: ${cameraAngle}. Athlete Quality: ${athleteType}. Lighting Environment: ${lighting}.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: { parts: [{ text: finalPrompt }] },
        config: { imageConfig: { aspectRatio: "16:9", imageSize: "1K" } },
      });

      const candidates = (response as any).candidates;
      if (candidates?.[0]?.content?.parts) {
        for (const part of candidates[0].content.parts) {
          if (part.inlineData) {
            setImage(`data:image/png;base64,${part.inlineData.data}`);
            break;
          }
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      clearInterval(statusInterval);
      setStatusMessage("");
    }
  };

  const selectPreset = (preset: PresetTemplate) => {
    setPrompt(preset.prompt);
    if (preset.id === 'hitting') setVisualType('Mechanical Detail (Grip/Hand)');
    else setVisualType('Full Body Mechanics (Kinetic Chain)');
  };

  return (
    <section className="py-24 bg-[#0A192F] text-white border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03]">
        <div className="absolute top-10 left-10 border-l border-t w-40 h-40 border-white" />
        <div className="absolute bottom-10 right-10 border-r border-b w-40 h-40 border-white" />
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        <div className="lg:col-span-5 space-y-8">
          <SectionHeader subtitle="Elite Lab Visualization" title="Performance AI Lab" centered={false} light />
          
          <div className="grid grid-cols-2 gap-2 mb-6">
            {VISUAL_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => selectPreset(preset)}
                className="flex items-center gap-2 p-3 text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 hover:border-[#FF1E1E] transition-all rounded-sm"
              >
                <span className="text-[#FF1E1E]">{preset.icon}</span>
                {preset.label}
              </button>
            ))}
          </div>

          <div className="bg-white/5 p-6 space-y-6 rounded-sm border border-white/10">
            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase text-white/40">Technical Parameters</label>
              <textarea 
                value={prompt} onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white p-4 h-32 rounded-sm text-sm outline-none focus:border-[#FF1E1E] transition-colors"
                placeholder="Describe a technical mechanic or high-transfer drill..."
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase text-white/40">Perspective</label>
                <select 
                  value={cameraAngle} onChange={(e) => setCameraAngle(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white p-2 text-[10px] rounded-sm appearance-none outline-none"
                >
                  <option className="bg-[#0A192F]">Technical Detail (Macro)</option>
                  <option className="bg-[#0A192F]">Open Side (90°)</option>
                  <option className="bg-[#0A192F]">Catchers View</option>
                  <option className="bg-[#0A192F]">Pitcher's View</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase text-white/40">Lighting</label>
                <select 
                  value={lighting} onChange={(e) => setLighting(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white p-2 text-[10px] rounded-sm appearance-none outline-none"
                >
                  <option className="bg-[#0A192F]">Cinematic Studio</option>
                  <option className="bg-[#0A192F]">High Noon Contrast</option>
                  <option className="bg-[#0A192F]">Stadium Night Lights</option>
                </select>
              </div>
            </div>

            <button 
              onClick={handleGenerate} disabled={loading}
              className="w-full bg-[#FF1E1E] py-4 font-black uppercase tracking-widest rounded-sm hover:bg-white hover:text-[#0A192F] transition-all flex items-center justify-center gap-3"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
              {loading ? "Optimizing Render..." : "Generate Mechanic"}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col">
          <div className="bg-white/5 p-4 border-b border-white/10 flex justify-between items-center rounded-t-sm">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${loading ? 'bg-yellow-500 animate-pulse' : 'bg-green-500'}`} />
              <span className="text-white/40 font-black uppercase tracking-widest text-[8px]">Processor Status: {loading ? 'Computing Biomechanics' : 'System Ready'}</span>
            </div>
            <span className="text-white/20 font-black text-[8px] uppercase">Instructional: Lab_V5.0_PRO</span>
          </div>
          
          <div className="bg-black/40 border-x border-b border-white/10 rounded-b-sm aspect-video flex items-center justify-center overflow-hidden relative">
            {image ? (
              <img src={image} className="w-full h-full object-contain animate-in fade-in zoom-in duration-1000 p-4" />
            ) : (
              <div className="text-center p-12 max-w-xs">
                <ImageIcon size={64} className="text-white/5 mx-auto mb-4" />
                <p className="text-white/20 text-[10px] font-black uppercase tracking-widest leading-loose">Initialize technical parameters to render elite training visual.</p>
              </div>
            )}
            
            {loading && (
              <div className="absolute inset-0 bg-[#0A192F]/80 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Loader2 className="animate-spin text-[#FF1E1E] mx-auto" size={48} />
                  <p className="text-white font-black uppercase tracking-[0.2em] text-[10px] animate-pulse">{statusMessage}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Teams Roster Overlay ---

const TeamsOverlay = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [search, setSearch] = useState('');
  
  if (!isOpen) return null;

  const filteredRoster = ROSTER_17U.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.school.toLowerCase().includes(search.toLowerCase()) ||
    p.number.includes(search)
  );

  return (
    <div className="fixed inset-0 z-[200] bg-[#0A192F] overflow-y-auto animate-in fade-in slide-in-from-bottom-4">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <div className="absolute -top-20 -left-20 w-96 h-96 border border-white rounded-full" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 border border-white rounded-full" />
        <div className="grid grid-cols-12 h-full gap-4 px-4">
           {Array.from({length: 12}).map((_, i) => (
             <div key={i} className="h-full border-r border-white/20" />
           ))}
        </div>
      </div>

      <div className="sticky top-0 z-20 bg-[#0A192F]/90 backdrop-blur-xl border-b border-white/10 p-4 sm:p-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img src={NAVBAR_LOGO_URL} className="h-10 sm:h-14" />
          <div>
            <h2 className="text-white font-black uppercase tracking-tighter text-lg sm:text-2xl italic leading-none">17U Baseball</h2>
            <p className="text-[#FF1E1E] font-black uppercase tracking-[0.4em] text-[8px] sm:text-[10px] mt-1">Official Elite Roster</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 sm:p-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-[#FF1E1E] transition-all"
        >
          <X size={24} />
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-24 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <span className="inline-block px-4 py-1 bg-white/5 border border-white/10 text-[#FF1E1E] text-[10px] font-black uppercase tracking-[0.3em]">2025- 2026</span>
            <h1 className="text-4xl sm:text-7xl font-black text-white uppercase italic tracking-tighter leading-tight">
              USAthletic <span className="text-[#FF1E1E]">17U</span>
            </h1>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input 
              type="text" 
              placeholder="Search by Name, # or School..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-12 pr-6 text-white text-sm focus:border-[#FF1E1E] outline-none transition-all font-bold placeholder:text-white/20"
            />
          </div>
        </div>

        {/* Roster Table */}
        <div className="bg-white/5 border border-white/10 rounded-sm overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Name</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.4em] text-white/40 text-center">Number</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.4em] text-white/40">High School</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.4em] text-white/40 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredRoster.map((player, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-[#FF1E1E] group-hover:scale-150 transition-transform" />
                        <span className="text-white font-black uppercase text-lg italic tracking-tight">{player.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className="text-[#FF1E1E] font-black text-2xl italic font-condensed">{player.number}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-white/60 font-bold uppercase text-xs tracking-widest">{player.school}</span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full">
                        <UserCheck size={10} className="text-green-500" />
                        <span className="text-[8px] font-black text-green-500 uppercase tracking-widest">Active</span>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredRoster.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-8 py-20 text-center opacity-40 font-black uppercase tracking-widest text-xs">No matching athletes found in database.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Coaches Section --- */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Trophy className="text-[#FF1E1E]" />
              <h4 className="text-white font-black uppercase italic text-2xl tracking-tight leading-none">Elite Coaching Staff</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COACHES.map((coach, idx) => (
                <div key={idx} className="p-6 bg-white/5 border border-white/5 hover:border-[#FF1E1E]/30 transition-all flex flex-col justify-center">
                  <span className="text-[10px] font-black uppercase text-[#FF1E1E] tracking-widest mb-1">
                    {coach === "Brian Clarke" ? "Head Coach" : "Assistant Coach"}
                  </span>
                  <span className="text-white font-bold uppercase tracking-tight italic">{coach}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-[#FF1E1E] p-10 flex flex-col justify-center rounded-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-1/4 -translate-y-1/4">
               <Users size={120} />
            </div>
            <h4 className="text-3xl font-black text-[#0A192F] uppercase italic tracking-tighter mb-4 leading-tight">Join the Ranks</h4>
            <p className="text-[#0A192F] font-bold text-sm mb-8 opacity-80 leading-relaxed max-w-sm"> We are always scouting for high-character, process-driven athletes who meet the USAthletic Standard.</p>
            <a href="#contact" onClick={onClose} className="w-fit px-8 py-4 bg-[#0A192F] text-white font-black uppercase italic tracking-widest text-xs hover:bg-white hover:text-[#0A192F] transition-all">Submit Recruitment Profile</a>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Inside The Zone Overlay ---

const InsideTheZoneOverlay = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  const facilityImages = [
    "https://res.cloudinary.com/dc3xqv19b/image/upload/v1771118581/Screenshot_2026-02-14_at_8.19.58_PM_trfjyo.png",
    "https://res.cloudinary.com/dc3xqv19b/image/upload/v1771037178/Screenshot_2025-12-06_at_4.38.17_PM_yopaq1.jpg",
    "https://res.cloudinary.com/dc3xqv19b/image/upload/v1771034631/Screenshot_2025-12-06_at_4.38.17_PM_ofesmp.jpg",
    "https://res.cloudinary.com/dc3xqv19b/image/upload/v1771034621/Screenshot_2025-12-06_at_4.37.41_PM_lucj30.jpg"
  ];

  return (
    <div className="fixed inset-0 z-[200] bg-[#0A192F] overflow-y-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="sticky top-0 z-30 bg-[#0A192F]/90 backdrop-blur-xl border-b border-white/10 p-4 sm:p-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img src={NAVBAR_LOGO_URL} className="h-10 sm:h-14" />
          <div>
            <h2 className="text-white font-black uppercase tracking-tighter text-lg sm:text-2xl italic leading-none">The Strike Zone</h2>
            <p className="text-[#FF1E1E] font-black uppercase tracking-[0.4em] text-[8px] sm:text-[10px] mt-1">Elite Performance Center</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 sm:p-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-[#FF1E1E] transition-all"
        >
          <X size={24} />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-24 relative z-10">
        <SectionHeader subtitle="FACILITY OVERVIEW" title={<>The <span className="text-[#FF1E1E]">Strike</span> Zone</>} light centered={false} />

        {/* Hero Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32 items-center">
          <div className="space-y-8">
            <p className="text-slate-300 text-xl font-light italic leading-relaxed max-w-xl">
              Nobleview, Indiana's premier indoor baseball and softball performance center. Owned and directed by Wes Whisler, The Strike Zone is where elite development meets systematic precision.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
               <div className="p-6 bg-white/5 border border-white/10 rounded-sm">
                 <p className="text-[9px] font-black uppercase tracking-widest text-[#FF1E1E] mb-2">Director</p>
                 <p className="text-white font-bold text-lg uppercase italic tracking-tight">Wes Whisler</p>
               </div>
               <div className="p-6 bg-white/5 border border-white/10 rounded-sm">
                 <p className="text-[9px] font-black uppercase tracking-widest text-[#FF1E1E] mb-2">Facility Type</p>
                 <p className="text-white font-bold text-lg uppercase italic tracking-tight">Indoor Performance</p>
               </div>
            </div>
          </div>
          <div className="relative">
             <div className="aspect-square bg-slate-800 rounded-sm overflow-hidden shadow-2xl">
               <img src={facilityImages[0]} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
             </div>
             <div className="absolute -bottom-10 -right-10 hidden sm:block">
                <div className="bg-[#FF1E1E] p-10 shadow-2xl">
                   <Target size={48} className="text-white" />
                </div>
             </div>
          </div>
        </div>

        {/* Offerings Grid */}
        <div className="mb-40">
           <SectionHeader subtitle="WHAT WE OFFER" title="Elite Instruction" light centered={false} />
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  title: "Hitting Instruction", 
                  icon: <Target />, 
                  bullets: ["Individual & Group Sessions", "Mechanics Efficiency", "Contact Consistency", "Video Analysis Feedback"],
                  img: facilityImages[1]
                },
                { 
                  title: "Pitching Development", 
                  icon: <Activity />, 
                  bullets: ["Pitch Design & Sequencing", "Velocity & Command", "Arm Care Programs", "Grip & Spin Analysis"],
                  img: facilityImages[2]
                },
                { 
                  title: "Fielding & Defensive", 
                  icon: <Layers />, 
                  bullets: ["Position-Specific Drills", "Footwork & Funneling", "Throwing Accuracy", "Game-Speed Simulation"],
                  img: facilityImages[3]
                },
                { 
                  title: "Agility & Running", 
                  icon: <Zap />, 
                  bullets: ["Acceleration Quickness", "Leadoffs & Steal Technique", "Sliding Mechanics", "Reading Field Situations"],
                  img: facilityImages[0]
                }
              ].map((item, idx) => (
                <div key={idx} className="group bg-white/5 border border-white/5 hover:border-[#FF1E1E]/40 transition-all flex flex-col">
                  <div className="aspect-video overflow-hidden">
                    <img src={item.img} className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-all duration-700" />
                  </div>
                  <div className="p-8 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="text-[#FF1E1E]">{item.icon}</div>
                      <h4 className="text-2xl font-bold uppercase italic tracking-tighter text-white">{item.title}</h4>
                    </div>
                    <ul className="space-y-3">
                      {item.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs font-medium text-slate-400 italic">
                          <CheckCircle2 size={12} className="text-[#FF1E1E] shrink-0 mt-0.5" /> {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* Training Formats & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-40">
           <div className="lg:col-span-5 space-y-12">
              <div>
                <SectionHeader subtitle="SCHEDULES" title="Training Formats" light centered={false} />
                <div className="space-y-6">
                   <div className="p-8 bg-white/5 border-l-4 border-[#FF1E1E]">
                      <h5 className="text-2xl font-bold uppercase italic tracking-tighter text-white mb-2">One-on-One Private Lessons</h5>
                      <p className="text-slate-400 text-sm italic">Personalized coaching tailored specifically to individual player goals.</p>
                   </div>
                   <div className="p-8 bg-white/5 border-l-4 border-white/20 hover:border-[#FF1E1E] transition-colors">
                      <h5 className="text-2xl font-bold uppercase italic tracking-tighter text-white mb-2">Group Sessions & Clinics</h5>
                      <p className="text-slate-400 text-sm italic">Small group training for competitive environments and team preparation.</p>
                   </div>
                   <div className="p-8 bg-white/5 border-l-4 border-white/20 hover:border-[#FF1E1E] transition-colors">
                      <h5 className="text-2xl font-bold uppercase italic tracking-tighter text-white mb-2">Team Rental Times</h5>
                      <p className="text-slate-400 text-sm italic">Reserved facility time for teams practicing skills and game prep.</p>
                   </div>
                </div>
              </div>
           </div>
           <div className="lg:col-span-7 bg-white p-12 sm:p-20 rounded-sm shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 text-[#0A192F] transform rotate-12">
                <ShieldCheck size={200} />
              </div>
              <div className="relative z-10 space-y-8">
                 <SectionHeader subtitle="THE BLUEPRINT" title="Instruction Style" centered={false} />
                 <p className="text-slate-600 font-bold italic text-lg leading-relaxed">
                   The coaching philosophy at The Strike Zone emphasizes repeatable movement patterns and athlete intelligence.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { t: "Efficient Mechanics", d: "Building repeatable movement patterns" },
                      { t: "Athlete Intelligence", d: "Teaching “why” as well as “how”" },
                      { t: "Accountability", d: "Ownership of personal development" },
                      { t: "Long-Term Growth", d: "Programs designed for ongoing progress" }
                    ].map((p, i) => (
                      <div key={i} className="space-y-1">
                        <h6 className="text-[#FF1E1E] font-black uppercase tracking-widest text-[10px]">{p.t}</h6>
                        <p className="text-[#0A192F] font-bold text-xs italic">{p.d}</p>
                      </div>
                    ))}
                 </div>
                 <div className="pt-8 border-t border-slate-100">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Wes Whisler's Professional Pedigree:</p>
                    <div className="flex flex-wrap gap-4">
                       <span className="px-4 py-2 bg-slate-100 text-[#0A192F] text-[10px] font-black uppercase italic tracking-tighter">UCLA Division I</span>
                       <span className="px-4 py-2 bg-slate-100 text-[#0A192F] text-[10px] font-black uppercase italic tracking-tighter">9 Year Pro Career</span>
                       <span className="px-4 py-2 bg-slate-100 text-[#0A192F] text-[10px] font-black uppercase italic tracking-tighter">MLB Pitcher</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Why Choose & Contact */}
        <div className="bg-[#FF1E1E] p-12 sm:p-24 rounded-sm grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <div className="space-y-8">
              <h4 className="text-white text-4xl sm:text-6xl font-black uppercase italic tracking-tighter leading-none">Why Families Choose The Strike Zone</h4>
              <ul className="space-y-4">
                 {[
                   "Video feedback integrated into training",
                   "Customized plans for each player’s age and ability",
                   "High-energy, professional environment",
                   "Coaches with MLB & Pro developmental experience",
                   "Indoor climate-controlled training all year"
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-4 text-white font-bold uppercase italic text-sm">
                     <CheckCircle2 size={18} /> {item}
                   </li>
                 ))}
              </ul>
           </div>
           <div className="bg-[#0A192F] p-12 shadow-2xl space-y-8">
              <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                <img src={NAVBAR_LOGO_URL} className="h-10" />
                <h5 className="text-white font-black uppercase italic tracking-tight text-xl leading-none">Contact Operations</h5>
              </div>
              <p className="text-slate-400 text-sm italic leading-relaxed">
                Address and seasonal schedules vary. For reservations, team rentals, or lesson scheduling, connect with our Director directly.
              </p>
              <div className="space-y-6">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full text-[#FF1E1E]"><Phone size={18} /></div>
                    <span className="text-white font-black uppercase italic text-lg tracking-tight">(310) 924-7684</span>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full text-[#FF1E1E]"><Mail size={18} /></div>
                    <span className="text-white font-black uppercase italic text-lg tracking-tight">wwbaseball@gmail.com</span>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full text-[#FF1E1E]"><MapPin size={18} /></div>
                    <span className="text-white font-black uppercase italic text-lg tracking-tight">Noblesville, Indiana</span>
                 </div>
              </div>
              <a href="mailto:wwbaseball@gmail.com" className="w-full inline-block text-center py-4 bg-white text-[#0A192F] font-black uppercase italic tracking-widest text-xs hover:bg-[#FF1E1E] hover:text-white transition-all">Schedule Session</a>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- Baseball Performance Systems Overlay ---

const PerformanceSystemsOverlay = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  const performanceImages = [
    "https://res.cloudinary.com/dc3xqv19b/image/upload/v1771119198/Screenshot_2026-02-14_at_8.32.36_PM_ra7cob.png",
    "https://res.cloudinary.com/dc3xqv19b/image/upload/v1771119195/Screenshot_2026-02-14_at_8.32.46_PM_tx1utl.png"
  ];

  return (
    <div className="fixed inset-0 z-[200] bg-[#0A192F] overflow-y-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="sticky top-0 z-30 bg-[#0A192F]/90 backdrop-blur-xl border-b border-white/10 p-4 sm:p-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img src={NAVBAR_LOGO_URL} className="h-10 sm:h-14" />
          <div>
            <h2 className="text-white font-black uppercase tracking-tighter text-lg sm:text-2xl italic leading-none">Performance Systems</h2>
            <p className="text-[#FF1E1E] font-black uppercase tracking-[0.4em] text-[8px] sm:text-[10px] mt-1">Structured Athlete Development</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 sm:p-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-[#FF1E1E] transition-all"
        >
          <X size={24} />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-24 relative z-10">
        {/* Intro */}
        <div className="text-center mb-32 space-y-8">
           <SectionHeader subtitle="PERFORMANCE PROTOCOL" title={<>Baseball <span className="text-[#FF1E1E]">Performance</span> Systems</>} light centered={true} />
           <p className="max-w-3xl mx-auto text-slate-300 text-lg sm:text-2xl leading-relaxed font-light italic">
             "At USAthletic, our Baseball Performance Systems are built to develop the complete baseball athlete, not just isolated skills. Every system is structured, progressive, and rooted in long-term development."
           </p>
        </div>

        {/* Focal Points Grid */}
        <div className="mb-40">
           <SectionHeader subtitle="THE CORE ARCHITECTURE" title="Systems Focus" light centered={false} />
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { t: "Strength & Power", d: "Foundational strength and rotational power to improve bat speed and throwing velocity while protecting joints." },
                { t: "Speed & Agility", d: "Emphasis on first-step quickness, sprint mechanics, deceleration, and game-ready agility." },
                { t: "Mobility Quality", d: "Prioritizing hip, shoulder, and thoracic mobility to support durability and efficiency." },
                { t: "Arm Care System", d: "Integrated structured arm care to support throwing volume and long-term health." },
                { t: "Energy Systems", d: "Baseball-specific conditioning for repeated high-intensity efforts." },
                { t: "Movement Patterns", d: "Focus on repeatable, professional-grade mechanics that transfer to game situations." }
              ].map((p, i) => (
                <div key={i} className="p-10 bg-white/5 border border-white/5 hover:border-[#FF1E1E]/50 transition-all rounded-sm group">
                  <div className="w-12 h-12 bg-[#FF1E1E]/10 flex items-center justify-center rounded-sm mb-8 text-[#FF1E1E] group-hover:scale-110 transition-transform">
                    <Zap size={24} />
                  </div>
                  <h4 className="text-white font-bold uppercase italic text-2xl mb-4 tracking-tighter">{p.t}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed italic">{p.d}</p>
                </div>
              ))}
           </div>
        </div>

        {/* Tech Integration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-40 items-center">
           <div className="space-y-12">
              <SectionHeader subtitle="OBJECTIVE FEEDBACK" title="Tech-Driven Lab" light centered={false} />
              <div className="space-y-10">
                 <div className="p-8 bg-white/5 border-l-4 border-[#FF1E1E] rounded-sm">
                    <div className="flex items-center gap-4 mb-4">
                       <BarChart3 className="text-[#FF1E1E]" />
                       <h5 className="text-white font-bold uppercase italic text-2xl tracking-tighter">Rapsodo Integration</h5>
                    </div>
                    <p className="text-slate-400 text-sm italic mb-6">Capturing detailed metrics to support mechanical refinement and skill transfer.</p>
                    <div className="grid grid-cols-2 gap-4">
                       {["Pitch Velocity", "Spin Efficiency", "Exit Velocity", "Launch Angle"].map((m, i) => (
                         <div key={i} className="flex items-center gap-2 text-white font-bold text-[10px] uppercase tracking-widest"><CheckCircle2 size={12} className="text-[#FF1E1E]" /> {m}</div>
                       ))}
                    </div>
                 </div>
                 <div className="p-8 bg-white/5 border-l-4 border-white/20 rounded-sm">
                    <div className="flex items-center gap-4 mb-4">
                       <Target className="text-white" />
                       <h5 className="text-white font-bold uppercase italic text-2xl tracking-tighter">TrackMan Integration</h5>
                    </div>
                    <p className="text-slate-400 text-sm italic mb-6">Advanced ball-tracking for deeper evaluation of performance trends over time.</p>
                    <div className="grid grid-cols-2 gap-4">
                       {["Release Stats", "Spin Axis", "Movement Vectors", "Spray Direction"].map((m, i) => (
                         <div key={i} className="flex items-center gap-2 text-white font-bold text-[10px] uppercase tracking-widest"><CheckCircle2 size={12} className="text-white/40" /> {m}</div>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
           <div className="relative">
              <img src={performanceImages[0]} className="rounded-sm shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 border border-white/10" />
              <div className="absolute -top-6 -right-6 bg-[#FF1E1E] p-4 text-white font-black uppercase italic text-xs shadow-2xl">Data Enhanced</div>
           </div>
        </div>

        {/* Philosophy Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-40">
           <div className="space-y-6">
              <h4 className="text-white font-bold uppercase italic text-3xl border-b border-white/10 pb-4 tracking-tighter">Systemized, Not Random</h4>
              <p className="text-slate-400 italic leading-relaxed">Our performance training follows a system-based approach, meaning training is progressive and periodized to align with in-season and off-season demands.</p>
              <ul className="space-y-3">
                 {["Workload Adjustment", "Training Age Calibration", "Movement Quality Decisions"].map((item, i) => (
                   <li key={i} className="text-white/70 font-bold uppercase italic text-xs flex items-center gap-3"><div className="w-1.5 h-1.5 bg-[#FF1E1E] rounded-full"/>{item}</li>
                 ))}
              </ul>
           </div>
           <div className="space-y-6">
              <h4 className="text-white font-bold uppercase italic text-3xl border-b border-white/10 pb-4 tracking-tighter">Skill Integration</h4>
              <p className="text-slate-400 italic leading-relaxed">Systems are designed to complement on-field training, not compete with it. Strength and speed are coordinated with positional skill demands.</p>
              <ul className="space-y-3">
                 {["Move More Efficiently", "Produce Force Effectively", "Apply Data Intelligently"].map((item, i) => (
                   <li key={i} className="text-white/70 font-bold uppercase italic text-xs flex items-center gap-3"><div className="w-1.5 h-1.5 bg-[#FF1E1E] rounded-full"/>{item}</li>
                 ))}
              </ul>
           </div>
        </div>

        {/* CTA & Ranks */}
        <div className="bg-white p-12 sm:p-24 rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-16">
           <div className="lg:col-span-8 space-y-8">
              <SectionHeader subtitle="TARGET DEMOGRAPHICS" title="Who These Systems Are For" light={false} centered={false} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                 {[
                   { t: "Elite Development", d: "Youth and High School players seeking systematic growth." },
                   { t: "Competitive Athletes", d: "Measurable improvement for high-output performers." },
                   { t: "Long-Term Mindset", d: "Athletes committed to development, not shortcuts." },
                   { t: "Process Driven", d: "Players preparing for high-volume competitive seasons." }
                 ].map((p, i) => (
                   <div key={i} className="space-y-2">
                      <p className="text-[#FF1E1E] font-black uppercase tracking-widest text-[10px]">{p.t} </p>
                      <p className="text-[#0A192F] font-bold italic text-sm">{p.d}</p>
                   </div>
                 ))}
              </div>
           </div>
           <div className="lg:col-span-4 bg-[#FF1E1E] p-12 flex flex-col justify-center items-center text-center shadow-2xl rounded-sm">
              <BarChart3 size={48} className="text-[#0A192F] mb-6" />
              <h5 className="text-[#0A192F] font-black uppercase italic text-2xl mb-8">Ready to measure progress?</h5>
              <button 
                onClick={onClose}
                className="px-8 py-4 bg-[#0A192F] text-white font-black uppercase italic text-[10px] tracking-widest hover:bg-white hover:text-[#0A192F] transition-all"
              >
                Inquire Now
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- Position-Focused Development Overlay ---

const PositionDevelopmentOverlay = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[#0A192F] overflow-y-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="sticky top-0 z-30 bg-[#0A192F]/90 backdrop-blur-xl border-b border-white/10 p-4 sm:p-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img src={NAVBAR_LOGO_URL} className="h-10 sm:h-14" />
          <div>
            <h2 className="text-white font-black uppercase tracking-tighter text-lg sm:text-2xl italic leading-none">Position-Focused Development</h2>
            <p className="text-[#FF1E1E] font-black uppercase tracking-[0.4em] text-[8px] sm:text-[10px] mt-1">Specialized Performance Training</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 sm:p-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-[#FF1E1E] transition-all"
        >
          <X size={24} />
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 sm:py-24">
        <SectionHeader subtitle="SPECIALIZED PERFORMANCE TRAINING" title={<>Position-Focused <span className="text-[#FF1E1E]">Development</span></>} light centered={true} />
        
        <div className="text-center mb-20 space-y-6">
          <p className="text-slate-300 text-lg leading-relaxed font-light italic max-w-2xl mx-auto">
            Baseball performance is position dependent. Each role on the field has unique movement demands, physical requirements, and performance metrics. Our Position-Focused Development model ensures athletes train with intent that matches what the game actually asks of them.
          </p>
          <p className="text-[#FF1E1E] font-black uppercase tracking-[0.3em] text-xs pt-4">Select a position below to explore how development is tailored.</p>
        </div>

        <div className="space-y-24 pb-20">
          {/* Positions */}
          {[
            { 
              title: "Pitcher", 
              icon: "🔴", 
              desc: "Pitcher development prioritizes efficient force transfer, repeatable mechanics, and arm durability. Training balances velocity development with command, movement quality, and long-term health.",
              focus: ["Lower-body driven power and sequencing", "Consistent release patterns", "Pitch movement and deception", "Arm care, recovery, and workload management"],
              metrics: ["Velocity (fastball and off-speed)", "Spin Rate and Spin Efficiency", "Vertical and Horizontal Break", "Release Height and Extension", "Strike Percentage and Miss Rate"],
              footer: "Pitchers learn how changes in movement and intent show up in measurable outcomes."
            },
            { 
              title: "Catcher", 
              icon: "🟡", 
              desc: "Catchers require a rare blend of mobility, strength, reactivity, and leadership. Development focuses on durability and efficiency under constant workload.",
              focus: ["Receiving and blocking efficiency", "Transfer speed and throw accuracy", "Hip, ankle, and thoracic mobility", "Explosive movement from constrained positions"],
              metrics: ["Pop Time", "Throw Velocity to Second Base", "Exchange Time", "Throw Accuracy", "Workload and Recovery Indicators"],
              footer: "Catchers are trained to stay athletic, durable, and effective over long seasons."
            },
            { 
              title: "Infield (IF)", 
              icon: "⚪", 
              desc: "Infielders must operate with a fast internal clock. Training emphasizes first-step quickness, clean footwork, and efficient transitions.",
              focus: ["Pre-pitch positioning and anticipation", "Lateral movement and deceleration", "Glove-to-hand efficiency", "Throwing accuracy from multiple arm angles"],
              metrics: ["First-Step Reaction Time", "Throw Velocity and Accuracy", "Time to Release", "Lateral Movement Efficiency", "Consistency Under Time Pressure"],
              footer: "Infielders train to move efficiently and make decisive plays at game speed."
            },
            { 
              title: "Outfield (OF)", 
              icon: "⚪", 
              desc: "Outfielders must combine speed, tracking ability, and long-throw efficiency. Development emphasizes range, confidence, and communication.",
              focus: ["First step and route efficiency", "Ball tracking and depth perception", "Catch mechanics on the move", "Crow hop and long-throw mechanics"],
              metrics: ["Sprint Speed and Acceleration", "Route Efficiency", "Throw Velocity and Distance", "Time to Target", "Catch Success Rate on the Move"],
              footer: "Outfielders train to cover ground, control space, and impact the game defensively."
            },
            { 
              title: "Hitter", 
              icon: "⚫", 
              desc: "Hitting development is individualized. Training focuses on bat speed, contact quality, and adjustability, not cookie-cutter swings.",
              focus: ["Swing sequencing and efficiency", "Rotational power and bat speed", "Plate approach and pitch selection", "Adjustments to different pitch types and locations"],
              metrics: ["Exit Velocity", "Launch Angle", "Bat Speed", "Hard-Hit Percentage", "Contact Consistency"],
              footer: "Hitters learn how intent, timing, and mechanics influence results."
            }
          ].map((pos, idx) => (
            <section key={idx} className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full text-[#0A192F] font-bold">{pos.icon}</div>
                <h2 className="text-2xl font-bold uppercase italic tracking-tighter text-white">{pos.title}</h2>
              </div>
              <p className="text-slate-300 italic leading-relaxed">
                {pos.desc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <h3 className="text-[#FF1E1E] font-black uppercase tracking-widest text-[9px]">Development Focus</h3>
                  <ul className="space-y-2">
                    {pos.focus.map((f, i) => (
                      <li key={i} className="flex gap-3 text-white/70 text-sm font-bold uppercase italic"><Zap size={14} className="text-[#FF1E1E] shrink-0 mt-0.5" /> {f}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className="text-[#FF1E1E] font-black uppercase tracking-widest text-[9px]">Key Metrics Tracked</h3>
                  <ul className="space-y-2">
                    {pos.metrics.map((m, i) => (
                      <li key={i} className="flex gap-3 text-white/70 text-sm font-bold uppercase italic"><CheckCircle2 size={14} className="text-white/40 shrink-0 mt-0.5" /> {m}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest border-t border-white/5 pt-6">{pos.footer}</p>
            </section>
          ))}

          {/* Integration & Standard */}
          <div className="space-y-12 pt-16 border-t border-white/10">
            <div className="space-y-6">
               <h3 className="text-2xl font-bold uppercase italic tracking-tighter text-white">Integrated With Performance Systems</h3>
               <p className="text-slate-400 italic">Position-Focused Development works hand-in-hand with our Baseball Performance Systems, ensuring:</p>
               <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {["Strength and speed training match positional demands", "Workloads are appropriate for in-season and off-season phases", "Movement quality supports skill execution", "Technology reinforces learning, not noise"].map((item, i) => (
                    <li key={i} className="p-4 bg-white/5 border border-white/5 text-xs text-white/60 font-bold uppercase tracking-tight italic flex items-center gap-3"><Zap size={12} className="text-[#FF1E1E]"/> {item}</li>
                  ))}
               </ul>
               <p className="text-white font-bold uppercase italic text-xl pt-4 tracking-tighter">Athletes don’t just train harder. <span className="text-[#FF1E1E]">They train smarter.</span></p>
            </div>

            <div className="space-y-6">
               <h3 className="text-2xl font-bold uppercase italic tracking-tighter text-white">The USAthletic Standard</h3>
               <p className="text-slate-400 italic">Position-Focused Development is driven by:</p>
               <div className="flex flex-wrap gap-4">
                  {["Intentional coaching", "Position-specific systems", "Objective metrics", "Accountability and ownership", "Long-term development over shortcuts"].map((item, i) => (
                    <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 text-white/40 text-[10px] font-black uppercase tracking-widest italic">{item}</span>
                  ))}
               </div>
            </div>
          </div>
        </div>

        <div className="text-center pb-24">
           <button 
             onClick={onClose}
             className="px-16 py-6 bg-white text-[#0A192F] font-black uppercase italic tracking-widest hover:bg-[#FF1E1E] hover:text-white transition-all shadow-2xl"
           >
             Return to Training
           </button>
        </div>
      </div>
    </div>
  );
};

// --- Hitting Manual Overlay ---

const HittingManual = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[#0A192F] overflow-y-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="sticky top-0 z-30 bg-[#0A192F]/90 backdrop-blur-xl border-b border-white/10 p-4 sm:p-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img src={NAVBAR_LOGO_URL} className="h-10 sm:h-14" />
          <div>
            <h2 className="text-white font-black uppercase tracking-tighter text-lg sm:text-2xl italic leading-none">Hitting Manual</h2>
            <p className="text-[#FF1E1E] font-black uppercase tracking-[0.4em] text-[8px] sm:text-[10px] mt-1">Elite Hitting Philosophy</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 sm:p-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-[#FF1E1E] transition-all"
        >
          <X size={24} />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-24">
        <SectionHeader subtitle="ELITE HITTING PHILOSOPHY" title="Hitting Manual" light centered={true} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {HITTING_MANUAL_DATA.map((item) => (
            <div key={item.id} className="group bg-white/5 border border-white/10 p-8 rounded-sm hover:border-[#FF1E1E]/50 transition-all flex flex-col h-full">
              <div className="space-y-4 mb-6">
                <h3 className="text-white font-bold uppercase italic text-xl leading-tight tracking-tighter">
                  <span className="text-[#FF1E1E] mr-2">#{item.id}</span>
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm italic leading-relaxed">{item.content}</p>
              </div>
              
              <div className="mt-auto space-y-6">
                <div className="space-y-2">
                  <p className="text-[9px] font-black uppercase text-[#FF1E1E] tracking-widest">Focus Areas:</p>
                  <div className="flex flex-wrap gap-2">
                    {item.focus.map((f, i) => (
                      <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] text-white/60 font-bold uppercase italic">{f}</span>
                    ))}
                  </div>
                </div>
                
                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 text-[#FF1E1E] font-black uppercase tracking-widest text-[10px] hover:gap-3 transition-all pt-4 border-t border-white/5 w-full"
                >
                  Deep Dive Resource <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
           <button 
             onClick={onClose}
             className="px-12 py-4 border border-white/20 text-white font-black uppercase italic hover:bg-white/10 transition-all"
           >
             Close Manual
           </button>
        </div>
      </div>
    </div>
  );
};

// --- Start Training Overlay (New) ---

const StartTrainingOverlay = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[#0A192F] overflow-y-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="sticky top-0 z-30 bg-[#0A192F]/90 backdrop-blur-xl border-b border-white/10 p-4 sm:p-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img src={NAVBAR_LOGO_URL} className="h-10 sm:h-14" />
          <div>
            <h2 className="text-white font-black uppercase tracking-tighter text-lg sm:text-2xl italic leading-none">Start Training</h2>
            <p className="text-[#FF1E1E] font-black uppercase tracking-[0.4em] text-[8px] sm:text-[10px] mt-1">Begin Your Journey</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 sm:p-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-[#FF1E1E] transition-all"
        >
          <X size={24} />
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 sm:py-24">
        <div className="text-center mb-16">
          <SectionHeader subtitle="GET STARTED" title="Start Training" light centered={true} />
          <p className="text-slate-300 text-xl font-light italic leading-relaxed max-w-3xl mx-auto mt-8">
            Training at USAthletic begins with intent. Every athlete enters a development environment built on accountability, consistency, and process-driven growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white/5 border-l-4 border-[#FF1E1E] p-8 sm:p-10 rounded-sm space-y-8">
            <h3 className="text-white font-bold uppercase italic text-2xl tracking-tighter">Getting Started Includes:</h3>
            <ul className="space-y-6">
              {[
                "An initial assessment to understand movement, skill, and training history",
                "Placement into the appropriate development track",
                "Clear expectations and measurable benchmarks",
                "Ongoing coaching and feedback"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-white/80 font-bold uppercase italic text-sm">
                  <CheckCircle2 size={18} className="text-[#FF1E1E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#FF1E1E] p-10 rounded-sm flex flex-col justify-center shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-1/4 -translate-y-1/4 rotate-12">
               <Send size={160} />
            </div>
            <div className="relative z-10 space-y-6">
              <h4 className="text-[#0A192F] font-black uppercase italic text-2xl tracking-tight leading-none mb-4">Ready to Begin?</h4>
              <p className="text-[#0A192F] font-bold text-sm opacity-90 leading-relaxed italic">
                To begin training or ask questions about next steps, email or call Wes Whisler directly to get started.
              </p>
              <div className="space-y-4 pt-4">
                <a href="mailto:wwbaseball@gmail.com" className="flex items-center gap-3 group/link">
                  <div className="w-10 h-10 bg-[#0A192F] text-white flex items-center justify-center rounded-full group-hover/link:scale-110 transition-transform">
                    <Mail size={18} />
                  </div>
                  <span className="text-[#0A192F] font-black uppercase text-sm tracking-tight border-b-2 border-[#0A192F]/20 group-hover/link:border-[#0A192F] transition-all">wwbaseball@gmail.com</span>
                </a>
                <a href="tel:3109247684" className="flex items-center gap-3 group/link">
                  <div className="w-10 h-10 bg-[#0A192F] text-white flex items-center justify-center rounded-full group-hover/link:scale-110 transition-transform">
                    <Phone size={18} />
                  </div>
                  <span className="text-[#0A192F] font-black uppercase text-sm tracking-tight border-b-2 border-[#0A192F]/20 group-hover/link:border-[#0A192F] transition-all">(310) 924-7684</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center pt-12 pb-24 border-t border-white/10">
          <p className="text-white text-2xl sm:text-3xl font-black uppercase italic tracking-tighter mb-12">
            Start training with purpose and <span className="text-[#FF1E1E]">take ownership</span> of your development.
          </p>
          <button 
            onClick={onClose}
            className="px-16 py-6 bg-white text-[#0A192F] font-black uppercase italic tracking-widest hover:bg-[#FF1E1E] hover:text-white transition-all shadow-2xl"
          >
            I'm Ready
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Standards Overlay ---

const StandardsOverlay = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[#0A192F] overflow-y-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="sticky top-0 z-30 bg-[#0A192F]/90 backdrop-blur-xl border-b border-white/10 p-4 sm:p-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img src={NAVBAR_LOGO_URL} className="h-10 sm:h-14" />
          <div>
            <h2 className="text-white font-black uppercase tracking-tighter text-lg sm:text-2xl italic leading-none">The Standards</h2>
            <p className="text-[#FF1E1E] font-black uppercase tracking-[0.4em] text-[8px] sm:text-[10px] mt-1">Foundational Pillars</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 sm:p-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-[#FF1E1E] transition-all"
        >
          <X size={24} />
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 sm:py-24">
        <div className="text-center mb-24 space-y-8">
           <SectionHeader subtitle="FOUNDATIONAL PILLARS" title={STANDARDS_INTRO.headline} light centered={true} />
           <p className="text-slate-300 text-xl font-light italic leading-relaxed max-w-2xl mx-auto">
             {STANDARDS_INTRO.body}
           </p>
           <div className="inline-block bg-[#FF1E1E] text-white px-12 py-6 text-5xl sm:text-7xl font-black tracking-[0.2em] italic shadow-2xl rounded-sm">
             {STANDARDS_INTRO.equation}
           </div>
        </div>

        <div className="space-y-24">
          {STANDARDS.map((std, idx) => (
            <div key={idx} className="group border-l-4 border-white/10 hover:border-[#FF1E1E] pl-8 sm:pl-12 transition-all space-y-6">
              <div className="space-y-2">
                <span className="text-[#FF1E1E] font-black text-6xl italic opacity-20 group-hover:opacity-100 transition-opacity leading-none block mb-2">
                  {std.id || (idx + 1)}
                </span>
                <h2 className="text-2xl font-bold uppercase italic tracking-tighter text-white">{std.title}</h2>
              </div>
              
              {std.description && (
                <p className="text-slate-400 text-lg italic leading-relaxed max-w-2xl">
                  {std.description}
                </p>
              )}

              {std.bullets && (
                <ul className="space-y-4">
                  {std.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-4 text-white/70 font-bold uppercase italic text-sm sm:text-base">
                      <Zap size={18} className="text-[#FF1E1E] shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {std.footer && (
                <p className="text-[#FF1E1E] font-black uppercase tracking-widest text-[10px] sm:text-xs pt-6 border-t border-white/5 italic">
                  {std.footer}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-32 pb-24 text-center">
           <button 
             onClick={onClose}
             className="px-16 py-8 bg-white text-[#0A192F] font-black uppercase italic tracking-[0.2em] hover:bg-[#FF1E1E] hover:text-white transition-all shadow-2xl"
           >
             I Commit To The Standard
           </button>
        </div>
      </div>
    </div>
  );
};

// --- Page Sections ---

const Navbar = ({ onStartTrainingClick, onTeamsClick, onStandardsClick, onZoneClick }: { onStartTrainingClick: () => void, onTeamsClick: () => void, onStandardsClick: () => void, onZoneClick: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inside The Zone', href: '#', onClick: (e: any) => { e.preventDefault(); onZoneClick(); } },
    { name: 'Start Training', href: '#', onClick: (e: any) => { e.preventDefault(); onStartTrainingClick(); } },
    { name: 'Baseball IQ', href: 'https://basiqs.com/', external: true },
    { name: 'Teams', href: '#', onClick: (e: any) => { e.preventDefault(); onTeamsClick(); } },
    { name: 'Standards', href: '#', onClick: (e: any) => { e.preventDefault(); onStandardsClick(); } },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'bg-white py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-[1600px] mx-auto px-4 lg:px-12 flex items-center justify-between">
        <div className="hidden md:flex flex-1 space-x-12">
          {navLinks.slice(0, 3).map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={link.onClick}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className={`text-[12px] font-extrabold uppercase tracking-[0.35em] ${scrolled ? 'text-[#0A192F]' : 'text-white'}`}
            >
              <NavLinkContent name={link.name} />
            </a>
          ))}
        </div>
        <div className="px-14">
          <a href="#"><img src={NAVBAR_LOGO_URL} alt="USA" className={scrolled ? 'h-16' : 'h-24'} style={{ transform: 'scale(1.5)', transformOrigin: 'center' }} /></a>
        </div>
        <div className="hidden md:flex flex-1 justify-end items-center space-x-12">
          {navLinks.slice(3).map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={link.onClick}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className={`text-[12px] font-extrabold uppercase tracking-[0.35em] ${scrolled ? 'text-[#0A192F]' : 'text-white'}`}
            >
              <NavLinkContent name={link.name} />
            </a>
          ))}
          <a 
            href={BOOKING_LINK} 
            target="_blank" 
            rel="noopener noreferrer" 
            className={`px-8 py-3 text-[15px] font-black uppercase transition-all bg-white text-[#FF1E1E] border border-[#FF1E1E] shadow-sm hover:bg-[#FF1E1E] hover:text-white rounded-full`}
          >
            Member Training Access
          </a>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className={`md:hidden ${scrolled ? 'text-[#0A192F]' : 'text-white'}`}><Menu size={24} /></button>
      </div>
      {/* Mobile Menu --- */}
      {isOpen && (
        <div className="fixed inset-0 bg-white z-[60] p-6 flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <img src={NAVBAR_LOGO_URL} className="h-12" style={{ transform: 'scale(1.5)', transformOrigin: 'center' }} />
            <button onClick={() => setIsOpen(false)} className="text-[#0A192F]"><X size={32} /></button>
          </div>
          <div className="space-y-6">
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => {
                  if(link.onClick) link.onClick(e);
                  setIsOpen(false);
                }}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="text-3xl font-black block uppercase italic tracking-tighter"
              >
                <NavLinkContent name={link.name} />
              </a>
            ))}
          </div>
          <a 
            href={BOOKING_LINK} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="mt-auto w-full bg-white text-[#FF1E1E] border-2 border-[#FF1E1E] py-5 text-center font-black uppercase text-lg italic rounded-full"
          >
            Member Training Access
          </a>
        </div>
      )}
    </nav>
  );
};

const Hero = ({ onStartTrainingClick }: { onStartTrainingClick: () => void }) => (
  <div className="relative min-h-screen bg-[#0A192F] flex flex-col items-center justify-center overflow-hidden">
    <img src={HERO_BACKGROUND_IMAGE} className="absolute inset-0 w-full h-full object-cover opacity-10" />
    <div className="relative z-10 text-center space-y-12 px-4">
      <div className="inline-flex items-center gap-4 reveal" style={{ animationDelay: '0.1s' }}>
        <div className="h-[1px] w-20 bg-white/30 hidden sm:block"></div>
        <span className="text-white font-black uppercase tracking-[0.2em] sm:tracking-[0.5em] text-sm sm:text-2xl italic">The Strike Zone</span>
        <div className="h-[1px] w-20 bg-white/30 hidden sm:block"></div>
      </div>
      <h1 className="flex flex-col reveal" style={{ animationDelay: '0.3s' }}>
        <span className="text-white text-6xl md:text-9xl font-bold uppercase tracking-tight antialiased italic">USAthletic</span>
        <span className="text-[#FF1E1E] text-xl md:text-4xl font-medium uppercase tracking-[0.4em] sm:tracking-[0.8em] mt-2">Baseball</span>
      </h1>
      <p className="text-slate-300 max-w-2xl mx-auto italic reveal" style={{ animationDelay: '0.5s' }}>Forging the next generation of American leaders on the diamond through discipline and precision training.</p>
      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center reveal" style={{ animationDelay: '0.7s' }}>
        <button onClick={onStartTrainingClick} className="px-12 py-4 bg-[#FF1E1E] text-white font-black uppercase italic hover:bg-white hover:text-[#0A192F] transition-all w-full sm:w-auto">Start Training</button>
        <a href="#training" className="px-12 py-4 border border-white/20 text-white font-black uppercase italic hover:bg-white/10 transition-all w-full sm:w-auto">Explore Programs</a>
      </div>
    </div>
  </div>
);

const LeadershipSection = () => (
  <section id="leadership" className="py-24 bg-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
      <div className="relative">
        <div className="aspect-[4/5] bg-slate-100 rounded-sm overflow-hidden shadow-2xl relative group">
          <img src={WES_WHISLER_IMAGE} alt="Wes Whisler" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
        {/* Badges Overlay --- */}
        <div className="absolute bottom-6 left-6 flex flex-col gap-2">
           <div className="bg-white p-4 shadow-xl border border-slate-100 flex items-center gap-4 min-w-[200px]">
             <div className="text-[#FF1E1E]"><Award size={20} /></div>
             <div>
               <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">Career Drafted</p>
               <p className="text-[11px] font-bold text-[#0A192F] leading-none">53rd Overall MLB Draft</p>
             </div>
           </div>
           <div className="bg-white p-4 shadow-xl border border-slate-100 flex items-center gap-4 min-w-[200px]">
             <div className="text-[#FF1E1E]"><Star size={20} /></div>
             <div>
               <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">State Honor</p>
               <p className="text-[11px] font-bold text-[#0A192F] leading-none">Indiana Mr. Baseball</p>
             </div>
           </div>
        </div>
      </div>
      
      <div className="space-y-8 pt-4">
        <div>
          <h2 className="text-5xl md:text-7xl font-black text-[#0A192F] mb-2 tracking-tight">Wes Whisler</h2>
          <div className="space-y-1">
            <p className="text-[#FF1E1E] text-[11px] font-black uppercase tracking-[0.5em]">Founder & Player Development</p>
            <div className="h-1 w-12 bg-[#FF1E1E] mt-4" />
          </div>
        </div>

        <p className="text-[17px] font-black italic uppercase text-[#0A192F] leading-snug font-condensed tracking-tight">
          "MY APPROACH IS SHAPED BY FIRSTHAND EXPERIENCE AT EVERY LEVEL OF THE GAME. EFFICIENCY IS EARNED THROUGH INTELLIGENCE AND DISCIPLINE."
        </p>

        <p className="text-slate-600 leading-relaxed text-[15px] font-light">
          Wes Whisler is a former Major League Baseball pitcher and veteran of professional baseball for over nine seasons. Selected 53rd overall by the Chicago White Sox, Whisler's career includes stints with the White Sox and Florida Martins organizations at the Major League level. 
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 bg-slate-50 border-l-4 border-[#FF1E1E] rounded-sm">
            <h4 className="text-[10px] font-black uppercase text-[#FF1E1E] mb-2 tracking-widest">Collegiate</h4>
            <p className="text-[13px] font-bold text-[#0A192F]">UCLA NCAA Division I</p>
          </div>
          <div className="p-5 bg-slate-50 border-l-4 border-[#FF1E1E] rounded-sm">
            <h4 className="text-[10px] font-black uppercase text-[#FF1E1E] mb-2 tracking-widest">Summer League</h4>
            <p className="text-[13px] font-bold text-[#0A192F]">Outstanding Pro Prospect (CCBL)</p>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-100">
           <h4 className="text-[11px] font-black uppercase tracking-widest text-[#0A192F]">Professional Philosophy</h4>
           <div className="grid grid-cols-2 gap-y-3">
              {['Efficient Mechanics', 'High-Stakes Accountability', 'Intelligent Training', 'Long-Term Athlete Development'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-[#FF1E1E] rounded-full" />
                  <span className="text-xs font-bold text-slate-500 italic uppercase tracking-tighter">{item}</span>
                </div>
              ))}
           </div>
        </div>

        <div className="pt-8 flex items-center justify-between">
           <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Resident of Noblesville, IN</p>
           <a href="mailto:wwbaseball@gmail.com" className="flex items-center gap-2 text-[#FF1E1E] font-black uppercase tracking-widest text-[10px] hover:gap-3 transition-all">
             Book A Session <ArrowRight size={14} />
           </a>
        </div>
      </div>
    </div>
  </section>
);

const InsideTheZoneSection = () => (
  <section id="zone" className="py-24 bg-[#FAFAFA] border-t border-slate-100">
    <div className="max-w-7xl mx-auto px-4 lg:px-12">
      <SectionHeader subtitle="FACILITY & MEMBERSHIPS" title={<span className="italic">Inside The Zone</span>} />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        <div className="lg:col-span-5 bg-[#0A192F] text-white p-10 rounded-sm shadow-2xl">
          <h3 className="text-2xl font-black uppercase italic mb-8 flex items-center gap-3">
            <Target className="text-[#FF1E1E]" /> Facility Operations
          </h3>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="shrink-0 w-8 h-8 bg-[#FF1E1E] flex items-center justify-center rounded-sm"><MapPin size={16} /></div>
              <p className="text-sm font-medium leading-relaxed italic opacity-90">
                The premier indoor facility: <span className="text-[#FF1E1E] font-black italic text-lg">The Strike Zone</span>.
              </p>
            </li>
            <li className="flex gap-4">
              <div className="shrink-0 w-8 h-8 bg-[#FF1E1E] flex items-center justify-center rounded-sm"><Clock size={16} /></div>
              <p className="text-sm font-medium leading-relaxed italic opacity-90">
                24/7/365 access available. Operating with individual and team memberships.
              </p>
            </li>
            <li className="flex gap-4">
              <div className="shrink-0 w-8 h-8 bg-[#FF1E1E] flex items-center justify-center rounded-sm"><Users size={16} /></div>
              <p className="text-sm font-medium leading-relaxed italic opacity-90">
                Individual/group lessons (30/60 min). Focused on <span className="text-white font-black italic">Pitching, Hitting, and Fielding</span>.
              </p>
            </li>
          </ul>
        </div>
        
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white p-8 border-t-4 border-[#FF1E1E] shadow-xl rounded-sm hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-black uppercase italic text-[#0A192F]">Summer Break</h4>
              <span className="text-[#FF1E1E] font-black">$150</span>
            </div>
            <p className="text-slate-500 text-[10px] mb-6 uppercase tracking-widest font-black">3 Month Membership</p>
            <p className="text-xs italic font-bold text-[#0A192F]/70">For college athletes home over break. 24/7 access.</p>
          </div>
          
          <div className="bg-white p-8 border-t-4 border-[#FF1E1E] shadow-xl rounded-sm hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-black uppercase italic text-[#0A192F]">Winter Break</h4>
              <span className="text-[#FF1E1E] font-black">$40</span>
            </div>
            <p className="text-slate-500 text-[10px] mb-6 uppercase tracking-widest font-black">4 Month Membership</p>
            <p className="text-xs italic font-bold text-[#0A192F]/70">Seasonal facility usage for returning local athletes.</p>
          </div>
          
          <div className="sm:col-span-2 bg-[#0A192F] text-white p-10 border-l-8 border-[#FF1E1E] rounded-sm relative overflow-hidden group">
            <h4 className="text-2xl font-black uppercase italic mb-2 relative z-10">Annual Family Membership</h4>
            <p className="text-white/40 text-xs mb-8 uppercase tracking-[0.2em] font-black relative z-10">Year-long training for the entire family</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-3">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#FF1E1E]">Trimester Schedule:</p>
                <ul className="text-xs space-y-2 italic font-medium">
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF1E1E] rounded-full"/>Jan 1st - April 30th</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF1E1E] rounded-full"/>May 1st - August 30th</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF1E1E] rounded-full"/>Sept 1st - Year End</li>
                </ul>
              </div>
              <div className="text-right flex flex-col justify-end">
                <p className="text-[#FF1E1E] text-4xl font-black">$375 / Year</p>
                <p className="text-[9px] uppercase tracking-widest opacity-40 mt-1 font-black">Or $150 per trimester</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TestimonialsSection = () => {
  const individualTestimonials = [
    {
      name: "Marcus Thorne",
      program: "Collegiate Bridge Program",
      quote: "The mental shifts I made here were as important as the physical gains. USAthletic taught me that elite competition is won in the quiet hours of disciplined process.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      name: "Jordan Evans",
      program: "Elite HS Development",
      quote: "Before USAthletic, I just worked hard. Now, I work with intention. The metrics don't lie, and the culture of accountability keeps me at my best every day.",
      image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      name: "Elena Rossi",
      program: "Softball Performance Lab",
      quote: "USAthletic is more than a gym; it's a family of high-performers. The standards here pushed me to reach for goals I thought were years away.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white border-t border-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <SectionHeader subtitle="PARENT & ATHLETE VOICES" title="The Culture of Excellence" />
        
        <div className="max-w-5xl mx-auto bg-[#0A192F] p-8 sm:p-20 shadow-2xl border-l-8 border-[#FF1E1E] relative rounded-sm mb-20">
          <Quote size={160} className="absolute top-8 left-8 text-white/[0.03] -z-0" />
          <p className="text-white text-lg sm:text-3xl font-bold leading-relaxed italic mb-10 relative z-10 tracking-tight">
            &ldquo;USAthletic Baseball is more than a training facility. It is a culture. From day one, the focus is on character, discipline, and doing things the right way. The coaching is intentional, the standards are clear, and the development goes far beyond on field performance. Athletes are challenged to commit to the process, hold themselves accountable, and grow as competitors and as people. USAthletic does not chase shortcuts or hype. They build confidence, consistency, and results the right way.&rdquo;
          </p>
          <div className="flex items-center gap-6 relative z-10">
            <div className="h-1 w-16 bg-[#FF1E1E]"></div>
            <div>
              <h4 className="text-white font-black uppercase text-xl italic">Brian Clarke</h4>
              <p className="text-[#FF1E1E] text-[10px] uppercase tracking-[0.3em] font-black">Parent</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {individualTestimonials.map((t, idx) => (
            <div key={idx} className="group bg-[#FAFAFA] p-10 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 rounded-sm">
              <div className="flex items-center gap-4 mb-8">
                <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div>
                  <h4 className="text-[#0A192F] font-black uppercase tracking-tight text-sm">{t.name}</h4>
                  <span className="text-[#FF1E1E] font-bold uppercase tracking-widest text-[9px]">{t.program}</span>
                </div>
              </div>
              <p className="text-slate-600 italic text-sm leading-relaxed font-medium">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StandardsSection = () => {
  const getIcon = (iconName: string) => {
    const props = { size: 24, strokeWidth: 1.5, className: "shrink-0 group-hover:scale-110 transition-transform duration-500" };
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'Users': return <Users {...props} />;
      case 'Trophy': return <Trophy {...props} />;
      default: return null;
    }
  };

  return (
    <section id="standards" className="py-16 sm:py-32 bg-[#FAFAFA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <SectionHeader subtitle="THE CORE VALUES" title="Uncompromising Standards" />

        <div className="max-w-4xl mx-auto mb-20 text-center">
          <h3 className="text-2xl sm:text-4xl font-black text-[#0A192F] uppercase mb-6 leading-tight font-condensed italic">
            Character First. <span className="text-[#FF1E1E]">Process Always.</span> Results Follow.
          </h3>
          <p className="text-slate-600 leading-relaxed text-sm sm:text-lg mb-8 font-light">
            {STANDARDS_INTRO.body}
          </p>
          <div className="inline-block bg-[#FF1E1E] text-white px-8 py-4 text-3xl sm:text-4xl font-black tracking-[0.2em] italic shadow-2xl rounded-sm">
            {STANDARDS_INTRO.equation}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {STANDARDS.map((std, idx) => (
            <div 
              key={idx} 
              className="group bg-white p-8 sm:p-10 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1 relative flex flex-col rounded-sm"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-[#FF1E1E]">
                  {getIcon(std.icon)}
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#0A192F] uppercase tracking-tight leading-none font-condensed italic">
                  {std.id || (idx + 1)}. {std.title}
                </h3>
              </div>
              {std.description && (
                <p className="text-slate-500 text-[13px] leading-relaxed mb-6 font-medium italic border-l-2 border-[#FF1E1E]/10 pl-4">
                  {std.description}
                </p>
              )}
              {std.bullets && (
                <ul className="space-y-3 mb-6">
                  {std.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-slate-500 font-medium italic">
                      <span className="text-[#FF1E1E] font-bold">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {std.footer && (
                <p className="mt-auto text-[12px] font-black text-[#0A192F] uppercase tracking-widest pt-6 border-t border-slate-50">
                  {std.footer}
                </p>
              )}
              <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-[#FF1E1E] group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const OurReasonSection = () => (
  <section id="reason" className="py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
      <SectionHeader subtitle="WHY WE LEAD" title="OUR REASON" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-20">
        {OUR_REASON_VIDEOS.map((video, idx) => (
          <div key={idx} className="flex flex-col group">
            <div className="relative aspect-video bg-slate-100 shadow-lg overflow-hidden mb-8 rounded-sm">
              <iframe
                src={`https://player.vimeo.com/video/${video.id}?title=0&byline=0&portrait=0`}
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen"
                allowFullScreen
                title={video.title}
              ></iframe>
            </div>
            <div className="text-center px-2">
              <h3 className="text-base sm:text-lg font-black text-[#0A192F] leading-tight mb-2 uppercase group-hover:text-[#FF1E1E] transition-colors">{video.title}</h3>
              <p className="text-xs sm:text-sm font-bold text-[#4A5568] opacity-90 italic">{video.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TrainingSection = ({ onPerformanceClick, onPositionClick }: { onPerformanceClick: () => void, onPositionClick: () => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(error => {
        console.warn("Autoplay was blocked by browser policy.", error);
      });
    }
  }, []);

  const toggleAudio = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (videoRef.current) {
      const newMutedState = !videoRef.current.muted;
      videoRef.current.muted = newMutedState;
      setIsMuted(newMutedState);
    }
  };

  return (
    <section id="training" className="py-32 bg-[#0A192F] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <SectionHeader subtitle="Elite Systematic Development" title="The USAthletic Model" light centered={false} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {TRAINING_PROGRAMS.map((program: any, idx) => {
            const isPerformanceSystem = program.title === "Baseball Performance Systems";
            const isPositionFocused = program.title === "Position-Focused Development";
            
            const handleClick = () => {
              if (isPerformanceSystem) onPerformanceClick();
              else if (isPositionFocused) onPositionClick();
            };

            const content = (
              <div 
                onClick={handleClick}
                className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border border-white/5 h-full"
              >
                <img src={program.image} className="w-full h-full object-cover opacity-60 grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center gap-2 mb-2 text-[#FF1E1E]">
                    <div className="h-[1px] w-3 bg-[#FF1E1E]"></div>
                    <span className="text-[9px] font-black uppercase tracking-widest">Available Now</span>
                  </div>
                  <h4 className="text-2xl font-bold uppercase italic tracking-tighter text-white">{program.title}</h4>
                  <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 mt-2 font-light text-slate-300">{program.detail}</p>
                </div>
              </div>
            );
            
            if (program.link && !isPerformanceSystem && !isPositionFocused) {
              return (
                <a key={idx} href={program.link} target="_blank" rel="noopener noreferrer" className="block">
                  {content}
                </a>
              );
            }
            
            return <div key={idx}>{content}</div>;
          })}
          {/* Additional Video Highlight Card with Audio Controls */}
          <div className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border border-white/5 h-full">
            <div className="absolute inset-0 w-full h-full">
               <video
                 ref={videoRef}
                 className="w-full h-full object-cover opacity-60 grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:opacity-100"
                 src="https://res.cloudinary.com/dc3xqv19b/video/upload/v1771114499/videoplayback_gqijie.mp4"
                 autoPlay
                 loop
                 muted
                 playsInline
               />
               
               <button 
                 onClick={toggleAudio}
                 className="absolute top-6 right-6 z-30 p-3 bg-black/40 backdrop-blur-md border border-white/10 rounded-full hover:bg-[#FF1E1E] hover:border-[#FF1E1E] transition-all group/audio-btn shadow-lg"
                 aria-label={isMuted ? "Unmute video" : "Mute video"}
               >
                 {isMuted ? (
                   <VolumeX size={20} className="text-white animate-pulse" />
                 ) : (
                   <Volume2 size={20} className="text-white" />
                 )}
                 <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-[#FF1E1E] text-white text-[10px] font-black uppercase tracking-widest rounded-sm opacity-0 group-hover/audio-btn:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                   {isMuted ? "Enable Sound" : "Mute Audio"}
                 </span>
               </button>
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/20 to-transparent pointer-events-none" />
            
            <div className="absolute bottom-8 left-8 right-8 pointer-events-none">
              <h4 className="text-2xl font-bold uppercase italic tracking-tighter text-white">Why Not You?</h4>
              <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 mt-2 font-light text-slate-300">You make the goal, we help you achieve it</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => (
  <section id="contact" className="bg-[#F8FAFC] py-32 border-t border-slate-100">
    <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-5 gap-16">
      <div className="lg:col-span-2">
        <SectionHeader subtitle="JOIN THE ELITE" title="Recruitment" centered={false} />
        <p className="text-slate-500 mb-10 font-medium text-sm -mt-10">Submit your profile for review. Our team evaluates every candidate based on the USAthletic Standard.</p>
        <div className="space-y-6">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-12 h-12 bg-white shadow-md flex items-center justify-center rounded-sm group-hover:bg-[#FF1E1E] group-hover:text-white transition-colors"><Phone size={18} /></div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#FF1E1E]">Direct Line</span>
              <span className="font-bold text-[#0A192F]">(310) 924-7684</span>
            </div>
          </div>
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-12 h-12 bg-white shadow-md flex items-center justify-center rounded-sm group-hover:bg-[#FF1E1E] group-hover:text-white transition-colors"><Mail size={18} /></div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#FF1E1E]">Admissions</span>
              <span className="font-bold text-[#0A192F]">wwbaseball@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:col-span-3">
        <form className="bg-white p-12 shadow-2xl space-y-8 rounded-sm" onSubmit={e => e.preventDefault()}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">First Name</label>
              <input type="text" className="w-full border-b py-2 outline-none focus:border-[#FF1E1E] transition-colors font-bold text-[#0A192F]" placeholder="John" />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Last Name</label>
              <input type="text" className="w-full border-b py-2 outline-none focus:border-[#FF1E1E] transition-colors font-bold text-[#0A192F]" placeholder="Doe" />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Email</label>
            <input type="email" className="w-full border-b py-2 outline-none focus:border-[#FF1E1E] transition-colors font-bold text-[#0A192F]" placeholder="j.doe@example.com" />
          </div>
          <button className="w-full bg-[#FF1E1E] text-white py-6 font-black uppercase italic tracking-[0.2em] hover:bg-[#0A192F] transition-all transform active:scale-[0.98]">Submit Inquiry</button>
        </form>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#0A192F] text-white py-24">
    <div className="max-w-7xl mx-auto px-4 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-16">
      <div className="md:col-span-5">
        <img src={NAVBAR_LOGO_URL} className="h-16 mb-8" />
        <p className="opacity-60 max-w-sm font-light leading-relaxed">The premier destination for elite performance and character-driven leadership. We don't just build athletes; we build the next generation of American leaders.</p>
        <div className="flex gap-6 mt-10">
          {[Instagram, Twitter, Facebook].map((Icon, i) => (
            <a key={i} href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center rounded-full hover:bg-[#FF1E1E] hover:border-[#FF1E1E] transition-all">
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
      <div className="md:col-span-3 text-sm space-y-6">
        <h5 className="font-black uppercase text-[#FF1E1E] tracking-[0.3em] text-[11px]">Programs</h5>
        <ul className="space-y-4 font-bold uppercase tracking-widest text-[10px]">
          <li><a href="#standards" className="opacity-60 hover:opacity-100 hover:text-[#FF1E1E] transition-all">Foundations</a></li>
          <li><a href="#training" className="opacity-60 hover:opacity-100 hover:text-[#FF1E1E] transition-all">Performance Lab</a></li>
          <li><a href="#zone" className="opacity-60 hover:opacity-100 hover:text-[#FF1E1E] transition-all">Inside The Zone</a></li>
        </ul>
      </div>
      <div className="md:col-span-4 text-sm space-y-6">
        <h5 className="font-black uppercase text-[#FF1E1E] tracking-[0.3em] text-[11px]">Headquarters</h5>
        <div className="space-y-6 opacity-60 font-light">
          <p className="flex items-center gap-3"><MapPin size={18} className="text-[#FF1E1E]" /> Noblesville, IN 46060</p>
          <p className="flex items-center gap-3"><Phone size={18} className="text-[#FF1E1E]" /> (310) 924-7684</p>
          <p className="flex items-center gap-3"><Mail size={18} className="text-[#FF1E1E]" /> wwbaseball@gmail.com</p>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 lg:px-12 pt-16 mt-16 border-t border-white/5 opacity-30 text-[10px] text-center uppercase tracking-[0.5em] font-black">
      &copy; {new Date().getFullYear()} USAthletic Group. All Rights Reserved.
    </div>
  </footer>
);

const App: React.FC = () => {
  const [manualOpen, setManualOpen] = useState(false);
  const [teamsOpen, setTeamsOpen] = useState(false);
  const [standardsOpen, setStandardsOpen] = useState(false);
  const [zoneOpen, setZoneOpen] = useState(false);
  const [performanceOpen, setPerformanceOpen] = useState(false);
  const [positionOpen, setPositionOpen] = useState(false);
  const [startTrainingOpen, setStartTrainingOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen selection:bg-[#FF1E1E] selection:text-white bg-white font-inter">
      <Navbar 
        onStartTrainingClick={() => setStartTrainingOpen(true)} 
        onTeamsClick={() => setTeamsOpen(true)} 
        onStandardsClick={() => setStandardsOpen(true)}
        onZoneClick={() => setZoneOpen(true)}
      />
      <main className="flex-grow">
        <Hero onStartTrainingClick={() => setStartTrainingOpen(true)} />
        <LeadershipSection />
        <StandardsSection />
        <TrainingSection 
          onPerformanceClick={() => setPerformanceOpen(true)} 
          onPositionClick={() => setPositionOpen(true)}
        />
        <div className="bg-[#0A192F] relative z-10">
          <div className="max-w-7xl mx-auto px-4 lg:px-12">
            <div className="h-[1px] bg-[#FF1E1E] w-full" />
          </div>
        </div>
        <AIImageLab />
        <OurReasonSection />
        <InsideTheZoneSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <AIChatBot />
      <HittingManual isOpen={manualOpen} onClose={() => setManualOpen(false)} />
      <TeamsOverlay isOpen={teamsOpen} onClose={() => setTeamsOpen(false)} />
      <StandardsOverlay isOpen={standardsOpen} onClose={() => setStandardsOpen(false)} />
      <InsideTheZoneOverlay isOpen={zoneOpen} onClose={() => setZoneOpen(false)} />
      <PerformanceSystemsOverlay isOpen={performanceOpen} onClose={() => setPerformanceOpen(false)} />
      <PositionDevelopmentOverlay isOpen={positionOpen} onClose={() => setPositionOpen(false)} />
      <StartTrainingOverlay isOpen={startTrainingOpen} onClose={() => setStartTrainingOpen(false)} />
      <Footer />
    </div>
  );
};

export default App;