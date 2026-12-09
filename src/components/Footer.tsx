import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <img src="/logo.png" alt="AuraPal" className="h-7 w-7 rounded-lg" />
              <span className="font-display font-bold">AuraPal</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">Free AI career tools. No credit card.</p>
            <p className="text-xs text-muted-foreground">© 2026 AuraPal. All rights reserved.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link></li>
              <li><Link to="/resume-builder" className="hover:text-foreground transition-colors">Resume Builder</Link></li>
              <li><Link to="/cover-letter" className="hover:text-foreground transition-colors">Cover Letter</Link></li>
              <li><Link to="/interview-prep" className="hover:text-foreground transition-colors">Interview Prep</Link></li>
              <li><Link to="/salary-check" className="hover:text-foreground transition-colors">Salary Check</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/features" className="hover:text-foreground transition-colors">Features</Link></li>
              <li><Link to="/about" className="hover:text-foreground transition-colors">About</Link></li>
              <li><Link to="/blog" className="hover:text-foreground transition-colors">Blog</Link></li>
              <li><a href="mailto:aurapal.help@gmail.com" className="hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Free tools</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/ats-resume-checker" className="hover:text-foreground transition-colors">ATS Resume Checker</Link></li>
              <li><Link to="/ai-resume-roast" className="hover:text-foreground transition-colors">AI Resume Roast</Link></li>
              <li><Link to="/resume-summary-generator" className="hover:text-foreground transition-colors">Resume Summary Generator</Link></li>
              <li><Link to="/free-cover-letter-generator" className="hover:text-foreground transition-colors">Cover Letter Generator</Link></li>
              <li><Link to="/linkedin-profile-review" className="hover:text-foreground transition-colors">LinkedIn Profile Review</Link></li>
              <li><Link to="/linkedin-headline-generator" className="hover:text-foreground transition-colors">LinkedIn Headline Generator</Link></li>
              <li><Link to="/ai-interview-questions" className="hover:text-foreground transition-colors">Interview Questions</Link></li>
              <li><Link to="/salary-checker-free" className="hover:text-foreground transition-colors">Salary Checker</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
