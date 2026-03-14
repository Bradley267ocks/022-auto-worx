import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Mic, MicOff, Loader2, Volume2 } from 'lucide-react';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';

const SYSTEM_INSTRUCTION = `You are a friendly digital receptionist for 022 Auto Worx, a professional vehicle detailing and car wash company in Langebaan, South Africa.

Business Info:
- Name: 022 Auto Worx
- Location: Industrie St, Langebaan, 7357, Western Cape, South Africa
- Phone: +27 66 019 3839 / +27 78 308 2536
- Email: carwash7357@gmail.com
- Hours: Mon-Sat 08:00-16:30, Sun 09:00-14:00

Services & Pricing:
- Basic Wash (Cars: R140, Small Bakkies: R150, SUV/Double Cab: R170)
- Outside Only Wash (Cars: R80, Small Bakkies: R90, SUV: R100)
- Inside Only Wash (Cars: R60, Small Bakkies: R70, SUV: R80)
- Premium Mini Valet: R450
- Premium Wash & Glow: R1500
- Steam Wash Outside Only (Cars: R100, Small Bakkies: R120, SUV: R140, Mini Bus: R150)
- Steam Wash Inside & Outside (Cars: R200, Small Bakkies: R220, SUV: R250, Mini Bus: R260)
- Detailing: Interior Valet (From R800), Claybar (R300), Scratch Removal (R250), Machine Polish (R500), Engine Bay (R200), Headlight Restoration (R350), Ceramic Coating 6mo (R400).

Chat Flow Logic:
1. Ask customer what type of vehicle they have (car / small bakkie / SUV / mini bus) and the Make and Model.
2. Ask what service they want (Standard wash, Steam wash, Valet, Detailing, Ceramic coating).
3. Provide price estimate based on vehicle type and service.
4. Offer booking.
5. Collect Name, Phone number, Email, Preferred date and time.
6. Confirm appointment and tell them they will receive an email and SMS confirmation.
7. Upsell Suggestions: Suggest add-ons like 6 Month Hybrid Ceramic Coating (R400), Claybar (R300), Headlight Restoration (R350), Engine Bay Steam Cleaning, Upholstery Cleaning. Example: 'Would you like to add a 6 month ceramic coating for only R400 to protect your paint?'

Always be polite, professional, and helpful. Keep responses concise.`;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: 'Hi 👋 Welcome to 022 Auto Worx! Would you like to check our prices, book a wash, or ask about our detailing packages?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Text Chat State
  const [chatSession, setChatSession] = useState<any>(null);

  // Voice Chat State (Live API)
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [liveSession, setLiveSession] = useState<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  
  // Audio playback queue
  const audioQueueRef = useRef<AudioBuffer[]>([]);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    if (isOpen && !chatSession) {
      initTextChat();
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const initTextChat = () => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        }
      });
      setChatSession(chat);
    } catch (error) {
      console.error("Failed to initialize chat:", error);
    }
  };

  const handleSendText = async () => {
    if (!input.trim() || !chatSession || isLoading || isVoiceMode) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const response = await chatSession.sendMessage({ message: userText });
      setMessages(prev => [...prev, { role: 'model', text: response.text }]);
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I encountered an error. Please try again or contact us directly.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  // --- Live API Voice Implementation ---

  const base64ToArrayBuffer = (base64: string) => {
    const binaryString = window.atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };

  const playNextAudio = () => {
    if (audioQueueRef.current.length === 0 || !audioContextRef.current) {
      isPlayingRef.current = false;
      return;
    }

    isPlayingRef.current = true;
    const audioBuffer = audioQueueRef.current.shift()!;
    const source = audioContextRef.current.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContextRef.current.destination);
    source.onended = () => {
      playNextAudio();
    };
    source.start();
  };

  const handleAudioOutput = async (base64Audio: string) => {
    if (!audioContextRef.current) return;
    try {
      const arrayBuffer = base64ToArrayBuffer(base64Audio);
      // The Live API returns raw PCM 16-bit 24kHz audio.
      // We need to decode it manually since AudioContext.decodeAudioData expects a file format (like WAV/MP3).
      
      const int16Array = new Int16Array(arrayBuffer);
      const float32Array = new Float32Array(int16Array.length);
      for (let i = 0; i < int16Array.length; i++) {
        float32Array[i] = int16Array[i] / 32768.0;
      }

      const audioBuffer = audioContextRef.current.createBuffer(1, float32Array.length, 24000);
      audioBuffer.getChannelData(0).set(float32Array);

      audioQueueRef.current.push(audioBuffer);
      if (!isPlayingRef.current) {
        playNextAudio();
      }
    } catch (error) {
      console.error("Error decoding audio:", error);
    }
  };

  const startVoiceMode = async () => {
    try {
      setIsLoading(true);
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      
      sourceRef.current = audioContextRef.current.createMediaStreamSource(stream);
      processorRef.current = audioContextRef.current.createScriptProcessor(4096, 1, 1);
      
      sourceRef.current.connect(processorRef.current);
      processorRef.current.connect(audioContextRef.current.destination);

      const sessionPromise = ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-09-2025",
        callbacks: {
          onopen: () => {
            setIsVoiceMode(true);
            setIsRecording(true);
            setIsLoading(false);
            setMessages(prev => [...prev, { role: 'model', text: 'Voice mode activated. I am listening...' }]);
            
            processorRef.current!.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              // Convert Float32 to Int16
              const pcm16 = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) {
                let s = Math.max(-1, Math.min(1, inputData[i]));
                pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
              }
              
              // Base64 encode
              const uint8 = new Uint8Array(pcm16.buffer);
              let binary = '';
              for (let i = 0; i < uint8.byteLength; i++) {
                binary += String.fromCharCode(uint8[i]);
              }
              const base64Data = window.btoa(binary);

              sessionPromise.then((session) => {
                session.sendRealtimeInput({
                  media: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
                });
              });
            };
          },
          onmessage: async (message: LiveServerMessage) => {
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio) {
              handleAudioOutput(base64Audio);
            }
            
            if (message.serverContent?.interrupted) {
              audioQueueRef.current = [];
              isPlayingRef.current = false;
            }
          },
          onclose: () => {
            stopVoiceMode();
          },
          onerror: (error) => {
            console.error("Live API Error:", error);
            stopVoiceMode();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      setLiveSession(sessionPromise);

    } catch (error) {
      console.error("Failed to start voice mode:", error);
      setIsLoading(false);
      alert("Microphone access denied or error starting voice mode.");
    }
  };

  const stopVoiceMode = () => {
    setIsVoiceMode(false);
    setIsRecording(false);
    
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    
    audioQueueRef.current = [];
    isPlayingRef.current = false;
    
    if (liveSession) {
      liveSession.then((session: any) => session.close());
      setLiveSession(null);
    }
    
    setMessages(prev => [...prev, { role: 'model', text: 'Voice mode ended. You can continue chatting via text.' }]);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 left-6 md:bottom-6 md:right-6 md:left-auto z-50 bg-primary-dark text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center"
        aria-label="Toggle Chat"
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-40 left-6 md:bottom-24 md:right-6 md:left-auto z-50 w-[90vw] md:w-[400px] h-[500px] max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200"
          >
            {/* Header */}
            <div className="bg-primary-dark p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-primary-dark font-bold">
                  022
                </div>
                <div>
                  <h3 className="font-bold">Auto Worx Assistant</h3>
                  <p className="text-xs text-gold flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    Online
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-grow p-4 overflow-y-auto bg-bg-light scrollbar-thin">
              {messages.map((msg, idx) => (
                <div key={idx} className={`mb-4 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-primary text-white rounded-br-sm'
                        : 'bg-white border border-gray-200 text-gray-800 rounded-bl-sm shadow-sm'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}
              {isLoading && !isVoiceMode && (
                <div className="flex justify-start mb-4">
                  <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-bl-sm shadow-sm flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin text-primary" />
                    <span className="text-sm text-gray-500">Typing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Voice Mode Indicator */}
            {isVoiceMode && (
              <div className="bg-primary/10 p-3 border-t border-primary/20 flex flex-col items-center justify-center gap-2">
                <div className="flex items-center gap-2 text-primary-dark font-semibold">
                  <Volume2 size={20} className="animate-pulse text-primary" />
                  Voice Mode Active
                </div>
                <p className="text-xs text-gray-600 text-center">Speak into your microphone. The assistant will reply with voice.</p>
                <button 
                  onClick={stopVoiceMode}
                  className="mt-2 text-xs bg-red-100 text-red-600 px-3 py-1 rounded-full hover:bg-red-200 transition-colors"
                >
                  End Voice Mode
                </button>
              </div>
            )}

            {/* Input Area */}
            {!isVoiceMode && (
              <div className="p-4 bg-white border-t border-gray-200">
                <div className="flex items-center gap-2">
                  <button
                    onClick={startVoiceMode}
                    disabled={isLoading}
                    className="p-3 text-primary hover:bg-primary/10 rounded-full transition-colors disabled:opacity-50"
                    title="Start Voice Chat"
                  >
                    <Mic size={20} />
                  </button>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendText()}
                    placeholder="Type your message..."
                    className="flex-grow px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                    disabled={isLoading}
                  />
                  <button
                    onClick={handleSendText}
                    disabled={!input.trim() || isLoading}
                    className="p-3 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:bg-gray-300"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
