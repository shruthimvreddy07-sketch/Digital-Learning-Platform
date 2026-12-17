/* ==========================================================================
   Digital Learning Platform
   Features:
   - Client-side multi-page router (11 full views)
   - LocalStorage Demo Authentication (explicitly marked demo-only)
   - LocalStorage student progress, quiz attempts & teacher announcements
   - Interactive auto-scored quizzes, PDF viewer, Read-Aloud TTS, & Teacher Dashboard
   ========================================================================== */

(() => {
  'use strict';

  const LS_SESSION_KEY = 'dlp_demo_session';
  const LS_USERS_KEY = 'dlp_demo_users';
  const LS_PROGRESS_KEY = 'dlp_student_progress';
  const LS_ATTEMPTS_KEY = 'dlp_quiz_attempts';
  const LS_TEACHER_CONTENT_KEY = 'dlp_teacher_content';

  // -------------------- Curriculum & Sample Educational Data --------------------
  const SUBJECTS = [
    {
      id: 'math',
      name: 'Mathematics',
      short: 'Math',
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h16"/><path d="M4 5h14l-7 7 7 7"/><circle cx="18" cy="11" r="1"/></svg>',
      cardClass: 'subject-card--math',
      cssClass: 'subj-math',
      grades: ['7', '8', '9'],
      topics: ['Fractions', 'Geometry', 'Equations'],
      description: 'Fractions, decimals, percentages, geometry, area mensuration, and practical village market calculations.'
    },
    {
      id: 'science',
      name: 'Science',
      short: 'Science',
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7.5 15h9"/></svg>',
      cardClass: 'subject-card--science',
      cssClass: 'subj-science',
      grades: ['7', '8', '9'],
      topics: ['Plant Biology', 'Force & Motion', 'Water'],
      description: 'Photosynthesis, crop nutrition, force, motion, simple machines, and clean water conservation.'
    },
    {
      id: 'english',
      name: 'English',
      short: 'English',
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4a2 2 0 0 1-2-2V6z"/><path d="M22 6a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6a2 2 0 0 0 2-2V6z"/></svg>',
      cardClass: 'subject-card--english',
      cssClass: 'subj-english',
      grades: ['7', '8', '9'],
      topics: ['Grammar', 'Tenses', 'Letter Writing'],
      description: 'Grammar essentials, tenses, subject-verb agreement, formal application letters, and paragraph writing.'
    },
    {
      id: 'social',
      name: 'Social Studies',
      short: 'Social',
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 1 0 18"/><path d="M12 3a13.5 13.5 0 0 0 0 18"/></svg>',
      cardClass: 'subject-card--social',
      cssClass: 'subj-social',
      grades: ['7', '8', '9'],
      topics: ['Constitution', 'Panchayati Raj', 'Crops'],
      description: 'Indian Constitution, Panchayati Raj local governance, cropping seasons, and sustainable rainwater harvesting.'
    }
  ];

  const LESSONS = [
    {
      id: 'math-1',
      subject: 'math',
      grade: '7',
      duration: '15 min',
      title: 'Fractions, Decimals & Village Market Percentages',
      objectives: [
        'Convert between fractions, decimals, and percentages accurately.',
        'Solve practical local market profit, discount, and harvest sharing problems.'
      ],
      sections: [
        {
          heading: '1. Understanding Parts of a Whole',
          body: 'A fraction a/b represents a parts out of b equal parts. For example, if a village tank is 3/4 full, it holds 0.75 of its capacity, which equals 75%. To convert any fraction to a percentage, multiply by 100.'
        },
        {
          heading: '2. Adding Fractions Using LCM',
          body: 'When denominators differ, find their Least Common Multiple (LCM). Convert both fractions to equivalent fractions with the common denominator before adding numerators.'
        }
      ],
      example: 'Worked Example: A farmer harvests 80 kg of pulses and sells 3/4 of it at the cooperative mandi. Pulses sold = (3/4) × 80 = 60 kg (75%). Remaining for home use = 20 kg (25%).',
      check: {
        question: 'What is 3/5 expressed as a percentage?',
        options: ['45%', '60%', '65%', '75%'],
        answerIndex: 1
      }
    },
    {
      id: 'math-2',
      subject: 'math',
      grade: '8',
      duration: '18 min',
      title: 'Perimeter, Area & Farm Land Mensuration',
      objectives: [
        'Calculate perimeter and area of rectangles, squares, triangles, and circles.',
        'Estimate fencing length and seed coverage for rectangular school gardens.'
      ],
      sections: [
        {
          heading: '1. Key Mensuration Formulas',
          body: 'Rectangle: Perimeter = 2(l + b), Area = l × b. Triangle: Area = 1/2 × base × height. Circle: Circumference = 2πr, Area = πr² (use π ≈ 22/7).'
        },
        {
          heading: '2. Perimeter vs Area in Real Life',
          body: 'Use Perimeter when measuring a boundary such as fencing wire around a field. Use Area when measuring surface space such as plastering a classroom floor or planting crops.'
        }
      ],
      example: 'Worked Example: A school nutrition garden is 22 m long and 14 m wide. Area = 22 × 14 = 308 sq m. Wire fence needed = 2 × (22 + 14) = 72 m.',
      check: {
        question: 'If a square courtyard has side 12 m, what is its area?',
        options: ['48 sq m', '120 sq m', '144 sq m', '24 sq m'],
        answerIndex: 2
      }
    },
    {
      id: 'math-3',
      subject: 'math',
      grade: '9',
      duration: '20 min',
      title: 'Linear Equations & Simple Interest Calculations',
      objectives: [
        'Solve one-variable linear equations step by step.',
        'Compute Simple Interest (SI = P × R × T / 100) for cooperative savings.'
      ],
      sections: [
        {
          heading: '1. Balancing Linear Equations',
          body: 'An equation stays balanced when you add, subtract, multiply, or divide both sides by the same non-zero number. Example: 3x + 5 = 20 gives 3x = 15, so x = 5.'
        },
        {
          heading: '2. Simple Interest Formula',
          body: 'Simple Interest SI = (Principal × Rate × Time) / 100. Total Amount = Principal + SI. Understanding interest helps families compare local bank loans fairly.'
        }
      ],
      example: 'Worked Example: A self-help group deposits ₹2,000 at 6% annual simple interest for 2 years. SI = (2000 × 6 × 2) / 100 = ₹240. Total Amount = ₹2,240.',
      check: {
        question: 'Solve for x: 4x - 8 = 16',
        options: ['x = 2', 'x = 4', 'x = 6', 'x = 8'],
        answerIndex: 2
      }
    },
    {
      id: 'sci-1',
      subject: 'science',
      grade: '7',
      duration: '15 min',
      title: 'Photosynthesis & Sustainable Plant Nutrition',
      objectives: [
        'Explain how chlorophyll, sunlight, water, and carbon dioxide produce glucose and oxygen.',
        'Identify the role of stomata and Rhizobium nitrogen-fixing bacteria.'
      ],
      sections: [
        {
          heading: '1. How Plants Make Food',
          body: 'Green leaves act as solar kitchens. Chlorophyll absorbs sunlight to combine carbon dioxide from air (entering through tiny leaf pores called stomata) and water from roots into glucose and oxygen.'
        },
        {
          heading: '2. Natural Soil Fertility',
          body: 'Legume crops like gram, peas, and groundnut host Rhizobium bacteria in root nodules that convert atmospheric nitrogen into usable plant nutrients, reducing chemical fertilizer needs.'
        }
      ],
      example: 'Equation: 6CO₂ + 6H₂O —(Sunlight & Chlorophyll)→ C₆H₁₂O₆ (Glucose) + 6O₂ (Oxygen).',
      check: {
        question: 'Which tiny pores on leaves allow carbon dioxide to enter during photosynthesis?',
        options: ['Xylem', 'Stomata', 'Phloem', 'Roots'],
        answerIndex: 1
      }
    },
    {
      id: 'sci-2',
      subject: 'science',
      grade: '8',
      duration: '18 min',
      title: 'Force, Friction & Simple Machines in Daily Life',
      objectives: [
        'Distinguish between contact forces (friction, muscular) and non-contact forces (gravity).',
        'Recognize levers, pulleys, and inclined planes used in everyday work.'
      ],
      sections: [
        {
          heading: '1. Force and Motion',
          body: 'A force is a push or pull measured in Newtons (N). Friction opposes motion between surfaces—helpful for walking and bicycle brakes, but reduced with oil/grease in bicycle chains.'
        },
        {
          heading: '2. Simple Machines Make Work Easier',
          body: 'A pulley at a village well changes the direction of force so drawing water is safer. A hand-pump handle acts as a lever, multiplying our applied effort.'
        }
      ],
      example: 'Worked Example: Speed = Distance / Time. If a student cycles 9 km to school in 30 minutes (0.5 hours), Speed = 9 / 0.5 = 18 km/h (= 5 m/s).',
      check: {
        question: 'Which simple machine is commonly used to draw a bucket of water from a deep well?',
        options: ['Pulley', 'Wedge', 'Screw', 'Thermometer'],
        answerIndex: 0
      }
    },
    {
      id: 'sci-3',
      subject: 'science',
      grade: '9',
      duration: '16 min',
      title: 'Clean Water Purification & States of Matter',
      objectives: [
        'Compare solid, liquid, and gas particle arrangement.',
        'Apply filtration, sedimentation, boiling, and solar disinfection for safe drinking water.'
      ],
      sections: [
        {
          heading: '1. Three States & Water Cycle',
          body: 'Water exists as ice (solid), liquid water, and water vapor (gas). Evaporation from ponds and transpiration from trees form clouds that condense into rain.'
        },
        {
          heading: '2. Safe Drinking Water Steps',
          body: 'First allow mud to settle (sedimentation), pour through clean sand/cloth (filtration), and boil for at least 1 minute after rolling boil to eliminate harmful microbes.'
        }
      ],
      example: 'School Lab Check: Boiling water kills bacteria and viruses, whereas simple cloth filtration alone only removes suspended mud and leaves microscopic germs.',
      check: {
        question: 'Which process turns liquid water into water vapor from lakes under sunlight?',
        options: ['Condensation', 'Evaporation', 'Freezing', 'Sedimentation'],
        answerIndex: 1
      }
    },
    {
      id: 'eng-1',
      subject: 'english',
      grade: '7',
      duration: '14 min',
      title: 'Parts of Speech & Subject-Verb Agreement',
      objectives: [
        'Identify nouns, pronouns, verbs, adjectives, and adverbs in sentences.',
        'Match singular and plural subjects correctly with their verbs.'
      ],
      sections: [
        {
          heading: '1. Building Clear Sentences',
          body: 'Every complete sentence needs a subject (who/what) and a verb (action/state). Adjectives describe nouns ("bright solar lamp"), while adverbs describe verbs ("reads clearly").'
        },
        {
          heading: '2. Golden Rule of Agreement',
          body: 'A singular subject takes a singular verb ("The teacher explains well"). A plural subject takes a plural verb ("The students practice daily"). Words like "Each" and "Everyone" always take singular verbs.'
        }
      ],
      example: 'Correct: "Each student in Class 7 has an offline workbook." (Not "have", because "Each" is singular.)',
      check: {
        question: 'Choose the correct verb: "Every student in the science club ____ a notebook."',
        options: ['carry', 'carries', 'are carrying', 'were carrying'],
        answerIndex: 1
      }
    },
    {
      id: 'eng-2',
      subject: 'english',
      grade: '8',
      duration: '16 min',
      title: 'Tenses in Action: Present, Past & Future',
      objectives: [
        'Use Simple Present for daily routines and scientific facts.',
        'Write accurate Simple Past and Simple Future sentences.'
      ],
      sections: [
        {
          heading: '1. Simple Present & Simple Past',
          body: 'Simple Present expresses habits and truths: "Plants need sunlight." Simple Past describes finished actions: "Yesterday, our class planted twenty saplings."'
        },
        {
          heading: '2. Simple Future',
          body: 'Use "will + base verb" for upcoming plans: "Our school will host the district science fair next Friday."'
        }
      ],
      example: 'Transformation: Present: "She writes neat notes." -> Past: "She wrote neat notes." -> Future: "She will write neat notes."',
      check: {
        question: 'Which sentence is in the Simple Past tense?',
        options: ['They plant trees every July.', 'They planted trees last week.', 'They will plant trees tomorrow.', 'They are planting trees now.'],
        answerIndex: 1
      }
    },
    {
      id: 'eng-3',
      subject: 'english',
      grade: '9',
      duration: '18 min',
      title: 'Writing Formal School Applications & Paragraphs',
      objectives: [
        'Structure a polite formal letter to a Principal or Gram Panchayat.',
        'Organize paragraphs with a topic sentence, supporting facts, and conclusion.'
      ],
      sections: [
        {
          heading: '1. Formal Application Format',
          body: 'Include: Date, Receiver Designation & Address, Clear Subject Line, Salutation ("Respected Principal"), Concise Body stating purpose, and Polite Closing ("Yours obediently").'
        },
        {
          heading: '2. Coherent Paragraphs',
          body: 'Start with one clear main idea, add 2–3 specific local examples, and finish with a summary sentence.'
        }
      ],
      example: 'Subject Line Example: "Request for solar charging points in Class 9 room for offline learning tablets."',
      check: {
        question: 'Where should the Subject line appear in a formal school application?',
        options: ['After the signature', 'Before the body/salutation area', 'At the very bottom of the page', 'Inside the envelope only'],
        answerIndex: 1
      }
    },
    {
      id: 'soc-1',
      subject: 'social',
      grade: '8',
      duration: '16 min',
      title: 'Indian Constitution & Panchayati Raj Local Governance',
      objectives: [
        'Understand the core values of the Preamble: Justice, Liberty, Equality, Fraternity.',
        'Explain the three-tier Panchayati Raj system from Gram Sabha to Zila Parishad.'
      ],
      sections: [
        {
          heading: '1. Our Constitutional Values',
          body: 'The Constitution guarantees Fundamental Rights to every citizen, ensuring equality before law and free and compulsory education for children aged 6 to 14 under Article 21A.'
        },
        {
          heading: '2. Village Self-Government (Panchayati Raj)',
          body: 'The Gram Sabha includes all adult voters of a village. It elects the Gram Panchayat, which oversees village roads, clean drinking water, school facilities, and sanitation, supported by Block (Panchayat Samiti) and District (Zila Parishad) tiers.'
        }
      ],
      example: 'Civic Example: During a Gram Sabha meeting, villagers can review the village school improvement budget and prioritize rainwater drainage.',
      check: {
        question: 'Which body consists of all adult voters residing in a village Panchayat area?',
        options: ['Zila Parishad', 'Gram Sabha', 'Lok Sabha', 'High Court'],
        answerIndex: 1
      }
    },
    {
      id: 'soc-2',
      subject: 'social',
      grade: '7',
      duration: '15 min',
      title: 'Cropping Seasons & Rainwater Harvesting in India',
      objectives: [
        'Distinguish Kharif, Rabi, and Zaid cropping seasons with examples.',
        'Describe rooftop rainwater harvesting, check dams, and drip irrigation.'
      ],
      sections: [
        {
          heading: '1. Kharif, Rabi & Zaid Crops',
          body: 'Kharif crops (rice, maize, millet, cotton) grow with monsoon rains (June–October). Rabi crops (wheat, mustard, gram) grow in cooler winter months (October–March). Zaid crops (watermelon, cucumber) grow in summer.'
        },
        {
          heading: '2. Conserving Every Drop',
          body: 'Check dams slow down monsoon runoff so water seeps into village wells and aquifers. Drip irrigation delivers water directly to plant roots, saving up to 50% water.'
        }
      ],
      example: 'Regional Example: Schools with rooftop rainwater pipes connected to a recharge pit keep their hand-pumps flowing even during dry summer months.',
      check: {
        question: 'Which of the following is a Rabi (winter) crop?',
        options: ['Paddy (Rice)', 'Wheat', 'Cotton', 'Jute'],
        answerIndex: 1
      }
    },
    {
      id: 'soc-3',
      subject: 'social',
      grade: '9',
      duration: '17 min',
      title: 'Community Cooperatives, Public Distribution & Digital Literacy',
      objectives: [
        'Learn how dairy and agricultural cooperatives empower small farmers.',
        'Recognize safe digital habits and community services.'
      ],
      sections: [
        {
          heading: '1. Power of Cooperatives',
          body: 'When small farmers or dairy producers form a cooperative society, they pool their produce, get fair market prices, share cold-storage or transport costs, and access fair credit.'
        },
        {
          heading: '2. Responsible Digital Citizenship',
          body: 'Verify official government portals, never share personal OTPs or bank PINs, and use offline educational resources safely on shared school devices.'
        }
      ],
      example: 'Example: Village dairy cooperatives collect morning and evening milk, test fat quality transparently, and pay members directly.',
      check: {
        question: 'What is the main benefit of a farmers’ cooperative society?',
        options: ['Increasing middlemen fees', 'Pooling resources for fair prices and lower costs', 'Stopping irrigation', 'Selling only abroad'],
        answerIndex: 1
      }
    }
  ];

  const STUDY_MATERIALS = [
    {
      id: 'mat-math-1',
      title: 'Fractions, Decimals & Percentages Guide',
      subject: 'math',
      grade: 'Class 7',
      sizeLabel: '3.2 KB PDF',
      url: './materials/math-fractions-decimals.pdf',
      summary: 'LCM steps, decimal conversions, and solved mandi word problems.'
    },
    {
      id: 'mat-math-2',
      title: 'Geometry & Area Mensuration Formula Sheet',
      subject: 'math',
      grade: 'Class 8',
      sizeLabel: '2.7 KB PDF',
      url: './materials/math-geometry-mensuration.pdf',
      summary: 'Perimeter, area, circle circumference, and Pythagoras farm examples.'
    },
    {
      id: 'mat-sci-1',
      title: 'Photosynthesis & Plant Nutrition Notes',
      subject: 'science',
      grade: 'Class 7',
      sizeLabel: '2.8 KB PDF',
      url: './materials/science-photosynthesis-nutrition.pdf',
      summary: 'Chlorophyll equation, stomata gas exchange, and Rhizobium crop rotation.'
    },
    {
      id: 'mat-sci-2',
      title: 'Force, Motion & Simple Machines Revision',
      subject: 'science',
      grade: 'Class 8',
      sizeLabel: '2.6 KB PDF',
      url: './materials/science-force-motion-energy.pdf',
      summary: 'Newton laws, speed conversion (km/h to m/s), pulleys, and levers.'
    },
    {
      id: 'mat-eng-1',
      title: 'English Grammar & Sentence Structure',
      subject: 'english',
      grade: 'Class 7',
      sizeLabel: '2.7 KB PDF',
      url: './materials/english-grammar-comprehension.pdf',
      summary: 'Parts of speech, tenses chart, and subject-verb agreement rules.'
    },
    {
      id: 'mat-eng-2',
      title: 'Formal Letters & Paragraph Writing Pack',
      subject: 'english',
      grade: 'Class 8',
      sizeLabel: '2.6 KB PDF',
      url: './materials/english-letter-paragraph-writing.pdf',
      summary: 'Application letter template to Principal and structured paragraph tips.'
    },
    {
      id: 'mat-soc-1',
      title: 'Indian Constitution & Panchayati Raj',
      subject: 'social',
      grade: 'Class 8',
      sizeLabel: '2.6 KB PDF',
      url: './materials/social-indian-constitution-civics.pdf',
      summary: 'Preamble values, Fundamental Duties, and 3-tier Gram Panchayat roles.'
    },
    {
      id: 'mat-soc-2',
      title: 'Indian Agriculture & Water Conservation',
      subject: 'social',
      grade: 'Class 7',
      sizeLabel: '2.5 KB PDF',
      url: './materials/social-agriculture-water-conservation.pdf',
      summary: 'Kharif/Rabi/Zaid crops, rainwater harvesting, check dams, and drip irrigation.'
    }
  ];

  const QUIZZES = [
    {
      id: 'quiz-math-1',
      subject: 'math',
      grade: 'Class 7–8',
      title: 'Fractions, Percentages & Market Math',
      timeMinutes: 6,
      questions: [
        {
          q: 'Convert 3/4 into a percentage.',
          options: ['65%', '70%', '75%', '80%'],
          answer: 2,
          explanation: '(3/4) × 100 = 75%.'
        },
        {
          q: 'What is 2/3 + 1/6?',
          options: ['3/9', '5/6', '1/2', '4/6'],
          answer: 1,
          explanation: 'Convert 2/3 to 4/6, then 4/6 + 1/6 = 5/6.'
        },
        {
          q: 'A farmer has 50 kg of rice and sells 40% of it. How many kg are sold?',
          options: ['15 kg', '20 kg', '25 kg', '30 kg'],
          answer: 1,
          explanation: '40% of 50 = (40/100) × 50 = 20 kg.'
        },
        {
          q: 'Which decimal is equal to 5/8?',
          options: ['0.58', '0.625', '0.65', '0.75'],
          answer: 1,
          explanation: '5 ÷ 8 = 0.625.'
        },
        {
          q: 'If a notebook marked at ₹40 has a 10% discount, what is the sale price?',
          options: ['₹30', '₹34', '₹36', '₹38'],
          answer: 2,
          explanation: '10% of 40 = ₹4. Sale price = 40 - 4 = ₹36.'
        }
      ]
    },
    {
      id: 'quiz-math-2',
      subject: 'math',
      grade: 'Class 8–9',
      title: 'Geometry, Area & Linear Equations',
      timeMinutes: 6,
      questions: [
        {
          q: 'Find the perimeter of a rectangular field of length 30 m and width 20 m.',
          options: ['50 m', '100 m', '600 m', '80 m'],
          answer: 1,
          explanation: 'Perimeter = 2 × (30 + 20) = 100 m.'
        },
        {
          q: 'What is the area of a triangle with base 10 cm and height 6 cm?',
          options: ['60 sq cm', '30 sq cm', '16 sq cm', '20 sq cm'],
          answer: 1,
          explanation: 'Area = 1/2 × base × height = 1/2 × 10 × 6 = 30 sq cm.'
        },
        {
          q: 'What is the sum of interior angles of any triangle?',
          options: ['90°', '180°', '270°', '360°'],
          answer: 1,
          explanation: 'Every triangle has interior angles summing to 180°.'
        },
        {
          q: 'Solve for x: 5x + 10 = 35',
          options: ['3', '4', '5', '6'],
          answer: 2,
          explanation: '5x = 25, so x = 5.'
        },
        {
          q: 'Simple Interest on ₹1,000 at 5% per year for 2 years is:',
          options: ['₹50', '₹100', '₹150', '₹200'],
          answer: 1,
          explanation: 'SI = (1000 × 5 × 2) / 100 = ₹100.'
        }
      ]
    },
    {
      id: 'quiz-sci-1',
      subject: 'science',
      grade: 'Class 7',
      title: 'Photosynthesis & Plant Science',
      timeMinutes: 5,
      questions: [
        {
          q: 'Which green pigment traps sunlight inside plant leaves?',
          options: ['Hemoglobin', 'Chlorophyll', 'Starch', 'Nitrogen'],
          answer: 1,
          explanation: 'Chlorophyll absorbs solar energy to drive photosynthesis.'
        },
        {
          q: 'Which gas is released by plants during photosynthesis?',
          options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Methane'],
          answer: 2,
          explanation: 'Photosynthesis converts CO₂ and water into glucose and releases Oxygen (O₂).'
        },
        {
          q: 'Which vessels transport water from roots up to leaves?',
          options: ['Xylem', 'Phloem', 'Stomata', 'Sepals'],
          answer: 0,
          explanation: 'Xylem carries water and dissolved minerals upward from roots.'
        },
        {
          q: 'Rhizobium bacteria live in the roots of which plants to fix nitrogen?',
          options: ['Cactus', 'Legumes (pulses/peas)', 'Pine trees', 'Algae'],
          answer: 1,
          explanation: 'Leguminous plants host Rhizobium in root nodules.'
        },
        {
          q: 'Plants store extra prepared glucose primarily as:',
          options: ['Starch', 'Plastic', 'Salt', 'Sand'],
          answer: 0,
          explanation: 'Plants convert excess glucose into starch for storage.'
        }
      ]
    },
    {
      id: 'quiz-sci-2',
      subject: 'science',
      grade: 'Class 8–9',
      title: 'Force, Simple Machines & Clean Water',
      timeMinutes: 6,
      questions: [
        {
          q: 'What is the SI unit of force?',
          options: ['Watt', 'Joule', 'Newton', 'Meter'],
          answer: 2,
          explanation: 'Force is measured in Newtons (N).'
        },
        {
          q: 'A cyclist covers 18 km in 1 hour. What is the speed in m/s?',
          options: ['5 m/s', '10 m/s', '18 m/s', '3.6 m/s'],
          answer: 0,
          explanation: 'Multiply km/h by 5/18: 18 × (5/18) = 5 m/s.'
        },
        {
          q: 'Which force slows down a rolling ball on the playground?',
          options: ['Magnetic force', 'Friction', 'Electrostatic force', 'Buoyancy'],
          answer: 1,
          explanation: 'Friction acts opposite to motion between two contacting surfaces.'
        },
        {
          q: 'Which method kills harmful microorganisms in drinking water?',
          options: ['Pouring through a sieve', 'Boiling for at least 1 minute', 'Letting mud settle only', 'Freezing briefly'],
          answer: 1,
          explanation: 'Boiling water eliminates disease-causing bacteria and viruses.'
        },
        {
          q: 'A hand-pump handle is an example of which simple machine?',
          options: ['Lever', 'Inclined plane', 'Wedge', 'Wheel'],
          answer: 0,
          explanation: 'A hand-pump handle works as a first-class lever around its pivot.'
        }
      ]
    },
    {
      id: 'quiz-eng-1',
      subject: 'english',
      grade: 'Class 7',
      title: 'Grammar & Subject-Verb Agreement',
      timeMinutes: 5,
      questions: [
        {
          q: 'Identify the adjective in: "The clean classroom has bright charts."',
          options: ['classroom', 'has', 'clean', 'charts'],
          answer: 2,
          explanation: '"Clean" and "bright" describe nouns, making them adjectives.'
        },
        {
          q: 'Choose the correct verb: "The students ____ reading science books."',
          options: ['is', 'are', 'was', 'has'],
          answer: 1,
          explanation: 'Plural subject "students" takes plural auxiliary verb "are".'
        },
        {
          q: 'Choose the correct sentence:',
          options: [
            'Everyone in the class have a pen.',
            'Everyone in the class has a pen.',
            'Everyone in the class are having a pen.',
            'Everyone in the class were a pen.'
          ],
          answer: 1,
          explanation: 'Indefinite pronoun "Everyone" always takes a singular verb ("has").'
        },
        {
          q: 'Which word is a pronoun in: "Meena helped her brother and he thanked her"?',
          options: ['Meena', 'helped', 'he', 'brother'],
          answer: 2,
          explanation: '"He" and "her" replace nouns, so they are pronouns.'
        },
        {
          q: 'What is the plural of "leaf"?',
          options: ['leafs', 'leaves', 'leafes', 'leaven'],
          answer: 1,
          explanation: 'Nouns ending in -f often change to -ves: leaf -> leaves.'
        }
      ]
    },
    {
      id: 'quiz-eng-2',
      subject: 'english',
      grade: 'Class 8–9',
      title: 'Tenses & Formal Letter Writing',
      timeMinutes: 5,
      questions: [
        {
          q: 'Change to Simple Future: "We clean the school garden."',
          options: [
            'We cleaned the school garden.',
            'We will clean the school garden.',
            'We are cleaning the school garden.',
            'We were cleaning the school garden.'
          ],
          answer: 1,
          explanation: 'Simple Future uses "will + base verb" (will clean).'
        },
        {
          q: 'Which salutation is appropriate for a letter to your School Principal?',
          options: ['Hey friend,', 'Respected Principal,', 'Dear buddy,', 'To whomsoever,'],
          answer: 1,
          explanation: 'Formal school applications use respectful salutations like "Respected Principal" or "Respected Sir/Madam".'
        },
        {
          q: 'Identify the past tense of "write".',
          options: ['writed', 'written', 'wrote', 'writing'],
          answer: 2,
          explanation: 'Simple past of write is "wrote" ("written" is past participle).'
        },
        {
          q: 'What should the first sentence of a good paragraph usually do?',
          options: [
            'Introduce the main topic clearly',
            'List unrelated jokes',
            'Write the bibliography',
            'Leave the page blank'
          ],
          answer: 0,
          explanation: 'A topic sentence introduces the central idea of the paragraph.'
        },
        {
          q: 'Choose the correct preposition: "The library opens ____ 9:00 AM."',
          options: ['in', 'on', 'at', 'into'],
          answer: 2,
          explanation: 'Use "at" for exact clock times.'
        }
      ]
    },
    {
      id: 'quiz-soc-1',
      subject: 'social',
      grade: 'Class 8',
      title: 'Constitution & Panchayati Raj Quiz',
      timeMinutes: 5,
      questions: [
        {
          q: 'Which Article of the Indian Constitution guarantees free and compulsory education (ages 6–14)?',
          options: ['Article 14', 'Article 21A', 'Article 32', 'Article 370'],
          answer: 1,
          explanation: 'Article 21A makes elementary education a Fundamental Right.'
        },
        {
          q: 'At the village level, which elected body manages local roads, water, and sanitation?',
          options: ['Gram Panchayat', 'State Assembly', 'Supreme Court', 'Zila Parishad'],
          answer: 0,
          explanation: 'The Gram Panchayat is the executive council at the village level.'
        },
        {
          q: 'What is the district-level tier of the Panchayati Raj system called?',
          options: ['Gram Sabha', 'Panchayat Samiti', 'Zila Parishad', 'Municipal Ward'],
          answer: 2,
          explanation: 'The three tiers are Gram Panchayat (village), Panchayat Samiti (block), and Zila Parishad (district).'
        },
        {
          q: 'Which value in the Preamble means equal treatment without discrimination?',
          options: ['Equality', 'Monopoly', 'Taxation', 'Isolation'],
          answer: 0,
          explanation: 'Equality of status and opportunity is a core Preamble promise.'
        },
        {
          q: 'Protecting forests, lakes, and public property is part of:',
          options: ['Fundamental Duties', 'Private Contracts', 'Traffic Fines', 'Trade Tariffs'],
          answer: 0,
          explanation: 'Article 51A lists Fundamental Duties including protecting the natural environment.'
        }
      ]
    },
    {
      id: 'quiz-soc-2',
      subject: 'social',
      grade: 'Class 7–9',
      title: 'Agriculture, Water & Cooperatives',
      timeMinutes: 5,
      questions: [
        {
          q: 'Which cropping season begins with the arrival of the monsoon in June?',
          options: ['Rabi', 'Kharif', 'Zaid', 'Autumnal'],
          answer: 1,
          explanation: 'Kharif crops (rice, maize, millet) are sown with the monsoon.'
        },
        {
          q: 'Which irrigation technique saves the most water by delivering drops straight to roots?',
          options: ['Flood irrigation', 'Drip irrigation', 'Canal overflow', 'Open trenches'],
          answer: 1,
          explanation: 'Drip irrigation minimizes evaporation and runoff.'
        },
        {
          q: 'Check dams help local communities primarily by:',
          options: [
            'Speeding up soil erosion',
            'Slowing rainwater runoff to recharge groundwater',
            'Drying up village wells',
            'Increasing plastic waste'
          ],
          answer: 1,
          explanation: 'Check dams hold rainwater longer so it percolates into underground aquifers.'
        },
        {
          q: 'Black soil is especially suitable for growing which crop?',
          options: ['Cotton', 'Tea', 'Apples', 'Saffron'],
          answer: 0,
          explanation: 'Black (regur) soil holds moisture well and is ideal for cotton.'
        },
        {
          q: 'Why do local dairy farmers join cooperative societies?',
          options: [
            'To obtain fair prices and shared cold-chain facilities',
            'To avoid testing milk quality',
            'To stop selling milk',
            'To pay higher middleman commissions'
          ],
          answer: 0,
          explanation: 'Cooperatives give small producers collective bargaining power and fair returns.'
        }
      ]
    }
  ];

  // -------------------- Demo Users & Initial Classroom Seed --------------------
  const DEFAULT_DEMO_USERS = [
    {
      id: 'STU-101',
      role: 'student',
      name: 'Aarav Patel',
      grade: '8',
      village: 'Rampur Block',
      school: 'Govt. High School Rampur',
      password: 'learn123',
      remark: 'Consistent improvement in Mathematics & Science quizzes.'
    },
    {
      id: 'STU-102',
      role: 'student',
      name: 'Meena Kumari',
      grade: '8',
      village: 'Kishanpur',
      school: 'Govt. High School Rampur',
      password: 'learn123',
      remark: 'Excellent English grammar mastery; encourage Science quiz practice.'
    },
    {
      id: 'STU-103',
      role: 'student',
      name: 'Rohit Yadav',
      grade: '7',
      village: 'Bhimpur',
      school: 'Govt. Middle School Bhimpur',
      password: 'learn123',
      remark: 'Active participant in water conservation project.'
    },
    {
      id: 'STU-104',
      role: 'student',
      name: 'Kavita Devi',
      grade: '9',
      village: 'Sitapur Block',
      school: 'Govt. Senior Sec. School Sitapur',
      password: 'learn123',
      remark: 'Top score in Social Studies Civics.'
    },
    {
      id: 'TCH-01',
      role: 'teacher',
      name: 'Sunita Verma',
      grade: 'All',
      village: 'Rampur Block',
      school: 'Govt. High School Rampur',
      password: 'teach123',
      remark: 'Lead Science & Digital Learning Coordinator'
    }
  ];

  const DEFAULT_TEACHER_CONTENT = [
    {
      id: 'tch-notice-1',
      type: 'announcement',
      subject: 'science',
      grade: '8',
      title: 'Friday Practical: Rainwater Measurement Activity',
      body: 'Bring a clean ruler and notebook on Friday. We will inspect our school rooftop rainwater recharge pit and log weekly depth.',
      author: 'Sunita Verma',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
    },
    {
      id: 'tch-lesson-1',
      type: 'lesson',
      subject: 'math',
      grade: '7',
      title: 'Unit Conversion for Grain & Land Records',
      body: 'Remember: 1 Quintal = 100 kg; 1 Hectare = 10,000 sq meters. Practice converting local harvest weights into quintals before taking the Friday test.',
      author: 'Sunita Verma',
      createdAt: new Date(Date.now() - 86400000).toISOString()
    }
  ];

  // -------------------- Application State --------------------
  const state = {
    currentRoute: 'home',
    currentUser: null,
    completedLessonIds: new Set(),
    quizAttempts: [],
    allStudentProgress: [],
    allQuizAttempts: [],
    teacherContent: [],
    allUsers: [],
    activeLessonId: 'math-1',
    activeQuiz: null,
    quizTimerId: null
  };

  // -------------------- Utility Functions --------------------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDateTime(iso) {
    if (!iso) return 'Never';
    try {
      return new Date(iso).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return iso;
    }
  }

  function getSubjectObj(subjectId) {
    return SUBJECTS.find((s) => s.id === subjectId) || SUBJECTS[0];
  }

  function getActiveStudentId() {
    return state.currentUser ? state.currentUser.id : 'GUEST-PREVIEW';
  }

  function showToast(message, type = 'success') {
    const container = $('#toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3600);
  }

  // -------------------- LocalStorage Persistence Layer --------------------
  function lsReadArray(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function lsWriteArray(key, arr) {
    localStorage.setItem(key, JSON.stringify(arr));
  }

  function seedInitialDataIfNeeded() {
    if (lsReadArray(LS_USERS_KEY).length === 0) {
      lsWriteArray(LS_USERS_KEY, DEFAULT_DEMO_USERS);
    }

    if (lsReadArray(LS_TEACHER_CONTENT_KEY).length === 0) {
      lsWriteArray(LS_TEACHER_CONTENT_KEY, DEFAULT_TEACHER_CONTENT);
    }

    if (lsReadArray(LS_ATTEMPTS_KEY).length === 0) {
      const sampleAttempts = [
        {
          attemptId: 'att-seed-1',
          studentId: 'STU-101',
          quizId: 'quiz-math-1',
          quizTitle: 'Fractions, Percentages & Market Math',
          subject: 'math',
          score: 4,
          total: 5,
          percentage: 80,
          submittedAt: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
          attemptId: 'att-seed-2',
          studentId: 'STU-102',
          quizId: 'quiz-eng-1',
          quizTitle: 'Grammar & Subject-Verb Agreement',
          subject: 'english',
          score: 5,
          total: 5,
          percentage: 100,
          submittedAt: new Date(Date.now() - 86400000 * 3).toISOString()
        },
        {
          attemptId: 'att-seed-3',
          studentId: 'STU-103',
          quizId: 'quiz-sci-1',
          quizTitle: 'Photosynthesis & Plant Science',
          subject: 'science',
          score: 4,
          total: 5,
          percentage: 80,
          submittedAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
          attemptId: 'att-seed-4',
          studentId: 'STU-104',
          quizId: 'quiz-soc-1',
          quizTitle: 'Constitution & Panchayati Raj Quiz',
          subject: 'social',
          score: 5,
          total: 5,
          percentage: 100,
          submittedAt: new Date(Date.now() - 86400000).toISOString()
        }
      ];
      lsWriteArray(LS_ATTEMPTS_KEY, sampleAttempts);
    }

    if (lsReadArray(LS_PROGRESS_KEY).length === 0) {
      const sampleLessons = [
        { key: 'STU-101::math-1', studentId: 'STU-101', lessonId: 'math-1', subject: 'math', completedAt: new Date().toISOString() },
        { key: 'STU-101::sci-1', studentId: 'STU-101', lessonId: 'sci-1', subject: 'science', completedAt: new Date().toISOString() },
        { key: 'STU-102::eng-1', studentId: 'STU-102', lessonId: 'eng-1', subject: 'english', completedAt: new Date().toISOString() },
        { key: 'STU-103::sci-1', studentId: 'STU-103', lessonId: 'sci-1', subject: 'science', completedAt: new Date().toISOString() },
        { key: 'STU-104::soc-1', studentId: 'STU-104', lessonId: 'soc-1', subject: 'social', completedAt: new Date().toISOString() }
      ];
      lsWriteArray(LS_PROGRESS_KEY, sampleLessons);
    }
  }

  function refreshStateFromStorage() {
    const users = lsReadArray(LS_USERS_KEY);
    const allProgress = lsReadArray(LS_PROGRESS_KEY);
    const allAttempts = lsReadArray(LS_ATTEMPTS_KEY);
    const teacherContent = lsReadArray(LS_TEACHER_CONTENT_KEY);

    state.allUsers = users;
    const activeId = getActiveStudentId();

    state.completedLessonIds = new Set(
      allProgress.filter((p) => p.studentId === activeId).map((p) => p.lessonId)
    );
    state.quizAttempts = allAttempts
      .filter((a) => a.studentId === activeId)
      .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));

    state.allStudentProgress = allProgress;
    state.allQuizAttempts = allAttempts;
    state.teacherContent = teacherContent.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  // -------------------- Demo Authentication (LocalStorage) --------------------
  function loadSession() {
    try {
      const raw = localStorage.getItem(LS_SESSION_KEY);
      state.currentUser = raw ? JSON.parse(raw) : null;
    } catch {
      state.currentUser = null;
    }
    updateAuthHeaderUI();
  }

  function saveSession(user) {
    state.currentUser = user;
    if (user) {
      localStorage.setItem(LS_SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(LS_SESSION_KEY);
    }
    updateAuthHeaderUI();
  }

  function updateAuthHeaderUI() {
    const loginBtn = $('#nav-login-btn');
    const regBtn = $('#nav-register-btn');
    const userChip = $('#nav-user-chip');
    const avatar = $('#nav-user-avatar');
    const nameEl = $('#nav-user-name');
    const roleEl = $('#nav-user-role');

    if (state.currentUser) {
      loginBtn.classList.add('hidden');
      regBtn.classList.add('hidden');
      userChip.classList.remove('hidden');
      avatar.textContent = state.currentUser.name.charAt(0).toUpperCase();
      nameEl.textContent = state.currentUser.name;
      roleEl.textContent = state.currentUser.role === 'teacher'
        ? 'Teacher'
        : `Class ${state.currentUser.grade}`;
    } else {
      loginBtn.classList.remove('hidden');
      regBtn.classList.remove('hidden');
      userChip.classList.add('hidden');
    }
  }

  function getCombinedDemoUsers() {
    let lsUsers = [];
    try {
      lsUsers = JSON.parse(localStorage.getItem(LS_USERS_KEY) || '[]');
    } catch {
      lsUsers = [];
    }
    const mergedMap = new Map();
    [...DEFAULT_DEMO_USERS, ...state.allUsers, ...lsUsers].forEach((u) => {
      mergedMap.set(u.id.toUpperCase(), u);
    });
    return Array.from(mergedMap.values());
  }

  function handleLoginSubmit(e) {
    e.preventDefault();
    const errorBox = $('#login-error');
    errorBox.classList.add('hidden');

    const role = $('#login-role').value;
    const idInput = $('#login-identifier').value.trim().toUpperCase();
    const pwInput = $('#login-password').value;

    const users = getCombinedDemoUsers();
    const match = users.find((u) => u.id.toUpperCase() === idInput && u.role === role);

    if (!match || match.password !== pwInput) {
      errorBox.textContent = `Invalid ${role} ID or passcode. Try the 1-click demo buttons below.`;
      errorBox.classList.remove('hidden');
      return;
    }

    saveSession(match);
    refreshStateFromStorage();
    renderAllDynamicViews();
    showToast(`Welcome back, ${match.name}!`);
    navigateTo(match.role === 'teacher' ? 'teacher' : 'dashboard');
  }

  function handleRegisterSubmit(e) {
    e.preventDefault();
    const errorBox = $('#register-error');
    errorBox.classList.add('hidden');

    const name = $('#reg-name').value.trim();
    const id = $('#reg-roll').value.trim().toUpperCase();
    const grade = $('#reg-grade').value;
    const village = $('#reg-village').value.trim();
    const school = $('#reg-school').value.trim();
    const password = $('#reg-password').value;
    const confirm = $('#reg-confirm').value;

    if (!name || !id || !grade || !village || !school || password.length < 4) {
      errorBox.textContent = 'Please complete all fields (passcode must be at least 4 characters).';
      errorBox.classList.remove('hidden');
      return;
    }

    if (password !== confirm) {
      errorBox.textContent = 'Passcodes do not match. Please re-enter.';
      errorBox.classList.remove('hidden');
      return;
    }

    const existing = getCombinedDemoUsers().find((u) => u.id.toUpperCase() === id);
    if (existing) {
      errorBox.textContent = `Student ID "${id}" is already registered. Please choose another Roll Number or log in.`;
      errorBox.classList.remove('hidden');
      return;
    }

    const newUser = {
      id,
      role: 'student',
      name,
      grade,
      village,
      school,
      password,
      remark: 'Newly enrolled learner'
    };

    const lsUsers = getCombinedDemoUsers();
    lsUsers.push(newUser);
    lsWriteArray(LS_USERS_KEY, lsUsers);

    saveSession(newUser);
    refreshStateFromStorage();
    renderAllDynamicViews();
    e.target.reset();
    showToast(`Account created for ${name} (${id})!`);
    navigateTo('dashboard');
  }

  // -------------------- Client-Side Router --------------------
  const VALID_ROUTES = [
    'home', 'about', 'login', 'register', 'dashboard',
    'subjects', 'lessons', 'materials', 'quiz', 'progress', 'teacher'
  ];

  function navigateTo(route, options = {}) {
    const cleanRoute = VALID_ROUTES.includes(route) ? route : 'home';
    state.currentRoute = cleanRoute;

    if (window.location.hash !== `#${cleanRoute}`) {
      history.replaceState(null, '', `#${cleanRoute}`);
    }

    $$('.page-view').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `page-${cleanRoute}`);
    });

    $$('.nav-link').forEach((link) => {
      const active = link.dataset.route === cleanRoute;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    // Close mobile menu after navigation
    const nav = $('#primary-nav');
    const toggle = $('#mobile-nav-toggle');
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    if (options.subjectFilter) {
      if (cleanRoute === 'lessons' && $('#lesson-subject-filter')) {
        $('#lesson-subject-filter').value = options.subjectFilter;
      }
      if (cleanRoute === 'materials' && $('#material-subject-filter')) {
        $('#material-subject-filter').value = options.subjectFilter;
      }
      if (cleanRoute === 'quiz' && $('#quiz-subject-filter')) {
        $('#quiz-subject-filter').value = options.subjectFilter;
      }
    }

    renderRouteContent(cleanRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderRouteContent(route) {
    switch (route) {
      case 'home':
        renderHomeSubjects();
        break;
      case 'dashboard':
        renderDashboard();
        break;
      case 'subjects':
        renderSubjectsPage();
        break;
      case 'lessons':
        renderLessonsPage();
        break;
      case 'materials':
        renderMaterialsPage();
        break;
      case 'quiz':
        renderQuizHub();
        break;
      case 'progress':
        renderProgressPage();
        break;
      case 'teacher':
        renderTeacherDashboard();
        break;
      default:
        break;
    }
  }

  function renderAllDynamicViews() {
    renderHomeSubjects();
    renderDashboard();
    renderSubjectsPage();
    renderLessonsPage();
    renderMaterialsPage();
    if (!state.activeQuiz) renderQuizHub();
    renderProgressPage();
    renderTeacherDashboard();
  }

  // -------------------- Combined Lessons Helper (Built-in + Teacher Published) --------------------
  function getAllCombinedLessons() {
    const customLessons = state.teacherContent
      .filter((item) => item.type === 'lesson')
      .map((item) => ({
        id: item.id,
        subject: item.subject,
        grade: item.grade,
        duration: '10 min',
        title: `${item.title} (Teacher Added)`,
        isCustom: true,
        objectives: [`Published by ${item.author || 'Teacher'} for Class ${item.grade}.`],
        sections: [{ heading: 'Teacher Classroom Notes', body: item.body }],
        example: 'Classroom Tip: Read carefully and summarize 3 key takeaways in your notebook.',
        check: null
      }));
    return [...LESSONS, ...customLessons];
  }

  // -------------------- 1. Home Subjects Render --------------------
  function renderHomeSubjects() {
    const grid = $('#home-subjects-grid');
    if (!grid) return;

    const allLessons = getAllCombinedLessons();
    grid.innerHTML = SUBJECTS.map((s) => {
      const sLessons = allLessons.filter((l) => l.subject === s.id);
      const pdfCount = STUDY_MATERIALS.filter((m) => m.subject === s.id).length;
      const quizCount = QUIZZES.filter((q) => q.subject === s.id).length;
      const doneCount = sLessons.filter((l) => state.completedLessonIds.has(l.id)).length;
      const pct = sLessons.length ? Math.round((doneCount / sLessons.length) * 100) : 0;
      return `
        <article class="subject-card ${s.cardClass}">
          <div class="subject-card-top">
            <span class="subject-icon-box ${s.cssClass}" aria-hidden="true">${s.iconSvg}</span>
            <span class="badge-blue">Grades ${s.grades[0]}–${s.grades[s.grades.length - 1]}</span>
          </div>
          <h3>${escapeHtml(s.name)}</h3>
          <p class="muted-small">${escapeHtml(s.description)}</p>
          <div class="subject-topics-row">
            ${s.topics.map((t) => `<span class="topic-chip">${escapeHtml(t)}</span>`).join('')}
          </div>
          <div class="subject-meta-pills">
            <span class="badge-green">${sLessons.length} Lessons</span>
            <span class="badge-blue">${pdfCount} PDFs &bull; ${quizCount} Quizzes</span>
          </div>
          <div>
            <div class="prog-bar-item-head" style="font-size:0.78rem;margin-bottom:0.25rem;">
              <span>Progress</span>
              <span>${doneCount}/${sLessons.length} (${pct}%)</span>
            </div>
            <div class="progress-track" style="height:8px;"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="subject-card-actions">
            <button type="button" class="btn btn-sm btn-primary" data-jump-route="lessons" data-jump-subj="${s.id}">Open Lessons</button>
            <button type="button" class="btn btn-sm btn-outline" data-jump-route="quiz" data-jump-subj="${s.id}">Quiz</button>
          </div>
        </article>
      `;
    }).join('');
  }

  // -------------------- 5. Student Dashboard Render --------------------
  function renderDashboard() {
    const user = state.currentUser;
    const isGuest = !user;

    $('#dash-guest-notice').classList.toggle('hidden', !isGuest);
    $('#dash-student-name').textContent = user ? user.name : 'Learner (Guest)';
    $('#dash-school-badge').textContent = user ? user.school : 'Digital Learning Platform';
    $('#dash-student-meta').textContent = user
      ? `${user.id} • Class ${user.grade} • ${user.village}`
      : 'Guest Preview • Sign in to save progress under your Roll Number';

    const allLessons = getAllCombinedLessons();
    const completedCount = state.completedLessonIds.size;
    const totalLessons = allLessons.length;
    const pct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;

    $('#dash-lessons-count').textContent = `${completedCount} / ${totalLessons}`;
    $('#dash-lessons-pct').textContent = `${pct}% curriculum complete`;

    const attempts = state.quizAttempts;
    $('#dash-quizzes-count').textContent = String(attempts.length);
    const avg = attempts.length
      ? `${Math.round(attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length)}%`
      : '--';
    $('#dash-avg-score').textContent = `Average Score: ${avg}`;

    $('#dash-subjects-count').textContent = `${SUBJECTS.length} Subjects`;
    $('#dash-materials-count').textContent = `${STUDY_MATERIALS.length} PDFs`;

    // Subject progress bars
    const barsHtml = SUBJECTS.map((s) => {
      const sLessons = allLessons.filter((l) => l.subject === s.id);
      const sDone = sLessons.filter((l) => state.completedLessonIds.has(l.id)).length;
      const sPct = sLessons.length ? Math.round((sDone / sLessons.length) * 100) : 0;
      return `
        <div>
          <div class="prog-bar-item-head">
            <span>${escapeHtml(s.name)}</span>
            <span>${sDone}/${sLessons.length} lessons (${sPct}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${sPct}%"></div>
          </div>
        </div>
      `;
    }).join('');
    $('#dash-subject-bars').innerHTML = barsHtml;

    // Announcements
    const announcements = state.teacherContent;
    $('#dash-announcements-list').innerHTML = announcements.length
      ? announcements.map((a) => `
        <div class="notice-item">
          <div class="notice-item-head">
            <span>${escapeHtml(a.title)}</span>
            <span class="${a.type === 'lesson' ? 'badge-green' : 'badge-blue'}">${escapeHtml(getSubjectObj(a.subject).short)} • Cl ${escapeHtml(a.grade)}</span>
          </div>
          <p>${escapeHtml(a.body)}</p>
        </div>
      `).join('')
      : '<p class="muted-small">No classroom announcements yet.</p>';

    // Recent quizzes
    const recentEl = $('#dash-recent-quizzes');
    if (attempts.length === 0) {
      recentEl.innerHTML = '<p class="muted-small">You have not attempted a quiz yet. Visit the Quiz Center to test yourself!</p>';
    } else {
      recentEl.innerHTML = `
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr><th>Quiz</th><th>Subject</th><th>Score</th><th>Performance</th></tr>
            </thead>
            <tbody>
              ${attempts.slice(0, 4).map((a) => `
                <tr>
                  <td>${escapeHtml(a.quizTitle)}</td>
                  <td>${escapeHtml(getSubjectObj(a.subject).name)}</td>
                  <td><strong>${a.score}/${a.total} (${a.percentage}%)</strong></td>
                  <td><span class="${a.percentage >= 80 ? 'badge-green' : a.percentage >= 60 ? 'badge-blue' : 'badge-amber'}">${a.percentage >= 80 ? 'Distinction' : a.percentage >= 60 ? 'Passed' : 'Needs Review'}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  // -------------------- 6. Subjects Page Render --------------------
  function renderSubjectsPage() {
    const grid = $('#subjects-full-grid');
    if (!grid) return;

    const gradeFilter = $('#subject-grade-filter')?.value || 'all';
    const allLessons = getAllCombinedLessons();

    grid.innerHTML = SUBJECTS.map((s) => {
      const lessons = allLessons.filter(
        (l) => l.subject === s.id && (gradeFilter === 'all' || l.grade === gradeFilter)
      );
      const pdfs = STUDY_MATERIALS.filter((m) => m.subject === s.id);
      const quizzes = QUIZZES.filter((q) => q.subject === s.id);
      const doneLessons = lessons.filter((l) => state.completedLessonIds.has(l.id)).length;
      const pct = lessons.length ? Math.round((doneLessons / lessons.length) * 100) : 0;

      return `
        <article class="subject-detail-card ${s.cardClass}">
          <div class="subject-card-top">
            <div style="display:flex;align-items:center;gap:0.75rem;">
              <span class="subject-icon-box ${s.cssClass}" aria-hidden="true">${s.iconSvg}</span>
              <div>
                <h2 style="margin:0;font-size:1.25rem;">${escapeHtml(s.name)}</h2>
                <span class="muted-small">Classes ${s.grades.join(', ')}</span>
              </div>
            </div>
            <span class="badge-blue">
              ${lessons.length} Lessons &bull; ${pdfs.length} PDFs &bull; ${quizzes.length} Quizzes
            </span>
          </div>

          <p style="margin:0;color:var(--text-muted);">${escapeHtml(s.description)}</p>

          <div class="subject-topics-row">
            ${s.topics.map((t) => `<span class="topic-chip">${escapeHtml(t)}</span>`).join('')}
          </div>

          <div>
            <div class="prog-bar-item-head">
              <span>Your Completion</span>
              <span>${doneLessons}/${lessons.length} lessons (${pct}%)</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>

          <div class="subject-card-actions">
            <button type="button" class="btn btn-sm btn-primary" data-jump-route="lessons" data-jump-subj="${s.id}">Lessons (${lessons.length})</button>
            <button type="button" class="btn btn-sm btn-secondary" data-jump-route="materials" data-jump-subj="${s.id}">PDFs (${pdfs.length})</button>
            <button type="button" class="btn btn-sm btn-outline" data-jump-route="quiz" data-jump-subj="${s.id}">Quizzes (${quizzes.length})</button>
          </div>
        </article>
      `;
    }).join('');
  }

  // -------------------- 7. Lessons Page Render & Interactive Reader --------------------
  function renderLessonsPage() {
    const listEl = $('#lessons-list');
    const readerEl = $('#lesson-reader');
    if (!listEl || !readerEl) return;

    const search = ($('#lesson-search-input')?.value || '').trim().toLowerCase();
    const subjFilter = $('#lesson-subject-filter')?.value || 'all';
    const allLessons = getAllCombinedLessons();

    const filtered = allLessons.filter((l) => {
      const matchSubj = subjFilter === 'all' || l.subject === subjFilter;
      const matchQuery = !search ||
        l.title.toLowerCase().includes(search) ||
        l.sections.some((sec) => sec.body.toLowerCase().includes(search));
      return matchSubj && matchQuery;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = '<p class="muted-small" style="padding:0.75rem;">No lessons match your search.</p>';
      readerEl.innerHTML = '<p class="muted-small">Adjust your search or subject filter to read a lesson.</p>';
      return;
    }

    if (!filtered.some((l) => l.id === state.activeLessonId)) {
      state.activeLessonId = filtered[0].id;
    }

    listEl.innerHTML = filtered.map((l) => {
      const subj = getSubjectObj(l.subject);
      const isDone = state.completedLessonIds.has(l.id);
      const isActive = l.id === state.activeLessonId;
      return `
        <button type="button" class="lesson-nav-item ${isActive ? 'active' : ''}" data-select-lesson="${escapeHtml(l.id)}">
          <div class="lesson-nav-meta">
            <span class="badge-blue">${escapeHtml(subj.short)} &bull; Cl ${escapeHtml(l.grade)}</span>
            <span>${isDone ? '✓ Done' : escapeHtml(l.duration)}</span>
          </div>
          <span class="lesson-nav-title">${escapeHtml(l.title)}</span>
          <div class="lesson-nav-meta">
            <span>${l.isCustom ? 'Teacher Lesson' : 'Curriculum'}</span>
            ${isDone ? '<span style="color:var(--green-700);font-weight:700;">Completed</span>' : ''}
          </div>
        </button>
      `;
    }).join('');

    const activeIndex = filtered.findIndex((l) => l.id === state.activeLessonId);
    const activeLesson = filtered[activeIndex];
    const isDone = state.completedLessonIds.has(activeLesson.id);
    const subj = getSubjectObj(activeLesson.subject);

    const prevLesson = activeIndex > 0 ? filtered[activeIndex - 1] : null;
    const nextLesson = activeIndex < filtered.length - 1 ? filtered[activeIndex + 1] : null;

    readerEl.innerHTML = `
      <div class="lesson-reader-head">
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
          <span class="badge-blue">${escapeHtml(subj.name)} &bull; Class ${escapeHtml(activeLesson.grade)}</span>
          <span class="badge-green">${escapeHtml(activeLesson.duration)}</span>
          ${isDone ? '<span class="badge-green">✓ Completed</span>' : ''}
        </div>
        <h2>${escapeHtml(activeLesson.title)}</h2>
        <div class="lesson-toolbar">
          <button type="button" class="btn btn-sm btn-outline" id="lesson-read-aloud-btn">
            🔊 Read Aloud
          </button>
          <button type="button" class="btn btn-sm ${isDone ? 'btn-outline' : 'btn-primary'}" id="lesson-complete-btn" data-lesson-id="${escapeHtml(activeLesson.id)}">
            ${isDone ? '✓ Marked Complete' : 'Mark Lesson Complete'}
          </button>
        </div>
      </div>

      <div>
        <h3>Learning Objectives</h3>
        <ul class="check-list">
          ${activeLesson.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
        </ul>
      </div>

      <div class="mt-md">
        ${activeLesson.sections.map((sec) => `
          <section class="lesson-section-block">
            <h3>${escapeHtml(sec.heading)}</h3>
            <p style="margin:0;">${escapeHtml(sec.body)}</p>
          </section>
        `).join('')}
      </div>

      <div class="lesson-example-box">
        <strong>Practical Context &amp; Worked Example:</strong>
        <p style="margin:0.35rem 0 0;">${escapeHtml(activeLesson.example)}</p>
      </div>

      ${activeLesson.check ? `
        <div class="lesson-mini-check" id="lesson-mini-check" data-answer="${activeLesson.check.answerIndex}">
          <h3 style="margin:0 0 0.5rem;">Quick Concept Check</h3>
          <p style="margin:0 0 0.7rem;font-weight:600;">${escapeHtml(activeLesson.check.question)}</p>
          <div style="display:flex;flex-direction:column;gap:0.45rem;">
            ${activeLesson.check.options.map((opt, idx) => `
              <button type="button" class="btn btn-sm btn-outline" style="justify-content:flex-start;" data-check-option="${idx}">
                ${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}
              </button>
            `).join('')}
          </div>
          <p id="lesson-check-feedback" class="muted-small" style="margin-top:0.6rem;font-weight:700;"></p>
        </div>
      ` : ''}

      <div class="lesson-footer-nav">
        <button type="button" class="btn btn-sm btn-outline" ${prevLesson ? `data-select-lesson="${escapeHtml(prevLesson.id)}"` : 'disabled'}>
          &larr; Previous Lesson
        </button>
        <button type="button" class="btn btn-sm btn-primary" ${nextLesson ? `data-select-lesson="${escapeHtml(nextLesson.id)}"` : 'disabled'}>
          Next Lesson &rarr;
        </button>
      </div>
    `;
  }

  function markLessonComplete(lessonId) {
    const lesson = getAllCombinedLessons().find((l) => l.id === lessonId);
    if (!lesson) return;
    const studentId = getActiveStudentId();
    const key = `${studentId}::${lessonId}`;

    const allProgress = lsReadArray(LS_PROGRESS_KEY);
    const record = {
      key,
      studentId,
      lessonId,
      lessonTitle: lesson.title,
      subject: lesson.subject,
      completedAt: new Date().toISOString()
    };

    const existingIdx = allProgress.findIndex((p) => p.key === key);
    if (existingIdx >= 0) {
      allProgress[existingIdx] = record;
    } else {
      allProgress.push(record);
    }

    lsWriteArray(LS_PROGRESS_KEY, allProgress);
    refreshStateFromStorage();
    renderAllDynamicViews();
    showToast(`Great job! Marked "${lesson.title}" complete.`);
  }

  function toggleReadAloud(lesson) {
    if (!('speechSynthesis' in window)) {
      showToast('Read Aloud (Speech Synthesis) is not supported in this browser.', 'warn');
      return;
    }
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      const btn = $('#lesson-read-aloud-btn');
      if (btn) btn.textContent = '🔊 Read Aloud';
      return;
    }

    const fullText = `${lesson.title}. ${lesson.sections.map((s) => `${s.heading}. ${s.body}`).join(' ')} ${lesson.example}`;
    const utter = new SpeechSynthesisUtterance(fullText);
    utter.rate = 0.95;
    utter.onend = () => {
      const btn = $('#lesson-read-aloud-btn');
      if (btn) btn.textContent = '🔊 Read Aloud';
    };
    window.speechSynthesis.speak(utter);
    const btn = $('#lesson-read-aloud-btn');
    if (btn) btn.textContent = '⏹ Stop Audio';
  }

  // -------------------- 8. Study Materials (PDFs) --------------------
  function renderMaterialsPage() {
    const grid = $('#materials-grid');
    if (!grid) return;

    const subjFilter = $('#material-subject-filter')?.value || 'all';
    const filtered = STUDY_MATERIALS.filter(
      (m) => subjFilter === 'all' || m.subject === subjFilter
    );

    if (filtered.length === 0) {
      grid.innerHTML = '<div class="card"><p class="muted-small">No study materials match the current filter.</p></div>';
      return;
    }

    grid.innerHTML = filtered.map((m) => {
      const subj = getSubjectObj(m.subject);
      return `
        <article class="material-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <span class="badge-blue">${escapeHtml(subj.name)} &bull; ${escapeHtml(m.grade)}</span>
            <span class="badge-green">PDF Guide</span>
          </div>
          <h3>${escapeHtml(m.title)}</h3>
          <p>${escapeHtml(m.summary)}</p>
          <span class="muted-small">Format: PDF Document (${escapeHtml(m.sizeLabel)})</span>
          <div class="material-actions">
            <button type="button" class="btn btn-sm btn-primary" data-view-pdf="${escapeHtml(m.id)}">View PDF</button>
            <button type="button" class="btn btn-sm btn-outline" data-download-pdf="${escapeHtml(m.id)}">Download</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function openPdfModal(materialId) {
    const material = STUDY_MATERIALS.find((m) => m.id === materialId);
    if (!material) return;

    const modal = $('#pdf-modal');
    const titleEl = $('#pdf-modal-title');
    const metaEl = $('#pdf-modal-meta');
    const frameEl = $('#pdf-preview-frame');
    const dlLink = $('#pdf-modal-download');

    titleEl.textContent = material.title;
    metaEl.textContent = `${getSubjectObj(material.subject).name} • ${material.grade} • ${material.sizeLabel}`;
    frameEl.src = material.url;
    dlLink.href = material.url;
    dlLink.download = material.url.split('/').pop();
    modal.classList.remove('hidden');
  }

  function downloadPdfDirect(materialId) {
    const material = STUDY_MATERIALS.find((m) => m.id === materialId);
    if (!material) return;
    const a = document.createElement('a');
    a.href = material.url;
    a.download = material.url.split('/').pop();
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(`Downloading ${material.title}...`);
  }

  // -------------------- 9. Interactive Quiz Engine --------------------
  function renderQuizHub() {
    const hub = $('#quiz-hub-view');
    const runner = $('#quiz-runner-view');
    const results = $('#quiz-results-view');
    if (!hub) return;

    if (state.activeQuiz) {
      hub.classList.add('hidden');
      return;
    }

    hub.classList.remove('hidden');
    runner.classList.add('hidden');
    results.classList.add('hidden');

    const filter = $('#quiz-subject-filter')?.value || 'all';
    const filtered = QUIZZES.filter((q) => filter === 'all' || q.subject === filter);

    hub.innerHTML = filtered.map((q) => {
      const subj = getSubjectObj(q.subject);
      const prevAttempt = state.quizAttempts.find((a) => a.quizId === q.id);
      return `
        <article class="quiz-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <span class="badge-blue">${escapeHtml(subj.name)} &bull; ${escapeHtml(q.grade)}</span>
            <span class="badge-green">${q.questions.length} Questions</span>
          </div>
          <h2 style="margin:0.15rem 0;font-size:1.2rem;">${escapeHtml(q.title)}</h2>
          <p class="muted-small">${q.questions.length} Multiple-Choice Questions &bull; Est. ${q.timeMinutes} mins &bull; Instant Auto-Scoring</p>
          ${prevAttempt ? `<p class="muted-small" style="color:var(--green-700);font-weight:700;">Last Score: ${prevAttempt.score}/${prevAttempt.total} (${prevAttempt.percentage}%)</p>` : ''}
          <div class="subject-card-actions">
            <button type="button" class="btn btn-sm btn-primary" data-start-quiz="${escapeHtml(q.id)}">Start Quiz</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function startQuiz(quizId) {
    const quiz = QUIZZES.find((q) => q.id === quizId);
    if (!quiz) return;

    if (state.quizTimerId) clearInterval(state.quizTimerId);

    state.activeQuiz = {
      quiz,
      currentIndex: 0,
      answers: new Array(quiz.questions.length).fill(null),
      secondsLeft: quiz.timeMinutes * 60,
      startedAt: Date.now()
    };

    $('#quiz-hub-view').classList.add('hidden');
    $('#quiz-results-view').classList.add('hidden');
    $('#quiz-runner-view').classList.remove('hidden');

    renderActiveQuizRunner();

    state.quizTimerId = setInterval(() => {
      if (!state.activeQuiz) {
        clearInterval(state.quizTimerId);
        return;
      }
      state.activeQuiz.secondsLeft--;
      const timerEl = $('#quiz-timer-display');
      if (timerEl) {
        const mins = Math.floor(Math.max(0, state.activeQuiz.secondsLeft) / 60);
        const secs = Math.max(0, state.activeQuiz.secondsLeft) % 60;
        timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }
      if (state.activeQuiz.secondsLeft <= 0) {
        clearInterval(state.quizTimerId);
        submitActiveQuiz(true);
      }
    }, 1000);
  }

  function renderActiveQuizRunner() {
    const runner = $('#quiz-runner-view');
    const session = state.activeQuiz;
    if (!runner || !session) return;

    const { quiz, currentIndex, answers, secondsLeft } = session;
    const q = quiz.questions[currentIndex];
    const mins = Math.floor(Math.max(0, secondsLeft) / 60);
    const secs = Math.max(0, secondsLeft) % 60;

    runner.innerHTML = `
      <div class="quiz-runner-top">
        <div>
          <span class="badge-blue">${escapeHtml(getSubjectObj(quiz.subject).name)}</span>
          <h2 style="margin:0.3rem 0 0;">${escapeHtml(quiz.title)}</h2>
        </div>
        <div style="display:flex;align-items:center;gap:0.75rem;">
          <span class="badge-green" id="quiz-timer-display">${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}</span>
          <button type="button" class="btn btn-sm btn-outline-danger" id="quiz-exit-btn">Exit Quiz</button>
        </div>
      </div>

      <div class="question-palette" aria-label="Question navigator">
        ${quiz.questions.map((_, idx) => {
          const cls = [
            'palette-btn',
            idx === currentIndex ? 'current' : '',
            answers[idx] !== null ? 'answered' : ''
          ].filter(Boolean).join(' ');
          return `<button type="button" class="${cls}" data-jump-q="${idx}">${idx + 1}</button>`;
        }).join('')}
      </div>

      <div>
        <span class="muted-small">Question ${currentIndex + 1} of ${quiz.questions.length}</span>
        <h3 style="margin:0.35rem 0 0;">${escapeHtml(q.q)}</h3>
        <div class="quiz-options-list">
          ${q.options.map((opt, optIdx) => {
            const selected = answers[currentIndex] === optIdx;
            return `
              <label class="quiz-option-label ${selected ? 'selected' : ''}">
                <input type="radio" name="quiz-opt" value="${optIdx}" ${selected ? 'checked' : ''}>
                <span>${String.fromCharCode(65 + optIdx)}. ${escapeHtml(opt)}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="lesson-footer-nav">
        <button type="button" class="btn btn-sm btn-outline" id="quiz-prev-btn" ${currentIndex === 0 ? 'disabled' : ''}>&larr; Previous</button>
        <div style="display:flex;gap:0.5rem;">
          ${currentIndex < quiz.questions.length - 1
            ? '<button type="button" class="btn btn-sm btn-secondary" id="quiz-next-btn">Next Question &rarr;</button>'
            : ''}
          <button type="button" class="btn btn-sm btn-primary" id="quiz-submit-btn">Submit &amp; Score Quiz</button>
        </div>
      </div>
    `;
  }

  function submitActiveQuiz(autoTimeout = false) {
    if (!state.activeQuiz) return;
    if (state.quizTimerId) clearInterval(state.quizTimerId);

    const { quiz, answers } = state.activeQuiz;
    let score = 0;
    const review = quiz.questions.map((q, idx) => {
      const picked = answers[idx];
      const isCorrect = picked === q.answer;
      if (isCorrect) score++;
      return { q, picked, isCorrect };
    });

    const total = quiz.questions.length;
    const percentage = Math.round((score / total) * 100);
    const studentId = getActiveStudentId();

    const attempt = {
      attemptId: `att-${Date.now()}`,
      studentId,
      quizId: quiz.id,
      quizTitle: quiz.title,
      subject: quiz.subject,
      score,
      total,
      percentage,
      answers,
      submittedAt: new Date().toISOString()
    };

    const allAttempts = lsReadArray(LS_ATTEMPTS_KEY);
    allAttempts.push(attempt);
    lsWriteArray(LS_ATTEMPTS_KEY, allAttempts);

    state.activeQuiz = null;
    refreshStateFromStorage();
    renderQuizResults(quiz, score, total, percentage, review, autoTimeout);
    renderAllDynamicViews();
    showToast(`Quiz graded: ${score}/${total} (${percentage}%)`);
  }

  function renderQuizResults(quiz, score, total, percentage, review, autoTimeout) {
    $('#quiz-runner-view').classList.add('hidden');
    $('#quiz-hub-view').classList.add('hidden');
    const resultsEl = $('#quiz-results-view');
    resultsEl.classList.remove('hidden');

    const gradeLabel = percentage >= 80
      ? 'Excellent Mastery!'
      : percentage >= 60
        ? 'Good Progress — Keep Practicing!'
        : 'Review the Lesson & Try Again!';

    resultsEl.innerHTML = `
      <div class="quiz-result-hero">
        <div>
          <span class="badge-green">${autoTimeout ? 'Time Up — Auto-Graded' : 'Automatic Scoring Complete'}</span>
          <h2 style="margin:0.4rem 0 0.2rem;">${escapeHtml(quiz.title)}</h2>
          <p style="margin:0;font-weight:700;color:var(--blue-800);">${gradeLabel}</p>
          <p class="muted-small">Score: ${score} out of ${total} &bull; Saved to localStorage</p>
        </div>
        <div class="score-circle" aria-label="Score percentage">${percentage}%</div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-bottom:1.25rem;">
        <button type="button" class="btn btn-sm btn-primary" data-start-quiz="${escapeHtml(quiz.id)}">Retake Quiz</button>
        <button type="button" class="btn btn-sm btn-outline" id="quiz-back-hub-btn">Back to All Quizzes</button>
        <button type="button" class="btn btn-sm btn-outline-blue" data-jump-route="progress">View Progress Tracking</button>
      </div>

      <h3>Answer Review &amp; Explanations</h3>
      ${review.map((item, idx) => `
        <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
          <strong>Q${idx + 1}. ${escapeHtml(item.q.q)}</strong>
          <p style="margin:0.35rem 0;">
            Your Answer: <strong>${item.picked !== null ? escapeHtml(item.q.options[item.picked]) : 'Not answered'}</strong>
            &bull; Correct Answer: <strong style="color:var(--green-700);">${escapeHtml(item.q.options[item.q.answer])}</strong>
          </p>
          <p class="muted-small">${escapeHtml(item.q.explanation)}</p>
        </div>
      `).join('')}
    `;
  }

  // -------------------- 10. Progress Tracking Page --------------------
  function renderProgressPage() {
    const allLessons = getAllCombinedLessons();
    const done = state.completedLessonIds.size;
    const totalLessons = allLessons.length;
    const overallPct = totalLessons ? Math.round((done / totalLessons) * 100) : 0;

    if ($('#prog-overall-pct')) {
      $('#prog-overall-pct').textContent = `${overallPct}%`;
      $('#prog-lessons-fraction').textContent = `${done} of ${totalLessons} lessons completed`;
    }

    const attempts = state.quizAttempts;
    const avg = attempts.length
      ? `${Math.round(attempts.reduce((s, a) => s + a.percentage, 0) / attempts.length)}%`
      : '--';
    if ($('#prog-avg-quiz')) {
      $('#prog-avg-quiz').textContent = avg;
      $('#prog-total-attempts').textContent = `${attempts.length} quiz attempts recorded`;
    }

    const bestScore = attempts.length
      ? `${Math.max(...attempts.map((a) => a.percentage))}%`
      : '--';
    if ($('#prog-best-score')) {
      $('#prog-best-score').textContent = bestScore;
    }

    if ($('#prog-mastery-level')) {
      const avgNum = attempts.length
        ? Math.round(attempts.reduce((s, a) => s + a.percentage, 0) / attempts.length)
        : 0;
      $('#prog-mastery-level').textContent = (overallPct >= 75 && avgNum >= 80)
        ? 'Scholar'
        : (done >= 2 || attempts.length >= 2)
          ? 'Rising Star'
          : 'Starter';
    }

    const breakdownEl = $('#prog-subject-breakdown');
    if (breakdownEl) {
      breakdownEl.innerHTML = SUBJECTS.map((s) => {
        const sLessons = allLessons.filter((l) => l.subject === s.id);
        const sDone = sLessons.filter((l) => state.completedLessonIds.has(l.id)).length;
        const lPct = sLessons.length ? Math.round((sDone / sLessons.length) * 100) : 0;
        const sAttempts = attempts.filter((a) => a.subject === s.id);
        const sAvg = sAttempts.length
          ? `${Math.round(sAttempts.reduce((sum, a) => sum + a.percentage, 0) / sAttempts.length)}% avg quiz`
          : 'No quizzes yet';
        return `
          <div>
            <div class="prog-bar-item-head">
              <span>${escapeHtml(s.name)}</span>
              <span>${sDone}/${sLessons.length} lessons &bull; ${sAvg}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${lPct}%"></div></div>
          </div>
        `;
      }).join('');
    }

    const completedListEl = $('#prog-completed-lessons-list');
    if (completedListEl) {
      const activeId = getActiveStudentId();
      const myProgress = state.allStudentProgress
        .filter((p) => p.studentId === activeId)
        .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));

      completedListEl.innerHTML = myProgress.length
        ? myProgress.map((item) => {
          const lessonObj = allLessons.find((l) => l.id === item.lessonId);
          const title = item.lessonTitle || (lessonObj ? lessonObj.title : item.lessonId);
          return `
            <div class="sync-item">
              <div class="sync-item-head">
                <span>${escapeHtml(title)}</span>
                <span class="badge-green">${escapeHtml(getSubjectObj(item.subject).short)}</span>
              </div>
              <span class="muted-small">Completed ${formatDateTime(item.completedAt)}</span>
            </div>
          `;
        }).join('')
        : '<p class="muted-small">No lessons completed yet. Open the Lessons page and click "Mark Lesson Complete".</p>';
    }

    const tbody = $('#prog-quiz-history-body');
    if (tbody) {
      tbody.innerHTML = attempts.length
        ? attempts.map((a) => `
          <tr>
            <td>${escapeHtml(formatDateTime(a.submittedAt))}</td>
            <td>${escapeHtml(a.quizTitle)}</td>
            <td>${escapeHtml(getSubjectObj(a.subject).name)}</td>
            <td>${a.score} / ${a.total}</td>
            <td><strong>${a.percentage}%</strong></td>
            <td><span class="${a.percentage >= 80 ? 'badge-green' : a.percentage >= 60 ? 'badge-blue' : 'badge-amber'}">${a.percentage >= 80 ? 'Distinction' : a.percentage >= 60 ? 'Passed' : 'Needs Review'}</span></td>
          </tr>
        `).join('')
        : '<tr><td colspan="6" class="muted-small">No quiz attempts recorded yet for this account.</td></tr>';
    }
  }

  function exportProgressJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      student: state.currentUser || { id: 'GUEST-PREVIEW', name: 'Guest Learner' },
      completedLessons: Array.from(state.completedLessonIds),
      quizAttempts: state.quizAttempts
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `digital-learning-platform-progress-${getActiveStudentId()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast('Exported student progress JSON.');
  }

  // -------------------- 11. Teacher Dashboard --------------------
  function renderTeacherDashboard() {
    const students = getCombinedDemoUsers().filter((u) => u.role === 'student');
    const allAttempts = state.allQuizAttempts || [];
    const allProgress = state.allStudentProgress || [];
    const customLessons = state.teacherContent.filter((c) => c.type === 'lesson');

    if ($('#tch-student-count')) $('#tch-student-count').textContent = String(students.length);

    const classAvg = allAttempts.length
      ? `${Math.round(allAttempts.reduce((s, a) => s + a.percentage, 0) / allAttempts.length)}%`
      : '--';
    if ($('#tch-class-avg')) $('#tch-class-avg').textContent = classAvg;
    if ($('#tch-custom-lessons-count')) $('#tch-custom-lessons-count').textContent = String(customLessons.length);
    if ($('#tch-total-submissions')) $('#tch-total-submissions').textContent = String(allAttempts.length);

    // Subject analytics
    const analyticsEl = $('#teacher-subject-analytics');
    if (analyticsEl) {
      analyticsEl.innerHTML = SUBJECTS.map((s) => {
        const subAtt = allAttempts.filter((a) => a.subject === s.id);
        const avgPct = subAtt.length
          ? Math.round(subAtt.reduce((sum, a) => sum + a.percentage, 0) / subAtt.length)
          : 0;
        return `
          <div>
            <div class="prog-bar-item-head">
              <span>${escapeHtml(s.name)} (${subAtt.length} attempts)</span>
              <span>${subAtt.length ? `${avgPct}% class avg` : 'No attempts yet'}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${avgPct}%"></div></div>
          </div>
        `;
      }).join('');
    }

    // Published teacher content
    const pubList = $('#teacher-published-list');
    if (pubList) {
      pubList.innerHTML = state.teacherContent.length
        ? state.teacherContent.map((item) => `
          <div class="notice-item">
            <div class="notice-item-head">
              <span>${escapeHtml(item.title)}</span>
              <div style="display:flex;gap:0.4rem;align-items:center;">
                <span class="${item.type === 'lesson' ? 'badge-green' : 'badge-blue'}">${item.type === 'lesson' ? 'Lesson' : 'Notice'}</span>
                <button type="button" class="btn-mini btn-outline-danger" data-delete-teacher-item="${escapeHtml(item.id)}" title="Delete">×</button>
              </div>
            </div>
            <p>${escapeHtml(item.body)}</p>
          </div>
        `).join('')
        : '<p class="muted-small">No custom lessons or announcements published yet.</p>';
    }

    // Student Roster
    const search = ($('#teacher-student-search')?.value || '').trim().toLowerCase();
    const gradeFilter = $('#teacher-grade-filter')?.value || 'all';
    const filteredStudents = students.filter((st) => {
      const matchGrade = gradeFilter === 'all' || String(st.grade) === gradeFilter;
      const matchQuery = !search ||
        st.name.toLowerCase().includes(search) ||
        st.id.toLowerCase().includes(search) ||
        st.village.toLowerCase().includes(search) ||
        st.school.toLowerCase().includes(search);
      return matchGrade && matchQuery;
    });

    const rosterBody = $('#teacher-roster-body');
    if (rosterBody) {
      rosterBody.innerHTML = filteredStudents.length
        ? filteredStudents.map((st) => {
          const stLessons = allProgress.filter((p) => p.studentId === st.id).length;
          const stAttempts = allAttempts.filter((a) => a.studentId === st.id);
          const stAvg = stAttempts.length
            ? `${Math.round(stAttempts.reduce((sum, a) => sum + a.percentage, 0) / stAttempts.length)}%`
            : '--';
          return `
            <tr>
              <td><code>${escapeHtml(st.id)}</code></td>
              <td><strong>${escapeHtml(st.name)}</strong></td>
              <td>Class ${escapeHtml(st.grade)}</td>
              <td>${escapeHtml(st.village)} &bull; ${escapeHtml(st.school)}</td>
              <td>${stLessons}</td>
              <td><strong>${stAvg}</strong> (${stAttempts.length})</td>
              <td>${escapeHtml(st.remark || '—')}</td>
              <td><button type="button" class="btn btn-sm btn-outline" data-inspect-student="${escapeHtml(st.id)}">Inspect</button></td>
            </tr>
          `;
        }).join('')
        : '<tr><td colspan="8" class="muted-small">No students match your filter.</td></tr>';
    }
  }

  function handleTeacherPublish(e) {
    e.preventDefault();
    const type = $('#tch-item-type').value;
    const subject = $('#tch-item-subject').value;
    const grade = $('#tch-item-grade').value;
    const title = $('#tch-item-title').value.trim();
    const body = $('#tch-item-body').value.trim();

    if (!title || !body) return;

    const entry = {
      id: `tch-${Date.now()}`,
      type,
      subject,
      grade,
      title,
      body,
      author: state.currentUser?.name || 'Sunita Verma',
      createdAt: new Date().toISOString()
    };

    const list = lsReadArray(LS_TEACHER_CONTENT_KEY);
    list.push(entry);
    lsWriteArray(LS_TEACHER_CONTENT_KEY, list);
    refreshStateFromStorage();
    e.target.reset();
    renderAllDynamicViews();
    showToast(`Published "${title}" to classroom!`);
  }

  function openStudentInspectModal(studentId) {
    const student = getCombinedDemoUsers().find((u) => u.id === studentId);
    if (!student) return;
    const stAttempts = (state.allQuizAttempts || []).filter((a) => a.studentId === studentId);
    const stLessons = (state.allStudentProgress || []).filter((p) => p.studentId === studentId);

    $('#student-modal-title').textContent = `${student.name} (${student.id})`;
    $('#student-modal-body').innerHTML = `
      <p><strong>Class:</strong> ${escapeHtml(student.grade)} &bull; <strong>School:</strong> ${escapeHtml(student.school)} (${escapeHtml(student.village)})</p>
      <p><strong>Lessons Completed:</strong> ${stLessons.length} &bull; <strong>Quiz Attempts:</strong> ${stAttempts.length}</p>
      <div class="mt-md">
        <h3 style="margin:0 0 0.5rem;">Quiz History</h3>
        ${stAttempts.length
          ? `<ul class="check-list">${stAttempts.map((a) => `<li><strong>${escapeHtml(a.quizTitle)}</strong>: ${a.score}/${a.total} (${a.percentage}%)</li>`).join('')}</ul>`
          : '<p class="muted-small">No quizzes attempted yet.</p>'}
      </div>
      <form id="teacher-remark-form" class="auth-form mt-md" data-student-id="${escapeHtml(student.id)}">
        <div class="form-group">
          <label for="teacher-remark-input">Update Teacher Remark (saved in localStorage)</label>
          <input type="text" id="teacher-remark-input" value="${escapeHtml(student.remark || '')}" required>
        </div>
        <button type="submit" class="btn btn-sm btn-primary">Save Teacher Remark</button>
      </form>
    `;
    $('#student-detail-modal').classList.remove('hidden');
  }

  function exportClassCsv() {
    const students = getCombinedDemoUsers().filter((u) => u.role === 'student');
    const allAttempts = state.allQuizAttempts || [];
    const allProgress = state.allStudentProgress || [];
    const rows = [
      ['RollNo', 'Name', 'Grade', 'Village', 'School', 'LessonsCompleted', 'QuizAttempts', 'AverageScorePct', 'TeacherRemark']
    ];
    students.forEach((st) => {
      const lCount = allProgress.filter((p) => p.studentId === st.id).length;
      const att = allAttempts.filter((a) => a.studentId === st.id);
      const avg = att.length ? Math.round(att.reduce((s, a) => s + a.percentage, 0) / att.length) : 0;
      rows.push([
        st.id,
        `"${st.name.replace(/"/g, '""')}"`,
        st.grade,
        `"${st.village.replace(/"/g, '""')}"`,
        `"${st.school.replace(/"/g, '""')}"`,
        lCount,
        att.length,
        avg,
        `"${(st.remark || '').replace(/"/g, '""')}"`
      ]);
    });

    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'digital-learning-platform-classroom-report.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast('Exported classroom CSV report.');
  }

  // -------------------- Global Event Delegation & Listeners --------------------
  function bindEvents() {
    // Route links
    document.addEventListener('click', (e) => {
      const routeEl = e.target.closest('[data-route]');
      if (routeEl) {
        e.preventDefault();
        navigateTo(routeEl.dataset.route);
        return;
      }

      const jumpEl = e.target.closest('[data-jump-route]');
      if (jumpEl) {
        navigateTo(jumpEl.dataset.jumpRoute, { subjectFilter: jumpEl.dataset.jumpSubj });
        return;
      }

      const selectLessonBtn = e.target.closest('[data-select-lesson]');
      if (selectLessonBtn && !selectLessonBtn.disabled) {
        if (window.speechSynthesis && window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
        }
        state.activeLessonId = selectLessonBtn.dataset.selectLesson;
        renderLessonsPage();
        return;
      }

      const checkOptBtn = e.target.closest('[data-check-option]');
      if (checkOptBtn) {
        const box = $('#lesson-mini-check');
        const feedback = $('#lesson-check-feedback');
        if (box && feedback) {
          const picked = Number(checkOptBtn.dataset.checkOption);
          const ans = Number(box.dataset.answer);
          if (picked === ans) {
            feedback.textContent = '✓ Correct! Well understood.';
            feedback.style.color = 'var(--green-700)';
          } else {
            feedback.textContent = 'Not quite — review the section above and try another option.';
            feedback.style.color = 'var(--danger-600)';
          }
        }
        return;
      }

      if (e.target.closest('#lesson-read-aloud-btn')) {
        const lesson = getAllCombinedLessons().find((l) => l.id === state.activeLessonId);
        if (lesson) toggleReadAloud(lesson);
        return;
      }

      const completeLessonBtn = e.target.closest('#lesson-complete-btn');
      if (completeLessonBtn) {
        markLessonComplete(completeLessonBtn.dataset.lessonId);
        return;
      }

      const viewPdfBtn = e.target.closest('[data-view-pdf]');
      if (viewPdfBtn) {
        openPdfModal(viewPdfBtn.dataset.viewPdf);
        return;
      }

      const dlPdfBtn = e.target.closest('[data-download-pdf]');
      if (dlPdfBtn) {
        downloadPdfDirect(dlPdfBtn.dataset.downloadPdf);
        return;
      }

      const startQuizBtn = e.target.closest('[data-start-quiz]');
      if (startQuizBtn) {
        startQuiz(startQuizBtn.dataset.startQuiz);
        return;
      }

      const jumpQBtn = e.target.closest('[data-jump-q]');
      if (jumpQBtn && state.activeQuiz) {
        state.activeQuiz.currentIndex = Number(jumpQBtn.dataset.jumpQ);
        renderActiveQuizRunner();
        return;
      }

      if (e.target.closest('#quiz-prev-btn') && state.activeQuiz) {
        state.activeQuiz.currentIndex = Math.max(0, state.activeQuiz.currentIndex - 1);
        renderActiveQuizRunner();
        return;
      }

      if (e.target.closest('#quiz-next-btn') && state.activeQuiz) {
        state.activeQuiz.currentIndex = Math.min(
          state.activeQuiz.quiz.questions.length - 1,
          state.activeQuiz.currentIndex + 1
        );
        renderActiveQuizRunner();
        return;
      }

      if (e.target.closest('#quiz-submit-btn')) {
        submitActiveQuiz(false);
        return;
      }

      if (e.target.closest('#quiz-exit-btn')) {
        if (state.quizTimerId) clearInterval(state.quizTimerId);
        state.activeQuiz = null;
        renderQuizHub();
        return;
      }

      if (e.target.closest('#quiz-back-hub-btn')) {
        state.activeQuiz = null;
        renderQuizHub();
        return;
      }

      const inspectBtn = e.target.closest('[data-inspect-student]');
      if (inspectBtn) {
        openStudentInspectModal(inspectBtn.dataset.inspectStudent);
        return;
      }

      const delTchBtn = e.target.closest('[data-delete-teacher-item]');
      if (delTchBtn) {
        const updated = lsReadArray(LS_TEACHER_CONTENT_KEY).filter(
          (item) => item.id !== delTchBtn.dataset.deleteTeacherItem
        );
        lsWriteArray(LS_TEACHER_CONTENT_KEY, updated);
        refreshStateFromStorage();
        renderAllDynamicViews();
        showToast('Removed published item.', 'info');
        return;
      }

      const closeModalEl = e.target.closest('[data-close-modal]');
      if (closeModalEl) {
        const modal = document.getElementById(closeModalEl.dataset.closeModal);
        if (modal) modal.classList.add('hidden');
        if (closeModalEl.dataset.closeModal === 'pdf-modal') {
          $('#pdf-preview-frame').src = 'about:blank';
        }
      }
    });

    // Close modals with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['pdf-modal', 'student-detail-modal'].forEach((modalId) => {
          const modal = document.getElementById(modalId);
          if (modal && !modal.classList.contains('hidden')) {
            modal.classList.add('hidden');
            if (modalId === 'pdf-modal') {
              $('#pdf-preview-frame').src = 'about:blank';
            }
          }
        });
      }
    });

    // Radio selection inside active quiz
    document.addEventListener('change', (e) => {
      if (e.target.name === 'quiz-opt' && state.activeQuiz) {
        state.activeQuiz.answers[state.activeQuiz.currentIndex] = Number(e.target.value);
        renderActiveQuizRunner();
      }
    });

    // Mobile nav toggle & outside-click close
    $('#mobile-nav-toggle')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const nav = $('#primary-nav');
      const isOpen = nav.classList.toggle('open');
      $('#mobile-nav-toggle').setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      const nav = $('#primary-nav');
      const toggle = $('#mobile-nav-toggle');
      if (nav && nav.classList.contains('open') && !e.target.closest('.site-header')) {
        nav.classList.remove('open');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Login role tabs
    $$('[data-login-role]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const role = tab.dataset.loginRole;
        $('#login-role').value = role;
        $$('[data-login-role]').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
      });
    });

    // Demo login quick buttons
    $('#demo-student-login-btn')?.addEventListener('click', () => {
      $('#tab-role-student').click();
      $('#login-identifier').value = 'STU-101';
      $('#login-password').value = 'learn123';
      $('#login-form').requestSubmit();
    });

    $('#demo-teacher-login-btn')?.addEventListener('click', () => {
      $('#tab-role-teacher').click();
      $('#login-identifier').value = 'TCH-01';
      $('#login-password').value = 'teach123';
      $('#login-form').requestSubmit();
    });

    $('#login-form')?.addEventListener('submit', handleLoginSubmit);
    $('#register-form')?.addEventListener('submit', handleRegisterSubmit);

    $('#logout-btn')?.addEventListener('click', () => {
      saveSession(null);
      refreshStateFromStorage();
      renderAllDynamicViews();
      showToast('Signed out of demo session.', 'info');
      navigateTo('home');
    });

    // Filter controls
    $('#subject-grade-filter')?.addEventListener('change', renderSubjectsPage);
    $('#lesson-search-input')?.addEventListener('input', renderLessonsPage);
    $('#lesson-subject-filter')?.addEventListener('change', renderLessonsPage);
    $('#material-subject-filter')?.addEventListener('change', renderMaterialsPage);
    $('#quiz-subject-filter')?.addEventListener('change', renderQuizHub);
    $('#export-progress-btn')?.addEventListener('click', exportProgressJson);

    $('#reset-demo-progress-btn')?.addEventListener('click', () => {
      const studentId = getActiveStudentId();
      lsWriteArray(
        LS_PROGRESS_KEY,
        lsReadArray(LS_PROGRESS_KEY).filter((x) => x.studentId !== studentId)
      );
      lsWriteArray(
        LS_ATTEMPTS_KEY,
        lsReadArray(LS_ATTEMPTS_KEY).filter((x) => x.studentId !== studentId)
      );
      refreshStateFromStorage();
      renderAllDynamicViews();
      showToast('Cleared progress for current user.', 'info');
    });

    // Teacher Dashboard actions
    $('#teacher-publish-form')?.addEventListener('submit', handleTeacherPublish);
    $('#teacher-student-search')?.addEventListener('input', renderTeacherDashboard);
    $('#teacher-grade-filter')?.addEventListener('change', renderTeacherDashboard);
    $('#teacher-export-csv-btn')?.addEventListener('click', exportClassCsv);

    document.addEventListener('submit', (e) => {
      if (e.target.id === 'teacher-remark-form') {
        e.preventDefault();
        const studentId = e.target.dataset.studentId;
        const remark = $('#teacher-remark-input').value.trim();
        const users = getCombinedDemoUsers();
        const target = users.find((u) => u.id === studentId);
        if (target) {
          target.remark = remark;
          lsWriteArray(LS_USERS_KEY, users);
          refreshStateFromStorage();
          renderTeacherDashboard();
          $('#student-detail-modal').classList.add('hidden');
          showToast(`Saved remark for ${target.name}.`);
        }
      }
    });

    window.addEventListener('hashchange', () => {
      const hashRoute = window.location.hash.replace('#', '') || 'home';
      if (hashRoute !== state.currentRoute) {
        navigateTo(hashRoute);
      }
    });
  }

  // -------------------- Initialization --------------------
  function init() {
    try {
      seedInitialDataIfNeeded();
      loadSession();
      refreshStateFromStorage();
      bindEvents();

      const initialHash = window.location.hash.replace('#', '') || 'home';
      navigateTo(initialHash);
      renderAllDynamicViews();
    } catch (err) {
      console.error('Initialization error:', err);
      showToast('Initialization warning. Check browser storage permissions.', 'error');
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
