import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { faqs } from './src/data/faqs.js'

// Injects FAQPage structured data built from the same data the FAQ section renders,
// so the page and the rich snippet can never drift apart.
const faqJsonLd = () => ({
  name: 'faq-json-ld',
  transformIndexHtml() {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': 'https://sarelhalfon.com/#faq',
      mainEntity: faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    }
    return [{
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify(data),
      injectTo: 'head',
    }]
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), faqJsonLd()],
})
