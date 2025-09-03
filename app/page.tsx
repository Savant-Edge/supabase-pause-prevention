import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain, TrendingUp, Calculator, BarChart3, Smartphone, Mail, Phone, MapPin, X } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1F2F46]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[#1F2F46]/95 backdrop-blur-sm z-50 border-b border-[#2A7F9E]/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Image
                src="/images/savant-edge-logo.png"
                alt="Savant Edge Logo"
                width={160}
                height={160}
                className="object-contain"
              />
              <span className="text-[#F4F6F8] font-raleway text-3xl font-bold">Savant Edge</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-[#7B8A99] hover:text-[#5EC7C6] transition-colors font-raleway text-xl">About</a>
              <a href="#services" className="text-[#7B8A99] hover:text-[#5EC7C6] transition-colors font-raleway text-xl">Services</a>
              <a href="#products" className="text-[#7B8A99] hover:text-[#5EC7C6] transition-colors font-raleway text-xl">Products</a>
              <a href="#contact" className="text-[#7B8A99] hover:text-[#5EC7C6] transition-colors font-raleway text-xl">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-background.png"
            alt="AI Brain in Clouds"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          {/* Overlay for better text contrast */}
          <div className="absolute inset-0 bg-[#1F2F46]/40"></div>
        </div>
        
        {/* Content */}
        <div className="container mx-auto text-center relative z-10">
          
          <h1 className="font-raleway text-5xl md:text-7xl font-bold text-[#F4F6F8] mb-6 drop-shadow-lg">
            Savant Edge
          </h1>
          <p className="font-raleway text-3xl md:text-4xl text-[#5EC7C6] mb-8 drop-shadow-md">
            Your edge in every equation
          </p>
          <p className="font-lato text-xl text-[#F4F6F8] max-w-2xl mx-auto mb-12 drop-shadow-md">
            Empowering small and medium businesses with cutting-edge AI-driven financial solutions. 
            Transform your financial operations with intelligent insights and automated precision.
          </p>
          <Button className="bg-gradient-to-r from-[#2A7F9E] to-[#5EC7C6] hover:from-[#5EC7C6] hover:to-[#2A7F9E] text-white font-raleway text-xl px-8 py-3 rounded-lg transition-all duration-300 shadow-xl hover:shadow-2xl">
            Get Started Today
          </Button>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 px-4 bg-[#1A2A3F]">
        <div className="container mx-auto">
          <h2 className="font-raleway text-5xl font-bold text-[#F4F6F8] text-center mb-12">About Us</h2>
          <div className="max-w-4xl mx-auto">
            <p className="font-lato text-xl text-[#7B8A99] text-center mb-8">
              At Savant Edge, we believe that every business deserves access to sophisticated financial intelligence. 
              Our team of AI specialists and financial experts work together to deliver solutions that were once 
              only available to large corporations.
            </p>
            <p className="font-lato text-xl text-[#7B8A99] text-center mb-8">
              Savant Edge is an AI Automation and Auditing Agency with a focus on Finance & Accounting. We focus on AI-enhanced financial consulting for SMBs. We build finance technology stacks and deliver bespoke app development.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-[#1F2F46] border-[#2A7F9E]/30">
                <CardHeader>
                  <Brain className="w-12 h-12 text-[#5EC7C6] mb-4" />
                  <CardTitle className="font-raleway text-2xl text-[#F4F6F8]">AI-Powered</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-lato text-xl text-[#7B8A99]">
                    Leveraging cutting-edge artificial intelligence to provide insights that drive growth.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-[#1F2F46] border-[#2A7F9E]/30">
                <CardHeader>
                  <TrendingUp className="w-12 h-12 text-[#5EC7C6] mb-4" />
                  <CardTitle className="font-raleway text-2xl text-[#F4F6F8]">Growth-Focused</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-lato text-xl text-[#7B8A99]">
                    Every solution is designed to accelerate your business growth and profitability.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-[#1F2F46] border-[#2A7F9E]/30">
                <CardHeader>
                  <Calculator className="w-12 h-12 text-[#5EC7C6] mb-4" />
                  <CardTitle className="font-raleway text-2xl text-[#F4F6F8]">Precision-Driven</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-lato text-xl text-[#7B8A99]">
                    Accurate financial modeling and forecasting to support confident decision-making.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="font-raleway text-5xl font-bold text-[#F4F6F8] text-center mb-12">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-[#1A2A3F] border-[#2A7F9E]/30 hover:border-[#5EC7C6]/50 transition-colors">
              <CardHeader>
                <TrendingUp className="w-16 h-16 text-[#5EC7C6] mb-4" />
                <CardTitle className="font-raleway text-3xl text-[#F4F6F8]">AI-Driven Finance</CardTitle>
                <CardDescription className="font-lato text-xl text-[#7B8A99]">
                  Intelligent financial planning and analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="font-lato text-xl text-[#7B8A99] space-y-2">
                  <li>• Predictive cash flow modeling</li>
                  <li>• Risk assessment and mitigation</li>
                  <li>• Investment optimization</li>
                  <li>• Financial forecasting</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="bg-[#1A2A3F] border-[#2A7F9E]/30 hover:border-[#5EC7C6]/50 transition-colors">
              <CardHeader>
                <Calculator className="w-16 h-16 text-[#5EC7C6] mb-4" />
                <CardTitle className="font-raleway text-3xl text-[#F4F6F8]">Smart Accounting</CardTitle>
                <CardDescription className="font-lato text-xl text-[#7B8A99]">
                  Automated accounting with AI precision
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="font-lato text-xl text-[#7B8A99] space-y-2">
                  <li>• Streamlined Bookkeeping</li>
                  <li>• Cashflow & Revenue Forecasting</li>
                  <li>• FP&A and Budgeting</li>
                  <li>• Compliance monitoring</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="bg-[#1A2A3F] border-[#2A7F9E]/30 hover:border-[#5EC7C6]/50 transition-colors">
              <CardHeader>
                <BarChart3 className="w-16 h-16 text-[#5EC7C6] mb-4" />
                <CardTitle className="font-raleway text-3xl text-[#F4F6F8]">Business Intelligence</CardTitle>
                <CardDescription className="font-lato text-xl text-[#7B8A99]">
                  Data-driven insights for strategic decisions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="font-lato text-xl text-[#7B8A99] space-y-2">
                  <li>• Performance dashboards</li>
                  <li>• Market trend analysis</li>
                  <li>• Customer behavior insights</li>
                  <li>• Competitive intelligence</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 px-4 bg-[#1A2A3F]">
        <div className="container mx-auto">
          <h2 className="font-raleway text-5xl font-bold text-[#F4F6F8] text-center mb-12">Custom Products</h2>
          <div className="max-w-4xl mx-auto">
            <Card className="bg-[#1F2F46] border-[#2A7F9E]/30">
              <CardHeader className="text-center">
                <Smartphone className="w-20 h-20 text-[#5EC7C6] mx-auto mb-4" />
                <CardTitle className="font-raleway text-4xl text-[#F4F6F8]">Tailored AI Applications</CardTitle>
                <CardDescription className="font-lato text-xl text-[#7B8A99]">
                  Custom-built solutions designed specifically for your business needs
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="font-lato text-xl text-[#7B8A99] mb-6">
                  We develop bespoke AI-powered applications that integrate seamlessly with your existing 
                  systems. From automated reporting tools to predictive analytics platforms, our custom 
                  solutions give you the competitive edge you need.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="text-left">
                    <h4 className="font-raleway text-2xl text-[#5EC7C6] mb-3">Features Include:</h4>
                    <ul className="font-lato text-xl text-[#7B8A99] space-y-2">
                      <li>• Custom dashboard development</li>
                      <li>• API integrations</li>
                      <li>• Mobile-responsive design</li>
                      <li>• Real-time data processing</li>
                    </ul>
                  </div>
                  <div className="text-left">
                    <h4 className="font-raleway text-2xl text-[#5EC7C6] mb-3">Benefits:</h4>
                    <ul className="font-lato text-xl text-[#7B8A99] space-y-2">
                      <li>• Increased operational efficiency</li>
                      <li>• Better decision-making</li>
                      <li>• Reduced manual errors</li>
                      <li>• Scalable solutions</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="font-raleway text-5xl font-bold text-[#F4F6F8] text-center mb-12">Get In Touch</h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div>
              <h3 className="font-raleway text-3xl text-[#5EC7C6] mb-6">Ready to Transform Your Business?</h3>
              <p className="font-lato text-xl text-[#7B8A99] mb-8">
                Contact us today to discover how Savant Edge can revolutionize your financial operations 
                with AI-powered solutions tailored to your business needs.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-[#5EC7C6]" />
                  <span className="font-lato text-xl text-[#7B8A99]">info@savantedge.net</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-[#5EC7C6]" />
                  <span className="font-lato text-xl text-[#7B8A99]">+1 (587) 887 8717</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-[#5EC7C6]" />
                  <span className="font-lato text-xl text-[#7B8A99]">Calgary, Alberta</span>
                </div>
                <div className="flex items-center space-x-3">
                  <X className="w-5 h-5 text-[#5EC7C6]" />
                  <a href="https://x.com/SavantEdge" target="_blank" rel="noopener noreferrer" className="font-lato text-xl text-[#7B8A99] hover:text-[#5EC7C6] transition-colors">
                    @SavantEdge
                  </a>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Policies Section */}
      <section className="py-12 px-4 bg-[#1F2F46]">
        <div className="container mx-auto">
          <h2 className="font-raleway text-4xl font-bold text-[#F4F6F8] text-center mb-8">Policies</h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <Card className="bg-[#1A2A3F] border-[#2A7F9E]/30">
              <CardHeader>
                <CardTitle className="font-raleway text-2xl text-[#F4F6F8]">Return Policy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-lato text-xl text-[#7B8A99]">
                  Digital services are non-returnable; refunds are considered on a case-by-case basis within 14 days.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-[#1A2A3F] border-[#2A7F9E]/30">
              <CardHeader>
                <CardTitle className="font-raleway text-2xl text-[#F4F6F8]">Cancellation Policy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-lato text-xl text-[#7B8A99]">
                  Cancel with 30 days' notice via info@savantedge.net, no partial refunds.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A2A3F] py-8 px-4 border-t border-[#2A7F9E]/20">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Image
              src="/images/savant-edge-logo.png"
              alt="Savant Edge Logo"
              width={32}
              height={32}
              className="object-contain"
            />
            <span className="text-[#F4F6F8] font-raleway text-xl font-bold">Savant Edge</span>
          </div>
          <p className="font-lato text-xl text-[#7B8A99]">
            © 2024 Savant Edge. All rights reserved. Your edge in every equation.
          </p>
        </div>
      </footer>
    </div>
  )
}
