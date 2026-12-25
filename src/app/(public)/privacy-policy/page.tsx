export default function PrivacyPolicyPage() {
  return (
    <div className="container mt-8 max-w-4xl">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 sm:p-10 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
          <p className="text-sm text-gray-500 mt-1">
            Last updated: {new Date().getFullYear()}
          </p>
        </div>

        <section className="space-y-2 text-sm text-gray-600 leading-relaxed">
          <h2 className="text-lg font-semibold text-gray-900">
            1. Information We Collect
          </h2>
          <p>
            Ovanoa collects information you provide directly when creating an account,
            verifying a wholesale shop (such as business name, National ID, and trade
            license documents), publishing products, or messaging other users.
          </p>
        </section>

        <section className="space-y-2 text-sm text-gray-600 leading-relaxed">
          <h2 className="text-lg font-semibold text-gray-900">
            2. How We Use Information
          </h2>
          <p>
            We use collected data to operate the B2B marketplace, verify supplier
            authenticity, prevent fraud, connect buyers and sellers in direct chat,
            and improve platform analytics.
          </p>
        </section>

        <section className="space-y-2 text-sm text-gray-600 leading-relaxed">
          <h2 className="text-lg font-semibold text-gray-900">
            3. Verification Documents & Security
          </h2>
          <p>
            Sensitive KYC documents submitted by sellers are restricted to authorized
            administrators only and are never exposed on public shop pages.
          </p>
        </section>

        <section className="space-y-2 text-sm text-gray-600 leading-relaxed">
          <h2 className="text-lg font-semibold text-gray-900">4. Contact</h2>
          <p>
            For privacy questions, contact us at{" "}
            <span className="font-medium text-primary">support@ovanoa.com</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
