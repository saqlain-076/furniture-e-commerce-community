import React from 'react'
import Image from 'next/image'
import { Award, Users, Truck, Leaf } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-serif">
              About FurniStore
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              For over a decade, we've been dedicated to creating beautiful, functional spaces 
              through carefully curated furniture that combines timeless design with modern comfort.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-serif">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 text-lg">
                <p>
                  Founded in 2013 by interior design enthusiasts Sarah and Michael Johnson, 
                  FurniStore began as a small showroom with a simple mission: to make beautiful, 
                  high-quality furniture accessible to everyone.
                </p>
                <p>
                  What started as a passion project has grown into a trusted destination for 
                  furniture lovers worldwide. We believe that your home should be a reflection 
                  of your personality, and every piece of furniture should tell a story.
                </p>
                <p>
                  Today, we work directly with skilled artisans and sustainable manufacturers 
                  to bring you furniture that not only looks beautiful but also stands the test of time.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600"
                alt="Our Story"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do, from sourcing materials to customer service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="text-primary-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality First</h3>
              <p className="text-gray-600">
                We never compromise on quality. Every piece is carefully selected and tested 
                to meet our high standards.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Leaf className="text-primary-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Sustainability</h3>
              <p className="text-gray-600">
                We're committed to environmental responsibility through sustainable sourcing 
                and eco-friendly practices.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="text-primary-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Customer Focus</h3>
              <p className="text-gray-600">
                Your satisfaction is our priority. We provide exceptional service from 
                browsing to delivery and beyond.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Truck className="text-primary-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Reliable Service</h3>
              <p className="text-gray-600">
                From fast shipping to hassle-free returns, we make your furniture 
                shopping experience smooth and worry-free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The passionate people behind FurniStore who work every day to bring you the best furniture experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <Image
                  src="https://images.unsplash.com/photo-1494790108755-2616b612e647?w=200"
                  alt="Sarah Johnson"
                  fill
                  className="rounded-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-1">Sarah Johnson</h3>
              <p className="text-primary-600 mb-2">Co-Founder & CEO</p>
              <p className="text-gray-600 text-sm">
                Interior designer with 15+ years of experience in creating beautiful living spaces.
              </p>
            </div>

            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200"
                  alt="Michael Johnson"
                  fill
                  className="rounded-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-1">Michael Johnson</h3>
              <p className="text-primary-600 mb-2">Co-Founder & CTO</p>
              <p className="text-gray-600 text-sm">
                Technology expert focused on creating seamless online shopping experiences.
              </p>
            </div>

            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <Image
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200"
                  alt="Emily Chen"
                  fill
                  className="rounded-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-1">Emily Chen</h3>
              <p className="text-primary-600 mb-2">Head of Customer Experience</p>
              <p className="text-gray-600 text-sm">
                Dedicated to ensuring every customer has an exceptional experience with us.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}