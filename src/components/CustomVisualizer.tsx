import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { Database, Brain, Zap, ArrowRight, ArrowDown, Users, Filter, Target, TrendingUp, Layers, Server, Shield, Play, CheckCircle, Network, Code2, LineChart, AlertTriangle, CheckCircle2, Activity, Workflow, Cpu, Maximize2, Minimize2, Info, ZoomIn, ZoomOut, Move } from 'lucide-react';

export default function CustomVisualizer({ division }: { division: any }) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  if (!division) return null;

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const getDesignJustification = (type: string) => {
    switch (type) {
      case 'ai-nodes': return "Node networks perfectly illustrate the transition from fragmented, isolated systems to a centralized, AI-driven core that connects all operations.";
      case 'funnel': return "Funnels represent the optimization of customer journeys, showing how leaky traffic is captured, qualified by AI, and converted efficiently.";
      case 'graph': return "Graphs visually demonstrate the exponential growth curve achieved when moving from linear, manual efforts to scalable, engineered attention.";
      case 'stack': return "Stack diagrams show the structural foundation of a business, highlighting the replacement of legacy bloat with a streamlined, scalable AI core.";
      case 'grid': return "Grids represent infrastructure, showcasing how disconnected databases and APIs are unified into a secure, end-to-end ecosystem.";
      case 'flowchart': return "Flowcharts map out operational processes, clearly contrasting manual, human-dependent tasks with intelligent, automated workflows.";
      case 'roadmap': return "Roadmaps illustrate the journey of transformation, from outdated practices to industry authority through structured education and implementation.";
      default: return "Visualizing the transformation from manual effort to automated scale.";
    }
  };

  return (
    <div 
      className={`w-full mx-auto border border-white/5 relative flex flex-col items-center justify-center overflow-hidden shadow-2xl transition-all duration-500 z-50 ${
        isFullscreen 
          ? 'fixed inset-0 rounded-none p-4 md:p-8 bg-black/95 backdrop-blur-xl' 
          : 'rounded-[2rem] min-h-[50vh] md:min-h-[75vh] p-4 md:p-16 bg-transparent group'
      }`}
    >
      {/* Expanded Background for fullscreen */}
      {isFullscreen && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/20 blur-[150px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-purple/20 blur-[150px] rounded-full" />
        </div>
      )}

      {/* Top Left Label */}
      <div className="absolute top-8 left-8 flex flex-col gap-2 z-20">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-neon-blue animate-pulse" />
          <span className="font-mono text-[10px] md:text-sm text-white/40 tracking-widest uppercase">SYSTEM ARCHITECTURE // {division.visualType}</span>
        </div>
      </div>

      {/* Expand Button Overlay (Only when not fullscreen) */}
      {!isFullscreen && (
        <motion.div 
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 z-30 flex items-center justify-center bg-black/20 backdrop-blur-[2px] opacity-0 md:group-hover:opacity-100 transition-all duration-500 pointer-events-none"
        >
          <button 
            onClick={toggleFullscreen}
            className="pointer-events-auto px-8 py-4 bg-white text-black font-bold tracking-widest text-sm rounded-full flex items-center gap-3 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-110 transition-transform active:scale-95 uppercase"
            data-cursor="hover"
          >
            <Maximize2 className="w-4 h-4" />
            Expand Architecture
          </button>
        </motion.div>
      )}

      {/* Mobile Expand Hint (Only when not fullscreen) */}
      {!isFullscreen && (
        <div className="md:hidden absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
          <button 
            onClick={toggleFullscreen}
            className="px-6 py-3 bg-neon-blue text-white font-bold tracking-tighter text-xs rounded-full flex items-center gap-2 shadow-[0_0_20px_rgba(91,140,255,0.4)] uppercase"
          >
            <Maximize2 className="w-3 h-3" />
            Expand Architecture
          </button>
        </div>
      )}

      {/* Controls */}
      <div className={`absolute top-8 right-8 flex items-center gap-4 z-20 ${isFullscreen ? 'bg-black/40 p-2 rounded-2xl backdrop-blur-md border border-white/10' : ''}`}>
        <button onClick={() => setShowInfo(!showInfo)} className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors" title="System Info">
          <Info className="w-5 h-5" />
        </button>
        <button onClick={toggleFullscreen} className={`p-2 rounded-full transition-all duration-300 ${isFullscreen ? 'bg-white text-black hover:bg-white/90 scale-110 shadow-lg' : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white'}`} title={isFullscreen ? "Close Fullscreen" : "Fullscreen View"}>
          {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {showInfo && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 right-8 w-80 glass p-6 rounded-2xl z-30 border border-neon-blue/30 shadow-[0_0_30px_rgba(91,140,255,0.1)]"
          >
            <h4 className="font-mono text-xs text-neon-blue tracking-widest uppercase mb-2">Design Rationale</h4>
            <p className="text-sm text-white/70 leading-relaxed">{getDesignJustification(division.visualType)}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full h-full relative z-10 mt-12 flex-grow flex items-center justify-center">
        <TransformWrapper
          initialScale={1}
          minScale={0.5}
          maxScale={3}
          centerOnInit={true}
          wheel={{ step: 0.1, disabled: !isFullscreen }}
          panning={{ disabled: false }}
        >
          {({ zoomIn, zoomOut, resetTransform }) => (
            <>
              <div className={`hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 md:left-8 md:translate-x-0 items-center gap-2 z-20 bg-black/60 p-2.5 rounded-2xl backdrop-blur-xl border border-white/10 shadow-2xl ${isFullscreen ? 'scale-125 md:scale-100' : ''}`}>
                <button onClick={() => zoomIn()} className="p-2 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-all"><ZoomIn className="w-5 h-5 md:w-4 md:h-4" /></button>
                <div className="w-[1px] h-4 bg-white/10 mx-1" />
                <button onClick={() => zoomOut()} className="p-2 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-all"><ZoomOut className="w-5 h-5 md:w-4 md:h-4" /></button>
                <div className="w-[1px] h-4 bg-white/10 mx-1" />
                <button onClick={() => resetTransform()} className="p-2 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-all"><Move className="w-5 h-5 md:w-4 md:h-4" /></button>
                <span className="hidden md:block text-[10px] font-mono text-white/30 ml-2 uppercase tracking-widest">
                  {isFullscreen ? 'Scroll to Zoom' : 'Expand to Scroll Zoom'}
                </span>
              </div>
              <TransformComponent wrapperStyle={{ width: "100%", height: "100%" }} contentStyle={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div className="w-full max-w-6xl p-4 md:p-8 cursor-grab active:cursor-grabbing">
                  <VisualizerSwitch type={division.visualType} division={division} />
                </div>
              </TransformComponent>
            </>
          )}
        </TransformWrapper>
      </div>
    </div>
  );
}

function VisualizerSwitch({ type, division }: { type: string, division: any }) {
  switch (type) {
    case 'ai-nodes': return <AINodesVisual division={division} />;
    case 'funnel': return <FunnelVisual division={division} />;
    case 'graph': return <GraphVisual division={division} />;
    case 'stack': return <StackVisual division={division} />;
    case 'grid': return <GridVisual division={division} />;
    case 'flowchart': return <FlowchartVisual division={division} />;
    case 'roadmap': return <RoadmapVisual division={division} />;
    default: return <FlowchartVisual division={division} />;
  }
}

// 1. AI Nodes (Network)
function AINodesVisual({ division }: { division: any }) {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-12">
      {/* GAP: Disconnected Nodes */}
      <div className="flex-1 flex flex-col items-center text-center">
        <div className="relative w-32 h-32 md:w-48 md:h-48 mb-6 md:mb-8">
          <div className="absolute top-0 left-0 w-12 h-12 md:w-16 md:h-16 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center"><Database className="w-5 h-5 md:w-6 md:h-6 text-red-400" /></div>
          <div className="absolute bottom-0 right-0 w-12 h-12 md:w-16 md:h-16 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center"><Server className="w-5 h-5 md:w-6 md:h-6 text-red-400" /></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 bg-red-500/5 border border-red-500/20 rounded-full flex items-center justify-center"><AlertTriangle className="w-6 h-6 md:w-8 md:h-8 text-red-500/50" /></div>
          <div className="absolute -top-2 -right-2 md:-top-4 md:-right-4 bg-red-500/20 text-red-400 text-[8px] md:text-[10px] font-mono px-2 py-1 rounded border border-red-500/30">ERR_SYNC</div>
        </div>
        <h4 className="font-mono text-xs md:text-base text-red-400 tracking-widest mb-2 md:mb-4 uppercase">The Gap: Fragmented</h4>
        <p className="text-xs md:text-base text-white/50 leading-relaxed max-w-[250px] md:max-w-[300px]">{division.gap}</p>
      </div>

      <div className="hidden lg:block w-24 h-[2px] bg-gradient-to-r from-red-500/20 to-neon-blue/50 relative overflow-hidden">
        <motion.div animate={{ x: ["-100%", "100%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-neon-blue to-transparent" />
      </div>

      <div className="lg:hidden w-[1px] h-12 bg-gradient-to-b from-red-500/30 to-neon-blue/50" />

      {/* SOLUTION: Central AI Core */}
      <div className="flex-1 flex flex-col items-center text-center relative">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }} className="absolute top-0 w-40 h-40 md:w-56 md:h-56 border-2 border-dashed border-neon-blue/30 rounded-full" />
        <div className="w-40 h-40 md:w-56 md:h-56 flex items-center justify-center mb-6 md:mb-8 relative z-10">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple p-[2px] shadow-[0_0_50px_rgba(91,140,255,0.3)]">
            <div className="w-full h-full bg-[#0A0A0A] rounded-full flex items-center justify-center relative overflow-hidden">
              <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute inset-0 bg-neon-blue/20 rounded-full blur-md" />
              <Brain className="w-10 h-10 md:w-12 md:h-12 text-white relative z-10" />
            </div>
          </div>
        </div>
        <h4 className="font-mono text-xs md:text-base text-neon-blue tracking-widest mb-2 md:mb-4 uppercase">Solution: AI Core</h4>
        <p className="text-xs md:text-base text-white/70 leading-relaxed max-w-[280px] md:max-w-[320px]">{division.solution}</p>
      </div>

      <div className="hidden lg:block w-24 h-[2px] bg-gradient-to-r from-neon-blue/50 to-neon-purple/50 relative overflow-hidden">
        <motion.div animate={{ x: ["-100%", "100%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-neon-purple to-transparent" />
      </div>

      <div className="lg:hidden w-[1px] h-12 bg-gradient-to-b from-neon-blue/30 to-neon-purple/50" />

      {/* BOOM: Connected Ecosystem */}
      <div className="flex-1 flex flex-col items-center text-center">
        <div className="relative w-32 h-32 md:w-48 md:h-48 mb-6 md:mb-8">
          <div className="absolute inset-0 bg-neon-purple/10 rounded-full blur-2xl" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 md:w-16 md:h-16 bg-neon-purple/20 border border-neon-purple/50 rounded-full flex items-center justify-center z-10"><Network className="w-5 h-5 md:w-6 md:h-6 text-neon-purple" /></div>
          <div className="absolute bottom-2 left-0 w-12 h-12 md:w-16 md:h-16 bg-neon-purple/20 border border-neon-purple/50 rounded-full flex items-center justify-center z-10"><Zap className="w-5 h-5 md:w-6 md:h-6 text-neon-purple" /></div>
          <div className="absolute bottom-2 right-0 w-12 h-12 md:w-16 md:h-16 bg-neon-purple/20 border border-neon-purple/50 rounded-full flex items-center justify-center z-10"><TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-neon-purple" /></div>
          
          <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
            <line x1="50%" y1="20%" x2="20%" y2="80%" stroke="#9B5CFF" strokeWidth="1.5" strokeOpacity="0.5" />
            <line x1="50%" y1="20%" x2="80%" y2="80%" stroke="#9B5CFF" strokeWidth="1.5" strokeOpacity="0.5" />
          </svg>
        </div>
        <h4 className="font-mono text-xs md:text-base text-neon-purple tracking-widest mb-2 md:mb-4 uppercase">The Boom: Scaled</h4>
        <p className="text-xs md:text-base text-white/50 leading-relaxed max-w-[250px] md:max-w-[300px]">{division.boom}</p>
      </div>
    </div>
  );
}

// 2. Funnel
function FunnelVisual({ division }: { division: any }) {
  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto px-4">
      {/* GAP: Top of Funnel */}
      <div className="w-full flex md:items-center flex-col md:flex-row gap-6 md:gap-12 mb-8 md:mb-4">
        <div className="flex-1 text-center md:text-right">
          <h4 className="font-mono text-xs md:text-base text-red-400 tracking-widest mb-2 md:mb-3 uppercase">The Gap: Leaky Traffic</h4>
          <p className="text-xs md:text-base text-white/50 leading-relaxed">{division.gap}</p>
        </div>
        <div className="w-full md:w-80 h-24 md:h-32 bg-[#111] border-t-2 border-l border-r border-red-500/30 rounded-t-3xl flex items-center justify-center relative overflow-hidden order-first md:order-none">
          <div className="absolute inset-0 bg-red-500/5" />
          <Users className="w-10 h-10 md:w-12 md:h-12 text-red-400/50" />
        </div>
        <div className="hidden md:flex-1" />
      </div>

      {/* SOLUTION: Middle of Funnel */}
      <div className="w-full flex md:items-center flex-col md:flex-row gap-6 md:gap-12 mb-8 md:mb-4">
        <div className="hidden md:flex-1" />
        <div className="w-full md:w-64 h-24 md:h-32 bg-neon-blue/10 border-l border-r border-neon-blue/50 flex flex-col items-center justify-center relative shadow-[0_0_40px_rgba(91,140,255,0.1)]">
          <Filter className="w-8 h-8 md:w-10 md:h-10 text-neon-blue mb-2 md:mb-3" />
          <span className="text-[10px] md:text-sm font-mono text-neon-blue uppercase">AI QUALIFICATION</span>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h4 className="font-mono text-xs md:text-base text-neon-blue tracking-widest mb-2 md:mb-3 uppercase">Solution: Data-Driven</h4>
          <p className="text-xs md:text-base text-white/70 leading-relaxed">{division.solution}</p>
        </div>
      </div>

      {/* BOOM: Bottom of Funnel */}
      <div className="w-full flex md:items-center flex-col md:flex-row gap-6 md:gap-12">
        <div className="flex-1 text-center md:text-right">
          <h4 className="font-mono text-xs md:text-base text-neon-purple tracking-widest mb-2 md:mb-3 uppercase">The Boom: Conversion</h4>
          <p className="text-xs md:text-base text-white/50 leading-relaxed">{division.boom}</p>
        </div>
        <div className="w-full md:w-48 h-24 md:h-32 bg-neon-purple/20 border-b-2 border-l border-r border-neon-purple/50 rounded-b-3xl flex items-center justify-center relative shadow-[0_0_50px_rgba(155,92,255,0.2)] order-first md:order-none">
          <Target className="w-10 h-10 md:w-12 md:h-12 text-neon-purple" />
        </div>
        <div className="hidden md:flex-1" />
      </div>
    </div>
  );
}

// 3. Graph
function GraphVisual({ division }: { division: any }) {
  return (
    <div className="w-full flex flex-col items-center h-full min-h-[500px] justify-center">
      <div className="w-full h-[500px] relative border-l-2 border-b-2 border-white/10 mb-8 flex items-end">
        {/* SVG Graph */}
        <svg viewBox="0 0 1000 400" className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
          {/* Gap Line (Flat/Declining) */}
          <motion.path d="M 0 350 Q 150 360 300 340" fill="none" stroke="#ef4444" strokeWidth="6" strokeDasharray="12 12" opacity="0.5" />
          {/* Solution Point */}
          <circle cx="300" cy="340" r="12" fill="#5B8CFF" />
          {/* Boom Line (Exponential) */}
          <motion.path d="M 300 340 Q 600 340 1000 50" fill="none" stroke="url(#gradient)" strokeWidth="8" />
          
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5B8CFF" />
              <stop offset="100%" stopColor="#9B5CFF" />
            </linearGradient>
          </defs>
        </svg>

        {/* Labels positioned over graph */}
        <div className="absolute left-[5%] bottom-[15%] max-w-[300px]">
          <h4 className="font-mono text-sm md:text-base text-red-400 tracking-widest mb-3 uppercase">The Gap: Stagnation</h4>
          <p className="text-sm md:text-base text-white/50">{division.gap}</p>
        </div>
        
        <div className="absolute left-[30%] bottom-[45%] max-w-[350px] bg-[#0a0a0a]/80 backdrop-blur-sm p-6 border border-neon-blue/30 rounded-2xl">
          <h4 className="font-mono text-sm md:text-base text-neon-blue tracking-widest mb-3 uppercase">Solution: Engineered Attention</h4>
          <p className="text-sm md:text-base text-white/70">{division.solution}</p>
        </div>

        <div className="absolute right-[5%] top-[10%] max-w-[300px] text-right">
          <h4 className="font-mono text-sm md:text-base text-neon-purple tracking-widest mb-3 uppercase">The Boom: Exponential</h4>
          <p className="text-sm md:text-base text-white/50">{division.boom}</p>
        </div>
      </div>
    </div>
  );
}

// 4. Stack
function StackVisual({ division }: { division: any }) {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-8 md:gap-16">
      <div className="flex-1 flex flex-col gap-8 md:gap-12">
        <div className="text-center md:text-right">
          <h4 className="font-mono text-xs md:text-base text-neon-purple tracking-widest mb-2 md:mb-3 uppercase">The Boom: Scalable Asset</h4>
          <p className="text-xs md:text-base text-white/50 leading-relaxed">{division.boom}</p>
        </div>
        <div className="text-center md:text-right">
          <h4 className="font-mono text-xs md:text-base text-neon-blue tracking-widest mb-2 md:mb-3 uppercase">Solution: AI Architecture</h4>
          <p className="text-xs md:text-base text-white/70 leading-relaxed">{division.solution}</p>
        </div>
        <div className="text-center md:text-right">
          <h4 className="font-mono text-xs md:text-base text-red-400 tracking-widest mb-2 md:mb-3 uppercase">The Gap: Bloated Dev</h4>
          <p className="text-xs md:text-base text-white/50 leading-relaxed">{division.gap}</p>
        </div>
      </div>

      <div className="w-full max-w-[280px] md:w-80 flex flex-col items-center justify-center gap-4 md:gap-6 perspective-1000">
        {/* Top Layer */}
        <motion.div animate={{ y: [-8, 8, -8] }} transition={{ repeat: Infinity, duration: 4 }} className="w-full h-20 md:h-28 bg-neon-purple/20 border-2 border-neon-purple/50 rounded-xl md:rounded-2xl flex items-center justify-center gap-3 md:gap-4 transform rotate-x-12 shadow-[0_30px_60px_rgba(155,92,255,0.2)]">
          <Layers className="w-6 h-6 md:w-8 md:h-8 text-neon-purple" />
          <span className="font-display text-lg md:text-xl font-bold tracking-widest">SCALE</span>
        </motion.div>
        {/* Middle Layer */}
        <motion.div animate={{ y: [-4, 4, -4] }} transition={{ repeat: Infinity, duration: 3, delay: 1 }} className="w-full h-20 md:h-28 bg-neon-blue/10 border-2 border-neon-blue/50 rounded-xl md:rounded-2xl flex items-center justify-center gap-3 md:gap-4 transform rotate-x-12 shadow-[0_30px_60px_rgba(91,140,255,0.1)]">
          <Cpu className="w-6 h-6 md:w-8 md:h-8 text-neon-blue" />
          <span className="font-display text-lg md:text-xl font-bold tracking-widest">AI CORE</span>
        </motion.div>
        {/* Bottom Layer */}
        <div className="w-full h-20 md:h-28 bg-[#111] border-2 border-red-500/30 rounded-xl md:rounded-2xl flex items-center justify-center gap-3 md:gap-4 transform rotate-x-12 opacity-50">
          <Database className="w-6 h-6 md:w-8 md:h-8 text-red-400" />
          <span className="font-display text-lg md:text-xl font-bold tracking-widest text-white/50">LEGACY</span>
        </div>
      </div>
      
      <div className="hidden md:flex-1" />
    </div>
  );
}

// 5. Grid
function GridVisual({ division }: { division: any }) {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-8 md:gap-12 px-4">
      <div className="flex-1 text-center md:text-left">
        <h4 className="font-mono text-xs md:text-base text-red-400 tracking-widest mb-2 md:mb-4 uppercase">The Gap: Disconnected</h4>
        <p className="text-xs md:text-base text-white/50 leading-relaxed mb-6 md:mb-12">{division.gap}</p>
        
        <h4 className="font-mono text-xs md:text-base text-neon-purple tracking-widest mb-2 md:mb-4 uppercase">The Boom: Unified</h4>
        <p className="text-xs md:text-base text-white/50 leading-relaxed mb-8 md:mb-0">{division.boom}</p>
      </div>

      <div className="flex-[1.5] relative w-full max-w-[300px] md:max-w-2xl aspect-square order-first md:order-none mb-8 md:mb-0">
        {/* Background Grid Lines */}
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 md:gap-3">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="border border-white/5 rounded-lg md:rounded-xl relative overflow-hidden">
              <motion.div 
                animate={{ opacity: [0, 0.2, 0] }} 
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }} 
                className="absolute inset-0 bg-neon-blue" 
              />
            </div>
          ))}
        </div>
        
        {/* Central Hub */}
        <div className="absolute top-1/4 left-1/4 right-1/4 bottom-1/4 md:top-1/3 md:left-1/3 md:right-1/3 md:bottom-1/3 bg-[#0a0a0a] border border-neon-blue md:border-2 md:rounded-3xl rounded-2xl flex flex-col items-center justify-center shadow-[0_0_60px_rgba(91,140,255,0.2)] z-20">
          <Shield className="w-8 h-8 md:w-12 md:h-12 text-neon-blue mb-2 md:mb-3" />
          <span className="font-mono text-[8px] md:text-xs text-neon-blue tracking-widest text-center">INFRASTRUCTURE</span>
        </div>

        {/* Floating Elements - Scaled for mobile */}
        <motion.div animate={{ x: [0, 8, 0], y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute top-[5%] left-[5%] w-14 h-14 md:w-20 md:h-20 bg-[#111] border border-white/10 rounded-lg md:rounded-2xl flex flex-col items-center justify-center z-10">
          <Database className="w-4 h-4 md:w-6 md:h-6 text-white/50 mb-1" />
          <span className="text-[6px] md:text-[8px] font-mono text-white/30">DB_01</span>
        </motion.div>
        <motion.div animate={{ x: [0, -8, 0], y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 6 }} className="absolute bottom-[5%] right-[5%] w-14 h-14 md:w-20 md:h-20 bg-[#111] border border-white/10 rounded-lg md:rounded-2xl flex flex-col items-center justify-center z-10">
          <Zap className="w-4 h-4 md:w-6 md:h-6 text-white/50 mb-1" />
          <span className="text-[6px] md:text-[8px] font-mono text-white/30">API_GW</span>
        </motion.div>
        <motion.div animate={{ x: [0, 10, 0], y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 7 }} className="absolute top-[5%] right-[5%] w-14 h-14 md:w-20 md:h-20 bg-[#111] border border-white/10 rounded-lg md:rounded-2xl flex flex-col items-center justify-center z-10">
          <LineChart className="w-4 h-4 md:w-6 md:h-6 text-white/50 mb-1" />
          <span className="text-[6px] md:text-[8px] font-mono text-white/30">ANALYTICS</span>
        </motion.div>
        <motion.div animate={{ x: [0, -10, 0], y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 8 }} className="absolute bottom-[5%] left-[5%] w-14 h-14 md:w-20 md:h-20 bg-[#111] border border-white/10 rounded-lg md:rounded-2xl flex flex-col items-center justify-center z-10">
          <Code2 className="w-4 h-4 md:w-6 md:h-6 text-white/50 mb-1" />
          <span className="text-[6px] md:text-[8px] font-mono text-white/30">WEBHOOKS</span>
        </motion.div>
      </div>

      <div className="flex-1 bg-[#111] border border-neon-blue/20 p-6 md:p-8 rounded-2xl md:rounded-3xl relative overflow-hidden">
        <h4 className="font-mono text-xs md:text-base text-neon-blue tracking-widest mb-2 md:mb-4 uppercase relative z-10">Solution: End-to-End</h4>
        <p className="text-xs md:text-base text-white/70 leading-relaxed relative z-10">{division.solution}</p>
      </div>
    </div>
  );
}

// 6. Flowchart
function FlowchartVisual({ division }: { division: any }) {
  return (
    <div className="flex flex-col items-center w-full gap-6 md:gap-8 px-4">
      {/* GAP */}
      <div className="w-full max-w-4xl flex flex-col md:flex-row items-center gap-4 md:gap-6">
        <div className="hidden md:block w-1/3 text-right">
          <h4 className="font-mono text-sm md:text-base text-red-400 tracking-widest mb-3 uppercase">The Gap: Manual</h4>
          <p className="text-sm md:text-base text-white/50">{division.gap}</p>
        </div>
        <div className="w-full md:w-48 h-16 md:h-20 bg-[#111] border-2 border-red-500/30 rounded-xl flex items-center justify-center gap-3 shrink-0">
          <Users className="w-5 h-5 md:w-6 md:h-6 text-red-400" /> <span className="text-xs md:text-base text-red-400 uppercase font-mono">Manual Tasks</span>
        </div>
        <div className="md:hidden text-center">
          <h4 className="font-mono text-[10px] text-red-400 tracking-widest mb-1 uppercase">The Gap</h4>
          <p className="text-xs text-white/50 max-w-[280px]">{division.gap}</p>
        </div>
        <div className="hidden md:block w-1/3" />
      </div>

      <div className="w-[1px] md:w-[2px] h-8 md:h-12 bg-gradient-to-b from-red-500/30 to-neon-blue/50" />

      {/* SOLUTION */}
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-center gap-4 md:gap-6">
        <div className="hidden md:block w-1/4" />
        <div className="flex-1 bg-neon-blue/10 border-2 border-neon-blue/50 p-6 md:p-8 rounded-2xl md:rounded-3xl flex flex-col items-center text-center shadow-[0_0_40px_rgba(91,140,255,0.15)]">
          <Workflow className="w-10 h-10 md:w-12 md:h-12 text-neon-blue mb-4 md:mb-5" />
          <h4 className="font-mono text-xs md:text-base text-neon-blue tracking-widest mb-2 md:mb-3 uppercase">Solution: Intelligent Workflows</h4>
          <p className="text-xs md:text-base text-white/70">{division.solution}</p>
        </div>
        <div className="hidden md:block w-1/4" />
      </div>

      <div className="w-[1px] md:w-[2px] h-8 md:h-12 bg-gradient-to-b from-neon-blue/50 to-neon-purple/50" />

      {/* BOOM */}
      <div className="w-full max-w-4xl flex flex-col md:flex-row items-center gap-4 md:gap-6">
        <div className="hidden md:block w-1/3" />
        <div className="w-full md:w-48 h-16 md:h-20 bg-neon-purple/20 border-2 border-neon-purple/50 rounded-xl flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(155,92,255,0.2)] shrink-0">
          <Zap className="w-5 h-5 md:w-6 md:h-6 text-neon-purple" /> <span className="text-xs md:text-base text-white uppercase font-mono">Automated</span>
        </div>
        <div className="md:hidden text-center">
          <h4 className="font-mono text-[10px] text-neon-purple tracking-widest mb-1 uppercase">The Boom</h4>
          <p className="text-xs text-white/50 max-w-[280px]">{division.boom}</p>
        </div>
        <div className="hidden md:block w-1/3 text-left">
          <h4 className="font-mono text-sm md:text-base text-neon-purple tracking-widest mb-3 uppercase">The Boom: Free Time</h4>
          <p className="text-xs md:text-base text-white/50">{division.boom}</p>
        </div>
      </div>
    </div>
  );
}

// 7. Roadmap
function RoadmapVisual({ division }: { division: any }) {
  return (
    <div className="w-full flex flex-col justify-center items-center h-full min-h-[500px] gap-12 md:gap-16 pt-8 md:pt-16 px-4">
      <div className="relative w-1 md:w-full h-[400px] md:h-3 bg-white/5 rounded-full">
        <div className="absolute top-0 left-0 w-full h-full md:w-full md:h-full bg-gradient-to-b md:bg-gradient-to-r from-red-500/50 via-neon-blue to-neon-purple rounded-full" />
        
        {/* Node 1: Gap */}
        <div className="absolute top-[10%] md:top-1/2 left-1/2 md:left-[10%] -translate-y-1/2 -translate-x-1/2 flex flex-col md:flex-row items-center gap-4 md:gap-0">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#0a0a0a] border-4 border-red-500 flex items-center justify-center z-10">
            <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-red-500" />
          </div>
          <div className="md:absolute md:top-16 w-48 md:w-64 text-center">
            <h4 className="font-mono text-xs md:text-sm text-red-400 tracking-widest mb-1 md:mb-3 uppercase">The Gap: Outdated</h4>
            <p className="text-[10px] md:text-sm text-white/50 leading-tight">{division.gap}</p>
          </div>
        </div>

        {/* Node 2: Solution */}
        <div className="absolute top-1/2 left-1/2 md:left-[50%] -translate-y-1/2 -translate-x-1/2 flex flex-col md:flex-row items-center gap-4 md:gap-0">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#0a0a0a] border-4 border-neon-blue flex items-center justify-center z-10 shadow-[0_0_20px_rgba(91,140,255,0.3)]">
            <Brain className="w-6 h-6 md:w-8 md:h-8 text-neon-blue" />
          </div>
          <div className="md:absolute md:bottom-20 w-64 md:w-80 text-center bg-[#111]/90 backdrop-blur-sm p-4 md:p-6 rounded-xl md:rounded-2xl border border-neon-blue/30">
            <h4 className="font-mono text-xs md:text-sm text-neon-blue tracking-widest mb-1 md:mb-3 uppercase">Solution: Academy</h4>
            <p className="text-[10px] md:text-sm text-white/70 leading-tight">{division.solution}</p>
          </div>
        </div>

        {/* Node 3: Boom */}
        <div className="absolute top-[90%] md:top-1/2 left-1/2 md:left-[90%] -translate-y-1/2 -translate-x-1/2 flex flex-col md:flex-row items-center gap-4 md:gap-0">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-neon-purple flex items-center justify-center z-10 shadow-[0_0_20px_rgba(155,92,255,0.4)]">
            <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>
          <div className="md:absolute md:top-16 w-48 md:w-64 text-center">
            <h4 className="font-mono text-xs md:text-sm text-neon-purple tracking-widest mb-1 md:mb-3 uppercase">The Boom: Authority</h4>
            <p className="text-[10px] md:text-sm text-white/50 leading-tight">{division.boom}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
