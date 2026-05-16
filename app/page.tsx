'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface FAQItem {
  id: number
  question: string
  answer: string
}

const faqData: FAQItem[] = [
  {
    id: 1,
    question: 'Does making a booking with Al Majlis guarantee that the service will be provided?',
    answer: 'Yes, making a confirmed booking with Al Majlis guarantees that the VIP lounge service will be provided as per the package selected, subject to our terms and conditions.'
  },
  {
    id: 2,
    question: 'Why is there a need for the passenger to pre-register for the Al Majlis service?',
    answer: 'Pre-registration is required to ensure proper coordination with airport authorities, secure lounge availability, and provide personalized service arrangements for your travel date.'
  },
  {
    id: 3,
    question: 'Does booking Al Majlis service entitle the passenger to airline benefits such as upgrades and excess baggage allowances?',
    answer: 'No, Al Majlis service is independent of airline services. It does not include airline benefits such as seat upgrades, excess baggage allowances, or frequent flyer benefits.'
  },
  {
    id: 4,
    question: 'Why is there a need to submit credit card details when booking?',
    answer: 'Credit card details are required for payment processing and to secure your booking. We use secure payment gateways to protect your financial information.'
  },
  {
    id: 5,
    question: 'Can passengers that report late for a flight, and refused by the airline, request for a refund?',
    answer: 'Refund policies vary depending on the circumstances. If you are refused by the airline due to late arrival, please contact our customer service team to discuss your specific situation.'
  },
  {
    id: 6,
    question: 'Can no-show passenger request for a refund?',
    answer: 'No-show passengers are generally not eligible for refunds as per our terms and conditions. However, each case is reviewed individually, and you may contact our customer service for assistance.'
  },
  {
    id: 7,
    question: 'Can passengers that advise cancellation, prior to 24 hours of the flight, opt to hold the payment with us?',
    answer: 'Yes, passengers who cancel their booking 24 hours prior to their flight may be eligible to hold their payment as credit for future bookings, subject to our cancellation policy.'
  }
]

export default function FAQPage() {
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set())

  const toggleExpanded = (id: number) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedItems(newExpanded)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-center mb-12 text-white">
            QUESTIONS WE OFTEN GET FROM OUR CUSTOMERS
          </h1>
          
          <div className="space-y-4">
            {faqData.map((item) => (
              <div key={item.id} className="border border-gray-800 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleExpanded(item.id)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-900 transition-colors"
                >
                  <span className="text-white font-medium pr-4">{item.question}</span>
                  <div className="flex-shrink-0 w-8 h-8 bg-dxb-gold rounded flex items-center justify-center">
                    {expandedItems.has(item.id) ? (
                      <ChevronUp className="w-5 h-5 text-black" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-black" />
                    )}
                  </div>
                </button>
                
                {expandedItems.has(item.id) && (
                  <div className="px-6 pb-4">
                    <div className="border-t border-gray-800 pt-4">
                      <p className="text-gray-300 leading-relaxed">{item.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}