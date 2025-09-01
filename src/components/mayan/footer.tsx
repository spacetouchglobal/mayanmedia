import React from 'react'

import { CtaBanner } from './cta-banner'

const Footer = () => {
  return (
    <div>
      
      <CtaBanner />
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-6xl px-4 text-sm text-muted-foreground">
          <p className="text-center">
            © {new Date().getFullYear()} MayanMedia. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Footer
