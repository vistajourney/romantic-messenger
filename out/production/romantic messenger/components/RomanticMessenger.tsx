
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, MessageCircleHeart, Send, Sparkles, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import MessageTemplates from "./MessageTemplates";
import CustomTemplates from "./CustomTemplates";
import MessageHistory from "./MessageHistory";

interface Message {
  id: string;
  text: string;
  timestamp: Date;
  recipient: string;
}

const RomanticMessenger = () => {
  const [message, setMessage] = useState("");
  const [recipient, setRecipient] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [sentMessages, setSentMessages] = useState<Message[]>([]);
  const { toast } = useToast();

  const handleSendMessage = () => {
    if (!message.trim() || !recipient.trim()) {
      toast({
        title: "Missing Information",
        description: "Please enter both recipient name and message",
        variant: "destructive",
      });
      return;
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      text: message,
      timestamp: new Date(),
      recipient: recipient,
    };

    setSentMessages([newMessage, ...sentMessages]);

    toast({
      title: "💕 Message Sent!",
      description: `Your romantic message was sent to ${recipient}`,
    });

    setMessage("");
  };

  const handleSendToWhatsApp = () => {
    if (!message.trim()) {
      toast({
        title: "Missing Message",
        description: "Please enter a message to send via WhatsApp",
        variant: "destructive",
      });
      return;
    }

    // Format phone number (remove spaces, dashes, and add country code if needed)
    let formattedPhone = phoneNumber.replace(/[\s-]/g, "");
    if (formattedPhone && !formattedPhone.startsWith("+")) {
      formattedPhone = "+" + formattedPhone;
    }

    // Create WhatsApp URL
    const whatsappUrl = formattedPhone
      ? `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    toast({
      title: "💚 Opening WhatsApp!",
      description: "Your romantic message is ready to send via WhatsApp",
    });

    // Save to history
    if (recipient.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: message,
        timestamp: new Date(),
        recipient: recipient + " (WhatsApp)",
      };
      setSentMessages([newMessage, ...sentMessages]);
    }
  };

  const handleSelectTemplate = (template: string) => {
    setMessage(template);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Heart className="text-pink-500 animate-pulse" size={32} />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
            Romantic Messenger
          </h1>
          <Heart className="text-pink-500 animate-pulse" size={32} />
        </div>
        <p className="text-gray-600 text-lg">
          Send beautiful romantic messages to your loved ones 💕
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Message Composer */}
        <Card className="shadow-lg border-pink-200">
          <CardHeader className="bg-gradient-to-r from-pink-50 to-purple-50">
            <CardTitle className="flex items-center gap-2">
              <MessageCircleHeart className="text-pink-500" size={24} />
              Compose Your Message
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            <div>
              <Label htmlFor="recipient" className="text-gray-700 font-medium">
                Send to (Name)
              </Label>
              <Input
                id="recipient"
                placeholder="Your loved one's name..."
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="border-pink-200 focus:border-pink-400"
              />
            </div>

            <div>
              <Label htmlFor="phone" className="text-gray-700 font-medium">
                WhatsApp Number (Optional)
              </Label>
              <Input
                id="phone"
                placeholder="+1234567890 or 1234567890"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="border-green-200 focus:border-green-400"
              />
              <p className="text-xs text-gray-500 mt-1">
                Include country code for best results (e.g., +91 for India)
              </p>
            </div>

            <div>
              <Label htmlFor="message" className="text-gray-700 font-medium">
                Your Romantic Message
              </Label>
              <Textarea
                id="message"
                placeholder="Write your heartfelt message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                className="border-pink-200 focus:border-pink-400 resize-none"
              />
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleSendToWhatsApp}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-medium py-3"
                size="lg"
              >
                <MessageCircle className="mr-2" size={18} />
                Send via WhatsApp
                <Heart className="ml-2" size={18} />
              </Button>

              <Button
                onClick={handleSendMessage}
                variant="outline"
                className="w-full border-pink-300 text-pink-600 hover:bg-pink-50 font-medium py-3"
                size="lg"
              >
                <Send className="mr-2" size={18} />
                Save to History
                <Sparkles className="ml-2" size={18} />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Pre-made Message Templates */}
        <MessageTemplates onSelectTemplate={handleSelectTemplate} />

        {/* Custom Templates */}
        <CustomTemplates onSelectTemplate={handleSelectTemplate} />
      </div>

      {/* Message History */}
      {sentMessages.length > 0 && (
        <div className="mt-8">
          <MessageHistory messages={sentMessages} />
        </div>
      )}
    </div>
  );
};

export default RomanticMessenger;