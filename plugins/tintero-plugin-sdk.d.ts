/**
 * Tintero Plugin SDK — TypeScript Definitions
 *
 * Latest version: https://github.com/fnadalrod/Releases-Tintero/blob/master/plugins/tintero-plugin-sdk.d.ts
 *
 * Usage:
 *   Copy this file into your plugin's source directory (e.g. src/tintero-plugin-sdk.d.ts)
 *   TypeScript will automatically pick up the global declarations.
 */

// ─── Data Types ─────────────────────────────────────────────

declare namespace TinteroSDK {

  // ─── Manifest (plugin.json) ─────────────────────────────────

  /**
   * Every permission the host can grant. A plugin declares the ones it needs in
   * `plugin.json`; the user approves them at install time and the bridge checks them on
   * every single call. Asking for a scope you don't use costs you user trust; calling a
   * method whose scope you didn't declare fails at runtime with `SCOPE_DENIED`.
   *
   * Watch the ones that look alike: `project.write.fileContent` covers rewriting the
   * contents of an existing file or doc, while CREATING one needs `project.write.files`
   * or `project.write.docs`.
   */
  type PluginScope =
    // Project — read
    | 'project.read'
    | 'project.read.characters'
    | 'project.read.worldbuilding'
    | 'project.read.files'
    | 'project.read.fileContent'
    | 'project.read.docs'
    | 'project.read.docContent'
    | 'project.read.notes'
    | 'project.read.plotgrid'
    | 'project.read.cardboards'
    | 'project.read.images'
    | 'project.read.collections'
    | 'project.read.tags'
    | 'project.read.analytics'
    | 'project.read.timelines'
    | 'project.read.flowmaps'
    | 'project.read.templates'
    | 'project.read.snapshots'
    | 'project.read.scenes'
    | 'project.read.sources'
    | 'project.read.media'
    // Project — write
    | 'project.write.characters'
    | 'project.write.worldbuilding'
    | 'project.write.files'
    | 'project.write.fileContent'
    | 'project.write.docs'
    | 'project.write.notes'
    | 'project.write.plotgrid'
    | 'project.write.cardboards'
    | 'project.write.images'
    | 'project.write.tags'
    | 'project.write.timelines'
    | 'project.write.flowmaps'
    | 'project.write.collections'
    | 'project.write.scenes'
    | 'project.write.sources'
    | 'project.write.media'
    | 'project.write.goals'
    // File system
    | 'fs.read'
    | 'fs.write'
    | 'fs.platform'
    // Backups
    | 'backup.create'
    | 'backup.restore'
    | 'backup.list'
    // Import / export
    | 'import.file'
    | 'export.file'
    | 'import.project'
    | 'export.book'
    | 'export.project'
    // UI
    | 'ui.sidebar'
    | 'ui.notification'
    | 'ui.dialog'
    | 'ui.contextMenu'
    | 'ui.window'
    // App settings
    | 'app.settings.read'
    | 'app.settings.write'
    // Misc
    | 'debug.console'
    | 'editor.read'
    | 'editor.write'
    | 'editor.cite'
    | 'annotations.read'
    | 'annotations.write'
    | 'convert.format'
    | 'ai.summarize'
    | 'mcp.observe'
    | 'net.fetch'
    | 'media.control'
    | 'storage'
    | 'settings';

  /**
   * Scopes that grant other scopes automatically, so you don't have to declare both.
   * Mirrors the host's implicit-scope table.
   */
  type ImplicitScopeGrants = {
    'export.file': 'project.read.fileContent';
    'export.book': 'project.read.fileContent' | 'project.read.files';
    'export.project': `project.read${string}`;
    'import.file': 'project.write.fileContent';
    'import.project': 'project.write.fileContent' | 'project.write.files';
    'app.settings.write': 'app.settings.read';
    'editor.write': 'editor.read';
    'annotations.write': 'annotations.read';
    'project.write.sources': 'project.read.sources';
    'editor.cite': 'project.read.sources';
  };

  /** Legacy single-role declaration. Prefer `surfaces` + `capabilities` for new plugins. */
  type PluginType =
    | 'sidebar-panel'
    | 'app'
    | 'file-importer'
    | 'file-exporter'
    | 'project-importer'
    | 'project-exporter'
    | 'book-exporter'
    | 'tool';

  /** Where a plugin presents itself. A plugin may run on several at once. */
  type PluginSurface = 'sidebar' | 'app' | 'background' | 'dialog';

  /** What a plugin contributes to the app. */
  type PluginCapability =
    | 'file-import'
    | 'file-export'
    | 'project-import'
    | 'project-export'
    | 'book-export';

  type PluginSettingType = 'string' | 'number' | 'boolean' | 'select';

  /** One field of the settings form Tintero renders for your plugin. */
  interface PluginSettingDefinition {
    type: PluginSettingType;
    label: string;
    description?: string;
    required?: boolean;
    /** Masked in the settings UI. */
    secret?: boolean;
    default?: any;
    min?: number;
    max?: number;
    /** Choices for `type: 'select'`. */
    options?: string[];
  }

  interface PluginManifestAuthor {
    name: string;
    url?: string;
  }

  interface PluginManifestSidebarUI {
    /** HTML file rendered inside the panel, relative to the plugin root. */
    panel?: string;
    label: string;
    tooltip?: string;
    width?: number;
  }

  interface PluginManifestUI {
    sidebar?: PluginManifestSidebarUI;
    /** Reserved: the path is checked at install time, but Tintero does not show it yet. */
    settings?: string;
    dialog?: string;
  }

  interface PluginManifestImport {
    extensions: string[];
    formatName: string;
    formatDescription?: string;
  }

  interface PluginManifestExport {
    formatName: string;
    extension: string;
    mimeType?: string;
    formatDescription?: string;
  }

  interface PluginManifestNetwork {
    /**
     * Hosts `tintero.net.fetch` may reach. Exact hosts ("api.example.com") and
     * leading-wildcard subdomains ("*.example.com"); a bare "*" is rejected at install.
     * Redirects are NOT followed — the allow-list is checked on the URL you request.
     */
    domains: string[];
  }

  /**
   * The shape of your `plugin.json`.
   *
   * Type it in your own project to catch mistakes before packaging:
   * ```ts
   * const manifest: TinteroSDK.PluginManifest = require('./plugin.json');
   * ```
   */
  interface PluginManifest {
    /**
     * Reverse-DNS style id, e.g. "com.yourname.my-plugin". Lowercase letters, digits,
     * dots and hyphens; must start and end with a letter or digit. Doubles as the name of
     * the plugin's directory and its storage bucket, so it has to be unique.
     */
    id: string;
    name: string;
    /** Semver (`1.2.0`). The store only offers an update when the listed version is greater. */
    version: string;
    description: string;
    author: PluginManifestAuthor;
    license?: string;
    /** Semver. Enforced: an older Tintero rejects the install/update and tells the user why. */
    minTinteroVersion?: string;
    type: PluginType;
    /** Explicit contributions. When omitted, both are derived from `type`. */
    surfaces?: PluginSurface[];
    capabilities?: PluginCapability[];
    /** Entry point JS, relative to the plugin root (e.g. "plugin.js"). A sibling
     *  ".css" with the same base name is injected automatically if present. */
    main: string;
    /** SVG icon, relative to the plugin root. PNG/JPG are not installed. */
    icon?: string;
    /** Suggested launch shortcut, e.g. "Ctrl+Shift+W". The user can override it. */
    shortcut?: string;
    scopes: PluginScope[];
    ui?: PluginManifestUI;
    settings?: {
      schema: Record<string, PluginSettingDefinition>;
    };
    import?: PluginManifestImport;
    export?: PluginManifestExport;
    /** Required when `scopes` includes 'net.fetch'. */
    network?: PluginManifestNetwork;
  }

  // ─── Errors ─────────────────────────────────────────────────

  /**
   * Codes the host attaches to a rejected API call. They also appear inside the rejected
   * promise's `message`, which is what you can match on:
   *
   * ```js
   * try { await tintero.project.getCharacters(); }
   * catch (err) { if (err.message.includes('SCOPE_DENIED')) { ... } }
   * ```
   */
  type PluginErrorCode =
    /** The plugin's approved scopes don't cover this method. */
    | 'SCOPE_DENIED'
    /** More than 100 API calls in one second. */
    | 'RATE_LIMITED'
    /** Call arguments exceeded 5 MB. */
    | 'PAYLOAD_TOO_LARGE'
    /** `net.fetch` target is outside `network.domains`, or the request was rejected. */
    | 'NETWORK_DENIED'
    | 'UNKNOWN';

  // ─── Data Types ─────────────────────────────────────────────

  interface ProjectMetadata {
    id: string;
    name: string;
    description: string | null;
    createdAt: number;
    lastModified: number;
    path: string;
  }

  interface CharacterWorldbuilding {
    species?: string[];
    factions?: string[];
    occupations?: string[];
    locations?: string[];
    religions?: string[];
    magicSystems?: string[];
    languages?: string[];
    technologies?: string[];
    groupMember?: string[];
    groupLeader?: string[];
    groupFounder?: string[];
    groupExMember?: string[];
    groupExLeader?: string[];
    deityFollower?: string[];
    deityChampion?: string[];
    deityClergy?: string[];
    deityEnemy?: string[];
    deityBlessed?: string[];
    deityCursed?: string[];
    deityExFollower?: string[];
    creatureTamed?: string[];
    creatureHunted?: string[];
    creatureProtected?: string[];
    creatureEncountered?: string[];
    creatureCompanion?: string[];
    creatureFamiliar?: string[];
    itemOwner?: string[];
    itemCreator?: string[];
    itemDiscovered?: string[];
    itemGuardian?: string[];
    itemExOwner?: string[];
    itemSeeker?: string[];
    eventParticipant?: string[];
    eventKeyFigure?: string[];
    eventCausedBy?: string[];
    eventWitness?: string[];
    eventVictim?: string[];
    eventHero?: string[];
  }

  interface CharacterVariant {
    id: string;
    name: string;
    description?: string;
    position?: number;
    /** Partial overrides of character fields for this variant. */
    overrides: Record<string, any>;
    createdAt: number;
    updatedAt?: number;
  }

  interface Character {
    id: string;
    name: string;
    firstName?: string;
    lastName?: string;
    pronouns?: string[];
    aka?: string[];
    physicalDescription?: string;
    psychologicalDescription?: string;
    portrait?: string;
    landscape?: string;
    color?: string;
    gender?: string;
    age?: string;
    birthdate?: string;
    birthplace?: string;
    traits?: string[];
    goals?: string[];
    fears?: string[];
    backstory?: string;
    notes?: string;
    tags?: string[];
    createdAt: number;
    updatedAt?: number;
    relationships?: Relationship[];
    variants?: CharacterVariant[];
    worldbuilding?: CharacterWorldbuilding;
  }

  interface Relationship {
    characterId: string;
    type: string;
    description?: string;
    isBidirectional?: boolean;
    inverseType?: string;
    /** Stable key of the tie ('parent', 'union', 'friend', 'custom'…). Takes precedence over `type`. */
    kind?: string;
    /** Shared by the two mirror rows of a two-way tie. */
    pairId?: string;
    /** A label the writer typed to replace the one that comes from `kind`. */
    label?: string;
    /** Facts of the tie, the same on both mirror rows: lineage, sibling, union, knowledge, since, until. */
    facts?: Record<string, string>;
  }

  /**
   * A tie to create or change with `project.setCharacterRelationship`. What you leave out stays; an
   * empty string clears `label` or `description`, and an empty fact clears that fact.
   */
  interface RelationshipInput {
    /** The character on the other end. */
    otherCharacterId: string;
    /** What the OTHER character is to this one: 'parent' means the other is this one's parent. */
    kind: string;
    /** The tie to change, from `relationships[].pairId`. Without it, the tie with the same other and kind is changed, or a new one is made. */
    pairId?: string;
    /** For kind 'custom': what the other is to this one, in the writer's words. */
    customType?: string;
    /** For kind 'custom': what this one is to the other. */
    customInverseType?: string;
    label?: string;
    description?: string;
    /** Default true: the other character gets the mirror row with the inverse kind. */
    isBidirectional?: boolean;
    /** lineage, sibling and union only where the kind takes them; knowledge, since and until anywhere. */
    facts?: Record<string, string>;
  }

  interface RelationshipResult {
    characterId: string;
    relationship: Relationship;
    created: boolean;
    /** Whether the other character now holds the mirror row. */
    mirrored: boolean;
  }

  /** Fields of a variant. `overrides` holds the character fields the variant changes; on update they are merged and `null` removes one. */
  interface CharacterVariantInput {
    name?: string;
    description?: string;
    overrides?: Record<string, unknown>;
  }

  /** One conflict of a character. `kind`: 'inner', 'character', 'society', 'nature', 'supernatural', 'technology' or 'fate'. */
  interface CharacterConflict {
    id: string;
    kind?: string;
    summary: string;
    opponentCharacterId?: string;
    opponentElementId?: string;
    origin?: string;
    stakes?: string;
    /** A beat of this character's arc where it gets resolved. */
    resolvedInBeatId?: string;
  }

  /**
   * The craft fields of a character sheet. `role` and `archetype` are KEYS ('protagonist'…, 'hero'…).
   * `personalityAxes[].value` goes from -100 to 100; a `custom` axis carries its own pole labels.
   * Arc beats point at chapters by `fileId`; `imageIds` are images of the project attached to the sheet.
   */
  interface CharacterCraft {
    characterId: string;
    role?: string;
    archetype?: string;
    motivation?: string;
    voice?: string;
    sexualOrientation?: string;
    catchphrases: string[];
    personalityTraits: string[];
    conflicts: CharacterConflict[];
    stats: { name: string; value: number; max?: number }[];
    personalityAxes: { systemId: string; axisId: string; value: number; negativeLabel?: string; positiveLabel?: string; negativeEmoji?: string; positiveEmoji?: string }[];
    arc: { want?: string; need?: string; lie?: string; wound?: string; beats: { id: string; title: string; description?: string; fileId?: string }[] };
    imageIds: string[];
  }

  /** Changes to the craft fields: what is absent stays, `null` clears; lists (and `arc.beats`) are sent whole. */
  type CharacterCraftChanges = Partial<{ [K in Exclude<keyof CharacterCraft, 'characterId' | 'arc'>]: CharacterCraft[K] | null }>
    & { arc?: Partial<CharacterCraft['arc']> | null };

  /** Known worldbuilding element types. Plugins may encounter other custom types. */
  type WorldbuildingType =
    | 'species'
    | 'faction'
    | 'occupation'
    | 'location'
    | 'religion'
    | 'magic-system'
    | 'technology'
    | 'language'
    | 'event'
    | 'creature'
    | 'item'
    | 'group'
    | 'deity'
    | 'custom';

  interface WorldbuildingElement {
    id: string;
    name: string;
    /** One of the known WorldbuildingType values, or a custom string. */
    type: WorldbuildingType | string;
    description?: string;
    /** Reference to the element's portrait image (fileName or relativePath). Resolve with `tintero.project.getImageData()`. */
    portrait?: string;
    /** Reference to the element's landscape/banner image (fileName or relativePath). Resolve with `tintero.project.getImageData()`. */
    landscape?: string;
    isFavorite?: boolean;
    tags?: string[];
    color?: string;
    createdAt: number;
    updatedAt?: number;
    notes?: string;
    extraFields?: { id: string; label: string; type: 'text' | 'textarea'; value: string }[];
    /** Values of the template and genre fields, by field id (`builtin:<id>` for the genre ones). */
    customFields?: Record<string, any>;
    /** Images of the project attached to the sheet. */
    imageIds?: string[];
  }

  /** Writing mode for files and documents. */
  type WritingMode = 'prose' | 'screenplay' | 'theatre';

  interface FileMetadata {
    id: string;
    name: string;
    title?: string;
    location: string;
    treePath?: string;
    order?: number | null;
    status?: string | null;
    createdAt: number;
    lastModified: number;
    hash?: string;
    links?: string[];
    color?: string;
    customIcon?: string;
    wordNumber?: number;
    keywords?: string[];
    customMetadata?: Record<string, string>;
    writingMode?: WritingMode;
  }

  interface DocMetadata {
    id: string;
    name: string;
    title: string;
    location: string;
    treePath: string;
    createdAt: number;
    lastModified: number;
    links?: string[];
    color?: string;
    customIcon?: string;
    wordNumber?: number;
    keywords?: string[];
    customMetadata?: Record<string, string>;
    writingMode?: WritingMode;
    /** What it is by its CONTENT: `practiceTest` if it holds a top-level practice test block, otherwise `document`. */
    kind?: DocKind;
  }

  /** What a document is by its content. */
  type DocKind = 'practiceTest' | 'document';

  /** Filter for `project.getDocs`: without `kind`, every document. */
  interface DocListOptions {
    kind?: DocKind;
  }

  interface Note {
    id: string;
    fileId: string | null;
    type: string;
    location: string;
    textAssociated: string | null;
    content?: string;
  }

  interface PlotGridColumn {
    id: string;
    name: string;
    position: number;
  }

  interface PlotGridCell {
    id: string;
    type: string;
    columnId: string;
    rowIndex: number;
    referenceId?: string;
    content?: string;
    color?: string;
  }

  interface PlotGrid {
    id: string;
    name: string;
    columns: PlotGridColumn[];
    rowCount: number;
    cells: PlotGridCell[];
    createdAt: number;
    lastModified: number;
  }

  interface CardboardCell {
    id: string;
    type: string;
    position: { row: number; col: number };
    referenceId?: string;
    content?: string;
    /** For image cells: reference to the image (fileName or relativePath). Resolve with `tintero.project.getImageData()`. */
    imageUrl?: string;
    color?: string;
    checked?: boolean;
    title?: string;
  }

  interface CardboardGrid {
    id: string;
    name: string;
    rows: number;
    cols: number;
    cells: CardboardCell[];
    createdAt: number;
    lastModified: number;
  }

  /**
   * A grouping of chapters (`file`) and documents (`doc`) that cuts across the folder tree. An entry
   * can be in several collections and never moves in the tree.
   */
  interface Collection {
    id: string;
    name: string;
    /**
     * Its members, in the order the writer arranged them. In a smart collection the members come
     * from `smartFilters` instead.
     */
    items: { id: string; type: string }[];
    /** Theme color as `#rrggbb`; absent for the default accent. */
    color?: string;
    /** An emoji shown instead of the bookmark; absent for the default. */
    icon?: string;
    /** What the writer wants to remember about the collection. */
    description?: string;
    /** The saved advanced search that makes this a SMART collection; absent if the members are picked by hand. */
    smartFilters?: CollectionSmartFilter[];
  }

  /** One condition of a smart collection's saved search. */
  interface CollectionSmartFilter {
    id: string;
    /** `keyword`, `character`, `status`, `date`, `color`, `scene`, `worldbuilding`, `collection`, `customMetadata` or `content`. */
    type: string;
    operator: string;
    value: string | string[] | number | { start: number; end: number } | null;
    field?: string;
    logic: 'AND' | 'OR';
  }

  interface ImageInfo {
    id: string;
    title: string;
    fileName: string;
    relativePath: string;
    size: number;
    mimeType: string;
    width?: number;
    height?: number;
    /** Creation timestamp in epoch milliseconds. */
    createdAt?: number;
  }

  interface WritingGoal {
    id: string;
    /** "words" | "chapters" | "chaptersCreated" | "characters" | "worldbuilding" | "streak" | "minutes" */
    type: string;
    /** "daily" | "weekly" | "monthly" | "total" */
    cadence: string;
    target: number;
    title?: string;
    createdAt: number;
    /** Soft-delete marker; archived goals are kept for sync merges. */
    archivedAt?: number | null;
  }

  /** A new writing goal. `cadence` defaults to the first one that makes sense for `type`. */
  interface WritingGoalInput {
    type: 'words' | 'chapters' | 'chaptersCreated' | 'characters' | 'worldbuilding' | 'streak' | 'minutes';
    cadence?: 'daily' | 'weekly' | 'monthly' | 'total';
    /** Greater than 0. */
    target: number;
    title?: string;
  }

  /** Changes to a writing goal. What you leave out stays; an empty or null title removes it. */
  interface WritingGoalChanges {
    target?: number;
    title?: string | null;
  }

  type MediaKind = 'audio' | 'pdf';

  /** Metadata of an audio file or a PDF of the project. Never its bytes. */
  interface MediaAsset {
    id: string;
    kind: MediaKind;
    title: string;
    fileName: string;
    size: number;
    mimeType: string;
    /** Epoch ms. */
    createdAt?: number;
    /** Its place in the file tree; absent when it sits in the fixed Audio or PDFs folder. */
    treePath?: string;
    /** Audio only: length, language, voice, origin ('native' | 'api' | 'import'), source doc and clips of a pack. */
    durationMs?: number;
    lang?: string;
    voice?: string;
    origin?: string;
    sourceDocId?: string;
    clipCount?: number;
    /** PDF only: page count, once the PDF has been opened. */
    pageCount?: number;
  }

  interface WordCountLog {
    /** Start-of-day epoch ms for the logged day. */
    dayTimestamp: number;
    count: number;
    objective: number;
  }

  interface WritingMinutesLog {
    /** Start-of-day epoch ms for the logged day. */
    dayTimestamp: number;
    minutes: number;
  }

  interface TimelineNote {
    id: string;
    text: string;
    color: string;
    position: number;
  }

  interface TimelineBlock {
    id: string;
    fileId: string;
    sceneId?: string;
    childTimelineId?: string;
    startCol: number;
    spanCols: number;
    color?: string;
    /** Linked project character id. */
    characterId?: string;
    /** Linked project worldbuilding element id. */
    worldbuildingId?: string;
  }

  interface TimelineLane {
    id: string;
    name: string;
    collapsed: boolean;
    customHeight?: number;
    blocks: TimelineBlock[];
    notes: TimelineNote[];
    milestones: TimelineNote[];
  }

  interface Timeline {
    id: string;
    name: string;
    parentId?: string;
    lanes: TimelineLane[];
    unassignedNotes: TimelineNote[];
    customWidth?: number;
    createdAt: number;
    lastModified: number;
  }

  interface FlowMapTodo {
    id: string;
    text: string;
    done: boolean;
  }

  interface FlowMapNode {
    id: string;
    label: string;
    x: number;
    y: number;
    /**
     * "circle" | "square" | "rounded" | "diamond" | "document" | "todo-list" | "simple-list"
     * | "note" | "character" | "worldbuilding" | custom string
     */
    type: string;
    color: string;
    /** Small heading the writer typed above the node's text ("DECISION", "ACT II"). */
    title?: string;
    /** Padding inside the node, in pixels, when the writer set it by hand. */
    padding?: number;
    extendedText?: string;
    noteColor?: string;
    /** Linked project document fileId. */
    linkedDocument?: string;
    /** Linked project character id. */
    linkedCharacterId?: string;
    /** Linked project worldbuilding element id. */
    linkedWorldbuildingId?: string;
    todoList?: FlowMapTodo[];
    width?: number;
    height?: number;
    customData?: any;
  }

  interface FlowMapConnection {
    id: string;
    fromNodeId: string;
    toNodeId: string;
    /** "simple" | "bidirectional" | "unidirectional-forward" | "unidirectional-backward" | "dotted" */
    arrowType: string;
    label?: string;
    startEdgePosition?: number;
    endEdgePosition?: number;
    color?: string;
  }

  interface FlowMap {
    id: string;
    name: string;
    nodes: FlowMapNode[];
    connections: FlowMapConnection[];
    createdAt: number;
    lastModified: number;
  }

  /**
   * What `project.updateFlowMap()` replaces. Nodes and connections go together: a flow map travels
   * to sync as one whole entity, so there is no cheaper node-by-node write.
   */
  interface FlowMapUpdate {
    nodes: FlowMapNode[];
    connections: FlowMapConnection[];
  }

  interface CustomFieldDef {
    id: string;
    name: string;
    label: string;
    /** "text" | "textarea" | "number" | "date" | "checkbox" | "select" | "multiselect" | "relationship" */
    type: string;
    placeholder?: string;
    description?: string;
    defaultValue?: any;
    order?: number;
    /** The choices of a "select" or "multiselect", in the order shown. */
    options?: string[];
    /**
     * The text the writer sees for each choice, by choice id, in the app language. Only the genre
     * fields (`builtin:*`) have it: their `options` are ids (what is stored), not text.
     */
    optionLabels?: Record<string, string>;
    /** Rules the value is checked against: required, minLength, maxLength, pattern. */
    validation?: { required?: boolean; minLength?: number; maxLength?: number; pattern?: string };
    /** For a "relationship": the kinds it may point at ("character", a built-in type or a template id) and whether it takes many. */
    relationshipConfig?: { allowedTypes: string[]; multiple?: boolean };
    /** Shown only while the field `fieldId` holds one of `values` (empty: any value). Absent: always shown. */
    visibleWhen?: { fieldId: string; values: string[] };
    /** The tab of the element's card the field goes in, by name. Absent: the first tab. */
    section?: string;
  }

  /** A setting genre (cyberpunk, space opera…) the writer can pick for the project; `label` is in the app language. */
  interface SettingGenre {
    id: string;
    label: string;
    /** The family it belongs to (`science-fiction` for `cyberpunk`). Absent: it is a family. */
    parentId?: string;
  }

  /** The setting genres of the open project and every genre that can be picked. */
  interface SettingGenres {
    /** Ids of the picked genres. Empty: none picked, and the project shows everything. */
    selected: string[];
    available: SettingGenre[];
  }

  /** What `setSettingGenres` did: `applied` is the list now saved, `unknown` the ids it refused. */
  interface SetSettingGenresResult {
    applied: string[];
    unknown: string[];
  }

  interface CustomWorldbuildingTemplate {
    id: string;
    name: string;
    description?: string;
    icon: string;
    color: string;
    fields: CustomFieldDef[];
    createdAt: number;
    updatedAt: number;
    archived?: boolean;
    tags?: string[];
    version?: number;
    /** The built-in kind (`location`, `deity`…) this template adds fields to, instead of being a kind of its own. */
    extendsType?: string;
  }

  /**
   * A field as `createWorldbuildingTemplate`/`updateWorldbuildingTemplate` take it. Pass the `id` of a
   * saved field to keep it (and its data): only what you send changes. A new field may bring its own id
   * so another one can name it in `visibleWhen`; without one it gets a fresh id.
   */
  interface CustomFieldInput {
    id?: string;
    label: string;
    type: 'text' | 'textarea' | 'number' | 'date' | 'checkbox' | 'select' | 'multiselect' | 'relationship';
    name?: string;
    placeholder?: string;
    description?: string;
    defaultValue?: any;
    /** Required for "select" and "multiselect". */
    options?: string[];
    validation?: { required?: boolean; minLength?: number; maxLength?: number; pattern?: string };
    /** Required for "relationship": built-in types, "character" or template ids. */
    relationshipConfig?: { allowedTypes: string[]; multiple?: boolean };
    /** An empty `fieldId` removes the condition. */
    visibleWhen?: { fieldId: string; values: string[] };
    section?: string;
  }

  /** A new kind of worldbuilding element, or (`extendsType`) extra fields for a built-in kind. */
  interface WorldbuildingTemplateInput {
    /** Required unless `extendsType` is given; two letters at least, not taken by another template. */
    name?: string;
    description?: string;
    /** A CSS colour. */
    color?: string;
    extendsType?: string;
    fields?: CustomFieldInput[];
  }

  /** What to change in a template. `fields` is the WHOLE new list, in order. */
  interface WorldbuildingTemplateChanges {
    name?: string;
    description?: string;
    color?: string;
    fields?: CustomFieldInput[];
    /** Without it, removing or retyping a field that holds data is refused. */
    allowDataLoss?: boolean;
    /** Archive (hidden from "new element", its elements keep their labels) or bring back. */
    archived?: boolean;
  }

  interface TemplateDeletion {
    templateId: string;
    deleted: true;
    /** Elements of that kind that remain, now without their template. */
    elementsLeft: number;
  }

  interface FileSnapshot {
    id: string;
    location: string;
    name: string;
    createdAt: number;
    writingMode?: WritingMode;
  }

  interface Scene {
    id: string;
    name?: string;
    povCharacterId: string | null;
    charactersInScene?: string[] | null;
    objectsInScene?: string[] | null;
    /** "main_continuity" | "flashback" | "dream" | "vision" | "memory" | "prologue" | "epilogue" | "interlude" | "montage" */
    type: string;
    locationId: string | null;
    createdAt: number;
    updatedAt: number;
    startOffset?: number;
    endOffset?: number;
    notes?: string;
  }

  interface BackupEntry {
    id: string;
    /**
     * Internal folder identifier. Since 0.10.x it equals `id` for new backups; it is NOT the text
     * passed to `backup.create()` (that goes to `label`). Look backups up by `id`, not by `name`.
     */
    name: string;
    /** User-visible label (the `name` given to `backup.create()`). Absent on older or unlabeled backups. */
    label?: string;
    timestamp: number;
    observations?: string;
    type: 'automatic' | 'manual';
  }

  // ─── Write input types ────────────────────────────────────

  /** A marked moment on a timeline: a turning point, a climax. Drawn across every lane. */
  interface TimelineMilestone {
    id: string;
    text: string;
    color: string;
    /** The column it sits at. */
    position: number;
  }

  /** A named stretch of a timeline's axis: an act, a part, a season. */
  interface TimelineSegment {
    id: string;
    name: string;
    startCol: number;
    spanCols: number;
    color?: string;
  }

  /**
   * A block to put on a timeline lane. The id is assigned by Tintero, not by you.
   * `kind: 'document'` (the default) needs `fileId`; `kind: 'event'` needs `eventId`, the id of a
   * worldbuilding element of type event.
   */
  interface TimelineBlockInput {
    kind?: 'document' | 'event';
    fileId?: string;
    sceneId?: string;
    eventId?: string;
    /** Column the block starts at. Defaults to 0. */
    startCol?: number;
    /** How many columns it covers. Defaults to 1. */
    spanCols?: number;
    color?: string;
    characterId?: string;
    worldbuildingId?: string;
  }

  /** A node to add to a flow map. The id is assigned by Tintero. */
  interface FlowMapNodeInput {
    label: string;
    /** Canvas position in pixels. Both default to 0, which stacks nodes on top of each other. */
    x?: number;
    y?: number;
    /** Shape. Defaults to "rounded". */
    type?: string;
    color?: string;
    title?: string;
    extendedText?: string;
    linkedDocument?: string;
    linkedCharacterId?: string;
    linkedWorldbuildingId?: string;
  }

  /** An arrow to add to a flow map. Both node ids must already exist. */
  interface FlowMapConnectionInput {
    fromNodeId: string;
    toNodeId: string;
    /** Defaults to "unidirectional-forward". */
    arrowType?: string;
    label?: string;
    color?: string;
  }

  /** Fields of a timeline block that `structure.updateTimelineBlock` can change. */
  interface TimelineBlockUpdate {
    laneId?: string;
    startCol?: number;
    spanCols?: number;
    color?: string;
    characterId?: string;
    worldbuildingId?: string;
  }

  /** Fields of a flow map node that `structure.updateFlowMapNode` can change. */
  interface FlowMapNodeUpdate {
    label?: string;
    x?: number;
    y?: number;
    type?: 'circle' | 'square' | 'rounded' | 'document' | 'todo-list' | 'simple-list' | 'diamond';
    color?: string;
    title?: string;
    extendedText?: string;
    linkedDocument?: string;
    linkedCharacterId?: string;
    linkedWorldbuildingId?: string;
  }

  /** Fields of a flow map arrow that `structure.updateFlowMapConnection` can change. */
  interface FlowMapConnectionUpdate {
    label?: string;
    arrowType?: 'simple' | 'bidirectional' | 'unidirectional-forward' | 'unidirectional-backward' | 'dotted';
    color?: string;
    fromNodeId?: string;
    toNodeId?: string;
  }

  /** A scene to create inside a chapter. The id and the timestamps are assigned by Tintero. */
  interface SceneInput {
    name?: string;
    povCharacterId?: string | null;
    /** Defaults to "scene". See Scene.type for the values. */
    type?: string;
    locationId?: string | null;
    charactersInScene?: string[] | null;
    objectsInScene?: string[] | null;
    notes?: string;
  }

  interface CharacterInput {
    name: string;
    firstName?: string;
    lastName?: string;
    pronouns?: string[];
    aka?: string[];
    physicalDescription?: string;
    psychologicalDescription?: string;
    /** Reference to the character's portrait image (fileName or relativePath). */
    portrait?: string;
    /** Reference to the character's landscape/banner image (fileName or relativePath). */
    landscape?: string;
    color?: string;
    gender?: string;
    age?: string;
    birthdate?: string;
    birthplace?: string;
    traits?: string[];
    goals?: string[];
    fears?: string[];
    backstory?: string;
    notes?: string;
    tags?: string[];
  }

  interface WorldbuildingInput {
    name: string;
    type: string;
    description?: string;
    tags?: string[];
    color?: string;
    notes?: string;
    /**
     * Values of the template and genre fields, by field id (`builtin:<id>` for the genre ones). On an
     * update they are added to the stored ones, and `null` removes a field's value.
     */
    customFields?: Record<string, any>;
  }

  interface NoteInput {
    location: string;
    type?: string;
    fileId?: string;
    textAssociated?: string;
    content?: string;
  }

  interface FileInput {
    /** File name (required). */
    name: string;
    /** Id of the folder to put it in (from `getFolders()`). Preferred over `treePath`; absent, the root. */
    parentId?: string;
    /**
     * FULL tree path of the new file, its own name included (e.g. "Unit 1/Chapter 1"). The parent must
     * exist or the call throws. A "/" inside the name is stored as "∕" in the path; the name keeps it.
     */
    treePath?: string;
    /** Writing mode: 'prose' | 'screenplay' | 'theatre'. Defaults to 'prose'. */
    writingMode?: WritingMode;
    /** Optional initial HTML content. */
    content?: string;
    /** Color tag. */
    color?: string;
    /** Custom emoji icon. */
    customIcon?: string;
    /** Keywords/tags. */
    keywords?: string[];
    /** Free-form metadata. */
    customMetadata?: Record<string, string>;
    /** Workflow status (e.g. "draft", "review"). */
    status?: string;
  }

  interface FileMetaUpdate {
    name?: string;
    title?: string;
    color?: string;
    customIcon?: string;
    keywords?: string[];
    customMetadata?: Record<string, string>;
    writingMode?: WritingMode;
    status?: string;
    order?: number;
    /** FULL new tree path, its own name included; moves the file and everything under it. */
    treePath?: string;
    /** Moves the file into this folder (`null`: the root). Wins over `treePath`. */
    parentId?: string | null;
  }

  interface DocInput {
    /** Document name (required). */
    name: string;
    /** Id of the folder, chapter or document to put it in. Preferred over `treePath`; absent, the root. */
    parentId?: string;
    /** FULL tree path of the new document, its own name included. Same rules as `FileInput.treePath`. */
    treePath?: string;
    /** Writing mode. Defaults to 'prose'. */
    writingMode?: WritingMode;
    /** Optional initial HTML content. */
    content?: string;
    /** Color tag. */
    color?: string;
    /** Custom emoji icon. */
    customIcon?: string;
    /** Keywords/tags. */
    keywords?: string[];
    /** Free-form metadata. */
    customMetadata?: Record<string, string>;
  }

  interface DocMetaUpdate {
    name?: string;
    title?: string;
    color?: string;
    customIcon?: string;
    keywords?: string[];
    customMetadata?: Record<string, string>;
    writingMode?: WritingMode;
    /** FULL new tree path, its own name included; moves the document and everything under it. */
    treePath?: string;
    /** Moves the document under this folder, chapter or document (`null`: the root). Wins over `treePath`. */
    parentId?: string | null;
  }

  interface FolderInfo {
    id: string;
    title: string;
    treePath: string;
    color?: string;
    customIcon?: string;
  }

  interface FolderInput {
    /** Folder name (required). A "/" in it is kept in the name and stored as "∕" in its path. */
    name: string;
    /** Id of the folder to create it in; absent or null, the root. Only folders can hold folders. */
    parentId?: string | null;
    color?: string;
    customIcon?: string;
  }

  /** What the tree can move by id: a chapter (`file`), a document (`doc`), a folder, an image, an audio or a PDF. */
  type TreeItemKind = 'file' | 'doc' | 'folder' | 'image' | 'audio' | 'pdf';

  interface MoveItemInput {
    id: string;
    kind: TreeItemKind;
    /** Folder, chapter or document to move it under; `null` for the root. */
    parentId: string | null;
  }

  interface MoveItemResult {
    id: string;
    kind: TreeItemKind;
    /** The tree path the item was saved with. */
    treePath: string;
  }

  interface DeleteItemsInput {
    /** Ids to delete. Each one takes everything under it with it. */
    ids: string[];
  }

  /** Changes to a folder. What is left out stays as it was. */
  interface FolderUpdate {
    id: string;
    /** New name; a "/" in it is kept in the name and stored as "∕" in its path. */
    name?: string;
    color?: string;
    customIcon?: string;
  }

  /** Where a scene goes: another chapter, a slot among its chapter's scenes, or both (chapter first). */
  interface SceneMove {
    toFileId?: string;
    /** 0 is the first scene of the chapter. */
    position?: number;
  }

  interface SceneMoveResult {
    sceneId: string;
    /** The chapter that owns the scene now. */
    fileId?: string;
    moved: boolean;
  }

  interface BackupUpdate {
    label?: string;
    observations?: string;
  }

  /** How a chapter sits in the book. What is left out stays as it was. */
  interface ChapterBookSettings {
    /** A book role (`prologue`, `epilogue`, `part`, `appendix`…); `null` makes it an ordinary chapter. */
    bookRole?: string | null;
    /** True puts it at the end of the reading order; false takes it out (it is not deleted). */
    inReadingOrder?: boolean;
  }

  interface ChapterBookResult {
    fileId: string;
    bookRole: string | null;
    inReadingOrder: boolean;
    /** Its place in the reading order, or null when it is out of it. */
    order: number | null;
  }

  /** The copy made by `duplicateFile`: a sibling of the original, with its text. */
  interface DuplicatedFile {
    id: string;
    title: string;
    treePath: string;
  }

  /** Changes to the project card. What is left out stays as it was. */
  interface ProjectInfoUpdate {
    name?: string;
    /** Empty or null removes it. */
    description?: string | null;
    /** Id of an image of the project; null removes the cover. */
    coverImageId?: string | null;
  }

  interface ProjectInfo {
    name: string;
    description: string | null;
    coverImageId: string | null;
  }

  /** In a chapter, right before the `occurrence`-th `beforeText` (1 by default), or at its start without it. */
  interface BookmarkAnchor {
    fileId: string;
    beforeText?: string;
    occurrence?: number;
  }

  interface BookmarkInput extends BookmarkAnchor {
    label?: string;
    /** Quick access slot, 0 to 9. A bookmark that held it loses it. */
    number?: number | null;
  }

  interface BookmarkUpdate {
    /** Empty removes it. */
    label?: string;
    /** Quick access slot, 0 to 9, or null to free it. */
    number?: number | null;
    /** Moves the anchor out of the text it was in and into this place. */
    moveTo?: BookmarkAnchor;
  }

  interface Bookmark {
    id: string;
    fileId: string;
    fileTitle?: string;
    label?: string;
    number?: number;
    /** True when its anchor was not found in the chapter text the last time it was saved. */
    unresolved: boolean;
  }

  interface BackupFileRestoreResult {
    backupId: string;
    id: string;
    kind: 'file' | 'doc';
  }

  interface CardboardNoteChanges {
    title?: string;
    content?: string;
    color?: string;
    checked?: boolean;
  }

  interface DeleteItemsResult {
    /** Every id that is gone, descendants included. A child its parent already took is here, not in `notFound`. */
    deleted: string[];
    notFound: string[];
    /** Ids left untouched, and why (e.g. the document of a character sheet, or an id of the other kind). */
    refused: { id: string; reason: string }[];
  }

  /** One multiple-choice question, as written by the caller (same shape as the ```practice-test Markdown block). */
  interface PracticeTestQuestionInput {
    question: string;
    /** Exactly 4 distinct options, up to 160 characters each, without "A)" prefixes. */
    options: string[];
    /** Letter of the correct option ("A".."D") or its exact text. Numbers are refused (ambiguous). */
    answer: string;
    explanation?: string;
    /** Literal passage of the source chapter. If it is not there, it is emptied and the question stays. */
    quote?: string;
  }

  interface PracticeTestInput {
    name: string;
    /** Chapter or document the test comes from: quotes are checked against its whole text. */
    sourceFileId?: string | null;
    /** Folder, chapter or document to create it in; absent or null, the root. */
    parentId?: string | null;
    /** Title shown on the test; defaults to `name`. */
    title?: string;
    /** At least 3 valid questions, or nothing is saved. */
    questions: PracticeTestQuestionInput[];
    /** Shuffle the options when saving. Default `true`. */
    shuffle?: boolean;
  }

  interface PracticeTestUpdate {
    /** A document that already is a practice test. */
    docId: string;
    title?: string;
    /** Defaults to the current source. */
    sourceFileId?: string | null;
    questions: PracticeTestQuestionInput[];
    shuffle?: boolean;
  }

  interface PracticeTestResult {
    id: string;
    name: string;
    treePath: string;
    kept: number;
    /** Questions not accepted: their position in `questions` (from 0) and why. */
    dropped: { index: number; reason: string }[];
    /** Positions (from 0) of the questions whose quote was emptied because it is not in the source. */
    quotesCleared: number[];
  }

  /** The chapter (`fileId`) or document (`docId`) to put a flow map in. Give one of them. */
  interface FlowMapTarget {
    fileId?: string;
    docId?: string;
  }

  // ─── Application Settings types ──────────────────────────

  interface GeneralSettings {
    languageIsoCode: string;
    selectedTheme: string;
    sidebarLength: number;
    editorZoom: number;
    spellCheckLanguage: string;
    dateFormat: string;
    timeFormat: string;
    autoDetectLanguage: boolean;
    fontSize: number | null;
    distractionFreeMode: boolean;
    highlightCurrentLine: boolean;
    showWordCount: boolean;
    useDialogWhenCreatingFiles: boolean;
    appMode: 'creative' | 'study' | 'minimal';
    clickFileOpensSameTab: boolean;
    displayChapterOrder: boolean;
    showNativeDecorators: boolean;
  }

  interface TrophySettings {
    dailyObjective: number;
    weeklyObjective: number;
    objectiveType: string;
    objectiveReminders: boolean;
    showRealTimeProgress: boolean;
    streakTracking: boolean;
    reminderTime: string;
    showAchievements: boolean;
    achievementNotifications: boolean;
  }

  interface HideSettings {
    showSidebar: boolean;
    editorShowSidebar: boolean;
    showStatusBar: boolean;
    showEditorUnderBar: boolean;
    visibleSidebarFiles: boolean;
    visibleSidebarCharacters: boolean;
    visibleSidebarWorldbuilding: boolean;
    visibleSidebarNotes: boolean;
    visibleSidebarBoards?: boolean;
    visibleSidebarAchievements: boolean;
    visibleSidebarBetaShares: boolean;
    [key: string]: boolean;
  }

  interface EditorSettings {
    defaultFontFamily: string | null;
    maxCharacters: number | null;
    defaultFontSize: number | null;
    intelligentQuotes?: boolean;
    intelligentDialog?: boolean;
    autoSave?: boolean;
  }

  interface EditorToolbarSettings {
    disableDistractionFreeMode?: boolean;
    disableZoom?: boolean;
    disableBold?: boolean;
    disableItalic?: boolean;
    disableStrikethrough?: boolean;
    disableHighlight?: boolean;
    disableRemoveFormat?: boolean;
    disableHeadings?: boolean;
    disableAlignLeft?: boolean;
    disableAlignCenter?: boolean;
    disableAlignRight?: boolean;
    disableJustify?: boolean;
    disableUnorderedList?: boolean;
    disableOrderedList?: boolean;
    disableBlockquote?: boolean;
    disableCodeBlock?: boolean;
    disableInlineCode?: boolean;
    disableFootnote?: boolean;
    disableTable?: boolean;
    disableImage?: boolean;
    disableDocumentLink?: boolean;
    disableHorizontalRule?: boolean;
  }

  /**
   * Sanitized AI settings exposed to plugins.
   * Sensitive fields (host, port, lastUsedModels) are excluded.
   */
  interface SanitizedAiSettings {
    serverType: 'ollama' | 'lm-studio';
    hide?: boolean;
    selectedModel: string;
    temperature: number;
    maxTokens: number;
  }

  /** The full application settings object returned by `tintero.app.getSettings()`. */
  interface AppSettings {
    generalSettings: GeneralSettings;
    trophySettings: TrophySettings;
    hideSettings: HideSettings;
    editorSettings: EditorSettings;
    editorToolbarSettings: EditorToolbarSettings;
    /** AI settings are sanitized — host, port, and lastUsedModels are stripped. */
    aiSettings: SanitizedAiSettings;
  }

  // ─── Dialog options ───────────────────────────────────────

  interface DialogOptions {
    title?: string;
    width?: number;
    height?: number;
    data?: any;
  }

  // ─── Notification types ───────────────────────────────────

  type NotificationType = 'info' | 'success' | 'warning' | 'error';

  // ─── Export/Import config ─────────────────────────────────

  interface ExportResult {
    data: string;
    encoding?: 'text' | 'base64';
    mimeType?: string;
  }

  interface FileExporterConfig {
    formatName: string;
    extension: string;
    mimeType?: string;
    /** Receives the file content as a ProseMirror/TipTap JSON string. Use `JSON.parse()` or `tintero.convert` to work with it. */
    convert: (jsonContent: string) => string | ExportResult | Promise<string | ExportResult>;
  }

  interface BookExporterConfig {
    formatName: string;
    extension: string;
    mimeType?: string;
    /** Each element of `documents` is a ProseMirror/TipTap JSON string for one file. */
    convert: (documents: string[], metadata: ProjectMetadata) => string | ExportResult | Promise<string | ExportResult>;
  }

  interface ProjectExporterConfig {
    formatName: string;
    extension: string;
    mimeType?: string;
    convert: (project: any) => string | ExportResult | Promise<string | ExportResult>;
  }

  interface FileImporterConfig {
    formatName: string;
    extensions: string[];
    formatDescription?: string;
    convert: (data: string, fileName: string) => string | Promise<string>;
  }

  interface ProjectImporterConfig {
    formatName: string;
    extensions: string[];
    formatDescription?: string;
    convert: (data: string, fileName: string) => any | Promise<any>;
  }

  // ─── Editor types ──────────────────────────────────────

  interface EditorSelection {
    /** Start position of the selection in the ProseMirror document. */
    from: number;
    /** End position of the selection. Same as `from` when no text is selected. */
    to: number;
    /** The selected text, or empty string if nothing is selected. */
    text: string;
    /** Whether the selection is empty (cursor only, no text selected). */
    empty: boolean;
  }

  interface OpenDocument {
    /** File or document ID. */
    id: string;
    /** Display name (file name). */
    name: string;
    /** Writing mode if set. */
    writingMode?: WritingMode;
    /** Color tag. */
    color?: string;
    /** Custom emoji icon. */
    customIcon?: string;
    /** Whether this document is the currently active/focused one. */
    isActive: boolean;
  }

  // ─── Debug / Console types ──────────────────────────────

  interface ConsoleEntry {
    level: 'log' | 'warn' | 'error' | 'info';
    args: string[];
    /** Source identifier: 'app' for host logs, or a plugin ID for plugin logs. */
    source: string;
    timestamp: number;
  }

  // ─── Events ───────────────────────────────────────────────

  type PluginEvent =
    | 'project.loaded'
    | 'project.saved'
    | 'project.changed'
    | 'file.opened'
    | 'file.saved'
    | 'file.closed'
    | 'character.added'
    | 'character.updated'
    | 'character.deleted'
    | 'worldbuilding.added'
    | 'worldbuilding.updated'
    | 'worldbuilding.deleted'
    | 'flowmap.added'
    | 'flowmap.updated'
    | 'flowmap.deleted'
    | 'source.added'
    | 'source.updated'
    | 'source.deleted'
    | 'mcp.activity'
    | 'editor.selectionChanged'
    | 'editor.activeDocumentChanged'
    | 'plugin.activated'
    | 'plugin.deactivated'
    | 'storage.changed'
    | 'debug.log';

  /** Payload for `flowmap.added`: a flow map was created, by the writer or by a plugin. */
  interface FlowMapAddedEvent {
    flowMapId: string;
    name?: string;
  }

  /** Payload for `flowmap.updated`: a flow map's name, nodes or connections changed. */
  interface FlowMapUpdatedEvent {
    flowMapId: string;
    name?: string;
  }

  /** Payload for `flowmap.deleted`. */
  interface FlowMapDeletedEvent {
    flowMapId: string;
  }

  /** Payload for `source.added`: a source was added to the project, by the author, sync or a plugin. */
  interface SourceAddedEvent {
    sourceId: string;
    title: string;
  }

  /** Payload for `source.updated`. `title` only when it changed; read the rest with `citations.getSource`. */
  interface SourceUpdatedEvent {
    sourceId: string;
    title?: string;
  }

  /** Payload for `source.deleted`. */
  interface SourceDeletedEvent {
    sourceId: string;
  }

  /**
   * Payload for `mcp.activity` (scope `mcp.observe`): the external AI agent connected over MCP just
   * called a tool. Sent after the call, whether it worked, was denied or failed. Never sent for
   * calls made by plugins, and never carries the tool's arguments (they can hold whole chapters).
   */
  interface McpActivityEvent {
    /** The MCP tool, e.g. `update_file_content`. */
    toolName: string;
    kind: 'read' | 'write';
    /** `denied`: the writer has not granted that permission. `error`: anything else. */
    outcome: 'ok' | 'denied' | 'error';
    /** How far it reaches: some items, a sweep (listings) or the whole project (save, backups). */
    scope: 'nodes' | 'sweep' | 'project';
    /** What it touched, when known. Empty when the tool does not point at anything specific. */
    targets: { type: 'document' | 'character' | 'worldbuilding' | 'folder'; id: string }[];
    /** How the agent introduced itself ("Claude Code"), if it did. */
    clientName: string | null;
    durationMs: number;
    /** Why it failed, in one line. Only when `outcome` is not `ok`. */
    reason?: string;
    /** Epoch ms. */
    at: number;
  }

  /** Payload for `editor.selectionChanged` event. Does not include selected text — use `editor.getSelection()` for that. */
  interface EditorSelectionChangedEvent {
    documentId: string;
    from: number;
    to: number;
    empty: boolean;
  }

  /** Payload for `storage.changed`: another surface of this same plugin wrote to storage. */
  interface StorageChangedEvent {
    /** Key that changed, when the mutation targeted a single key. */
    key?: string;
  }

  /** Payload for `editor.activeDocumentChanged` event. */
  interface EditorActiveDocumentChangedEvent {
    documentId: string;
    name: string | null;
  }

  type EventCallback = (data?: any) => void;

  // ─── API namespaces ───────────────────────────────────────

  interface ProjectAPI {
    /** Get project metadata (name, dates, description). */
    getMetadata(): Promise<ProjectMetadata>;

    /** Get all project files (metadata only, no content). */
    getFiles(): Promise<FileMetadata[]>;

    /**
     * Get the raw content of a file by its ID.
     *
     * Returns the file content as a **ProseMirror/TipTap JSON string** (the internal
     * document format), or `null` if the file does not exist or has no content.
     *
     * You must `JSON.parse()` the result to obtain a `ProseMirrorDocument` object,
     * or pass the raw string directly to `tintero.convert.toHtml()` / `toMarkdown()` /
     * `toText()` — those methods accept both the raw string and a parsed object.
     */
    getFileContent(fileId: string): Promise<string | null>;

    /** Get all characters. */
    getCharacters(): Promise<Character[]>;

    /** Get a character by ID. */
    getCharacterById(id: string): Promise<Character | null>;

    /** Get all worldbuilding elements. */
    getWorldbuilding(): Promise<WorldbuildingElement[]>;

    /** Get worldbuilding elements by type (e.g. "location", "faction"). */
    getWorldbuildingByType(type: string): Promise<WorldbuildingElement[]>;

    /** Get all documents (metadata only), each with its `kind`; `{ kind }` keeps only that kind. */
    getDocs(options?: DocListOptions): Promise<DocMetadata[]>;

    /** Get the raw content of a document by its ID. Returns a ProseMirror/TipTap JSON string, or null. Same format as `getFileContent()`. */
    getDocContent(docId: string): Promise<string | null>;

    /** Get all notes. */
    getNotes(): Promise<Note[]>;

    /** Get all plot grids with their columns and cells. */
    getPlotGrids(): Promise<PlotGrid[]>;

    /** Get all cardboard grids with their cells. */
    getCardboards(): Promise<CardboardGrid[]>;

    /** Get all collections. */
    getCollections(): Promise<Collection[]>;

    /** Get all project tags. */
    getTags(): Promise<string[]>;

    /** Get all images metadata. */
    getImages(): Promise<ImageInfo[]>;

    /**
     * Get a project image as a base64 data URL.
     * Accepts the image fileName or relativePath (e.g. "portrait.png" or "images/portrait.png").
     * Returns a string like "data:image/png;base64,..." or null if not found.
     * Use this to display project images inside plugin iframes.
     */
    getImageData(imageRef: string): Promise<string | null>;

    /** Get the user's writing goals (words/chapters/minutes targets). Read-only. */
    getWritingGoals(): Promise<WritingGoal[]>;

    /** Create a writing goal, as the goals panel does. Scope: `project.write.goals`. */
    addWritingGoal(data: WritingGoalInput): Promise<WritingGoal>;

    /** Change the target and/or title of an active goal. Scope: `project.write.goals`. */
    updateWritingGoal(goalId: string, changes: WritingGoalChanges): Promise<WritingGoal>;

    /** Archive a goal (there is no hard delete; archiving twice is a no-op). Scope: `project.write.goals`. */
    archiveWritingGoal(goalId: string): Promise<WritingGoal>;

    /** Get the per-day word count log. Read-only. */
    getWordCountLog(): Promise<WordCountLog[]>;

    /** Get the per-day writing-minutes log. Read-only. */
    getWritingMinutesLog(): Promise<WritingMinutesLog[]>;

    /** Get all timelines (lanes, blocks, notes, milestones). Read-only. */
    getTimelines(): Promise<Timeline[]>;

    /** Get all flow maps (nodes and connections). Requires `project.read.flowmaps`. */
    getFlowMaps(): Promise<FlowMap[]>;

    /** Get one flow map by its ID, or `null` if it does not exist. Requires `project.read.flowmaps`. */
    getFlowMapById(flowMapId: string): Promise<FlowMap | null>;

    /** Create an empty flow map. Requires `project.write.flowmaps`. */
    createFlowMap(name: string): Promise<FlowMap>;

    /** Rename a flow map. Requires `project.write.flowmaps`. */
    renameFlowMap(flowMapId: string, name: string): Promise<FlowMap>;

    /** Delete a flow map. Requires `project.write.flowmaps`. */
    deleteFlowMap(flowMapId: string): Promise<boolean>;

    /**
     * Replace a flow map's nodes and connections. The payload is validated in full BEFORE anything
     * is written, so a malformed one leaves the project untouched: ids must be unique strings, every
     * connection must point at a node in the same payload, coordinates must be finite numbers and
     * colours must be plain CSS colours. Requires `project.write.flowmaps`.
     */
    updateFlowMap(flowMapId: string, update: FlowMapUpdate): Promise<FlowMap>;

    /** Get the project's custom worldbuilding templates. Read-only. */
    getCustomWorldbuildingTemplates(): Promise<CustomWorldbuildingTemplate[]>;

    /**
     * Get the setting genres picked for the project (cyberpunk, atompunk…) and every genre that can
     * be picked, with its label in the app language. Requires `project.read.worldbuilding`.
     */
    getSettingGenres(): Promise<SettingGenres>;

    /**
     * Replace the project's setting genres with `genreIds` (an empty list clears them). If any id is
     * not in `getSettingGenres().available`, NOTHING is saved and the unknown ones come back in
     * `unknown`. Requires `project.write.worldbuilding`.
     */
    setSettingGenres(genreIds: string[]): Promise<SetSettingGenresResult>;

    /** Create a worldbuilding template of the project (or the extra fields of a built-in kind). Requires `project.write.worldbuilding`. */
    createWorldbuildingTemplate(data: WorldbuildingTemplateInput): Promise<CustomWorldbuildingTemplate>;

    /** Change a template: name, description, colour, the whole field list, or archive it. Requires `project.write.worldbuilding`. */
    updateWorldbuildingTemplate(templateId: string, changes: WorldbuildingTemplateChanges): Promise<CustomWorldbuildingTemplate>;

    /** Delete a template. Its elements stay, without their labels; archiving is the gentle option. Requires `project.write.worldbuilding`. */
    deleteWorldbuildingTemplate(templateId: string): Promise<TemplateDeletion>;

    /** Get the version snapshots of a file by its ID. Read-only. */
    getFileSnapshots(fileId: string): Promise<FileSnapshot[]>;

    /** Get the scenes defined within a file by its ID. Read-only. */
    getScenes(fileId: string): Promise<Scene[]>;


    /**
     * Search the chapter PROSE (not the metadata) for a term, matching whole words and ignoring
     * accents. Returns the chapters where it occurs, how many times, a few excerpts around the
     * matches and where each one is (`occurrences`, as `editor.replaceText` counts them). Use it to
     * answer "where/how does X appear" when the metadata is not enough. `in: 'docs' | 'all'` also
     * searches the project documents (their hits carry `docId` instead of `chapterId`).
     *
     * Bounded on purpose: `maxChapters` (250 by default) keeps a large manuscript from being read
     * end to end on every call. Pass several forms of the same name (full name, first name) as an
     * array to match any of them in one pass.
     */
    searchProse(term: string | string[], options?: ProseSearchOptions): Promise<ProseSearchHit[]>;

    /** Update an existing character's fields. Only provided fields are changed. */
    updateCharacter(id: string, data: Partial<CharacterInput>): Promise<void>;

    /**
     * Deletes a character permanently, the same way as from its sheet: the ties other characters
     * had with it are removed too, and so are the worldbuilding fields, timeline blocks, flow map
     * nodes and scenes (point of view, cast) that pointed at it. There is no undo. Resolves with the
     * ids of the characters that lost a tie.
     */
    deleteCharacter(characterId: string): Promise<{ characterId: string; untiedCharacterIds: string[] }>;

    /**
     * Creates or changes a tie between two characters, like the Relationships section of the sheet:
     * a two-way tie also writes the mirror row on the other character (inverse kind, shared facts),
     * and kinship is worked out from these ties. Scope: `project.write.characters`.
     */
    setCharacterRelationship(characterId: string, tie: RelationshipInput): Promise<RelationshipResult>;

    /** Removes a tie by its `pairId`, and its mirror row on the other character. Scope: `project.write.characters`. */
    removeCharacterRelationship(characterId: string, pairId: string): Promise<{ characterId: string; pairId: string; otherCharacterId: string; mirrorRemoved: boolean }>;

    /** The variants of a character, in their order. Scope: `project.read.characters`. */
    getCharacterVariants(characterId: string): Promise<{ characterId: string; variants: CharacterVariant[] }>;

    /** Adds a variant at the end. `name` is required. Scope: `project.write.characters`. */
    addCharacterVariant(characterId: string, data: CharacterVariantInput): Promise<CharacterVariant>;

    /** Changes a variant's name, description or overrides. Scope: `project.write.characters`. */
    updateCharacterVariant(characterId: string, variantId: string, changes: CharacterVariantInput): Promise<CharacterVariant>;

    /** Deletes a variant permanently. Scope: `project.write.characters`. */
    deleteCharacterVariant(characterId: string, variantId: string): Promise<{ characterId: string; variantId: string }>;

    /** Puts the variants in this order; the list must hold every variant once. Scope: `project.write.characters`. */
    reorderCharacterVariants(characterId: string, variantIds: string[]): Promise<{ characterId: string; variants: CharacterVariant[] }>;

    /** Moves a character to a folder of the characters panel ("Cast/Minor"); `null` or "" is the top level. Scope: `project.write.characters`. */
    moveCharacterToFolder(characterId: string, folderPath: string | null): Promise<{ characterId: string; folderPath: string | null }>;

    /** The craft fields of a character sheet: role, archetype, drive, voice, stats, personality axes, arc and attached images. Scope: `project.read.characters`. */
    getCharacterCraft(characterId: string): Promise<CharacterCraft>;

    /** Changes craft fields with the rules of the sheet (keys, ids that exist) and returns them all. Scope: `project.write.characters`. */
    updateCharacterCraft(characterId: string, changes: CharacterCraftChanges): Promise<CharacterCraft>;

    /**
     * Replaces the worldbuilding elements a character is linked to through one link: a built-in one
     * (`species`, `factions`, `locations`…) or a custom field of a template, as
     * `custom:<templateId>/<fieldId>`. `[]` removes every link. Scope: `project.write.characters`.
     */
    setCharacterWorldLinks(characterId: string, link: string, elementIds: string[]): Promise<{ characterId: string; link: string; elementIds: string[] }>;

    /** Create a new character. Requires at least `name`. */
    addCharacter(data: CharacterInput): Promise<Character>;

    /**
     * Save an image (a base64 string or a `data:` URI) into the project and return
     * a reference to the saved image — assign it to a character/worldbuilding
     * `portrait` or `landscape`. Requires the `project.write.images` scope. Pairs
     * with `net.fetch({ responseType: 'base64' })` to import a remote image.
     */
    addImage(data: string, fileName?: string): Promise<string>;

    /** Rename an image of the project (its tree name follows). Scope: `project.write.images`. */
    renameImage(imageId: string, title: string): Promise<ImageInfo>;

    /**
     * DESTRUCTIVE, no recycle bin: deletes an image (metadata and bytes) and detaches it from the
     * character and worldbuilding sheets that used it. Scope: `project.write.images`.
     */
    deleteImage(imageId: string): Promise<{ imageId: string }>;

    /** Metadata of the project's audio files and/or PDFs (never the bytes). Scope: `project.read.media`. */
    getMediaAssets(kind?: MediaKind): Promise<MediaAsset[]>;

    /** Rename an audio file or a PDF (its tree name follows). Scope: `project.write.media`. */
    renameMediaAsset(kind: MediaKind, assetId: string, title: string): Promise<MediaAsset>;

    /**
     * DESTRUCTIVE, no recycle bin: deletes an audio file or a PDF (metadata and bytes), as the tree
     * does. Scope: `project.write.media`.
     */
    deleteMediaAsset(kind: MediaKind, assetId: string): Promise<{ kind: MediaKind; assetId: string }>;

    /** Book role and/or place in the reading order of a chapter. Scope: `project.write.files`. */
    updateChapterBookSettings(fileId: string, settings: ChapterBookSettings): Promise<ChapterBookResult>;

    /** Duplicate a chapter with its text, next to the original, as the tree does. Scope: `project.write.files`. */
    duplicateFile(fileId: string): Promise<DuplicatedFile>;

    /** Name, description and/or cover of the project. Scope: `project.write.files`. */
    updateProjectInfo(data: ProjectInfoUpdate): Promise<ProjectInfo>;

    /** The bookmarks of the manuscript, in reading order. Scope: `project.read.files`. */
    getBookmarks(): Promise<Bookmark[]>;

    /** Add a bookmark: its anchor goes into the chapter text. Scope: `project.write.fileContent`. */
    addBookmark(data: BookmarkInput): Promise<Bookmark>;

    /** Rename, renumber or move a bookmark. Scope: `project.write.fileContent`. */
    updateBookmark(bookmarkId: string, changes: BookmarkUpdate): Promise<Bookmark>;

    /** Delete a bookmark from the index, like the bookmarks panel. Scope: `project.write.files`. */
    deleteBookmark(bookmarkId: string): Promise<{ bookmarkId: string }>;

    /** Create a new worldbuilding element. Requires `name` and `type`. */
    addWorldbuildingElement(data: WorldbuildingInput): Promise<WorldbuildingElement>;

    /** Update an existing worldbuilding element. */
    updateWorldbuildingElement(id: string, data: Partial<WorldbuildingInput>): Promise<void>;

    /** Delete a worldbuilding element by ID. */
    removeWorldbuildingElement(id: string): Promise<void>;

    /**
     * Update the content of a file.
     *
     * `jsonContent` must be a **ProseMirror/TipTap JSON string** — i.e. the result of
     * `JSON.stringify(proseMirrorDocumentObject)`. To build a document from other formats,
     * use `tintero.convert.fromHtml()`, `fromMarkdown()`, or `fromText()` first, then
     * `JSON.stringify()` the returned object before passing it here.
     */
    updateFileContent(fileId: string, jsonContent: string): Promise<void>;

    /** Update the content of a document. Same format as `updateFileContent()`. */
    updateDocContent(docId: string, jsonContent: string): Promise<void>;

    /**
     * Append blocks AT THE END of a chapter, open or not, without sending the rest. `jsonContent` is a
     * ProseMirror document string (same format as `updateFileContent()`); its top-level blocks are
     * appended. Meant for writing a long text in parts. Scope `project.write.fileContent`.
     */
    appendFileContent(fileId: string, jsonContent: string): Promise<void>;

    /** Append blocks at the end of a document. Same format and scope as `appendFileContent()`. */
    appendDocContent(docId: string, jsonContent: string): Promise<void>;

    /** Create a new file in the project. Returns the created file metadata. */
    addFile(data: FileInput): Promise<FileMetadata>;

    /** Update file metadata (not content). Only provided fields are changed. */
    updateFileMeta(id: string, data: FileMetaUpdate): Promise<void>;

    /** Create a new document in the project. Returns the created doc metadata. */
    addDoc(data: DocInput): Promise<DocMetadata>;

    /** Update document metadata (not content). Only provided fields are changed. */
    updateDocMeta(id: string, data: DocMetaUpdate): Promise<void>;

    /** Get the project's folder tree structure. */
    getFolders(): Promise<FolderInfo[]>;

    /** Create a folder in the root or inside another folder. Throws if one already lives at that path. */
    createFolder(data: FolderInput): Promise<FolderInfo>;

    /**
     * Move a chapter, document or folder, with everything under it, keeping its id. Chapters go in the
     * root or a folder; documents in the root, a folder, a chapter or another document; folders in the
     * root or another folder (never inside themselves).
     */
    moveItem(data: MoveItemInput): Promise<MoveItemResult>;

    /**
     * DESTRUCTIVE, no recycle bin: deletes chapters with everything under them, the same way as deleting
     * from the tree (disk, sync and descendants). Scope: `project.write.files`.
     */
    deleteFiles(data: DeleteItemsInput): Promise<DeleteItemsResult>;

    /**
     * DESTRUCTIVE, no recycle bin: deletes documents with everything under them, the same way as deleting
     * from the tree. Documents of a character or worldbuilding sheet are refused. Scope: `project.write.docs`.
     */
    deleteDocs(data: DeleteItemsInput): Promise<DeleteItemsResult>;

    /** Rename a folder (what hangs from it follows) and/or set its colour or icon. Scope: `project.write.files`. */
    updateFolder(data: FolderUpdate): Promise<FolderInfo>;

    /**
     * DESTRUCTIVE, no recycle bin: deletes folders with every chapter, document and subfolder in them,
     * the same way as deleting from the tree. Images, audio and PDFs inside are kept and moved out.
     * Scope: `project.write.files`.
     */
    deleteFolders(data: DeleteItemsInput): Promise<DeleteItemsResult>;

    /**
     * Create a multiple-choice practice test document, the same one "Process with AI > Test" creates
     * (shuffled options, 📝 icon, answer key title in the app language). Invalid questions are dropped
     * with a reason; with fewer than 3 valid ones nothing is created and it throws with the reasons.
     * Scope: `project.write.docs`.
     */
    createPracticeTest(data: PracticeTestInput): Promise<PracticeTestResult>;

    /**
     * Replace the questions of a document that already is a practice test. The saved attempt is cleared;
     * `sourceFileId` is kept unless given. Scope: `project.write.docs`.
     */
    updatePracticeTest(data: PracticeTestUpdate): Promise<PracticeTestResult>;

    /** Create a new note. Requires `location`. */
    addNote(data: NoteInput): Promise<Note>;

    /** Replace all project tags. */
    updateTags(tags: string[]): Promise<void>;
  }

  /**
   * Derived questions about the manuscript, the ones that resolve "chapter 5" or a character by
   * name. Everything here returns READY-MADE ENGLISH TEXT meant to be read by a language model, not
   * structured data: it is the same knowledge Tintero's own AI uses. For raw entities, use
   * `project.*`.
   */
  interface KnowledgeAPI {
    /** Every chapter with its number, status, length, whether it has a summary, and its characters. */
    listChapters(): Promise<string>;

    /** Resolve a chapter by number ("chapter 7"), id, or a fragment of its title. */
    findChapter(reference: string): Promise<string>;

    /** The author-written synopsis of a chapter. Cheap: prefer it over the full prose. */
    getChapterSynopsis(chapter: string): Promise<string>;

    /** The prose of a chapter resolved by reference, clipped to 20.000 characters. */
    getChapterText(chapter: string): Promise<string>;

    /**
     * A summary of a chapter the author never summarised, generated on demand.
     *
     * Scopes: `ai.summarize` AND `project.read.fileContent` (the summary is derived from the prose).
     * It calls the AI server configured in Tintero's settings, so it costs
     * the user time and quota; returns the author's own summary when there is one, without calling
     * any model.
     */
    summarizeChapter(chapter: string): Promise<string>;

    /** The chapters a character appears in, according to the project metadata. */
    chaptersWithCharacter(character: string): Promise<string>;

    /** Appearance counts per character, most frequent first. With an argument, that character's chapters. */
    characterAppearanceCounts(character?: string): Promise<string>;

    /** The full profile of a character (traits, backstory, goals, fears) by id or name. */
    getCharacterProfile(character: string): Promise<string>;

    /** A character's relationships with other characters, with the names resolved. */
    getCharacterRelationships(character: string): Promise<string>;

    /** What character B is to character A by the family tree (parentage and unions), worked out, not declared. */
    getKinship(characterA: string, characterB: string): Promise<string>;

    /** The full profile of a worldbuilding element by id or name. */
    getWorldbuildingProfile(element: string): Promise<string>;

    /** The text of a non-chapter document (synopsis, world bible) by id, name or title fragment. */
    getDocument(document: string): Promise<string>;
  }

  /**
   * WRITING the structure around the prose: timelines, flow maps, collections, scenes, and the rest
   * of a note's life (`project.addNote` still creates it).
   *
   * Every call goes through Tintero's own services, so the change is saved, synced and visible in
   * the open view without a reload. Cardboards and plot grids are not here yet.
   */
  interface StructureAPI {
    /** Creates a timeline and returns it. `parentId` hangs it off a block of another timeline. */
    createTimeline(name: string, parentId?: string): Promise<Timeline>;

    /** Deletes a timeline and everything on it. */
    deleteTimeline(timelineId: string): Promise<void>;

    /** Adds a lane (one strand of the story) and returns it. */
    addTimelineLane(timelineId: string, name: string): Promise<TimelineLane>;

    /**
     * Puts a chapter, a scene or a worldbuilding event on a lane. A `document` block needs
     * `fileId`; an `event` block needs `eventId`. The id of the block is assigned by Tintero.
     */
    addTimelineBlock(timelineId: string, laneId: string, block: TimelineBlockInput): Promise<TimelineBlock>;

    /** Removes a block from a lane. */
    removeTimelineBlock(timelineId: string, laneId: string, blockId: string): Promise<void>;

    /** Adds a milestone across every lane (a turning point, a climax). */
    addTimelineMilestone(timelineId: string, milestone: { text: string; position: number; color?: string }): Promise<TimelineMilestone>;

    /** Names a stretch of the axis: an act, a part, a season. */
    addTimelineSegment(timelineId: string, segment: { name: string; startCol: number; spanCols: number; color?: string }): Promise<TimelineSegment>;

    /** Sets how the axis is labelled. These are labels, never real dates. Pass null to unset it. */
    setTimelineAxis(timelineId: string, axis: { unit?: string; start: number; step: number } | null): Promise<void>;

    /** Renames a timeline. */
    renameTimeline(timelineId: string, name: string): Promise<{ id: string; name: string }>;

    /** Renames a lane. */
    renameTimelineLane(timelineId: string, laneId: string, name: string): Promise<{ id: string; name: string }>;

    /** Deletes a lane with its blocks, notes and own milestones (the chapters stay). Resolves with what went. */
    deleteTimelineLane(timelineId: string, laneId: string): Promise<{ laneId: string; removedBlocks: number; removedNotes: number; removedMilestones: number }>;

    /**
     * Changes a block: `laneId` moves it to another lane, `startCol`/`spanCols` place it on the axis.
     * Absent fields stay; an empty string clears `color`, `characterId` or `worldbuildingId`.
     */
    updateTimelineBlock(timelineId: string, laneId: string, blockId: string, changes: TimelineBlockUpdate): Promise<TimelineBlock>;

    /** Changes a milestone, whether it belongs to the whole story or to one lane. */
    updateTimelineMilestone(timelineId: string, milestoneId: string, changes: { text?: string; position?: number; color?: string }): Promise<TimelineMilestone>;

    /** Deletes a milestone. */
    deleteTimelineMilestone(timelineId: string, milestoneId: string): Promise<void>;

    /** Changes a named stretch of the axis. An empty `color` clears it. */
    updateTimelineSegment(timelineId: string, segmentId: string, changes: { name?: string; startCol?: number; spanCols?: number; color?: string }): Promise<TimelineSegment>;

    /** Deletes a named stretch of the axis. Blocks are not touched. */
    deleteTimelineSegment(timelineId: string, segmentId: string): Promise<void>;

    /** Creates a flow map and returns it. */
    createFlowMap(name: string): Promise<FlowMap>;

    /** Deletes a flow map with its nodes and arrows. */
    deleteFlowMap(flowMapId: string): Promise<void>;

    /** Renames a flow map. */
    renameFlowMap(flowMapId: string, name: string): Promise<void>;

    /** Adds a node to a flow map and returns it, with the id Tintero assigned. */
    addFlowMapNode(flowMapId: string, node: FlowMapNodeInput): Promise<FlowMapNode>;

    /** Removes a node and the arrows that touched it. */
    removeFlowMapNode(flowMapId: string, nodeId: string): Promise<void>;

    /**
     * Creates a WHOLE flow map in one call, laid out by Tintero from left to right following the
     * arrows. Nodes carry a key you make up ("a", "b"…) and connections join keys, so you never
     * handle ids or coordinates. At most 40 nodes. With `linkedDocument`, every node links to that
     * chapter or document. Resolves with the new map's id and what was dropped.
     */
    createFlowMapFromDraft(
      draft: {
        name?: string;
        nodes: { key: string; label: string; text?: string }[];
        connections?: { from: string; to: string; label?: string }[];
      },
      linkedDocument?: string,
    ): Promise<{ flowMapId: string; flowMapName: string; nodeCount: number; connectionCount: number; trimmedNodes: number; droppedConnections: number }>;

    /** Joins two existing nodes with an arrow. Both node ids must exist or the call fails. */
    addFlowMapConnection(flowMapId: string, connection: FlowMapConnectionInput): Promise<FlowMapConnection>;

    /** Removes an arrow. */
    removeFlowMapConnection(flowMapId: string, connectionId: string): Promise<void>;

    /**
     * Changes a node: text, shape, colour, position, links. Absent fields stay; an empty string
     * clears a link. The open canvas shows the change at once.
     */
    updateFlowMapNode(flowMapId: string, nodeId: string, changes: FlowMapNodeUpdate): Promise<FlowMapNode>;

    /** Changes an arrow: its text, style, colour or either end (which must be an existing node). */
    updateFlowMapConnection(flowMapId: string, connectionId: string, changes: FlowMapConnectionUpdate): Promise<FlowMapConnection>;

    /** Creates an empty, manual collection of chapters and documents and returns it. */
    createCollection(name: string): Promise<Collection>;

    /** Deletes a collection. The chapters and documents in it are not deleted. */
    deleteCollection(collectionId: string): Promise<void>;

    /** Renames a collection. */
    renameCollection(collectionId: string, name: string): Promise<void>;

    /** Puts a chapter (`file`) or a document (`doc`) into a collection. */
    addToCollection(collectionId: string, itemId: string, itemType: 'file' | 'doc'): Promise<void>;

    /** Takes an item out of a collection. */
    removeFromCollection(collectionId: string, itemId: string, itemType: 'file' | 'doc'): Promise<void>;

    /**
     * Puts several chapters and documents into a manual collection in one go. Items already in it
     * are skipped without error. Every id must exist in the open project, or nothing is added.
     * Fails on a smart collection. Resolves with how many were actually added.
     */
    addManyToCollection(collectionId: string, items: { itemId: string; itemType: 'file' | 'doc' }[]): Promise<number>;

    /**
     * Moves a member of a manual collection to position `toIndex` (0-based, the index it will have
     * afterwards, counted on `items` as `getCollections()` returns them). Out of range is rejected.
     */
    moveInCollection(collectionId: string, itemId: string, itemType: 'file' | 'doc', toIndex: number): Promise<void>;

    /**
     * Changes how a collection looks in the panel. Only the keys you pass are touched; an empty
     * string or `null` clears that one. `color` must be `#rrggbb`.
     */
    updateCollectionAppearance(
      collectionId: string,
      appearance: { color?: string | null; icon?: string | null; description?: string | null },
    ): Promise<void>;

    /**
     * Makes the collection SMART with these filters (same shape as `CollectionSmartFilter`, without
     * `id`; `logic` defaults to AND). An empty list turns it back into a manual one that keeps the
     * members it has now.
     */
    setCollectionSmartFilters(collectionId: string, filters: Array<Omit<CollectionSmartFilter, 'id' | 'logic'> & { logic?: 'AND' | 'OR' }>): Promise<{ collectionId: string; smart: boolean; memberCount: number }>;

    /** Moves a member of a manual collection to another manual one (at the end). */
    moveBetweenCollections(fromCollectionId: string, toCollectionId: string, itemId: string, itemType: 'file' | 'doc'): Promise<void>;

    /** Creates a scene inside a chapter. Unlike the editor's own dialog, it needs the chapter id. */
    createScene(fileId: string, scene: SceneInput): Promise<Scene>;

    /** Edits a scene. Only the fields you pass change. */
    updateScene(sceneId: string, updates: Partial<SceneInput>): Promise<Scene | null>;

    /** Deletes a scene from the chapter that owns it. */
    deleteScene(sceneId: string): Promise<void>;

    /**
     * Move a scene (text and metadata) to another chapter (it lands at the end) and/or to another slot
     * among its chapter's scenes (0 = first). Scope: `project.write.scenes`.
     */
    moveScene(sceneId: string, move: SceneMove): Promise<SceneMoveResult>;

    /** Rewrites a note's body and colour. The body hash is resealed, which is what sync compares. */
    updateNote(noteId: string, data: { content: string; type?: string }): Promise<void>;

    /** Deletes a note and its body. */
    deleteNote(noteId: string): Promise<void>;
  }

  interface FileSystemAPI {
    /**
     * Get the current platform as a compound string: `"<os> | <runtime>"`.
     * Examples: `"darwin | Desktop"`, `"win32 | Desktop"`, `"linux | Desktop"`,
     * `"ios | Mobile"`, `"android | Mobile"`, `"unknown | Web"`.
     */
    getPlatform(): Promise<string>;

    /** Read a file from the project directory (relative path). */
    readProjectFile(location: string): Promise<string | null>;

    /** Write a file to the project directory (relative path). */
    writeProjectFile(location: string, content: string): Promise<void>;

    /** Delete a file from the project directory (relative path). */
    deleteProjectFile(location: string): Promise<void>;

    /** Save the project metadata to disk. */
    saveProject(): Promise<void>;
  }

  interface UIAPI {
    /** Show a toast notification. */
    showNotification(message: string, type?: NotificationType, durationMs?: number): Promise<void>;

    /**
     * Render HTML into the active context.
     * If a dialog is open for this plugin, renders into the dialog.
     * Otherwise, renders into the sidebar panel's #plugin-root.
     */
    render(html: string): Promise<void>;

    /** Open a modal dialog for this plugin. */
    openDialog(options?: DialogOptions): Promise<void>;

    /** Close the plugin's open dialog. */
    closeDialog(): Promise<void>;

    /** Show the application sidebar. */
    showSidebar(): Promise<void>;

    /** Hide the application sidebar. */
    hideSidebar(): Promise<void>;

    /** Toggle the application sidebar visibility. */
    toggleSidebar(): Promise<void>;

    /** Toggle fullscreen mode (Desktop only). */
    toggleFullscreen(): Promise<void>;

    /** Check if the application is currently in fullscreen mode. */
    isFullscreen(): Promise<boolean>;
  }

  interface StorageAPI {
    /** Get a stored value by key. Returns null if not found. */
    get(key: string): Promise<any | null>;

    /** Store a value. Values are JSON-serializable. */
    set(key: string, value: any): Promise<void>;

    /** Remove a stored key. */
    remove(key: string): Promise<void>;

    /** Get all stored key-value pairs. */
    getAll(): Promise<Record<string, any>>;
  }

  interface SettingsAPI {
    /** Get all plugin settings (manifest defaults merged with stored overrides). */
    get(): Promise<Record<string, any>>;

    /** Get a specific setting field value. */
    getField(key: string): Promise<any | null>;
  }

  interface AppAPI {
    /** Get a sanitized copy of application settings (AI credentials excluded). */
    getSettings(): Promise<AppSettings>;

    /** Get a specific setting field by dot path (e.g. "generalSettings.languageIsoCode"). */
    getSettingsField(path: string): Promise<any | null>;

    /**
     * Modify application settings.
     * Allowed sections: generalSettings, trophySettings, hideSettings, editorSettings, editorToolbarSettings.
     * AI settings cannot be modified.
     */
    updateSettings(changes: Partial<Pick<AppSettings, 'generalSettings' | 'trophySettings' | 'hideSettings' | 'editorSettings' | 'editorToolbarSettings'>>): Promise<void>;
  }

  interface BackupAPI {
    /**
     * Create a backup. Returns the backup ID — keep it to find the backup later.
     * `name` becomes the user-visible `label` (empty or blank = no label); the entry's `name` is an
     * internal folder id, so `list().find(b => b.name === name)` no longer finds it.
     */
    create(name?: string, observations?: string): Promise<string>;

    /** List all backups. */
    list(): Promise<BackupEntry[]>;

    /** Get a specific backup by ID. */
    getById(id: string): Promise<BackupEntry | null>;

    /** Restore a backup. WARNING: This replaces the current project data. */
    restore(id: string): Promise<void>;

    /** Change the visible label and/or the observations of a backup. Its content never changes. Scope: `backup.create`. */
    update(id: string, changes: BackupUpdate): Promise<BackupEntry | null>;

    /**
     * The stored text (ProseMirror JSON) of ONE chapter or document in a backup, even if it was deleted
     * from the project since. Scopes: `backup.list` and `project.read.fileContent`.
     */
    getFileContent(id: string, itemId: string): Promise<string>;

    /**
     * DESTRUCTIVE: put back ONE chapter or document from a backup over the current text. The text it
     * replaces is kept in the file's own history. Scope: `backup.restore`.
     */
    restoreFile(id: string, itemId: string): Promise<BackupFileRestoreResult>;
  }

  interface EventsAPI {
    /** Subscribe to an event. */
    on(event: PluginEvent, callback: EventCallback): void;

    /** Unsubscribe from an event. */
    off(event: PluginEvent, callback: EventCallback): void;
  }

  interface ExportAPI {
    /** Register this plugin as a file exporter. The convert function is called when the user exports. */
    registerExporter(config: FileExporterConfig): Promise<void>;

    /** Register this plugin as a book exporter (all files concatenated). */
    registerBookExporter(config: BookExporterConfig): Promise<void>;

    /** Register this plugin as a project exporter. */
    registerProjectExporter(config: ProjectExporterConfig): Promise<void>;

    /** Trigger a file download to the user's device. */
    exportFile(fileName: string, content: string, mimeType?: string): Promise<void>;
  }

  interface ImportAPI {
    /** Register this plugin as a file importer. The convert function receives raw file data. */
    registerImporter(config: FileImporterConfig): Promise<void>;

    /** Register this plugin as a project importer. */
    registerProjectImporter(config: ProjectImporterConfig): Promise<void>;
  }

  interface EditorAPI {
    // ── Read (scope: editor.read) ──

    /** Get the currently active/focused document, or null if no editor is open. */
    getActiveDocument(): Promise<OpenDocument | null>;

    /** Get all documents currently open in editor tabs. */
    getOpenDocuments(): Promise<OpenDocument[]>;

    /**
     * Get the current text selection in the active editor.
     * Returns null if no editor is open.
     * Positions are ProseMirror document positions (use with insertAt/replaceRange).
     */
    getSelection(): Promise<EditorSelection | null>;

    /** Get the word count of the active document. Returns 0 if no editor is open. */
    getWordCount(): Promise<number>;

    /**
     * Open an item of the project in Tintero, as if the user had clicked it in the file tree.
     * If it is already open, its tab becomes the active one.
     * Works with the ids of documents, characters, worldbuilding elements, images, audio and PDFs:
     * the id alone identifies the kind, so there is no type to pass.
     * It takes the user to the editor. Called from an `app` view, that view is hidden, not
     * destroyed: it keeps running and its state is intact if the user comes back within 10 minutes
     * (and without opening another project in between).
     * Rejects if nothing in the open project has that id, and when called from an `app` view the
     * user has left (hidden): a view nobody is looking at cannot move them elsewhere.
     */
    open(id: string): Promise<void>;

    // ── Write (scope: editor.write) ──

    /**
     * Insert HTML content at a specific position in the active editor.
     * @param position ProseMirror document position (obtain from getSelection()).
     * @param html     HTML string (parsed through the editor's ProseMirror schema).
     */
    insertAt(position: number, html: string): Promise<void>;

    /**
     * Insert a read-only block showing one of the project's flow maps.
     * @param flowMapId The flow map to show. It must exist.
     * @param position  ProseMirror document position; without it, the current selection. Active editor only.
     * @param target    A chapter or document to put it in instead of the active editor: if it is not the
     *                  active one, the block goes at the END of its saved text.
     */
    insertFlowMap(flowMapId: string, position?: number, target?: FlowMapTarget): Promise<void>;

    /**
     * Replace a range of content in the active editor.
     * @param from Start position (inclusive).
     * @param to   End position (exclusive).
     * @param html Replacement HTML content.
     */
    replaceRange(from: number, to: number, html: string): Promise<void>;

    /**
     * Replace the current selection with HTML content.
     * If the selection is empty (cursor only), inserts at the cursor position.
     */
    replaceSelection(html: string): Promise<void>;

    /**
     * Find a LITERAL piece of visible text in a chapter or document (open or not) and replace it,
     * without rewriting the rest. Scope: `project.write.fileContent` (not `editor.write`).
     *
     * The match is case-sensitive unless `matchCase: false`, may cross formatting marks (bold in the
     * middle) but never a paragraph boundary or line break. The new text takes the marks of the FIRST
     * matched character. An empty `replace` deletes. With `expectedCount` that does not match, nothing
     * is changed and the occurrences come back. No occurrence at all rejects. With `annotate`, a note
     * with the previous text (or your string) is left on each new text in YOUR annotation layer.
     */
    replaceText(input: ReplaceTextInput): Promise<ReplaceTextResult>;
  }

  /** Where a piece of text is: the text block in reading order (from 0) and the character in it. */
  interface TextOccurrence {
    blockIndex: number;
    offset: number;
    /** The matched text as written. */
    text: string;
    /** A few words around it, within the same block. */
    context: string;
  }

  interface ReplaceTextInput {
    /** The chapter. Give this or `docId`. */
    fileId?: string;
    /** The document. Give this or `fileId`. */
    docId?: string;
    find: string;
    /** Empty deletes the matched text. */
    replace: string;
    /** If given and it differs from the occurrences found, nothing is changed. */
    expectedCount?: number;
    /** `false` ignores upper/lower case. Default `true`. */
    matchCase?: boolean;
    /** `true`: note with the previous text on each new text; a string: that note instead. */
    annotate?: boolean | string;
  }

  interface ReplaceTextResult {
    /** 0 when `expectedCount` did not match. */
    replaced: number;
    /** All the occurrences found. */
    found: number;
    /** The occurrences (the first 50). */
    occurrences: TextOccurrence[];
    /** Only with `annotate`: the layer written (null if none) and why some notes are missing. */
    annotation?: { layer: string | null; annotated: number; note?: string };
  }

  // ─── Annotations ──────────────────────────────────────────

  /**
   * A remark on the author's prose, anchored to a LITERAL quote of the text (not to positions):
   * the same contract as the AI pass of teacher mode, shown in the same annotations panel.
   */
  interface Annotation {
    /** The passage, copied verbatim (punctuation and accents included). A few words to one sentence. */
    quote: string;
    /** Which appearance of `quote`, counting from 1. Default 1. */
    occurrence?: number;
    /** `error`: does not work; `note`: observation or suggestion; `praise`: keep doing it. */
    type: 'error' | 'note' | 'praise';
    /** Two or three word label for the pattern. */
    vice?: string;
    /** One or two sentences to the author saying why. */
    comment: string;
    /**
     * Optional text to put in place of `quote`, for a mechanical fix (spelling, grammar); empty
     * deletes it. The author applies it with one click and undoes it with Ctrl+Z: nothing applies
     * it on its own. Ignored if equal to `quote` or longer than 1000 chars.
     */
    replacement?: string;
  }

  /** The overall reading of the text: what does not hang from any quote. */
  interface AnnotationGeneral {
    /** Rating from 0 to 10. An impression, not a measure: never compare chapters with it. */
    score?: number | null;
    generalEvaluation?: string;
    whatWorks?: string[];
    whatFails?: string[];
    priority?: string;
  }

  interface AnnotationPassInput {
    annotations?: Annotation[];
    general?: AnnotationGeneral | null;
    /** Name the pass is signed with in the panel. Defaults to your plugin id. Max 40 chars. */
    author?: string;
    /**
     * Name of the LAYER you write to, max 40 chars. You only ever write to your own layers: the same
     * name replaces that layer, a new name creates another one. Defaults to your plugin id.
     */
    layer?: string;
  }

  /** Who launched a layer. Set by Tintero, never by the writer. */
  interface AnnotationLayerOrigin {
    kind: 'teacher' | 'plugin' | 'mcp' | 'producer';
    id: string;
  }

  /** One annotation layer of a document, as `listLayers` returns it. */
  interface AnnotationLayerInfo {
    /** Layer id, derived from origin + name. Pass it to `get` to read a layer that is not yours. */
    id: string;
    name: string;
    origin: AnnotationLayerOrigin;
    createdAt: number;
    /** How many annotations it has. */
    annotations: number;
    hasGeneral: boolean;
    /** Whether it is yours (so you can write it). */
    own: boolean;
  }

  interface ReadAnnotation extends Required<Omit<Annotation, 'replacement'>> {
    /** The suggested replacement, or `null` when there is none. */
    replacement: string | null;
    /** Its number in the panel; null when not anchored or unknown. */
    number: number | null;
    /** Whether the quote was found in the text. null: the document is not open, so unknown. */
    anchored: boolean | null;
  }

  interface AnnotationPass {
    documentId: string;
    /** Whether the document is open in an editor. Closed, the pass is read from local storage. */
    open: boolean;
    /** The layer that was read. */
    layer: { id: string; name: string; origin: AnnotationLayerOrigin };
    /** `preset`/`lesson`: the author asked Tintero's AI. `agent`: a plugin or MCP agent wrote it (`id` = signature). */
    lens: { kind: 'preset' | 'lesson' | 'agent'; id: string } | null;
    annotations: ReadAnnotation[];
    general: Required<AnnotationGeneral> | null;
  }

  interface AnnotationWriteResult {
    documentId: string;
    /** Id of the layer written. */
    layer: string;
    open: boolean;
    /** Annotations the layer has now. */
    total: number;
    /** How many found their quote. null when the document is closed (they anchor when it opens). */
    anchored: number | null;
    /** The ones whose quote was not found: fix the quote and `add` them again. null when closed. */
    unanchored: Annotation[] | null;
    /** Dropped for lacking a quote or a comment. */
    rejected: number;
    /** Dropped for going over the cap of 24 annotations per pass. */
    trimmed: number;
  }

  /**
   * The annotation layer of the editor: marks over the text with a comment, plus an overall reading
   * with a 0-10 score. It NEVER changes the manuscript, is not synced and is not saved in the
   * project: it lives locally next to the document and the author dismisses it from the panel.
   *
   * `documentId` is a chapter (`project.getFiles`) or document (`project.getDocs`) id; null means
   * the document the user has focused. If the document is open the pass is anchored right away and
   * you learn which quotes were not found; if it is closed it is stored and anchored when opened.
   *
   * A document has LAYERS: one per launch, identified by who launched it and the name it was given
   * (Tintero's AI teacher, each plugin, the MCP agent). The author picks which layers to see. You
   * write only to your own layers; you can read anyone's.
   */
  interface AnnotationsAPI {
    // ── Read (scope: annotations.read, plus project.read.fileContent) ──

    /**
     * One layer of a document, or null if it has none. `layer`: the id of any layer (from
     * `listLayers`, also someone else's) or the name of one of yours. Without it, your default layer.
     */
    get(documentId?: string | null, layer?: string | null): Promise<AnnotationPass | null>;

    /** The layers of a document, whoever launched them. Scope: annotations.read only. */
    listLayers(documentId?: string | null): Promise<AnnotationLayerInfo[]>;

    // ── Write (scope: annotations.write), always on YOUR layer named `pass.layer` ──

    /** Replaces your layer. Other layers (also Tintero's AI) are not touched. Rejects if there is nothing to write. */
    set(documentId: string | null, pass: AnnotationPassInput): Promise<AnnotationWriteResult>;

    /** Adds to your layer. A `general` given replaces the old one; the original signature stays. */
    add(documentId: string | null, pass: AnnotationPassInput): Promise<AnnotationWriteResult>;

    /** Removes your layer (by name; without it, your default one). The text is not touched. */
    clear(documentId?: string | null, layer?: string | null): Promise<void>;

    /**
     * Removes single annotations from your layer, by their `number` in the panel (open document only;
     * read it with `get`) or by their exact `quote`. Whatever is left stays; an emptied layer disappears.
     */
    remove(documentId: string | null, which: { numbers?: number[]; quotes?: string[]; layer?: string }): Promise<{ removed: number; remaining: number }>;
  }

  /** A bibliographic source of the project: what the author cites. `kind` decides how it is formatted. */
  interface Source {
    id: string;
    kind: 'book' | 'chapter' | 'article' | 'web' | 'thesis' | 'interview' | 'archive' | 'audiovisual' | 'other';
    title: string;
    /** An institution goes whole in `family`, with no `given`. No `role` means author. */
    authors: { family: string; given?: string; role?: 'editor' | 'translator' }[];
    /** Free text: "2019", "n.d.", "2019a". */
    year?: string;
    /** The journal, the book that holds the chapter, or the website. */
    containerTitle?: string;
    publisher?: string;
    place?: string;
    volume?: string;
    issue?: string;
    pages?: string;
    edition?: string;
    url?: string;
    doi?: string;
    isbn?: string;
    /** When a web page was consulted, ISO `YYYY-MM-DD`. */
    accessedAt?: string;
    notes?: string;
    /** The plugin id that brought it, set by Tintero. Present only together with `externalId`. */
    provider?: string;
    /** Its id in the provider (a Zotero item key). Importing the same one again updates it. */
    externalId?: string;
    createdAt: number;
    lastModified: number;
  }

  /** What `addSource` takes. `externalId` makes it yours as a provider: adding it again updates it. */
  type SourceInput = Omit<Source, 'id' | 'createdAt' | 'lastModified' | 'provider' | 'authors'> & {
    authors?: Source['authors'];
  };

  /** A citation in the manuscript, in document order. */
  interface Citation {
    /** The chapter it is in. */
    fileId: string;
    sourceId: string;
    /** "p. 23", "ch. 4". Absent when the citation has none. */
    locator?: string;
  }

  /** One hit of your provider's `search`: just enough for the author to choose. */
  interface CitationSearchResult {
    /** Its id in your provider; `getItems` receives these. */
    id: string;
    title: string;
    /** Authors already written for a list ("Martín and García"). */
    authors?: string;
    year?: string;
  }

  /**
   * A source provider (Zotero and the like). Tintero shows a "Search in <name>" button in the Sources
   * panel; the author searches, picks, and Tintero stores what `getItems` returns. Your functions run in
   * your iframe, so register again in `onActivate`: the button goes away while your plugin is off.
   */
  interface CitationProvider {
    /** Shown on the button. Max 40 chars. */
    name: string;
    /** Up to 50 results for what the author typed. */
    search(query: string): CitationSearchResult[] | Promise<CitationSearchResult[]>;
    /** The full records of the chosen ids, as `SourceInput` plus `id` (your id). Up to 50. */
    getItems(ids: string[]): (SourceInput & { id: string })[] | Promise<(SourceInput & { id: string })[]>;
  }

  /**
   * Sources and citations, with no plugin needed in the app: this is where providers plug in. Tintero
   * formats every citation and the bibliography itself (APA 7 or Chicago author-date, per project).
   */
  interface CitationsAPI {
    // ── Read (scope: project.read.sources) ──

    getSources(): Promise<Source[]>;
    getSource(sourceId: string): Promise<Source | null>;
    /** The citations of one chapter, or of the whole manuscript without `fileId`. */
    getCitations(fileId?: string | null): Promise<Citation[]>;

    // ── Write (scope: project.write.sources) ──

    /** Rejects without a title. With `externalId`, an existing one from you is updated and keeps its id. */
    addSource(source: SourceInput): Promise<Source>;
    /** Changes the bibliographic fields; `id` and the provider fields cannot change. False if the title would be empty. */
    updateSource(sourceId: string, changes: Partial<SourceInput>): Promise<boolean>;
    /** Its citations stay in the text and show as "(deleted source)" until the author fixes them. */
    removeSource(sourceId: string): Promise<boolean>;
    /** Become the project's source provider. One per plugin; registering again replaces it. */
    registerProvider(provider: CitationProvider): Promise<void>;

    // ── Cite (scope: editor.cite: inserts at the cursor, cannot rewrite the text) ──

    /** Puts a citation at the cursor of the active document. False if no text document is open. */
    insertCitation(sourceId: string, locator?: string | null): Promise<boolean>;

    // ── Style and bibliography (read: project.read.sources; write: project.write.sources) ──

    /** The citation style of the project, the styles there are and the bibliography chapter, if it still exists. */
    getCitationSettings(): Promise<{ style: string; styles: string[]; bibliographyFileId: string | null }>;

    /** Changes the style and/or which chapter is the bibliography (the next generation rewrites it). */
    updateCitationSettings(changes: { style?: 'apa7' | 'chicago-author-date'; bibliographyFileId?: string }): Promise<{ style: string; styles: string[]; bibliographyFileId: string | null }>;

    /**
     * Writes the bibliography chapter: creates it at the end of the manuscript, or REWRITES the one there
     * was. The style becomes the project's. `scope`: `cited` (default) or `all` sources. Also needs `project.write.files`.
     */
    generateBibliography(options?: { style?: 'apa7' | 'chicago-author-date'; scope?: 'cited' | 'all' }): Promise<{ fileId: string; created: boolean; entries: number; style: string }>;
  }

  interface DebugAPI {
    /** Get all stored console log entries. Requires `debug.console` scope. */
    getLogs(): Promise<ConsoleEntry[]>;

    /** Clear the console log buffer. */
    clear(): Promise<void>;
  }

  // ─── ProseMirror JSON type ──────────────────────────────

  /**
   * A ProseMirror/TipTap document JSON structure.
   * The top-level node has `type: "doc"` with an array of child nodes.
   * Each node has a `type` (e.g. "paragraph", "heading"), optional `content`,
   * optional `attrs`, and text nodes have a `text` string with optional `marks`.
   */
  interface ProseMirrorNode {
    type: string;
    content?: ProseMirrorNode[];
    text?: string;
    marks?: { type: string; attrs?: Record<string, any> }[];
    attrs?: Record<string, any>;
  }

  interface ProseMirrorDocument {
    type: 'doc';
    content: ProseMirrorNode[];
  }

  // ─── Format Conversion API ──────────────────────────────

  interface ConvertAPI {
    /**
     * Convert ProseMirror JSON to plain text.
     * Extracts text content, discarding all formatting.
     * Accepts a parsed `ProseMirrorDocument` object **or** a raw JSON string
     * (as returned by `getFileContent()`).
     */
    toText(json: ProseMirrorDocument | string): Promise<string>;

    /**
     * Convert ProseMirror JSON to clean HTML.
     * Returns HTML fragment (no `<html>`/`<body>` wrapper).
     * Supports headings, paragraphs, lists, bold, italic, links, images.
     * Accepts a parsed `ProseMirrorDocument` object **or** a raw JSON string.
     */
    toHtml(json: ProseMirrorDocument | string): Promise<string>;

    /**
     * Convert ProseMirror JSON to Markdown.
     * Uses ATX-style headings (`#`), `**bold**`, `*italic*`, `[links](url)`.
     * Accepts a parsed `ProseMirrorDocument` object **or** a raw JSON string.
     */
    toMarkdown(json: ProseMirrorDocument | string): Promise<string>;

    /**
     * Convert plain text to ProseMirror JSON.
     * Each line becomes a paragraph node.
     */
    fromText(text: string): Promise<ProseMirrorDocument>;

    /**
     * Convert HTML to ProseMirror JSON.
     * Supports standard HTML elements: `<p>`, `<h1>`–`<h6>`, `<strong>`,
     * `<em>`, `<a>`, `<ul>`, `<ol>`, `<blockquote>`, `<code>`, `<table>`, etc.
     */
    fromHtml(html: string): Promise<ProseMirrorDocument>;

    /**
     * Convert Markdown to ProseMirror JSON.
     * Parses standard Markdown syntax (headings, bold, italic, links, lists, code blocks).
     */
    fromMarkdown(markdown: string): Promise<ProseMirrorDocument>;
  }

  interface NetFetchOptions {
    /** HTTP method. Defaults to `'GET'`. Allowed: GET, POST, PUT, PATCH, DELETE, HEAD. */
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD';
    /** Request headers. */
    headers?: Record<string, string>;
    /** Request body (already serialized as a string) for non-GET/HEAD methods. */
    body?: string;
    /** How to decode the response body. Defaults to `'text'`. Use `'base64'` to
     *  fetch binary (e.g. an image): the host proxies the request and returns the
     *  bytes base64-encoded, so you can render it as a `data:` URI without relaxing
     *  the plugin CSP. */
    responseType?: 'text' | 'json' | 'base64';
  }

  interface NetFetchResponse {
    ok: boolean;
    status: number;
    statusText: string;
    headers: Record<string, string>;
    /** Decoded body: a string for `'text'`, a parsed value for `'json'`, a base64 string for `'base64'`. */
    body: any;
  }

  interface NetworkAPI {
    /**
     * Perform an HTTP request to an external host (proxied by the host app).
     *
     * Requires the `net.fetch` scope **and** the target host must be listed in
     * the plugin manifest's `network.domains` allow-list (the user approves
     * those domains at install time). Requests to any other host are rejected.
     * Supports exact hosts and leading-wildcard subdomains (`*.example.com`).
     */
    fetch(url: string, options?: NetFetchOptions): Promise<NetFetchResponse>;
  }

  interface MediaNowPlaying {
    title?: string;
    videoId?: string;
  }

  interface MediaAPI {
    /** Play a public YouTube video or playlist (URL or id) in the host's background player. */
    play(source: string): Promise<void>;
    pause(): Promise<void>;
    resume(): Promise<void>;
    stop(): Promise<void>;
    next(): Promise<void>;
    previous(): Promise<void>;
    /** Set the volume, 0–100. */
    setVolume(volume: number): Promise<void>;
    getNowPlaying(): Promise<MediaNowPlaying | null>;
    getState(): Promise<'idle' | 'playing' | 'paused' | 'buffering' | 'ended'>;
  }

  /**
   * WRITING the boards: the cardboard (a corkboard of cards in rows and columns) and the plot grids
   * (a table of chapters against plot lines). Reading them is `project.getCardboards()` and
   * `project.getPlotGrids()`. Every call goes through Tintero's own services, so the change is
   * saved, synced and visible in the open panel without a reload.
   */
  interface BoardsAPI {
    /** Creates a cardboard with empty cells and returns it. `rows` and `cols` default to 3. */
    createCardboard(name: string, rows?: number, cols?: number): Promise<CardboardGrid>;

    /** Renames a cardboard. */
    renameCardboard(gridId: string, name: string): Promise<void>;

    /** Deletes a cardboard with every card on it. */
    deleteCardboard(gridId: string): Promise<void>;

    /** Adds an empty row at the bottom. */
    addCardboardRow(gridId: string): Promise<void>;

    /** Adds an empty column at the right. */
    addCardboardColumn(gridId: string): Promise<void>;

    /** Deletes a row and its cards. The rows below move up. A cardboard keeps at least one row. */
    deleteCardboardRow(gridId: string, rowIndex: number): Promise<void>;

    /** Deletes a column and its cards. The columns to the right move left. */
    deleteCardboardColumn(gridId: string, colIndex: number): Promise<void>;

    /** Labels a row or a column (an act, a character arc). An empty label removes the header. */
    setCardboardHeader(gridId: string, axis: 'row' | 'col', index: number, label: string, color?: string): Promise<void>;

    /** Changes the title, status, tags or color of a card. Other fields are ignored. */
    updateCardboardCell(gridId: string, cellId: string, patch: { title?: string; status?: string; tags?: string[]; color?: string }): Promise<CardboardCell>;

    /** Pins a chapter, doc, character or worldbuilding element to a card. The target must exist. */
    addCardboardReference(gridId: string, cellId: string, refType: 'chapter' | 'doc' | 'character' | 'worldbuilding', targetId: string): Promise<CardboardCell>;

    /** Unpins a reference from a card. A card left empty goes back to unassigned. */
    removeCardboardReference(gridId: string, cellId: string, referenceId: string): Promise<CardboardCell>;

    /** Adds a sticky note or a checkbox to a card. Image, audio and pdf notes need an asset and are not available here. */
    addCardboardNote(gridId: string, cellId: string, note: { kind: 'sticky' | 'checkbox'; title?: string; content?: string; color?: string; checked?: boolean }): Promise<CardboardCell>;

    /** Removes a note from a card. */
    deleteCardboardNote(gridId: string, cellId: string, noteId: string): Promise<CardboardCell>;

    /** Change the title, text, colour or tick of a note on a card. What is left out stays. */
    updateCardboardNote(gridId: string, cellId: string, noteId: string, changes: CardboardNoteChanges): Promise<CardboardCell>;

    /** Shows or hides the row and/or column headers of a cardboard. What is left out stays. Returns what is visible now. */
    setCardboardHeadersVisibility(gridId: string, visibility: { rows?: boolean; columns?: boolean }): Promise<{ rows: boolean; columns: boolean }>;

    /** Creates a plot grid with the chapters column and two empty plot columns, three rows. */
    createPlotGrid(name: string): Promise<PlotGrid>;

    /** Renames a plot grid. */
    renamePlotGrid(gridId: string, name: string): Promise<void>;

    /** Deletes a plot grid with everything in it. */
    deletePlotGrid(gridId: string): Promise<void>;

    /** Adds a plot column at the right and returns it. */
    addPlotGridColumn(gridId: string, name?: string): Promise<PlotGridColumn>;

    /** Renames a column. */
    renamePlotGridColumn(gridId: string, columnId: string, name: string): Promise<void>;

    /** Deletes a column and its cells. The chapters column (position 0) cannot be deleted. */
    deletePlotGridColumn(gridId: string, columnId: string): Promise<void>;

    /** Adds a row at the bottom. */
    addPlotGridRow(gridId: string): Promise<void>;

    /** Deletes a row and its cells. The rows below move up, and so do the banners anchored below it. */
    deletePlotGridRow(gridId: string, rowIndex: number): Promise<void>;

    /**
     * Sets the cell of a column and a row, creating it if needed. A `chapter` cell only fits in the
     * chapters column (position 0) and needs the chapter id in `referenceId`; a `note` cell fits anywhere else.
     */
    setPlotGridCell(gridId: string, columnId: string, rowIndex: number, cell: { type: 'unassigned' | 'chapter' | 'note'; referenceId?: string; content?: string; color?: string }): Promise<PlotGridCell>;

    /** Empties a cell. */
    clearPlotGridCell(gridId: string, cellId: string): Promise<void>;

    /** Adds a banner above a row (an act, a part). `rowIndex` equal to the row count puts it after the last row. */
    addPlotGridRowNote(gridId: string, rowIndex: number, note?: { content?: string; color?: string; height?: number }): Promise<{ id: string; rowIndex: number; content: string; color?: string; height?: number }>;

    /** Changes the text, color or height of a banner. */
    updatePlotGridRowNote(gridId: string, noteId: string, changes: { content?: string; color?: string; height?: number }): Promise<void>;

    /** Deletes a banner. */
    deletePlotGridRowNote(gridId: string, noteId: string): Promise<void>;

    /** Swaps a row with the one above or below. */
    movePlotGridRow(gridId: string, rowIndex: number, direction: 'up' | 'down'): Promise<boolean>;

    /** Swaps a plot column with its neighbour. The chapters column stays where it is. */
    movePlotGridColumn(gridId: string, columnId: string, direction: 'left' | 'right'): Promise<boolean>;

    /** Inserts an empty chapters column first, for an old plot grid that lacks it; the others move one place right. */
    addPlotGridChaptersColumn(gridId: string): Promise<PlotGridColumn>;
  }

  // ─── Main API object ──────────────────────────────────────

  interface TinteroAPI {
    project: ProjectAPI;
    /** Derived questions answered in prose: chapters and characters resolved by name. */
    knowledge: KnowledgeAPI;
    /** Writing the structure around the prose: timelines, flow maps, collections, scenes, notes. */
    structure: StructureAPI;
    /** Writing the boards: the cardboard and the plot grids. */
    boards: BoardsAPI;
    fs: FileSystemAPI;
    ui: UIAPI;
    storage: StorageAPI;
    settings: SettingsAPI;
    app: AppAPI;
    backup: BackupAPI;
    events: EventsAPI;
    export: ExportAPI;
    import: ImportAPI;
    /** Live editor state: active document, open tabs, text selection, and write operations. */
    editor: EditorAPI;
    /** Marks and a 0-10 reading over the author's text, in the annotations panel. Never edits the text. */
    annotations: AnnotationsAPI;
    /** Project sources, citations in the text, and source providers such as Zotero. */
    citations: CitationsAPI;
    debug: DebugAPI;
    /** Stateless format converters between ProseMirror JSON, HTML, Markdown, and plain text. */
    convert: ConvertAPI;
    /** Which surface this plugin instance is rendering on (a plugin can run several at once). */
    surface: 'sidebar' | 'app' | 'background' | 'dialog';
    /** Proxied HTTP access to the hosts declared in `network.domains`. */
    net: NetworkAPI;
    /** Control the host's background media player (public YouTube playback). */
    media: MediaAPI;
  }
}

// ─── Global declarations ──────────────────────────────────

/** The main Tintero Plugin API. Available globally inside plugin iframes. */
declare const tintero: TinteroSDK.TinteroAPI;

/**
 * Base class for Tintero plugins.
 * Create an instance, override lifecycle methods, then call registerPlugin().
 */
declare class TinteroPlugin {
  /** Called when the plugin is activated. Initialize your UI and load data here. */
  onActivate(): void | Promise<void>;

  /** Called when the active project changes. Refresh your data and UI here. */
  onProjectChange(): void | Promise<void>;

  /** Called when the plugin is being deactivated. Clean up resources here. */
  onDeactivate(): void | Promise<void>;

  /** Legacy method for panel rendering. Use onActivate instead. */
  renderPanel(): void | Promise<void>;
}

/**
 * Register a plugin instance with Tintero.
 * This must be called exactly once per plugin. It triggers onActivate().
 */
declare function registerPlugin(plugin: TinteroPlugin): void;

/** Options for `project.searchProse()`. They exist so a search cannot read the whole manuscript. */
interface ProseSearchOptions {
    /** Maximum chapters to read. Defaults to 250. */
    maxChapters?: number;
    /** Maximum excerpts returned per chapter. Defaults to 3. */
    maxExcerptsPerChapter?: number;
    /** Restrict the search to these chapters. Omitted, it searches all of them. */
    chapterIds?: string[];
    /** Where to search: the chapters (default), the documents, or both. */
    in?: 'chapters' | 'docs' | 'all';
}

/** A chapter (or document) where the searched term occurs, with excerpts and positions. */
interface ProseSearchHit {
    /** The chapter. Absent on document hits. */
    chapterId?: string;
    /** The document, only when the search included documents. */
    docId?: string;
    title: string;
    /** Position of the chapter in the manuscript. */
    order: number;
    /** Whole-word occurrences across the whole chapter. */
    count: number;
    excerpts: string[];
    /** Where each occurrence is (the first 20). */
    occurrences?: TinteroSDK.TextOccurrence[];
}
