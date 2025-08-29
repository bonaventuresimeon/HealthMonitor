import { Activity, Twitter, Linkedin, Youtube, Shield, Award, Globe, Tag } from "lucide-react";

export function AdvancedFooter() {
  const productLinks = [
    "Remote Patient Monitoring",
    "IoT Device Management", 
    "Predictive Analytics",
    "Clinical Decision Support",
    "HIPAA Compliance",
    "Emergency Response"
  ];

  const technologyLinks = [
    "Azure IoT Hub",
    "Cosmos DB",
    "Azure Functions", 
    "Power BI Integration",
    "Machine Learning",
    "Real-time Analytics"
  ];

  const supportLinks = [
    "24/7 Technical Support",
    "Clinical Training",
    "API Documentation",
    "Security Center", 
    "Compliance Hub",
    "Contact Support"
  ];

  const certifications = [
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description: "Healthcare data protection",
      color: "text-green-400"
    },
    {
      icon: Tag,
      title: "ISO 27001", 
      description: "Information security",
      color: "text-blue-400"
    },
    {
      icon: Award,
      title: "SOC 2 Type II",
      description: "Security & availability", 
      color: "text-yellow-400"
    },
    {
      icon: Globe,
      title: "GDPR Ready",
      description: "Privacy protection",
      color: "text-purple-400"
    }
  ];

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <Activity className="text-primary text-xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold" data-testid="text-footer-brand">HealthMonitor Pro</h3>
                <p className="text-sm opacity-80">Advanced Patient Care</p>
              </div>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Revolutionary IoT-powered healthcare monitoring platform providing real-time patient insights and predictive analytics for superior care delivery.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-8 h-8 bg-white bg-opacity-10 rounded-lg flex items-center justify-center hover:bg-opacity-20 transition-all duration-300"
                data-testid="link-social-twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-white bg-opacity-10 rounded-lg flex items-center justify-center hover:bg-opacity-20 transition-all duration-300"
                data-testid="link-social-linkedin"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-white bg-opacity-10 rounded-lg flex items-center justify-center hover:bg-opacity-20 transition-all duration-300"
                data-testid="link-social-youtube"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Products & Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold" data-testid="text-footer-solutions">Healthcare Solutions</h4>
            <ul className="space-y-2 text-sm">
              {productLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="opacity-70 hover:opacity-100 hover:text-blue-300 transition-all duration-300"
                    data-testid={`link-product-${index}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Stack */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold" data-testid="text-footer-technology">Technology</h4>
            <ul className="space-y-2 text-sm">
              {technologyLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="opacity-70 hover:opacity-100 hover:text-blue-300 transition-all duration-300"
                    data-testid={`link-technology-${index}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Resources */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold" data-testid="text-footer-support">Support & Resources</h4>
            <ul className="space-y-2 text-sm">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="opacity-70 hover:opacity-100 hover:text-blue-300 transition-all duration-300"
                    data-testid={`link-support-${index}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certifications & Compliance */}
        <div className="mt-12 pt-8 border-t border-white border-opacity-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <div key={index} className="space-y-2" data-testid={`cert-${index}`}>
                  <div className="w-16 h-16 bg-white bg-opacity-10 rounded-xl mx-auto flex items-center justify-center">
                    <Icon className={`text-2xl ${cert.color}`} />
                  </div>
                  <h5 className="font-semibold">{cert.title}</h5>
                  <p className="text-xs opacity-70">{cert.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white border-opacity-20 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm opacity-70" data-testid="text-footer-copyright">
            © 2024 HealthMonitor Pro. All rights reserved. | Powered by Azure Cloud Services
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="opacity-70 hover:opacity-100 hover:text-blue-300 transition-all duration-300" data-testid="link-privacy">Privacy Policy</a>
            <a href="#" className="opacity-70 hover:opacity-100 hover:text-blue-300 transition-all duration-300" data-testid="link-terms">Terms of Service</a>
            <a href="#" className="opacity-70 hover:opacity-100 hover:text-blue-300 transition-all duration-300" data-testid="link-security">Security</a>
            <a href="#" className="opacity-70 hover:opacity-100 hover:text-blue-300 transition-all duration-300" data-testid="link-accessibility">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
