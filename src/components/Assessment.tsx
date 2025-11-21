import { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import type { AssessmentResults, Subject, LearningStyle } from '../App';

interface AssessmentProps {
  onComplete: (results: AssessmentResults) => void;
}

interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'subject-select' | 'learning-style';
  options: string[];
  subject?: Subject;
  category: 'subject' | 'knowledge' | 'learning-style';
}

export function Assessment({ onComplete }: AssessmentProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const questions: Question[] = [
    {
      id: 'subject',
      text: 'Which subject would you like to master?',
      type: 'subject-select',
      options: ['Calculus', 'Thermodynamics'],
      category: 'subject'
    },
    // Calculus questions
    {
      id: 'calc-q1',
      text: 'What is a derivative?',
      type: 'multiple-choice',
      subject: 'calculus',
      category: 'knowledge',
      options: [
        'I don\'t know',
        'It measures the rate of change of a function',
        'It measures the rate of change and I can compute basic derivatives',
        'I can compute derivatives using chain rule, product rule, and implicit differentiation'
      ]
    },
    {
      id: 'calc-q2',
      text: 'Which of the following can you confidently solve?',
      type: 'multiple-choice',
      subject: 'calculus',
      category: 'knowledge',
      options: [
        'None of these',
        'Basic limits (e.g., lim x→0 of sin(x)/x)',
        'Derivatives of polynomial functions',
        'Integration by parts and substitution'
      ]
    },
    {
      id: 'calc-q3',
      text: 'Have you studied calculus before?',
      type: 'multiple-choice',
      subject: 'calculus',
      category: 'knowledge',
      options: [
        'No, complete beginner',
        'Yes, briefly in high school',
        'Yes, completed Calculus I',
        'Yes, completed Calculus I & II or beyond'
      ]
    },
    // Thermodynamics questions
    {
      id: 'thermo-q1',
      text: 'What is the first law of thermodynamics?',
      type: 'multiple-choice',
      subject: 'thermodynamics',
      category: 'knowledge',
      options: [
        'I don\'t know',
        'Energy cannot be created or destroyed',
        'Energy is conserved; I understand ΔU = Q - W',
        'I can apply it to solve heat engine and refrigeration problems'
      ]
    },
    {
      id: 'thermo-q2',
      text: 'Which concepts are you familiar with?',
      type: 'multiple-choice',
      subject: 'thermodynamics',
      category: 'knowledge',
      options: [
        'None of these',
        'Temperature and heat',
        'Entropy and the second law',
        'Gibbs free energy and chemical potential'
      ]
    },
    {
      id: 'thermo-q3',
      text: 'Have you studied thermodynamics before?',
      type: 'multiple-choice',
      subject: 'thermodynamics',
      category: 'knowledge',
      options: [
        'No, complete beginner',
        'Yes, basic physics course',
        'Yes, dedicated thermodynamics course',
        'Yes, advanced statistical mechanics'
      ]
    },
    // Learning style questions
    {
      id: 'learn-q1',
      text: 'How do you best understand new concepts?',
      type: 'learning-style',
      category: 'learning-style',
      options: [
        'Watching videos and visual diagrams',
        'Listening to explanations and discussions',
        'Reading textbooks and articles',
        'Hands-on practice and experimentation'
      ]
    },
    {
      id: 'learn-q2',
      text: 'When solving a problem, you prefer to:',
      type: 'learning-style',
      category: 'learning-style',
      options: [
        'See worked examples with diagrams',
        'Hear someone explain the solution',
        'Read step-by-step written solutions',
        'Try different approaches yourself'
      ]
    },
    {
      id: 'learn-q3',
      text: 'Which study method works best for you?',
      type: 'learning-style',
      category: 'learning-style',
      options: [
        'Watching educational videos and animations',
        'Attending lectures or study groups',
        'Reading comprehensive notes and books',
        'Working through practice problems'
      ]
    }
  ];

  const getRelevantQuestions = () => {
    if (!selectedSubject && currentStep === 0) {
      return [questions[0]];
    }
    
    return questions.filter(q => 
      q.category === 'subject' || 
      q.category === 'learning-style' || 
      (q.subject === selectedSubject && q.category === 'knowledge')
    );
  };

  const relevantQuestions = getRelevantQuestions();
  const currentQuestion = relevantQuestions[currentStep];
  const progress = ((currentStep + 1) / relevantQuestions.length) * 100;

  const handleAnswer = (answer: string) => {
    if (currentQuestion.id === 'subject') {
      setSelectedSubject(answer.toLowerCase() as Subject);
    }
    setAnswers({ ...answers, [currentQuestion.id]: answer });
  };

  const handleNext = () => {
    if (currentStep < relevantQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateResults();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateResults = () => {
    // Calculate prior knowledge level
    const knowledgeQuestions = Object.entries(answers).filter(([key]) => 
      key.includes('-q') && !key.includes('learn')
    );
    
    const knowledgeScore = knowledgeQuestions.reduce((score, [_, answer]) => {
      const optionIndex = relevantQuestions
        .find(q => q.id === _)
        ?.options.indexOf(answer) || 0;
      return score + optionIndex;
    }, 0);

    const maxScore = knowledgeQuestions.length * 3;
    const normalizedScore = (knowledgeScore / maxScore) * 100;

    let priorKnowledge: 'beginner' | 'intermediate' | 'advanced';
    if (normalizedScore < 33) priorKnowledge = 'beginner';
    else if (normalizedScore < 66) priorKnowledge = 'intermediate';
    else priorKnowledge = 'advanced';

    // Determine learning style
    const learningStyleAnswers = Object.entries(answers).filter(([key]) => 
      key.includes('learn')
    );
    
    const styleMap: Record<string, LearningStyle> = {
      'Watching videos and visual diagrams': 'visual',
      'See worked examples with diagrams': 'visual',
      'Watching educational videos and animations': 'visual',
      'Listening to explanations and discussions': 'auditory',
      'Hear someone explain the solution': 'auditory',
      'Attending lectures or study groups': 'auditory',
      'Reading textbooks and articles': 'reading-writing',
      'Read step-by-step written solutions': 'reading-writing',
      'Reading comprehensive notes and books': 'reading-writing',
      'Hands-on practice and experimentation': 'kinesthetic',
      'Try different approaches yourself': 'kinesthetic',
      'Working through practice problems': 'kinesthetic'
    };

    const styleCounts: Record<LearningStyle, number> = {
      'visual': 0,
      'auditory': 0,
      'reading-writing': 0,
      'kinesthetic': 0
    };

    learningStyleAnswers.forEach(([_, answer]) => {
      const style = styleMap[answer];
      if (style) styleCounts[style]++;
    });

    const learningStyle = (Object.entries(styleCounts).sort((a, b) => b[1] - a[1])[0][0]) as LearningStyle;

    const results: AssessmentResults = {
      subject: selectedSubject!,
      priorKnowledge,
      learningStyle,
      specificTopics: [],
      score: normalizedScore
    };

    onComplete(results);
  };

  const isAnswered = answers[currentQuestion?.id];

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">
              Question {currentStep + 1} of {relevantQuestions.length}
            </span>
            <span className="text-gray-600">{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-6">
          <h2 className="mb-8">{currentQuestion?.text}</h2>

          <div className="space-y-3">
            {currentQuestion?.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
                  answers[currentQuestion.id] === option
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    answers[currentQuestion.id] === option
                      ? 'border-blue-600'
                      : 'border-gray-300'
                  }`}>
                    {answers[currentQuestion.id] === option && (
                      <div className="w-3 h-3 rounded-full bg-blue-600" />
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!isAnswered}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentStep === relevantQuestions.length - 1 ? 'Generate Curriculum' : 'Next'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
