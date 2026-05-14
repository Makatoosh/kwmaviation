export default function Footer() {
  return (
    <footer id="contact" className="bg-background pt-24 pb-12 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">

        {/* CTA block */}
        <div className="text-center mb-24 pb-24 border-b border-white/[0.06]">
          <span className="text-primary text-[0.65rem] tracking-[0.4em] uppercase block mb-6">Ready to Fly?</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text-main mb-10 leading-tight">
            Begin Your Journey
          </h2>
          <a
            href="mailto:info@kwmaviation.com"
            className="inline-block bg-primary text-background text-[0.7rem] tracking-[0.25em] uppercase font-medium px-10 py-4 hover:bg-primary/90 transition-colors"
          >
            Enquire Now
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <span className="font-serif text-2xl tracking-[0.25em] text-primary uppercase block mb-1">KWM Aviation</span>
            <span className="text-[0.6rem] tracking-[0.3em] text-text-muted uppercase font-light block mb-6">Luxury Charter</span>
            <p className="text-text-muted text-sm max-w-xs leading-relaxed font-light">
              Setting the standard for luxury aviation. Uncompromising safety, peerless service, and global reach.
            </p>
            <div className="flex gap-6 mt-8">
              {['LinkedIn', 'Instagram', 'X'].map((social) => (
                <a key={social} href="#" className="text-[0.65rem] tracking-[0.15em] text-text-muted hover:text-primary uppercase transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-text-muted text-[0.62rem] tracking-[0.3em] uppercase mb-6 font-medium">Navigate</h5>
            <ul className="flex flex-col gap-3">
              {['Fleet', 'Services', 'Destinations', 'Experience', 'About'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-text-muted hover:text-text-main transition-colors text-sm font-light">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-text-muted text-[0.62rem] tracking-[0.3em] uppercase mb-6 font-medium">Contact</h5>
            <ul className="flex flex-col gap-3 text-sm text-text-muted font-light">
              <li>info@kwmaviation.com</li>
              <li>+44 (0) 20 7123 4567</li>
              <li className="mt-2 leading-relaxed">
                124 Aviation Way<br />
                London, W1A 1AA
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/[0.06] gap-4">
          <p className="text-text-muted text-xs font-light">
            © {new Date().getFullYear()} KWM Aviation. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-text-muted">
            {['Privacy Policy', 'Terms of Service'].map((item) => (
              <a key={item} href="#" className="hover:text-text-main transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
