import { BookOpen, Brain, Calendar, TrendingUp } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-6">
            <Brain className="w-10 h-10 text-white" />
          </div>
          <h1 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Adaptive Learning Platform
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Get a personalized 30-day curriculum tailored to your knowledge level and learning style. 
            Master complex subjects like Calculus or Thermodynamics with adaptive content and practice.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Brain className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="mb-2">Personalized Assessment</h3>
            <p className="text-gray-600">
              Quick quiz to evaluate your prior knowledge and identify your unique learning style
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="mb-2">30-Day Curriculum</h3>
            <p className="text-gray-600">
              Structured learning path with daily lessons, content, and practice problems
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="mb-2">Curated Content</h3>
            <p className="text-gray-600">
              Videos, articles, interactive simulations matched to your learning preferences
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="mb-2">Adaptive Progress</h3>
            <p className="text-gray-600">
              Curriculum adjusts based on your performance and comprehension speed
            </p>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onStart}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all"
          >
            Start Assessment
          </button>
          <p className="mt-4 text-gray-500">Takes approximately 5-7 minutes</p>
        </div>
      </div>
    </div>
  );
}
