
import React from 'react';
import { ScheduledMeeting, AppType } from '../types';
import { APP_LOGOS } from '../constants';

interface TimelineRowProps {
  hour: number;
  meetings: ScheduledMeeting[];
  userEmail: string;
}

export const TimelineRow: React.FC<TimelineRowProps> = ({ hour, meetings, userEmail }) => {
  const formattedHour = hour === 0 ? '12 AM' : hour > 12 ? `${hour - 12} PM` : hour === 12 ? '12 PM' : `${hour} AM`;
  
  return (
    <div className="flex group min-h-[100px] border-b border-slate-100 last:border-0">
      <div className="w-20 py-4 flex flex-col items-center border-r border-slate-100">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{formattedHour}</span>
      </div>
      <div className="flex-1 p-2 relative">
        {meetings.length === 0 ? (
          <div className="h-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-xs text-slate-300 italic">Free slot</span>
          </div>
        ) : (
          <div className="space-y-2">
            {meetings.map((meeting) => (
              <div 
                key={meeting.id}
                className={`p-3 rounded-xl border-l-4 shadow-sm transition-all hover:shadow-md ${
                  meeting.status === 'canceled' 
                    ? 'bg-slate-50 border-slate-300 opacity-60' 
                    : 'bg-white border-indigo-500 hover:scale-[1.01]'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 flex items-center justify-center bg-indigo-50 rounded">
                      {meeting.appType === AppType.PHONE ? (
                        <i className="fas fa-phone-alt text-[10px] text-indigo-600"></i>
                      ) : (
                        <img src={APP_LOGOS[meeting.appType]} className="w-4 h-4 object-contain" />
                      )}
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold ${meeting.status === 'canceled' ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {meeting.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 font-medium">
                          {meeting.time}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {userEmail}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-xs text-slate-600 line-clamp-3 leading-relaxed border-t border-slate-50 pt-2">
                  {meeting.summary}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
