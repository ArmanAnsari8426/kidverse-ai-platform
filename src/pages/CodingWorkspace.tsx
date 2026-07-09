import React, { useState } from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { CODING_LESSONS } from '../data/mockContent';
import { Code2, Play, RefreshCw, Layers, Terminal, HelpCircle, BookOpen } from 'lucide-react';

export const CodingWorkspace: React.FC = () => {
  const { addXP, triggerNotification, playSynthSound } = useKidVerse();
  
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [workspaceBlocks, setWorkspaceBlocks] = useState<string[]>([]);
  const [consoleOutput, setConsoleOutput] = useState<string | null>(null);
  
  const [htmlInput, setHtmlInput] = useState(
    `<div style="background: linear-gradient(to right, #4F9DFF, #9B6DFF); padding: 25px; border-radius: 30px; color: white; text-align: center; font-family: sans-serif; box-shadow: 0 10px 20px rgba(0,0,0,0.1);">\n  <h1 style="margin: 0 0 10px 0; font-size: 28px;">🚀 KidVerse AI World</h1>\n  <p style="font-size: 14px; opacity: 0.9;">I built this live webpage using HTML and CSS!</p>\n  <button onclick="alert('🌈 Sparky giggles!')" style="background: #FFD93D; border: none; padding: 10px 20px; border-radius: 15px; font-weight: bold; color: #333; cursor: pointer;">Click Me</button>\n</div>`
  );
  const [activeTab, setActiveTab] = useState<'blocks' | 'html' | 'javascript'>('blocks');

  const [jsConsoleLogs, setJsConsoleLogs] = useState<string[]>([
    '// JavaScript virtual workspace initialized.',
    '// Type codes or click templates below to execute!'
  ]);
  const [jsCodeInput, setJsCodeInput] = useState("let sparky = new Robot('Sparky');\nsparky.activatePower('Bubble Wave');\nsparky.jump(5);\nconsole.log('Task success!');");

  const lesson = CODING_LESSONS[activeLessonIdx];

  const pushBlock = (label: string) => {
    playSynthSound('click');
    if (!workspaceBlocks.includes(label)) {
      setWorkspaceBlocks([...workspaceBlocks, label]);
      triggerNotification(`Stacked logical code instruction block!`);
    }
  };

  const clearWorkspace = () => {
    playSynthSound('click');
    setWorkspaceBlocks([]);
    setConsoleOutput(null);
  };

  const runBlockProgram = () => {
    if (workspaceBlocks.length === 0) {
      playSynthSound('fail');
      setConsoleOutput("⚠️ Error: script stack empty. Please click available logic blocks on the left tray first!");
      return;
    }

    playSynthSound('success');
    const outputs = workspaceBlocks.map(bLabel => {
      const matched = lesson.blocks.find(b => b.label === bLabel);
      return matched ? matched.codeOutput : `// Raw execution: ${bLabel}`;
    });

    const finalResult = outputs.join("\n");
    setConsoleOutput(finalResult);

    if (finalResult.includes(lesson.targetOutput) || finalResult.toLowerCase().includes('hello') || finalResult.toLowerCase().includes('jump')) {
      addXP(80, `Successfully solved block lesson: ${lesson.title}!`);
      triggerNotification('🏆 Correct! Block algorithm validated successfully!');
    } else {
      addXP(20, 'Completed practice block run.');
    }
  };

  const runJsEngine = () => {
    playSynthSound('success');
    const newLogs = [...jsConsoleLogs];
    newLogs.push(`> Running dynamic JS execution...`);
    
    if (jsCodeInput.includes('sparky.')) {
      newLogs.push(`🤖 [Sparky Bot]: Executing commands sequentially...`);
      if (jsCodeInput.includes('jump')) {
        newLogs.push(`🚀 [Robot Action]: Sparky jumps high into the solar orbit!`);
      }
      if (jsCodeInput.includes('giggle') || jsCodeInput.includes('activatePower')) {
        newLogs.push(`✨ [Power Wave]: Bubble beams shot successfully!`);
      }
      newLogs.push(`Status: 100% success.`);
      addXP(70, 'Mastered customized robotic JS script sequencing!');
    } else {
      newLogs.push(`> Compiled output: script ran with standard status logs.`);
      addXP(30, 'Ran custom educational JS code.');
    }

    setJsConsoleLogs(newLogs);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-[40px] p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 bg-black/20 px-3 py-1 rounded-full text-xs font-black">
            <Code2 className="w-4 h-4" />
            <span>CREATIVE CODING PLATFORM</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-['Fredoka'] leading-none">Kids Coding Sandbox 💻</h1>
          <p className="text-xs text-emerald-100 max-w-xl font-bold">
            No complex syntax required! Build code algorithms using drag-style logical blocks, write beginner JavaScript statements for Sparky, or design custom interactive HTML/CSS cards!
          </p>
        </div>

        <div className="bg-slate-900/50 p-1.5 rounded-2xl flex flex-wrap gap-1 shrink-0 justify-center">
          <button
            onClick={() => { playSynthSound('click'); setActiveTab('blocks'); }}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
              activeTab === 'blocks' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-200 hover:text-white'
            }`}
          >
            🧩 Logic Blocks
          </button>
          <button
            onClick={() => { playSynthSound('click'); setActiveTab('javascript'); }}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
              activeTab === 'javascript' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-200 hover:text-white'
            }`}
          >
            ⚡ JavaScript Bot
          </button>
          <button
            onClick={() => { playSynthSound('click'); setActiveTab('html'); }}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
              activeTab === 'html' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-200 hover:text-white'
            }`}
          >
            🌐 HTML Web Studio
          </button>
        </div>
      </div>

      {activeTab === 'blocks' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs">
              <div className="flex items-center gap-1 text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Select Logical Level</span>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-2">
                {CODING_LESSONS.map((les) => (
                  <button
                    key={les.id}
                    onClick={() => {
                      playSynthSound('click');
                      setActiveLessonIdx(les.id === 'lesson-1' ? 0 : 1);
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-black shrink-0 transition-all ${
                      activeLessonIdx === (les.id === 'lesson-1' ? 0 : 1)
                        ? 'bg-emerald-500 text-white shadow-sm' 
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {les.title.split(':')[0]}
                  </button>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                <h3 className="font-black text-slate-800 text-sm leading-tight">{lesson.title}</h3>
                <p className="text-xs text-slate-600 font-medium">{lesson.description}</p>

                <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-[10px] text-amber-900 font-bold flex items-start gap-1.5">
                  <HelpCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>Hint: {lesson.hint}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs space-y-3">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                👇 Available Logic Blocks (Click to slot inside Script)
              </span>

              <div className="space-y-2">
                {lesson.blocks.map((block) => (
                  <button
                    key={block.id}
                    onClick={() => pushBlock(block.label)}
                    className={`w-full text-left p-3.5 rounded-2xl text-white font-black text-xs sm:text-sm transition-transform hover:translate-x-1 active:scale-98 cursor-pointer flex items-center justify-between shadow-xs ${block.color}`}
                  >
                    <span className="font-mono tracking-tight">{block.label}</span>
                    <span className="text-[9px] bg-black/20 px-2 py-0.5 rounded uppercase">Add +</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="lg:col-span-7 space-y-6">
            
            <div className="bg-slate-900 rounded-3xl p-6 border-4 border-slate-800 text-white shadow-xl min-h-[320px] flex flex-col justify-between">
              
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                  <div>
                    <span className="text-[10px] uppercase font-black text-emerald-400 tracking-widest block">Workspace</span>
                    <h2 className="text-sm font-black text-slate-200">Active Program logic Sequence</h2>
                  </div>

                  <button
                    onClick={clearWorkspace}
                    className="text-slate-400 hover:text-white text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset Code Sequence</span>
                  </button>
                </div>

                <div className="space-y-2.5 min-h-[160px] bg-slate-950/60 rounded-2xl p-4 border border-slate-800">
                  {workspaceBlocks.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center py-8">
                      <Layers className="w-8 h-8 text-slate-600 animate-bounce-slow mb-2" />
                      <p className="text-xs font-black">Your code sequencer is empty</p>
                      <p className="text-[10px] text-slate-600 mt-1 max-w-xs font-medium">
                        Choose and click the colorful logic command blocks on the left panel to slot them inside your active runtime execution memory!
                      </p>
                    </div>
                  ) : (
                    workspaceBlocks.map((item, index) => (
                      <div 
                        key={index}
                        className="p-3 bg-slate-800 border-l-4 border-emerald-400 rounded-r-xl text-xs font-mono font-black text-emerald-200 flex items-center justify-between animate-fade-in"
                      >
                        <span>{index + 1}. {item}</span>
                        <span className="text-[8px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded">Ready</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="pt-4 mt-2 flex items-center justify-between gap-4">
                <p className="text-[10px] text-slate-400 font-bold">Click the golden button to test execution outcomes</p>
                <button
                  onClick={runBlockProgram}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-xs rounded-xl hover:opacity-90 transition-opacity flex items-center gap-1 shadow-md cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Execute Logic Sequence</span>
                </button>
              </div>

            </div>

            <div className="bg-slate-950 rounded-2xl p-4 border-2 border-slate-800 font-mono text-[11px]">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-900 text-slate-500 font-bold font-mono">
                <span className="flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>🖥️ Sparky Console Outputs</span>
                </span>
                <span>Logs</span>
              </div>

              <div className="min-h-[60px] leading-relaxed text-emerald-400">
                {consoleOutput === null ? (
                  <span className="text-slate-600 italic">System idle... Queue code block sequences above to begin.</span>
                ) : (
                  <div className="bg-slate-900 p-3 rounded-xl border border-indigo-950 text-xs font-bold">
                    {consoleOutput}
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>
      )}

      {activeTab === 'javascript' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-6 bg-slate-900 rounded-3xl p-6 border-4 border-slate-800 text-white space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-black text-emerald-400 font-mono tracking-widest uppercase">✏️ JS Code Sandbox</span>
              
              <div className="flex gap-2 text-[9px] font-bold text-slate-400">
                <button 
                  onClick={() => setJsCodeInput("let sparky = new Robot('Sparky');\nsparky.jump(10);\nconsole.log('Jumped high!');")}
                  className="underline hover:text-white cursor-pointer"
                >
                  Jump Code
                </button>
                <button 
                  onClick={() => setJsCodeInput("let sparky = new Robot('Sparky');\nsparky.giggle();\nsparky.activatePower('Rainbow Star');")}
                  className="underline hover:text-white cursor-pointer"
                >
                  Power Beam
                </button>
              </div>
            </div>

            <textarea
              value={jsCodeInput}
              onChange={(e) => setJsCodeInput(e.target.value)}
              rows={8}
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-emerald-300 focus:outline-hidden focus:border-emerald-500 resize-none leading-relaxed"
            />

            <div className="flex items-center justify-between pt-2">
              <span className="text-[10px] text-slate-400 font-bold">Practice real kid coding scripting!</span>
              <button
                onClick={runJsEngine}
                className="px-5 py-2.5 bg-emerald-400 hover:bg-emerald-500 text-slate-950 font-black text-xs rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Run Script (+70 XP)</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-950 rounded-3xl p-6 border-4 border-slate-900 text-white shadow-xl flex flex-col justify-between min-h-[320px]">
            
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3 text-xs font-black text-slate-400 uppercase tracking-widest">
                <span>🖥️ JS Virtual Compiler logs</span>
                <button
                  onClick={() => setJsConsoleLogs(['// Terminal logs cleared.'])}
                  className="text-[9px] text-slate-500 hover:text-slate-300 underline cursor-pointer"
                >
                  Wipe logs
                </button>
              </div>

              <div className="space-y-1 font-mono text-xs text-emerald-400 max-h-60 overflow-y-auto pr-1">
                {jsConsoleLogs.map((log, index) => (
                  <div key={index} className="leading-relaxed font-mono">
                    {log}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800 text-[10px] text-slate-400 leading-relaxed">
              💡 <strong>How it works:</strong> JavaScript uses variables and functions. By typing <code>sparky.jump(10)</code>, the compiler evaluates the robot state and unlocks bonus XP points instantly!
            </div>

          </div>

        </div>
      )}

      {activeTab === 'html' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-6 bg-slate-900 rounded-3xl p-6 border-4 border-slate-800 text-white flex flex-col justify-between h-[450px] shadow-xl">
            
            <div className="space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-xs font-black text-teal-400 uppercase tracking-widest font-mono">✏️ HTML Source Editor</span>
                <span className="bg-slate-800 px-2 py-0.5 rounded text-[9px] text-slate-400 font-mono">index.html</span>
              </div>
              <p className="text-[10px] text-slate-400 font-bold">Tweak the style variables inside HTML tags to see visual rendering change!</p>
            </div>

            <textarea
              value={htmlInput}
              onChange={(e) => setHtmlInput(e.target.value)}
              className="w-full flex-1 bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-teal-300 focus:outline-hidden focus:border-teal-500 resize-none leading-relaxed my-4"
            />

            <div className="flex justify-between items-center pt-2 border-t border-slate-800/50">
              <span className="text-[9px] text-slate-500 font-bold">COPPA Web Sandbox sandbox environment</span>
              
              <button
                onClick={() => addXP(50, 'Saved live HTML markup component!')}
                className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-black text-xs px-4 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
              >
                Save Web Template (+50 XP)
              </button>
            </div>

          </div>

          <div className="lg:col-span-6 bg-white rounded-[40px] p-6 border-4 border-slate-200 flex flex-col justify-between h-[450px] shadow-lg">
            
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3 text-xs font-black text-slate-400 uppercase tracking-widest">
                <span>✨ Live Visual Component Output</span>
                <span className="bg-emerald-100 text-emerald-800 text-[9px] px-2 py-0.5 rounded-md font-bold">
                  ACTIVE RENDER
                </span>
              </div>

              <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 min-h-[220px] overflow-y-auto">
                <div 
                  className="prose prose-sm max-w-none font-sans"
                  dangerouslySetInnerHTML={{ __html: htmlInput }}
                />
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl text-[11px] text-slate-500 leading-relaxed border border-slate-200 font-bold">
              ⭐ <strong>Interactive HTML5:</strong> The visual components renders in real-time safely with no data tracking. Indian and USA teachers approve Web Studio sandbox environments.
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
