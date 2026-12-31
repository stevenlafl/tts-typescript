/**
 * Reads and edits legacy XML while the game runs. Use `UI` for the screen
 * and `self.UI` for the object that owns the script. Edits leave the XML in
 * the editor intact. Keep persistent state in `onSave` and rebuild in `onLoad`.
 *
 * @see {@link https://api.tabletopsimulator.com/ui/ | XML UI}
 * @see {@link VisualUI} for UI Builder documents.
 */
interface UIConstructor {
  /**
   * True while the server loads this UI. After replacing the XML, wait for
   * `loading` to become false before reading the new elements.
   *
   * @see {@link https://api.tabletopsimulator.com/ui/#loading | UI.loading}
   */
  loading: boolean;

  /**
   * Reads one XML attribute by element ID. Check for a missing value before using it.
   *
   * @example
   * ```ts
   * const color = UI.getAttribute('round', 'color');
   * if (color !== undefined) UI.setAttribute('phase', 'color', color);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#getattribute | UI.getAttribute}
   */
  getAttribute(this: void, id: string, attribute: string): string | undefined;

  /**
   * Reads the attributes set explicitly on an element. Defaults may be absent.
   *
   * @example
   * ```ts
   * const label = self.UI.getAttributes('score');
   * log({ color: label.color, fontSize: label.fontSize });
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#getattributes | UI.getAttributes}
   */
  getAttributes(this: void, id: string): Record<string, string | undefined>;

  /**
   * Lists the custom images available to this XML UI by name and URL.
   *
   * @example
   * ```ts
   * for (const asset of UI.getCustomAssets()) log(asset.url, asset.name);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#getcustomassets | UI.getCustomAssets}
   */
  getCustomAssets(this: void): CustomAsset[];

  /**
   * Reads the text between an element's tags. For a `text` attribute, use {@link UI.getAttribute}.
   *
   * @example
   * ```ts
   * // <Text id="phase">Trading</Text>
   * const phase = UI.getValue('phase');
   * if (phase !== undefined) log(phase);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#getvalue | UI.getValue}
   */
  getValue(this: void, id: string): string | undefined;

  /**
   * Returns the current XML, including changes made since the game loaded.
   *
   * @example
   * ```ts
   * if (!self.UI.loading) log(self.UI.getXml());
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#getxml | UI.getXml}
   */
  getXml(this: void): string;

  /**
   * Returns the current XML as a tree. Each top-level element has its own array entry.
   *
   * @example
   * ```ts
   * for (const element of UI.getXmlTable()) log(element.tag);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#getxmltable | UI.getXmlTable}
   */
  getXmlTable(this: void): XMLData[];

  /**
   * Hides an element and runs its hide animation. Set `active` to false to skip the animation.
   *
   * @example
   * ```ts
   * UI.hide('turnReminder');
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#hide | UI.hide}
   */
  hide(this: void, id: string): boolean;

  /**
   * Changes one XML attribute for all players. The `visibility` attribute accepts
   * player colors separated by a pipe.
   *
   * @example
   * ```ts
   * UI.setAttribute('teamScore', 'visibility', 'Red|White');
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#setattribute | UI.setAttribute}
   */
  setAttribute(
    this: void,
    id: string,
    attribute: string,
    value: string | number | boolean
  ): boolean;

  /**
   * Updates several attributes for all players. Omitted attributes keep their values.
   *
   * @example
   * ```ts
   * self.UI.setAttributes('score', { color: '#FFD700', fontSize: 24 });
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#setattributes | UI.setAttributes}
   */
  setAttributes(this: void, id: string, data: Record<string, string | number | boolean>): boolean;

  /**
   * Replaces all classes on an element. Separate class names with spaces.
   * Attributes set directly on the element take precedence over class defaults.
   *
   * @example
   * ```ts
   * UI.setClass('turnReminder', 'large urgent');
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#setclass | UI.setClass}
   */
  setClass(this: void, id: string, names: string): boolean;

  /**
   * Replaces the entire custom image list. Pass an empty array to clear it.
   *
   * @example
   * ```ts
   * const assets = UI.getCustomAssets();
   * UI.setCustomAssets(assets.filter((asset) => asset.name !== 'oldBadge'));
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#setcustomassets | UI.setCustomAssets}
   */
  setCustomAssets(this: void, assets: CustomAsset[]): boolean;

  /**
   * Replaces the text between an element's opening and closing tags.
   *
   * @example
   * ```ts
   * UI.setValue('phase', 'Trading');
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#setvalue | UI.setValue}
   */
  setValue(this: void, id: string, value: string): boolean;

  /**
   * Replaces the XML. Omit `assets` to keep existing images. Reads can return
   * the previous XML until {@link UI.loading} becomes false.
   *
   * @example
   * ```ts
   * UI.setXml('<Text id="phase">Setup</Text>');
   * Wait.condition(() => log(UI.getValue('phase')), () => !UI.loading);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#setxml | UI.setXml}
   */
  setXml(this: void, xml: string, assets?: CustomAsset[]): boolean;

  /**
   * Rebuilds the XML UI from a tree of elements. Omit `assets` to keep existing
   * images. Wait for {@link UI.loading} to clear before reading the tree back.
   *
   * @example
   * ```ts
   * self.UI.setXmlTable([
   *   {
   *     tag: 'HorizontalLayout',
   *     children: [
   *       { tag: 'Text', value: 'Score' },
   *       { tag: 'Text', attributes: { id: 'score' }, value: '0' },
   *     ],
   *   },
   * ]);
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#setxmltable | UI.setXmlTable}
   */
  setXmlTable(this: void, data: XMLData[], assets?: CustomAsset[]): boolean;

  /**
   * Shows an element and runs its show animation. This clears an explicit
   * `visibility="false"` on the element. Inherited visibility filters still apply.
   *
   * @example
   * ```ts
   * UI.show('turnReminder');
   * ```
   * @see {@link https://api.tabletopsimulator.com/ui/#show | UI.show}
   */
  show(this: void, id: string): boolean;
}

/**
 * The screen's legacy XML UI. Use `self.UI` for an object's XML.
 * @see {@link https://api.tabletopsimulator.com/ui/#global-and-object | Global and object UI}
 */
declare var UI: UIConstructor;

/**
 * An image in an XML UI or a UI Builder document's asset library.
 * @see {@link https://api.tabletopsimulator.com/ui/#setcustomassets-custom-assets | Custom assets}
 */
type CustomAsset = {
  /** Image name. XML can refer to this name directly. */
  name: string;

  /** Direct image URL. UI Builder controls use this URL. */
  url: string;
};

/**
 * One XML element in a tree returned by {@link UI.getXmlTable}.
 * @see {@link https://api.tabletopsimulator.com/ui/#setxmltable | UI.setXmlTable}
 */
type XMLData = {
  /** XML element name, such as `Text` or `HorizontalLayout`. */
  tag: string;

  /** XML attributes, keyed by name, including the element's optional `id`. */
  attributes?: Record<string, any>;

  /** Text between the tags. Defaults to an empty string. */
  value?: string;

  /** Nested elements in XML order. */
  children?: XMLData[];
};
