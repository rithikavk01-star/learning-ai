import { useState } from 'react';
import { ArrowLeft, Video, FileText, Monitor, Zap, CheckCircle2, Lightbulb, Eye, EyeOff, ExternalLink } from 'lucide-react';
import type { DayLesson, LearningStyle } from '../App';

interface DayLessonViewProps {
  lesson: DayLesson;
  onBack: () => void;
  onComplete: () => void;
  learningStyle: LearningStyle;
}

export function DayLessonView({ lesson, onBack, onComplete, learningStyle }: DayLessonViewProps) {
  const [expandedProblem, setExpandedProblem] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-5 h-5" />;
      case 'article': return <FileText className="w-5 h-5" />;
      case 'interactive': return <Monitor className="w-5 h-5" />;
      case 'simulation': return <Zap className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const toggleSolution = (problemId: string) => {
    setShowSolution(prev => ({
      ...prev,
      [problemId]: !prev[problemId]
    }));
  };

  const handleMarkComplete = () => {
    onComplete();
    onBack();
  };
  
  const getYouTubeEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return null;
  };

  // Sort content based on learning style
  const sortedContent = [...lesson.contentLinks].sort((a, b) => {
    const priorityOrder: Record<LearningStyle, string[]> = {
      'visual': ['video', 'simulation', 'interactive', 'article'],
      'auditory': ['video', 'article', 'interactive', 'simulation'],
      'reading-writing': ['article', 'interactive', 'video', 'simulation'],
      'kinesthetic': ['interactive', 'simulation', 'video', 'article']
    };
    
    const order = priorityOrder[learningStyle];
    return order.indexOf(a.type) - order.indexOf(b.type);
  });

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                  Day {lesson.day}
                </span>
                {lesson.completed && (
                  <span className="flex items-center gap-1 text-green-600">
                    <CheckCircle2 className="w-4 h-4" />
                    Completed
                  </span>
                )}
              </div>
              <h1 className="mb-2">{lesson.title}</h1>
              <p className="text-gray-600">Estimated time: {lesson.estimatedTime}</p>
            </div>
            {!lesson.completed && (
              <button
                onClick={handleMarkComplete}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all"
              >
                Mark Complete
              </button>
            )}
          </div>
        </div>

        {/* Topics */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="mb-3">Topics Covered</h3>
          <div className="flex flex-wrap gap-2">
            {lesson.topics.map((topic, idx) => (
              <span key={idx} className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg">
                {topic}
              </span>
            ))}
          </div>
        </div>
        
        {/* Video Player - Show if a video is selected */}
        {selectedVideo && getYouTubeEmbedUrl(selectedVideo) && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Video Player</h3>
              <button
                onClick={() => setSelectedVideo(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                Close
              </button>
            </div>
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                src={getYouTubeEmbedUrl(selectedVideo) || ''}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* Learning Content */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Learning Resources</h3>
            <span className="text-gray-500 text-sm">
              Optimized for {learningStyle.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('-')} learners
            </span>
          </div>
          
          <div className="space-y-3">
            {sortedContent.map((content, idx) => {
              const embedUrl = getYouTubeEmbedUrl(content.url);
              const isInteractive = content.type === 'interactive' || content.type === 'simulation';
              
              if (content.type === 'video' && embedUrl) {
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedVideo(content.url)}
                    className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all group text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-200">
                        {getContentIcon(content.type)}
                      </div>
                      <div>
                        <p className="text-gray-900">{content.title}</p>
                        <p className="text-gray-500 text-sm capitalize">{content.type} • {content.duration}</p>
                      </div>
                    </div>
                    <div className="text-blue-600">▶ Play</div>
                  </button>
                );
              }
              
              if (isInteractive) {
                return (
                  <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between p-4 bg-purple-50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
                          {getContentIcon(content.type)}
                        </div>
                        <div>
                          <p className="text-gray-900">{content.title}</p>
                          <p className="text-gray-500 text-sm capitalize">{content.type} • {content.duration}</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-purple-600 text-white rounded-lg text-sm">Interactive</span>
                    </div>
                    <div className="p-4 bg-white">
                      <p className="text-gray-600 mb-3">
                        This interactive exercise will help you practice the concepts you've learned. 
                        Try the practice problems below to test your understanding.
                      </p>
                    </div>
                  </div>
                );
              }
              
              return (
                <a
                  key={idx}
                  href={content.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-200">
                      {getContentIcon(content.type)}
                    </div>
                    <div>
                      <p className="text-gray-900">{content.title}</p>
                      <p className="text-gray-500 text-sm capitalize">{content.type} • {content.duration}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Key Explanations */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h3 className="mb-4">Key Concepts</h3>
          <div className="space-y-4">
            {lesson.explanations.map((explanation, idx) => (
              <div key={idx} className="flex gap-3 p-4 bg-purple-50 rounded-lg">
                <Lightbulb className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">{explanation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Practice Problems */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="mb-4">Practice Problems</h3>
          <div className="space-y-4">
            {lesson.practiceProblems.map((problem) => (
              <div key={problem.id} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedProblem(
                    expandedProblem === problem.id ? null : problem.id
                  )}
                  className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          problem.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                          problem.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {problem.difficulty.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-gray-900">{problem.question}</p>
                    </div>
                    <div className="text-gray-400 ml-4">
                      {expandedProblem === problem.id ? '−' : '+'}
                    </div>
                  </div>
                </button>
                
                {expandedProblem === problem.id && (
                  <div className="px-4 pb-4 space-y-3">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-start gap-2">
                        <Lightbulb className="w-4 h-4 text-blue-600 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-blue-900 mb-1">Hint</p>
                          <p className="text-blue-700 text-sm">{problem.hint}</p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleSolution(problem.id)}
                      className="flex items-center gap-2 text-purple-600 hover:text-purple-700"
                    >
                      {showSolution[problem.id] ? (
                        <>
                          <EyeOff className="w-4 h-4" />
                          Hide Solution
                        </>
                      ) : (
                        <>
                          <Eye className="w-4 h-4" />
                          Show Solution
                        </>
                      )}
                    </button>

                    {showSolution[problem.id] && (
                      <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                        <p className="text-green-900 mb-1">Solution</p>
                        <p className="text-green-700 text-sm whitespace-pre-line">{problem.solution}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}