import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#FAFAFA] pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-xs text-[#D4AF37] uppercase tracking-widest hover:text-[#FAFAFA] transition-colors mb-12">
          <span>←</span> Back to Home
        </Link>
        <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.02em] uppercase mb-8">Privacy Policy</h1>
        <div className="space-y-6 text-[#FAFAFA]/60 leading-relaxed">
          <p>Last updated: June 2026</p>
          <p>
            At SPEXHOUSE, we take your privacy seriously. This Privacy Policy explains how we collect,
            use, disclose, and safeguard your information when you visit our website or visit our store
            in HSR Layout, Bengaluru.
          </p>
          <h2 className="text-xl text-[#FAFAFA] mt-8 mb-4 uppercase tracking-wider">Information We Collect</h2>
          <p>
            We may collect personal information such as your name, contact details, prescription details,
            and purchase history when you book an eye test, make a purchase, or subscribe to our newsletter.
          </p>
          <h2 className="text-xl text-[#FAFAFA] mt-8 mb-4 uppercase tracking-wider">How We Use Your Information</h2>
          <p>
            We use your information to provide our optical services, process your orders, communicate with
            you about your appointments, and send marketing communications if you have opted in.
          </p>
        </div>
      </div>
    </div>
  );
}
