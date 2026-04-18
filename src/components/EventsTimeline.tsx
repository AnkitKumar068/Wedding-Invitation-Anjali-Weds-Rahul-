import React from 'react';

import blessings from '@/assets/icon3.png';
import icon1 from '@/assets/icon_1.png';
import sangeetIcon from '@/assets/icon2.png';
import haldiIcon from '@/assets/icon4.png';
import weddingIcon from '@/assets/icon5.png';
import poolpartyIcon from '@/assets/icon6.png';
import finaleIcon from '@/assets/icon7.png';
import background3 from '@/assets/background-3.jpeg';

interface EventItemProps {
  title: string;
  date: string;
  time: string;
  description: string | React.ReactNode;
  icon?: string;
  isLast?: boolean;
  index: number;
}

const EventItem = ({
  title,
  date,
  time,
  description,
  icon,
  isLast = false,
  index,
}: EventItemProps) => {
  const isOdd = index % 2 !== 0;

  return (
    <div className={`relative py-10 md:py-16 ${!isLast ? 'border-b border-[#C5A059]/30' : ''}`}>
      <div
        className="
          mx-auto
          max-w-5xl
          flex flex-row items-stretch gap-4
          md:grid md:grid-cols-[1fr_40px_1fr] md:gap-0
          md:-translate-x-28
        "
      >
        {/* LEFT */}
        <div
          className={`
            w-[40%] md:w-auto
            flex items-center gap-3 md:gap-10
            ${isOdd ? 'flex-row-reverse md:justify-start' : 'flex-row justify-end'}
            md:pr-6
          `}
        >
          <div className={`text-right ${!isOdd ? 'pl-8 md:pl-0' : ''}`}>
            <h3 className="font-cormorant text-xl md:text-4xl text-primary italic font-semibold leading-tight">
              {title.split(' & ').map((part, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span className="block text-2xl md:text-3xl my-1">&</span>}
                  {part}
                </React.Fragment>
              ))}
            </h3>
          </div>

          {isOdd && icon && (
            <div className="flex-shrink-0">
              <div className="w-14 h-14 md:w-28 md:h-28">
                <img src={icon} alt="" className="w-full h-full object-contain opacity-90" />
              </div>
            </div>
          )}
        </div>

        {/* CENTER LINE */}
        <div className="relative flex flex-col items-center flex-shrink-0">
          <div className="h-full border-l border-[#C5A059]" />
        </div>

        {/* RIGHT */}
        <div className="flex-grow flex items-center gap-4 md:gap-8 justify-between">
          <div className="flex-grow pt-1 text-left">
            <p className="font-lora text-[10px] md:text-xs font-bold text-primary uppercase tracking-[0.2em] mb-1">
              {date}
            </p>
            <p className="font-lora text-[10px] md:text-xs font-bold text-primary uppercase tracking-widest mb-4">
              {time}
            </p>
            <div className="font-lora text-xs md:text-sm text-gray-700 leading-relaxed max-w-lg">
              {description}
            </div>
          </div>

          {!isOdd && icon && (
            <div className="flex-shrink-0">
              <div className="w-14 h-14 md:w-28 md:h-28">
                <img src={icon} alt="" className="w-full h-full object-contain opacity-90" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const EventsTimeline = () => {
  const events = [
    {
      title: 'Sangeet Night',
      date: '26 APRIL 2026',
      time: '7:00 PM ONWARDS',
      description:
        'An evening filled with music, dance, and celebration as we kick off the wedding festivities.',
      icon: sangeetIcon,
    },
    {
      title: 'Mehendi Ceremony',
      date: '26 APRIL 2026',
      time: '11:30 AM ONWARDS',
      description:
        'A vibrant Mehendi ceremony with beautiful henna designs and joyful moments.',
      icon: blessings,
    },
    {
      title: 'Mathkor Ceremony',
      date: '27 APRIL 2026',
      time: '6:00 PM ONWARDS',
      description:
        'A traditional ceremony celebrating rituals and blessings before the wedding.',
      icon: icon1,
    },
    {
      title: 'Haldi Ceremony',
      date: '27 APRIL 2026',
      time: '9:30 PM ONWARDS',
      description:
        'A fun-filled Haldi ceremony full of colours, laughter, and love.',
      icon: haldiIcon,
    },
    {
      title: 'Wedding Ceremony',
      date: '28 APRIL 2026',
      time: '11:30 PM ONWARDS',
      description:
        'Join us as we tie the knot and begin our journey together with blessings.',
      icon: weddingIcon,
    },
    {
      title: 'Wedding Party',
      date: '28 APRIL 2026',
      time: '7:30 PM ONWARDS',
      description:
        'A grand celebration with dinner, music, and dancing at Sabuj Kalyan Sangha, Telco.',
      icon: finaleIcon,
    },
  ];

  return (
    <section
      className="w-full py-16 -mt-20 md:-mt-20"
      style={{
        backgroundImage: `url(${background3})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        {events.map((event, index) => (
          <EventItem
            key={index}
            index={index}
            {...event}
            isLast={index === events.length - 1}
          />
        ))}
      </div>
    </section>
  );
};

export default EventsTimeline;