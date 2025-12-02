import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="py-[100px] px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-[65px] leading-tight font-oswald font-bold text-[#2c2927] mb-4">
                Dentist in Irvine, CA
              </h1>
              <h2 className="text-3xl md:text-4xl font-oswald font-semibold text-[#2c2927] mb-6">
                All Your Dental Specialists in One Office Location
              </h2>
              <p className="text-lg text-[#0a0a0a] mb-8 leading-relaxed">
                Our mission at the dental offices of Orange County Dental Specialists is to make a positive and lasting impact on every patient we serve. As leading dentists in Irvine, CA, our goal with each visit is to provide you with the highest quality dental care possible.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <Link
                  href="/appointment-request"
                  className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                >
                  Request an Appointment
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition"
                >
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/team-group-photo.jpg"
                  alt="OC Dental Specialists Team"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DENTAL TREATMENT FOR EVERY NEED */}
      <section className="py-[100px] px-4 mb-[120px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-oswald font-bold text-[#2c2927] mb-6">
                A Dental Treatment for Every Need
              </h2>
              <p className="text-lg text-[#0a0a0a] mb-4 leading-relaxed">
                By having a highly trained specialty dentist in each field of dentistry, we have the expertise to take care of you and your family. Whether you have severe anxiety or need cleaning, let us take care of you. We strive to make your time in our office as comfortable and convenient as possible by creating a family-friendly atmosphere.
              </p>
              <p className="text-lg text-[#0a0a0a] mb-6 leading-relaxed">
                Our dental office in Irvine, CA, sets the standard for OC dental care. Give us a call and begin your journey toward an excellent dental care experience, a beautiful smile, and a comfortable bite.
              </p>
              <Link
                href="/appointment-request"
                className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
              >
                Request an Appointment
              </Link>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/office-team.jpg"
                  alt="OC Dental Specialists Team"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMERGENCY / SAME-DAY */}
      <section className="py-[100px] px-4 mb-[120px] bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-oswald font-bold mb-2">
                Suffering from Dental Pain?
              </h3>
              <h4 className="text-xl md:text-2xl font-oswald font-semibold mb-6">
                Call for Same-Day Dental Appointment
              </h4>
              <a
                href="tel:949-789-8989"
                className="inline-block text-3xl md:text-4xl font-bold mb-4 hover:underline"
              >
                949-789-8989
              </a>
              <div className="flex items-center gap-4 mb-6">
                <Image
                  src="/images/star-rating.png"
                  alt="5 star rating"
                  width={120}
                  height={24}
                  className="object-contain bg-white rounded p-1"
                />
                <p className="text-lg font-semibold">Top Rated Dentist in Irvine</p>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/special-249.jpg"
                  alt="New Patient Special"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP PLANS */}
      <section className="py-[100px] px-4 pb-[100px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-oswald font-bold text-center text-[#2c2927] mb-4">
            Membership Plans
          </h2>
          <h3 className="text-xl md:text-2xl font-oswald font-semibold text-center text-[#2c2927] mb-12">
            Three Plans Available
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Adult Plan */}
            <div className="bg-white p-8 border border-gray-200">
              <h3 className="text-2xl font-oswald font-bold text-[#2c2927] mb-2">Adult Plan</h3>
              <p className="text-[#0a0a0a] mb-4">Lifelong Dental Wellness Within Reach</p>
              <div className="mb-6">
                <p className="text-xl font-semibold text-blue-600">Annual Membership: $450</p>
                <p className="text-lg text-[#0a0a0a]">Month-to-Month Option: $45/month</p>
              </div>
              <h4 className="font-semibold text-[#2c2927] mb-3">Benefits Include:</h4>
              <ul className="space-y-2 text-sm text-[#0a0a0a]">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Periodic exam (2/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Oral cancer screening (2/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Professional cleaning (2/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Fluoride treatment (2/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Emergency exam (1/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>All necessary X-rays included</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>20% discount on all other treatments</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>$500 discount on clear aligners</span>
                </li>
              </ul>
            </div>

            {/* Perio Care Plan */}
            <div className="bg-white p-8 border border-gray-200">
              <h3 className="text-2xl font-oswald font-bold text-[#2c2927] mb-2">Perio Care Plan</h3>
              <p className="text-[#0a0a0a] mb-4">(For Specialized Gum Health Needs)</p>
              <div className="mb-6">
                <p className="text-xl font-semibold text-blue-600">Annual Membership: $600</p>
                <p className="text-lg text-[#0a0a0a]">Month-to-Month Option: $60/month</p>
              </div>
              <h4 className="font-semibold text-[#2c2927] mb-3">Benefits Include:</h4>
              <ul className="space-y-2 text-sm text-[#0a0a0a]">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Periodontal maintenance (3/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Periodic exams (2/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Fluoride treatments (2/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Oral cancer screenings (2/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Emergency exam (1/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>All necessary X-rays included</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>20% discount on all additional treatments</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>$500 discount on clear aligners</span>
                </li>
              </ul>
            </div>

            {/* Child Plan */}
            <div className="bg-white p-8 border border-gray-200">
              <h3 className="text-2xl font-oswald font-bold text-[#2c2927] mb-2">Child Plan (Ages 3–13)</h3>
              <p className="text-[#0a0a0a] mb-4">Preventive Care, Accessible Prices</p>
              <div className="mb-6">
                <p className="text-xl font-semibold text-blue-600">Annual Membership: $300</p>
                <p className="text-lg text-[#0a0a0a]">Month-to-Month Option: $30/month</p>
              </div>
              <p className="text-sm text-[#0a0a0a] mb-4">
                We believe healthy smiles start early. Our Child Plan is designed to give kids the preventive care they need while keeping costs manageable for parents.
              </p>
              <h4 className="font-semibold text-[#2c2927] mb-3">Benefits Include:</h4>
              <ul className="space-y-2 text-sm text-[#0a0a0a]">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Pediatric dental exam (2/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Professional cleanings (2/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Fluoride treatments (2/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Emergency exam (1/year)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>All necessary X-rays included</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>Complimentary consultation for orthodontic screening</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  <span>20% discount on all additional treatments</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/appointment-request"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              Request an Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* SMILE GALLERY */}
      <section className="py-[100px] px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-oswald font-bold text-center text-[#2c2927] mb-12">
            Smile Gallery
          </h2>
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="/images/smile-before.jpg"
                  alt="Before"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="/images/smile-after.jpg"
                  alt="After"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="/images/smile-before.jpg"
                  alt="Before"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="/images/smile-after.jpg"
                  alt="After"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <div className="text-center">
            <Link
              href="/smile-gallery"
              className="text-blue-600 font-semibold hover:underline"
            >
              View More →
            </Link>
          </div>
        </div>
      </section>

      {/* OUR METHODS */}
      <section className="py-[100px] px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-oswald font-bold text-center text-[#2c2927] mb-4">
            Our Methods: A Dental Office that Cares
          </h2>
          <p className="text-lg text-[#0a0a0a] text-center max-w-3xl mx-auto mb-6 leading-relaxed">
            At OC Dental Specialists, we provide fantastic, comprehensive dental care. We take great pride in creating a beautiful new smile for you. To ensure that our patients leave satisfied, we have equipped our office with all the latest dental technologies.
          </p>
          <p className="text-lg text-[#0a0a0a] text-center max-w-3xl mx-auto mb-6 leading-relaxed">
            Every member on our team of dental professionals is trained in cutting-edge dental techniques and methods. Together, we can provide you with the dental care you deserve.
          </p>
          <p className="text-lg text-[#0a0a0a] text-center max-w-3xl mx-auto mb-12 leading-relaxed">
            At our dental office, we offer three types of dentistry to care for your smile.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white p-6">
              <h3 className="text-xl font-oswald font-bold text-[#2c2927] mb-4">Preventive Dentistry</h3>
              <p className="text-[#0a0a0a] mb-4">
                The main goal of proper dental care is preventive care. This branch of dentistry is what you think of when you picture your routine visit to the dentist. The goal is to solve problems before they arise or become too severe.
              </p>
              <p className="text-sm text-[#0a0a0a]">
                <strong>Popular options include:</strong> Dental checkups, Digital X-rays, Cleanings
              </p>
            </div>
            <div className="bg-white p-6">
              <h3 className="text-xl font-oswald font-bold text-[#2c2927] mb-4">Restorative Dentistry</h3>
              <p className="text-[#0a0a0a] mb-4">
                Another significant component of excellent dentistry. Restorative care works exactly how it sounds: restoring your teeth to full health and a better appearance.
              </p>
              <p className="text-sm text-[#0a0a0a]">
                <strong>Popular options include:</strong> Fillings, Root canal, Dental crowns
              </p>
            </div>
            <div className="bg-white p-6">
              <h3 className="text-xl font-oswald font-bold text-[#2c2927] mb-4">Cosmetic Dentistry</h3>
              <p className="text-[#0a0a0a] mb-4">
                Patients who want their smile to reach its full potential can visit for cosmetic dental care. The focus of cosmetic dentistry is to restore and enhance your smile&apos;s appearance.
              </p>
              <p className="text-sm text-[#0a0a0a]">
                <strong>Popular options include:</strong> Teeth whitening, Veneers, Dental bonding
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="py-[100px] px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/hospital-office.jpg"
                  alt="OC Dental Specialists"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-oswald font-bold text-[#2c2927] mb-4">
                OC DENTAL SPECIALIST&apos;S Philosophy
              </h2>
              <h3 className="text-xl md:text-2xl font-oswald font-semibold text-[#2c2927] mb-8">
                SEE WHY OUR PATIENTS THINK THAT O.C. DENTAL SPECIALISTS IS THE BEST
              </h3>
              <ul className="space-y-3 text-lg text-[#0a0a0a]">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">•</span>
                  <span>Painless Dental Treatments</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">•</span>
                  <span>Experienced Dental Professionals</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">•</span>
                  <span>Flexible Payment Options</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">•</span>
                  <span>Beautiful Smile Design</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">•</span>
                  <span>One Place for All Your Dental Needs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">•</span>
                  <span>Convenient Scheduling</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">•</span>
                  <span>Convenient Location</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-3">•</span>
                  <span>Top of the Line Dental Equipment</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SCHEDULE YOUR APPOINTMENT */}
      <section className="py-[100px] px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-oswald font-bold mb-6">
            Schedule Your Appointment
          </h2>
          <p className="text-lg md:text-xl mb-8 leading-relaxed">
            Call to ask us any questions you might have and then schedule an appointment with the best dentist in Orange County. We look forward to meeting you and providing you with a great dental experience.
          </p>
          <Link
            href="/appointment-request"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition"
          >
            Request an Appointment
          </Link>
        </div>
      </section>

      {/* THE EXPERIENCE */}
      <section className="py-[100px] px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-oswald font-bold text-center text-[#2c2927] mb-6">
            The OC Dental Specialist Experience
          </h2>
          <p className="text-lg text-[#0a0a0a] mb-6 leading-relaxed">
            All dental services are performed in a gentle, caring, and professional environment. We provide you with all the information you need, making sure that you are never in the dark about anything. Our goal is that you can make an informed decision on what&apos;s best for you, choosing procedures and dental treatment that you feel comfortable with.
          </p>
          <h3 className="text-2xl md:text-3xl font-oswald font-bold text-center text-[#2c2927] mb-6">
            Your Experience
          </h3>
          <p className="text-lg text-[#0a0a0a] mb-4 leading-relaxed">
            A visit to the dentist should be easy. We cultivate a welcoming and comfortable environment. From a friendly reception to cozy treatment rooms, every aspect is designed to ease anxiety and make your dental experience positive. You embark on a journey towards a radiant and healthy smile by selecting a highly qualified and patient-focused office.
          </p>
          <p className="text-lg text-[#0a0a0a] mb-8 leading-relaxed">
            Our goal is that you can make an informed decision on what&apos;s best for you, choosing procedures and treatments that you feel comfortable with. Call and ask us any questions you might have. Please schedule an appointment with our trusted dentist. We look forward to meeting you and providing you with a great dental experience.
          </p>
          <div className="text-center">
            <Link
              href="/appointment-request"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              Request an Appointment
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
