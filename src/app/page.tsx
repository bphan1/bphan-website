export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-slate-900/95 backdrop-blur-sm z-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-white">Brian Phan</h1>
          <nav className="hidden md:flex space-x-6 text-sm desktop-nav">
            <a href="#about" className="text-slate-300 hover:text-purple-400 transition-colors">About</a>
            <a href="#expertise" className="text-slate-300 hover:text-purple-400 transition-colors">Expertise</a>
            <a href="#projects" className="text-slate-300 hover:text-purple-400 transition-colors">Projects</a>
            <a href="#experience" className="text-slate-300 hover:text-purple-400 transition-colors">Experience</a>
            <a href="#leadership" className="text-slate-300 hover:text-purple-400 transition-colors">Leadership</a>
            <a href="#contact" className="text-slate-300 hover:text-purple-400 transition-colors">Contact</a>
          </nav>
          <div className="md:hidden">
            <button className="text-slate-300 hover:text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-slate-900 to-blue-900/20"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 animate-fade-in-up">
            <div className="max-w-4xl lg:flex-1">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-light mb-8 leading-tight text-white">
                Building software that secures
                <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  {" "}physical infrastructure.
                </span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-slate-300 mb-12 leading-relaxed max-w-3xl">
                I&apos;m a <strong className="text-purple-400">Software Engineering Manager</strong> at AWS, leading teams building the systems that secure Amazon&apos;s data centers across 2,355+ facilities. AI-powered threat detection, on-premises edge video, automated device provisioning, and real-time camera compliance monitoring. Where software failures have physical consequences.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#expertise" className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all">
                  View Expertise
                </a>
                <a href="#contact" className="px-6 py-3 border border-slate-600 text-slate-300 rounded-lg font-medium hover:border-purple-400 hover:text-purple-400 transition-all">
                  Let&apos;s Connect
                </a>
              </div>
            </div>
            <div className="shrink-0">
              <img
                src="/career/headshot.png?v=3"
                alt="Brian Phan"
                className="w-64 h-80 lg:w-72 lg:h-96 object-cover rounded-2xl border-2 border-slate-700 shadow-2xl shadow-purple-900/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Expertise */}
      <section id="expertise" className="py-20 px-6 bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
              What I build.
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              Systems that run inside data centers, not just on top of them.
            </p>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-start gap-4 group">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center shrink-0 mt-1">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-purple-400 transition-colors">DC Infrastructure & Edge Computing</h3>
                <p className="text-slate-400 leading-relaxed">Designing systems that operate in constrained environments with unreliable connectivity, strict network isolation, and no tolerance for data loss.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center shrink-0 mt-1">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-purple-400 transition-colors">AI/ML Systems in Production</h3>
                <p className="text-slate-400 leading-relaxed">Taking ML models from prototype to production safely. Phased rollouts with automatic rollback, building organizational trust to replace manual processes with automation.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center shrink-0 mt-1">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-purple-400 transition-colors">Fleet Automation & Cross-Org Programs</h3>
                <p className="text-slate-400 leading-relaxed">Automating provisioning and lifecycle management across large device fleets. Leading programs that span multiple organizations and leadership chains.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center shrink-0 mt-1">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-purple-400 transition-colors">Engineering Leadership</h3>
                <p className="text-slate-400 leading-relaxed">Growing teams and individuals. Staying hands-on technically while creating the space for engineers to own their work and develop their careers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-light text-white mb-4">
              What I&apos;m building now.
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              Four systems that form the core of Amazon&apos;s physical security automation strategy.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-purple-500/50 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white">UAD (Unauthorized Access Detection)</h3>
              </div>
              <p className="text-slate-300 leading-relaxed">
                AI-powered alarm detection replacing traditional door alarms with computer vision. Cross-verifies access control signals with video analysis to distinguish real threats from false alarms. Targeting 48% reduction of 872K annual nuisance alarms. Phased rollout by violation type with shadow mode, per-site thresholds, and automatic reversion.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-purple-500/50 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white">Cortex (Edge Video Platform)</h3>
              </div>
              <p className="text-slate-300 leading-relaxed">
                On-premises edge computing platform deployed inside data centers. Runs video recording and AI inference on local hardware behind air-gapped networks. Store-and-forward architecture with a 5-day local resilience buffer so video survives WAN outages without human intervention. Replaces 8,200+ legacy NVRs at 73% cost reduction.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-purple-500/50 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white">ZTP (Zero-Touch Provisioning)</h3>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Automated security device deployment across 273 new data center builds. Event-driven pipeline: devices self-configure when plugged into the network. Compresses the provisioning timeline from 6 weeks to 2 weeks per site. Built a coalition across four organizations, wrote the business case, and structured delivery so each phase ships independently.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-purple-500/50 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white">OVS (Optics Video Streams)</h3>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Self-managed video streaming platform replacing AWS Kinesis Video Streams across the entire camera fleet. Cameras generate HLS segments and upload directly to S3, delivered through CloudFront with signed cookie authentication. Achieves 10x cost reduction per camera, removes KVS&apos;s 10-session concurrency limit, and unblocks deployment in regions with data sovereignty requirements where KVS is unavailable. Scales to 1M cameras per region. Redesigned the camera build system from a fragile manual process that took 3+ weeks per firmware update to a production-grade pipeline using the vendor SDK and official toolchain.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Experience */}
      <section id="experience" className="py-20 px-6 bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
              12 years across Microsoft and Amazon.
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              From ML engineering to platform engineering to management. Building progressively more complex systems and teams, now focused on data center infrastructure at global scale.
            </p>
          </div>
          <div className="space-y-8">
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-purple-500/50 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">Software Engineering Manager, Physical Security Technology @ AWS</h3>
                  <p className="text-purple-400 mb-4">February 2024 - Present</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center shrink-0 ml-4">
                  <span className="text-white font-bold text-sm">AWS</span>
                </div>
              </div>
              <ul className="text-slate-300 leading-relaxed space-y-3">
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Lead two teams building the Optics video platform, securing AWS data centers, fulfillment centers, and Prime Air facilities worldwide</li>
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Design ML-powered threat detection and camera compliance systems replacing manual security processes</li>
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Architect resilient on-premises edge computing and video streaming solutions for network-isolated environments</li>
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Redesign video streaming architecture from Kinesis Video Streams to a self-managed S3/CloudFront solution, achieving 10x cost reduction per camera</li>
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Drive zero-touch provisioning roadmap across multiple organizations, automating device deployment for new data center builds</li>
              </ul>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-purple-500/50 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">Software Engineering Manager, Compliance Automation @ Amazon Devices & Services</h3>
                  <p className="text-purple-400 mb-4">February 2022 - February 2024</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center shrink-0 ml-4">
                  <span className="text-white font-bold text-xs">AMZ</span>
                </div>
              </div>
              <ul className="text-slate-300 leading-relaxed space-y-3">
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Managed a team automating privacy compliance (GDPR, CCPA, DMA) across 10+ product lines serving hundreds of millions of customers</li>
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Built automated DSAR detection reducing unknown coverage areas by 75.5% across DynamoDB, Redshift, and S3</li>
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Designed data governance system achieving 85% automated policy verification across 1,600+ datasets</li>
              </ul>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-purple-500/50 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">Software Engineering Manager, Privacy Infrastructure @ Amazon Alexa</h3>
                  <p className="text-purple-400 mb-4">February 2020 - February 2022</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center shrink-0 ml-4">
                  <span className="text-white font-bold text-xs">AMZ</span>
                </div>
              </div>
              <ul className="text-slate-300 leading-relaxed space-y-3">
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Built and grew a team from zero, owning all privacy-preserving data infrastructure for Alexa&apos;s ML and BI pipelines</li>
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Designed and launched Alexa Data Anonymizer (ADA), reducing reidentification risk by 75%</li>
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Built pseudonymization services processing 10&#xB9;&#xB3;+ records at sub-10ms latency</li>
              </ul>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-purple-500/50 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">Software Engineer, Mobile & Entertainment Platforms @ Amazon Alexa</h3>
                  <p className="text-purple-400 mb-4">December 2017 - February 2020</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center shrink-0 ml-4">
                  <span className="text-white font-bold text-xs">AMZ</span>
                </div>
              </div>
              <ul className="text-slate-300 leading-relaxed space-y-3">
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Built full-stack services powering Alexa&apos;s mobile, media, and web platforms across 40+ countries, driving $50M-$75M in annual savings</li>
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Led redesign of Alexa Mobile App experience, contributing to ratings improvement from 1.5 to 4.6 stars</li>
              </ul>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-purple-500/50 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">Machine Learning Engineer, Windows & Xbox @ Microsoft</h3>
                  <p className="text-purple-400 mb-4">February 2014 - December 2017</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-500 rounded-lg flex items-center justify-center shrink-0 ml-4">
                  <span className="text-white font-bold text-xs">MS</span>
                </div>
              </div>
              <ul className="text-slate-300 leading-relaxed space-y-3">
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Redesigned Xbox Marketplace publishing pipeline, reducing latency from 18 hours to near-instant while cutting costs 40%</li>
                <li className="flex gap-2"><span className="text-purple-400 shrink-0">&#8226;</span>Designed NLP-based feedback classification system routing customer signals across 30+ Windows teams</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Background: Education, Certs, Skills */}
      <section className="py-16 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-2xl md:text-3xl font-light text-white mb-2">
              Background
            </h2>
          </div>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Education */}
            <div>
              <h3 className="text-sm font-semibold text-purple-400 uppercase tracking-wider mb-4">Education</h3>
              <p className="text-white font-medium">University of Maryland, College Park</p>
              <p className="text-slate-400 text-sm">B.S. Computer Science, Mathematics, GIS</p>
              <p className="text-slate-500 text-sm">2010 - 2013</p>
            </div>
            {/* Certifications */}
            <div>
              <h3 className="text-sm font-semibold text-purple-400 uppercase tracking-wider mb-4">Certifications</h3>
              <ul className="text-slate-300 text-sm space-y-2">
                <li>ISC2 CC, Cybersecurity</li>
                <li>IAPP CIPT, Privacy Technologist</li>
                <li>Top Secret / SCI Clearance</li>
              </ul>
            </div>
            {/* Skills */}
            <div>
              <h3 className="text-sm font-semibold text-purple-400 uppercase tracking-wider mb-4">Technical Skills</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Java, Python, C/C++, TypeScript, C#, SQL. DC infrastructure management, fleet provisioning, edge computing, ML/AI pipelines, distributed systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="py-24 px-6 bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-light text-white mb-4">
              Leadership through real experience.
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              Six years of managing engineers across privacy, compliance, and physical security. Three things I keep coming back to.
            </p>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-white mb-4">Give engineers the hardest problem they can handle, then get out of the way.</h3>
              <p className="text-lg text-slate-300 leading-relaxed">
                I match engineers to problems that stretch them, give them the context to make good decisions without me, and protect their time from organizational noise. Autonomy paired with guardrails: engineers own their decisions, but deployment methodology ensures mistakes are caught before they reach production. I stay technically involved through code reviews and architecture decisions, but I measure my impact by how independently my team operates.
              </p>
            </div>
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-white mb-4">Build coalitions, not empires.</h3>
              <p className="text-lg text-slate-300 leading-relaxed">
                The hardest problems in infrastructure live in the gaps between organizations. I&apos;ve led programs that required aligning teams across multiple leadership chains, none reporting to me. The pattern that works: run working sessions where each team&apos;s constraints shape the design, structure delivery so one team&apos;s delay can&apos;t block another&apos;s value, and let skeptics co-author the safety checks. Alignment comes from co-creation, not convincing.
              </p>
            </div>
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-white mb-4">Invest in people like it&apos;s engineering work.</h3>
              <p className="text-lg text-slate-300 leading-relaxed">
                I&apos;ve coached engineers to promotion and supported transitions into new roles. Career development isn&apos;t a quarterly conversation. It&apos;s collecting evidence month over month, matching stretch assignments to individual goals, and advocating with specifics rather than generalities. I rotate strong engineers across workstreams deliberately so they keep growing. The variety and technical depth are often the strongest retention levers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What I'm Looking For */}
      <section className="py-16 px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-light text-white mb-6">
            What I&apos;m looking for.
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            I&apos;m interested in roles where software directly manages physical infrastructure: fleet management, data center automation, infrastructure reliability at global scale. I want to work on systems where uptime matters, where the engineering challenges are in coordination and fault tolerance, and where the team I build has real ownership over what they ship.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 bg-slate-800">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-12">Let&apos;s Connect</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <a href="mailto:BrianPhan06@gmail.com"
               className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105">
              BrianPhan06@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/brianphan-dev" target="_blank" rel="noopener noreferrer"
               className="px-8 py-4 border border-slate-600 text-slate-300 rounded-lg font-medium hover:border-purple-400 hover:text-purple-400 transition-all">
              LinkedIn Profile
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-700 bg-slate-900">
        <div className="max-w-6xl mx-auto text-center text-slate-400 text-sm">
          <p>&copy; 2026 Brian Phan. Software Engineering Manager @ AWS.</p>
        </div>
      </footer>
    </div>
  );
}
