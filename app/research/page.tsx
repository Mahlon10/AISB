'use client';

import { useState } from 'react';
import Reveal from '@/components/reveal';
import { Brain, Zap, Target, Download, FileText, Calendar } from 'lucide-react';

interface AgentStep {
  status: 'pending' | 'active' | 'complete';
  title: string;
  description: string;
  time: number;
}

const papers = [
    {
      id: 1,
      title: 'Exploring the Role of Artificial Intelligence in Strengthening Ghana’s Small Business Sector',
      authors: 'AI in Small Business Team ',
      date: 'November 2026',
      abstract:
        'This paper presents a research on the opportunities, challenges, and future of artificial intelligence in Ghana’s small business sector',
      keywords: ['AI tools', 'Small Business', 'Autonomous Systems', 'Ghana'],
      downloadUrl: '#',
      featured: true,
    },
    {
      id: 2,
      title: 'Empirical Study: AI Impact on SME Efficiency in Ghana',
      authors: 'Kofi Boateng, Yaw Adjei, Kwame Owusu',
      date: 'February 2024',
      abstract:
        'A longitudinal study examining the operational impact of AI-powered agent systems on small businesses in Ghana. Results show 35-87% improvements in efficiency metrics.',
      keywords: ['Empirical Study', 'Efficiency', 'Ghana', 'AI Adoption'],
      downloadUrl: '#',
      featured: false,
    },
    {
      id: 3,
      title: 'Ethical Considerations in Autonomous Business Systems',
      authors: 'Ama Asante, Kwame Owusu',
      date: 'January 2024',
      abstract:
        'Explores ethical frameworks for deploying autonomous AI agents in business contexts, with focus on transparency, accountability, and fairness in African markets.',
      keywords: ['Ethics', 'AI Governance', 'Accountability', 'Trust'],
      downloadUrl: '#',
      featured: false,
    },
  ];

  const sections = [
    {
      title: 'Executive Summary',
      icon: FileText,
      content:
        'A high-level overview of our research findings, key insights, and recommendations for implementing agentic AI in small businesses.',
    },
    {
      title: 'Research Methodology',
      icon: FileText,
      content:
        'Detailed explanation of our research approaches, including literature review, empirical studies, and real-world business validations.',
    },
    {
      title: 'Key Findings',
      icon: FileText,
      content:
        'Comprehensive results from our research into how agentic AI impacts small business operations, decision-making, and growth.',
    },
    {
      title: 'Implementation Guide',
      icon: FileText,
      content:
        'Practical guidance for small businesses interested in adopting agentic AI systems, including case studies and best practices.',
    },
  ];


export default function ResearchPage() {
  const [agentRunning, setAgentRunning] = useState(false);
  const [steps, setSteps] = useState<AgentStep[]>([
    { status: 'pending', title: 'Analyze Query', description: 'Understanding business context', time: 0 },
    { status: 'pending', title: 'Retrieve Knowledge', description: 'Searching research database', time: 0 },
    { status: 'pending', title: 'Generate Strategy', description: 'Creating AI recommendations', time: 0 },
    { status: 'pending', title: 'Validate Solution', description: 'Cross-checking with SMEs', time: 0 },
  ]);

  const runAgent = async () => {
    setAgentRunning(true);
    setSteps(prev => prev.map(s => ({ ...s, status: 'pending', time: 0 })));

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setSteps(prev => {
        const newSteps = [...prev];
        newSteps[i].status = 'active';
        return newSteps;
      });

      await new Promise(resolve => setTimeout(resolve, 1200));
      setSteps(prev => {
        const newSteps = [...prev];
        newSteps[i].status = 'complete';
        newSteps[i].time = Math.floor(Math.random() * 300) + 200;
        return newSteps;
      });
    }

    setAgentRunning(false);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <Reveal>
  <h1 className="text-3xl md:text-4xl font-bold mb-6 text-left">
    Exploring the Role of Artificial Intelligence in Strengthening Ghana’s Small Business Sector
  </h1>
</Reveal>

<Reveal>
  <p className="text-lg text-muted-foreground mb-8 text-left">
    The study explores the opportunities and challenges associated with AI adoption among small and medium-sized enterprises (SMEs) in Ghana’s evolving digital economy.
  </p>
</Reveal>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h2 className="text-3xl font-bold mb-16 text-center">Our Research Focus</h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: 'AI Adoption Assessment',
                description: 'Examine the current state of AI adoption and awareness among small businesses in Ghana.',
              },
              {
                icon: Zap,
                title: 'Challenges & Gap ratio Analysis',
                description: 'Identify the main gaps and challenges associated with integrating AI into SME operations.',
              },
              {
                icon: Target,
                title: 'Practical Adoption Framework',
                description: 'Develop a practical framework to recommend inclusive, affordable, and sustainable AI adoption across the small business sector.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={i}>
                  <div className="p-8 border border-border rounded-xl bg-card/50 hover:bg-card/80 transition-colors">
                    <Icon className="w-12 h-12 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Findings */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="text-3xl font-bold mb-12 text-center">Key Research Findings</h2>
          </Reveal>

          <Reveal>
            <div className="mb-12 p-6 border border-border rounded-xl bg-card/50">
              <h3 className="text-xl font-semibold mb-4">1.6 Data Collection Process and Findings</h3>
              <p className="text-muted-foreground leading-relaxed">
                The research team gathered data on 40 AI-related businesses and organizations operating across
                Ghana. Data collection was conducted through both online and physical research. Online
                research involved the identification and profiling of companies, startups, and organizations active
                in AI-related initiatives via company websites, LinkedIn, news articles, and institutional reports.
                Physical research included business interactions, stakeholder engagements, and participation in
                AI and digital innovation events where data could be validated.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="mb-8 p-6 border-l-4 border-blue-500 bg-secondary/40 rounded-r-lg">
              <h3 className="font-semibold text-lg text-foreground mb-3">1.6.0 Primary Users</h3>
              <p className="text-muted-foreground mb-4">
                These include existing AI firms, consultancies, data annotation companies, AI policy advocates,
                and innovation organizations actively engaged in developing, deploying, or regulating AI
                solutions in Ghana. Examples include GhanaNLP, Aya Data, and Innovation Spark, which
                formed the basis of the in-depth interviews.
              </p>
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                <p className="font-medium text-foreground mb-2">Challenges:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Unreliable internet connectivity and inconsistent power supply hinder their AI deployment and data workflows.</li>
                  <li>Many small businesses lack structured or digitized records.</li>
                  <li>Access to quality data is limited i.e unstructured data makes training models difficult.</li>
                  <li>Business owners often do not understand the practical benefits of AI.</li>
                  <li>Language gaps affect their training sometimes.</li>
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="mb-8 p-6 border-l-4 border-green-500 bg-secondary/40 rounded-r-lg">
              <h3 className="font-semibold text-lg text-foreground mb-3">1.6.1 Secondary Users</h3>
              <p className="text-muted-foreground mb-4">
                These are non-AI businesses that either integrate AI tools to enhance their performance (e.g.,
                marketing automation, predictive analytics, customer service chatbots) or use bespoke AI
                solutions developed by third parties to optimize their operations.
              </p>
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                <p className="font-medium text-foreground mb-2">Challenges:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Much of their data is gathered manually and lacks structure.</li>
                  <li>Many policymakers lack foundational knowledge in AI, making it hard to build relevant regulations or programs.</li>
                  <li>AI is often hidden in services and not fully understood or utilized by clients.</li>
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="p-6 border-l-4 border-orange-500 bg-secondary/40 rounded-r-lg">
              <h3 className="font-semibold text-lg text-foreground mb-3">Cross-Cutting Infrastructure Challenges</h3>
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Data scarcity across the ecosystem.</li>
                  <li>Dialect variations complicate NLP model development.</li>
                  <li>Lack of qualified annotators for local languages.</li>
                  <li>Infrastructure limitations affecting the entire AI value chain.</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Agent Demo */}
      <section className="py-20 px-4 bg-secondary/20">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="text-3xl font-bold mb-4 text-center">Whitepaper</h2>
          </Reveal>
          {/* Featured Paper */}
           <div className="relative max-w-2xl mx-auto px-4 text-center">
                    <Reveal>
                      <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
                        A comprehensive guide to understanding AI adoption in Ghana's small business sector covering current challenges, emerging opportunities, and practical pathways toward AI implementation.
                      </p>
                    </Reveal>
                  </div>
                {papers[0] && (
                  <section className="py-15 px-4">
                    <div className="max-w-5xl mx-auto">
                      <Reveal>
                        <div className="p-8 border-2 border-primary rounded-xl bg-gradient-to-br from-primary/5 to-accent/5">
                          <div className="flex items-start justify-between mb-4">
                            <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                              Featured Publication
                            </span>
                            <FileText className="w-8 h-8 text-primary" />
                          </div>
          
                          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">{papers[0].title}</h2>
          
                          <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground">
                            <span className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              {papers[0].date}
                            </span>
                            <span>By {papers[0].authors}</span>
                          </div>
          
                          <p className="text-foreground mb-6 leading-relaxed">{papers[0].abstract}</p>
          
                          <div className="mb-6">
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Keywords</p>
                            <div className="flex flex-wrap gap-2">
                              {papers[0].keywords.map((keyword, i) => (
                                <span key={i} className="px-3 py-1 bg-secondary/60 text-foreground text-sm rounded-full">
                                  {keyword}
                                </span>
                              ))}
                            </div>
                          </div>
          
                          <button className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">
                            <Download className="w-4 h-4" />
                            Download PDF
                          </button>
                        </div>
                      </Reveal>
                    </div>
                  </section>
                )}
        </div>
      </section>
    </main>
  );
}
