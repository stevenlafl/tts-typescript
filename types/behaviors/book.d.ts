/**
 * Page controls and popout highlights for a Custom PDF.
 *
 * @see {@link https://api.tabletopsimulator.com/behavior/book/ | Book}
 */
interface Book {
  /** Offset for display. Set it to `-2` to label the third PDF page as page 1. */
  page_offset: number;

  /**
   * Removes the current highlight from the PDF popout.
   *
   * @example
   * ```ts
   * self.Book?.clearHighlight();
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/book/#clearhighlight | clearHighlight}
   */
  clearHighlight(this: void): boolean;

  /**
   * Returns the PDF page number, starting at 1.
   * Pass `true` for the displayed number with {@link Book.page_offset} applied.
   *
   * @example
   * ```ts
   * const book = self.Book;
   * if (book) log(book.getPage(true), 'Printed page');
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/book/#getpage | getPage}
   */
  getPage(this: void, offsetPageNumbering?: boolean): number;

  /**
   * Highlights part of the current page in the PDF popout.
   * Give the lower left corner first, then the upper right.
   * Both axes run from 0 to 1, with the origin at the bottom left.
   *
   * @example
   * ```ts
   * // Mark the top quarter of the page.
   * self.Book?.setHighlight(0, 0.75, 1, 1);
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/book/#sethighlight | setHighlight}
   */
  setHighlight(this: void, x1: number, y1: number, x2: number, y2: number): boolean;

  /**
   * Opens a PDF page, counting from 1. Pass `true` to use the displayed page number.
   * Returns `false` if the page number is invalid.
   *
   * @example
   * ```ts
   * const book = self.Book;
   * if (book && !book.setPage(book.getPage() + 1)) book.setPage(1);
   * ```
   * @see {@link https://api.tabletopsimulator.com/behavior/book/#setpage | setPage}
   */
  setPage(this: void, page: number, offsetPageNumbering?: boolean): boolean;
}
