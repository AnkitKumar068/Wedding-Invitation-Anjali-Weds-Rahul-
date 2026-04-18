import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import EnvelopeAnimation from "@/components/EnvelopeAnimation";
import WeddingHeader from "@/components/WeddingHeader";
import EventsTimeline from "@/components/EventsTimeline";
import WeddingFooter from "@/components/WeddingFooter";
import background2 from "@/assets/background_2.png";
import ganeshIcon from "@/assets/ganesh_icon.png";
import banner from "@/assets/banner_1.png";

const Index = () => {
  const [showEnvelope, setShowEnvelope] = useState(() => {
    return !sessionStorage.getItem("envelopeShown");
  });

  const handleEnvelopeComplete = () => {
    setShowEnvelope(false);
    sessionStorage.setItem("envelopeShown", "true");
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {showEnvelope ? (
          <motion.div
            key="envelope"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <EnvelopeAnimation onComplete={handleEnvelopeComplete} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen bg-white"
          >
            <div className="flex flex-col items-center px-4 md:px-8">
              
              <div
                className="w-full flex justify-center bg-no-repeat bg-top bg-[length:100%_auto] md:bg-cover"
                style={{ backgroundImage: `url(${background2})` }}
              >
                
                <motion.div
                  className="w-[100%] max-w-md overflow-hidden rounded-t-[150px] md:w-full md:max-w-none md:rounded-none md:pt-10"
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  
                  <div className="md:-mt-48">
                    <WeddingHeader />
                  </div>

                  {/* DATE + ICON */}
                  <section className="text-center px-4 md:px-8 py-6">
                  <div className="flex justify-center items-center gap-10">

    <div>
      <h2 className="font-playfair text-4xl text-burgundy">
        April 24 – 28,
      </h2>
      <p className="text-3xl text-burgundy mt-2">
        2026
      </p>
    </div>

    <div className="w-[1px] h-20 bg-gold"></div>

    <div>
      <h2 className="font-playfair text-4xl text-burgundy">
        Jamshedpur, JH
      </h2>
      <p className="text-3xl text-burgundy mt-2">
        (India)
      </p>
    </div>

  </div>

                    <div className="flex justify-center my-4">
                      <img
                        src={ganeshIcon}
                        alt="Ganesh"
                        className="w-16 h-16 md:w-20 md:h-20 opacity-60"
                      />
                    </div>

                    {/* 👇 ADDED YOUR DATE + VENUE */}
                    <h2 className="text-xl font-semibold mt-2">
                      28 April 2026
                    </h2>
                    <p className="text-sm mt-2">
                      11:30 PM onwards <br />
                      At our home residence <br />
                      L4/17, Upper Circular Road, Tinplate, Golmuri
                    </p>
                  </section>

                  {/* INTRO */}
                  <section className="px-6 md:px-12 pb-6 text-center">
                    <p className="font-lora text-sm mb-4">
                      Together with our families, we invite you to celebrate
                      the wedding of Kumari Anjali & Rahul Kumar Nitin.
                      Your presence will make our special day even more
                      memorable.
                    </p>

                    <p className="font-lora text-sm">
                      Join us as we celebrate love, traditions, and new
                      beginnings with joy, laughter, and unforgettable
                      moments.
                    </p>
                  </section>

                  <div className="flex justify-center py-6">
                    <a
                      href="/rsvp"
                      className="btn-rsvp border border-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      RSVP
                    </a>
                  </div>

                  {/* EVENTS */}
                  <EventsTimeline />

                  <WeddingFooter />
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Index;