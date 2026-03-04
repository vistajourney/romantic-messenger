
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Sparkles, Star, Globe, Link, Copy, MessageCircle, Share2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface MessageTemplatesProps {
  onSelectTemplate: (template: string) => void;
}

const MessageTemplates = ({ onSelectTemplate }: MessageTemplatesProps) => {
  const { toast } = useToast();

  const generateWhatsAppLink = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/?text=${encodedMessage}`;
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "📋 Copied!",
        description: "Message copied to clipboard",
      });
    } catch (err) {
      toast({
        title: "Copy Failed",
        description: "Please copy the message manually",
        variant: "destructive",
      });
    }
  };

  const openWhatsAppLink = (message: string) => {
    const whatsappUrl = generateWhatsAppLink(message);
    window.open(whatsappUrl, '_blank');
    toast({
      title: "💚 Opening WhatsApp!",
      description: "Your romantic message is ready to send",
    });
  };

  const shareToTelegram = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    const telegramUrl = `https://t.me/share/url?text=${encodedMessage}`;
    window.open(telegramUrl, '_blank');
    toast({
      title: "✈️ Opening Telegram!",
      description: "Your message is ready to share on Telegram",
    });
  };

  const shareToTwitter = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodedMessage}`;
    window.open(twitterUrl, '_blank');
    toast({
      title: "🐦 Opening Twitter!",
      description: "Your romantic message is ready to tweet",
    });
  };

  const shareToFacebook = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?quote=${encodedMessage}`;
    window.open(facebookUrl, '_blank');
    toast({
      title: "📘 Opening Facebook!",
      description: "Your message is ready to share on Facebook",
    });
  };

  const shareViaEmail = (message: string) => {
    const subject = encodeURIComponent("A Romantic Message for You 💕");
    const body = encodeURIComponent(message);
    const emailUrl = `mailto:?subject=${subject}&body=${body}`;
    window.open(emailUrl);
    toast({
      title: "📧 Opening Email!",
      description: "Your romantic message is ready to send via email",
    });
  };

  const romanticMessages = [
    {
      category: "Sweet & Simple (English)",
      icon: <Heart className="text-pink-500" size={16} />,
      messages: [
        "You are the sunshine in my day and the moonlight in my night. I love you more than words can express. 💕",
        "Every moment with you feels like a beautiful dream I never want to wake up from. You are my everything. ❤️",
        "Just thinking about you brings a smile to my face. You make every day brighter, my love. 🌟",
        "You are not just my love, you are my best friend, my soulmate, and my greatest adventure. 💖",
        "You light up my world in ways I never thought possible. I cherish every moment with you. 🌞",
        "Your love is the most beautiful thing I have ever known. I love you with all my heart. 💗",
        "No matter where life takes us, I will always be by your side — loving you, supporting you, believing in us. 💘"
      ]
    },
    {
        category: "Inspirational Love Quotes",
        icon: <Sparkles className="text-blue-500" size={16} />,
        messages: [
          "Love is not about how many days, months, or years you’ve been together. Love is about how much you love each other every single day. 💙",
          "Together is a wonderful place to be. With you, I am home. 🏡",
          "You are my today and all of my tomorrows. Let's make every moment count. 💫",
          "Our love story is my favorite adventure. Here's to many more chapters together. 📖❤️"
        ]
      },
        {
          category: "Missing You 💭",
          icon: <MessageCircle className="text-blue-400" size={16} />,
          messages: [
            "Every heartbeat whispers your name. I miss you more with every breath I take. 💔",
            "It’s hard to smile when you're not around. Come back soon, my love. 🥺",
            "The distance only makes me love you more. But gosh, I miss your hugs! 🤗",
            "My days are a little dimmer without your light. Can’t wait to hold you again. 💖"
          ]
        },
    {
      category: "प्यार भरे संदेश (Hindi)",
      icon: <Heart className="text-red-500" size={16} />,
      messages: [
        "तुम मेरी जिंदगी की सबसे खूबसूरत खुशी हो। तुम्हारे बिना मेरा दिल अधूरा है। 💕",
        "तुम्हारी मुस्कान मेरे दिल की धड़कन है। तुमसे प्यार करना मेरी जिंदगी का सबसे अच्छा फैसला है। ❤️",
        "जब से तुम मिले हो, हर दिन एक त्योहार लगता है। तुम मेरी दुनिया हो, मेरा प्यार। 🌟",
        "तुम्हारे साथ बिताया हर पल स्वर्ग जैसा लगता है। मैं तुमसे बेहद प्यार करता/करती हूँ। 💖"
      ]
    },
    {
      category: "ਪਿਆਰ ਦੇ ਸੰਦੇਸ਼ (Punjabi)",
      icon: <Heart className="text-orange-500" size={16} />,
      messages: [
        "ਤੂੰ ਮੇਰੀ ਜ਼ਿੰਦਗੀ ਦਾ ਸਭ ਤੋਂ ਸੁੰਦਰ ਤੋਹਫ਼ਾ ਹੈਂ। ਤੇਰੇ ਬਿਨਾਂ ਮੇਰਾ ਦਿਲ ਅਧੂਰਾ ਹੈ। 💕",
        "ਤੇਰੀ ਮੁਸਕਾਨ ਮੇਰੇ ਦਿਲ ਦੀ ਖੁਸ਼ੀ ਹੈ। ਤੈਨੂੰ ਪਿਆਰ ਕਰਨਾ ਮੇਰੀ ਜ਼ਿੰਦਗੀ ਦਾ ਸਭ ਤੋਂ ਵਧੀਆ ਫੈਸਲਾ ਹੈ। ❤️",
        "ਜਦੋਂ ਤੋਂ ਤੂੰ ਮਿਲਿਆ ਹੈਂ, ਹਰ ਦਿਨ ਤਿਉਹਾਰ ਵਰਗਾ ਲਗਦਾ ਹੈ। ਤੂੰ ਮੇਰੀ ਦੁਨੀਆ ਹੈਂ। 🌟",
        "ਤੇਰੇ ਨਾਲ ਬਿਤਾਇਆ ਹਰ ਪਲ ਸਵਰਗ ਵਰਗਾ ਲਗਦਾ ਹੈ। ਮੈਂ ਤੈਨੂੰ ਬਹੁਤ ਪਿਆਰ ਕਰਦਾ/ਕਰਦੀ ਹਾਂ। 💖"
      ]
    },
    {
      category: "Punjabi (English Script)",
      icon: <Globe className="text-green-500" size={16} />,
      messages: [
        "Tu meri zindagi da sabh ton sundar tohfa hain. Tere bina mera dil adhura hai. 💕",
        "Teri muskaan mere dil di khushi hai. Tainu pyaar karna meri zindagi da sabh ton vadhiya faisla hai. ❤️",
        "Jadon ton tu milya hain, har din tyohaar varga lagda hai. Tu meri duniya hain, mera pyaar. 🌟",
        "Tere naal bitaya har pal swarg varga lagda hai. Main tainu bahut pyaar karda/kardi haan. 💖"
      ]
    },
    {
      category: "Deep & Passionate (English)",
      icon: <Sparkles className="text-purple-500" size={16} />,
      messages: [
        "In your eyes, I found my home. In your heart, I found my love. In your soul, I found my mate. Forever and always. 🥰",
        "You are the poetry my heart has been writing all my life. Every beat spells your name, every breath whispers 'I love you.' 💫",
        "With you, I've learned that love isn't just a feeling - it's a choice I make every single day, and I choose you, always. 💍",
        "You are my sunrise after the darkest night, my calm after every storm. Thank you for being my anchor and my wings. 🦋"
      ]
    },
    {
      category: "Cute & Playful (English)",
      icon: <Star className="text-yellow-500" size={16} />,
      messages: [
        "If I could rearrange the alphabet, I'd put U and I together forever! You're stuck with me now! 😘",
        "You stole my heart, but I'll let you keep it because you take better care of it than I ever could! 💕",
        "I love you more than pizza... and that's saying A LOT! You're my favorite everything! 🍕❤️",
        "You're like my favorite song - I never get tired of you and you always make me feel amazing! 🎵💖"
      ]
    },
    {
      category: "Good Morning Messages ☀️",
      icon: <Sparkles className="text-orange-500" size={16} />,
      messages: [
        "Good morning, my sunshine! ☀️ Your smile is the only sunshine I need to brighten my day. Have a beautiful day, my love! 💕",
        "Rise and shine, beautiful! 🌅 Every morning I wake up grateful for another day to love you. You make everything better! ❤️",
        "Good morning, sweetheart! 🌸 I hope your day is as amazing as you are. Can't wait to see your beautiful face! 😘",
        "Morning, my love! ☕ Just wanted to remind you that you're the first thing on my mind every morning and the last thing before I sleep. 💖",
         "Good morning, my love! 🌞 I hope you have a beautiful day. You are the best thing that ever happened to me. 💕",
                "Good morning, my beautiful! 🌹 I hope you have a wonderful day. You are the best thing that ever happened to me. 💕"
      ]
    },
    {
      category: "Good Night Messages 🌙",
      icon: <Star className="text-indigo-500" size={16} />,
      messages: [
        "Good night, my angel! 🌙 Sweet dreams and know that you're always in my heart. Sleep tight, beautiful! 💕",
        "As the stars light up the night sky, you light up my life. Good night, my love! ✨ Dream of us together! 💫",
        "Good night, sweetheart! 🌟 May your dreams be filled with all the love I have for you. Sleep peacefully! 😴💖",
        "Before you close your eyes, remember that you are loved beyond measure. Good night, my everything! 🌙❤️",
        "Good night, my love! 🌙 I hope you had a great day and that you sleep well. You're always in my heart, darling! 💕"
      ]
    },
    {
      category: "Anniversary & Special Days 💝",
      icon: <Heart className="text-red-600" size={16} />,
      messages: [
        "Happy Anniversary, my love! 💝 Every day with you feels like a celebration. Here's to many more years of love and laughter! 🥂",
        "On this special day, I want you to know that loving you is the best decision I've ever made. Happy Anniversary! 💕✨",
        "Another year of loving you, another year of being grateful for your presence in my life. Happy Anniversary, darling! 🌹💖",
        "Today marks another milestone in our beautiful journey together. Thank you for being my everything! Happy Anniversary! 💍❤️"
      ]
    },
    {
      category: "Apology & Forgiveness 🙏",
      icon: <Heart className="text-purple-600" size={16} />,
      messages: [
        "I'm sorry, my love. 🙏 I never want to hurt you. You mean the world to me, and I promise to do better. Please forgive me? 💕",
        "My heart aches knowing I've upset you. 💔 I'm truly sorry and I love you more than words can say. Can we make this right? ❤️",
        "I was wrong, and I'm sorry. 😔 Your happiness means everything to me. Let me show you how much you mean to me. 💖",
        "Sorry doesn't feel like enough, but it comes from my heart. 💝 I love you and I want to make things right between us. 🌹"
      ]
    },
    {
      category: "Long Distance Love 🌍",
      icon: <Globe className="text-blue-500" size={16} />,
      messages: [
        "Distance means nothing when someone means everything. 🌍 I miss you every second, but our love keeps me strong! 💪❤️",
        "Miles apart but close at heart. 💕 Every day without you is one day closer to being together again! Can't wait! ✈️",
        "Though we're separated by distance, we're connected by love. 🌟 You're always in my thoughts and heart! 💖",
        "The space between us is temporary, but our love is forever. 🌙 Counting down the days until I can hold you again! 🤗💕"
      ]
    }
  ];

  return (
    <Card className="shadow-lg border-purple-200">
      <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-purple-500" size={24} />
          Romantic Message Templates
          <Globe className="text-green-500" size={20} />
        </CardTitle>
        <p className="text-sm text-gray-600 mt-2">
          Click any message to add to composer • Use Copy or WhatsApp buttons for instant sharing
        </p>
      </CardHeader>
      <CardContent className="p-4 max-h-96 overflow-y-auto">
        <div className="space-y-6">
          {romanticMessages.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-700 mb-3">
                {category.icon}
                {category.category}
              </h3>
              <div className="space-y-2">
                {category.messages.map((message, messageIndex) => (
                  <div key={messageIndex} className="border border-gray-200 rounded-lg hover:border-pink-300 hover:bg-pink-50 transition-colors">
                    <Button
                      variant="ghost"
                      className="w-full text-left p-3 h-auto justify-start hover:bg-transparent"
                      onClick={() => onSelectTemplate(message)}
                    >
                      <span className="text-sm leading-relaxed text-gray-700 flex-1">
                        {message}
                      </span>
                    </Button>
                    <div className="flex gap-1 p-2 pt-0">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 px-2 text-xs hover:bg-blue-100"
                        onClick={() => copyToClipboard(message)}
                      >
                        <Copy size={12} className="mr-1" />
                        Copy
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 px-2 text-xs hover:bg-green-100"
                        onClick={() => openWhatsAppLink(message)}
                      >
                        <Link size={12} className="mr-1" />
                        WhatsApp
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default MessageTemplates;
