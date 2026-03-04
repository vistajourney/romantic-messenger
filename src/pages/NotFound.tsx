import { useLocation } from "react-router-dom";
import { Heart } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="text-center space-y-4">
        <Heart className="h-16 w-16 text-pink-400 mx-auto" />
        <h1 className="text-4xl font-bold text-gray-800">404</h1>
        <p className="text-xl text-gray-600">Page not found</p>
        <p className="text-gray-500">
          The path <code className="bg-gray-100 px-2 py-1 rounded">{location.pathname}</code> doesn't exist.
        </p>
        <a
          href="/"
          className="inline-block mt-4 px-6 py-2 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-colors"
        >
          Go Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;

