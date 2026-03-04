import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function Disclaimer() {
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
            <AlertCircle className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white">Disclaimer</h1>
        </div>

        <div className="prose prose-invert max-w-none">
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 space-y-6 text-slate-300">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                Legal Disclaimer
              </h2>
              <p>
                The information provided on this website is for educational and informational
                purposes only. While we strive to provide accurate and up-to-date information, we
                make no representations or warranties of any kind, express or implied, about the
                completeness, accuracy, reliability, suitability, or availability of the service
                or the information contained on the website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                Intended Use
              </h2>
              <p className="mb-3">
                This temporary email service is provided for legitimate purposes, including:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Privacy protection during online registrations</li>
                <li>Testing and development purposes</li>
                <li>Reducing spam in your primary email account</li>
                <li>Signing up for services you may not want to keep long-term</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                Prohibited Uses
              </h2>
              <p className="mb-3">
                You agree NOT to use this service for:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Fraud, phishing, or other illegal activities</li>
                <li>
                  Bypassing security or registration requirements for unauthorized access
                </li>
                <li>Spam, harassment, or bulk messaging</li>
                <li>
                  Violations of intellectual property, privacy, or other laws
                </li>
                <li>Distributing malware or harmful content</li>
                <li>Violating terms of service of third-party platforms</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                No Liability
              </h2>
              <p className="mb-3">
                Under no circumstances shall we be liable for any loss or damage, including
                without limitation, indirect or consequential loss or damage, or any loss or
                damage whatsoever arising from loss of data or profits arising out of, or in
                connection with, the use of this service.
              </p>
              <p>
                We shall also not be liable for any viruses, bugs, or any other technical issues
                that may result from the use of our service or downloading any materials from it.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                Third-Party Links
              </h2>
              <p>
                Our service may contain links to third-party websites. We are not responsible for
                the content, accuracy, or practices of these external sites. Your use of any
                third-party website is at your own risk and subject to their terms and policies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                Service Availability
              </h2>
              <p className="mb-3">
                This service is provided on an "as-is" and "as-available" basis. We do not
                guarantee:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Continuous or uninterrupted service availability</li>
                <li>That all emails will be successfully delivered or received</li>
                <li>That temporary addresses will persist beyond their expiration time</li>
                <li>That the service will be free from errors or bugs</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                User Responsibility
              </h2>
              <p className="mb-3">
                You acknowledge and agree that:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  You are solely responsible for your use of the service and any consequences
                  thereof
                </li>
                <li>You will comply with all applicable laws and regulations</li>
                <li>You will not use this service for any illegal or unauthorized purpose</li>
                <li>
                  You understand that email addresses are automatically deleted after 1 hour
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                Security Notice
              </h2>
              <p className="mb-3">
                While we implement security measures to protect your information, we cannot
                guarantee complete security. Do NOT use temporary email addresses for:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Financial transactions or banking</li>
                <li>Sensitive personal or medical information</li>
                <li>Password recovery for important accounts</li>
                <li>Official or legal documentation</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                Changes to Disclaimer
              </h2>
              <p>
                We reserve the right to modify this disclaimer at any time. Your continued use of
                the service following the posting of revised terms means that you accept and agree
                to the changes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                Acknowledgement
              </h2>
              <p>
                By using this service, you acknowledge that you have read this disclaimer, accept
                all the terms and conditions, and understand that we are not responsible for any
                damage or loss incurred through your use of the service.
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
