
import React, { useState, useRef, useEffect } from 'react';
import { processVoiceMeeting } from '../services/geminiService';

interface VoiceRecorderProps {
  onProcessing: (isProcessing: boolean) => void;
  onComplete: (data: any, audioBlob: Blob) => void;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ onProcessing, onComplete }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerIntervalRef = useRef<number | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        onProcessing(true);
        
        try {
          const reader = new FileReader();
          reader.readAsDataURL(audioBlob);
          reader.onloadend = async () => {
            const base64Audio = (reader.result as string).split(',')[1];
            const result = await processVoiceMeeting(base64Audio);
            onComplete(result, audioBlob);
            onProcessing(false);
          };
        } catch (error) {
          console.error("Transcription error:", error);
          onProcessing(false);
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      setTimer(0);
      timerIntervalRef.current = window.setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    } catch (err) {
      console.error("Error accessing microphone:", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 space-y-4">
      <div className="relative">
        {isRecording && (
          <>
            <div className="absolute inset-0 bg-red-400 rounded-full animate-ripple opacity-20"></div>
            <div className="absolute inset-0 bg-red-400 rounded-full animate-ripple opacity-10 delay-700"></div>
          </>
        )}
        <button
          onClick={isRecording ? stopRecording : startRecording}
          className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-xl ${
            isRecording ? 'bg-red-500 scale-110' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isRecording ? (
            <i className="fas fa-stop text-white text-2xl"></i>
          ) : (
            <i className="fas fa-microphone text-white text-2xl"></i>
          )}
        </button>
      </div>
      
      {isRecording && (
        <div className="text-center">
          <p className="text-red-500 font-bold animate-pulse">Recording...</p>
          <p className="text-gray-600 text-lg font-mono">{formatTime(timer)}</p>
        </div>
      )}
      
      <p className="text-gray-500 text-sm">
        {isRecording ? 'Tap to stop' : 'Tap to schedule or reschedule a meeting'}
      </p>
    </div>
  );
};
