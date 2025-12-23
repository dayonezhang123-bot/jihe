
import React, { useState } from 'react';
import { ModuleId } from './types';
import ElementLab from './modules/ElementLab';
import VennTerritory from './modules/VennTerritory';
import SliderSandbox from './modules/SliderSandbox';
import GhostOfEmptySet from './modules/GhostOfEmptySet';
import SymbolTranslator from './modules/SymbolTranslator';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleId>(ModuleId.LAB);

  const renderModule = () => {
    switch (activeModule) {
      case ModuleId.LAB: return <ElementLab />;
      case ModuleId.VENN: return <VennTerritory />;
      case ModuleId.SLIDER: return <SliderSandbox />;
      case ModuleId.GHOST: return <GhostOfEmptySet />;
      case ModuleId.TRANSLATOR: return <SymbolTranslator />;
      default: return <ElementLab />;
    }
  };

  const navItems = [
    { id: ModuleId.LAB, label: '元素炼金炉', icon: '🧪' },
    { id: ModuleId.VENN, label: '韦恩领地战', icon: '⚔️' },
    { id: ModuleId.SLIDER, label: '数轴滑块', icon: '📏' },
    { id: ModuleId.GHOST, label: '空集幽灵', icon: '👻' },
    { id: ModuleId.TRANSLATOR, label: '符号翻译器', icon: '🔤' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-950 text-slate-100">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 p-4 flex flex-col gap-4">
        <div className="mb-6 px-2">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            SetMaster
          </h1>
          <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Math Alchemy</p>
        </div>
        
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeModule === item.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/20'
                  : 'hover:bg-slate-800 text-slate-400'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto p-4 bg-slate-800/50 rounded-xl text-xs text-slate-400 leading-relaxed border border-slate-700">
          Tip: 集合是具有某种特定属性的事物的总体。
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto relative p-4 md:p-8">
        <div className="max-w-5xl mx-auto h-full">
          {renderModule()}
        </div>
      </main>
    </div>
  );
};

export default App;
