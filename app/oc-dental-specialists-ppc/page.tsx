export default function OCDentalSpecialistsPPC() {
  const phoneNumber = "(949) 789-8989"
  const phoneLink = "tel:19497898989"

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Sticky Mobile CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-blue-600 text-white px-4 py-3 flex items-center justify-between md:hidden shadow-2xl">
        <span className="text-sm font-semibold">Call OC Dental Specialists</span>
        <a 
          href={phoneLink}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-blue-600 text-sm font-bold hover:bg-gray-100 transition"
        >
          📞 Call Now
        </a>
      </div>

      <main className="max-w-6xl mx-auto px-4 pb-24 md:pb-12 pt-8 md:pt-12">
        {/* Hero Section */}
        <section className="mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Dentist in Irvine, CA – All Your Dental Specialists in One Office
              </h1>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Same-day appointments, gentle care, and a full team of specialists under one roof – from cleanings and whitening to implants, Invisalign, and wisdom teeth.
              </p>
              
              <div className="mb-6">
                <a 
                  href={phoneLink}
                  className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-blue-600 text-white font-semibold text-lg shadow-lg hover:bg-blue-700 transition mb-3 w-full md:w-auto"
                >
                  📞 Call {phoneNumber}
                </a>
                <p className="text-sm text-gray-600 mt-2">
                  Same-day & emergency appointments often available
                </p>
              </div>

              <ul className="space-y-3 text-gray-800">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 text-xl">✓</span>
                  <span>Top rated dentist in Irvine</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 text-xl">✓</span>
                  <span>All major services in one convenient office</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3 text-xl">✓</span>
                  <span>Flexible payment options & in-office membership plans</span>
                </li>
              </ul>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src="/images/hero-clp.png" 
                  alt="OC Dental Specialists Office" 
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg px-6 py-4">
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
                </div>
                <p className="text-xs font-semibold text-gray-800">Top Rated in Irvine</p>
                <p className="text-xs text-gray-500">Hundreds of happy patients</p>
              </div>
            </div>
          </div>
        </section>

        {/* Need Dentist Fast */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Need a Dentist in Irvine – Fast?
          </h2>
          <p className="text-lg text-gray-700 mb-6 max-w-3xl leading-relaxed">
            Whether you&apos;re dealing with tooth pain, a broken tooth, swollen gums, or you&apos;re finally ready to fix your smile, OC Dental Specialists can usually see you same-day or quickly. Our highly trained team offers everything from cleanings and fillings to root canals, wisdom teeth removal, Invisalign, implants, and more – all in one convenient Irvine location.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <ul className="space-y-3 text-gray-800">
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 font-bold">•</span>
                <span>Toothache or dental emergency</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 font-bold">•</span>
                <span>Broken, chipped, or infected tooth</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 font-bold">•</span>
                <span>Wisdom teeth pain or swelling</span>
              </li>
            </ul>
            <ul className="space-y-3 text-gray-800">
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 font-bold">•</span>
                <span>Crooked, crowded, or gapped teeth</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 font-bold">•</span>
                <span>Yellow or stained teeth</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-3 font-bold">•</span>
                <span>Missing teeth affecting bite or confidence</span>
              </li>
            </ul>
          </div>

          <a 
            href={phoneLink}
            className="inline-flex items-center text-lg font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
          >
            📞 Call now to speak with the team: {phoneNumber}
          </a>
        </section>

        {/* Why Choose Us */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Patients Choose OC Dental Specialists
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-3xl leading-relaxed">
            At OC Dental Specialists, we make a positive, lasting impact on every patient. Our highly trained specialists cover each major field of dentistry, combining advanced technology with a friendly, family-style atmosphere that makes every visit comfortable and stress-free.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
              <h3 className="font-bold text-gray-900 mb-3 text-lg">Painless Dental Treatments</h3>
              <p className="text-sm text-gray-700">Focused on comfort at every visit with gentle, modern techniques.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
              <h3 className="font-bold text-gray-900 mb-3 text-lg">Experienced Professionals</h3>
              <p className="text-sm text-gray-700">Specialists across general, cosmetic, orthodontic, implant, and surgical care.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
              <h3 className="font-bold text-gray-900 mb-3 text-lg">Beautiful Smile Design</h3>
              <p className="text-sm text-gray-700">Comprehensive cosmetic and restorative options to enhance your smile.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
              <h3 className="font-bold text-gray-900 mb-3 text-lg">One Place for All Needs</h3>
              <p className="text-sm text-gray-700">No bouncing between multiple offices – everything under one roof.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
              <h3 className="font-bold text-gray-900 mb-3 text-lg">Flexible Payment Options</h3>
              <p className="text-sm text-gray-700">In-office membership plans with no yearly maximums or deductibles.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-lg transition">
              <h3 className="font-bold text-gray-900 mb-3 text-lg">Convenient & Modern</h3>
              <p className="text-sm text-gray-700">Easy scheduling, Saturday hours, and top-of-the-line equipment.</p>
            </div>
          </div>
        </section>

        {/* Pricing with Images */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            New Patient Specials & Membership Savings
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <img 
              src="/images/special.jpg" 
              alt="New Patient Special" 
              className="w-full h-auto rounded-xl shadow-lg"
            />
            <img 
              src="/images/special-199.jpg" 
              alt="$199 Special" 
              className="w-full h-auto rounded-xl shadow-lg"
            />
            <img 
              src="/images/special-249.jpg" 
              alt="$249 Special" 
              className="w-full h-auto rounded-xl shadow-lg"
            />
            <img 
              src="/images/special-125.jpg" 
              alt="$125 Special" 
              className="w-full h-auto rounded-xl shadow-lg"
            />
            <img 
              src="/images/special-59.jpg" 
              alt="$59 Special" 
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Membership Plans Available</h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-800">
              <div>
                <p className="font-semibold mb-1">Adult Plan: $450/year or $45/month</p>
                <p>Includes exams, cleanings, X-rays, emergency exam, and $500 off clear aligners.</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Perio Plan: $600/year or $60/month</p>
                <p>For specialized gum care and periodontal maintenance.</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Child Plan: $300/year or $30/month</p>
                <p>Ages 3-13. Includes cleanings, exams, fluoride, X-rays, and discounts.</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 mt-4">
              <strong>No yearly maximums, no deductibles, no claim forms, no waiting periods.</strong> This is a simple in-office savings plan – not insurance.
            </p>
          </div>

          <p className="text-center text-lg text-gray-800">
            Call <a href={phoneLink} className="font-bold text-blue-600 hover:underline">{phoneNumber}</a> to ask about current new patient specials and membership options.
          </p>
        </section>

        {/* Services */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Dentistry in One Irvine Office
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-3xl leading-relaxed">
            From routine cleanings to complex treatment plans, you&apos;ll find specialists for every stage of your smile.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition">
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Preventive Dentistry</h3>
              <p className="text-sm text-gray-700">Cleanings, exams, X-rays, fluoride, checkups.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition">
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Restorative Dentistry</h3>
              <p className="text-sm text-gray-700">Fillings, crowns, bridges, root canals, dentures.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition">
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Cosmetic Dentistry</h3>
              <p className="text-sm text-gray-700">Whitening, veneers, bonding, smile design.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition">
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Orthodontics</h3>
              <p className="text-sm text-gray-700">Braces and Invisalign / clear aligners.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition">
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Implants & All-on-4</h3>
              <p className="text-sm text-gray-700">Single implants, All-on-4, implant dentures.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition">
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Oral Surgery & TMJ</h3>
              <p className="text-sm text-gray-700">Wisdom teeth removal, TMJ disorders, orthognathic surgery, sedation.</p>
            </div>
          </div>

          <p className="text-center text-gray-800">
            Not sure what you need? Call <a href={phoneLink} className="font-bold text-blue-600 hover:underline">{phoneNumber}</a> and our team will help you figure it out in a few minutes.
          </p>
        </section>

        {/* Team Photo Section */}
        <section className="mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Meet Our Expert Team
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Our team of specialized dentists brings decades of combined experience in every field of dentistry. We&apos;re committed to providing you with exceptional care in a comfortable, welcoming environment.
              </p>
              <a 
                href={phoneLink}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
              >
                📞 Schedule Your Visit
              </a>
            </div>
            <div className="relative">
              <img 
                src="/images/team-03.jpg" 
                alt="OC Dental Specialists Team" 
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Patients Love Their Experience Here
          </h2>
          
          <div className="flex items-center gap-2 mb-6">
            <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
            <span className="text-lg font-semibold text-gray-900">Top rated dentist in Irvine</span>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <blockquote className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-600">
              <p className="text-gray-800 mb-3 italic">&quot;I&apos;ve been coming here for just under a year and have never encountered a more caring and friendly staff. Dr. Sharma is kind, professional, and extremely competent.&quot;</p>
              <p className="text-sm font-semibold text-gray-900">– Andi K.</p>
            </blockquote>
            <blockquote className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-600">
              <p className="text-gray-800 mb-3 italic">&quot;Everyone in the office was extremely friendly and accommodating. Dr. Sharma explained my TMJ treatment clearly and answered all my questions. I&apos;m actually looking forward to my next cleaning.&quot;</p>
              <p className="text-sm font-semibold text-gray-900">– Brianne H.</p>
            </blockquote>
            <blockquote className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-600">
              <p className="text-gray-800 mb-3 italic">&quot;Best dental office in Irvine. Dr. Sharma is super gentle and her cosmetic work is amazing. The office is high tech, very clean, and the staff is incredibly caring.&quot;</p>
              <p className="text-sm font-semibold text-gray-900">– Patient Reviews</p>
            </blockquote>
          </div>
        </section>

        {/* Location */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Convenient Irvine Location & Extended Hours
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="font-semibold text-lg text-gray-900 mb-2">OC Dental Specialists</p>
              <div className="flex items-start mb-2">
                <span className="text-blue-600 mr-2">📍</span>
                <div>
                  <p className="text-gray-800">15825 Laguna Canyon Rd, Suite 206</p>
                  <p className="text-gray-800 mb-4">Irvine, CA 92618</p>
                </div>
              </div>
              
              <p className="text-gray-800 mb-4 flex items-center">
                <span className="text-blue-600 mr-2">📞</span>
                <a href={phoneLink} className="font-semibold text-blue-600 hover:underline">{phoneNumber}</a>
              </p>

              <div className="mb-4">
                <p className="font-semibold text-gray-900 mb-2 flex items-center">
                  <span className="text-blue-600 mr-2">🕐</span>
                  Hours
                </p>
                <ul className="space-y-1 text-sm text-gray-700 ml-7">
                  <li>Monday: 8:00 am – 6:00 pm</li>
                  <li>Tuesday: 9:00 am – 6:00 pm</li>
                  <li>Wednesday: 9:00 am – 6:00 pm</li>
                  <li>Thursday: 9:00 am – 7:00 pm</li>
                  <li>Friday: 8:00 am – 6:00 pm</li>
                  <li>Saturday: 9:00 am – 4:00 pm</li>
                  <li>Sunday: Closed</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.8!2d-117.8!3d33.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDQyJzAwLjAiTiAxMTfCsDQ4JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1234567890" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '300px' }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="OC Dental Specialists Location"
              />
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-blue-600 text-white rounded-2xl p-8 md:p-12 text-center shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready for a Healthier, More Confident Smile?
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Call now to schedule your appointment with OC Dental Specialists – your all-in-one dental home in Irvine.
          </p>
          <a 
            href={phoneLink}
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-blue-600 font-bold text-xl shadow-lg hover:bg-gray-100 transition"
          >
            📞 Call {phoneNumber}
          </a>
        </section>
      </main>
    </div>
  )
}
