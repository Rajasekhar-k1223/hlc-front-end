import { useState, useEffect, useRef } from 'react';
import { Send, Phone, Video, MoreVertical, Search, Paperclip } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

interface Message {
    id: number;
    text: string;
    sender: 'me' | 'other';
    time: string;
}

const Messages = () => {
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: "Hi Dr. Rajasekhar, I have a question about my prescription.", sender: 'other', time: '09:00 AM' },
        { id: 2, text: "Hello Sarah, sure. What seems to be the issue?", sender: 'me', time: '09:05 AM' },
    ]);
    const [newMessage, setNewMessage] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        setMessages([...messages, {
            id: messages.length + 1,
            text: newMessage,
            sender: 'me',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
        setNewMessage("");

        // Simulate reply
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: prev.length + 1,
                text: "Thanks for the quick response!",
                sender: 'other',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        }, 2000);
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex gap-6">
            {/* Sidebar - Chat List */}
            <Card className="w-80 flex flex-col hidden md:flex">
                <div className="p-4 border-b border-slate-100">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input placeholder="Search messages..." className="pl-9 bg-slate-50 border-transparent focus:bg-white" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {['Sarah Connor', 'James Cameron', 'Ellen Ripley'].map((name, i) => (
                        <div key={i} className={`p-4 hover:bg-slate-50 cursor-pointer border-b border-slate-50 transition-colors ${i === 0 ? 'bg-primary-50/50' : ''}`}>
                            <div className="flex justify-between items-start mb-1">
                                <h4 className="font-semibold text-slate-800">{name}</h4>
                                <span className="text-xs text-slate-500">09:00 AM</span>
                            </div>
                            <p className="text-sm text-slate-500 truncate">Last message preview...</p>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Chat Area */}
            <Card className="flex-1 flex flex-col">
                {/* Chat Header */}
                <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                            SC
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">Sarah Connor</h3>
                            <p className="text-xs text-emerald-600 font-medium flex items-center">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1"></span>
                                Online
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm"><Phone className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm"><Video className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm"><MoreVertical className="w-4 h-4" /></Button>
                    </div>
                </div>

                {/* Messages Feed */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[70%] rounded-2xl px-4 py-3 shadow-sm ${msg.sender === 'me'
                                ? 'bg-primary-600 text-white rounded-br-none'
                                : 'bg-white text-slate-700 rounded-bl-none border border-slate-100'
                                }`}>
                                <p className="text-sm leading-relaxed">{msg.text}</p>
                                <span className={`text-[10px] block mt-1 ${msg.sender === 'me' ? 'text-primary-100' : 'text-slate-400'}`}>
                                    {msg.time}
                                </span>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-slate-100">
                    <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                        <Button type="button" variant="ghost" size="sm" className="text-slate-400">
                            <Paperclip className="w-5 h-5" />
                        </Button>
                        <Input
                            value={newMessage}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewMessage(e.target.value)}
                            placeholder="Type your message..."
                            className="flex-1 border-slate-200 focus:border-primary-500"
                        />
                        <Button type="submit" disabled={!newMessage.trim()}>
                            <Send className="w-4 h-4" />
                        </Button>
                    </form>
                </div>
            </Card>
        </div>
    );
};

export default Messages;
