// src/components/PhotoGallerySection.jsx

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionReveal from './SectionReveal';

const GALLERY_IMAGES = [
  { id: 1, src: 'https://media.base44.com/images/public/6a118622c856f058618fff8e/12000e12a_Two_professional_businessmen_standing_side_by_side-1780031760697.png', caption: 'Руководство компании' },
  { id: 2, src: 'https://media.base44.com/images/public/6a118622c856f058618fff8e/cf975bdbb_Professional_corporate_office_portrait_with_brande-1779981329050.png', caption: 'В офисе Братоуверие' },
  { id: 3, src: 'https://media.base44.com/images/public/6a118622c856f058618fff8e/30fdb7d0c_Transform_this_young_man_into_wearing_an_elegant_n-1780031660249.png', caption: 'Генеральный директор' },
  { id: 4, src: 'https://media.base44.com/images/public/6a118622c856f058618fff8e/d86e52ee4_Professional_corporate_office_photography_A_confi-1779981242763.png', caption: 'Рабочий день директора' },
  { id: 5, src: 'https://media.base44.com/images/public/6a118622c856f058618fff8e/e993d73bf_Dynamic_corporate_office_photography_showing_a_bus-1779981296069.png', caption: 'Оперативное совещание' },
  { id: 6, src: 'https://media.base44.com/images/public/6a118622c856f058618fff8e/2f8263fb3_Corporate_team_meeting_photography_in_modern_offic-1779981322057.png', caption: 'Переговоры с партнёрами' },
  { id: 7, src: 'https://media.base44.com/images/public/6a118622c856f058618fff8e/fb8d38a9b_Professional_office_lifestyle_photography_Two_bus-1779981316337.png', caption: 'Общение в команде' },
  { id: 8, src: 'https://media.base44.com/images/public/6a118622c856f058618fff8e/a8f0d69e0_Corporate_team_collaboration_photo_in_conference_r-1779981347099.png', caption: 'Стратегическое планирование' },
  { id: 9, src: 'https://media.base44.com/images/public/6a118622c856f058618fff8e/9b6aeaca7_Casual_corporate_team_gathering_in_modern_office_l-1779981363086.png', caption: 'Командный дух' },
  { id: 10, src: 'https://media.base44.com/images/public/6a118622c856f058618fff8e/add352a1f_Corporate_office_break_room_social_interaction_An-1780042272529.png', caption: 'Перерыв в команде' },
  { id: 11, src: 'https://media.base44.com/images/public/6a118622c856f058618fff8e/f28e6ec17_Professional_corporate_office_collaboration_scene-1780042628739.png', caption: 'Работа над проектом' },
  { id: 12, src: 'https://media.base44.com/images/public/6a118622c856f058618fff8e/eab989c87_Remove_the_yellow_sticky_note_from_the_upper_left_-1780045812987.png', caption: 'Мозговой штурм' },
  // Добавь еще 47+ изображений если нужно
];

const BATCH_SIZE = 8;
const INITIAL_LOAD = 15;

export default function PhotoGallerySection() {
  const [displayedPhotos, setDisplayedPhotos] = useState(GALLERY_IMAGES.slice(0, INITIAL_LOAD));
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const observerTarget = useRef(null);

  // Ленивая загрузка при скролле
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && displayedPhotos.length < GALLERY_IMAGES.length) {
          setIsLoadingMore(true);
          setTimeout(() => {
            const nextBatch = GALLERY_IMAGES.slice(
              displayedPhotos.length,
              displayedPhotos.length + BATCH_SIZE
            );
            setDisplayedPhotos((prev) => [...prev, ...nextBatch]);
            setIsLoadingMore(false);
          }, 300);
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [displayedPhotos.length]);

  const handlePrevLightbox = useCallback(() => {
    setLightboxIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  }, []);

  const handleNextLightbox = useCallback(() => {
    setLightboxIndex((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
  }, []);

  // Клавиатурная навигация
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrevLightbox();
      if (e.key === 'ArrowRight') handleNextLightbox();
      if (e.key === 'Escape') setLightboxIndex(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handlePrevLightbox, handleNextLightbox]);

  return (
    <section id="gallery" className="relative py-32 bg-[#0D1B3E] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(123,63,191,0.3)] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.2)] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionReveal>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="h-px flex-1 max-w-[60px] bg-[#7B3FBF]/50" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#7B3FBF]">Программа в фотографиях</span>
              <span className="h-px flex-1 max-w-[60px] bg-[#7B3FBF]/50" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-[-0.03em] text-[#F8FAFC] mb-4">
              Реальные снимки<br />
              <span className="text-[#7B3FBF]">объектов и работ</span>
            </h2>
            <p className="text-[#F8FAFC]/55 max-w-lg mx-auto">
              Реальными снимками объектов, команд и условиями работы участников программы восстановления.
            </p>
          </div>
        </SectionReveal>

        {/* Галерея сетка */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {displayedPhotos.map((photo, i) => (
            <SectionReveal key={photo.id} delay={i * 0.02}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden rounded-lg cursor-pointer group h-48 md:h-56"
                onClick={() => setLightboxIndex(GALLERY_IMAGES.findIndex(p => p.id === photo.id))}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-xs md:text-sm font-semibold text-[#F8FAFC] line-clamp-2">{photo.caption}</p>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>

        {/* Индикатор загрузки */}
        {isLoadingMore && (
          <div className="flex justify-center mt-8">
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.8, delay: i * 0.1, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-[#7B3FBF]"
                />
              ))}
            </div>
          </div>
        )}

        {/* Триггер для загрузки */}
        <div ref={observerTarget} className="mt-8 h-4" />
      </div>

      {/* Лайтбокс */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Кнопка закрыть */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            >
              <X size={20} />
            </button>

            {/* Кнопка влево */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevLightbox();
              }}
              className="absolute left-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Кнопка вправо */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNextLightbox();
              }}
              className="absolute right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ChevronRight size={22} />
            </button>

            {/* Изображение */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl max-h-[85vh] mx-4 flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={GALLERY_IMAGES[lightboxIndex]?.src}
                alt={GALLERY_IMAGES[lightboxIndex]?.caption}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
              <div className="mt-4 text-center">
                <p className="text-sm text-white/80">{GALLERY_IMAGES[lightboxIndex]?.caption}</p>
                <p className="text-xs text-white/50 mt-2">
                  {lightboxIndex + 1} / {GALLERY_IMAGES.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
