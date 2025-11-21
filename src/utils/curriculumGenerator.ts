import type { AssessmentResults, DayLesson, ContentLink, PracticeProblem } from '../App';

export function generateCurriculum(results: AssessmentResults): DayLesson[] {
  const { subject, priorKnowledge, learningStyle } = results;
  
  if (subject === 'calculus') {
    return generateCalculusCurriculum(priorKnowledge, learningStyle);
  } else {
    return generateThermodynamicsCurriculum(priorKnowledge, learningStyle);
  }
}

function generateCalculusCurriculum(level: string, style: string): DayLesson[] {
  const curriculum: DayLesson[] = [];
  
  // Week 1: Foundations
  curriculum.push({
    day: 1,
    title: 'Introduction to Limits',
    topics: ['Limit definition', 'One-sided limits', 'Continuity'],
    contentLinks: [
      { title: 'Understanding Limits Visually', type: 'video', url: 'https://www.youtube.com/watch?v=riXcZT2ICjA', duration: '15 min' },
      { title: 'Limit Notation and Properties', type: 'article', url: 'https://www.khanacademy.org/math/calculus-1/cs1-limits-and-continuity', duration: '10 min' },
      { title: 'Interactive Limit Explorer', type: 'interactive', url: '/interactive/limits', duration: '20 min' }
    ],
    practiceProblems: [
      {
        id: 'c1-p1',
        question: 'Find lim(x→2) of (x² - 4)/(x - 2)',
        hint: 'Factor the numerator first',
        solution: 'Factor: (x² - 4) = (x-2)(x+2)\nCancel (x-2): lim(x→2) (x+2) = 4',
        difficulty: 'easy'
      },
      {
        id: 'c1-p2',
        question: 'Evaluate lim(x→0) of sin(x)/x',
        hint: 'This is a fundamental limit',
        solution: 'This is a well-known limit: lim(x→0) sin(x)/x = 1',
        difficulty: 'medium'
      }
    ],
    explanations: [
      'A limit describes the value a function approaches as the input approaches a certain point.',
      'Limits are fundamental to calculus and are used to define both derivatives and integrals.'
    ],
    estimatedTime: '45-60 min',
    completed: false
  });

  curriculum.push({
    day: 2,
    title: 'Limit Laws and Techniques',
    topics: ['Sum/product rules', 'Special limits', 'Indeterminate forms'],
    contentLinks: [
      { title: 'Limit Laws Explained', type: 'video', url: 'https://www.youtube.com/watch?v=kfF40MiS7zA', duration: '18 min' },
      { title: 'Solving Indeterminate Forms', type: 'article', url: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-limits-new', duration: '12 min' },
      { title: 'Limit Calculator Tool', type: 'interactive', url: '/interactive/limit-calculator', duration: '15 min' }
    ],
    practiceProblems: [
      {
        id: 'c2-p1',
        question: 'Find lim(x→∞) of (3x² + 2x)/(x² - 1)',
        hint: 'Divide numerator and denominator by x²',
        solution: 'Divide by x²: lim(x→∞) (3 + 2/x)/(1 - 1/x²) = 3/1 = 3',
        difficulty: 'medium'
      }
    ],
    explanations: [
      'Limit laws allow us to break complex limits into simpler parts.',
      'Indeterminate forms like 0/0 require algebraic manipulation before evaluation.'
    ],
    estimatedTime: '50-70 min',
    completed: false
  });

  curriculum.push({
    day: 3,
    title: 'Introduction to Derivatives',
    topics: ['Definition of derivative', 'Geometric interpretation', 'Rate of change'],
    contentLinks: [
      { title: 'What is a Derivative?', type: 'video', url: 'https://www.youtube.com/watch?v=5yfh5cf4-0w', duration: '20 min' },
      { title: 'Derivative from First Principles', type: 'article', url: 'https://www.khanacademy.org/math/calculus-1/cs1-derivatives-definition-and-basic-rules', duration: '15 min' },
      { title: 'Tangent Line Simulator', type: 'simulation', url: '/interactive/tangent-line', duration: '25 min' }
    ],
    practiceProblems: [
      {
        id: 'c3-p1',
        question: 'Use the limit definition to find the derivative of f(x) = x²',
        hint: 'f\'(x) = lim(h→0) [f(x+h) - f(x)]/h',
        solution: 'f\'(x) = lim(h→0) [(x+h)² - x²]/h\n= lim(h→0) [2xh + h²]/h\n= lim(h→0) (2x + h) = 2x',
        difficulty: 'medium'
      }
    ],
    explanations: [
      'The derivative represents the instantaneous rate of change of a function.',
      'Geometrically, the derivative at a point is the slope of the tangent line.'
    ],
    estimatedTime: '60-75 min',
    completed: false
  });

  curriculum.push({
    day: 4,
    title: 'Basic Differentiation Rules',
    topics: ['Power rule', 'Constant rule', 'Sum/difference rules'],
    contentLinks: [
      { title: 'Differentiation Rules Overview', type: 'video', url: 'https://www.youtube.com/watch?v=S2xyJNQ24L0', duration: '16 min' },
      { title: 'Power Rule Proof and Applications', type: 'article', url: 'https://www.khanacademy.org/math/calculus-1/cs1-derivatives-definition-and-basic-rules/cs1-power-rule', duration: '10 min' },
      { title: 'Practice: Basic Derivatives', type: 'interactive', url: '/interactive/derivative-practice', duration: '30 min' }
    ],
    practiceProblems: [
      {
        id: 'c4-p1',
        question: 'Find the derivative of f(x) = 5x⁴ - 3x² + 7',
        hint: 'Apply the power rule to each term',
        solution: 'f\'(x) = 5(4x³) - 3(2x) + 0 = 20x³ - 6x',
        difficulty: 'easy'
      }
    ],
    explanations: [
      'The power rule states: d/dx[xⁿ] = nxⁿ⁻¹',
      'These basic rules allow us to differentiate polynomial functions quickly.'
    ],
    estimatedTime: '45-60 min',
    completed: false
  });

  curriculum.push({
    day: 5,
    title: 'Product and Quotient Rules',
    topics: ['Product rule', 'Quotient rule', 'Applications'],
    contentLinks: [
      { title: 'Product and Quotient Rules', type: 'video', url: 'https://www.youtube.com/watch?v=H-ybCx8gt-8', duration: '22 min' },
      { title: 'When to Use Each Rule', type: 'article', url: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-differentiation-1-new/ab-2-9', duration: '12 min' },
      { title: 'Rule Practice Problems', type: 'interactive', url: '/interactive/product-quotient', duration: '25 min' }
    ],
    practiceProblems: [
      {
        id: 'c5-p1',
        question: 'Find the derivative of f(x) = x² · sin(x)',
        hint: 'Use the product rule: (uv)\' = u\'v + uv\'',
        solution: 'f\'(x) = 2x · sin(x) + x² · cos(x)',
        difficulty: 'medium'
      }
    ],
    explanations: [
      'Product rule: (fg)\' = f\'g + fg\'',
      'Quotient rule: (f/g)\' = (f\'g - fg\')/g²'
    ],
    estimatedTime: '55-70 min',
    completed: false
  });

  curriculum.push({
    day: 6,
    title: 'Chain Rule',
    topics: ['Composite functions', 'Chain rule formula', 'Multiple compositions'],
    contentLinks: [
      { title: 'Understanding the Chain Rule', type: 'video', url: 'https://www.youtube.com/watch?v=HfACrKJ_Y2w', duration: '20 min' },
      { title: 'Chain Rule Examples', type: 'article', url: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-differentiation-2-new/ab-3-1a', duration: '15 min' },
      { title: 'Chain Rule Visualizer', type: 'simulation', url: '/interactive/chain-rule', duration: '20 min' }
    ],
    practiceProblems: [
      {
        id: 'c6-p1',
        question: 'Find the derivative of f(x) = (3x² + 1)⁵',
        hint: 'Let u = 3x² + 1, then find d/dx[u⁵]',
        solution: 'f\'(x) = 5(3x² + 1)⁴ · 6x = 30x(3x² + 1)⁴',
        difficulty: 'medium'
      }
    ],
    explanations: [
      'The chain rule: d/dx[f(g(x))] = f\'(g(x)) · g\'(x)',
      'Essential for differentiating composite functions.'
    ],
    estimatedTime: '50-65 min',
    completed: false
  });

  curriculum.push({
    day: 7,
    title: 'Review and Applications',
    topics: ['Related rates', 'Optimization basics', 'Week 1 review'],
    contentLinks: [
      { title: 'Week 1 Comprehensive Review', type: 'video', url: 'https://www.youtube.com/watch?v=54_XRjHhZzI', duration: '25 min' },
      { title: 'Real-World Applications', type: 'article', url: 'https://www.khanacademy.org/math/calculus-1/cs1-applications-of-derivatives', duration: '15 min' },
      { title: 'Practice Test', type: 'interactive', url: '/interactive/week1-test', duration: '45 min' }
    ],
    practiceProblems: [
      {
        id: 'c7-p1',
        question: 'A ladder 10m long leans against a wall. If the bottom slides away at 2m/s, how fast is the top sliding down when the bottom is 6m from the wall?',
        hint: 'Use the Pythagorean theorem and related rates',
        solution: 'x² + y² = 100\n2x(dx/dt) + 2y(dy/dt) = 0\nWhen x=6, y=8\n2(6)(2) + 2(8)(dy/dt) = 0\ndy/dt = -1.5 m/s',
        difficulty: 'hard'
      }
    ],
    explanations: [
      'Related rates problems use implicit differentiation to find how rates of change relate.',
      'This week covered the foundation of differential calculus.'
    ],
    estimatedTime: '75-90 min',
    completed: false
  });

  // Week 2: Advanced Derivatives
  curriculum.push({
    day: 8,
    title: 'Implicit Differentiation',
    topics: ['Implicit vs explicit', 'Technique', 'Circle equations'],
    contentLinks: [
      { title: 'Implicit Differentiation Explained', type: 'video', url: 'https://www.youtube.com/watch?v=qb40J4N1fa4', duration: '18 min' },
      { title: 'Step-by-Step Guide', type: 'article', url: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-differentiation-2-new/ab-3-2', duration: '12 min' },
      { title: 'Interactive Examples', type: 'interactive', url: '/interactive/implicit-diff', duration: '20 min' }
    ],
    practiceProblems: [
      {
        id: 'c8-p1',
        question: 'Find dy/dx for x² + y² = 25',
        hint: 'Differentiate both sides with respect to x',
        solution: '2x + 2y(dy/dx) = 0\ndy/dx = -x/y',
        difficulty: 'medium'
      }
    ],
    explanations: [
      'Implicit differentiation is used when y cannot be easily isolated.',
      'Treat y as a function of x and apply the chain rule.'
    ],
    estimatedTime: '50-60 min',
    completed: false
  });

  // Continue with remaining days...
  const remainingDays = 22;
  for (let i = 9; i <= 30; i++) {
    curriculum.push({
      day: i,
      title: getDayTitle(i, 'calculus', level),
      topics: getDayTopics(i, 'calculus'),
      contentLinks: generateContentLinks(i, style, 'calculus'),
      practiceProblems: generateProblems(i, 'calculus'),
      explanations: generateExplanations(i, 'calculus'),
      estimatedTime: '45-75 min',
      completed: false
    });
  }

  return curriculum;
}

function generateThermodynamicsCurriculum(level: string, style: string): DayLesson[] {
  const curriculum: DayLesson[] = [];
  
  curriculum.push({
    day: 1,
    title: 'Introduction to Thermodynamics',
    topics: ['Systems and surroundings', 'State variables', 'Zeroth law'],
    contentLinks: [
      { title: 'What is Thermodynamics?', type: 'video', url: 'https://www.youtube.com/watch?v=GmqY_udo2Vo', duration: '15 min' },
      { title: 'Thermodynamic Systems', type: 'article', url: 'https://www.khanacademy.org/science/physics/thermodynamics', duration: '12 min' },
      { title: 'Interactive System Explorer', type: 'interactive', url: '/interactive/thermo-systems', duration: '20 min' }
    ],
    practiceProblems: [
      {
        id: 't1-p1',
        question: 'Classify the following as open, closed, or isolated systems: a) coffee in a sealed thermos, b) boiling water in an open pot',
        hint: 'Consider mass and energy transfer',
        solution: 'a) Isolated system (no mass or energy transfer)\nb) Open system (mass and energy can escape)',
        difficulty: 'easy'
      }
    ],
    explanations: [
      'Thermodynamics studies energy transformations and relationships between heat, work, and temperature.',
      'The zeroth law establishes thermal equilibrium and allows temperature measurement.'
    ],
    estimatedTime: '45-60 min',
    completed: false
  });

  curriculum.push({
    day: 2,
    title: 'Temperature and Heat',
    topics: ['Temperature scales', 'Heat capacity', 'Calorimetry'],
    contentLinks: [
      { title: 'Temperature vs Heat', type: 'video', url: 'https://www.youtube.com/watch?v=vqDbMEdLiCs', duration: '16 min' },
      { title: 'Specific Heat Calculations', type: 'article', url: 'https://www.khanacademy.org/science/physics/thermodynamics/specific-heat-and-heat-transfer', duration: '14 min' },
      { title: 'Calorimetry Simulator', type: 'simulation', url: '/interactive/calorimetry', duration: '25 min' }
    ],
    practiceProblems: [
      {
        id: 't2-p1',
        question: 'How much heat is required to raise the temperature of 500g of water from 20°C to 80°C? (c_water = 4.18 J/g°C)',
        hint: 'Use Q = mcΔT',
        solution: 'Q = (500g)(4.18 J/g°C)(60°C) = 125,400 J = 125.4 kJ',
        difficulty: 'medium'
      }
    ],
    explanations: [
      'Temperature is a measure of average kinetic energy of molecules.',
      'Heat is energy transferred due to temperature difference.'
    ],
    estimatedTime: '50-65 min',
    completed: false
  });

  // Continue with remaining thermodynamics days...
  for (let i = 3; i <= 30; i++) {
    curriculum.push({
      day: i,
      title: getDayTitle(i, 'thermodynamics', level),
      topics: getDayTopics(i, 'thermodynamics'),
      contentLinks: generateContentLinks(i, style, 'thermodynamics'),
      practiceProblems: generateProblems(i, 'thermodynamics'),
      explanations: generateExplanations(i, 'thermodynamics'),
      estimatedTime: '45-75 min',
      completed: false
    });
  }

  return curriculum;
}

function getDayTitle(day: number, subject: string, level: string): string {
  if (subject === 'calculus') {
    const titles = [
      'Implicit Differentiation', 'Logarithmic Differentiation', 'Inverse Trig Derivatives',
      'Higher Order Derivatives', 'L\'Hôpital\'s Rule', 'Curve Sketching', 'Week 2 Review',
      'Introduction to Integration', 'Basic Integration Rules', 'Substitution Method',
      'Integration by Parts', 'Trigonometric Integrals', 'Partial Fractions', 'Week 3 Review',
      'Definite Integrals', 'Fundamental Theorem of Calculus', 'Area Between Curves',
      'Volume by Revolution', 'Arc Length and Surface Area', 'Applications of Integration', 'Week 4 Review',
      'Sequences and Series', 'Convergence Tests', 'Power Series', 'Taylor Series',
      'Applications of Series', 'Parametric Equations', 'Polar Coordinates', 'Final Review'
    ];
    return titles[day - 9] || `Day ${day} Content`;
  } else {
    const titles = [
      'Work and PV Diagrams', 'First Law of Thermodynamics', 'Heat Engines Basics',
      'Carnot Cycle', 'Refrigerators and Heat Pumps', 'Entropy Introduction', 'Week 1 Review',
      'Second Law of Thermodynamics', 'Entropy Calculations', 'Gibbs Free Energy',
      'Chemical Potential', 'Phase Transitions', 'Maxwell Relations', 'Week 2 Review',
      'Ideal Gas Law Deep Dive', 'Van der Waals Equation', 'Kinetic Theory', 
      'Statistical Mechanics Intro', 'Boltzmann Distribution', 'Partition Functions', 'Week 3 Review',
      'Black Body Radiation', 'Thermodynamic Potentials', 'Open Systems',
      'Chemical Equilibrium', 'Reaction Spontaneity', 'Advanced Applications', 'Real-World Systems', 'Final Review'
    ];
    return titles[day - 3] || `Day ${day} Content`;
  }
}

function getDayTopics(day: number, subject: string): string[] {
  // Simplified - return generic topics
  return ['Core concepts', 'Problem solving', 'Applications'];
}

function generateContentLinks(day: number, style: string, subject: string): ContentLink[] {
  const calculusVideos = [
    'https://www.youtube.com/watch?v=WUvTyaaNkzM',
    'https://www.youtube.com/watch?v=rfG8ce4nNh0',
    'https://www.youtube.com/watch?v=S0_qX4VJhMQ'
  ];
  
  const thermoVideos = [
    'https://www.youtube.com/watch?v=6AeT-K8Whk0',
    'https://www.youtube.com/watch?v=8gfHZ9a3FAw',
    'https://www.youtube.com/watch?v=XupoHjbx_Wk'
  ];
  
  const videoUrl = subject === 'calculus' 
    ? calculusVideos[day % calculusVideos.length]
    : thermoVideos[day % thermoVideos.length];
    
  const articleUrl = subject === 'calculus'
    ? 'https://www.khanacademy.org/math/calculus-1'
    : 'https://www.khanacademy.org/science/physics/thermodynamics';
  
  return [
    { title: `Day ${day} Video Lecture`, type: 'video', url: videoUrl, duration: '15-20 min' },
    { title: `Day ${day} Reading Material`, type: 'article', url: articleUrl, duration: '10-15 min' },
    { title: `Day ${day} Interactive Exercise`, type: 'interactive', url: `/interactive/day-${day}`, duration: '20-30 min' }
  ];
}

function generateProblems(day: number, subject: string): PracticeProblem[] {
  return [
    {
      id: `${subject}-${day}-p1`,
      question: `Practice problem ${day} for ${subject}`,
      hint: 'Review the key concepts from today\'s lesson',
      solution: 'Step-by-step solution would be provided here',
      difficulty: day < 10 ? 'easy' : day < 20 ? 'medium' : 'hard'
    }
  ];
}

function generateExplanations(day: number, subject: string): string[] {
  return [
    `Key concept explanation for day ${day}`,
    'This builds on previous lessons and prepares you for upcoming topics.'
  ];
}