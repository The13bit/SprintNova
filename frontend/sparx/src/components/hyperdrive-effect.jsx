'use client'

import React, { useState, useEffect, useRef } from 'react'
import { MountainIcon, GithubIcon, TwitterIcon } from 'lucide-react'

const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting)
    }, options)

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    };
  }, [options])

  return [ref, isIntersecting]
}

const HyperdriveWrapper = ({ children, delay = 0 }) => {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 })
  const [hasAnimated, setHasAnimated] = useState(false)
  const [isFirstLoad, setIsFirstLoad] = useState(true)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hasLoaded = sessionStorage.getItem('hasLoaded') === 'true'
      setIsFirstLoad(!hasLoaded)
      if (!hasLoaded) {
        sessionStorage.setItem('hasLoaded', 'true')
      }
    }
  }, [])

  useEffect(() => {
    if (isIntersecting && !hasAnimated && isFirstLoad) {
      setHasAnimated(true)
    }
  }, [isIntersecting, hasAnimated, isFirstLoad])

  const animationStyle = isFirstLoad
    ? {
        opacity: 0,
        transform: 'scale(0.8) translateZ(-1000px)',
        animation: hasAnimated
          ? `hyperdrive 1s ${delay}s cubic-bezier(0.16, 1, 0.3, 1) forwards`
          : 'none',
      }
    : {}

  return (
    (<div
      ref={ref}
      className={`hyperdrive-wrapper ${hasAnimated ? 'animate' : ''}`}
      style={animationStyle}>
      {children}
    </div>)
  );
}

export function HyperdriveEffect() {
  return (
    (<div className="min-h-screen bg-gray-100 flex flex-col text-gray-800">
      <style jsx global>{`
        @keyframes hyperdrive {
          0% {
            opacity: 0;
            transform: scale(0.8) translateZ(-1000px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateZ(0);
          }
        }
        .hyperdrive-wrapper {
          will-change: opacity, transform;
        }
      `}</style>
      <header className="bg-white shadow">
        <nav className="container mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <HyperdriveWrapper>
              <div className="flex items-center">
                <MountainIcon className="h-8 w-8 text-blue-500" />
                <span className="ml-2 text-xl font-bold text-gray-800">HyperCorp</span>
              </div>
            </HyperdriveWrapper>
            <HyperdriveWrapper delay={0.2}>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-800 hover:text-blue-500">Home</a>
                <a href="#" className="text-gray-800 hover:text-blue-500">About</a>
                <a href="#" className="text-gray-800 hover:text-blue-500">Services</a>
                <a href="#" className="text-gray-800 hover:text-blue-500">Contact</a>
              </div>
            </HyperdriveWrapper>
          </div>
        </nav>
      </header>
      <main className="flex-grow container mx-auto px-6 py-8">
        <HyperdriveWrapper delay={0.4}>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to HyperCorp</h1>
          <p className="text-xl text-gray-600 mb-8">Experience the future of web development with our hyperdrive animations.</p>
        </HyperdriveWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <HyperdriveWrapper delay={0.6}>
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Our Mission</h2>
              <p className="text-gray-600">To revolutionize the web with cutting-edge animations and seamless user experiences.</p>
            </div>
          </HyperdriveWrapper>
          <HyperdriveWrapper delay={0.8}>
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Our Vision</h2>
              <p className="text-gray-600">A world where every website captivates users with stunning visual effects and smooth interactions.</p>
            </div>
          </HyperdriveWrapper>
        </div>

        <HyperdriveWrapper delay={1}>
          <div className="bg-blue-500 text-white p-8 rounded-lg shadow">
            <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
            <p className="mb-4">Join us on this exciting journey and transform your web presence today.</p>
            <button
              className="bg-white text-blue-500 font-bold py-2 px-4 rounded hover:bg-blue-100 transition duration-300">
              Learn More
            </button>
          </div>
        </HyperdriveWrapper>
      </main>
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-6">
          <HyperdriveWrapper delay={1.2}>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold">HyperCorp</h3>
                <p className="mt-2">© 2023 HyperCorp. All rights reserved.</p>
              </div>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-blue-400"><TwitterIcon className="h-6 w-6" /></a>
                <a href="#" className="hover:text-blue-400"><GithubIcon className="h-6 w-6" /></a>
              </div>
            </div>
          </HyperdriveWrapper>
        </div>
      </footer>
    </div>)
  );
}