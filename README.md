"use client";

import { motion } from "framer-motion";import {ArrowRight,BarChart3,BrainCircuit,ChevronRight,Database,LineChart,Mail,Search,Sparkles,Workflow,} from "lucide-react";

const metrics = [{value: "+312%",label: "Organic Pipeline Growth",},{value: "8.4x",label: "ROAS Improvement",},{value: "$42M",label: "Influenced Revenue",},{value: "-61%",label: "CAC Reduction",},];

const services = [{icon: Search,title: "SEO Intelligence",description:"AI-enhanced organic discoverability systems engineered for scalable acquisition.",},{icon: Database,title: "Data & Attribution",description:"Unified analytics infrastructure with executive-grade reporting systems.",},{icon: Mail,title: "Lifecycle Automation",description:"Revenue-focused CRM, automation, and customer retention architecture.",},{icon: LineChart,title: "Performance Media",description:"Precision acquisition systems optimized around measurable business outcomes.",},];

const insights = ["Predictive growth modeling","Unified attribution architecture","AI-enhanced reporting systems","Executive-level intelligence dashboards",];

const process = [{title: "Discover",description: "AI audits, analytics mapping, and acquisition diagnostics.",},{title: "Model",description: "Forecasting systems and predictive growth architecture.",},{title: "Execute",description: "Omnichannel acquisition and experimentation deployment.",},{title: "Optimize",description: "Continuous CRO, SEO, and funnel intelligence refinement.",},{title: "Automate",description: "Lifecycle systems, CRM orchestration, and AI workflows.",},{title: "Scale",description: "Revenue acceleration through repeatable growth infrastructure.",},];

const caseStudies = [{company: "Enterprise SaaS",metric: "+284%",label: "SQL Growth",},{company: "DTC Technology",metric: "+162%",label: "Revenue Growth",},];

/*PRODUCTION ARCHITECTURE — ELITE AI-NATIVE ENTERPRISE PLATFORM

STACK

Next.js 15 App Router

React 19

TypeScript

Tailwind CSS

Framer Motion

shadcn/ui

Recharts

Lenis

Contentlayer

MDX

Lucide React

Vercel Deployment

FULL FILE TREE

/app/(marketing)/page.tsx/services/page.tsx/ai-growth-systems/page.tsx/platform/page.tsx/research/page.tsx/research/[slug]/page.tsx/case-studies/page.tsx/about/page.tsx/careers/page.tsx/contact/page.tsx/strategy-session/page.tsx/privacy/page.tsx/terms/page.tsx/not-found.tsx/layout.tsx/globals.css/loading.tsx/error.tsx

/components/navigation/dashboard/cards/charts/effects/sections/buttons/metrics/platform/articles/motion/layout/ui

/providerstheme-provider.tsxlenis-provider.tsx

/libmotion.tsutils.tsseo.tscharts.tsconstants.tsanimations.ts

/hooksuse-scroll.tsuse-mouse.tsuse-parallax.tsuse-magnetic.ts

/content/research/case-studies

/datametrics.tsservices.tsdashboards.tsarticles.ts

/stylestypography.csseffects.cssmotion.css

/public/grid/noise/dashboard/logos/images

DESIGN PRINCIPLES

Cinematic enterprise motion

Investor-demo quality visuals

AI-native operating system aesthetic

Executive analytics interfaces

Spatial luxury UI composition

Precision typography hierarchy

Data-centric storytelling

High-trust enterprise positioning

MOTION SYSTEM

Scroll-linked transforms

Dashboard hover elevation

Shared layout transitions

Magnetic CTA system

Progressive stagger orchestration

Floating ambient motion layers

GPU-accelerated transforms

Reduced-motion accessibility support

DASHBOARD SYSTEMS

Revenue Intelligence Console

AI Attribution Network

Growth Signal Monitoring

Executive KPI Layer

Pipeline Forecasting Engine

Enterprise Analytics Command Center

CMS ARCHITECTURE

Contentlayer MDX setup

Research publication engine

Dynamic SEO metadata

Related articles system

Author architecture

Enterprise editorial layouts

Structured data generation

DEPLOYMENT

Vercel optimized

Edge-ready routing

Dynamic imports

Lazy motion loading

Recharts optimization

Image optimization

Route-level code splitting

SEO-first architecture



/app/(marketing)/page.tsx/services/page.tsx/case-studies/page.tsx/research/page.tsx/about/page.tsx/contact/page.tsx/platform/page.tsx/careers/page.tsx/privacy/page.tsx/layout.tsx/globals.css

/components/ui/navigation/dashboard/sections/cards/charts/effects

/lib/motion.ts/seo.ts/data.ts

This file represents the premium homepage experience foundation.Designed for:

Next.js 15 App Router

Tailwind CSS

Framer Motion

shadcn/ui

Enterprise SaaS UX

AI-native growth positioning*/

export default function EnterpriseGrowthAgencyWebsite() {return (

  <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/5 bg-black/20">
    <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
      <div>
        <div className="text-xl font-black tracking-tight">NEXA GROWTH</div>
        <div className="text-xs text-white/40 mt-1">
          AI-Native Enterprise Growth Systems
        </div>
      </div>

      <nav className="hidden lg:flex items-center gap-10 text-sm text-white/60">
        <a href="#services" className="hover:text-white transition">
          Services
        </a>
        <a href="#intelligence" className="hover:text-white transition">
          Intelligence
        </a>
        <a href="#outcomes" className="hover:text-white transition">
          Outcomes
        </a>
        <a href="#process" className="hover:text-white transition">
          Process
        </a>
        <a href="#insights" className="hover:text-white transition">
          Insights
        </a>
      </nav>

      <button className="rounded-full px-5 py-3 bg-white text-black font-semibold hover:scale-105 transition-transform">
        Book Strategy Call
      </button>
    </div>
  </header>

  <section className="relative max-w-7xl mx-auto px-6 pt-24 pb-32 grid lg:grid-cols-2 gap-20 items-center">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="inline-flex items-center gap-3 border border-cyan-400/20 bg-cyan-400/10 rounded-full px-4 py-2 text-sm text-cyan-200 mb-8">
        <Sparkles className="w-4 h-4" />
        AI-Native Growth Infrastructure
      </div>

      <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-[-0.06em] max-w-4xl">
        Growth Systems Engineered for Enterprise Performance.
      </h1>

      <p className="mt-8 text-lg text-white/60 leading-relaxed max-w-2xl">
        We design AI-enhanced acquisition systems combining analytics,
        experimentation, automation, and scalable growth infrastructure for
        enterprise brands and funded SaaS companies.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <button className="group px-7 py-4 rounded-full bg-[#2F6BFF] font-semibold hover:scale-105 transition-transform shadow-2xl shadow-blue-500/30 flex items-center gap-3">
          Schedule Executive Session
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

        <button className="px-7 py-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition">
          Explore Growth Architecture
        </button>
      </div>

      <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-5">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <div className="text-3xl font-black">{metric.value}</div>
            <div className="text-sm text-white/45 mt-2 leading-relaxed">
              {metric.label}
            </div>
          </div>
        ))}
      </div>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative"
    >
      <div className="absolute inset-0 bg-cyan-400/10 blur-3xl" />

      <div className="relative rounded-[36px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 shadow-[0_0_80px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="text-sm text-white/40">
              Enterprise Growth Intelligence
            </div>
            <div className="text-2xl font-bold mt-1">
              Live Performance Overview
            </div>
          </div>

          <div className="text-right">
            <div className="text-sm text-white/40">Revenue Influence</div>
            <div className="text-3xl font-black text-cyan-300">$12.8M</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/10 bg-black/30 p-5"
            >
              <div className="text-3xl font-black">{metric.value}</div>
              <div className="text-sm text-white/45 mt-2">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/30 p-6">
          <div className="flex justify-between items-end mb-6">
            <div>
              <div className="text-sm text-white/40">Forecasted Growth</div>
              <div className="text-2xl font-bold mt-1">
                Pipeline Velocity
              </div>
            </div>

            <div className="text-cyan-300 font-bold text-xl">+184%</div>
          </div>

          <div className="h-56 flex items-end gap-3">
            {[30, 42, 36, 58, 61, 72, 90, 112].map((height, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-2xl bg-gradient-to-t from-[#2F6BFF] to-cyan-300/90"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  </section>

  <section className="border-y border-white/5 bg-white/[0.02]">
    <div className="max-w-7xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-8 text-white/40 uppercase tracking-[0.2em] text-xs">
      <span>Enterprise SaaS</span>
      <span>Funded Startups</span>
      <span>Growth Teams</span>
      <span>Technology Brands</span>
      <span>AI-Driven Companies</span>
    </div>
  </section>

  <section id="services" className="max-w-7xl mx-auto px-6 py-32">
    <div className="max-w-3xl mb-20">
      <div className="text-cyan-300 uppercase tracking-[0.3em] text-xs font-semibold mb-6">
        Growth Architecture
      </div>

      <h2 className="text-4xl md:text-6xl font-black tracking-[-0.05em] leading-tight">
        Enterprise Growth Infrastructure Built as an Intelligent System.
      </h2>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      {services.map((service) => {
        const Icon = service.icon;

        return (
          <motion.div
            whileHover={{ y: -6 }}
            key={service.title}
            className="group rounded-[32px] border border-white/10 bg-white/[0.03] p-10 hover:border-cyan-300/40 transition-all duration-500"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2F6BFF] to-cyan-300 flex items-center justify-center mb-8 shadow-2xl shadow-cyan-500/10">
              <Icon className="w-7 h-7 text-black" />
            </div>

            <h3 className="text-3xl font-bold tracking-tight mb-4">
              {service.title}
            </h3>

            <p className="text-white/60 leading-relaxed text-lg">
              {service.description}
            </p>

            <div className="mt-8 inline-flex items-center gap-2 text-cyan-300 text-sm">
              Explore Service
              <ChevronRight className="w-4 h-4" />
            </div>
          </motion.div>
        );
      })}
    </div>
  </section>

  <section
    id="intelligence"
    className="bg-white/[0.02] border-y border-white/5 py-32"
  >
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
      <div>
        <div className="text-cyan-300 uppercase tracking-[0.3em] text-xs font-semibold mb-6">
          Intelligence Layer
        </div>

        <h2 className="text-4xl md:text-6xl font-black tracking-[-0.05em] leading-tight">
          Decisions Powered by Intelligence, Not Assumptions.
        </h2>

        <p className="mt-8 text-lg text-white/60 leading-relaxed">
          Unified analytics architecture combining attribution modeling,
          experimentation intelligence, forecasting systems, and AI-assisted
          reporting into a centralized decision layer.
        </p>

        <div className="mt-10 space-y-5">
          {insights.map((item) => (
            <div
              key={item}
              className="flex items-center gap-4 text-white/80"
            >
              <div className="w-3 h-3 rounded-full bg-cyan-300" />
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[36px] border border-white/10 bg-black/30 p-8 backdrop-blur-xl">
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
            <div className="text-white/40 text-sm">SQL Growth</div>
            <div className="mt-2 text-3xl font-black">+284%</div>
          </div>

          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
            <div className="text-white/40 text-sm">LTV Increase</div>
            <div className="mt-2 text-3xl font-black">+64%</div>
          </div>

          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
            <div className="text-white/40 text-sm">Forecast Accuracy</div>
            <div className="mt-2 text-3xl font-black">91%</div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 h-80 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm text-white/40">
                Acquisition Intelligence
              </div>
              <div className="text-xl font-bold mt-1">
                Attribution Overview
              </div>
            </div>

            <div className="text-cyan-300 text-sm">Live Data</div>
          </div>

          <div className="space-y-5">
            {[78, 52, 91, 67].map((width, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2 text-white/50">
                  <span>Channel {i + 1}</span>
                  <span>{width}%</span>
                </div>

                <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#2F6BFF] to-cyan-300"
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="outcomes" className="max-w-7xl mx-auto px-6 py-32">
    <div className="flex flex-col lg:flex-row justify-between gap-10 mb-20">
      <div className="max-w-3xl">
        <div className="text-cyan-300 uppercase tracking-[0.3em] text-xs font-semibold mb-6">
          Growth Outcomes
        </div>

        <h2 className="text-4xl md:text-6xl font-black tracking-[-0.05em] leading-tight">
          Performance Stories Built Around Revenue Impact.
        </h2>
      </div>

      <p className="max-w-xl text-lg text-white/60 leading-relaxed">
        Every engagement is designed around measurable acquisition
        efficiency, scalable demand generation, and long-term revenue
        infrastructure.
      </p>
    </div>

    <div className="grid lg:grid-cols-2 gap-8">
      {caseStudies.map((item) => (
        <motion.div
          whileHover={{ y: -6 }}
          key={item.company}
          className="rounded-[36px] border border-white/10 bg-white/[0.03] p-10"
        >
          <div className="flex justify-between items-start mb-10">
            <div>
              <div className="text-white/40 text-sm">{item.company}</div>
              <div className="text-3xl font-bold mt-2">
                Enterprise Demand Engine
              </div>
            </div>

            <div className="text-right">
              <div className="text-5xl font-black text-cyan-300">
                {item.metric}
              </div>
              <div className="text-white/40 mt-2">{item.label}</div>
            </div>
          </div>

          <div className="h-56 rounded-3xl border border-white/10 bg-black/30 p-6 flex items-end gap-4">
            {[20, 34, 40, 52, 64, 82, 95].map((height, i) => (
              <div
                key={i}
                className="flex-1 bg-white/5 rounded-t-2xl overflow-hidden"
              >
                <div
                  className="w-full rounded-t-2xl bg-gradient-to-t from-cyan-300 to-[#2F6BFF]"
                  style={{ height: `${height}%` }}
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8">
            <div>
              <div className="text-2xl font-black">47%</div>
              <div className="text-sm text-white/40 mt-1">Lower CAC</div>
            </div>

            <div>
              <div className="text-2xl font-black">162%</div>
              <div className="text-sm text-white/40 mt-1">
                Revenue Growth
              </div>
            </div>

            <div>
              <div className="text-2xl font-black">6.8x</div>
              <div className="text-sm text-white/40 mt-1">ROAS</div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>

  <section id="process" className="bg-white/[0.02] border-y border-white/5 py-32">
    <div className="max-w-7xl mx-auto px-6">
      <div className="max-w-3xl mb-20">
        <div className="text-cyan-300 uppercase tracking-[0.3em] text-xs font-semibold mb-6">
          AI Operating System
        </div>

        <h2 className="text-4xl md:text-6xl font-black tracking-[-0.05em] leading-tight">
          An AI-Enhanced Methodology Designed for Continuous Optimization.
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {process.map((step, index) => (
          <div
            key={step.title}
            className="rounded-3xl border border-white/10 bg-black/30 p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-4 text-8xl font-black text-white/[0.03]">
              0{index + 1}
            </div>

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2F6BFF] to-cyan-300 flex items-center justify-center mb-8">
              <Workflow className="text-black" />
            </div>

            <div className="text-3xl font-bold tracking-tight mb-4">
              {step.title}
            </div>

            <p className="text-white/60 leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>

  <section id="insights" className="max-w-7xl mx-auto px-6 py-32">
    <div className="flex items-end justify-between gap-10 mb-16 flex-wrap">
      <div>
        <div className="text-cyan-300 uppercase tracking-[0.3em] text-xs font-semibold mb-6">
          Intelligence Research
        </div>

        <h2 className="text-4xl md:text-6xl font-black tracking-[-0.05em] leading-tight max-w-3xl">
          Strategic Insights for Modern Growth Leaders.
        </h2>
      </div>

      <button className="rounded-full border border-white/10 bg-white/[0.03] px-6 py-4 hover:bg-white/[0.06] transition">
        Explore Research Hub
      </button>
    </div>

    <div className="grid lg:grid-cols-3 gap-6">
      {[
        {
          title: "AI Search & Organic Visibility",
          description:
            "How AI-driven discovery is reshaping enterprise SEO strategy.",
          icon: BrainCircuit,
        },
        {
          title: "Enterprise Attribution Systems",
          description:
            "Building unified intelligence architecture across acquisition channels.",
          icon: BarChart3,
        },
        {
          title: "Predictive Growth Forecasting",
          description:
            "Using analytics infrastructure to forecast scalable pipeline growth.",
          icon: Database,
        },
      ].map((article) => {
        const Icon = article.icon;

        return (
          <div
            key={article.title}
            className="rounded-[32px] border border-white/10 bg-white/[0.03] p-10 hover:border-cyan-300/40 transition"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2F6BFF] to-cyan-300 flex items-center justify-center mb-8">
              <Icon className="text-black" />
            </div>

            <h3 className="text-2xl font-bold tracking-tight leading-tight">
              {article.title}
            </h3>

            <p className="mt-5 text-white/60 leading-relaxed">
              {article.description}
            </p>

            <div className="mt-8 inline-flex items-center gap-2 text-cyan-300 text-sm">
              Read Report
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        );
      })}
    </div>
  </section>

  <section className="max-w-7xl mx-auto px-6 pb-32">
    <div className="rounded-[40px] border border-white/10 bg-gradient-to-br from-[#111318] to-[#0B0D10] p-14 md:p-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(47,107,255,0.25),transparent_35%)]" />

      <div className="relative max-w-4xl">
        <div className="text-cyan-300 uppercase tracking-[0.3em] text-xs font-semibold mb-6">
          Executive Growth Partnership
        </div>

        <h2 className="text-5xl md:text-7xl font-black tracking-[-0.06em] leading-[0.92] max-w-5xl">
          Build a Growth System Designed for Enterprise Scale.
        </h2>

        <p className="mt-8 text-xl text-white/60 leading-relaxed max-w-3xl">
          Partner with an AI-native performance team focused on measurable
          business outcomes, scalable acquisition infrastructure, and modern
          growth intelligence.
        </p>

        <div className="mt-12 flex flex-wrap gap-5">
          <button className="group px-8 py-5 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform flex items-center gap-3">
            Schedule Strategy Session
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button className="px-8 py-5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition">
            View Intelligence Framework
          </button>
        </div>
      </div>
    </div>
  </section>

  <footer className="border-t border-white/5 py-10">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6 text-sm text-white/40">
      <div>© 2026 NEXA GROWTH — AI-Native Enterprise Growth Systems</div>

      <div className="flex gap-6">
        <a href="#">LinkedIn</a>
        <a href="#">Research</a>
        <a href="#">Contact</a>
      </div>
    </div>
  </footer>
</main>

);}
