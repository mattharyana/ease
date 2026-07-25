import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Zap, Shield, Users, BarChart3, Brain, Settings, Database, Microscope, Target } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-8 w-8 text-emerald-600" />
              <span className="text-xl font-bold text-slate-900">EaaS</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors">Features</a>
              <a href="#pricing" className="text-slate-600 hover:text-slate-900 transition-colors">Pricing</a>
              <a href="#customers" className="text-slate-600 hover:text-slate-900 transition-colors">Customers</a>
              <Button variant="outline" className="mr-2">Sign In</Button>
              <Button className="bg-emerald-600 hover:bg-emerald-700">Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-emerald-100 text-emerald-800 hover:bg-emerald-200" variant="secondary">
              Evaluations as a Service
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Systematically Evaluate and<br />
              <span className="text-emerald-600">Improve Your AI Applications</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Cloud-based platform designed to help businesses systematically evaluate and improve their AI applications,
              particularly those powered by Large Language Models (LLMs). Move beyond vibe checks to data-driven AI optimization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-lg px-8 py-3">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                Book Demo
              </Button>
            </div>
            <p className="text-sm text-slate-500 mt-4">Free tier available • No credit card required</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Powerful Features for AI Evaluation
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Comprehensive tools and frameworks to measure AI performance, identify failure modes,
              and optimize systems using data-driven insights.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <Zap className="h-8 w-8 text-emerald-600 mb-2" />
                <CardTitle>Automated Evaluation Pipelines</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Streamlined workflows for setting up data, task functions, and scoring mechanisms.
                  Supports both simple benchmarks and complex domain-specific evaluations.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <Brain className="h-8 w-8 text-emerald-600 mb-2" />
                <CardTitle>LLM-as-Judge System</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Scalable, natural language-based evaluation using LLM judges for binary classification tasks
                  like correctness, toxicity, and hallucination detection.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <Settings className="h-8 w-8 text-emerald-600 mb-2" />
                <CardTitle>Customizable Data Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Lightweight, domain-specific tools for analyzing traces, logs, and CRM data.
                  Includes filters for scenarios and links to external systems.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <Microscope className="h-8 w-8 text-emerald-600 mb-2" />
                <CardTitle>Error Analysis & Taxonomy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Bottom-up approach to identify domain-specific failure modes using LLMs
                  to build taxonomies from open-ended notes.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <Database className="h-8 w-8 text-emerald-600 mb-2" />
                <CardTitle>RAG Evaluation Framework</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Evaluates Retrieval-Augmented Generation systems using metrics like
                  context relevance, answer faithfulness, and question answering accuracy.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <Shield className="h-8 w-8 text-emerald-600 mb-2" />
                <CardTitle>Monitoring & Debugging</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Real-time monitoring to catch issues before they impact users,
                  with detailed logging and visualization for debugging.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Target Customers Section */}
      <section id="customers" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Built for AI Teams of All Sizes
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              From individual engineers to enterprise teams, EaaS provides the tools you need
              to build reliable, trustworthy AI applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-emerald-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Engineers & PMs</h3>
              <p className="text-slate-600">
                Technical professionals building AI products who want to move beyond proof-of-concepts
                to production-ready systems.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-emerald-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Startup Founders</h3>
              <p className="text-slate-600">
                Leaders of early-stage AI startups who need to understand failure modes
                and scale evaluations for competitive advantage.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-emerald-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">ML Engineers</h3>
              <p className="text-slate-600">
                Technical individual contributors with LLM experience seeking practical tools
                to improve AI performance and operationalize systems.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-emerald-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Enterprises</h3>
              <p className="text-slate-600">
                Medium to large companies integrating LLMs into production environments
                that require scalable, reliable evaluation pipelines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why Choose EaaS?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Transform your AI development process with data-driven evaluation and optimization.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="text-center">
              <Zap className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Faster Iteration</h3>
              <p className="text-slate-600 text-sm">
                Rapidly identify and resolve AI failure modes, reducing development time and costs.
              </p>
            </div>

            <div className="text-center">
              <Target className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Competitive Edge</h3>
              <p className="text-slate-600 text-sm">
                Build AI systems that outperform competitors by ensuring alignment with user needs.
              </p>
            </div>

            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Cost Efficiency</h3>
              <p className="text-slate-600 text-sm">
                Automate evaluation processes, reducing reliance on expensive human labeling.
              </p>
            </div>

            <div className="text-center">
              <Settings className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Scalability</h3>
              <p className="text-slate-600 text-sm">
                Support both small-scale experiments and enterprise-scale evaluations.
              </p>
            </div>

            <div className="text-center">
              <Shield className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Trust & Reliability</h3>
              <p className="text-slate-600 text-sm">
                Transparent, data-driven metrics and human-validated evaluations for trustworthy AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Choose the plan that fits your team size and evaluation needs. Start free and scale as you grow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Freemium Tier */}
            <Card className="border-2 border-slate-200 hover:border-emerald-300 transition-colors">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Freemium</CardTitle>
                  <Badge variant="secondary">Free</Badge>
                </div>
                <CardDescription>Perfect for individuals and experimentation</CardDescription>
                <div className="text-3xl font-bold text-slate-900 mt-4">
                  $0<span className="text-lg font-normal text-slate-600">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Basic evaluation pipelines
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Community Discord access
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Up to 10,000 API calls/month
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Pre-built templates
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant="outline">Get Started</Button>
              </CardFooter>
            </Card>

            {/* Starter Tier */}
            <Card className="border-2 border-emerald-300 hover:border-emerald-400 transition-colors relative">
              <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-emerald-600">Most Popular</Badge>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Starter</CardTitle>
                  <Badge className="bg-emerald-100 text-emerald-800">Small Teams</Badge>
                </div>
                <CardDescription>For small teams building AI products</CardDescription>
                <div className="text-3xl font-bold text-slate-900 mt-4">
                  $99<span className="text-lg font-normal text-slate-600">/month per user</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Full evaluation pipelines
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    LLM-as-Judge systems
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    RAG evaluation framework
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Up to 50,000 API calls/month
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Email support & office hours
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Start Trial</Button>
              </CardFooter>
            </Card>

            {/* Professional Tier */}
            <Card className="border-2 border-slate-200 hover:border-emerald-300 transition-colors">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Professional</CardTitle>
                  <Badge variant="secondary">Growing Teams</Badge>
                </div>
                <CardDescription>For mid-sized companies with ML teams</CardDescription>
                <div className="text-3xl font-bold text-slate-900 mt-4">
                  $499<span className="text-lg font-normal text-slate-600">/month</span>
                </div>
                <p className="text-sm text-slate-500">Up to 10 users, $49/additional user</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Advanced error analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    External system integrations
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Synthetic data generation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Up to 200,000 API calls/month
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Priority support & consulting
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant="outline">Contact Sales</Button>
              </CardFooter>
            </Card>

            {/* Enterprise Tier */}
            <Card className="border-2 border-slate-200 hover:border-emerald-300 transition-colors">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Enterprise</CardTitle>
                  <Badge variant="secondary">Large Scale</Badge>
                </div>
                <CardDescription>For large enterprises with complex AI deployments</CardDescription>
                <div className="text-3xl font-bold text-slate-900 mt-4">
                  Custom<span className="text-lg font-normal text-slate-600"> pricing</span>
                </div>
                <p className="text-sm text-slate-500">Starting at ~$2,000/month</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Unlimited API calls
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    On-premises deployment
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Dedicated account manager
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Advanced monitoring tools
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
                    Custom integrations
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant="outline">Contact Sales</Button>
              </CardFooter>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-600 mb-4">
              All plans include $500-$1,000 in compute credits for Professional and Enterprise tiers
            </p>
            <p className="text-sm text-slate-500">
              14-day money-back guarantee • Switch plans anytime • Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-emerald-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your AI Evaluation?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join thousands of engineers and teams building more reliable, trustworthy AI applications with EaaS.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-slate-100 text-lg px-8 py-3">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-600 text-lg px-8 py-3">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <BarChart3 className="h-8 w-8 text-emerald-400" />
                <span className="text-xl font-bold text-white">EaaS</span>
              </div>
              <p className="text-slate-400 mb-4">
                Systematically evaluate and improve your AI applications with our comprehensive cloud-based platform.
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Product</h3>
              <ul className="space-y-2">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>

          <Separator className="my-8 bg-slate-700" />

          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              © 2025 EaaS. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Terms of Service</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
