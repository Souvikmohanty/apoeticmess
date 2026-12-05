import { Book, ContentBlock, Piece } from '../data/anthology';

export interface PagePieceSegment {
  pieceId: string;
  title?: string;
  script: Piece['script'];
  isContinuation: boolean;
  blocks: ContentBlock[];
  signature?: string;
  showDividerBefore?: boolean;
}

export type BookPage =
  | {
      kind: 'title';
      pageNumber: number;
      book: Book;
    }
  | {
      kind: 'toc';
      pageNumber: number;
      book: Book;
      items: Array<{
        pieceId: string;
        number: number;
        label: string;
        script: Piece['script'];
        targetPageIndex: number;
      }>;
      isContinuation: boolean;
    }
  | {
      kind: 'content';
      pageNumber: number;
      segments: PagePieceSegment[];
    }
  | {
      kind: 'endpaper';
      pageNumber: number;
      book: Book;
    };

export interface PaginatedBook {
  book: Book;
  pages: BookPage[];
  spreads: Array<[BookPage, BookPage | null]>;
  piecePageMap: Record<string, number>;
}

const MAX_VISUAL_UNITS_PER_PAGE = 25;
const CHARS_PER_LINE = 52;

function estimateLineUnits(text: string, script: Piece['script']): number {
  const effectiveChars = script === 'devanagari' ? 44 : CHARS_PER_LINE;
  return Math.max(1, Math.ceil(text.length / effectiveChars));
}

function estimateBlockUnits(block: ContentBlock, script: Piece['script']): number {
  const lineWeight = script === 'devanagari' ? 1.15 : 1;
  const linesCost = block.lines.reduce(
    (sum, line) => sum + estimateLineUnits(line, script) * lineWeight,
    0
  );
  const blockPadding = block.type === 'paragraph' ? 1.0 : 0.85;
  return linesCost + blockPadding;
}

function splitLongBlock(
  block: ContentBlock,
  script: Piece['script'],
  maxUnits: number
): ContentBlock[] {
  const result: ContentBlock[] = [];
  let currentLines: string[] = [];
  let currentUnits = 0.8;
  const lineWeight = script === 'devanagari' ? 1.15 : 1;

  for (const line of block.lines) {
    const cost = estimateLineUnits(line, script) * lineWeight;
    if (currentLines.length > 0 && currentUnits + cost > maxUnits) {
      result.push({ type: block.type, lines: currentLines });
      currentLines = [line];
      currentUnits = 0.8 + cost;
    } else {
      currentLines.push(line);
      currentUnits += cost;
    }
  }

  if (currentLines.length > 0) {
    result.push({ type: block.type, lines: currentLines });
  }

  return result;
}

function splitPieceIntoSegments(piece: Piece): Array<{
  blocks: ContentBlock[];
  isContinuation: boolean;
  signature?: string;
  units: number;
}> {
  const expandedBlocks: ContentBlock[] = [];

  for (const block of piece.blocks) {
    const units = estimateBlockUnits(block, piece.script);
    if (units > MAX_VISUAL_UNITS_PER_PAGE - 3) {
      expandedBlocks.push(
        ...splitLongBlock(block, piece.script, MAX_VISUAL_UNITS_PER_PAGE - 4)
      );
    } else {
      expandedBlocks.push(block);
    }
  }

  const segments: Array<{
    blocks: ContentBlock[];
    isContinuation: boolean;
    signature?: string;
    units: number;
  }> = [];

  let activeBlocks: ContentBlock[] = [];
  let activeUnits = piece.title ? 2.5 : 0.5;
  let isFirst = true;

  for (let i = 0; i < expandedBlocks.length; i++) {
    const block = expandedBlocks[i];
    const blockCost = estimateBlockUnits(block, piece.script);
    const isLastBlock = i === expandedBlocks.length - 1;
    const sigCost = isLastBlock && piece.signature ? 1.8 : 0;

    if (
      activeBlocks.length > 0 &&
      activeUnits + blockCost + sigCost > MAX_VISUAL_UNITS_PER_PAGE
    ) {
      segments.push({
        blocks: activeBlocks,
        isContinuation: !isFirst,
        units: activeUnits,
      });
      isFirst = false;
      activeBlocks = [block];
      activeUnits = 1.0 + blockCost;
    } else {
      activeBlocks.push(block);
      activeUnits += blockCost;
    }
  }

  if (activeBlocks.length > 0) {
    segments.push({
      blocks: activeBlocks,
      isContinuation: !isFirst,
      signature: piece.signature,
      units: activeUnits + (piece.signature ? 1.8 : 0),
    });
  }

  return segments;
}

export function paginateBook(book: Book): PaginatedBook {
  const tocPageCount = book.pieces.length > 16 ? 2 : 1;
  const contentStartIndex = 1 + tocPageCount; // 0 = title, 1..tocPageCount = toc

  const contentPages: Array<{
    segments: PagePieceSegment[];
    usedUnits: number;
  }> = [];

  const piecePageMap: Record<string, number> = {};

  for (const piece of book.pieces) {
    const pieceSegments = splitPieceIntoSegments(piece);

    pieceSegments.forEach((seg, segIdx) => {
      const lastPage = contentPages[contentPages.length - 1];
      const dividerCost = 2.4;

      // Keep multi-page pieces starting on a clean top or share space only if short & fits comfortably
      const canShare =
        !seg.isContinuation &&
        pieceSegments.length === 1 &&
        lastPage &&
        lastPage.segments.length < 2 &&
        lastPage.usedUnits + dividerCost + seg.units <= MAX_VISUAL_UNITS_PER_PAGE - 1;

      if (canShare && lastPage) {
        lastPage.segments.push({
          pieceId: piece.id,
          title: piece.title,
          script: piece.script,
          isContinuation: false,
          blocks: seg.blocks,
          signature: seg.signature,
          showDividerBefore: true,
        });
        lastPage.usedUnits += dividerCost + seg.units;
        if (segIdx === 0) {
          piecePageMap[piece.id] = contentStartIndex + contentPages.length - 1;
        }
      } else {
        contentPages.push({
          segments: [
            {
              pieceId: piece.id,
              title: segIdx === 0 ? piece.title : piece.title,
              script: piece.script,
              isContinuation: seg.isContinuation,
              blocks: seg.blocks,
              signature: seg.signature,
              showDividerBefore: false,
            },
          ],
          usedUnits: seg.units,
        });
        if (segIdx === 0) {
          piecePageMap[piece.id] = contentStartIndex + contentPages.length - 1;
        }
      }
    });
  }

  const pages: BookPage[] = [];

  // Page 0: Title page
  pages.push({
    kind: 'title',
    pageNumber: 1,
    book,
  });

  // Page 1..(tocPageCount): Table of contents
  if (tocPageCount === 1) {
    pages.push({
      kind: 'toc',
      pageNumber: 2,
      book,
      isContinuation: false,
      items: book.pieces.map((p, idx) => ({
        pieceId: p.id,
        number: idx + 1,
        label: p.indexLabel,
        script: p.script,
        targetPageIndex: piecePageMap[p.id],
      })),
    });
  } else {
    const splitPoint = Math.ceil(book.pieces.length / 2);
    pages.push({
      kind: 'toc',
      pageNumber: 2,
      book,
      isContinuation: false,
      items: book.pieces.slice(0, splitPoint).map((p, idx) => ({
        pieceId: p.id,
        number: idx + 1,
        label: p.indexLabel,
        script: p.script,
        targetPageIndex: piecePageMap[p.id],
      })),
    });
    pages.push({
      kind: 'toc',
      pageNumber: 3,
      book,
      isContinuation: true,
      items: book.pieces.slice(splitPoint).map((p, idx) => ({
        pieceId: p.id,
        number: splitPoint + idx + 1,
        label: p.indexLabel,
        script: p.script,
        targetPageIndex: piecePageMap[p.id],
      })),
    });
  }

  // Content pages
  contentPages.forEach((cp) => {
    pages.push({
      kind: 'content',
      pageNumber: pages.length + 1,
      segments: cp.segments,
    });
  });

  // Pad content so the dedicated closing spread begins on an even index (left page)
  if (pages.length % 2 !== 0) {
    pages.push({
      kind: 'content',
      pageNumber: pages.length + 1,
      segments: [],
    });
  }

  // Dedicated final closing spread (triggers automatic book close & return to shelf)
  pages.push({
    kind: 'endpaper',
    pageNumber: pages.length + 1,
    book,
  });
  pages.push({
    kind: 'endpaper',
    pageNumber: pages.length + 1,
    book,
  });

  const spreads: Array<[BookPage, BookPage | null]> = [];
  for (let i = 0; i < pages.length; i += 2) {
    spreads.push([pages[i], pages[i + 1] ?? null]);
  }

  return {
    book,
    pages,
    spreads,
    piecePageMap,
  };
}
