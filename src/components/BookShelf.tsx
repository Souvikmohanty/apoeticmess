import { useState } from 'react';
import { motion } from 'motion/react';
import { ANTHOLOGY_META, Book } from '../data/anthology';
import {
  BrassBookend,
  BrassHourglass,
  CoffeeCup,
  DeskCalendar,
  PottedMonstera,
  SleepingCat,
  SnakePlant,
  TableLamp,
  TrailingVine,
  WallArtFrameLeft,
  WallArtFrameRight,
  WallHangingPlant,
  WriterNotebooks,
} from './ShelfObjects';

interface BookShelfProps {
  books: Book[];
  activeBookId: string | null;
  registerSpineRef: (bookId: string, el: HTMLButtonElement | null) => void;
  onSelectBook: (bookId: string, originRect?: DOMRect) => void;
}

interface SpineSpec {
  widthClass: string;
  heightClass: string;
  tiltClass: string;
}

const SPINE_SPECS: Record<string, SpineSpec> = {
  'book-1': {
    widthClass: 'w-[36px] sm:w-[62px] lg:w-[74px]',
    heightClass: 'h-[174px] sm:h-[256px] lg:h-[296px]',
    tiltClass: '',
  },
  'book-2': {
    widthClass: 'w-[40px] sm:w-[70px] lg:w-[82px]',
    heightClass: 'h-[188px] sm:h-[274px] lg:h-[316px]',
    tiltClass: '',
  },
  'book-3': {
    widthClass: 'w-[36px] sm:w-[60px] lg:w-[72px]',
    heightClass: 'h-[168px] sm:h-[244px] lg:h-[284px]',
    tiltClass: 'origin-bottom-left rotate-[2.5deg] ml-0.5',
  },
  'book-4': {
    widthClass: 'w-[36px] sm:w-[62px] lg:w-[74px]',
    heightClass: 'h-[174px] sm:h-[258px] lg:h-[298px]',
    tiltClass: '',
  },
  'book-5': {
    widthClass: 'w-[34px] sm:w-[56px] lg:w-[66px]',
    heightClass: 'h-[162px] sm:h-[234px] lg:h-[272px]',
    tiltClass: 'origin-bottom-left rotate-[3deg] ml-0.5',
  },
};

function WoodenShelfPlank() {
  return (
    <div aria-hidden="true" className="relative z-10 w-full">
      {/* Crisp Contact Ambient Occlusion Along Top Shelf Lip */}
      <div className="pointer-events-none -mt-[4px] h-[4px] w-full bg-gradient-to-b from-transparent via-[#1C1917]/[0.09] to-[#1C1917]/[0.22]" />

      {/* Warm Beveled White-Oak Shelf Plank */}
      <div className="relative h-4 w-full overflow-hidden rounded-[2px] border-t border-[#F7F1E7] border-b border-[#8F775A] bg-gradient-to-b from-[#E5D5BE] via-[#CEB799] to-[#AE9473] shadow-[0_18px_30px_-10px_rgba(28,25,23,0.32),0_4px_10px_-4px_rgba(28,25,23,0.16)] sm:h-[22px]">
        {/* Chamfered Top Edge Bevel */}
        <div className="h-[2.5px] w-full bg-gradient-to-b from-white/45 to-transparent" />
        {/* Layered Natural Oak Timber Grain Streaks */}
        <div className="mt-[2px] h-px w-full bg-gradient-to-r from-[#8D7458]/15 via-[#8D7458]/30 to-[#8D7458]/10" />
        <div className="mt-[3px] ml-[6%] h-px w-[78%] bg-[#7A6147]/20" />
        <div className="mt-[2.5px] ml-[18%] h-px w-[64%] bg-[#F4ECE0]/22" />
        <div className="mt-[2px] h-px w-full bg-[#695239]/25" />
        {/* Underside Edge Lip Shadow */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-b from-transparent to-[#5D4933]/35" />
      </div>

      {/* Soft Wall Shadow Cast Below Plank */}
      <div className="pointer-events-none h-3.5 w-full bg-gradient-to-b from-[#1C1917]/[0.14] via-[#1C1917]/[0.05] to-transparent" />

      {/* Architectural Brushed-Brass & Iron Shelf Brackets with Rivets */}
      <div className="pointer-events-none -mt-3.5 hidden justify-between px-14 sm:flex lg:px-24">
        {[0, 1].map((idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className="flex h-2 w-9 items-center justify-between rounded-b-[1px] border-x border-b border-[#4A3B2B]/40 bg-gradient-to-b from-[#7E6952] to-[#A68E73] px-1 shadow-xs">
              <span className="h-1 w-1 rounded-full bg-[#DFC59B] shadow-[inset_0_0.5px_0.5px_rgba(28,25,23,0.45)]" />
              <span className="h-1 w-1 rounded-full bg-[#DFC59B] shadow-[inset_0_0.5px_0.5px_rgba(28,25,23,0.45)]" />
            </div>
            <div className="relative flex h-7 w-4 flex-col items-center justify-end rounded-b-[2px] border-x border-b border-[#4A3B2B]/40 bg-gradient-to-r from-[#78634D] via-[#B1997C] to-[#745F4A] pb-1.5 shadow-[0_6px_10px_rgba(28,25,23,0.16)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DFC59B] ring-1 ring-[#4A3B2B]/35" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BookSpine({
  book,
  index,
  isPulledOut,
  registerRef,
  onSelect,
  onHoverChange,
}: {
  book: Book;
  index: number;
  isPulledOut: boolean;
  registerRef: (el: HTMLButtonElement | null) => void;
  onSelect: (bookId: string, rect?: DOMRect) => void;
  onHoverChange: (book: Book | null) => void;
}) {
  const spec = SPINE_SPECS[book.id];
  const isDark = book.id === 'book-5';

  return (
    <motion.button
      ref={registerRef}
      type="button"
      onClick={(e) =>
        onSelect(book.id, e.currentTarget.getBoundingClientRect())
      }
      onMouseEnter={() => onHoverChange(book)}
      onMouseLeave={() => onHoverChange(null)}
      onFocus={() => onHoverChange(book)}
      onBlur={() => onHoverChange(null)}
      aria-label={`Open ${book.shortLabel}: ${book.title}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{
        opacity: isPulledOut ? 0.14 : 1,
        y: isPulledOut ? -12 : 0,
      }}
      transition={{
        duration: 0.32,
        delay: isPulledOut ? 0 : index * 0.04,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group relative flex shrink-0 flex-col items-center transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-4 focus-visible:-translate-y-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C4A27] ${spec.tiltClass}`}
    >
      {/* Top Paper Block Striations & Woven Headband */}
      <span
        aria-hidden="true"
        className={`relative h-[6px] w-[84%] overflow-hidden rounded-t-[1.5px] border-x border-t ${
          isDark
            ? 'border-[#1C1917] bg-[repeating-linear-gradient(to_right,#D8CEC0_0px,#D8CEC0_1.5px,#B9AE9D_2.2px)]'
            : 'border-[#C4B8A8] bg-[repeating-linear-gradient(to_right,#FBF9F5_0px,#FBF9F5_1.5px,#DDD3C4_2.2px)]'
        }`}
      >
        {/* Woven Silk Headband Strip */}
        <span
          style={{ backgroundColor: book.spineAccent }}
          className="absolute inset-x-0 bottom-0 h-[1.5px] opacity-80"
        />
      </span>

      {/* Upright Hardcover Cloth Spine */}
      <div
        style={{
          backgroundColor: book.coverBg,
          color: book.coverText,
        }}
        className={`relative flex flex-col items-center justify-between overflow-hidden rounded-t-[3px] border px-1.5 py-3 shadow-[5px_0_14px_-2px_rgba(28,25,23,0.18),-2px_0_5px_rgba(28,25,23,0.06)] sm:py-4 lg:py-5 ${spec.widthClass} ${spec.heightClass} ${
          isDark ? 'border-[#141210]' : 'border-[#BDB2A3]'
        }`}
      >
        {/* Cylindrical Spine Curvature Light & Edge Creases */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isDark
              ? 'bg-[linear-gradient(to_right,rgba(0,0,0,0.34)_0%,rgba(255,255,255,0.14)_22%,rgba(255,255,255,0.04)_52%,rgba(0,0,0,0.4)_100%)]'
              : 'bg-[linear-gradient(to_right,rgba(28,25,23,0.09)_0%,rgba(255,255,255,0.48)_22%,rgba(255,255,255,0.08)_55%,rgba(28,25,23,0.16)_100%)]'
          }`}
        />
        {/* Subtle Buckram Linen Weave Micro-Texture */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_2px,rgba(28,25,23,0.025)_2.5px)]"
        />
        {/* Left & Right Casebound Hinge Grooves */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-[4px] w-[1.5px] ${
            isDark
              ? 'bg-black/45 shadow-[1px_0_0_rgba(255,255,255,0.08)]'
              : 'bg-black/[0.08] shadow-[1px_0_0_rgba(255,255,255,0.4)]'
          }`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-[4px] w-[1.5px] ${
            isDark
              ? 'bg-black/50 shadow-[-1px_0_0_rgba(255,255,255,0.05)]'
              : 'bg-black/[0.09] shadow-[-1px_0_0_rgba(255,255,255,0.3)]'
          }`}
        />

        {/* Top Raised Spine Cord & Roman Numeral */}
        <div className="relative z-10 flex w-full flex-col items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`h-[2px] w-[82%] rounded-full ${
              isDark
                ? 'bg-white/15 shadow-[0_1px_1px_rgba(0,0,0,0.6)]'
                : 'bg-[#1C1917]/[0.1] shadow-[0_1px_0_rgba(255,255,255,0.45)]'
            }`}
          />
          <span
            className={`font-display text-xs font-medium tracking-widest sm:text-sm ${
              isDark ? 'text-[#DED5C7]' : 'text-[#575049]'
            }`}
          >
            {book.romanNumeral}
          </span>
          <span
            aria-hidden="true"
            className={`h-px w-6 ${
              isDark ? 'bg-white/20' : 'bg-[#1C1917]/15'
            }`}
          />
        </div>

        {/* Vertical Spine Title */}
        <div className="relative z-10 my-2 flex flex-1 items-center justify-center overflow-hidden">
          <span
            style={{ writingMode: 'vertical-rl' }}
            className="font-display max-h-full rotate-180 truncate text-[13px] font-medium tracking-wide sm:text-[16px] lg:text-[18px]"
          >
            {book.title}
          </span>
        </div>

        {/* Bottom Spine Cord & Cloth Bookmark Ribbon Tab */}
        <div className="relative z-10 flex w-full flex-col items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`h-px w-6 ${
              isDark ? 'bg-white/20' : 'bg-[#1C1917]/15'
            }`}
          />
          <span
            aria-hidden="true"
            style={{ backgroundColor: book.spineAccent }}
            className="h-2.5 w-4 rounded-[1px] opacity-90 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_1px_2px_rgba(28,25,23,0.2)] transition-opacity duration-200 group-hover:opacity-100"
          />
          <span
            aria-hidden="true"
            className={`h-[2px] w-[82%] rounded-full ${
              isDark
                ? 'bg-white/15 shadow-[0_1px_1px_rgba(0,0,0,0.6)]'
                : 'bg-[#1C1917]/[0.1] shadow-[0_1px_0_rgba(255,255,255,0.45)]'
            }`}
          />
        </div>
      </div>
    </motion.button>
  );
}

export function BookShelf({
  books,
  activeBookId,
  registerSpineRef,
  onSelectBook,
}: BookShelfProps) {
  const [hoveredBook, setHoveredBook] = useState<Book | null>(null);

  const topShelfBooks = books.slice(0, 3);
  const bottomShelfBooks = books.slice(3, 5);
  const totalPieces = books.reduce((sum, b) => sum + b.pieces.length, 0);

  return (
    <main className="relative mx-auto flex w-full max-w-[1340px] flex-1 flex-col justify-between overflow-x-clip px-3 pt-6 pb-10 sm:px-8 lg:pt-8">
      {/* Subtle Afternoon Sunlight Wash From Upper-Left Window */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-8 h-[460px] w-[520px] -rotate-12 rounded-full bg-gradient-to-br from-[#FFF6E5]/70 via-[#FBE8C8]/25 to-transparent blur-3xl"
      />

      {/* Study Wall Gallery & Editorial Note */}
      <section className="relative z-10 mx-auto grid w-full max-w-[1100px] grid-cols-1 items-center gap-6 py-2 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-10 lg:gap-14">
        {/* Left Framed Archival Print */}
        <div className="hidden md:block">
          <WallArtFrameLeft className="h-[132px] w-[104px] shrink-0 lg:h-[150px] lg:w-[118px]" />
        </div>

        {/* Centered Editorial Note */}
        <div className="mx-auto max-w-[460px] px-4 text-center">
          <h1 className="sr-only">{ANTHOLOGY_META.title}</h1>
          <p className="text-[10px] font-medium tracking-[0.26em] text-[#8C4A27] uppercase">
            Personal Archive · Five Volumes
          </p>
          <p className="font-epigraph mt-2.5 text-[16px] leading-[1.68] tracking-[0.01em] text-[#3F3A34] sm:text-[17.5px]">
            {ANTHOLOGY_META.subtitle}
          </p>
          <div aria-hidden="true" className="mx-auto mt-3.5 h-px w-14 bg-[#D6CCB9]" />
        </div>

        {/* Right Framed Archival Print */}
        <div className="hidden md:block">
          <WallArtFrameRight className="h-[106px] w-[144px] shrink-0 lg:h-[118px] lg:w-[162px]" />
        </div>
      </section>

      {/* Two-Tier Oversized Archival Bookshelf */}
      <section
        aria-label="apoeticmess Bookshelf"
        className="relative z-10 mx-auto mt-6 w-full max-w-[1260px] space-y-16 sm:mt-8 sm:space-y-20 lg:space-y-24"
      >
        {/* TOP SHELF */}
        <div className="relative">
          <div className="flex items-end justify-between gap-1 px-0.5 sm:gap-2 sm:px-6 lg:px-10">
            {/* Left Monstera & Brass Hourglass */}
            <div className="flex items-end gap-3 sm:gap-5 lg:gap-6">
              <PottedMonstera className="h-[66px] w-[52px] shrink-0 sm:h-[144px] sm:w-[114px] lg:h-[176px] lg:w-[140px]" />
              <BrassHourglass className="hidden h-[96px] w-[62px] shrink-0 sm:block lg:h-[116px] lg:w-[76px]" />
            </div>

            {/* Center Books I–III + Bookend + Notebooks */}
            <div className="flex items-end gap-3 sm:gap-5 lg:gap-7">
              <div className="flex items-end justify-center gap-[3px] sm:gap-1.5">
                <BrassBookend className="hidden h-[108px] w-[36px] shrink-0 sm:block lg:h-[124px] lg:w-[42px]" />
                {topShelfBooks.map((book, idx) => (
                  <BookSpine
                    key={book.id}
                    book={book}
                    index={idx}
                    isPulledOut={activeBookId === book.id}
                    registerRef={(el) => registerSpineRef(book.id, el)}
                    onSelect={onSelectBook}
                    onHoverChange={setHoveredBook}
                  />
                ))}
              </div>
              <WriterNotebooks className="hidden h-[70px] w-[148px] shrink-0 lg:block lg:h-[78px] lg:w-[164px]" />
            </div>

            {/* Right Large Orange Tabby Cat (flush on shelf top) + Cascading Vine */}
            <div className="flex items-end gap-2 sm:gap-3 lg:gap-4">
              <SleepingCat className="relative z-20 -mb-[18px] h-[57px] w-[110px] shrink-0 sm:-mb-[41px] sm:h-[128px] sm:w-[246px] lg:-mb-[50px] lg:h-[156px] lg:w-[300px]" />
              <TrailingVine className="relative z-20 -mb-[106px] hidden h-[156px] w-[104px] shrink-0 lg:block lg:-mb-[130px] lg:h-[188px] lg:w-[124px]" />
            </div>
          </div>

          <WoodenShelfPlank />

          {/* Wall-Mounted Hanging Plant Suspended Between the Two Shelves */}
          <WallHangingPlant className="absolute left-[20%] top-[calc(100%-18px)] z-20 hidden h-[136px] w-[92px] sm:block lg:left-[24%] lg:top-[calc(100%-22px)] lg:h-[176px] lg:w-[120px]" />
        </div>

        {/* BOTTOM SHELF */}
        <div className="relative">
          <div className="flex items-end justify-between gap-2 px-1 sm:gap-4 sm:px-8 lg:px-12">
            {/* Left Table Lamp */}
            <div className="flex items-end">
              <TableLamp className="h-[92px] w-[58px] shrink-0 sm:h-[164px] sm:w-[104px] lg:h-[196px] lg:w-[124px]" />
            </div>

            {/* Center Books IV–V */}
            <div className="flex items-end justify-center gap-[3px] sm:gap-1.5">
              {bottomShelfBooks.map((book, idx) => (
                <BookSpine
                  key={book.id}
                  book={book}
                  index={idx + 3}
                  isPulledOut={activeBookId === book.id}
                  registerRef={(el) => registerSpineRef(book.id, el)}
                  onSelect={onSelectBook}
                  onHoverChange={setHoveredBook}
                />
              ))}
            </div>

            {/* Right Desk Calendar, Coffee Cup & Snake Plant */}
            <div className="flex items-end gap-2 sm:gap-5 lg:gap-6">
              <DeskCalendar className="hidden h-[76px] w-[62px] shrink-0 sm:block sm:h-[96px] sm:w-[78px] lg:h-[110px] lg:w-[90px]" />
              <CoffeeCup className="h-[48px] w-[52px] shrink-0 sm:h-[78px] sm:w-[86px] lg:h-[92px] lg:w-[100px]" />
              <SnakePlant className="h-[82px] w-[52px] shrink-0 sm:h-[144px] sm:w-[92px] lg:h-[172px] lg:w-[110px]" />
            </div>
          </div>

          <WoodenShelfPlank />
        </div>
      </section>

      {/* Crisp Rectangular Volume Index Strip Below Shelves */}
      <section
        aria-label="Anthology Volumes"
        className="relative z-10 mx-auto mt-9 w-full max-w-[1160px] pt-2"
      >
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {books.map((book) => {
            const isSelected = activeBookId === book.id;
            const compactLabels: Record<string, string> = {
              'book-1': 'Love Poems',
              'book-2': 'Solitude',
              'book-3': 'Shayari',
              'book-4': 'Prose & Letters',
              'book-5': 'Diary Notes',
            };
            const label = compactLabels[book.id] ?? book.title;

            return (
              <button
                key={book.id}
                type="button"
                onClick={() => onSelectBook(book.id)}
                onMouseEnter={() => setHoveredBook(book)}
                onMouseLeave={() => setHoveredBook(null)}
                title={`${book.shortLabel} — ${book.title} (${book.pieces.length} pieces)`}
                className={`group inline-flex min-h-[38px] cursor-pointer items-center gap-2.5 rounded-[2px] border px-4 py-2 font-mono text-[12px] tracking-[0.06em] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A27] whitespace-nowrap ${
                  isSelected
                    ? 'border-[#1C1917] bg-[#1C1917] text-[#FBF9F5]'
                    : 'border-[#1C1917]/80 bg-[#FBF9F5] text-[#1C1917] hover:-translate-y-0.5 hover:bg-[#1C1917] hover:text-[#FBF9F5]'
                }`}
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: book.spineAccent }}
                  className="h-2 w-2 shrink-0 rounded-[1px]"
                />
                <span>
                  {book.romanNumeral} · {label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quiet Single-Line Readout */}
        <p className="mt-4 min-h-[18px] text-center text-[11px] tracking-[0.04em] text-[#6C655D]">
          {hoveredBook ? (
            <span className="text-[#1C1917]">
              {hoveredBook.shortLabel} ·{' '}
              <span className="font-prose italic">{hoveredBook.title}</span> ·{' '}
              <span className="tabular-nums">{hoveredBook.pieces.length} pieces</span>
            </span>
          ) : (
            <span className="tabular-nums">5 Books · {totalPieces} Pieces</span>
          )}
        </p>
      </section>
    </main>
  );
}
