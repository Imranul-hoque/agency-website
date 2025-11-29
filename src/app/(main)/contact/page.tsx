import ContactForm from '@/components/contact/contact-form'
import ContactHero from '@/components/contact/contact-hero'
import FAQ from '@/components/contact/faq'

const Contact = () => {
  return (
    <div>
        <ContactHero />
        <ContactForm />
        <FAQ />
    </div>
  )
}

export default Contact