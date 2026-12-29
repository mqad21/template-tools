import {
  Layout, Layers, FolderTree, Type, AlignLeft, Hash, Calculator, DollarSign, Mail, Link as LinkIcon,
  CircleDot, ChevronsUpDown, CheckSquare, ListChecks, ToggleLeft, SlidersHorizontal,
  Calendar, Clock, Image as ImageIcon, MapPin, StickyNote, PenLine, FileDigit, Code2, Star,
  type LucideIcon,
} from 'lucide-react'
import type { Component } from '@fasih-form-studio/shared'
import { generateUniqueDataKey } from './templateTree'

/** FASIH ComponentType numbers, taken from the FASIH designer's "Question Type" list. */
export const ComponentType = {
  Section: 1,
  Nested: 2,
  InnerHtml: 3,
  Variable: 4,
  NestedChild: 5,
  Action: 6,
  Date: 11,
  DateTimeLocal: 12,
  Time: 13,
  Month: 14,
  Week: 15,
  SingleCheck: 16,
  Toggle: 17,
  RangeSlider: 18,
  Url: 19,
  Currency: 20,
  ListTextRepeat: 21,
  ListSelectRepeat: 22,
  MultiSelect: 23,
  Masking: 24,
  Text: 25,
  Radio: 26,
  Select: 27,
  Number: 28,
  Checkbox: 29,
  TextArea: 30,
  Email: 31,
  Photo: 32,
  Gps: 33,
  Csv: 34,
  Now: 35,
  Signature: 36,
  Unit: 37,
  Decimal: 38,
  Group: 10,
} as const

export type PaletteGroupId = 'layout' | 'input' | 'choice' | 'special'

export interface ComponentTheme {
  bg: string
  text: string
  border: string
  borderAccent: string
  badge: string
  dot: string
  cardRing: string
}

export interface TypeMeta {
  name: string
  icon: LucideIcon
  category: PaletteGroupId | 'number' | 'datetime' | 'media' | 'calc'
  categoryName: string
  theme: ComponentTheme
}

export interface PaletteItem {
  type: number
  name: string
  description: string
  icon: LucideIcon
  group: PaletteGroupId
  keyBase: string
  theme?: ComponentTheme
}

export const THEMES = {
  layout: {
    bg: 'bg-indigo-500/10 dark:bg-indigo-500/20',
    text: 'text-indigo-600 dark:text-indigo-400',
    border: 'border-indigo-500/30',
    borderAccent: 'border-l-indigo-500',
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-800',
    dot: 'bg-indigo-500',
    cardRing: 'ring-indigo-500/60',
  },
  text: {
    bg: 'bg-sky-500/10 dark:bg-sky-500/20',
    text: 'text-sky-600 dark:text-sky-400',
    border: 'border-sky-500/30',
    borderAccent: 'border-l-sky-500',
    badge: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800',
    dot: 'bg-sky-500',
    cardRing: 'ring-sky-500/60',
  },
  number: {
    bg: 'bg-emerald-500/10 dark:bg-emerald-500/20',
    text: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-500/30',
    borderAccent: 'border-l-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800',
    dot: 'bg-emerald-500',
    cardRing: 'ring-emerald-500/60',
  },
  choice: {
    bg: 'bg-amber-500/10 dark:bg-amber-500/20',
    text: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-500/30',
    borderAccent: 'border-l-amber-500',
    badge: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800',
    dot: 'bg-amber-500',
    cardRing: 'ring-amber-500/60',
  },
  datetime: {
    bg: 'bg-rose-500/10 dark:bg-rose-500/20',
    text: 'text-rose-600 dark:text-rose-400',
    border: 'border-rose-500/30',
    borderAccent: 'border-l-rose-500',
    badge: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800',
    dot: 'bg-rose-500',
    cardRing: 'ring-rose-500/60',
  },
  media: {
    bg: 'bg-purple-500/10 dark:bg-purple-500/20',
    text: 'text-purple-600 dark:text-purple-400',
    border: 'border-purple-500/30',
    borderAccent: 'border-l-purple-500',
    badge: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-800',
    dot: 'bg-purple-500',
    cardRing: 'ring-purple-500/60',
  },
  special: {
    bg: 'bg-cyan-500/10 dark:bg-cyan-500/20',
    text: 'text-cyan-600 dark:text-cyan-400',
    border: 'border-cyan-500/30',
    borderAccent: 'border-l-cyan-500',
    badge: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/70 dark:text-cyan-300 dark:border-cyan-800',
    dot: 'bg-cyan-500',
    cardRing: 'ring-cyan-500/60',
  },
} as const

export const PALETTE_GROUPS: {
  id: PaletteGroupId
  label: string
  sublabel: string
  icon: LucideIcon
  badgeClass: string
}[] = [
  { id: 'layout', label: 'Layout & Kontainer', sublabel: 'Struktur Seksi & Roster', icon: Layers, badgeClass: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' },
  { id: 'input', label: 'Input Teks & Nilai', sublabel: 'Field Pertanyaan Dasar', icon: Type, badgeClass: 'bg-sky-500/10 text-sky-600 dark:text-sky-400' },
  { id: 'choice', label: 'Pilihan & Opsi', sublabel: 'Radio, Multi & Dropdown', icon: CircleDot, badgeClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
  { id: 'special', label: 'Khusus & Media', sublabel: 'Tanggal, Foto, GPS & Rumus', icon: Star, badgeClass: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' },
]

export const PALETTE_ITEMS: PaletteItem[] = [
  // Layout & Container
  { type: ComponentType.Section, name: 'Blok / Section', description: 'Blok kuesioner level atas', icon: Layout, group: 'layout', keyBase: 'blok' },
  { type: ComponentType.Group, name: 'Sub-blok / Group', description: 'Pengelompokan pertanyaan', icon: FolderTree, group: 'layout', keyBase: 'sub_blok' },
  { type: ComponentType.Nested, name: 'Roster / Looping', description: 'Tabel berulang (nested)', icon: Layers, group: 'layout', keyBase: 'roster' },
  // Input Dasar
  { type: ComponentType.Text, name: 'Short Text', description: 'Teks satu baris', icon: Type, group: 'input', keyBase: 'teks' },
  { type: ComponentType.TextArea, name: 'Long Text', description: 'Teks multi-baris', icon: AlignLeft, group: 'input', keyBase: 'teks_panjang' },
  { type: ComponentType.Number, name: 'Integer', description: 'Bilangan bulat', icon: Hash, group: 'input', keyBase: 'angka' },
  { type: ComponentType.Decimal, name: 'Decimal', description: 'Bilangan desimal', icon: Calculator, group: 'input', keyBase: 'desimal' },
  { type: ComponentType.Currency, name: 'Currency', description: 'Nilai rupiah', icon: DollarSign, group: 'input', keyBase: 'rupiah' },
  { type: ComponentType.Email, name: 'Email', description: 'Alamat email', icon: Mail, group: 'input', keyBase: 'email' },
  { type: ComponentType.Url, name: 'URL', description: 'Alamat website', icon: LinkIcon, group: 'input', keyBase: 'url' },
  // Pilihan
  { type: ComponentType.Radio, name: 'Single Choice', description: 'Radio, satu pilihan', icon: CircleDot, group: 'choice', keyBase: 'pilihan' },
  { type: ComponentType.Checkbox, name: 'Multiple Choice', description: 'Checkbox, banyak pilihan', icon: CheckSquare, group: 'choice', keyBase: 'pilihan_ganda' },
  { type: ComponentType.Select, name: 'Dropdown Select', description: 'Dropdown satu pilihan', icon: ChevronsUpDown, group: 'choice', keyBase: 'dropdown' },
  { type: ComponentType.MultiSelect, name: 'Multi Select', description: 'Dropdown banyak pilihan', icon: ListChecks, group: 'choice', keyBase: 'multi_select' },
  { type: ComponentType.Toggle, name: 'Toggle', description: 'Saklar on/off', icon: ToggleLeft, group: 'choice', keyBase: 'toggle' },
  { type: ComponentType.RangeSlider, name: 'Range Slider', description: 'Slider rentang angka', icon: SlidersHorizontal, group: 'choice', keyBase: 'slider' },
  // Khusus
  { type: ComponentType.Date, name: 'Date', description: 'Tanggal', icon: Calendar, group: 'special', keyBase: 'tanggal' },
  { type: ComponentType.Time, name: 'Time', description: 'Jam', icon: Clock, group: 'special', keyBase: 'jam' },
  { type: ComponentType.Photo, name: 'Image / Upload', description: 'Foto atau unggah gambar', icon: ImageIcon, group: 'special', keyBase: 'foto' },
  { type: ComponentType.Gps, name: 'Geolocation', description: 'Koordinat GPS', icon: MapPin, group: 'special', keyBase: 'geotag' },
  { type: ComponentType.Signature, name: 'Signature', description: 'Tanda tangan digital', icon: PenLine, group: 'special', keyBase: 'ttd' },
  { type: ComponentType.InnerHtml, name: 'Note / Label', description: 'Teks statis (HTML)', icon: StickyNote, group: 'special', keyBase: 'catatan' },
  { type: ComponentType.Variable, name: 'Variable', description: 'Variabel turunan', icon: FileDigit, group: 'special', keyBase: 'var' },
]

/** Icon + short name for every type (also those not offered in the palette). */
const EXTRA_TYPE_META: Record<number, { name: string; icon: LucideIcon }> = {
  [ComponentType.NestedChild]: { name: 'Nested Child', icon: Layers },
  [ComponentType.Action]: { name: 'Action', icon: Code2 },
  [ComponentType.DateTimeLocal]: { name: 'Date Time', icon: Calendar },
  [ComponentType.Month]: { name: 'Month', icon: Calendar },
  [ComponentType.Week]: { name: 'Week', icon: Calendar },
  [ComponentType.SingleCheck]: { name: 'Single Check', icon: CheckSquare },
  [ComponentType.ListTextRepeat]: { name: 'List Text Repeat', icon: ListChecks },
  [ComponentType.ListSelectRepeat]: { name: 'List Select Repeat', icon: ListChecks },
  [ComponentType.Masking]: { name: 'Masking', icon: Type },
  [ComponentType.Csv]: { name: 'CSV', icon: StickyNote },
  [ComponentType.Now]: { name: 'Now', icon: Clock },
  [ComponentType.Unit]: { name: 'Unit', icon: Star },
}

export function getTypeMeta(type: number): TypeMeta {
  const item = PALETTE_ITEMS.find(p => p.type === type)
  const name = item?.name ?? EXTRA_TYPE_META[type]?.name ?? `Type ${type}`
  const icon = item?.icon ?? EXTRA_TYPE_META[type]?.icon ?? Type

  // Resolve category and specific theme
  if (
    type === ComponentType.Section ||
    type === ComponentType.Group ||
    type === ComponentType.Nested ||
    type === ComponentType.NestedChild
  ) {
    return { name, icon, category: 'layout', categoryName: 'Layout & Container', theme: THEMES.layout }
  }

  if (
    type === ComponentType.Number ||
    type === ComponentType.Decimal ||
    type === ComponentType.Currency ||
    type === ComponentType.Unit
  ) {
    return { name, icon, category: 'number', categoryName: 'Angka & Keuangan', theme: THEMES.number }
  }

  if (
    type === ComponentType.Radio ||
    type === ComponentType.Checkbox ||
    type === ComponentType.Select ||
    type === ComponentType.MultiSelect ||
    type === ComponentType.Toggle ||
    type === ComponentType.SingleCheck ||
    type === ComponentType.RangeSlider ||
    type === ComponentType.ListSelectRepeat
  ) {
    return { name, icon, category: 'choice', categoryName: 'Pilihan & Opsi', theme: THEMES.choice }
  }

  if (
    type === ComponentType.Date ||
    type === ComponentType.DateTimeLocal ||
    type === ComponentType.Time ||
    type === ComponentType.Month ||
    type === ComponentType.Week ||
    type === ComponentType.Now
  ) {
    return { name, icon, category: 'datetime', categoryName: 'Tanggal & Waktu', theme: THEMES.datetime }
  }

  if (
    type === ComponentType.Photo ||
    type === ComponentType.Gps ||
    type === ComponentType.Signature
  ) {
    return { name, icon, category: 'media', categoryName: 'Media & Lokasi', theme: THEMES.media }
  }

  if (
    type === ComponentType.Variable ||
    type === ComponentType.Action ||
    type === ComponentType.InnerHtml ||
    type === ComponentType.Csv ||
    type === ComponentType.ListTextRepeat
  ) {
    return { name, icon, category: 'calc', categoryName: 'Logika & Keterangan', theme: THEMES.special }
  }

  // Default: text
  return { name, icon, category: 'input', categoryName: 'Input Teks', theme: THEMES.text }
}

export const CONTAINER_TYPES = new Set<number>([
  ComponentType.Section, ComponentType.Nested, ComponentType.NestedChild, ComponentType.Group,
])
export const isContainerType = (type: number) => CONTAINER_TYPES.has(type)

const OPTION_TYPES = new Set<number>([ComponentType.Radio, ComponentType.Select, ComponentType.Checkbox, ComponentType.MultiSelect])

/** Boilerplate for a new component, mirroring what the FASIH designer emits. */
export function createDefaultComponent(type: number, taken: Set<string>): Component {
  const item = PALETTE_ITEMS.find(p => p.type === type)
  const dataKey = generateUniqueDataKey(item?.keyBase ?? 'question', taken)

  if (type === ComponentType.Section) {
    return { label: 'BLOK BARU', dataKey, type, components: [] }
  }

  const base: Component = {
    label: type === ComponentType.InnerHtml ? '<div>Teks keterangan</div>' : 'New Question',
    type,
    dataKey,
    required: false,
    disablePaste: false,
    tabular: false,
    encrypted: false,
    enableRemark: false,
    presetMaster: false,
    disableInput: false,
    disableInitial: false,
    isCapital: false,
    isEditable: false,
    isEditableList: true,
  }

  if (isContainerType(type)) base.components = []
  if (OPTION_TYPES.has(type)) {
    base.options = [
      { label: '1. Pilihan 1', description: '', value: '1', open: false },
      { label: '2. Pilihan 2', description: '', value: '2', open: false },
    ]
    base.typeOption = 1
  }
  if (type === ComponentType.Currency) {
    base.rangeInput = [{ min: '0' }]
    base.currency = 'IDR'
    base.separatorFormat = 'id-ID'
  }
  if (type === ComponentType.Variable) {
    base.expression = ''
    base.render = false
    base.renderType = 1
  }
  if (type === ComponentType.Photo) base.client = 2
  if (type === ComponentType.ListTextRepeat) base.answer = [{ label: 'lastId#0', value: '0' }]
  return base
}
