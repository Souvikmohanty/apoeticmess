import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ANTHOLOGY_META, Book } from '../data/anthology';
import { paginateBook } from '../utils/paginateBook';
import { BookPageView } from './BookPageView';

interface BookReaderProps {
  book: Book;
  books: Book[];
  initialPageIndex?: number;
  getOriginRect: (bookId: string) => DOMRect | null;
  onPageChange?: (pageIndex: number) => void;
  onSelectBook: (bookId: string) => void;
  onCloseComplete: () => void;
}

type ReaderPhase =
  | 'pulling-out'
  | 'opening-cover'
  | 'reading'
  | 'closing-cover'
  | 'returning-to-shelf';

interface TurnState {
  id: number;
  fromPageIndex: number;
  toPageIndex: number;
  dir: 1 | -1;
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true
  );

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

function computeShelfDelta(rect: DOMRect | null, isDesktop: boolean) {
  if (!rect || typeof window === 'undefined') {
    return { dx: 0, dy: 90, scaleX: 0.25, scaleY: 0.45 };
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const targetWidth = isDesktop ? Math.min(960, vw - 48) * 0.5 : Math.min(520, vw - 32);
  const targetHeight = isDesktop ? 620 : 556;

  // Closed cover sits on the right half on desktop, centered on mobile
  const closedCenterX = isDesktop ? vw / 2 + targetWidth / 2 : vw / 2;
  const closedCenterY = vh / 2 - 20;

  const spineCenterX = rect.left + rect.width / 2;
  const spineCenterY = rect.top + rect.height / 2;

  return {
    dx: spineCenterX - closedCenterX,
    dy: spineCenterY - closedCenterY,
    scaleX: Math.max(0.12, rect.width / targetWidth),
    scaleY: Math.max(0.32, rect.height / targetHeight),
  };
}

export function BookReader({
  book,
  books,
  initialPageIndex = 0,
  getOriginRect,
  onPageChange,
  onSelectBook,
  onCloseComplete,
}: BookReaderProps) {
  const isDesktop = useIsDesktop();
  const paginated = useMemo(() => paginateBook(book), [book]);

  const [pageIndex, setPageIndex] = useState(() =>
    Math.max(0, Math.min(initialPageIndex, paginated.pages.length - 1))
  );
  const [phase, setPhase] = useState<ReaderPhase>(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'reading'
      : 'pulling-out'
  );
  const [turnState, setTurnState] = useState<TurnState | null>(null);

  const touchStartX = useRef<number | null>(null);
  const turnCounterRef = useRef(0);
  const reducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  // Compute shelf origin coordinates for pull-out & return-to-shelf
  const originRect = useMemo(
    () => getOriginRect(book.id),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [book.id]
  );
  const shelfDelta = useMemo(
    () => computeShelfDelta(originRect, isDesktop),
    [originRect, isDesktop]
  );

  // Pull-out -> Opening cover choreography runs ONLY once when a book mounts
  useEffect(() => {
    if (reducedMotion) {
      setPhase('reading');
      return;
    }

    setPhase('pulling-out');
    const t1 = window.setTimeout(() => setPhase('opening-cover'), 380);
    const t2 = window.setTimeout(() => setPhase('reading'), 900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [book.id, reducedMotion]);

  const beginCloseSequence = useCallback(() => {
    if (phase === 'closing-cover' || phase === 'returning-to-shelf') return;
    if (reducedMotion) {
      onCloseComplete();
      return;
    }
    setTurnState(null);
    setPhase('closing-cover');
  }, [onCloseComplete, phase, reducedMotion]);

  // Advance closing-cover -> returning-to-shelf -> unmount
  useEffect(() => {
    if (phase === 'closing-cover') {
      const t = window.setTimeout(() => setPhase('returning-to-shelf'), 480);
      return () => window.clearTimeout(t);
    }
    if (phase === 'returning-to-shelf') {
      const t = window.setTimeout(() => onCloseComplete(), 440);
      return () => window.clearTimeout(t);
    }
  }, [onCloseComplete, phase]);

  const currentSpreadIndex = Math.floor(pageIndex / 2);
  const totalSpreads = paginated.spreads.length;
  const totalPages = paginated.pages.length;

  const isAtEnd = isDesktop
    ? currentSpreadIndex >= totalSpreads - 1
    : pageIndex >= totalPages - 1;

  // Automatically flip the book shut & return to shelf upon reaching the closing endpaper
  useEffect(() => {
    if (phase !== 'reading' || turnState !== null) return;
    const currentPage = paginated.pages[pageIndex];
    const onClosingSpread = isDesktop
      ? currentSpreadIndex === totalSpreads - 1
      : currentPage?.kind === 'endpaper';

    if (!onClosingSpread) return;

    const autoReturnTimer = window.setTimeout(() => {
      beginCloseSequence();
    }, 1100);

    return () => window.clearTimeout(autoReturnTimer);
  }, [
    beginCloseSequence,
    currentSpreadIndex,
    isDesktop,
    pageIndex,
    paginated.pages,
    phase,
    totalSpreads,
    turnState,
  ]);

  const canGoPrev =
    phase === 'reading' &&
    (isDesktop ? currentSpreadIndex > 0 : pageIndex > 0);
  const canGoNext = phase === 'reading' && !isAtEnd;

  const executePageTurn = useCallback(
    (targetPage: number) => {
      if (phase !== 'reading') return;
      const clamped = Math.max(0, Math.min(targetPage, totalPages - 1));
      const normalized = isDesktop ? Math.floor(clamped / 2) * 2 : clamped;
      if (normalized === pageIndex) return;

      const dir: 1 | -1 = normalized > pageIndex ? 1 : -1;

      if (reducedMotion) {
        setPageIndex(normalized);
        onPageChange?.(normalized);
        return;
      }

      const activeStart = turnState ? turnState.toPageIndex : pageIndex;
      turnCounterRef.current += 1;
      setTurnState({
        id: turnCounterRef.current,
        fromPageIndex: activeStart,
        toPageIndex: normalized,
        dir,
      });
      setPageIndex(normalized);
      onPageChange?.(normalized);
    },
    [
      isDesktop,
      onPageChange,
      pageIndex,
      phase,
      reducedMotion,
      totalPages,
      turnState,
    ]
  );

  const goPrev = useCallback(() => {
    if (!canGoPrev) return;
    const base = turnState ? turnState.toPageIndex : pageIndex;
    const nextIdx = isDesktop
      ? Math.max(0, (Math.floor(base / 2) - 1) * 2)
      : Math.max(0, base - 1);
    executePageTurn(nextIdx);
  }, [canGoPrev, executePageTurn, isDesktop, pageIndex, turnState]);

  const goNext = useCallback(() => {
    if (!canGoNext) return;
    const base = turnState ? turnState.toPageIndex : pageIndex;
    const nextIdx = isDesktop
      ? Math.min(totalPages - 2, (Math.floor(base / 2) + 1) * 2)
      : Math.min(totalPages - 1, base + 1);
    executePageTurn(nextIdx);
  }, [canGoNext, executePageTurn, isDesktop, pageIndex, totalPages, turnState]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        beginCloseSequence();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [beginCloseSequence, goNext, goPrev]);

  const currentBookIdx = books.findIndex((b) => b.id === book.id);
  const nextBook =
    currentBookIdx >= 0 && currentBookIdx < books.length - 1
      ? books[currentBookIdx + 1]
      : null;

  // Determine which pages sit underneath vs on the 3D turning leaf
  const displayedSpreadIdx = Math.floor(pageIndex / 2);
  const activeSpread = paginated.spreads[displayedSpreadIdx] ?? [
    paginated.pages[0],
    null,
  ];
  const activeSinglePage = paginated.pages[pageIndex] ?? paginated.pages[0];

  const fromSpread = turnState
    ? (paginated.spreads[Math.floor(turnState.fromPageIndex / 2)] ?? activeSpread)
    : activeSpread;
  const toSpread = turnState
    ? (paginated.spreads[Math.floor(turnState.toPageIndex / 2)] ?? activeSpread)
    : activeSpread;

  const leftStaticPage = turnState
    ? turnState.dir === 1
      ? fromSpread[0]
      : toSpread[0]
    : activeSpread[0];

  const rightStaticPage = turnState
    ? turnState.dir === 1
      ? toSpread[1]
      : fromSpread[1]
    : activeSpread[1];

  const leftNum = String(activeSpread[0].pageNumber).padStart(2, '0');
  const rightNum = activeSpread[1]
    ? String(activeSpread[1].pageNumber).padStart(2, '0')
    : '';
  const totalPad = String(totalPages).padStart(2, '0');

  const isClosedBookState =
    phase === 'pulling-out' ||
    phase === 'closing-cover' ||
    phase === 'returning-to-shelf';

  const showCoverLeaf =
    phase === 'pulling-out' ||
    phase === 'opening-cover' ||
    phase === 'closing-cover' ||
    phase === 'returning-to-shelf';

  const returnDelta = useMemo(() => {
    if (phase === 'returning-to-shelf') {
      return computeShelfDelta(getOriginRect(book.id), isDesktop);
    }
    return shelfDelta;
  }, [book.id, getOriginRect, isDesktop, phase, shelfDelta]);

  const backdropVisible = phase !== 'returning-to-shelf';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${book.shortLabel}: ${book.title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: backdropVisible ? 1 : 0 }}
      transition={{ duration: 0.36, ease: 'easeOut' }}
      onClick={beginCloseSequence}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#1C1917]/55 p-3 backdrop-blur-[2px] sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 48) {
            if (delta < 0) goNext();
            else goPrev();
          }
        }}
        style={{ perspective: '2400px' }}
        className="w-full max-w-[980px]"
      >
        {/* Whole Book Transform Layer (Pull-Out from Shelf & Return to Shelf centered on closed book) */}
        <motion.div
          initial={
            reducedMotion
              ? { opacity: 1 }
              : {
                  x: shelfDelta.dx,
                  y: shelfDelta.dy,
                  scaleX: shelfDelta.scaleX,
                  scaleY: shelfDelta.scaleY,
                  opacity: 0.9,
                }
          }
          animate={
            phase === 'returning-to-shelf'
              ? {
                  x: returnDelta.dx,
                  y: returnDelta.dy,
                  scaleX: returnDelta.scaleX,
                  scaleY: returnDelta.scaleY,
                  opacity: 0.15,
                }
              : {
                  x: 0,
                  y: 0,
                  scaleX: 1,
                  scaleY: 1,
                  opacity: 1,
                }
          }
          transition={{
            duration: phase === 'returning-to-shelf' ? 0.42 : 0.38,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            transformStyle: 'preserve-3d',
            transformOrigin: isDesktop ? '75% 50%' : '50% 50%',
          }}
          className="relative"
        >
          {/* Hardcover Outer Binding Frame */}
          <div
            style={
              isDesktop && phase !== 'reading'
                ? { clipPath: 'inset(-80px -80px -80px 50%)' }
                : undefined
            }
            className={`relative rounded-[4px] bg-[#181615] p-[7px] shadow-[0_28px_72px_-12px_rgba(0,0,0,0.58)] transition-opacity duration-200 sm:p-[11px] ${
              !isDesktop && (phase === 'pulling-out' || phase === 'returning-to-shelf')
                ? 'opacity-0'
                : 'opacity-100'
            }`}
          >
            {/* Paper Block */}
            <div className="relative flex rounded-[2px] bg-[#EFE9DF]">
              {/* Left Page Thickness Edges */}
              <div
                aria-hidden="true"
                className="hidden w-[5px] shrink-0 border-r border-[#D6CEC0] bg-gradient-to-r from-[#DCD4C6] via-[#EFE9DF] to-[#E6DEC9] lg:block"
              />

              {/* Main Open Spread / Mobile Page */}
              <div className="relative flex-1 bg-[#FBF9F5]">
                {isDesktop ? (
                  <div className="relative grid grid-cols-2">
                    <BookPageView
                      page={leftStaticPage}
                      side="left"
                      book={book}
                      nextBook={nextBook}
                      onJumpToPage={executePageTurn}
                      onSelectBook={onSelectBook}
                      onBackToShelf={beginCloseSequence}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-[3px] -translate-x-1/2 bg-gradient-to-r from-[#2D2926]/30 via-[#181615]/55 to-[#2D2926]/25"
                    />
                    <BookPageView
                      page={rightStaticPage}
                      side="right"
                      book={book}
                      nextBook={nextBook}
                      onJumpToPage={executePageTurn}
                      onSelectBook={onSelectBook}
                      onBackToShelf={beginCloseSequence}
                    />
                  </div>
                ) : (
                  <motion.div
                    key={`mobile-page-${pageIndex}`}
                    initial={{ opacity: 0.72, x: turnState ? turnState.dir * 16 : 0 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    onAnimationComplete={() => {
                      if (turnState) {
                        const completedId = turnState.id;
                        setTurnState((curr) =>
                          curr?.id === completedId ? null : curr
                        );
                      }
                    }}
                  >
                    <BookPageView
                      page={activeSinglePage}
                      side="single"
                      book={book}
                      nextBook={nextBook}
                      onJumpToPage={executePageTurn}
                      onSelectBook={onSelectBook}
                      onBackToShelf={beginCloseSequence}
                    />
                  </motion.div>
                )}

                {/* Two-Sided 3D Turning Page Leaf with Real Content on Front & Back */}
                {isDesktop && turnState && (() => {
                  const activeTurnId = turnState.id;
                  return (
                    <motion.div
                      key={activeTurnId}
                      initial={{ rotateY: 0 }}
                      animate={{ rotateY: turnState.dir === 1 ? -180 : 180 }}
                      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                      onAnimationComplete={() =>
                        setTurnState((curr) =>
                          curr?.id === activeTurnId ? null : curr
                        )
                      }
                      style={{
                        transformOrigin:
                          turnState.dir === 1 ? 'left center' : 'right center',
                        transformStyle: 'preserve-3d',
                      }}
                      className={`pointer-events-none absolute inset-y-0 z-20 w-1/2 ${
                        turnState.dir === 1 ? 'left-1/2' : 'left-0'
                      }`}
                    >
                      {/* Front Face (page being turned away) */}
                      <div
                        style={{ backfaceVisibility: 'hidden' }}
                        className="absolute inset-0 overflow-hidden bg-[#FBF9F5] shadow-[-8px_0_28px_rgba(28,25,23,0.18)]"
                      >
                        <BookPageView
                          page={
                            turnState.dir === 1 ? fromSpread[1] : fromSpread[0]
                          }
                          side={turnState.dir === 1 ? 'right' : 'left'}
                          book={book}
                          nextBook={nextBook}
                          onJumpToPage={executePageTurn}
                          onSelectBook={onSelectBook}
                          onBackToShelf={beginCloseSequence}
                        />
                      </div>

                      {/* Back Face (destination page revealed as leaf lands) */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className="absolute inset-0 overflow-hidden bg-[#FBF9F5] shadow-[8px_0_28px_rgba(28,25,23,0.18)]"
                      >
                        <BookPageView
                          page={turnState.dir === 1 ? toSpread[0] : toSpread[1]}
                          side={turnState.dir === 1 ? 'left' : 'right'}
                          book={book}
                          nextBook={nextBook}
                          onJumpToPage={executePageTurn}
                          onSelectBook={onSelectBook}
                          onBackToShelf={beginCloseSequence}
                        />
                      </div>
                    </motion.div>
                  );
                })()}
              </div>

              {/* Right Layered Page Edges */}
              <div
                aria-hidden="true"
                className="w-[5px] shrink-0 border-l border-[#D6CEC0] bg-[repeating-linear-gradient(to_right,#FBF9F5_0px,#FBF9F5_1.5px,#DDD4C6_2px)] sm:w-[7px]"
              />
            </div>
          </div>

          {/* 3D Front Hardcover Leaf (Closed -> Swings Open 180deg, and Swings Shut -180deg -> 0deg on Return) */}
          {showCoverLeaf && (
            <motion.div
              key={
                phase === 'closing-cover' || phase === 'returning-to-shelf'
                  ? 'cover-closing'
                  : 'cover-opening'
              }
              aria-hidden="true"
              initial={{
                rotateY:
                  phase === 'closing-cover'
                    ? isDesktop
                      ? -180
                      : -105
                    : 0,
                opacity: !isDesktop && phase === 'closing-cover' ? 0 : 1,
              }}
              animate={{
                rotateY:
                  phase === 'opening-cover'
                    ? isDesktop
                      ? -180
                      : -105
                    : 0,
                opacity: !isDesktop && phase === 'opening-cover' ? 0 : 1,
              }}
              transition={{
                duration: 0.48,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
              }}
              className={`pointer-events-none absolute inset-y-0 z-30 ${
                isDesktop ? 'left-1/2 right-0' : 'inset-x-0'
              }`}
            >
              {/* Outer Front Hardcover Face */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  backgroundColor: book.coverBg,
                  color: book.coverText,
                }}
                className="absolute inset-0 flex flex-col justify-between rounded-r-[4px] border border-[#181615] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.42)] sm:p-12"
              >
                <span
                  style={{ backgroundColor: book.spineAccent }}
                  className="absolute inset-y-0 left-0 w-3 opacity-90"
                />
                <span className="absolute inset-y-0 left-5 w-px bg-current opacity-15" />

                <div className="pl-4">
                  <p className="text-[11px] tracking-[0.22em] uppercase opacity-75">
                    Book {book.romanNumeral}
                  </p>
                </div>

                <div className="pl-4">
                  <h2 className="font-display text-3xl leading-tight font-medium sm:text-5xl">
                    {book.title}
                  </h2>
                  <p className="font-prose mt-3 text-sm italic opacity-75 sm:text-base">
                    {book.subtitle}
                  </p>
                </div>

                <div className="border-t border-current/15 pt-4 pl-4 text-xs opacity-75">
                  {ANTHOLOGY_META.author}
                </div>
              </div>

              {/* Inner Face (renders real left page inside hardcover border so handoff to/from reading is seamless) */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="absolute inset-0 flex rounded-l-[4px] bg-[#181615] py-[7px] pl-[7px] shadow-[-12px_24px_56px_rgba(0,0,0,0.42)] sm:py-[11px] sm:pl-[11px]"
              >
                <div className="hidden w-[5px] shrink-0 border-r border-[#D6CEC0] bg-gradient-to-r from-[#DCD4C6] via-[#EFE9DF] to-[#E6DEC9] lg:block" />
                <div className="relative flex-1 overflow-hidden bg-[#FBF9F5]">
                  {isDesktop ? (
                    <BookPageView
                      page={activeSpread[0]}
                      side="left"
                      book={book}
                      nextBook={nextBook}
                      onJumpToPage={executePageTurn}
                      onSelectBook={onSelectBook}
                      onBackToShelf={beginCloseSequence}
                    />
                  ) : (
                    <div className="paper-sheet flex h-full items-center justify-center bg-[#EFE9DF]">
                      <span className="text-sm text-[#8C4A27]/50">◆</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Bottom Control Bar (Visible smoothly once the cover opens) */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{
            opacity: isClosedBookState ? 0 : 1,
            y: isClosedBookState ? 8 : 0,
          }}
          transition={{ duration: 0.25 }}
          className="mt-4 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={beginCloseSequence}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[2px] border border-[#1C1917]/25 bg-[#FBF9F5] px-4 py-2 text-xs font-medium tracking-wide text-[#1C1917] shadow-sm transition-colors hover:bg-[#EFE9DF] whitespace-nowrap shrink-0"
            >
              ← Back to shelf
            </button>
            <button
              type="button"
              onClick={() => executePageTurn(1)}
              className="inline-flex min-h-[40px] items-center rounded-[2px] border border-white/25 bg-[#1C1917]/65 px-3.5 py-2 text-xs font-medium tracking-wide text-[#FBF9F5] transition-colors hover:bg-[#1C1917] whitespace-nowrap shrink-0"
            >
              Contents
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={goPrev}
              disabled={!canGoPrev}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[2px] border border-[#1C1917]/25 bg-[#FBF9F5] px-4 py-2 text-xs font-medium tracking-wide text-[#1C1917] shadow-sm transition-colors hover:bg-[#EFE9DF] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0"
            >
              ← Previous
            </button>

            <span className="px-1 text-xs font-medium tracking-wider text-[#FBF9F5] tabular-nums whitespace-nowrap">
              {isDesktop
                ? `${leftNum}${rightNum ? `–${rightNum}` : ''} / ${totalPad}`
                : `${String(activeSinglePage.pageNumber).padStart(2, '0')} / ${totalPad}`}
            </span>

            <button
              type="button"
              onClick={canGoNext ? goNext : beginCloseSequence}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[2px] border border-white/15 bg-[#181615] px-4 py-2 text-xs font-medium tracking-wide text-[#FBF9F5] shadow-sm transition-colors hover:bg-[#2E2A28] whitespace-nowrap shrink-0"
            >
              {canGoNext ? 'Next →' : 'Close Book'}
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
