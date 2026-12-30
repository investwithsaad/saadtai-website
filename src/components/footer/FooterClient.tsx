'use client'

import Image from 'next/image'
import { useState } from 'react'
import { LeadFormModal } from '../LeadFormModal'
import { trackEvent } from '@/lib/tracking'

/**
 * Footer contact badge. Previously an image with an out-of-date phone number baked in;
 * now plain text so the details stay correct and readable by search engines.
 */
export function FooterClient() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <div className="flex w-full max-w-3xl flex-col items-center gap-6 rounded-xl bg-white/5 p-6 ring-1 ring-white/15 sm:flex-row">
        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-full ring-2 ring-white/30">
          <Image src="/saad.png" alt="Saad Tai" fill sizes="96px" className="object-cover" />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <p className="font-serif text-2xl text-white">Saad Tai</p>
          <p className="text-sm text-white/80">Licensed Real Estate Salesperson, Real Broker NY LLC</p>
          <p className="mt-2 text-sm text-white/90">
            <a href="tel:+15189482552" className="underline-offset-2 hover:underline">(518) 948-2552</a>
            <span className="mx-2 text-white/40">|</span>
            <a href="mailto:saadtherealtor1@gmail.com" className="underline-offset-2 hover:underline">saadtherealtor1@gmail.com</a>
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            trackEvent('cta_clicked', { location: 'footer_badge', label: 'Contact Us' })
            setIsModalOpen(true)
          }}
          className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-white/90"
        >
          Contact Saad
        </button>
      </div>

      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
