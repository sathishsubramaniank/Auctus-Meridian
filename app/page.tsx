'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Menu,
  X,
  TrendingUp,
  BarChart3,
  Zap,
  Target,
  Brain,
  LineChart,
  CheckCircle2,
  ArrowRight,
  Linkedin,
} from 'lucide-react';

// ============================================================================
// DATA STRUCTURES
// ============================================================================

const metrics = [
  { value: '+312%', label: 'Organic Pipeline Growth' },
  { value: '8.4x', label: 'ROAS Improvement' },
  { value: '$42M', label: 'Influenced Revenue' },
  { value: '-61%', label: 'CAC Reduction' },
];

const services = [
  {
    icon: Brain,
    title: 'SEO Intelligence',
    description: 'AI-powered organic visibility systems with predictive modeling',
  },
  {
    icon: BarChart3,
    title: 'Data & Attribution',
    description: 'Unified multi-touch attribution architecture for enterprise scale',
  },
  {
    icon: Zap,
    title: 'Lifecycle Automation',
    description: 'Intelligent nurturing systems that drive qualified pipeline',
  },
  {
    icon: Target,
    title: 'Performance Media',
    description: 'Data-driven paid strategy optimized for enterprise ROAS',
  },
];

const intelligenceInsights = [
  'Predictive growth modeling',
  'Unified attribution architecture',
  'AI reporting systems',
  'Executive dashboards',
];

const processSteps = [
  { number: 1, icon: Brain, title: 'Discover', description: 'Audit systems, analyze gaps' },
  { number: 2, icon: LineChart, title: 'Model', description: 'Build predictive frameworks' },
  { number: 3, icon: Zap, title: 'Execute', description: 'Implement growth infrastructure' },
  { number: 4, icon: TrendingUp, title: 'Optimize', description: 'Refine with live data' },
  { number: 5, icon: Target, title: 'Automate', description: 'Scale through AI systems' },
  { number: 6, icon: BarChart3, title: 'Scale', description: 'Enterprise performance' },
];

const caseStudies = [
  {
    title: 'Enterprise SaaS Platform',
    metric: '+284%',
    label: 'SQL Growth',
    kpis: [
      { label: 'CAC', value: '-48%' },
      { label: 'ROAS', value: '6.2x' },
      { label: 'Pipeline', value: '+312%' },
    ],
  },
  {
    title: 'DTC Technology Brand',
    metric: '+162%',
    label: 'Revenue Growth',
    kpis: [
      { label: 'AOV', value: '+34%' },
      { label: 'LTV', value: '+89%' },
      { label: 'Conversion', value: '+45%' },
    ],
  },
];

const insights = [
  {
    icon: Brain,
    title: 'AI Search & Organic Visibility',
    description: 'How AI is transforming search rankings and content strategy in 2026',
  },
  {
    icon: BarChart3,
    title: 'Enterprise Attribution Systems',
    description: 'Building unified attribution models that drive better marketing decisions',
  },
  {
    icon: LineChart,
    title: 'Predictive Growth Forecasting',
    description: 'Using ML to forecast growth and optimize resource allocation',
  },
];

const trustSegments = [
  'Enterprise SaaS',
  'Funded Startups',
  'Growth Teams',
  'Tech Brands',
  'AI Companies',
];

// ============================================================================
// ANIMATION VARIANTS
// ============================================================================

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

// ============================================================================
// COMPONENTS
// ============================================================================

export default function NexaGrowth() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0D10] text-white overflow-hidden">
      {/* ====== HEADER ====== */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-[#0B0D10]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            className="flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              NEXA GROWTH
            </div>
            <div className="text-xs text-gray-400">AI-Native Enterprise Growth Systems</div>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['Services', 'Intelligence', 'Outcomes', 'Process', 'Insights'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-gray-300 hover:text-cyan-400 transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button className="px-6 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg hover:shadow-cyan-500/50 transition-all text-sm font-semibold">
              Book Strategy Call
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            className="md:hidden bg-[#0B0D10] border-t border-white/10 px-6 py-4 flex flex-col gap-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {['Services', 'Intelligence', 'Outcomes', 'Process', 'Insights'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-gray-300 hover:text-cyan-400"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <button className="w-full mt-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-sm font-semibold">
              Book Strategy Call
            </button>
          </motion.div>
        )}
      </header>

      {/* ====== HERO SECTION ====== */}
      <section className="pt-32 pb-16 px-6 md:px-8 lg:px-12 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-600/10 to-cyan-500/10 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.div
              variants={itemVariants}
              className="inline-block mb-6 px-4 py-2 rounded-full border border-cyan-500/50 bg-cyan-500/10"
            >
              <span className="text-sm text-cyan-300">AI-Native Growth Infrastructure</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl font-black mb-6 leading-tight"
            >
              Growth Systems Engineered for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Enterprise Performance
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-300 mb-8 leading-relaxed max-w-lg"
            >
              Our AI-driven acquisition systems unify data, attribution, and automation to deliver
              predictable, scalable growth for enterprise organizations.
            </motion.p>

            <motion.div variants={itemVariants} className="flex gap-4 mb-12 flex-wrap">
              <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg hover:shadow-cyan-500/50 font-semibold transition-all transform hover:scale-105">
                Schedule Executive Session
              </button>
              <button className="px-8 py-3 rounded-lg border border-cyan-500/50 hover:bg-cyan-500/10 font-semibold transition-all">
                Explore Growth Architecture
              </button>
            </motion.div>

            {/* Metrics Grid */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 gap-6"
            >
              {metrics.map((metric, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                  <div className="text-2xl md:text-3xl font-bold text-cyan-400 mb-1">
                    {metric.value}
                  </div>
                  <div className="text-xs md:text-sm text-gray-400">{metric.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Dashboard Mock */}
          <motion.div
            variants={fadeInUp}
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-cyan-500/20 backdrop-blur-lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-semibold text-gray-300">Live Performance Overview</h3>
                <div className="flex items-center gap-2 text-cyan-400 text-xs">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  Live
                </div>
              </div>

              <div className="space-y-4">
                {/* Revenue Metric */}
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-gray-400 text-sm mb-1">Revenue Influenced</div>
                  <div className="text-3xl font-bold text-cyan-400">$42.3M</div>
                  <div className="text-xs text-green-400 mt-2">↑ 24% vs last month</div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'CAC', value: '$284', change: '-12%' },
                    { label: 'ROAS', value: '8.4x', change: '+34%' },
                    { label: 'Conversion', value: '3.2%', change: '+18%' },
                  ].map((kpi, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="text-xs text-gray-400 mb-1">{kpi.label}</div>
                      <div className="text-lg font-bold">{kpi.value}</div>
                      <div className="text-xs text-green-400 mt-1">{kpi.change}</div>
                    </div>
                  ))}
                </div>

                {/* Simple Bar Chart */}
                <div className="pt-4 border-t border-white/10">
                  <div className="text-xs text-gray-400 mb-3">Attribution by Channel</div>
                  <div className="space-y-2">
                    {[
                      { channel: 'Organic', pct: 42 },
                      { channel: 'Paid', pct: 35 },
                      { channel: 'Direct', pct: 23 },
                    ].map((item, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-400">{item.channel}</span>
                          <span className="text-cyan-400">{item.pct}%</span>
                        </div>
                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${item.pct}%` }}
                            transition={{ duration: 1, delay: idx * 0.1 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====== TRUST STRIP ====== */}
      <section className="py-12 px-6 border-y border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.p
            className="text-center text-sm text-gray-400 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Trusted by industry leaders across:
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-6 md:gap-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {trustSegments.map((segment, idx) => (
              <motion.div key={idx} variants={itemVariants} className="text-sm text-gray-300">
                {segment}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ====== SERVICES SECTION ====== */}
      <section id="services" className="py-20 px-6 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-4">Core Services</h2>
            <p className="text-gray-400 text-lg max-w-2xl">
              Comprehensive growth infrastructure designed for enterprise scale and performance
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="group p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-cyan-500/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2"
                  whileHover={{ y: -6 }}
                >
                  <Icon className="w-10 h-10 text-cyan-400 mb-4" />
                  <h3 className="text-lg font-bold mb-3">{service.title}</h3>
                  <p className="text-sm text-gray-400 mb-4 leading-relaxed">{service.description}</p>
                  <a
                    href="#"
                    className="text-sm font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-2 group-hover:gap-3 transition-all"
                  >
                    Explore Service <ArrowRight size={16} />
                  </a>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ====== INTELLIGENCE SECTION ====== */}
      <section id="intelligence" className="py-20 px-6 md:px-8 lg:px-12 relative">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-600/15 to-cyan-500/15 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={fadeInUp}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-8">
              Decisions Powered by{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Intelligence
              </span>
              , Not Assumptions.
            </h2>

            <div className="space-y-4">
              {intelligenceInsights.map((insight, idx) => (
                <motion.div
                  key={idx}
                  className="flex gap-4 items-start"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <CheckCircle2 className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                  <span className="text-lg text-gray-200">{insight}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Analytics Dashboard */}
          <motion.div
            variants={fadeInUp}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-cyan-500/20 backdrop-blur-lg"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold">Attribution Dashboard</h3>
              <div className="flex items-center gap-2 text-cyan-400 text-xs">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Live Data
              </div>
            </div>

            {/* Top KPIs */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: 'Pipeline Value', value: '$84.2M' },
                { label: 'Conversion Rate', value: '4.8%' },
                { label: 'CAC Payback', value: '8.3mo' },
                { label: 'Revenue Influenced', value: '$42.3M' },
              ].map((kpi, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-xs text-gray-400 mb-2">{kpi.label}</div>
                  <div className="text-xl font-bold text-cyan-400">{kpi.value}</div>
                </div>
              ))}
            </div>

            {/* Attribution Breakdown */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="text-sm text-gray-300 font-semibold mb-4">Attribution Breakdown</div>
              {[
                { channel: 'Organic Search', value: 42 },
                { channel: 'Paid Search', value: 28 },
                { channel: 'Social', value: 18 },
                { channel: 'Direct', value: 12 },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">{item.channel}</span>
                    <span className="text-cyan-400 font-semibold">{item.value}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====== CASE STUDIES ====== */}
      <section id="outcomes" className="py-20 px-6 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-4">Enterprise Outcomes</h2>
            <p className="text-gray-400 text-lg">Results from our growth systems architecture</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {caseStudies.map((study, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="p-8 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-cyan-500/50 transition-all"
                whileHover={{ y: -4 }}
              >
                <h3 className="text-2xl font-bold mb-6">{study.title}</h3>

                {/* Main Metric */}
                <div className="mb-8 p-6 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
                  <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
                    {study.metric}
                  </div>
                  <div className="text-lg text-gray-300">{study.label}</div>
                </div>

                {/* KPI Stats */}
                <div className="grid grid-cols-3 gap-4">
                  {study.kpis.map((kpi, i) => (
                    <div key={i} className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <div className="text-xs text-gray-400 mb-1">{kpi.label}</div>
                      <div className="text-lg font-bold text-cyan-400">{kpi.value}</div>
                    </div>
                  ))}
                </div>

                {/* Mini Bar Chart */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="text-xs text-gray-400 mb-4">Growth Trajectory</div>
                  <div className="flex items-end justify-around gap-3 h-20">
                    {[30, 55, 70, 85, 100].map((val, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-t-lg bg-gradient-to-t from-cyan-500 to-blue-500"
                        style={{ height: `${val}%` }}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${val}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ====== PROCESS SECTION ====== */}
      <section id="process" className="py-20 px-6 md:px-8 lg:px-12 relative">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-500/15 to-blue-600/15 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-4">Our 6-Step System</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From discovery to scale: the proven framework for enterprise growth
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 lg:grid-cols-6 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  variants={itemVariants}
                  className="relative group"
                  whileHover={{ y: -6 }}
                >
                  {/* Watermark Number */}
                  <div className="absolute -top-8 -left-4 text-6xl font-black text-white/5 group-hover:text-cyan-500/10 transition-colors">
                    {step.number}
                  </div>

                  <div className="p-6 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-cyan-500/50 transition-all relative z-10">
                    <Icon className="w-8 h-8 text-cyan-400 mb-4" />
                    <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-400">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ====== INSIGHTS SECTION ====== */}
      <section id="insights" className="py-20 px-6 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-4">Research & Insights</h2>
            <p className="text-gray-400 text-lg">Data-driven analysis on enterprise growth</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {insights.map((insight, idx) => {
              const Icon = insight.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="group p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-cyan-500/50 transition-all"
                  whileHover={{ y: -4 }}
                >
                  <Icon className="w-10 h-10 text-cyan-400 mb-4" />
                  <h3 className="text-lg font-bold mb-3">{insight.title}</h3>
                  <p className="text-sm text-gray-400 mb-6 leading-relaxed">{insight.description}</p>
                  <a
                    href="#"
                    className="text-sm font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-2 group-hover:gap-3 transition-all"
                  >
                    Read Report <ArrowRight size={16} />
                  </a>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ====== FINAL CTA SECTION ====== */}
      <section className="py-24 px-6 md:px-8 lg:px-12 relative overflow-hidden">
        {/* Heavy Glow Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-600/20 via-blue-600/10 to-transparent blur-3xl -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-96 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 blur-3xl -z-10" />

        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="text-5xl md:text-6xl font-black mb-8 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Build a Growth System Designed for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Enterprise Scale
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Let's architect your growth infrastructure with AI, data, and proven frameworks.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <button className="px-10 py-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg hover:shadow-cyan-500/50 font-bold text-lg transition-all transform hover:scale-105">
              Schedule Strategy Session
            </button>
            <button className="px-10 py-4 rounded-lg border-2 border-cyan-500/50 hover:bg-cyan-500/10 font-bold text-lg transition-all">
              View Intelligence Framework
            </button>
          </motion.div>
        </div>
      </section>

      {/* ====== FOOTER ====== */}
      <footer className="border-t border-white/10 py-12 px-6 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <div className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-1">
                NEXA GROWTH
              </div>
              <p className="text-sm text-gray-400">© 2026 NEXA GROWTH. All rights reserved.</p>
            </div>

            <div className="flex gap-8">
              <a href="#" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors">
                Research
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors">
                Contact
              </a>
              <a
                href="#"
                className="text-sm text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}