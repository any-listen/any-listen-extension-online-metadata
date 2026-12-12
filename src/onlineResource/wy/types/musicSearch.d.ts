export interface MusicSearch {
  code: number
  data: Data
  message: string
  trp: Trp
}

export interface Data {
  resources: Resource[]
  dslData: null
  totalCount: number
  hasMore: boolean
  tvCursor: null
  moreText: null
  queryRewrite: null
  searchQcReminder: null
  demote: boolean
  hlWords: string[]
  crossPlatformConfig: null
}

export interface Resource {
  resourceId: string
  dsl: DSL[]
  resourceType: string
  type: string
  resourceName: string
  action: ActionEnum
  actionType: ActionType
  baseInfo: BaseInfo
  extInfo: EXTInfo
  alg: string
  relatedResources: any[]
  idInList: string
  foldId: string
  noCopyrightRcmdStyle: number
}

export enum ActionEnum {
  PlayOneSong = 'play_one_song',
}

export enum ActionType {
  SearchActionPlay = 'search_action_play',
}

export interface BaseInfo {
  name: string
  mainTitle: null | string
  additionalTitle: null | string
  id: number
  pst: number
  t: number
  ar: Ar[]
  alia: string[]
  pop: number
  st: number
  rt: string
  fee: number
  v: number
  crbt: null
  cf: string
  al: Al
  dt: number
  h: L | null
  m: L | null
  l: L
  sq: L | null
  hr: L | null
  a: null
  cd: string
  no: number
  rtUrl: null
  ftype: number
  rtUrls: any[]
  djId: number
  copyright: number
  s_id: number
  mark: number
  originCoverType: number
  originSongSimpleData: OriginSongSimpleData | null
  tagPicList: null
  resourceState: boolean
  version: number
  songJumpInfo: null
  entertainmentTags: null
  awardTags: null
  displayTags: null
  artistClassics: boolean
  markTags: any[]
  songFeature: null
  single: number
  freePromotion: number
  noCopyrightRcmd: null
  rtype: number
  rurl: null
  mst: number
  cp: number
  mv: number
  publishTime: number
  privilege: Privilege
  tns?: string[]
}

export interface Al {
  id: number
  name: string
  picUrl: string
  tns: string[]
  pic_str: string
  pic: number
}

export interface Ar {
  id: number
  name: string
  tns: any[]
  alias: any[]
}

export interface L {
  br: number
  fid: number
  size: number
  vd: number
  sr: number
}

export interface OriginSongSimpleData {
  songId: number
  name: string
  artists: AlbumMeta[]
  albumMeta: AlbumMeta
}

export interface AlbumMeta {
  id: number
  name: string
}

export interface Privilege {
  id: number
  fee: number
  payed: number
  realPayed: number
  st: number
  pl: number
  dl: number
  sp: number
  cp: number
  subp: number
  cs: boolean
  maxbr: number
  fl: number
  pc: null
  toast: boolean
  flag: number
  paidBigBang: boolean
  preSell: boolean
  playMaxbr: number
  downloadMaxbr: number
  maxBrLevel: string
  playMaxBrLevel: string
  downloadMaxBrLevel: string
  plLevel: LLevel
  dlLevel: LLevel
  flLevel: LLevel
  rscl: null
  freeTrialPrivilege: FreeTrialPrivilege
  rightSource: number
  chargeInfoList: ChargeInfoList[]
  code: number
  message: null
  plLevels: null
  dlLevels: null
  ignoreCache: null
  bd: null
}

export interface ChargeInfoList {
  rate: number
  chargeUrl: null
  chargeMessage: null
  chargeType: number
}

export enum LLevel {
  Exhigh = 'exhigh',
  Hires = 'hires',
  None = 'none',
}

export interface FreeTrialPrivilege {
  resConsumable: boolean
  userConsumable: boolean
  listenType: null
  cannotListenReason: null
  playReason: null
  freeLimitTagType: null
}

export interface Module {
  id: PurpleID | null
  type: PurpleType
  modules: DSL[] | null
  action: ActionClass | null
  content: Content | null
  logInfo: LogInfo | null
}

export interface DSL {
  id: DSLID | null
  type: DSLType
  modules: Module[] | null
  action: null
  content: Content | null
  logInfo: null
}

export interface ActionClass {
  targetUrl: null
  clickEnable: boolean
  logInfo: null
}

export interface Content {
  imageUrl: null | string
  text: null | string
}

export enum PurpleID {
  Empty = '',
  More = 'more',
  NextPlay = 'next_play',
  SongAlbumLine = 'song_album_line',
}

export interface LogInfo {
  oid: OID
}

export enum OID {
  BtnMoreOperation = 'btn_more_operation',
  BtnNextPlay = 'btn_next_play',
}

export enum PurpleType {
  ImageMore = 'image_more',
  ImageNormal4 = 'image_normal_4',
  MixLine = 'mix_line',
  TitleLine = 'title_line',
}

export enum DSLID {
  DownloadStatus = 'download_status',
  Empty = '',
  HiRes = 'hi-res',
  Original = 'original',
  SearchSongRight = 'search_song_right',
  Sq = 'sq',
  Star = 'star',
  Text = 'text',
  Vip = 'vip',
  VipDownload = 'vip_download',
}

export enum DSLType {
  ImageCollect = 'image_collect',
  ImageDownload = 'image_download',
  Middle = 'middle',
  Right = 'right',
  TagStandardOfficial = 'tag_standard_official',
  TagStrong1 = 'tag_strong_1',
  TagWeak1 = 'tag_weak_1',
  TagWeak2 = 'tag_weak_2',
  TextDesc = 'text_desc',
  TextSubtitle = 'text_subtitle',
  TextTitle = 'text_title',
}

export interface EXTInfo {
  specialTags: any[]
  popularity: number
  privilege: Privilege
  noCopyRight: boolean
  hasNoCopyrightRcmd: boolean
  noCopyrightRcmdStyle: number
  showVideoTip: boolean
  algClickableTags: AlgClickableTag[]
  vertical: boolean
}

export interface AlgClickableTag {
  clickable: boolean
  boardId: null
  text: string
  url: null | string
  reasonId: null | string
  reasonType: number | null
  reasonTag: null
  sceneTag: null | string
  resourceId: string
}

export interface Trp {
  rules: string[]
}
