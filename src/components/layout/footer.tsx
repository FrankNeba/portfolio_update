import Link from "next/link"
import { Facebook, Instagram, Linkedin, MessageCircle, Twitter } from "lucide-react"

export function Footer() {
  const socialLinks = [
    { name: "Facebook", href: "https://web.facebook.com/profile.php?id=61578949468944", icon: Facebook },
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "LinkedIn", href: "https://linkedin.com/in/ngwafrank/", icon: Linkedin },
    { name: "WhatsApp", href: "https://wa.me/237677482442", icon: MessageCircle },
  ]

  return (
    <footer className="bg-secondary/20 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl font-bold gradient-text">
              Ngwa Frank Neba
            </Link>
            <p className="mt-4 text-muted-foreground max-w-md">
              Full Stack Developer & AI Engineer passionate about creating innovative 
              solutions that bridge technology and real-world problems.
            </p>
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <item.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-primary">Home</Link></li>
              <li><Link href="/#about" className="text-muted-foreground hover:text-primary">About</Link></li>
              <li><Link href="/projects" className="text-muted-foreground hover:text-primary">Projects</Link></li>
              <li><Link href="/blog" className="text-muted-foreground hover:text-primary">Blog</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-muted-foreground">Web Development</li>
              <li className="text-muted-foreground">Mobile Apps</li>
              <li className="text-muted-foreground">AI Solutions</li>
              <li className="text-muted-foreground">Consulting</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Ngwa Frank. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}