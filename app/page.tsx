"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Card } from "@/components/ui/card"

export default function Home() {
  const [showLoginOptions, setShowLoginOptions] = useState(false)

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 sm:py-16 min-h-screen flex flex-col justify-center">
        <div className="text-center space-y-6 sm:space-y-8 max-w-4xl mx-auto">
          <div className="inline-block px-4 sm:px-6 py-2 bg-emerald-100 text-emerald-800 rounded-full text-xs sm:text-sm font-semibold mb-4">
            Fresh. Healthy. Delicious.
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight px-4">
            PG Food Management System
          </h1>

          <p className="text-base sm:text-xl md:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto px-4">
            Transform your PG dining experience with smart meal management, real-time feedback, and data-driven insights
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6 sm:pt-8 px-4">
            <Button
              onClick={() => setShowLoginOptions(!showLoginOptions)}
              className="w-full sm:w-auto px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg bg-emerald-700 hover:bg-emerald-800 shadow-md transition-all"
            >
              Get Started →
            </Button>
            <Button
              variant="outline"
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg"
            >
              Learn More
            </Button>
          </div>

          {/* Login Options Dropdown */}
          {showLoginOptions && (
            <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-white rounded-xl shadow-lg border border-gray-200 mx-4">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">Choose Your Role</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                <Link href="/login?role=pg_user" className="w-full">
                  <Button className="w-full h-16 sm:h-20 text-sm sm:text-base bg-emerald-700 hover:bg-emerald-800 shadow-sm transition-all">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-base sm:text-lg font-semibold">PG User</span>
                      <span className="text-xs opacity-90">Rate & Review Meals</span>
                    </div>
                  </Button>
                </Link>

                <Link href="/login?role=kitchen_staff" className="w-full">
                  <Button className="w-full h-16 sm:h-20 text-sm sm:text-base bg-emerald-700 hover:bg-emerald-800 shadow-sm transition-all">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-base sm:text-lg font-semibold">Kitchen Staff</span>
                      <span className="text-xs opacity-90">Manage Dishes</span>
                    </div>
                  </Button>
                </Link>

                <Link href="/login?role=manager" className="w-full">
                  <Button className="w-full h-16 sm:h-20 text-sm sm:text-base bg-emerald-700 hover:bg-emerald-800 shadow-sm transition-all">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-base sm:text-lg font-semibold">Manager</span>
                      <span className="text-xs opacity-90">View Analytics</span>
                    </div>
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Scroll Indicator */}
        <div className="text-center mt-12 sm:mt-16 animate-bounce">
          <p className="text-gray-500 text-xs sm:text-sm mb-2">Discover More</p>
          <span className="text-2xl sm:text-3xl">↓</span>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Why Choose Our System?</h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Streamline your PG food management with powerful features designed for everyone
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <Card className="bg-white p-6 sm:p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-emerald-700 rounded-lg flex items-center justify-center mb-4 sm:mb-6">
                <span className="text-3xl sm:text-4xl">👥</span>
              </div>
              <h3 className="font-bold text-xl sm:text-2xl text-gray-900 mb-3 sm:mb-4">For Residents</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✓</span>
                  <span>View daily menu with photos</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✓</span>
                  <span>Rate meals and provide feedback</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✓</span>
                  <span>Report quality issues instantly</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✓</span>
                  <span>Track meal history</span>
                </li>
              </ul>
            </Card>

            <Card className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-emerald-700 rounded-lg flex items-center justify-center mb-6">
                <span className="text-4xl">👨‍🍳</span>
              </div>
              <h3 className="font-bold text-2xl text-gray-900 mb-4">For Kitchen Staff</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 mt-1">✓</span>
                  <span>Easy dish logging system</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 mt-1">✓</span>
                  <span>Upload appetizing food photos</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 mt-1">✓</span>
                  <span>Manage meal schedules</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 mt-1">✓</span>
                  <span>Track preparation logs</span>
                </li>
              </ul>
            </Card>

            <Card className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-emerald-700 rounded-lg flex items-center justify-center mb-6">
                <span className="text-4xl">📊</span>
              </div>
              <h3 className="font-bold text-2xl text-gray-900 mb-4">For Managers</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 mt-1">✓</span>
                  <span>Comprehensive analytics dashboard</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 mt-1">✓</span>
                  <span>AI-powered feedback summaries</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 mt-1">✓</span>
                  <span>Export detailed reports</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 mt-1">✓</span>
                  <span>Track quality trends</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Benefits</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the difference with our comprehensive food management solution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Real-Time Updates</h4>
              <p className="text-sm text-gray-600">Instant meal updates and feedback tracking</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
              <div className="text-5xl mb-4">🎯</div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Smart Analytics</h4>
              <p className="text-sm text-gray-600">Data-driven insights for better decisions</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
              <div className="text-5xl mb-4">🔒</div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Secure & Private</h4>
              <p className="text-sm text-gray-600">Role-based access and data protection</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
              <div className="text-5xl mb-4">📱</div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Mobile Friendly</h4>
              <p className="text-sm text-gray-600">Access anywhere, anytime on any device</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-emerald-50 mb-8 max-w-2xl mx-auto">
            Join hundreds of PG facilities already improving their food management
          </p>
          <Button
            onClick={() => {
              setShowLoginOptions(true)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="px-12 py-6 text-lg bg-white text-emerald-700 hover:bg-gray-100 shadow-md transition-all"
          >
            Login Now →
          </Button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">What Our Users Say</h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Real feedback from PG residents and staff
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <Card className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-700 rounded-full flex items-center justify-center text-white text-xl sm:text-2xl font-bold">
                  R
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-base sm:text-lg">Rahul Kumar</p>
                  <p className="text-xs sm:text-sm text-gray-600">PG Resident</p>
                </div>
              </div>
              <div className="text-yellow-500 mb-3 text-sm sm:text-base">⭐⭐⭐⭐⭐</div>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                "Finally, a way to give feedback about food quality! The management actually listens now. Love the simple interface."
              </p>
            </Card>

            <Card className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-700 rounded-full flex items-center justify-center text-white text-xl sm:text-2xl font-bold">
                  P
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-base sm:text-lg">Priya Singh</p>
                  <p className="text-xs sm:text-sm text-gray-600">Kitchen Manager</p>
                </div>
              </div>
              <div className="text-yellow-500 mb-3 text-sm sm:text-base">⭐⭐⭐⭐⭐</div>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                "Managing daily menus has become so much easier. The photo upload feature helps showcase our dishes beautifully!"
              </p>
            </Card>

            <Card className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-700 rounded-full flex items-center justify-center text-white text-xl sm:text-2xl font-bold">
                  A
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-base sm:text-lg">Amit Patel</p>
                  <p className="text-xs sm:text-sm text-gray-600">PG Owner</p>
                </div>
              </div>
              <div className="text-yellow-500 mb-3 text-sm sm:text-base">⭐⭐⭐⭐⭐</div>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                "The analytics dashboard is incredible! I can track food quality trends and make data-driven decisions easily."
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 bg-emerald-700">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">500+</div>
              <p className="text-sm sm:text-base text-emerald-100">PG Facilities</p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">10K+</div>
              <p className="text-sm sm:text-base text-emerald-100">Active Users</p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">50K+</div>
              <p className="text-sm sm:text-base text-emerald-100">Meals Rated</p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">4.8/5</div>
              <p className="text-sm sm:text-base text-emerald-100">User Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Frequently Asked Questions</h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Everything you need to know about our system
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
            <Card className="bg-white p-5 sm:p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-2 sm:mb-3">How does the feedback system work?</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Users can rate each meal on a scale of 0-5 stars and provide detailed feedback. Our AI analyzes all feedback to generate insights for managers.
              </p>
            </Card>

            <Card className="bg-white p-5 sm:p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-2 sm:mb-3">Can I submit multiple feedbacks per day?</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                You can submit one feedback per dish per day. This ensures authentic and meaningful feedback for each meal.
              </p>
            </Card>

            <Card className="bg-white p-5 sm:p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-2 sm:mb-3">Is my feedback anonymous?</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Your feedback is visible to managers but helps improve food quality. We maintain transparency while respecting privacy.
              </p>
            </Card>

            <Card className="bg-white p-5 sm:p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-2 sm:mb-3">What analytics do managers get?</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Managers get comprehensive reports including average ratings, common issues, AI-generated summaries, and trend analysis to make informed decisions.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 sm:py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12 mb-8 sm:mb-12">
            {/* Company Info */}
            <div className="md:col-span-2">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">PG Food Management System</h3>
              <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6 leading-relaxed">
                Making PG dining better, one meal at a time. We help PG facilities deliver better food experiences through smart feedback and analytics.
              </p>
              <div className="flex items-center gap-2 text-emerald-400 mb-2">
                <span className="text-lg sm:text-xl">✓</span>
                <span className="text-sm sm:text-base">Trusted by 500+ PG facilities</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400">
                <span className="text-lg sm:text-xl">✓</span>
                <span className="text-sm sm:text-base">10,000+ satisfied users</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4">Quick Links</h4>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <a href="#features" className="text-sm sm:text-base text-gray-400 hover:text-emerald-400 transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <button onClick={() => setShowLoginOptions(true)} className="text-sm sm:text-base text-gray-400 hover:text-emerald-400 transition-colors">
                    Login
                  </button>
                </li>
                <li>
                  <a href="#benefits" className="text-sm sm:text-base text-gray-400 hover:text-emerald-400 transition-colors">
                    Benefits
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm sm:text-base text-gray-400 hover:text-emerald-400 transition-colors">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4">Get in Touch</h4>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 text-lg sm:text-xl mt-1">📧</span>
                  <div>
                    <p className="text-xs sm:text-sm text-gray-500 mb-1">Email Support</p>
                    <a href="mailto:support@pgfoodsystem.com" className="text-sm sm:text-base text-gray-300 hover:text-emerald-400 transition-colors break-all">
                      support@pgfoodsystem.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 text-lg sm:text-xl mt-1">💬</span>
                  <div>
                    <p className="text-xs sm:text-sm text-gray-500 mb-1">WhatsApp Support</p>
                    <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base text-gray-300 hover:text-emerald-400 transition-colors">
                      +91-98765-43210
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 text-lg sm:text-xl mt-1">🕐</span>
                  <div>
                    <p className="text-xs sm:text-sm text-gray-500 mb-1">Support Hours</p>
                    <p className="text-sm sm:text-base text-gray-300">
                      Mon-Sat: 9 AM - 7 PM IST
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 sm:pt-8 border-t border-gray-800">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-xs sm:text-sm text-gray-400 text-center sm:text-left">
                © 2025 PG Food Management System. All rights reserved.
              </p>
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                <a href="#" className="text-xs sm:text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-xs sm:text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="text-xs sm:text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
