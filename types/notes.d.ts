interface Notes {}

/**
 * The game's notebook tabs and the separate on-screen notes panel.
 * @see {@link https://api.tabletopsimulator.com/notes/ | Notes}
 */
interface NotesConstructor {
  /**
   * Adds a tab. TTS 2.0 returns the new tab count, or -1 for an empty title.
   * Subtract one from a successful result to get the new tab's index.
   *
   * @example
   * ```ts
   * const count = Notes.addNotebookTab({ title: 'Expedition log' });
   * if (count > 0) Notes.editNotebookTab({ index: count - 1, body: 'Day 1' });
   * ```
   * @see {@link https://api.tabletopsimulator.com/notes/#addnotebooktab | Notes.addNotebookTab}
   */
  addNotebookTab(this: void, parameters: AddNotebookTabParameters): number;

  /**
   * Updates a tab by its zero-based index. Omitted fields keep their current values.
   *
   * @example
   * ```ts
   * const tab = Notes.getNotebookTabs().find((t) => t.title === 'Expedition log');
   * if (tab) Notes.editNotebookTab({ index: tab.index, body: tab.body + '\nDay 2' });
   * ```
   * @see {@link https://api.tabletopsimulator.com/notes/#editnotebooktab | Notes.editNotebookTab}
   */
  editNotebookTab(this: void, parameters: EditNotebookTabParameters): boolean;

  /**
   * Lists every notebook tab with its title, text, player color and zero-based index.
   *
   * @example
   * ```ts
   * for (const tab of Notes.getNotebookTabs()) {
   *   if (tab.color === 'Grey') log(tab.title);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/notes/#getnotebooktabs | Notes.getNotebookTabs}
   */
  getNotebookTabs(this: void): Required<EditNotebookTabParameters>[];

  /**
   * Deletes a tab by its zero-based index. Read the indexes again after a deletion.
   *
   * @example
   * ```ts
   * const draft = Notes.getNotebookTabs().find((t) => t.title === 'Draft' && t.body === '');
   * if (draft) Notes.removeNotebookTab(draft.index);
   * ```
   * @see {@link https://api.tabletopsimulator.com/notes/#removenotebooktab | Notes.removeNotebookTab}
   */
  removeNotebookTab(this: void, index: number): boolean;

  /**
   * Reads the text in the on-screen notes panel.
   *
   * @example
   * ```ts
   * if (Notes.getNotes() === '') Notes.setNotes('Draw five cards.');
   * ```
   * @see {@link https://api.tabletopsimulator.com/notes/#getnotes | Notes.getNotes}
   */
  getNotes(this: void): string;

  /**
   * Replaces the on-screen notes. Pass an empty string to clear the panel.
   *
   * @example
   * ```ts
   * Notes.setNotes('Round 2\nReturn spent tokens to the bank.');
   * ```
   * @see {@link https://api.tabletopsimulator.com/notes/#setnotes | Notes.setNotes}
   */
  setNotes(this: void, notes: string): boolean;
}

/**
 * Use `Notes` for the notebook and the on-screen notes panel.
 * @see {@link https://api.tabletopsimulator.com/notes/ | Notes}
 */
declare var Notes: NotesConstructor;

type CommonNotebookTabParameters = {
  /** Tab contents. New tabs start empty. */
  body?: string;

  /** Player color for this tab. New tabs default to Grey. */
  color?: ColorLiteral;
};

/** Settings for {@link Notes.addNotebookTab}. */
type AddNotebookTabParameters = CommonNotebookTabParameters & {
  /** The new tab needs a nonempty title. */
  title: string;
};

/** Changes to one tab for {@link Notes.editNotebookTab}. */
type EditNotebookTabParameters = CommonNotebookTabParameters & {
  /** Zero-based index from {@link Notes.getNotebookTabs}. */
  index: number;

  /** New title for this tab. */
  title?: string;
};
