/**
 * ResumeRx Centralized Content & Literals Configuration
 *
 * This configuration file contains all user-facing copy, headings, button texts,
 * placeholders, badges, status labels, tooltips, and error messages for the entire application.
 * Changing any literal string here automatically updates it across all screens.
 */

export const SITE_CONTENT = {
  // ---------------------------------------------------------------------------
  // Brand & Global Identifiers
  // ---------------------------------------------------------------------------
  brand: {
    name: 'ResumeRx',
    namePrefix: 'Resume',
    nameSuffix: 'Rx',
    tagline: 'Smarter Resume. Better Chances.',
    metaTitle: 'ResumeRx — Evaluate • Elevate • Exceed',
    metaDescription:
      'Compare your resume with job descriptions to get a match score, identify skill gaps, and access resources to fill them — plus expert tips to tailor your resume.',
  },

  // ---------------------------------------------------------------------------
  // Navigation Bar (Header)
  // ---------------------------------------------------------------------------
  nav: {
    links: [
      { label: 'How it Works', href: '#how-it-works', enabled: true },
      { label: 'Features', href: '#features', enabled: true },
      { label: 'Resources', href: '/resources', enabled: true },
      { label: 'About', href: '/about', enabled: true },
    ],
    ctaButton: 'Get Started',
    ctaAriaLabel: 'Get started analyzing your resume',
  },

  // ---------------------------------------------------------------------------
  // Screen 0: Home Hero Page ( / )
  // ---------------------------------------------------------------------------
  home: {
    hero: {
      taglinePill: 'Smarter Resume. Better Chances.',
      taglineIcon: 'Sparkles',
      displayTitlePrefix: 'ResumeRx',
      headline: 'Evaluate • Elevate • Exceed',
      headlineParts: ['Evaluate', 'Elevate', 'Exceed'],
      description:
        'Compare your resume with job descriptions to get a match score, identify skill gaps, and access resources to fill them — plus expert tips to tailor your resume.',
      primaryCta: 'Start Analyzing',
      primaryCtaAriaLabel: 'Start analyzing your resume now',
      githubCta: 'Star on GitHub',
      githubUrl: 'https://github.com/Clashroom/ResumeRx',
      githubCtaAriaLabel: 'Star ResumeRx on GitHub',
    },

    // Right-column static product preview card (as seen in reference hero)
    previewCard: {
      cardTitle: 'Match Score',
      scoreValue: 81,
      scoreUnit: '%',
      scoreRingColor: '#2E9E6B', // 'ok' token
      verdictChip: {
        text: 'Strong Match!',
        status: 'ok',
      },
      skillGapsTitle: 'Skill Gaps',
      skillGapChips: ['Kubernetes', 'Distributed Systems', 'Docker'],
      recommendedResourcesTitle: 'Recommended Resources',
      resources: [
        {
          title: 'System Design Basics',
          type: 'video',
          meta: 'free • 1h 20m',
          icon: 'Play',
        },
        {
          title: 'Docker for Developers',
          type: 'doc',
          meta: 'free • 45m',
          icon: 'FileText',
        },
        {
          title: 'Kubernetes Crash Course',
          type: 'course',
          meta: 'free • 2h',
          icon: 'Laptop',
        },
      ],
      footerCta: 'View Full Report →',
      backgroundCard: {
        title: 'Job Description',
        arrowAriaLabel: 'Job description connects with match report',
      },
    },

    // Bottom 4-column feature strip separated by hairlines
    bottomPillars: [
      {
        id: 'match-score',
        title: 'Get a Match Score',
        subtitle: 'Know where you stand',
        iconName: 'BarChart3',
      },
      {
        id: 'skill-gaps',
        title: 'Find Skill Gaps',
        subtitle: 'See what to learn',
        iconName: 'Puzzle',
      },
      {
        id: 'free-resources',
        title: 'Access Free Resources',
        subtitle: 'Learn at your own pace',
        iconName: 'BookOpen',
      },
      {
        id: 'tailoring-tips',
        title: 'Get Tailoring Tips',
        subtitle: 'Make your resume job-ready',
        iconName: 'Lightbulb',
      },
    ],

    // Below-the-fold Landing Sections (Guide §8.1)
    howItWorks: {
      eyebrow: 'How it Works',
      title: 'Four steps to job-ready.',
      subtitle:
        'No account required. Upload your resume and target job description, review what is masked, and inspect an evidence-backed gap report.',
      steps: [
        {
          number: '1',
          title: 'Upload documents',
          description:
            'Add a PDF or DOCX resume alongside pasted job requirements, screenshots, or a job description PDF.',
          icon: 'Upload',
        },
        {
          number: '2',
          title: 'Verify evidence',
          description:
            'ResumeRx masks personal details, separates must-have and preferred skills, and links exact matching lines.',
          icon: 'ScanSearch',
        },
        {
          number: '3',
          title: 'Improve phrasing',
          description:
            'Review side-by-side bullet suggestions grounded strictly in achievements you have already demonstrated.',
          icon: 'Sparkles',
        },
        {
          number: '4',
          title: 'Close skill gaps',
          description:
            'Follow a ranked roadmap of vetted free resources and rehearse interview questions drawn from your diff.',
          icon: 'BookOpen',
        },
      ],
    },

    features: {
      eyebrow: 'Features',
      title: 'Clarity in ten seconds.',
      rows: [
        {
          id: 'score',
          label: 'Match Score',
          title: 'Scoring tied to a public rubric.',
          description:
            'See your fit broken into essential and preferred requirements, plus how clearer phrasing lifts visibility without inflating claims.',
          bullets: [
            'Weighted rubric across must-have and good-to-have skills',
            'Clear Strong Match, Promising Fit, and Needs Attention bands',
            'Before and after score delta grounded in existing resume lines',
          ],
        },
        {
          id: 'gaps',
          label: 'Skill Gaps',
          title: 'Requirements paired with exact quotes.',
          description:
            'No opaque percentages. Expand any requirement to compare the job description line against the matching sentence from your resume.',
          bullets: [
            'Matched, Weak Evidence, Missing, and Unrecognised states',
            'Icon, text label, and status color paired on every row',
            'Interactive Skill Graph to inspect requirement clusters',
          ],
        },
        {
          id: 'tailor',
          label: 'Honest Tailoring',
          title: 'Suggestions that never fabricate.',
          description:
            'When a role asks for a skill absent from your background, ResumeRx raises an Honesty Flag instead of writing it into your resume.',
          bullets: [
            'Side-by-side and combined diff views with clear rationale',
            'Explicit Honesty Flags for unverified job requirements',
            'One-click plain-text copy and clean print-to-PDF export',
          ],
        },
        {
          id: 'roadmap',
          label: 'Learning & Prep',
          title: 'Free resources and targeted prep.',
          description:
            'Close missing skills with free documentation, courses, and labs. Then practice technical, project, and behavioral questions from your diff.',
          bullets: [
            'Format, difficulty, duration, and verification date on every link',
            'Honest empty state when no vetted free resource exists yet',
            'Interview answer hints tailored to your actual projects',
          ],
        },
      ],
    },

    trust: {
      eyebrow: 'Trust & Privacy',
      title: 'Private and honest by design.',
      subtitle:
        'Your career documents never train models and are never retained in an account database.',
      ctaLabel: 'Read full privacy approach →',
      pillars: [
        {
          title: 'Personal details are masked before analysis',
          description:
            'Emails, phone numbers, and profile links can be previewed and redacted before text enters the analysis pipeline.',
          icon: 'EyeOff',
        },
        {
          title: 'Your resume is discarded after processing',
          description:
            'Source uploads stay in memory only for your active session. Download your PDF before leaving, or delete the report in one click.',
          icon: 'ShieldCheck',
        },
        {
          title: 'Missing skills are flagged, never guessed',
          description:
            'Unmatched or unrecognised skills are reported plainly with confidence notices instead of fabricated credentials.',
          icon: 'FileCheck2',
        },
      ],
    },

    resourcesPreview: {
      eyebrow: 'Curated Library',
      title: 'Vetted free learning resources.',
      subtitle:
        'Every link is free to access and tagged with format, difficulty level, time commitment, and last-verified date.',
      ctaLabel: 'Browse full resource library →',
    },

    faq: {
      eyebrow: 'FAQ',
      title: 'Common questions.',
      items: [
        {
          q: 'Is my resume stored after I close the report?',
          a: 'No. Source files are processed in memory and discarded after your session. Because reports are not kept in a user account database, download your PDF or copy your tailored text before leaving the page.',
        },
        {
          q: 'How is the match score calculated?',
          a: 'Essential (must-have) requirements carry higher weight than preferred skills. Scores map to three bands: Strong Match (80 to 100%), Promising Fit (60 to 79%), and Needs Attention (0 to 59%). Full details are documented on the About page.',
        },
        {
          q: 'Will ResumeRx add skills I do not actually have?',
          a: 'Never. If a job description requires a skill without evidence in your resume, it is marked Missing and surfaced as an Honesty Flag so you decide whether to learn it or omit it.',
        },
        {
          q: 'Are all recommended learning resources genuinely free?',
          a: 'Yes. Our curated library indexes official documentation, open-source primers, free interactive sandboxes, and public courses, each stamped with its format, estimated duration, and last-verified date.',
        },
        {
          q: 'What file formats are supported?',
          a: 'Resumes accept PDF and DOCX up to 10 MB (or plain pasted text). Job descriptions accept pasted text, up to 5 screenshots (PNG, JPG, WEBP), or a multi-page PDF with an OCR review step before analysis.',
        },
        {
          q: 'Which roles are supported?',
          a: 'ResumeRx works best for software, data, product, cloud, and technical engineering roles where requirements map cleanly to demonstrable skills and project evidence.',
        },
      ],
    },

    finalCta: {
      eyebrow: 'Get Started',
      title: 'Check your match today.',
      subtitle:
        'Upload your resume and target job description for an evidence-backed match report, honest tailoring tips, and a free learning roadmap.',
      buttonLabel: 'Start Analyzing',
    },
  },

  footer: {
    contactEmail: 'clashroom.dev@gmail.com',
    githubUrl: 'https://github.com/Clashroom/ResumeRx',
    copyright: '© 2026 ResumeRx. Open-source, evidence-first resume diagnostics.',
  },

  resourcesPage: {
    eyebrow: 'Vetted Learning Index',
    title: 'Free Learning Resources',
    subtitle:
      'Every resource is free to access and tagged with format, difficulty level, estimated duration, and last-verified date.',
    searchPlaceholder: 'Search by skill, topic, or provider (e.g. Docker, Redis)...',
    emptyTitle: 'No vetted resource matched your filters',
    emptySubtitle: 'Try clearing a filter or browsing all indexed skills.',
    emptyAction: 'Reset filters',
  },

  aboutPage: {
    eyebrow: 'Mission & Methodology',
    title: 'Honest resume diagnostics, built on verifiable evidence.',
    subtitle:
      'ResumeRx helps candidates understand how their existing experience aligns with real job descriptions — without opaque scores or fabricated claims.',
    rubricTitle: 'Transparent Scoring Rubric',
    rubricSubtitle:
      'Scores reflect documented evidence across essential and preferred requirements, never keyword stuffing.',
    limitationsTitle: 'Known Limitations',
    limitations: [
      'Scans and heavily stylized multi-column PDFs can lose reading order during extraction; use the OCR Review step or paste plain text if anything looks off.',
      'Emerging or internal proprietary tools may appear under Unrecognised Skills when they are not yet in our skill taxonomy.',
      'No automated score replaces a human recruiter conversation; treat ResumeRx as a structured pre-flight check.',
    ],
  },

  privacyPage: {
    eyebrow: 'Data Handling',
    title: 'Privacy in Plain Language',
    subtitle:
      'We designed ResumeRx around discard-after-processing so you never have to trust a permanent resume database.',
  },

  termsPage: {
    eyebrow: 'Terms of Use',
    title: 'Simple, Transparent Terms',
    subtitle:
      'Guidelines for using ResumeRx responsibly when preparing job applications.',
  },

  // ---------------------------------------------------------------------------
  // Screen 1: Upload ( /analyze )
  // ---------------------------------------------------------------------------
  upload: {
    pageTitle: 'Analyze Resume & Job Description',
    pageSubtitle:
      'Upload your documents to see how well you match, identify gaps, and receive tailored resume improvements.',

    // Panel 01: Resume
    resumePanel: {
      stepNumber: '01',
      title: 'Resume',
      dropzoneTitle: 'Drag and drop your resume here',
      dropzonePrompt: 'or browse to choose a file',
      acceptedFormatsLabel: 'Accepts PDF or DOCX, 10 MB maximum',
      pasteToggleText: 'Paste text instead',
      uploadToggleText: 'Upload document instead',
      textareaLabel: 'Resume Text',
      textareaPlaceholder: 'Paste the complete plain text of your resume here...',
      selectedFileLabel: 'Selected file:',
      removeFileButtonText: 'Remove file',
    },

    // Panel 02: Job Description
    jdPanel: {
      stepNumber: '02',
      title: 'Job description',
      tabs: {
        pasteText: {
          id: 'paste',
          label: 'Paste text',
          placeholder: 'Paste the complete job description, requirements, and responsibilities here...',
        },
        uploadScreenshots: {
          id: 'screenshots',
          label: 'Upload screenshots',
          subtitle: 'PNG, JPG, WEBP • Up to 5 images',
          hint: 'Upload in reading order. Thumbnails can be reordered after selection.',
          reorderHint: 'Use the up/down arrows to reorder images into reading order.',
        },
        uploadPdf: {
          id: 'pdf',
          label: 'Upload PDF',
          subtitle: 'Up to 10 pages, 10 MB maximum',
        },
      },
    },

    // Action & Privacy
    submitButton: 'Continue →',
    submittingButton: 'Preparing Analysis...',
    privacyNote: 'Open-source & private by design — documents are processed in memory and discarded after your session.',

    // Client-side validation errors
    errors: {
      missingResume: 'Please provide your resume by uploading a file or pasting text.',
      missingJd: 'Please provide the job description.',
      fileTooLarge: 'File exceeds 10 MB maximum size.',
      invalidResumeType: 'Only PDF and DOCX files are supported for resume upload.',
      invalidScreenshotType: 'Only PNG, JPG, and WEBP images are supported.',
      tooManyScreenshots: 'Maximum 5 screenshot images allowed.',
      invalidPdfType: 'Only PDF documents are supported.',
    },
  },

  // ---------------------------------------------------------------------------
  // Screen 2: Review Extracted Text ( /review )
  // ---------------------------------------------------------------------------
  review: {
    pageTitle: 'Review Extracted Job Description',
    pageSubtitle:
      'Verify OCR accuracy before starting analysis to ensure no skills or requirements were misread.',
    confidenceWarningBanner: 'We had trouble reading this. Please check it or paste the text instead.',
    emptyExtractionPrompt: 'OCR returned almost nothing. Please paste the job description text manually below.',
    editorLabel: 'Extracted Job Description Text (Editable)',
    editorPlaceholder: 'Edit or paste the job description text here...',
    comparisonSidebarTitle: 'Original Source Documents',
    primaryButton: 'Looks good, analyze →',
    backButton: '← Back',
    wordCountLabel: 'words extracted',
  },

  // ---------------------------------------------------------------------------
  // Screen 3: Progress ( /jobs/:id )
  // ---------------------------------------------------------------------------
  progress: {
    pageTitle: 'Analyzing Your Match',
    pageSubtitle: 'Watch our multi-agent pipeline process your resume and job description in parallel.',
    pipelineHeader: 'Agent Pipeline Execution',

    // Agent descriptions matching Section 6
    agents: {
      jd_analyst: {
        name: 'JD Analyst',
        description: 'Extracting essential and preferred skill requirements and responsibilities',
      },
      resume_parser: {
        name: 'Resume Parser',
        description: 'Structuring work history, education, projects, and skills',
      },
      gap_analyzer: {
        name: 'Gap Analyzer',
        description: 'Comparing your skills against the job requirements with evidence backing',
      },
      resume_critic: {
        name: 'Resume Critic',
        description: 'Evaluating strengths, weaknesses, and structural improvements',
      },
      resource_finder: {
        name: 'Resource Finder',
        description: 'Searching verified free learning resources to close each skill gap',
      },
      resume_tailor: {
        name: 'Resume Tailor',
        description: 'Crafting tailored bullet points without fabricating experience',
      },
      final_merge: {
        name: 'Final Merge',
        description: 'Synthesizing report sections and calculating final match scores',
      },
      interview_coach: {
        name: 'Interview Coach',
        description: 'Generating targeted technical and project questions with answer hints',
      },
    },

    statusPills: {
      waiting: 'Waiting',
      running: 'In Progress',
      done: 'Completed',
      failed: 'Failed',
    },

    streamReconnecting: 'Connection lost. Reconnecting to job stream...',
    streamFailedTitle: 'Analysis Encountered an Issue',
    streamFailedMessage: 'We could not complete the pipeline run. Your uploaded files are safe.',
    retryButton: 'Try Again',
  },

  // ---------------------------------------------------------------------------
  // Screen 4: Report ( /reports/:id )
  // ---------------------------------------------------------------------------
  report: {
    // Top Band (The 10-Second View)
    topBand: {
      matchScoreLabel: 'Match Score',
      verdictPrefix: 'Verdict:',
      tailoredScoreLabel: 'Tailored Match Score',
      scoreTransitionFormat: '{before} → {after}',
      essentialSkillsBadge: 'Must-have Skills Match',
      preferredSkillsBadge: 'Good-to-have Skills Match',
      ctaTailoredResume: 'See tailored resume →',
      ctaDownloadPdf: 'Download PDF ↓',
    },

    // Sticky in-page navigation tabs
    navSections: [
      { id: 'summary', label: '1. Summary & Score' },
      { id: 'requirements', label: '2. Requirements Map' },
      { id: 'skill-gaps', label: '3. Priority Study Plan' },
      { id: 'suggestions', label: '4. Resume Critique' },
      { id: 'roadmap', label: '5. Learning Roadmap' },
      { id: 'unrecognised', label: '6. Unrecognised Skills' },
    ],

    // Section 1: Skill Gap Table
    gapTable: {
      sectionTitle: 'Skill Gap Breakdown',
      sectionSubtitle:
        'Every requirement compared against your resume evidence. Sort and filter to inspect evidence quotes.',
      filterAll: 'All Requirements',
      filterMatched: 'Matched',
      filterWeak: 'Weak Evidence',
      filterMissing: 'Missing',
      columnSkill: 'Skill / Requirement',
      columnStatus: 'Status',
      columnImportance: 'Importance',
      columnSeverity: 'Severity',
      columnLearnability: 'Est. Learnability',
      evidenceDrawer: {
        jdEvidenceTitle: 'Job Description Evidence (Source):',
        resumeEvidenceTitle: 'Resume Evidence Found:',
        noResumeEvidence: 'None found in current resume.',
        openEvidenceTooltip: 'Click row to inspect exact evidence quotes',
      },
    },

    // Section 2: Resume Critique
    critique: {
      sectionTitle: 'Resume Critique',
      sectionSubtitle: 'Constructive strengths and prioritized weaknesses with concrete suggestions.',
      strengthsHeading: 'Key Strengths',
      weaknessesHeading: 'Areas for Improvement',
      suggestionLabel: 'Recommendation: ',
    },

    // Section 3: Learning Roadmap
    learningRoadmap: {
      sectionTitle: 'Learning Roadmap',
      sectionSubtitle:
        'Ranked, free learning resources to close each identified skill gap. All links are vetted.',
      freeResourceBadge: 'Free',
      estimatedTimeLabel: 'Time: ',
      difficultyLevelLabel: 'Level: ',
      openInNewTabNotice: 'Opens in new tab',
    },

    // Footer & Management
    footer: {
      deleteReportButton: 'Delete my report',
      deleteConfirmTitle: 'Delete this report?',
      deleteConfirmDescription:
        'This will permanently remove the analysis and all parsed text from memory. This action cannot be undone.',
      deleteConfirmConfirm: 'Permanently Delete',
      deleteConfirmCancel: 'Cancel',
    },
  },

  // ---------------------------------------------------------------------------
  // Screen 5: Tailored Resume ( /reports/:id/resume )
  // ---------------------------------------------------------------------------
  tailoredResume: {
    pageTitle: 'Tailored Resume & Diff',
    pageSubtitle:
      'The same authentic experience, restructured to highlight verified JD requirements without fabrication.',

    scoreHeader: {
      title: 'Score Progression',
      scoreFormat: '{before} → {after}',
      explanation: 'Score rises only when existing evidence becomes visible. No fabricated skills were added.',
    },

    viewToggle: {
      sideBySide: 'Side-by-side',
      combined: 'Combined diff',
    },

    labels: {
      original: 'Original Resume',
      tailored: 'Tailored Resume',
    },

    legend: {
      additions: 'Additions (rephrased evidence)',
      removals: 'Removals (wordiness / redundant phrasing)',
      honestyWarning: 'Honesty flags (unverified skills not added)',
    },

    // Honesty flags for unevidenced skills
    honestyFlags: {
      sectionTitle: 'Honesty Flags',
      sectionSubtitle:
        'Skills required by the job that have no evidence in your background. These were NOT inserted into the resume text.',
      badgeLabel: 'Honesty Note',
      guidanceFormat: '{skill}: add only if you have actually used this.',
    },

    // Detailed change list
    changeList: {
      sectionTitle: 'Changes Made & Rationale',
      originalLabel: 'Before:',
      tailoredLabel: 'After:',
      reasonLabel: 'Why:',
    },

    actions: {
      downloadPdf: 'Download tailored resume (PDF)',
      copyText: 'Copy as text',
      copiedFeedback: 'Copied to clipboard!',
      backToReport: '← Back to full report',
    },
  },

  // ---------------------------------------------------------------------------
  // Screen 6: Interview Prep ( /reports/:id/interview )
  // ---------------------------------------------------------------------------
  interview: {
    pageTitle: 'Targeted Interview Preparation',
    pageSubtitle:
      'High-impact questions generated from the job description and your real background projects.',
    tabs: {
      technical: 'Technical',
      hr: 'HR & Behavioral',
      project: 'Project-Based',
    },
    questionCard: {
      skillBadgeLabel: 'Related Skill:',
      projectBadgeLabel: 'Related Project:',
      showHint: 'Show Answer Hint ↓',
      hideHint: 'Hide Answer Hint ↑',
    },
    emptyState: 'No interview questions were generated for this category.',
    backToReport: '← Back to Report',
  },

  // ---------------------------------------------------------------------------
  // Screen 7: Skill Graph ( /reports/:id/graph )
  // ---------------------------------------------------------------------------
  skillGraph: {
    pageTitle: 'Interactive Skill Graph',
    pageSubtitle:
      'Explore the relationship between role requirements and your current verified skill profile.',
    controls: {
      fitToScreen: 'Fit to screen',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
    },
    legend: {
      title: 'Skill Coverage Legend',
      roleNode: 'Target Role (Center)',
      matched: 'Matched (Strong Evidence)',
      weak: 'Weak Evidence (Developing)',
      missing: 'Missing Skill (Gap)',
    },
    sidePanel: {
      header: 'Skill Details',
      statusLabel: 'Status:',
      importanceLabel: 'Importance:',
      evidenceTitle: 'Verified Evidence:',
      topResourceTitle: 'Recommended Learning:',
      noResourceAvailable: 'No specific resource mapped.',
      closePanel: 'Close',
    },
    backToReport: '← Back to Report',
  },

  // ---------------------------------------------------------------------------
  // Shared States & Errors (Across all screens)
  // ---------------------------------------------------------------------------
  common: {
    loading: 'Loading...',
    loadingSkeletonAria: 'Loading content...',
    errorGenericTitle: 'Something went wrong',
    errorGenericMessage: 'An unexpected error occurred. Please try again.',
    tryAgainButton: 'Try Again',
    notFoundTitle: 'Report Not Found',
    notFoundMessage: 'This report does not exist or has been deleted.',
    backToAnalyze: 'Start a new analysis →',
    backToHome: '← Home',
  },
} as const;

export type SiteContent = typeof SITE_CONTENT;
