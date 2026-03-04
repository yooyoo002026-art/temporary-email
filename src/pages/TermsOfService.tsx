import { Link } from "react-router-dom";
import { FileText, ArrowLeft } from "lucide-react";

export default function TermsOfService() {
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
            <FileText className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white">Terms of Service</h1>
        </div>

        <div className="prose prose-invert max-w-none">
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 space-y-6 text-slate-300">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                1. Agreement to Terms
              </h2>
              <p>
                By accessing and using this Temporary Email service, you accept and agree to be
                bound by the terms and provision of this agreement. If you do not agree to abide
                by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                2. Use License
              </h2>
              <p className="mb-3">
                Permission is granted to temporarily use one copy of the materials (information
                or software) contained on our service for personal, non-commercial transitory
                viewing only. This is the grant of a license, not a transfer of title, and under
                this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Modifying or copying the materials</li>
                <li>Using the materials for any commercial purpose or for any public display</li>
                <li>
                  Attempting to decompile or reverse engineer any software contained on the
                  service
                </li>
                <li>Removing any copyright or other proprietary notations from the materials</li>
                <li>
                  Transferring the materials to another person or "mirroring" the materials on
                  any other server
                </li>
                <li>Using the service for spam or to harass others</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                3. Disclaimer
              </h2>
              <p className="mb-3">
                The materials on our service are provided on an 'as is' basis. We make no
                warranties, expressed or implied, and hereby disclaim and negate all other
                warranties including, without limitation, implied warranties or conditions of
                merchantability, fitness for a particular purpose, or non-infringement of
                intellectual property or other violation of rights.
              </p>
              <p>
                Further, we do not warrant or make any representations concerning the accuracy,
                likely results, or reliability of the use of the materials on its Internet web
                site or otherwise relating to such materials or on any sites linked to this site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                4. Limitations
              </h2>
              <p>
                In no event shall our company or its suppliers be liable for any damages
                (including, without limitation, damages for loss of data or profit, or due to
                business interruption) arising out of the use or inability to use the materials
                on our service, even if we or our authorized representative has been notified
                orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                5. Accuracy of Materials
              </h2>
              <p>
                The materials appearing on our service could include technical, typographical, or
                photographic errors. We do not warrant that any of the materials on our service
                are accurate, complete, or current. We may make changes to the materials contained
                on our service at any time without notice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                6. Links
              </h2>
              <p>
                We have not reviewed all of the sites linked to our website and are not
                responsible for the contents of any such linked site. The inclusion of any link
                does not imply endorsement by us of the site. Use of any such linked website is
                at the user's own risk.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                7. Modifications
              </h2>
              <p>
                We may revise these terms of service for our service at any time without notice.
                By using this service, you are agreeing to be bound by the then current version
                of these terms of service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                8. Governing Law
              </h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the
                laws of the jurisdiction in which the service provider is located, and you
                irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                9. Prohibited Activities
              </h2>
              <p className="mb-3">
                You agree that you will not use this service to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  Send or facilitate spam, unsolicited emails, or any form of harassment
                </li>
                <li>Engage in phishing, hacking, or any illegal activity</li>
                <li>Violate any laws or regulations</li>
                <li>
                  Access or use the service for commercial purposes without permission
                </li>
                <li>Attempt to gain unauthorized access to the service or its systems</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                10. Account Termination
              </h2>
              <p>
                We reserve the right to terminate accounts, refuse service, or remove any
                temporary email address at any time, for any reason. Temporary email accounts are
                automatically deleted after 1 hour of creation.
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
