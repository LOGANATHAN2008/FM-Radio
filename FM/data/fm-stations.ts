export interface FMStation {
  id: string;
  name: string;
  url: string;
  description: string;
  country: string;
  language: string;
  logoUrl?: string;
}

export const languages = [
  { id: "Tamil", label: "தமிழ்" },
  { id: "Telugu", label: "తెలుగు" },
  { id: "Kannada", label: "ಕನ್ನಡ" },
  { id: "Hindi", label: "हिंदी" },
  { id: "Malayalam", label: "മലയാളം" },
];

export const stations: FMStation[] = [
  // Tamil
  { id: "t1", name: "Tamilmurasam", url: "https://tamilmurasam.radioca.st/stream", description: "Leading Tamil Nation Radio In Norway!", country: "Norway", language: "Tamil" },
  { id: "t2", name: "TAMIL AI FM", url: "https://servidor23.brlogic.com:7072/live", description: "24hrs Tamil Digital Radio from Malaysia", country: "Malaysia", language: "Tamil" },
  { id: "t3", name: "CMR Tamil HD", url: "https://live.cmr24.fm/CMR/TamilHD-MQ/icecast.audio", description: "Canadian Multicultural Radio Tamil HD", country: "Canada", language: "Tamil" },
  
  // Telugu
  { id: "te1", name: "Radiosai Telugu", url: "https://stream.radiosai.org:8020/", description: "Radiosai Telugu Stream", country: "India", language: "Telugu" },
  { id: "te2", name: "Shalom Beats Radio Telugu", url: "http://rd.shalombeatsradio.com:9190/stream", description: "Shalom Beats Radio Telugu", country: "India", language: "Telugu" },
  { id: "te3", name: "Kushi FM", url: "https://fm.thamizhinifm.com/listen/kushifm/radio.mp3", description: "Telugu FM, Online Telugu FM, Telangana FM, Hyderabad FM", country: "India", language: "Telugu" },

  // Hindi
  { id: "h1", name: "Hindi Desi Bollywood Evergreen Hits", url: "https://cast2.asurahosting.com/proxy/hindi/stream", description: "Best of Hindi Desi Bollywood Evergreen Hits", country: "India", language: "Hindi" },
  { id: "h2", name: "Mixify Hindi Hits", url: "https://server.mixify.in/listen/new_hits/radio.mp3", description: "Hindi Radio Station", country: "India", language: "Hindi" },
  { id: "h3", name: "Mixify 90's Hits", url: "https://server.mixify.in/listen/listen/radio.mp3", description: "Hindi Radio Station", country: "India", language: "Hindi" },
  { id: "h4", name: "Hand of Jesus Hindi Christian Radio", url: "http://66.55.145.43:7606/", description: "Hand of Jesus Hindi Christian Radio", country: "India", language: "Hindi" },

  // Malayalam
  { id: "m1", name: "Revive Radio Malayalam", url: "https://gains.reviveradio.net/proxy/revivemalayalam/stream", description: "Revive Radio Malayalam", country: "India", language: "Malayalam" },
  { id: "m2", name: "Radio Me Malayalam", url: "https://freestream.hu:9500/radiome", description: "Radio Me Malayalam", country: "India", language: "Malayalam" },
  { id: "m3", name: "Radio 98.6 FM Malayalam", url: "http://vokcast.bluecast.in:8227/986fm", description: "Radio 98.6 FM Malayalam", country: "India", language: "Malayalam" },
  { id: "m4", name: "Radio Delhi Malayalam", url: "http://94.23.30.114:8043/rdm", description: "Radio Delhi Malayalam", country: "India", language: "Malayalam" },
  { id: "m5", name: "Premam Fm", url: "https://fm.thamizhinifm.com/listen/thamizhinifm.com/radio.mp3", description: "Premam Fm", country: "India", language: "Malayalam" }
];
