import { useCallback, useRef, useState, useEffect } from 'react';
import { ANTHOLOGY_META, BOOKS } from './data/anthology';
import { BookShelf } from './components/BookShelf';
import { BookReader } from './components/BookReader';
import { AboutModal } from './components/AboutModal';

function parseHashState(): { bookId: string | null; pageIndex: number } {
  if (typeof window === 'undefined') return { bookId: null, pageIndex: 0 };
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { bookId: null, pageIndex: 0 };
  const [bookPart, pagePart] = raw.split('/');
  const exists = BOOKS.some((b) => b.id === bookPart);
  if (!exists) return { bookId: null, pageIndex: 0 };
  const parsedPage = pagePart ? parseInt(pagePart, 10) - 1 : 0;
  return {
    bookId: bookPart,
    pageIndex: Number.isNaN(parsedPage) || parsedPage < 0 ? 0 : parsedPage,
  };
}

export default function App() {
  const [route, setRoute] = useState<{ bookId: string | null; pageIndex: number }>(
    () => parseHashState()
  );
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const spineRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const registerSpineRef = useCallback(
    (bookId: string, el: HTMLButtonElement | null) => {
      spineRefs.current[bookId] = el;
    },
    []
  );

  const getOriginRect = useCallback((bookId: string): DOMRect | null => {
    const el = spineRefs.current[bookId];
    return el ? el.getBoundingClientRect() : null;
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashState());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const syncHash = useCallback((bookId: string | null, pageIndex: number) => {
    const targetHash = bookId ? `#${bookId}/${pageIndex + 1}` : '';
    if (window.location.hash !== targetHash) {
      window.history.replaceState(
        null,
        '',
        targetHash || window.location.pathname + window.location.search
      );
    }
  }, []);

  const handleSelectBook = useCallback(
    (bookId: string) => {
      setRoute({ bookId, pageIndex: 0 });
      syncHash(bookId, 0);
    },
    [syncHash]
  );

  const handleCloseComplete = useCallback(() => {
    setRoute({ bookId: null, pageIndex: 0 });
    syncHash(null, 0);
  }, [syncHash]);

  const handlePageChange = useCallback(
    (pageIndex: number) => {
      setRoute((prev) => {
        if (!prev.bookId) return prev;
        syncHash(prev.bookId, pageIndex);
        return { ...prev, pageIndex };
      });
    },
    [syncHash]
  );

  const activeBook = route.bookId
    ? BOOKS.find((b) => b.id === route.bookId) ?? null
    : null;

  return (
    <div className="study-wall-bg flex min-h-screen flex-col text-[#1C1917]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="border-b border-[#DDD5C7] bg-[#F4EFE6]/90 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-8 px-6 py-4 sm:px-10">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={handleCloseComplete}
            className="font-signature text-[1.45rem] leading-none font-medium text-[#1C1917] transition-colors hover:text-[#8C4A27] whitespace-nowrap shrink-0"
          >
            {ANTHOLOGY_META.title}
          </button>

          {/* Zone 2: 5 concise single-line book links */}
          <nav
            aria-label="Books"
            className="hidden items-center gap-6 md:flex"
          >
            {BOOKS.map((book) => {
              const isActive = activeBook?.id === book.id;
              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => handleSelectBook(book.id)}
                  className={`relative py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#8C4A27]'
                      : 'text-[#6C655D] hover:text-[#1C1917]'
                  }`}
                >
                  {book.shortLabel}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[1px] h-[1.5px] bg-[#8C4A27]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsAboutOpen(true)}
              className="inline-flex min-h-[38px] items-center rounded-[4px] border border-[#D5CCB9] bg-[#FBF9F5] px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-[#8C4A27] hover:text-[#8C4A27] whitespace-nowrap shrink-0"
            >
              About Me
            </button>
          </div>
        </div>
      </header>

      {/* Bookshelf Always Rendered as Base Room */}
      <BookShelf
        books={BOOKS}
        activeBookId={activeBook?.id ?? null}
        registerSpineRef={registerSpineRef}
        onSelectBook={handleSelectBook}
      />

      {/* Open-Book Reader Overlay */}
      {activeBook && (
        <BookReader
          key={activeBook.id}
          book={activeBook}
          books={BOOKS}
          initialPageIndex={route.pageIndex}
          getOriginRect={getOriginRect}
          onPageChange={handlePageChange}
          onSelectBook={handleSelectBook}
          onCloseComplete={handleCloseComplete}
        />
      )}

      {/* About Phalak Modal */}
      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </div>
  );
}
