import { useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { Assessment } from './components/Assessment';
import { CurriculumDashboard } from './components/CurriculumDashboard';

export type Subject = 'calculus' | 'thermodynamics';

export type LearningStyle = 'visual' | 'auditory' | 'reading-writing' | 'kinesthetic';

export interface AssessmentResults {
  subject: Subject;
  priorKnowledge: 'beginner' | 'intermediate' | 'advanced';
  learningStyle: LearningStyle;
  specificTopics: string[];
  score: number;
}

export interface DayLesson {
  day: number;
  title: string;
  topics: string[];
  contentLinks: ContentLink[];
  practiceProblems: PracticeProblem[];
  explanations: string[];
  estimatedTime: string;
  completed: boolean;
}

export interface ContentLink {
  title: string;
  type: 'video' | 'article' | 'interactive' | 'simulation';
  url: string;
  duration: string;
}

export interface PracticeProblem {
  id: string;
  question: string;
  hint: string;
  solution: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'assessment' | 'curriculum'>('welcome');
  const [assessmentResults, setAssessmentResults] = useState<AssessmentResults | null>(null);

  const handleStartAssessment = () => {
    setCurrentScreen('assessment');
  };

  const handleAssessmentComplete = (results: AssessmentResults) => {
    setAssessmentResults(results);
    setCurrentScreen('curriculum');
  };

  const handleRestart = () => {
    setAssessmentResults(null);
    setCurrentScreen('welcome');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {currentScreen === 'welcome' && (
        <WelcomeScreen onStart={handleStartAssessment} />
      )}
      {currentScreen === 'assessment' && (
        <Assessment onComplete={handleAssessmentComplete} />
      )}
      {currentScreen === 'curriculum' && assessmentResults && (
        <CurriculumDashboard 
          results={assessmentResults} 
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
