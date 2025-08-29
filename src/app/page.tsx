
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Mail, Github, Linkedin, Instagram } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 text-white">
      {/* Header */}
      <header className="flex items-center justify-between p-6 lg:px-12">
        <h1 className="text-4xl font-bold text-green-500">Luís Octávio <br /> <h1 className="text-6xl">Barcelos</h1></h1>
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
            Home
          </a>
          <a href="#" className="text-gray-300 hover:text-white transition-colors">
            About
          </a>
          <a href="#" className="text-gray-300 hover:text-white transition-colors">
            Portfolio
          </a>
          <a href="#" className="text-gray-300 hover:text-white transition-colors">
            Contact
          </a>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex items-center justify-between px-6 lg:px-12 py-12 lg:py-24">
        <div className="flex-1 max-w-2xl">
          {/* Ready to Innovate Badge */}
          <Badge
            variant="secondary"
            className="mb-8 bg-purple-800/30 text-purple-300 border-purple-600/50 hover:bg-purple-800/40"
          >
            <span className="mr-2">🚀</span>
            Ponto para Inovar
          </Badge>

          {/* Main Heading */}
          <div className="mb-6">
            <h2 className="text-5xl lg:text-7xl font-bold leading-tight mb-2">Full Stack</h2>
            <h2 className="text-5xl lg:text-7xl font-bold leading-tight bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Developer
            </h2>
          </div>

          {/* Subtitle */}
          <p className="text-xl text-gray-300 mb-6">Computer Science</p>

          {/* Description */}
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Enhancing digital experiences that are smooth, scalable, and made to impress.
          </p>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-3 mb-8">
            <Badge variant="outline" className="bg-gray-800/50 text-gray-300 border-gray-600 hover:bg-gray-700/50">
              React
            </Badge>
            <Badge variant="outline" className="bg-gray-800/50 text-gray-300 border-gray-600 hover:bg-gray-700/50">
              Javascript
            </Badge>
            <Badge variant="outline" className="bg-gray-800/50 text-gray-300 border-gray-600 hover:bg-gray-700/50">
              Node.js
            </Badge>
            <Badge variant="outline" className="bg-gray-800/50 text-gray-300 border-gray-600 hover:bg-gray-700/50">
              PostgreSQL
            </Badge>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3">
              Projects
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-800 px-6 py-3 bg-transparent"
            >
              Contact
              <Mail className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Social Media Icons */}
          <div className="flex space-x-4">
            <a href="#" className="p-3 rounded-full bg-gray-800/50 hover:bg-gray-700/50 transition-colors">
              <Github className="h-5 w-5 text-gray-400" />
            </a>
            <a href="#" className="p-3 rounded-full bg-gray-800/50 hover:bg-gray-700/50 transition-colors">
              <Linkedin className="h-5 w-5 text-gray-400" />
            </a>
            <a href="#" className="p-3 rounded-full bg-gray-800/50 hover:bg-gray-700/50 transition-colors">
              <Instagram className="h-5 w-5 text-gray-400" />
            </a>
          </div>
        </div>

        {/* Right Side Illustration */}
        <div className="hidden lg:flex flex-1 justify-center items-center">
          <div className="relative">
            <img
              src="/3d-developer-workspace-illustration-with-floating-.png"
              alt="Developer workspace illustration"
              className="w-full max-w-lg h-auto"
            />
          </div>
        </div>
      </main>
    </div>
  )
}
