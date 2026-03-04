import { Link } from "react-router-dom";
import { Shield, ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-slate-800/50 border-b border-slate-700 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to App
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white">Privacy Policy</h1>
        </div>

        <div className="prose prose-invert max-w-none">
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 space-y-6 text-slate-300">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                1. Introduction
              </h2>
              <p>
                Welcome to our Temporary Email service. We are committed to protecting your
                privacy and ensuring you have a positive experience on our platform. This
                Privacy Policy explains how we collect, use, disclose, and safeguard your
                information when you use our service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                2. Information We Collect
              </h2>
              <p className="mb-3">
                <strong className="text-white">Temporary Email Address:</strong> When you use our
                service, we generate a temporary email address. This information is stored only
                on your local device and is not transmitted to our servers.
              </p>
              <p className="mb-3">
                <strong className="text-white">Messages:</strong> Any emails received at your
                temporary address are retrieved from the mail.tm API and stored on your browser's
                local storage for the duration of your session.
              </p>
              <p>
                <strong className="text-white">Usage Analytics:</strong> We may collect
                non-identifying usage information through standard web analytics tools, such as
                page views and general traffic patterns.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                3. Data Storage and Deletion
              </h2>
              <p className="mb-3">
                All temporary email accounts and associated messages are automatically deleted
                after 1 hour. The email address and its messages are completely removed from the
                mail.tm servers.
              </p>
              <p>
                Data stored in your browser's local storage is under your control and can be
                deleted at any time by clearing your browser cache or using the app's delete
                functionality.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                4. Third-Party Services
              </h2>
              <p className="mb-3">
                Our service uses the mail.tm API to create and manage temporary email accounts.
                Please review their Privacy Policy at
                <a
                  href="https://mail.tm"
                  className="text-cyan-400 hover:text-cyan-300 ml-1"
                >
                  mail.tm
                </a>
                .
              </p>
              <p>
                We do not sell, trade, or rent your information to third parties. We may share
                information when required by law or to protect our rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                5. Cookies and Local Storage
              </h2>
              <p>
                Our service uses browser local storage to maintain your temporary email session
                for your convenience. No cookies are used to track your behavior across websites.
                You can clear this data at any time through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                6. Security
              </h2>
              <p className="mb-3">
                We implement security measures to protect your information. However, no method of
                transmission over the Internet is completely secure. We cannot guarantee absolute
                security but are committed to protecting your data.
              </p>
              <p>
                Since temporary email accounts are meant for short-term use, we recommend not
                using them for sensitive personal or financial information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                7. Your Rights
              </h2>
              <p>
                You have the right to access, delete, and control your information. Since all
                emails are automatically deleted after 1 hour and data is stored locally on your
                device, you have complete control over your privacy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                8. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any
                changes by posting the new Privacy Policy on this page and updating the
                "Last Updated" date below.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                9. Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy or our privacy practices, please
                contact us at privacy@temp-mail-app.com.
              </p>
            </section>

            <div className="pt-6 border-t border-slate-700 mt-8">
              <p className="text-slate-500 text-sm">
                <strong>Last Updated:</strong> January 2024
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
