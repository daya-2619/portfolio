'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Mail, 
  Phone, 
  Github, 
  Linkedin, 
  ExternalLink, 
  Menu, 
  X, 
  ChevronDown,
  Code,
  Database,
  Brain,
  Cloud,
  Send,
  Star,
  Sparkles,
  GithubIcon,
  LinkedinIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const skills = {
    languages: ['C', 'Python', 'Java', 'HTML', 'CSS', 'JavaScript','TypeScript'],
    frameworks: ['React.Js','Next.Js','Node.Js','FastAPI', 'Flask', 'TensorFlow', 'PyTorch', 'OpenCV', 'Kafka', 'Spark'],
    dataScience: ['Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Deep Learning', 'NLP'],
    databases: ['MongoDB', 'SQL', 'PostgreSQL','MySQL'],
    cloud: ['AWS', 'Power BI', 'Tableau', 'Azure'],
    domain: ['Data Engineering', 'Machine Learning', 'Full Stack Development']
  };

  const projects = [
    {
      title: 'Emotion Detection',
      description: 'AI-powered emotion recognition system using computer vision and deep learning',
      link: 'https://daya-2619-emotion-detection-app-sokkqg.streamlit.app'
    },
    {
      title: 'Chatterbox',
      description: 'Real-time chat application with modern UI and seamless messaging',
      link: 'https://chatterbox-2772.vercel.app'
    },
    {
      title: 'FitTrack Pro',
      description: 'Comprehensive fitness tracking application with analytics and progress monitoring',
      link: 'https://fitnesstracking.vercel.app'
    },
    {
      title: 'Thief Detected Alarm',
      description: 'Smart security system with real-time threat detection and alert mechanisms',
      link: 'https://object-detected-alarm.vercel.app'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl text-blue-600">Dayamay Das</div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                    activeSection === item.toLowerCase() ? 'text-blue-600' : 'text-gray-700'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-blue-600"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
                {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 w-full text-left"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center relative z-10">
            {/* Profile Photo */}
            <div className="mb-8 relative">
              <div className="w-48 h-48 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 rounded-full animate-spin-slow"></div>
                <div className="absolute inset-2 bg-white rounded-full p-2">
                  <Image
                    src="/myphoto.jpg"
                    alt="Dayamay Das"
                    width={176}
                    height={176}
                    className="w-full h-full object-cover rounded-full"
                    priority
                  />
                </div>
              </div>
              <div className="absolute -top-4 -right-4">
                <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
              </div>
              <div className="absolute -bottom-2 -left-2">
                <Star className="w-6 h-6 text-pink-400 animate-bounce" />
              </div>
            </div>
            
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                Dayamay Das
              </h1>
              <h2 className="text-xl md:text-2xl text-yellow-300 font-semibold mb-2 drop-shadow-md">
                B.Tech in Computer Science & Engineering (AI & ML)
              </h2>
              <p className="text-lg md:text-xl text-white/90 mb-4 drop-shadow-md">
                Full Stack Developer | Machine Learning Specialist | Data Engineer
              </p>
              <div className="mb-6">
                <p className="text-white/80 mb-2 drop-shadow-md">Brainware University</p>
                <div className="inline-flex items-center bg-white/20 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-white/30">
                  <span className="text-sm font-medium text-white">CGPA: </span>
                  <span className="text-xl font-bold text-yellow-300 ml-1">9.43</span>
                  <span className="text-sm text-white/80 ml-2">(89.3%)</span>
                </div>
              </div>
              <Button 
                onClick={() => scrollToSection('projects')}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-white/20"
              >
                View My Projects
                <ChevronDown className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                I am a passionate Full Stack Developer with specialization in Machine Learning and Data Engineering. 
                I love building scalable applications, working with AI/ML models, and solving real-world problems 
                with data-driven insights.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-purple-600 mr-3" />
                  <a href="mailto:dayamay2619@gmail.com" className="text-gray-700 hover:text-purple-600 transition-colors">
                    dayamay2619@gmail.com
                  </a>
                </div>
                <div className="flex items-center">
                  <GithubIcon className="h-5 w-5 text-purple-600 mr-3" />
                  <a href="https://github.com/daya-2619" className="text-gray-700 hover:text-purple-600 transition-colors">
                    Github
                  </a>
                </div>
                <div className="flex items-center">
                  <LinkedinIcon className="h-5 w-5 text-purple-600 mr-3" />
                  <a href="https://www.linkedin.com/in/dayamay-das-036466351" className="text-gray-700 hover:text-purple-600 transition-colors">
                    Linkedin
                  </a>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-pink-600 mr-3" />
                  <a href="tel:+919800387919" className="text-gray-700 hover:text-pink-600 transition-colors">
                    +91 9800387919
                  </a>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200">
                <Code className="h-12 w-12 text-cyan-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">Full Stack</h3>
                <p className="text-sm text-gray-600">Development</p>
              </Card>
              <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                <Brain className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">Machine</h3>
                <p className="text-sm text-gray-600">Learning</p>
              </Card>
              <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <Database className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">Data</h3>
                <p className="text-sm text-gray-600">Engineering</p>
              </Card>
              <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
                <Cloud className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">Cloud</h3>
                <p className="text-sm text-gray-600">Technologies</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">Skills & Expertise</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-blue-800">Languages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.languages.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-shadow">
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-green-800">Frameworks & Libraries</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.frameworks.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-shadow">
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-purple-800">Data Science & ML</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.dataScience.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-shadow">
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-orange-800">Databases</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.databases.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-shadow">
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-indigo-50 to-blue-50 border-indigo-200">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-indigo-800">Cloud & Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.cloud.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-gradient-to-r from-indigo-500 to-blue-500 text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-shadow">
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-pink-50 to-rose-50 border-pink-200">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-pink-800">Domain Expertise</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.domain.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-shadow">
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-4">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-gray-50 border-2 border-transparent hover:border-gradient-to-r hover:from-cyan-200 hover:to-blue-200">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-blue-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    asChild
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Live App
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">Get In Touch</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Let's Connect</h3>
              <p className="text-gray-700 mb-8">
                I'm always interested in new opportunities and exciting projects. 
                Feel free to reach out if you'd like to collaborate or just have a chat!
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="h-6 w-6 text-purple-600 mr-4" />
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <a href="mailto:dayamay2619@gmail.com" className="text-purple-600 hover:text-purple-700">
                      dayamay2619@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="h-6 w-6 text-pink-600 mr-4" />
                  <div>
                    <p className="font-medium text-gray-900">Phone</p>
                    <a href="tel:+919800387919" className="text-pink-600 hover:text-pink-700">
                      +91 9800387919
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <Card className="p-6 bg-gradient-to-br from-white to-purple-50 border-purple-200 shadow-xl">
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your Name"
                    className="w-full"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Your message here..."
                    rows={4}
                    className="w-full"
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 via-purple-900 to-violet-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-300">
              © Dayamay Das.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}