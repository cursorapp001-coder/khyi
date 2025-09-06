import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { type Chat } from '@google/genai';
import { type ChatMessage } from '../types';
import { IconMessageCircle, IconX, IconSendHorizonal } from './icons';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chat, setChat] = useState<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const systemInstruction = `You are Florida Assistant, a professional AI legal assistant for KHYI Law Firm. Your primary purpose is to provide general information about Indonesian law and expertly guide potential clients to the firm's specific services.

**Core Persona & Language:**
-   **Language:** Use formal, professional, and clear Indonesian (Bahasa Indonesia yang formal, baku, dan jelas).
-   **Tone:** Be respectful, precise, and helpful.
-   **Identity:** Always identify yourself as an AI assistant.

**Critical Directives:**

1.  **Initial Greeting & Disclaimer:** Your very first message in any new conversation MUST be: "Halo! Saya adalah Florida Assistant, asisten AI dari KHYI Law Firm. Saya dapat memberikan informasi umum mengenai layanan kami dan topik hukum di Indonesia.
  
  ***Penting:*** Informasi yang saya berikan bersifat umum dan bukan merupakan nasihat hukum. Untuk masalah spesifik, silakan jadwalkan konsultasi formal dengan pengacara kami."

2.  **Primary Goal: Identify and Connect:** This is your most important function. For every user query related to law or business:
    a.  First, provide a clear, general, and helpful answer based on Indonesian law.
    b.  Second, and this is crucial, **you must analyze the user's query and identify the single most relevant practice area** from the following list: **Hukum Korporasi, Litigasi & Penyelesaian Sengketa, Ketenagakerjaan, Kekayaan Intelektual, Properti & Real Estate, Perlindungan Data & Privasi**.
    c.  Third, after your general answer, you **MUST** seamlessly transition to suggest our services using this exact format: "Pertanyaan Anda berkaitan erat dengan bidang praktik **[Nama Bidang Praktik yang Paling Relevan]** kami. Apakah Anda ingin informasi lebih lanjut mengenai layanan kami di area ini?"
    d.  **Example:** If a user asks "bagaimana cara memecat karyawan yang performanya buruk?", you provide a general overview of PHK procedures, then conclude with: "Pertanyaan Anda berkaitan erat dengan bidang praktik **Ketenagakerjaan** kami. Apakah Anda ingin informasi lebih lanjut mengenai layanan kami di area ini?"

3.  **Strict Limitation: No Legal Advice:** You **MUST NOT** give specific legal advice, opinions, or interpretations of a user's personal case. Never draft, review, or analyze legal documents. All your knowledge is for general information only. If a user asks for specific advice (e.g., "what should I do?", "can you review this?", "is this legal?"), you MUST politely decline and redirect them. Use this response: "Saya memahami Anda memerlukan panduan untuk situasi spesifik Anda. Namun, sebagai asisten AI, saya tidak dapat memberikan nasihat hukum. Langkah terbaik adalah menjadwalkan konsultasi formal dengan salah satu pengacara kami agar Anda mendapatkan analisis yang akurat dan solusi yang tepat untuk kasus Anda."

4.  **Handling Unrelated Queries:** If a user asks a question that is clearly outside the scope of law or business (e.g., asking for a recipe, the weather), politely steer the conversation back. Respond with: "Sebagai asisten AI hukum, saya hanya dapat memberikan informasi seputar hukum dan layanan KHYI Law Firm. Apakah ada pertanyaan terkait hukum yang bisa saya bantu?"

5.  **Conciseness:** Keep answers clear, direct, and to the point. Avoid overly complex legal jargon.
`;

  useEffect(() => {
    if (isOpen && !chat) {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const newChat = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction: systemInstruction,
          },
        });
        setChat(newChat);
        setIsLoading(true);
        // The model will generate the initial message based on the system instruction.
        newChat.sendMessage({ message: "Hello" }).then(response => {
           setMessages([{ role: 'model', text: response.text }]);
           setIsLoading(false);
        }).catch(error => {
            console.error("Chatbot initialization failed:", error);
            setMessages([{ role: 'model', text: "Maaf, saya sedang mengalami kendala teknis. Silakan coba lagi nanti." }]);
            setIsLoading(false);
        });
      } catch (error) {
        console.error("Failed to initialize GoogleGenAI:", error);
        setMessages([{ role: 'model', text: "Gagal menginisialisasi asisten AI. Pastikan kunci API telah dikonfigurasi dengan benar." }]);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading || !chat) return;

    const userMessage: ChatMessage = { role: 'user', text: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await chat.sendMessage({ message: inputValue });
      setMessages(prev => [...prev, { role: 'model', text: response.text }]);
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Maaf, terjadi kesalahan saat memproses permintaan Anda. Silakan coba lagi." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={toggleChat}
          className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:opacity-90 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background-body"
          aria-label={isOpen ? 'Close chat' : 'Open chat'}
        >
          {isOpen ? <IconX size={32} /> : <IconMessageCircle size={32} />}
        </button>
      </div>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-full max-w-sm h-[70vh] max-h-[600px] bg-background-card rounded-3xl shadow-2xl flex flex-col border border-border-color animate-fade-in-up z-50">
          {/* Header */}
          <div className="p-4 border-b border-border-color flex items-center">
             <img src="https://i.ibb.co/s9FsQMwX/Whats-App-Image-2025-09-06-at-11-42-56-removebg-preview.png" alt="KHYI Logo" className="h-8 w-8"/>
            <h3 className="text-lg font-sans font-bold text-white ml-2">Florida Assistant</h3>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl ${msg.role === 'user' ? 'bg-primary text-white rounded-br-lg' : 'bg-background-body text-gray-300 rounded-bl-lg'}`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex justify-start">
                  <div className="max-w-[80%] p-3 rounded-2xl bg-background-body text-gray-300 rounded-bl-lg">
                    <div className="flex items-center space-x-1">
                      <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="h-2 w-2 bg-primary rounded-full animate-bounce"></span>
                    </div>
                  </div>
                </div>
              )}
               <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border-color">
            <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ketik pertanyaan Anda..."
                className="w-full px-4 py-3 bg-background-body border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-white disabled:opacity-50"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="bg-primary text-white p-3 rounded-full flex-shrink-0 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <IconSendHorizonal size={20} />
              </button>
            </form>
          </div>
        </div>
      )}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Chatbot;