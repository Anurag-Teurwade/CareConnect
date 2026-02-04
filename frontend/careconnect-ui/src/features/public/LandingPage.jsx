import HeroButton from "../../components/HeroButton";
import Footer from "../../components/Footer";

const LandingPage = () => {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            CareConnect
          </h1>
          <p className="mt-4 text-lg">
            Connecting donors with people who truly need help.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <HeroButton>Donate Now</HeroButton>
            <HeroButton variant="secondary">Request Help</HeroButton>
          </div>
        </div>
      </section>

      {/* PROBLEM STATEMENT */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">
            The Problem We Solve
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Millions need help. Thousands want to donate.
            But trust, transparency, and reach are missing.
            CareConnect bridges that gap.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-12 text-center">
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold text-xl">1. Register</h3>
              <p className="mt-2 text-gray-600">
                Create an account as a donor or beneficiary.
              </p>
            </div>

            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold text-xl">2. Donate or Request</h3>
              <p className="mt-2 text-gray-600">
                Donate funds or submit a verified request for help.
              </p>
            </div>

            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold text-xl">3. Track & Verify</h3>
              <p className="mt-2 text-gray-600">
                Track donations and request status transparently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">
            Built on Trust & Transparency
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Admin-approved users, verified requests,
            and transparent donation tracking ensure every
            contribution reaches the right hands.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
