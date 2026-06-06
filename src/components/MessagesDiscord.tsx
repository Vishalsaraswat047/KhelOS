import React, { useState } from 'react';
import { MessageCircle, Send, Phone, Video, Search, Award, Trophy } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  role: string;
  organization: string;
  online: boolean;
  avatarInitials: string;
}

interface ChatMessage {
  senderId: string;
  senderName: string;
  text: string;
  time: string;
}

interface MessagesDiscordProps {
  onAddLog: (logText: string) => void;
}

const INITIAL_CONTACTS: Contact[] = [
  {
    id: 'v1',
    name: 'Coach Rahul Verma',
    role: 'Head Sprint Coach',
    organization: 'National Athletics Academy',
    online: true,
    avatarInitials: 'RV'
  },
  {
    id: 'v2',
    name: 'Neha Kapoor',
    role: 'Chief Talent Recruiter',
    organization: 'Elite Sports Foundation',
    online: true,
    avatarInitials: 'NK'
  },
  {
    id: 'v3',
    name: 'CSR Sports Fund Sponsor',
    role: 'Grant Committee Lead',
    organization: 'Reliance Sports Corporate',
    online: false,
    avatarInitials: 'CS'
  },
  {
    id: 'v4',
    name: 'Meerut Relay Cohort Group',
    role: 'Active Group Chat',
    organization: 'Meerut Sprinters Club',
    online: true,
    avatarInitials: 'MR'
  }
];

const INITIAL_HISTORIES: Record<string, ChatMessage[]> = {
  v1: [
    {
      senderId: 'coach',
      senderName: 'Coach Rahul Verma',
      text: "Excellent start in yesterday's trials! Your top-speed phase was outstanding.",
      time: '10:30 AM'
    },
    {
      senderId: 'user',
      senderName: 'Vishal Saraswat',
      text: 'Thanks Coach! The block adjustments helped decrease my ground contact delay.',
      time: '10:35 AM'
    },
    {
      senderId: 'coach',
      senderName: 'Coach Rahul Verma',
      text: 'Agreed. Let us practice tomorrow at 6:00 AM. We will review stance compression and stride length ratios.',
      time: '10:40 AM'
    }
  ],
  v2: [
    {
      senderId: 'recruiter',
      senderName: 'Neha Kapoor',
      text: 'Hello Vishal, we are impressed by your U-17 100m selection numbers. Do you have training logs verified on KhelOS?',
      time: 'Yesterday'
    },
    {
      senderId: 'user',
      senderName: 'Vishal Saraswat',
      text: 'Hi Neha! Yes, all my official trial times are logged securely and Garmin wearables data is synced.',
      time: 'Yesterday'
    }
  ],
  v3: [
    {
      senderId: 'sponsor',
      senderName: 'CSR Sports Committee',
      text: 'Your credentials matching request has been submitted. Please upload current performance video links.',
      time: '2 days ago'
    }
  ],
  v4: [
    {
      senderId: 'p1',
      senderName: 'Devansh Sprint Club',
      text: 'Hey team, did everyone log workouts today?',
      time: '9:00 AM'
    },
    {
      senderId: 'user',
      senderName: 'Vishal Saraswat',
      text: 'Done! Synced 2 hours of stride interval practice.',
      time: '9:15 AM'
    }
  ]
};

export default function MessagesDiscord({ onAddLog }: MessagesDiscordProps) {
  const [contacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [activeContactId, setActiveContactId] = useState('v1');
  const [inputText, setInputText] = useState('');
  const [histories, setHistories] = useState<Record<string, ChatMessage[]>>(INITIAL_HISTORIES);
  const [contactQuery, setContactQuery] = useState('');

  const activeContact = contacts.find((c) => c.id === activeContactId) ?? contacts[0];
  const activeChat = histories[activeContactId] ?? [];

  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(contactQuery.toLowerCase()) ||
    c.role.toLowerCase().includes(contactQuery.toLowerCase())
  );

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      senderId: 'user',
      senderName: 'Vishal Saraswat',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setHistories((prev) => ({
      ...prev,
      [activeContactId]: [...(prev[activeContactId] ?? []), newMessage]
    }));

    setInputText('');
    onAddLog(`Dispatched secure peer-to-peer chat message thread payload to handle: "${activeContact.name}"`);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-0 overflow-hidden shadow-sm flex flex-col md:flex-row min-h-[550px]">

      <div className="w-full md:w-64 border-r border-slate-200 flex flex-col bg-slate-50 shrink-0">

        <div className="p-4 border-b border-slate-200 text-xs">
          <div className="relative">
            <input
              type="text"
              placeholder="Search chats, groups..."
              value={contactQuery}
              onChange={(e) => setContactQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 focus:outline-none focus:border-[#0a0a0a]/30 rounded-xl"
            />
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        <div className="flex-grow overflow-y-auto p-2 space-y-1">
          {filteredContacts.length === 0 && (
            <div className="p-4 text-center text-[10px] font-bold text-slate-500 uppercase">
              No chat matches "{contactQuery}"
            </div>
          )}
          {filteredContacts.map((c) => {
            const isSelected = c.id === activeContactId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveContactId(c.id)}
                className={`w-full p-2.5 rounded-xl text-left flex items-center gap-3 transition-colors duration-100 border-none ${
                  isSelected ? 'bg-slate-900 text-white shadow-sm' : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-slate-800 text-[#525252]' : 'bg-[#f1efe9] text-[#0a0a0a]'
                  }`}
                >
                  {c.avatarInitials}
                </div>

                <div className="flex-grow overflow-hidden text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold truncate">{c.name}</span>
                    {c.online && <span className="w-1.5 h-1.5 bg-[#0a0a0a] rounded-full shrink-0" />}
                  </div>
                  <p className={`text-[10px] truncate font-semibold ${isSelected ? 'text-slate-400' : 'text-slate-500'}`}>
                    {c.role}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

      </div>

      <div className="flex-grow flex flex-col bg-white min-w-0">

        <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-2 text-xs">
          <div className="min-w-0">
            <h4 className="font-black text-slate-800 leading-none flex items-center gap-1.5 flex-wrap">
              <span className="truncate">{activeContact.name}</span>
              <span className="text-[9px] font-mono font-bold text-[#0a0a0a] bg-[#f1efe9] px-1.5 py-0.5 border border-[#e2e0db] rounded">
                SECURED CHAT
              </span>
            </h4>
            <p className="text-[10px] text-slate-500 font-bold mt-1.5 truncate">
              {activeContact.role} - {activeContact.organization}
            </p>
          </div>

          <div className="flex items-center gap-3 text-slate-500 pr-2 shrink-0">
            <Phone size={14} className="cursor-pointer hover:text-slate-800" />
            <Video size={14} className="cursor-pointer hover:text-slate-800" />
          </div>
        </div>

        <div className="flex-grow overflow-y-auto p-4 space-y-3.5 min-h-[300px]">
          {activeChat.length === 0 && (
            <div className="h-full min-h-[200px] flex flex-col items-center justify-center text-slate-400 text-center">
              <MessageCircle className="h-8 w-8" />
              <p className="text-xs font-bold mt-1.5">No messages yet. Say hello!</p>
            </div>
          )}
          {activeChat.map((msg, idx) => {
            const isMe = msg.senderId === 'user';
            return (
              <div key={idx} className={`flex gap-3 text-xs ${isMe ? 'justify-end' : 'justify-start'}`}>
                {!isMe && (
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-[10.5px] text-slate-500 border border-slate-200 shrink-0">
                    {activeContact.avatarInitials}
                  </div>
                )}

                <div className="space-y-1 max-w-[75%]">
                  <div className="flex items-baseline gap-2">
                    <span className="font-extrabold text-slate-800 text-[11px] leading-none">{msg.senderName}</span>
                    <span className="text-[9px] text-slate-500 font-mono leading-none">{msg.time}</span>
                  </div>
                  <div
                    className={`p-3 rounded-2xl border text-xs font-semibold leading-relaxed ${
                      isMe
                        ? 'bg-[#0a0a0a] text-white border-[#0a0a0a] rounded-tr-none'
                        : 'bg-slate-50 text-slate-700 border-slate-200 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 flex gap-2">
          <input
            type="text"
            className="flex-grow px-3.5 py-2 border border-slate-200 focus:outline-none focus:border-[#0a0a0a]/30 text-xs rounded-xl min-w-0"
            placeholder={`Message ${activeContact.name}...`}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition border-none disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
          >
            <Send size={13} />
          </button>
        </form>

      </div>

      <div className="w-full md:w-60 border-l border-slate-200 p-4 space-y-4 bg-slate-50 hidden lg:block overflow-y-auto shrink-0">

        <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Scouting dossier properties</h4>

        <div className="bg-white p-3.5 border border-slate-200 rounded-2xl text-xs space-y-3.5">
          <div className="text-center pb-2.5 border-b border-slate-200 select-none">
            <div className="w-11 h-11 bg-slate-100 border border-slate-200 rounded-full mx-auto flex items-center justify-center font-bold text-[#0a0a0a] text-lg shadow-sm">
              {activeContact.avatarInitials}
            </div>
            <h5 className="font-extrabold text-slate-800 mt-2 truncate">{activeContact.name}</h5>
            <p className="text-[9.5px] text-slate-500 font-semibold mt-1 leading-none truncate">{activeContact.organization}</p>
          </div>

          <div className="space-y-3 font-semibold text-[11px]">
            <div className="flex gap-2 items-start text-slate-600">
              <Award size={13} className="text-[#525252] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-800 leading-none">Mutual Roster Deals</p>
                <p className="text-[9px] text-slate-500 mt-1">Reliance Selection Roster - active reviews</p>
              </div>
            </div>

            <div className="flex gap-2 items-start text-slate-600">
              <Trophy size={13} className="text-[#0a0a0a] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-800 leading-none">Recruiter ID Verification</p>
                <p className="text-[9px] text-slate-500 mt-1">Credentials verified by Sports Board Authority</p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
