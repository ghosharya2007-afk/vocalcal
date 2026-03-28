
import React, { useState, useEffect, useMemo } from 'react';
import { VoiceRecorder } from './components/VoiceRecorder';
import { TimelineRow } from './components/TimelineRow';
import { ScheduledMeeting, Folder, AppType, WeatherData } from './types';
import { INDIAN_HOLIDAYS } from './constants';

const App: React.FC = () => {
  const [meetings, setMeetings] = useState<ScheduledMeeting[]>([]);
  const [userEmail, setUserEmail] = useState('user@device.local');
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [activeFolder, setActiveFolder] = useState('all');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [weather, setWeather] = useState<WeatherData>({ temp: 28, condition: 'Sunny', location: 'New Delhi' });
  const [isProcessing, setIsProcessing] = useState(false);
  const [notification, setNotification] = useState<{title: string, msg: string} | null>(null);
  const [view, setView] = useState<'timeline' | 'folders'>('timeline');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setWeather({ temp: 31, condition: 'Clear', location: 'Bengaluru' });
      });
    }
  }, []);

  const handleRecordingComplete = (data: any, audioBlob: Blob) => {
    const audioUrl = URL.createObjectURL(audioBlob);
    
    if (data.action === 'CANCEL') {
      const match = meetings.find(m => m.title.toLowerCase().includes(data.title.toLowerCase()));
      if (match) cancelMeeting(match.id);
      return;
    }

    const newMeeting: ScheduledMeeting = {
      id: Math.random().toString(36).substr(2, 9),
      title: data.title || 'New Meeting',
      date: data.date,
      time: data.time,
      duration: 30,
      summary: data.summary,
      transcription: data.transcription,
      appType: data.appType as AppType,
      audioUrl: audioUrl,
      status: 'active',
      phoneNumber: data.phoneNumber
    };

    setMeetings(prev => [...prev, newMeeting]);
    showNotification("Sync Successful", `"${newMeeting.title}" added to device calendar for ${userEmail}`);
  };

  const cancelMeeting = (id: string) => {
    setMeetings(prev => prev.map(m => m.id === id ? { ...m, status: 'canceled' } : m));
    showNotification("Calendar Update", "The event was canceled and updated on device.");
  };

  const showNotification = (title: string, msg: string) => {
    setNotification({ title, msg });
    setTimeout(() => setNotification(null), 5000);
  };

  const hours = Array.from({ length: 24 }, (_, i) => i);

  const getMeetingsForHour = (hour: number) => {
    const today = currentTime.toISOString().split('T')[0];
    return meetings.filter(m => {
      const meetingHour = parseInt(m.time.split(':')[0]);
      return m.date === today && meetingHour === hour;
    });
  };

  const todayHoliday = useMemo(() => {
    const todayStr = currentTime.toISOString().split('T')[0];
    return INDIAN_HOLIDAYS.find(h => h.date === todayStr);
  }, [currentTime]);

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans overflow-hidden">
      {/* Premium Sidebar */}
      <aside className="w-20 md:w-72 bg-white border-r border-slate-100 flex flex-col items-center md:items-stretch transition-all z-20">
        <div className="p-8 flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100 rotate-3 hover:rotate-0 transition-transform cursor-pointer">
            <i className="fas fa-calendar-check text-2xl"></i>
          </div>
          <div className="hidden md:block">
            <h1 className="font-extrabold text-xl text-slate-900 tracking-tight">VocalCal</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Enterprise AI</p>
          </div>
        </div>

        <nav className="flex-1 px-6 space-y-3 mt-4">
          <button 
            onClick={() => setView('timeline')}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${view === 'timeline' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:bg-slate-50'}`}
          >
            <i className="fas fa-th-list text-lg"></i>
            <span className="hidden md:block font-semibold">Daily Timeline</span>
          </button>
          
          <button 
            onClick={() => setView('folders')}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${view === 'folders' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:bg-slate-50'}`}
          >
            <i className="fas fa-layer-group text-lg"></i>
            <span className="hidden md:block font-semibold">Meeting Archive</span>
          </button>
        </nav>

        <div className="p-6">
          <div className="bg-slate-900 rounded-3xl p-6 text-white hidden md:block relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500 rounded-full -mr-12 -mt-12 opacity-20 blur-2xl group-hover:scale-150 transition-transform"></div>
            <p className="text-[10px] opacity-60 uppercase tracking-widest font-bold mb-1">Calendar Owner</p>
            {isEditingEmail ? (
              <input 
                autoFocus
                className="bg-transparent border-b border-indigo-400 text-sm outline-none w-full"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                onBlur={() => setIsEditingEmail(false)}
                onKeyDown={(e) => e.key === 'Enter' && setIsEditingEmail(false)}
              />
            ) : (
              <p 
                onClick={() => setIsEditingEmail(true)}
                className="text-sm font-medium truncate cursor-pointer hover:text-indigo-300 transition-colors"
              >
                {userEmail} <i className="fas fa-pen text-[10px] ml-1 opacity-40"></i>
              </p>
            )}
            <div className="mt-6 flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
               <span className="text-[10px] font-bold opacity-60">Connected to Device</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col relative bg-[#F8FAFC]">
        {/* Modern Glass Header */}
        <header className="glass-morphism px-10 py-6 flex flex-col md:flex-row justify-between items-center z-10 sticky top-0">
          <div className="flex items-center gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </h2>
              <p className="text-indigo-600 font-bold text-sm">
                {currentTime.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
            </div>
            <div className="hidden lg:flex items-center gap-3 bg-white/50 px-4 py-2 rounded-2xl border border-white/50">
              <div className="text-indigo-500 text-xl"><i className="fas fa-cloud-sun"></i></div>
              <div>
                <p className="text-xs font-black text-slate-800 uppercase tracking-tighter">{weather.temp}°C</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{weather.location}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4 md:mt-0">
            {todayHoliday && (
              <div className="bg-orange-500 text-white px-5 py-2 rounded-2xl shadow-lg shadow-orange-100 flex items-center gap-3">
                <i className="fas fa-star animate-spin-slow"></i>
                <span className="font-bold text-xs uppercase tracking-widest">{todayHoliday.name}</span>
              </div>
            )}
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white overflow-hidden shadow-sm">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </div>
          </div>
        </header>

        {/* Scrollable Timeline */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-white/40">
          {view === 'timeline' ? (
            <div className="max-w-5xl mx-auto py-10 px-6">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">Today's Timeline</h3>
                  <p className="text-sm text-slate-500">Meetings sync'd from your voice recordings</p>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button className="px-4 py-2 bg-white rounded-lg shadow-sm text-xs font-bold text-indigo-600">Day View</button>
                  <button className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600">List View</button>
                </div>
              </div>

              <div className="bg-white rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                {hours.map(hour => (
                  <TimelineRow 
                    key={hour} 
                    hour={hour} 
                    meetings={getMeetingsForHour(hour)}
                    userEmail={userEmail}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-5xl mx-auto py-10 px-6">
              <h3 className="text-2xl font-black text-slate-900 mb-8">Audio Archive</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {meetings.filter(m => m.audioUrl).map(m => (
                  <div key={m.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-500">
                          <i className="fas fa-file-audio"></i>
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{m.title}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{m.date}</p>
                        </div>
                      </div>
                      <button className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center hover:bg-indigo-50 transition-colors">
                        <i className="fas fa-download text-xs text-slate-400"></i>
                      </button>
                    </div>
                    <audio src={m.audioUrl} controls className="w-full h-8 opacity-70" />
                    <div className="mt-4 p-3 bg-slate-50 rounded-2xl">
                       <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Vital Context</p>
                       <p className="text-xs text-slate-600 italic leading-relaxed">{m.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Voice Control Component */}
        <div className="bg-white/90 backdrop-blur-md border-t border-slate-100 p-6 flex justify-center items-center sticky bottom-0 z-20">
          <div className="absolute left-10 hidden lg:flex items-center gap-2 text-slate-400">
             <i className="fas fa-keyboard text-xs"></i>
             <span className="text-[10px] font-bold uppercase tracking-widest">Type commands instead?</span>
          </div>
          
          <VoiceRecorder 
            onProcessing={setIsProcessing} 
            onComplete={handleRecordingComplete} 
          />

          <div className="absolute right-10 hidden lg:block">
            <p className="text-[10px] font-bold text-slate-400 uppercase text-right tracking-widest">Voice Processing Status</p>
            <div className="flex gap-1 mt-1">
              {[1,2,3,4,5].map(i => (
                <div key={i} className={`h-1 w-4 rounded-full ${isProcessing ? 'bg-indigo-500 animate-pulse' : 'bg-slate-100'}`}></div>
              ))}
            </div>
          </div>
        </div>

        {/* Processing State */}
        {isProcessing && (
          <div className="absolute inset-0 bg-white/40 backdrop-blur-xl z-50 flex flex-col items-center justify-center transition-all duration-500">
            <div className="relative">
              <div className="w-24 h-24 border-8 border-indigo-100 rounded-full"></div>
              <div className="absolute inset-0 w-24 h-24 border-8 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <h4 className="mt-8 text-2xl font-black text-slate-900 tracking-tight">Updating Device Calendar</h4>
            <p className="text-slate-500 font-medium">Extracting vital context and scheduling rows...</p>
          </div>
        )}

        {/* Floating Toast */}
        {notification && (
          <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[60] animate-slide-up">
            <div className="bg-slate-900 text-white px-8 py-4 rounded-[28px] shadow-2xl flex items-center gap-4 border border-white/10">
              <div className="w-10 h-10 bg-indigo-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <i className="fas fa-check"></i>
              </div>
              <div>
                <p className="font-extrabold text-sm">{notification.title}</p>
                <p className="text-xs text-slate-400 font-medium">{notification.msg}</p>
              </div>
            </div>
          </div>
        )}
      </main>

      <style>{`
        @keyframes slideUp {
          from { transform: translate(-50%, 50px); opacity: 0; }
          to { transform: translate(-50%, 0); opacity: 1; }
        }
        .animate-slide-up {
          animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-spin-slow {
          animation: spin 6s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default App;
