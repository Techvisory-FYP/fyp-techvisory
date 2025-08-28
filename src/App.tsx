import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { Toaster } from '@/components/ui/sonner'
import { 
  Menu, X, Phone, Mail, MapPin, MessageCircle, 
  Cpu, Globe, BarChart3, Zap, Check, ChevronRight,
  Calendar, Users, Award, Star, ExternalLink
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { useKV } from '@github/spark/hooks'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    university: '',
    course: '',
    service: '',
    projectIdea: '',
    deadline: '',
    budget: ''
  })

  const [leads, setLeads] = useKV('fyp-leads', [])

  const services = [
    {
      icon: <Cpu className="w-12 h-12 text-primary" />,
      title: "IoT Prototyping",
      description: "ESP32/Raspberry Pi, sensors, MQTT, mobile control",
      features: ["Firmware", "Cloud", "Mobile"]
    },
    {
      icon: <Zap className="w-12 h-12 text-primary" />,
      title: "Electronics & PCB",
      description: "Schematic, PCB design, BOM, enclosure advice",
      features: ["KiCad", "Altium", "Rapid prototyping"]
    },
    {
      icon: <Globe className="w-12 h-12 text-primary" />,
      title: "Web Application",
      description: "MERN/Next.js, APIs, auth, deployments",
      features: ["FastAPI/Node", "PostgreSQL", "Docker"]
    },
    {
      icon: <BarChart3 className="w-12 h-12 text-primary" />,
      title: "Data Dashboard",
      description: "Analytics dashboards for FYP demos",
      features: ["Power BI", "Metabase", "Superset"]
    }
  ]

  const packages = [
    {
      name: "Starter",
      price: "RM299",
      description: "Perfect for scope definition",
      features: [
        "1 consultation session",
        "Scope documentation", 
        "Project roadmap",
        "Tech stack recommendation"
      ]
    },
    {
      name: "Builder", 
      price: "RM999",
      description: "Complete project development",
      features: [
        "Everything in Starter",
        "Weekly check-ins",
        "Starter code repository", 
        "Basic demo preparation",
        "Email support"
      ]
    },
    {
      name: "Capstone",
      price: "RM1,999", 
      description: "Premium end-to-end support",
      features: [
        "Everything in Builder",
        "Mentor-on-call access",
        "Production deployment",
        "Viva preparation & rehearsal",
        "30-day post-delivery support"
      ]
    }
  ]

  const portfolio = [
    {
      title: "Smart Hydroponics",
      category: "IoT",
      description: "Automated plant monitoring system with mobile app control",
      tech: ["ESP32", "React Native", "MQTT", "Firebase"]
    },
    {
      title: "Wearable ECG", 
      category: "Electronics",
      description: "Real-time heart monitoring with cloud analytics",
      tech: ["Arduino", "PCB Design", "LoRa", "Python"]
    },
    {
      title: "Campus Lost & Found",
      category: "Web App", 
      description: "Full-stack platform for university item recovery",
      tech: ["Next.js", "PostgreSQL", "Tailwind", "Vercel"]
    },
    {
      title: "Energy Monitor",
      category: "Dashboard",
      description: "Real-time energy consumption analytics",
      tech: ["Power BI", "IoT Sensors", "Azure", "REST API"]
    }
  ]

  const testimonials = [
    {
      name: "Ahmad Rahman",
      university: "UTM",
      year: "2024",
      text: "Techvisory helped me build a complete IoT system in just 8 weeks. The mentoring was invaluable for my viva presentation."
    },
    {
      name: "Priya Sharma", 
      university: "UTAR",
      year: "2023",
      text: "From concept to deployment, they guided every step. My dashboard project scored full marks and got featured by the faculty."
    },
    {
      name: "Lim Wei Ming",
      university: "UCSI", 
      year: "2024",
      text: "The weekly check-ins kept me on track. Best investment for my FYP - stress-free and learned so much!"
    }
  ]

  const faqs = [
    {
      question: "Is this plagiarism?",
      answer: "No. We mentor and co-build ethically; you own the original code. We guide your learning process and ensure all work is your own intellectual contribution."
    },
    {
      question: "Will you join my viva?", 
      answer: "We prepare you with mock sessions, practice questions, and presentation coaching so you can confidently present your work to the examination panel."
    },
    {
      question: "Which stacks do you support?",
      answer: "ESP32, Raspberry Pi, Arduino, Next.js, React, FastAPI, Node.js, PostgreSQL, MongoDB, Python, and many more. Contact us for specific requirements."
    },
    {
      question: "Payment schedule?",
      answer: "50% to start the project, 50% on delivery. We accept bank transfer, PayPal, or installment plans for larger packages."
    },
    {
      question: "NDA available?",
      answer: "Yes, we provide Non-Disclosure Agreements on request to protect your project ideas and intellectual property."
    },
    {
      question: "Support window?",
      answer: "30 days post-delivery support included. Extended support packages available for ongoing maintenance and updates."
    }
  ]

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const newLead = {
      id: Date.now(),
      ...formData,
      selectedPlan,
      timestamp: new Date().toISOString()
    }

    try {
      setLeads(currentLeads => [...currentLeads, newLead])
      toast.success("Thank you! We'll contact you within 24 hours.")
      setFormData({
        name: '',
        email: '',
        phone: '',
        university: '',
        course: '',
        service: '',
        projectIdea: '',
        deadline: '',
        budget: ''
      })
      setIsBookingModalOpen(false)
    } catch (error) {
      toast.error("Something went wrong. Please try again.")
    }
  }

  const whatsappLink = `https://wa.me/60123456789?text=Hi Techvisory! I need FYP help for ${formData.service || '[Service]'}. Deadline: ${formData.deadline || '[date]'}.`

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary">FYP.Techvisory</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-foreground hover:text-primary transition-colors">Services</a>
              <a href="#pricing" className="text-foreground hover:text-primary transition-colors">Pricing</a>
              <a href="#portfolio" className="text-foreground hover:text-primary transition-colors">Portfolio</a>
              <a href="#faq" className="text-foreground hover:text-primary transition-colors">FAQ</a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors">Contact</a>
              <Button asChild>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat on WhatsApp
                </a>
              </Button>
            </nav>

            {/* Mobile menu button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden py-4 border-t border-border"
            >
              <nav className="flex flex-col space-y-4">
                <a href="#services" className="text-foreground hover:text-primary transition-colors">Services</a>
                <a href="#pricing" className="text-foreground hover:text-primary transition-colors">Pricing</a>
                <a href="#portfolio" className="text-foreground hover:text-primary transition-colors">Portfolio</a>
                <a href="#faq" className="text-foreground hover:text-primary transition-colors">FAQ</a>
                <a href="#contact" className="text-foreground hover:text-primary transition-colors">Contact</a>
                <Button asChild className="w-fit">
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </nav>
            </motion.div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  Final Year Project Consultation
                </h1>
                <p className="text-xl text-muted-foreground">
                  Get from idea to demo — ethically, fast, and stress-free.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">IoT</Badge>
                  <Badge variant="secondary">Electronics</Badge>
                  <Badge variant="secondary">Web Application</Badge>
                  <Badge variant="secondary">Dashboard</Badge>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-accent" />
                  <span>Idea to Demo</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-accent" />
                  <span>One-on-One Mentoring</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-accent" />
                  <span>Ethical & original work</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Chat on WhatsApp
                  </a>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => setIsBookingModalOpen(true)}
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Free 15-min Call
                </Button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="bg-card rounded-2xl p-8 shadow-lg border">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Project Dashboard</h3>
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-accent rounded-full"></div>
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                      <div className="w-3 h-3 bg-muted rounded-full"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-accent/10 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-accent">85%</div>
                      <div className="text-sm text-muted-foreground">Complete</div>
                    </div>
                    <div className="bg-primary/10 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-primary">12</div>
                      <div className="text-sm text-muted-foreground">Days Left</div>
                    </div>
                    <div className="bg-muted rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-foreground">A+</div>
                      <div className="text-sm text-muted-foreground">Expected</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Hardware Setup</span>
                      <span className="text-accent">✓</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Software Development</span>
                      <span className="text-primary">85%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Documentation</span>
                      <span className="text-muted-foreground">Pending</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rest of the component continues... */}

      {/* Services Section */}
      <section id="services" className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Our Expertise
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive technical support across all major FYP domains
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <div className="mx-auto mb-4">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple 3-step process to FYP success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Free Consultation",
                description: "Understand course rubric & scope"
              },
              {
                step: "02", 
                title: "Plan & Milestones",
                description: "Timeline, deliverables, tech stack"
              },
              {
                step: "03",
                title: "Build & Handover", 
                description: "Code repo, demo day prep, viva slides"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Transparent Pricing
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the package that fits your project needs and budget
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`h-full ${index === 1 ? 'border-primary shadow-lg scale-105' : ''}`}>
                  <CardHeader className="text-center">
                    {index === 1 && (
                      <Badge className="w-fit mx-auto mb-2">Most Popular</Badge>
                    )}
                    <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                    <div className="text-4xl font-bold text-primary">{pkg.price}</div>
                    <CardDescription>{pkg.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <Check className="w-5 h-5 text-accent flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className="w-full"
                      variant={index === 1 ? "default" : "outline"}
                      onClick={() => {
                        setSelectedPlan(pkg.name)
                        setIsBookingModalOpen(true)
                      }}
                    >
                      Choose Plan
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real projects delivered to satisfied students
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolio.map((project, index) => (
              <Dialog key={index}>
                <DialogTrigger asChild>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="cursor-pointer hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="w-full h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-4"></div>
                        <CardTitle className="text-lg">{project.title}</CardTitle>
                        <Badge variant="secondary" className="w-fit">{project.category}</Badge>
                      </CardHeader>
                    </Card>
                  </motion.div>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>{project.title}</DialogTitle>
                    <DialogDescription>
                      {project.description}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Tech Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, idx) => (
                          <Badge key={idx} variant="outline">{tech}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Student Success Stories
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <CardDescription>"{testimonial.text}"</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.university} • Class of {testimonial.year}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Get Started Today
            </h2>
            <p className="text-xl text-muted-foreground">
              Tell us about your project and we'll get back to you within 24 hours
            </p>
          </motion.div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Project Consultation Request</CardTitle>
              <CardDescription>
                Fill out the form below and we'll contact you to discuss your FYP needs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone/WhatsApp</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="university">University</Label>
                    <Input
                      id="university"
                      value={formData.university}
                      onChange={(e) => setFormData(prev => ({ ...prev, university: e.target.value }))}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="course">Course/Program</Label>
                    <Input
                      id="course"
                      value={formData.course}
                      onChange={(e) => setFormData(prev => ({ ...prev, course: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service">Preferred Service</Label>
                    <Select onValueChange={(value) => setFormData(prev => ({ ...prev, service: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="iot">IoT Prototyping</SelectItem>
                        <SelectItem value="electronics">Electronics & PCB</SelectItem>
                        <SelectItem value="webapp">Web Application</SelectItem>
                        <SelectItem value="dashboard">Data Dashboard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="project">Project Idea</Label>
                  <Textarea
                    id="project"
                    placeholder="Briefly describe your FYP idea..."
                    value={formData.projectIdea}
                    onChange={(e) => setFormData(prev => ({ ...prev, projectIdea: e.target.value }))}
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Project Deadline</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={formData.deadline}
                      onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget Range</Label>
                    <Select onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-500">Under RM500</SelectItem>
                        <SelectItem value="500-1000">RM500 - RM1,000</SelectItem>
                        <SelectItem value="1000-2000">RM1,000 - RM2,000</SelectItem>
                        <SelectItem value="above-2000">Above RM2,000</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button type="submit" className="w-full">
                  Submit Request
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">FYP.Techvisory</h3>
              <p className="text-sm opacity-80 mb-4">
                Final Year Project Consultation for University Students
              </p>
              <div className="text-sm opacity-60">
                © 2024 Techvisory Sdn Bhd
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm opacity-80">
                <div><a href="#services" className="hover:opacity-100">Services</a></div>
                <div><a href="#pricing" className="hover:opacity-100">Pricing</a></div>
                <div><a href="#faq" className="hover:opacity-100">FAQ</a></div>
                <div><a href="#contact" className="hover:opacity-100">Contact</a></div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-sm opacity-80">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  hello@techvisory.io
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  +60 12-345 6789
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="opacity-80 hover:opacity-100">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    f
                  </div>
                </a>
                <a href="#" className="opacity-80 hover:opacity-100">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    t
                  </div>
                </a>
                <a href="#" className="opacity-80 hover:opacity-100">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    in
                  </div>
                </a>
              </div>
            </div>
          </div>
          
          <Separator className="my-8 opacity-20" />
          
          <div className="text-center">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
              Sponsored by Techvisory
            </Badge>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Button
          size="lg"
          className="rounded-full w-14 h-14 shadow-lg"
          asChild
        >
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-6 h-6" />
          </a>
        </Button>
      </motion.div>

      {/* Mobile Sticky CTA Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 z-40">
        <div className="flex gap-3">
          <Button asChild className="flex-1">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat on WhatsApp
            </a>
          </Button>
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => setIsBookingModalOpen(true)}
          >
            <Calendar className="w-4 h-4 mr-2" />
            Book Call
          </Button>
        </div>
      </div>

      {/* Booking Modal */}
      <Dialog open={isBookingModalOpen} onOpenChange={setIsBookingModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Book Free 15-min Consultation</DialogTitle>
            <DialogDescription>
              {selectedPlan && `Selected plan: ${selectedPlan}`}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="modal-name">Name</Label>
              <Input
                id="modal-name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="modal-email">Email</Label>
              <Input
                id="modal-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="modal-phone">Phone/WhatsApp</Label>
              <Input
                id="modal-phone"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Book Consultation
            </Button>
          </form>
        </DialogContent>
      </Dialog>
      
      <Toaster />
    </div>
  )
}

export default App