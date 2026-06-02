import Link from 'next/link';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#FAFAFA] pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-xs text-[#D4AF37] uppercase tracking-widest hover:text-[#FAFAFA] transition-colors mb-12">
          <span>←</span> Back to Home
        </Link>
        <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.02em] uppercase mb-8">Terms of Service</h1>
        <div className="space-y-6 text-[#FAFAFA]/60 leading-relaxed">
          <p>Last updated: June 2026</p>
          <p>
            Welcome to SPEXHOUSE. By accessing our website and using our services, you agree to comply with
            and be bound by the following terms and conditions of use.
          </p>
          <h2 className="text-xl text-[#FAFAFA] mt-8 mb-4 uppercase tracking-wider">Use of Services</h2>
          <p>
            Our eye testing services are provided by qualified optometrists. Prescriptions provided are
            based on the examination conducted on the date of your visit.
          </p>
          <h2 className="text-xl text-[#FAFAFA] mt-8 mb-4 uppercase tracking-wider">Product Purchases</h2>
          <p>
            All custom lenses and luxury frames are subject to availability. Custom lens orders require
            full payment or an advance deposit and cannot be cancelled once processing has begun.
          </p>
          <h2 className="text-xl text-[#FAFAFA] mt-8 mb-4 uppercase tracking-wider">Contact Us</h2>
          <p>
            If you have any questions about these Terms, please contact us at our HSR Layout store
            or via WhatsApp.
          </p>
        </div>
      </div>
    </div>
  );
}
