interface MusicPlayer {}

/**
 * Playback controls and playlist settings for the in-game Music menu.
 * @see {@link https://api.tabletopsimulator.com/musicplayer/ | MusicPlayer}
 */
interface MusicPlayerConstructor {
  /** True once everyone has loaded the track. Playback can start after 15 seconds even if false. */
  readonly loaded: boolean;

  /** Current playback state. Check this to tell whether music is playing. */
  readonly player_status: 'Stop' | 'Play' | 'Pause' | 'Loading' | 'Ready';

  /**
   * Position of the current track, or -1 when no playlist track is playing.
   * @deprecated Use `MusicPlayer.playlist_index`.
   */
  playlistIndex: number;

  /** Position of the current track, or -1 when no playlist track is playing. */
  playlist_index: number;

  /** Set to true to repeat the current track. */
  repeat_track: boolean;

  /** Set to true to play tracks in random order. */
  shuffle: boolean;

  /**
   * Read the title and URL of the current track.
   *
   * @example
   * ```ts
   * if (MusicPlayer.player_status === 'Play') {
   *   print('Now playing ' + MusicPlayer.getCurrentAudioclip().title);
   * }
   * ```
   * @see {@link https://api.tabletopsimulator.com/musicplayer/#getcurrentaudioclip | MusicPlayer.getCurrentAudioclip}
   */
  getCurrentAudioclip(this: void): AudioClip;

  /**
   * List tracks in playlist order. An empty playlist returns an empty array.
   *
   * @example
   * ```ts
   * MusicPlayer.getPlaylist().forEach((track, i) => print(`${i + 1}. ${track.title}`));
   * ```
   * @see {@link https://api.tabletopsimulator.com/musicplayer/#getplaylist | MusicPlayer.getPlaylist}
   */
  getPlaylist(this: void): AudioClip[];

  /**
   * Pause the current track. Returns true even if it was already paused.
   *
   * @example
   * ```ts
   * if (MusicPlayer.player_status === 'Play') MusicPlayer.pause();
   * ```
   * @see {@link https://api.tabletopsimulator.com/musicplayer/#pause | MusicPlayer.pause}
   */
  pause(this: void): boolean;

  /**
   * Start or resume the loaded track. Returns true if the track is playing.
   *
   * @example
   * ```ts
   * if (MusicPlayer.player_status === 'Pause') MusicPlayer.play();
   * ```
   * @see {@link https://api.tabletopsimulator.com/musicplayer/#play | MusicPlayer.play}
   */
  play(this: void): boolean;

  /**
   * Load one track by URL. This leaves `playlist_index` at -1 even if the same
   * track appears in the playlist.
   *
   * @example
   * ```ts
   * MusicPlayer.setCurrentAudioclip({
   *   url: 'https://example.com/audio/market.mp3',
   *   title: 'Market',
   * });
   * ```
   * @see {@link https://api.tabletopsimulator.com/musicplayer/#setcurrentaudioclip | MusicPlayer.setCurrentAudioclip}
   */
  setCurrentAudioclip(this: void, parameters: AudioClip): boolean;

  /**
   * Replace the whole playlist. Pass an empty array to clear it.
   *
   * @example
   * ```ts
   * const tracks = MusicPlayer.getPlaylist();
   * tracks.push({ url: 'https://example.com/audio/sunset.mp3', title: 'Sunset' });
   * MusicPlayer.setPlaylist(tracks);
   * ```
   * @see {@link https://api.tabletopsimulator.com/musicplayer/#setplaylist | MusicPlayer.setPlaylist}
   */
  setPlaylist(this: void, parameters: AudioClip[]): boolean;

  /**
   * Restart the track. During the first three seconds, jump to the previous track if available.
   * Returns true if the skip succeeded.
   *
   * @example
   * ```ts
   * if (!MusicPlayer.skipBack()) print('Could not skip back.');
   * ```
   * @see {@link https://api.tabletopsimulator.com/musicplayer/#skipback | MusicPlayer.skipBack}
   */
  skipBack(this: void): boolean;

  /**
   * Advance to the next track, wrapping to the first after the last.
   * Returns true if the skip succeeded.
   *
   * @example
   * ```ts
   * MusicPlayer.shuffle = false;
   * MusicPlayer.skipForward();
   * ```
   * @see {@link https://api.tabletopsimulator.com/musicplayer/#skipforward | MusicPlayer.skipForward}
   */
  skipForward(this: void): boolean;
}

/**
 * Control the table's music and edit the playlist in the Music menu.
 * @see {@link https://api.tabletopsimulator.com/musicplayer/ | MusicPlayer}
 */
declare var MusicPlayer: MusicPlayerConstructor;

/**
 * One track in the Music menu.
 * @see {@link https://api.tabletopsimulator.com/musicplayer/#setcurrentaudioclip | Audio clip fields}
 */
type AudioClip = {
  /** Direct URL of the audio file. */
  url: string;

  /** Name players see in the Music menu. */
  title: string;
};
