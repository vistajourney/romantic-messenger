
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircleHeart, Clock } from "lucide-react";

interface Message {
  id: string;
  text: string;
  timestamp: Date;
  recipient: string;
}

interface MessageHistoryProps {
  messages: Message[];
}

const MessageHistory = ({ messages }: MessageHistoryProps) => {
  const formatTime = (date: Date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card className="shadow-lg border-indigo-200">
      <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
        <CardTitle className="flex items-center gap-2">
          <MessageCircleHeart className="text-indigo-500" size={24} />
          Message History
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 max-h-80 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-lg border border-pink-200"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-purple-700">
                  To: {message.recipient}
                </span>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Clock size={14} />
                  {formatTime(message.timestamp)}
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">{message.text}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default MessageHistory;
