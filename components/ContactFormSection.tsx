export default function ContactFormSection() {
  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-b from-beige-50 to-beige-100">
      <div className="max-w-container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-900 mb-8">
          こちらにてご連絡お待ちしております
        </h2>
        <div className="mt-6">
          <a
            href="mailto:support@aischool-idea.com"
            className="text-xl md:text-2xl text-brown-700 hover:text-brown-900 transition-colors font-medium underline underline-offset-4"
          >
            support@aischool-idea.com
          </a>
        </div>
      </div>
    </section>
  )
}
