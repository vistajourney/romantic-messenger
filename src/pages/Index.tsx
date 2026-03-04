import { useState } from "react";
import { Heart, Send, Copy, Clock, BookHeart, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

const TEMPLATES = [
  { category: "Romantic", text: "Every moment with you feels like a beautiful dream I never want to wake up from. 💕" },
  { category: "Romantic", text: "You are the reason my heart smiles every single day. I love you more than words can say. ❤️" },
  { category: "Romantic", text: "Being with you is the best thing that has ever happened to me. You complete my world. 🌹" },
  { category: "Sweet", text: "Just thinking about you makes my day a thousand times better. You're my sunshine! ☀️" },
  { category: "Sweet", text: "I hope your day is as wonderful and beautiful as you are to me. Thinking of you! 🌸" },
  { category: "Sweet", text: "You make ordinary moments feel extraordinary. Thank you for being you. 🍀" },
  { category: "Missing You", text: "The distance between us feels like miles, but my heart is always with you. Miss you so much! 💔" },
  { category: "Missing You", text: "Every second apart from you feels like an eternity. Can't wait to be in your arms again. 🤗" },
  { category: "Good Morning", text: "Good morning, my love! I woke up thinking of you and I can't wait to see your beautiful smile. ☀️💖" },
  { category: "Good Morning", text: "Rise and shine, my darling! May this day bring you as much joy as you bring to my life. 🌅" },
  { category: "Good Night", text: "Goodnight, my love. Sweet dreams of us together. You are the last thought on my mind. 🌙✨" },
  { category: "Good Night", text: "As you close your eyes tonight, know that I am counting down the moments until I see you again. 💤❤️" },
];

const CATEGORIES = [...new Set(TEMPLATES.map(t => t.category))];

type HistoryItem = { id: number; recipient: string; message: string; date: string };
type CustomTemplate = { id: number; text: string };

export default function Index() {
  const [recipient, setRecipient] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [customTemplates, setCustomTemplates] = useState<CustomTemplate[]>([]);
  const [newTemplate, setNewTemplate] = useState("");
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);

  const handleCopy = () => {
    if (!message) return toast.error("Please write a message first.");
    navigator.clipboard.writeText(message);
    toast.success("Message copied to clipboard! 📋");
  };

  const handleWhatsApp = () => {
    if (!message) return toast.error("Please write a message first.");
    const text = encodeURIComponent(message);
    const url = phone ? `https://wa.me/${phone.replace(/\D/g, "")}?text=${text}` : `https://wa.me/?text=${text}`;
    window.open(url, "_blank");
    saveToHistory();
  };

  const saveToHistory = () => {
    if (!message) return;
    setHistory(prev => [{ id: Date.now(), recipient: recipient || "Someone special", message, date: new Date().toLocaleString() }, ...prev]);
    toast.success("Saved to history! 💾");
  };

  const useTemplate = (text: string) => {
    setMessage(text);
    toast.success("Template applied! ✨");
  };

  const addCustomTemplate = () => {
    if (!newTemplate.trim()) return toast.error("Please write a template first.");
    setCustomTemplates(prev => [...prev, { id: Date.now(), text: newTemplate.trim() }]);
    setNewTemplate("");
    toast.success("Custom template saved! 🎉");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-pink-100 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
          <Heart className="h-7 w-7 text-pink-500 fill-pink-500" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Romantic Messenger
          </h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        <Tabs defaultValue="compose">
          <TabsList className="w-full mb-6 bg-pink-50 border border-pink-100">
            <TabsTrigger value="compose" className="flex-1 data-[state=active]:bg-pink-500 data-[state=active]:text-white">
              <Send className="h-4 w-4 mr-1" /> Compose
            </TabsTrigger>
            <TabsTrigger value="templates" className="flex-1 data-[state=active]:bg-pink-500 data-[state=active]:text-white">
              <BookHeart className="h-4 w-4 mr-1" /> Templates
            </TabsTrigger>
            <TabsTrigger value="history" className="flex-1 data-[state=active]:bg-pink-500 data-[state=active]:text-white">
              <Clock className="h-4 w-4 mr-1" /> History
            </TabsTrigger>
          </TabsList>

          {/* COMPOSE TAB */}
          <TabsContent value="compose">
            <Card className="border-pink-100 shadow-sm">
              <CardHeader><CardTitle className="text-pink-600">Write Your Message 💌</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label>Recipient Name</Label>
                    <Input placeholder="e.g. My Love" value={recipient} onChange={e => setRecipient(e.target.value)} className="border-pink-200 focus-visible:ring-pink-400" />
                  </div>
                  <div className="space-y-1">
                    <Label>WhatsApp Number (optional)</Label>
                    <Input placeholder="+1234567890" value={phone} onChange={e => setPhone(e.target.value)} className="border-pink-200 focus-visible:ring-pink-400" />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label>Your Message</Label>
                  <Textarea
                    placeholder="Write something beautiful..."
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    className="min-h-[150px] border-pink-200 focus-visible:ring-pink-400"
                  />
                  <p className="text-xs text-muted-foreground text-right">{message.length} characters</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Button onClick={handleWhatsApp} className="bg-green-500 hover:bg-green-600 flex-1">
                    <Send className="h-4 w-4 mr-1" /> Send via WhatsApp
                  </Button>
                  <Button onClick={handleCopy} variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50 flex-1">
                    <Copy className="h-4 w-4 mr-1" /> Copy
                  </Button>
                  <Button onClick={saveToHistory} variant="outline" className="border-purple-300 text-purple-600 hover:bg-purple-50 flex-1">
                    <Clock className="h-4 w-4 mr-1" /> Save
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TEMPLATES TAB */}
          <TabsContent value="templates">
            <div className="space-y-4">
              <div className="flex gap-2 flex-wrap">
                {CATEGORIES.map(cat => (
                  <Badge key={cat} onClick={() => setActiveCategory(cat)} variant={activeCategory === cat ? "default" : "outline"}
                    className={`cursor-pointer ${activeCategory === cat ? "bg-pink-500 hover:bg-pink-600" : "border-pink-300 text-pink-600 hover:bg-pink-50"}`}>
                    {cat}
                  </Badge>
                ))}
              </div>
              <div className="grid gap-3">
                {TEMPLATES.filter(t => t.category === activeCategory).map((t, i) => (
                  <Card key={i} className="border-pink-100 hover:border-pink-300 transition-colors cursor-pointer" onClick={() => useTemplate(t.text)}>
                    <CardContent className="p-4 flex items-start justify-between gap-3">
                      <p className="text-sm text-gray-700">{t.text}</p>
                      <Button size="sm" variant="ghost" className="shrink-0 text-pink-500 hover:bg-pink-50">Use</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Separator />
              <Card className="border-purple-100">
                <CardHeader><CardTitle className="text-purple-600 text-base">My Custom Templates</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-2">
                    <Textarea placeholder="Write your own template..." value={newTemplate} onChange={e => setNewTemplate(e.target.value)} className="min-h-[80px] border-purple-200" />
                    <Button onClick={addCustomTemplate} size="icon" className="bg-purple-500 hover:bg-purple-600 shrink-0"><Plus className="h-4 w-4" /></Button>
                  </div>
                  {customTemplates.map(ct => (
                    <Card key={ct.id} className="border-purple-100 cursor-pointer hover:border-purple-300 transition-colors" onClick={() => useTemplate(ct.text)}>
                      <CardContent className="p-3 flex items-start justify-between gap-2">
                        <p className="text-sm text-gray-700">{ct.text}</p>
                        <Button size="icon" variant="ghost" className="shrink-0 text-red-400 hover:bg-red-50 h-7 w-7"
                          onClick={e => { e.stopPropagation(); setCustomTemplates(prev => prev.filter(t => t.id !== ct.id)) }}>
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                  {customTemplates.length === 0 && <p className="text-sm text-muted-foreground text-center py-2">No custom templates yet.</p>}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* HISTORY TAB */}
          <TabsContent value="history">
            <Card className="border-pink-100">
              <CardHeader><CardTitle className="text-pink-600">Message History 📜</CardTitle></CardHeader>
              <CardContent>
                {history.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Heart className="h-12 w-12 mx-auto mb-3 text-pink-200" />
                    <p>No messages saved yet.</p>
                    <p className="text-sm">Compose and save a message to see it here.</p>
                  </div>
                ) : (
                  <ScrollArea className="h-[400px] pr-4">
                    <div className="space-y-3">
                      {history.map(item => (
                        <Card key={item.id} className="border-pink-100 cursor-pointer hover:border-pink-300 transition-colors" onClick={() => { setMessage(item.message); setRecipient(item.recipient); toast.success("Message loaded! ✨") }}>
                          <CardContent className="p-4 space-y-1">
                            <div className="flex justify-between items-center">
                              <span className="font-medium text-pink-600 text-sm">To: {item.recipient}</span>
                              <span className="text-xs text-muted-foreground">{item.date}</span>
                            </div>
                            <p className="text-sm text-gray-700 line-clamp-2">{item.message}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

