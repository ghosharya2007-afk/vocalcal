
import React from 'react';
import { ScheduledMeeting, AppType } from '../types';
import { APP_LOGOS } from '../constants';

interface MeetingCardProps {
  meeting: ScheduledMeeting;
  onCancel: (id: string) => void;
  onCall: (number: string) => void;
}

export const MeetingCard: React.FC<MeetingCardProps> = ({ meeting, onCancel, onCall }) => {
  const isCanceled = meeting.status === 'canceled';

  return (
    <div className={`p-4 rounded-xl border transition-all mb-4 ${
      isCanceled ? 'bg-gray-100 border-gray-200 opacity-60' : 'bg-white border-blue-100 shadow-sm hover:shadow-md'
    }`}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-3">
          {meeting.appType !== AppType.GENERAL && (
            <div className="w-8 h-8 flex items-center justify-center bg-gray-50 rounded-lg p-1">
               {meeting.appType === AppType.PHONE ? (
                 <i className="fas fa-phone-alt text-green-500"></i>
               ) : (
                 <img src={APP_LOGOS[meeting.appType]} alt={meeting.appType} className="w-full h-full object-contain" />
               )}
            </div>
          )}
          <div>
            <h3 className={`font-bold ${isCanceled ? 'line-through text-gray-500' : 'text-blue-900'}`}>
              {meeting.title}
            </h3>
            <p className="text-xs text-gray-500">{meeting.date} at {meeting.time}</p>
          </div>
        </div>
        {!isCanceled && (
          <button 
            onClick={() => onCancel(meeting.id)}
            className="text-gray-400 hover:text-red-500 transition-colors"
            title="Cancel Meeting"
          >
            <i className="fas fa-times-circle"></i>
          </button>
        )}
      </div>

      <p className="text-sm text-gray-600 mt-2 italic">"{meeting.summary}"</p>

      <div className="mt-4 flex gap-2">
        {meeting.audioUrl && (
          <audio src={meeting.audioUrl} controls className="h-8 w-full max-w-[200px]" />
        )}
        
        {meeting.appType === AppType.PHONE && meeting.phoneNumber && !isCanceled && (
          <button 
            onClick={() => onCall(meeting.phoneNumber!)}
            className="ml-auto px-4 py-1 bg-green-500 text-white rounded-full text-xs font-bold hover:bg-green-600 flex items-center gap-2"
          >
            <i className="fas fa-phone"></i> Call
          </button>
        )}
      </div>
    </div>
  );
};
