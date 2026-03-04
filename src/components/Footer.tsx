import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-800/50 border-t border-slate-700 mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg mb-3">
              <span className="text-white font-bold">T</span>
            </div>
            <h3 className="text-white font-bold mb-2">Temporary Email</h3>
            <p className="text-slate-200 text-sm">
              Anonymous, disposable email for your privacy
            </p>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/privacy"
                  className="text-slate-200 hover:text-cyan-300 transition-colors text-sm"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-slate-200 hover:text-cyan-300 transition-colors text-sm"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-slate-200 hover:text-cyan-300 transition-colors text-sm"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-white font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>✓ Instant email generation</li>
              <li>✓ 1 hour duration</li>
              <li>✓ Auto-refresh inbox</li>
              <li>✓ No registration needed</li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">About</h4>
            <p className="text-slate-200 text-sm mb-3">
              This service provides temporary email addresses for privacy and testing purposes.
            </p>
            <p className="text-slate-300 text-xs">
              Uses mail.tm API for secure email handling
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-slate-200 text-sm">
              © {currentYear} Temporary Email. All rights reserved.
            </p>
            <p className="text-slate-200 text-sm">
              Built with privacy in mind
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
