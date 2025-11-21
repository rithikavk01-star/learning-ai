import { useState, useEffect } from 'react';
import { Calendar, TrendingUp, BookOpen, RotateCcw, CheckCircle2, Circle } from 'lucide-react';
import type { AssessmentResults, DayLesson } from '../App';
import { DayLessonView } from './DayLessonView';
import { generateCurriculum } from '../utils/curriculumGenerator';

interface CurriculumDashboardProps {
  results: AssessmentResults;
  onRestart: () => void;
}

export function CurriculumDashboard({ results, onRestart }: CurriculumDashboardProps) {
  const [curriculum, setCurriculum] = useState<DayLesson[]>([]);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate curriculum generation
    setTimeout(() => {
      const generated = generateCurriculum(results);
      setCurriculum(generated);
      setLoading(false);
    }, 1500);
  }, [results]);

  const handleDayComplete = (day: number) => {
    setCurriculum(prev => prev.map(lesson => 
      lesson.day === day ? { ...lesson, completed: true } : lesson
    ));
  };

  const completedDays = curriculum.filter(l => l.completed).length;
  const progress = (completedDays / 30) * 100;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <h2 className="mb-2">Generating Your Personalized Curriculum</h2>
          <p className="text-gray-600">
            Analyzing your learning style and knowledge level...
          </p>
        </div>
      </div>
    );
  }

  if (selectedDay !== null) {
    const lesson = curriculum.find(l => l.day === selectedDay);
    if (lesson) {
      return (
        <DayLessonView
          lesson={lesson}
          onBack={() => setSelectedDay(null)}
          onComplete={() => handleDayComplete(selectedDay)}
          learningStyle={results.learningStyle}
        />
      );
    }
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="mb-2">Your 30-Day Learning Journey</h1>
              <p className="text-gray-600">
                {results.subject.charAt(0).toUpperCase() + results.subject.slice(1)} • {' '}
                {results.priorKnowledge.charAt(0).toUpperCase() + results.priorKnowledge.slice(1)} Level • {' '}
                {results.learningStyle.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('-')} Learner
              </p>
            </div>
            <button
              onClick={onRestart}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Start Over
            </button>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-gray-600">Progress</p>
                  <p className="text-gray-900">{completedDays} / 30 Days</p>
                </div>
              </div>
              <div className="mt-4 w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-gray-600">Total Lessons</p>
                  <p className="text-gray-900">30 Modules</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-gray-600">Completion Rate</p>
                  <p className="text-gray-900">{Math.round(progress)}%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Curriculum Grid */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="mb-6">Daily Curriculum</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {curriculum.map((lesson) => (
              <button
                key={lesson.day}
                onClick={() => setSelectedDay(lesson.day)}
                className={`p-4 rounded-xl border-2 text-left transition-all hover:shadow-md ${
                  lesson.completed
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-blue-400'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-gray-500">Day {lesson.day}</span>
                  {lesson.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-300" />
                  )}
                </div>
                <h4 className="mb-2">{lesson.title}</h4>
                <p className="text-gray-600 mb-2">{lesson.estimatedTime}</p>
                <div className="flex flex-wrap gap-1">
                  {lesson.topics.slice(0, 2).map((topic, idx) => (
                    <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                      {topic}
                    </span>
                  ))}
                  {lesson.topics.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                      +{lesson.topics.length - 2}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
