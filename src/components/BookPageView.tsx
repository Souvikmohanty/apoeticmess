import { ANTHOLOGY_META, Book } from '../data/anthology';
import { BookPage } from '../utils/paginateBook';

interface BookPageViewProps {
  page: BookPage | null;
  side: 'left' | 'right' | 'single';
  book: Book;
  nextBook: Book | null;
  onJumpToPage: (pageIndex: number) => void;
  onSelectBook: (bookId: string) => void;
  onBackToShelf: () => void;
}

export function BookPageView({
  page,
  side,
  book,
  nextBook,
  onJumpToPage,
  onSelectBook,
  onBackToShelf,
}: BookPageViewProps) {
  const gutterClass =
    side === 'left'
      ? 'spread-gutter-left'
      : side === 'right'
        ? 'spread-gutter-right'
        : '';

  if (!page) {
    return (
      <div
        className={`paper-sheet ${gutterClass} flex h-[540px] flex-col justify-between px-7 py-7 sm:h-[600px] sm:px-10 sm:py-8`}
      />
    );
  }

  const formattedPageNum = String(page.pageNumber).padStart(2, '0');

  return (
    <article
      className={`paper-sheet ${gutterClass} flex h-[540px] flex-col justify-between overflow-y-auto px-6 py-6 sm:h-[600px] sm:px-10 sm:py-8`}
    >
      {/* Title Page (Left Side of Opening Spread) */}
      {page.kind === 'title' && (
        <div className="flex h-full flex-col items-center justify-center text-center">
          <p className="text-[11px] tracking-[0.22em] text-[#6C655D] uppercase">
            Book {page.book.romanNumeral}
          </p>
          <h1 className="font-display mt-3 text-4xl leading-[1.08] font-medium tracking-tight text-[#1C1917] sm:text-[2.85rem]">
            {page.book.title}
          </h1>
          <p className="font-prose mt-2 text-sm italic text-[#6C655D]">
            {page.book.subtitle}
          </p>
          <div className="my-5 h-px w-8 bg-[#1C1917]/25" />
          <p className="text-[11px] tracking-[0.18em] text-[#6C655D] uppercase tabular-nums">
            {page.book.pieces.length} Pieces · {page.book.scriptSummary}
          </p>
          <p className="font-prose mt-8 text-xs italic text-[#8C847B]">
            {ANTHOLOGY_META.author}
          </p>
        </div>
      )}

      {/* Table of Contents Page */}
      {page.kind === 'toc' && (
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-[#1C1917] uppercase">
                  {page.isContinuation ? 'Index (Cont.)' : 'A Note & Index'}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-1.5 block h-px w-4 bg-[#1C1917]/50"
                />
                <h2 className="mt-2 text-sm font-medium tracking-[0.14em] text-[#1C1917] uppercase">
                  {page.book.title}
                </h2>
              </div>
              <span className="shrink-0 text-[10px] tracking-[0.16em] text-[#6C655D] uppercase">
                Book {page.book.romanNumeral}
              </span>
            </div>

            {page.book.epigraph && !page.isContinuation && (
              <p className="font-prose mt-3 text-xs leading-relaxed italic text-[#6C655D]">
                {page.book.epigraph}
              </p>
            )}

            <ul className="mt-4 space-y-0.5">
              {page.items.map((item) => {
                const isDevanagari = item.script === 'devanagari';
                return (
                  <li key={item.pieceId}>
                    <button
                      type="button"
                      onClick={() => onJumpToPage(item.targetPageIndex)}
                      className="group flex w-full items-baseline justify-between gap-3 rounded-[2px] px-1.5 py-1 text-left transition-colors hover:bg-[#EFE9DF]/85 focus-visible:outline-2 focus-visible:outline-[#8C4A27]"
                    >
                      <span className="flex min-w-0 items-baseline gap-2.5">
                        <span className="w-5 shrink-0 text-[10px] text-[#8C847B] tabular-nums">
                          {String(item.number).padStart(2, '0')}
                        </span>
                        <span
                          className={`truncate text-[13px] text-[#1C1917] transition-colors group-hover:text-[#8C4A27] ${
                            isDevanagari ? 'font-devanagari text-[13.5px]' : 'font-prose'
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>
                      <span className="shrink-0 text-[10px] text-[#8C847B] tabular-nums group-hover:text-[#8C4A27]">
                        {String(item.targetPageIndex + 1).padStart(2, '0')}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div
            className={`mt-4 flex items-center text-[10px] tracking-widest text-[#8C847B] tabular-nums ${
              side === 'left'
                ? 'justify-start'
                : side === 'right'
                  ? 'justify-end'
                  : 'justify-center'
            }`}
          >
            <span>{formattedPageNum}</span>
          </div>
        </div>
      )}

      {/* Content Folio Page */}
      {page.kind === 'content' && (
        <div className="flex h-full flex-col justify-between">
          {page.segments.length === 0 ? (
            <div className="my-auto flex items-center justify-center text-xs text-[#8C4A27]/45">
              ◆
            </div>
          ) : (
            <div>
              {/* Editorial Top Kicker Header */}
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-medium tracking-[0.16em] text-[#1C1917] uppercase">
                    {page.segments[0]?.isContinuation
                      ? `${book.shortLabel} · Continued`
                      : `${book.shortLabel} · ${book.subtitle}`}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 block h-px w-4 bg-[#1C1917]/40"
                  />
                </div>
                <span className="shrink-0 text-[10px] tracking-[0.14em] text-[#6C655D] uppercase">
                  {book.title}
                </span>
              </div>

              {/* Verse / Prose Segments */}
              <div className="flex flex-col justify-start">
                {page.segments.map((seg, idx) => {
                  const isDevanagari = seg.script === 'devanagari';
                  return (
                    <div
                      key={`${seg.pieceId}-${idx}`}
                      className={idx > 0 ? 'mt-5' : ''}
                    >
                      {seg.showDividerBefore && (
                        <div
                          aria-hidden="true"
                          className="mb-4 flex items-center justify-center text-xs text-[#8C4A27]/80"
                        >
                          ◆
                        </div>
                      )}

                      {seg.title && !seg.isContinuation && (
                        <h2 className="font-display mb-3 text-[1.45rem] leading-snug font-medium tracking-tight text-[#1C1917]">
                          {seg.title}
                        </h2>
                      )}

                      <div className="space-y-3">
                        {seg.blocks.map((block, bIdx) => {
                          if (block.type === 'italic-cue') {
                            return (
                              <p
                                key={bIdx}
                                className="font-prose text-[14px] italic text-[#6C655D]"
                              >
                                {block.lines.join(' ')}
                              </p>
                            );
                          }

                          if (block.type === 'quote') {
                            return (
                              <blockquote
                                key={bIdx}
                                className="my-2.5 border-y border-[#E5DDD0] bg-[#F4EFE6]/65 px-4 py-2.5 font-prose text-[14px] leading-[1.68] italic text-[#3A3530]"
                              >
                                {block.lines.map((line, lIdx) => (
                                  <p key={lIdx}>{line}</p>
                                ))}
                              </blockquote>
                            );
                          }

                          if (block.type === 'paragraph') {
                            return (
                              <p
                                key={bIdx}
                                className={`text-[14.5px] leading-[1.74] text-[#24201D] ${
                                  isDevanagari ? 'font-devanagari' : 'font-prose'
                                }`}
                              >
                                {block.lines.join(' ')}
                              </p>
                            );
                          }

                          return (
                            <div
                              key={bIdx}
                              className={`space-y-0.5 text-[14.5px] text-[#24201D] ${
                                isDevanagari
                                  ? 'font-devanagari text-[15px] leading-[1.84]'
                                  : 'font-prose leading-[1.66]'
                              }`}
                            >
                              {block.lines.map((line, lIdx) => (
                                <p key={lIdx}>{line}</p>
                              ))}
                            </div>
                          );
                        })}
                      </div>

                      {seg.signature && (
                        <p className="font-prose mt-4 text-right text-sm italic text-[#575049]">
                          {seg.signature}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Bottom Corner Page Number */}
          <div
            className={`mt-5 flex items-center text-[10px] tracking-widest text-[#6C655D] tabular-nums ${
              side === 'left'
                ? 'justify-start'
                : side === 'right'
                  ? 'justify-end'
                  : 'justify-center'
            }`}
          >
            <span>{formattedPageNum}</span>
          </div>
        </div>
      )}

      {/* Closing Endpaper Spread */}
      {page.kind === 'endpaper' && (
        <div className="flex h-full flex-col justify-between">
          {side === 'left' ? (
            <div className="my-auto flex flex-col items-center justify-center py-8 text-center">
              <span aria-hidden="true" className="text-sm text-[#8C4A27]/65">
                ◆
              </span>
              <p className="font-prose mt-3 text-xs italic text-[#8C847B]">
                {ANTHOLOGY_META.author}
              </p>
            </div>
          ) : (
            <div className="my-auto flex flex-col items-center justify-center py-8 text-center">
              <p className="text-[10px] tracking-[0.2em] text-[#6C655D] uppercase">
                Book {page.book.romanNumeral}
              </p>
              <p className="font-display mt-2.5 text-3xl font-normal text-[#1C1917]">
                Fin
              </p>
              <p className="font-prose mt-1.5 text-sm italic text-[#6C655D]">
                {page.book.title}
              </p>
              <div className="my-5 h-px w-8 bg-[#1C1917]/20" />
              <p className="text-[11px] tracking-wide text-[#8C4A27]">
                Closing and returning to shelf…
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                {nextBook && (
                  <button
                    type="button"
                    onClick={() => onSelectBook(nextBook.id)}
                    className="inline-flex min-h-[38px] items-center rounded-[2px] border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#322D29] whitespace-nowrap"
                  >
                    Open {nextBook.shortLabel} →
                  </button>
                )}
                <button
                  type="button"
                  onClick={onBackToShelf}
                  className="inline-flex min-h-[38px] items-center rounded-[2px] border border-[#1C1917]/25 bg-transparent px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#1C1917] whitespace-nowrap"
                >
                  Return now
                </button>
              </div>
            </div>
          )}

          <div
            className={`flex items-center text-[10px] tracking-widest text-[#8C847B] tabular-nums ${
              side === 'left'
                ? 'justify-start'
                : side === 'right'
                  ? 'justify-end'
                  : 'justify-center'
            }`}
          >
            <span>{formattedPageNum}</span>
          </div>
        </div>
      )}
    </article>
  );
}
