import { images } from './images';

export const services = [
  {
    id: 'lead-generation',
    title: 'B2B Lead Generation',
    shortDescription: 'Data-driven identification and engagement of target accounts to build predictable sales pipeline.',
    description: 'We build high-quality, verified B2B prospect lists tailored to your ideal customer profile (ICP) and execute structured outreach campaigns to generate qualified interest.',
    includes: [
      'ICP & Buyer Persona Definition',
      'Target Account List Building',
      'Multi-channel Outreach Sequences',
      'Initial Lead Qualification'
    ],
    targetAudience: 'Companies needing top-of-funnel volume and structured outbound execution.',
    image: images.service1
  },
  {
    id: 'appointment-setting',
    title: 'B2B Appointment Setting',
    shortDescription: 'Securing qualified introductory meetings with decision-makers at target accounts.',
    description: 'Our inside sales team engages prospects on your behalf, qualifies their pain points, and schedules dedicated introductory meetings directly on your sales team\'s calendar.',
    includes: [
      'Script & Objection Handling Playbook',
      'Dedicated Sales Development Reps',
      'Meeting Scheduling & Reminders',
      'Pre-meeting Briefing Notes'
    ],
    targetAudience: 'Field sales teams who need more at-bats with qualified buyers.',
    image: images.service2
  },
  {
    id: 'abm',
    title: 'Account-Based Marketing (ABM)',
    shortDescription: 'Hyper-targeted commercial strategies for engaging high-value enterprise accounts.',
    description: 'For complex sales with large buying committees, we deploy personalised, account-specific marketing and sales plays to penetrate top-tier target organisations.',
    includes: [
      'Tier 1 Account Identification',
      'Buying Committee Mapping',
      'Account-specific Value Propositions',
      'Coordinated Sales & Marketing Plays'
    ],
    targetAudience: 'Firms targeting enterprise clients with complex, high-value procurement cycles.',
    image: images.service3
  },
  {
    id: 'sales-outsourcing',
    title: 'Full-Cycle Sales Outsourcing',
    shortDescription: 'End-to-end management of your inside sales execution and pipeline development.',
    description: 'We act as an extension of your commercial team, handling everything from market research and lead generation to appointment setting and initial discovery calls.',
    includes: [
      'Dedicated Cross-functional Team',
      'Tech Stack & Tooling Provisioning',
      'Pipeline Management & Forecasting',
      'Weekly Performance Reviews'
    ],
    targetAudience: 'Companies looking to scale commercial operations without expanding internal headcount.',
    image: images.service4
  },
  {
    id: 'market-research',
    title: 'Industrial Market Research',
    shortDescription: 'Actionable intelligence on new verticals, geographies, and competitor landscapes.',
    description: 'Before deploying sales resources, we map the total addressable market, identify key players, and assess the competitive landscape to ensure targeted, effective outreach.',
    includes: [
      'Total Addressable Market (TAM) Sizing',
      'Competitor Benchmarking',
      'Geographic Expansion Feasibility',
      'Industry Trend Analysis'
    ],
    targetAudience: 'Businesses planning to enter new markets or launch new product lines.',
    image: images.service5
  },
  {
    id: 'digital-visibility',
    title: 'Digital Visibility and Authority Support',
    shortDescription: 'Build the digital credibility the sales team needs before and after outreach.',
    description: 'Outbound sales creates attention. Digital authority converts attention into trust. We build the content, case proof and online visibility infrastructure that supports sales execution and helps prospects verify expertise after outreach.',
    includes: [
      'Website and landing-page strategy',
      'SEO-ready service pages',
      'Industry landing pages',
      'Case-study and customer success story development',
      'Thought-leadership articles',
      'Founder and subject-matter authority content',
      'LinkedIn content support',
      'Digital sales collateral',
      'Conversion-focused landing pages',
      'AEO and GEO-ready answer content'
    ],
    targetAudience: 'B2B companies whose prospects research them online after outreach but find insufficient proof, insights or authority to build trust.',
    image: images.service6
  },
  {
    id: 'sdr-outsourcing',
    title: 'SDR Outsourcing',
    shortDescription: 'Outsourced Sales Development Representative function without internal hiring.',
    description: 'An outsourced SDR function for companies needing structured prospecting and pipeline-building. We embed into your commercial process, define qualification criteria, and build a consistent flow of outreach-generated opportunities.',
    includes: [
      'ICP and qualification framework definition',
      'Prospect research and list building',
      'Structured outreach cadences',
      'CRM and pipeline documentation',
      'Weekly activity and pipeline reporting',
      'Feedback loops to refine targeting and messaging'
    ],
    targetAudience: 'Companies that need a dedicated prospecting function but cannot justify hiring a full internal SDR team immediately.',
    image: images.service7
  },
  {
    id: 'demand-generation',
    title: 'Demand Generation',
    shortDescription: 'Create market awareness and buyer interest across target accounts and segments.',
    description: 'Generate sustained interest in your offering by combining outbound outreach, content distribution and digital visibility to create pipeline pressure across your priority segments and industries.',
    includes: [
      'Segment and account prioritisation',
      'Multi-channel campaign design',
      'Content and message development',
      'Outbound and inbound coordination',
      'Engagement tracking and analysis',
      'Pipeline contribution reporting'
    ],
    targetAudience: 'Companies entering new segments, launching new products or trying to build consistent market attention beyond direct outreach.',
    image: images.service8
  },
  {
    id: 'inside-sales-outsourcing',
    title: 'Inside Sales Outsourcing',
    shortDescription: 'Outsourced inside sales execution covering prospecting, outreach and opportunity development.',
    description: 'A dedicated inside sales capability without internal headcount — covering the full sequence from prospect identification and outreach through qualification, follow-up and opportunity handover to the commercial team.',
    includes: [
      'Prospect research and database building',
      'Personalised outreach execution',
      'Qualification and needs assessment',
      'Structured follow-up management',
      'Opportunity documentation',
      'Weekly MIS and review'
    ],
    targetAudience: 'B2B companies that need consistent inside sales execution but lack the internal team structure or management bandwidth to build it.',
    image: images.service9
  },
  {
    id: 'lead-qualification',
    title: 'Lead Qualification and Follow-Up',
    shortDescription: 'Convert engaged contacts into sales-ready opportunities through structured qualification.',
    description: 'Persistent professional follow-up and a structured qualification model that separates genuine interest from early-stage engagement. Every qualified contact is assessed for fit, need, authority, timing and application before handover.',
    includes: [
      'Qualification framework design (fit, need, authority, timing)',
      'Multichannel follow-up sequences',
      'Conversation documentation',
      'Objection handling',
      'Meeting and RFQ conversion',
      'Opportunity tracking and reporting'
    ],
    targetAudience: 'Companies with strong outreach activity but poor conversion from initial interest to meaningful sales conversations.',
    image: images.service10
  },
  {
    id: 'cold-calling',
    title: 'Cold Calling',
    shortDescription: 'Human-led outbound calling to reach decision-makers at target accounts.',
    description: 'Structured, professional cold calling focused on reaching technical, commercial and management stakeholders at verified target accounts. Every call is informed by prior account research and supported by a qualification-led conversation framework.',
    includes: [
      'Target account and contact verification',
      'Call script and objection-handling development',
      'Decision-maker navigation',
      'Qualification during the call',
      'Follow-up scheduling',
      'Call outcome reporting and feedback'
    ],
    targetAudience: 'Companies that require direct telephone outreach to reach senior and technical decision-makers who are not accessible through digital channels alone.',
    image: images.service11
  },
  {
    id: 'linkedin-outreach',
    title: 'LinkedIn Outreach',
    shortDescription: 'Targeted LinkedIn prospecting to reach technical, commercial and management stakeholders.',
    description: 'Structured LinkedIn prospecting and engagement to identify, reach and develop conversations with relevant stakeholders at priority accounts — combining profile optimisation, connection strategy and personalised messaging.',
    includes: [
      'LinkedIn profile and positioning review',
      'Target account and contact identification',
      'Personalised connection and message sequences',
      'Content engagement and warm outreach',
      'Conversation management and handover',
      'Activity and response reporting'
    ],
    targetAudience: 'Companies targeting mid-market and enterprise B2B buyers where LinkedIn is a primary professional channel for decision-makers.',
    image: images.service12
  },
  {
    id: 'email-outreach',
    title: 'Email Outreach',
    shortDescription: 'Personalised email campaigns designed to initiate conversations with qualified target accounts.',
    description: 'Structured, personalised email sequences sent to verified decision-makers at target accounts. Each campaign is informed by ICP research, account context and a problem-led message framework — not generic mass email.',
    includes: [
      'Target list verification and segmentation',
      'Personalised sequence writing',
      'Send infrastructure and deliverability management',
      'A/B message testing',
      'Response handling and qualification',
      'Campaign performance reporting'
    ],
    targetAudience: 'Companies that need professional, personalised email outreach to open conversations with prospects at scale, without spam or generic messaging.',
    image: images.service13
  }
];

export const processSteps = [
  { step: 1, title: 'Define Target Market', desc: 'Identify ICP and key verticals.' },
  { step: 2, title: 'Build Database', desc: 'Curate verified target accounts.' },
  { step: 3, title: 'Map Buying Committee', desc: 'Identify key decision makers.' },
  { step: 4, title: 'Develop Messaging', desc: 'Create persona-specific value props.' },
  { step: 5, title: 'Multi-Channel Outreach', desc: 'Execute structured campaigns.' },
  { step: 6, title: 'Follow-up & Nurture', desc: 'Consistent engagement over time.' },
  { step: 7, title: 'Qualify Interest', desc: 'Validate pain points and authority.' },
  { step: 8, title: 'Handover Opportunity', desc: 'Deliver qualified consultation.' }
];

export const painPoints = [
  { title: 'Inconsistent Pipeline', desc: 'Relying heavily on referrals and network rather than a predictable commercial engine.' },
  { title: 'Wasted Sales Effort', desc: 'Highly paid technical sales engineers spending time cold calling instead of closing.' },
  { title: 'Low Quality Data', desc: 'Struggling with outdated databases, high bounce rates, and unreachable decision-makers.' },
  { title: 'Long Sales Cycles', desc: 'Complex industrial sales require sustained follow-up that internal teams rarely maintain.' },
  { title: 'Resource Constraints', desc: 'Unable to build, train, and manage a dedicated inside sales team internally.' },
  { title: 'Digital Invisibility', desc: 'Not capturing inbound demand when prospects actively search for solutions.' }
];
