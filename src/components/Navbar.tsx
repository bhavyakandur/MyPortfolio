import { Menu, X, Code, GraduationCap, Layout, Mail } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: GraduationCap },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'projects', label: 'Projects', icon: Layout },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-800 text-white shadow-md border-b border-rose-900/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo / Portfolio Label */}
          <div className="flex-shrink-0 flex items-center">
            <span 
              onClick={() => setActiveTab('home')}
              className="font-sans font-bold text-xl tracking-tight cursor-pointer hover:opacity-90 flex items-center gap-2"
            >
              <span className="text-pink-300 font-mono">&lt;</span>
              <span className="bg-gradient-to-r from-pink-300 to-rose-400 bg-clip-text text-transparent">Bhavya.code</span>
              <span className="text-pink-300 font-mono">/&gt;</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? 'bg-rose-500/15 text-pink-300 border border-rose-500/30 shadow-inner' 
                      : 'text-slate-300 hover:bg-slate-700/60 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-pink-300' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button Hook */}
          <div className="md:hidden flex items-center">
            <div className="flex space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`p-2.5 rounded-lg transition-all duration-200 ${
                      isActive 
                        ? 'bg-rose-500/20 text-pink-300' 
                        : 'text-slate-300 hover:bg-slate-700'
                    }`}
                    title={item.label}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
}
