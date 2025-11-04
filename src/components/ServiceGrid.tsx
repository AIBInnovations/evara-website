import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ServiceItem {
  icon: JSX.Element;
  title: string;
  description: string;
  fullDescription: string;
  keyPoints: string[];
  imageUrl: string;
}

const services: ServiceItem[] = [
  {
    icon: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Envelope */}
        <rect x="12" y="22" width="56" height="36" rx="2" stroke="#BB7F25" strokeWidth="2.5" fill="none"/>
        <path d="M12 25 L40 45 L68 25" stroke="#BB7F25" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 55 L28 42" stroke="#BB7F25" strokeWidth="2" strokeLinecap="round"/>
        <path d="M68 55 L52 42" stroke="#BB7F25" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "INVITATION PLANNING",
    description: "Invitations set the tone for any gathering. They can be formal or casual, depending on the occasion.",
    fullDescription: "Our bespoke invitation planning service transforms your wedding announcement into a work of art, crafting invitations that tell your love story.",
    keyPoints: [
      "Custom design and calligraphy",
      "Premium paper and printing",
      "Traditional and modern styles"
    ],
    imageUrl: "/service01.jpg"
  },
  {
    icon: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Multiple people icons */}
        <circle cx="28" cy="28" r="8" stroke="#BB7F25" strokeWidth="2.5" fill="none"/>
        <path d="M14 58 C14 48 20 42 28 42 C36 42 42 48 42 58" stroke="#BB7F25" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="52" cy="28" r="8" stroke="#BB7F25" strokeWidth="2.5" fill="none"/>
        <path d="M38 58 C38 48 44 42 52 42 C60 42 66 48 66 58" stroke="#BB7F25" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "GUEST MANAGEMENT",
    description: "Invitations set the tone for any gathering. They can be formal or casual, depending on the occasion.",
    fullDescription: "Seamless hospitality from arrival to farewell. We ensure every guest experiences royal comfort throughout your celebration.",
    keyPoints: [
      "RSVP tracking and management",
      "Hotel coordination",
      "Welcome kit curation"
    ],
    imageUrl: "/service04.jpg"
  },
  {
    icon: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Map pin / location marker */}
        <path d="M40 62 C40 62 58 45 58 32 C58 22 50 14 40 14 C30 14 22 22 22 32 C22 45 40 62 40 62 Z" stroke="#BB7F25" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="40" cy="32" r="6" stroke="#BB7F25" strokeWidth="2.5" fill="#BB7F25"/>
      </svg>
    ),
    title: "LOCATION SELECTION",
    description: "Invitations set the tone for any gathering. They can be formal or casual, depending on the occasion.",
    fullDescription: "From palatial estates to heritage venues, we source and secure the perfect backdrop for your grand celebration.",
    keyPoints: [
      "Exclusive venue access",
      "Site visits and walkthroughs",
      "Layout and flow planning"
    ],
    imageUrl: "/service05.jpg"
  },
  {
    icon: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Briefcase / Business */}
        <rect x="18" y="30" width="44" height="28" rx="2" stroke="#BB7F25" strokeWidth="2.5" fill="none"/>
        <path d="M30 30 L30 24 C30 21 32 18 40 18 C48 18 50 21 50 24 L50 30" stroke="#BB7F25" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="18" y1="42" x2="62" y2="42" stroke="#BB7F25" strokeWidth="2.5"/>
        <rect x="36" y="42" width="8" height="6" fill="#BB7F25"/>
      </svg>
    ),
    title: "VENDOR MANAGEMENT",
    description: "Invitations set the tone for any gathering. They can be formal or casual, depending on the occasion.",
    fullDescription: "Our curated network of trusted vendors brings your vision to life with flawless execution and artistic excellence.",
    keyPoints: [
      "Vetted vendor selection",
      "Timeline coordination",
      "Day-of management"
    ],
    imageUrl: "/service02.jpg"
  },
  {
    icon: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Flower / Decoration */}
        <circle cx="40" cy="40" r="8" fill="#BB7F25"/>
        <circle cx="40" cy="24" r="7" stroke="#BB7F25" strokeWidth="2.5" fill="none"/>
        <circle cx="56" cy="40" r="7" stroke="#BB7F25" strokeWidth="2.5" fill="none"/>
        <circle cx="40" cy="56" r="7" stroke="#BB7F25" strokeWidth="2.5" fill="none"/>
        <circle cx="24" cy="40" r="7" stroke="#BB7F25" strokeWidth="2.5" fill="none"/>
        <circle cx="50" cy="30" r="5" stroke="#BB7F25" strokeWidth="2" fill="none"/>
        <circle cx="50" cy="50" r="5" stroke="#BB7F25" strokeWidth="2" fill="none"/>
        <circle cx="30" cy="50" r="5" stroke="#BB7F25" strokeWidth="2" fill="none"/>
        <circle cx="30" cy="30" r="5" stroke="#BB7F25" strokeWidth="2" fill="none"/>
      </svg>
    ),
    title: "END TO END DECORATION",
    description: "Invitations set the tone for any gathering. They can be formal or casual, depending on the occasion.",
    fullDescription: "Transform spaces into dreamscapes with our comprehensive decoration services, blending tradition with contemporary luxury.",
    keyPoints: [
      "Custom theme development",
      "Floral arrangements",
      "Complete venue transformation"
    ],
    imageUrl: "/service03.jpg"
  },
  {
    icon: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Gift box with bow */}
        <rect x="22" y="35" width="36" height="28" stroke="#BB7F25" strokeWidth="2.5" fill="none"/>
        <line x1="22" y1="45" x2="58" y2="45" stroke="#BB7F25" strokeWidth="2.5"/>
        <line x1="40" y1="35" x2="40" y2="63" stroke="#BB7F25" strokeWidth="2.5"/>
        {/* Bow on top */}
        <path d="M30 35 L30 25 C30 22 33 20 40 20 C47 20 50 22 50 25 L50 35" stroke="#BB7F25" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="30" cy="25" r="5" stroke="#BB7F25" strokeWidth="2.5" fill="none"/>
        <circle cx="50" cy="25" r="5" stroke="#BB7F25" strokeWidth="2.5" fill="none"/>
      </svg>
    ),
    title: "GIFT MANAGEMENT",
    description: "Invitations set the tone for any gathering. They can be formal or casual, depending on the occasion.",
    fullDescription: "Curate meaningful gifts and manage guest presents with grace, creating memorable moments of gratitude.",
    keyPoints: [
      "Personalized gift curation",
      "Custom packaging design",
      "Gift tracking and storage"
    ],
    imageUrl: "/service06.jpg"
  }
];

const ServiceGrid: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <div className="w-full py-20 px-8" style={{ backgroundColor: '#FFFBF1' }}>
      {/* Title */}
      <div className="text-center mb-20">
        <h2
          className="font-cinzel-decorative text-5xl md:text-6xl"
          style={{ color: '#BB7F25' }}
        >
          OUR SERVICES
        </h2>
      </div>

      {/* Service Grid - 3 columns with alternating vertical positions */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-center">
        {services.map((service, index) => {
          // Middle column (index 1, 4) should be elevated (negative Y)
          // Side columns (index 0, 2, 3, 5) should be lowered (positive Y)
          const isMiddleColumn = index % 3 === 1;
          const translateY = isMiddleColumn ? '-40px' : '40px';

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedService(service)}
              className="cursor-pointer group"
              style={{
                backgroundColor: '#FAF3DF',
                padding: '2.5rem 1.5rem',
                height: '320px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
                transform: `translateY(${translateY})`
              }}
              whileHover={{ scale: 1.03, backgroundColor: '#F5EDD3' }}
            >
              {/* Icon */}
              <div className="mb-5" style={{ color: '#BB7F25', transform: 'scale(1.6)' }}>
                {service.icon}
              </div>

              {/* Title */}
              <h3
                className="font-cinzel text-center mb-4"
                style={{
                  fontSize: '17px',
                  fontWeight: 600,
                  color: '#00223F',
                  letterSpacing: '0.05em'
                }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p
                className="font-lora text-center mb-6"
                style={{
                  fontSize: '13px',
                  color: '#00223F',
                  opacity: 0.75,
                  lineHeight: '1.6'
                }}
              >
                {service.description}
              </p>

              {/* Learn More Button */}
              <button
                className="font-roboto"
                style={{
                  fontSize: '14px',
                  color: '#00223F',
                  fontWeight: 500,
                  borderBottom: '1px solid #00223F',
                  paddingBottom: '2px',
                  transition: 'color 0.3s'
                }}
              >
                Learn More...
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Modal - Non-scrollable, fits content */}
      <AnimatePresence>
        {selectedService && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-black bg-opacity-60 z-50"
              style={{ backdropFilter: 'blur(4px)' }}
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedService(null)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl grid grid-cols-1 md:grid-cols-2"
                style={{
                  backgroundColor: '#FFFBF1',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                  maxHeight: '85vh'
                }}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center hover:bg-gray-200 rounded-full transition-colors"
                  style={{ color: '#BB7F25' }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>

                {/* Left: Image */}
                <div className="h-full min-h-[300px] md:min-h-[500px]">
                  <img
                    src={selectedService.imageUrl}
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Right: Content */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  {/* Icon & Title */}
                  <div className="text-center mb-6">
                    <div className="flex justify-center mb-4" style={{ color: '#BB7F25' }}>
                      {selectedService.icon}
                    </div>
                    <h2
                      className="font-cinzel-decorative text-2xl md:text-3xl mb-3"
                      style={{ color: '#00223F' }}
                    >
                      {selectedService.title}
                    </h2>
                  </div>

                  {/* Full Description */}
                  <p
                    className="font-lora text-center mb-6"
                    style={{
                      fontSize: '15px',
                      color: '#BB7F25',
                      lineHeight: '1.7'
                    }}
                  >
                    {selectedService.fullDescription}
                  </p>

                  {/* Key Points */}
                  <div className="mb-6">
                    <div className="space-y-3">
                      {selectedService.keyPoints.map((point, idx) => (
                        <div key={idx} className="flex items-start space-x-3">
                          <div
                            className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                            style={{ backgroundColor: '#BB7F25' }}
                          />
                          <p
                            className="font-roboto"
                            style={{
                              fontSize: '14px',
                              color: '#00223F',
                              lineHeight: '1.6'
                            }}
                          >
                            {point}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="text-center mt-4">
                    <button
                      className="font-cinzel group relative overflow-hidden bg-transparent border-b-2 border-[#BB7F25] text-[#BB7F25] py-2 px-2 font-medium text-base transition-all duration-300 hover:text-black hover:px-4 rounded-sm"
                    >
                      <span className="relative z-10 font-cinzel">Book Consultation</span>
                      <div className="absolute px-4 inset-0 bg-[#BB7F25] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center z-0"></div>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServiceGrid;
