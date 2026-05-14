export default function Footer() {
  return (
    <footer id="contact" className="bg-surface pt-24 pb-12 border-t border-black/10 z-20 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="relative inline-flex flex-col items-center mb-8">
              <span className="font-serif text-3xl md:text-4xl tracking-widest text-primary uppercase">
                KWM Aviation
              </span>
              <div className="flex items-center w-full justify-center gap-3 mt-3 mb-2">
                <div className="h-[1px] w-12 md:w-16 bg-primary/60"></div>
                <div className="w-2 h-2 rotate-45 border border-primary/60"></div>
                <div className="h-[1px] w-12 md:w-16 bg-primary/60"></div>
              </div>
              <span className="text-xs md:text-sm tracking-[0.25em] text-text-muted font-medium uppercase mt-2">
                Luxury Aviation Services
              </span>
            </div>
            <p className="text-text-muted text-sm max-w-sm leading-relaxed mb-8">
              Setting the standard for luxury aviation. Uncompromising safety, peerless service, and global reach.
            </p>
            <div className="flex gap-6">
              {['LinkedIn', 'Instagram', 'Twitter'].map(social => (
                <a key={social} href="#" className="text-xs tracking-[0.1em] text-text-muted hover:text-primary uppercase transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h5 className="text-text-main font-medium tracking-[0.2em] text-xs uppercase mb-6">Explore</h5>
            <ul className="flex flex-col gap-4">
              {['Home', 'Fleet', 'Services', 'Management', 'About Us'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-text-muted hover:text-text-main transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-text-main font-medium tracking-[0.2em] text-xs uppercase mb-6">Contact</h5>
            <ul className="flex flex-col gap-4 text-sm text-text-muted">
              <li>info@kwmaviation.com</li>
              <li>+44 (0) 20 7123 4567</li>
              <li className="mt-4">
                124 Aviation Way<br />
                London, W1A 1AA<br />
                United Kingdom
              </li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-black/10 gap-4">
          <p className="text-text-muted text-xs">
            &copy; {new Date().getFullYear()} KWM Aviation. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-text-muted">
            <a href="#" className="hover:text-text-main transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-text-main transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
