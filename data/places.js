export const USERS = ["hmk", "leijie", "szp", "dwy"];

export const TAGS = ["shopping", "attraction", "nightlife", "food"];

export const TAG_COLORS = {
  shopping: "#e74c3c",
  attraction: "#3498db",
  nightlife: "#9b59b6",
  food: "#e67e22",
};

export const TAG_LABELS = {
  shopping: "购物 Shopping",
  attraction: "景点 Attraction",
  nightlife: "夜生活 Nightlife",
  food: "美食 Food",
};

export const USER_COLORS = {
  hmk: "#e74c3c",
  leijie: "#3498db",
  szp: "#2ecc71",
  dwy: "#f39c12",
};

export const SEOUL_CENTER = [37.555, 126.98];

export const places = [
  {
    id: 1,
    name_cn: "景福宫",
    name_en: "Gyeongbokgung Palace",
    full_address: "161 Sajik-ro, Jongno-gu, Seoul",
    district: "Jongno-gu",
    latitude: 37.5796,
    longitude: 126.977,
    tags: ["attraction"],
    description: "首尔最具代表性的朝鲜王宫，可体验守门将换岗仪式。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Gyeongbokgung+Palace+Seoul",
  },
  {
    id: 2,
    name_cn: "昌德宫",
    name_en: "Changdeokgung Palace",
    full_address: "99 Yulgok-ro, Jongno-gu, Seoul",
    district: "Jongno-gu",
    latitude: 37.5794,
    longitude: 126.991,
    tags: ["attraction"],
    description: "世界文化遗产，以秘苑后花园闻名，保存最完好的朝鲜王宫。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Changdeokgung+Palace+Seoul",
  },
  {
    id: 3,
    name_cn: "北村韩屋村",
    name_en: "Bukchon Hanok Village",
    full_address: "Bukchon-ro, Jongno-gu, Seoul",
    district: "Jongno-gu",
    latitude: 37.5831,
    longitude: 126.9836,
    tags: ["attraction"],
    description: "传统韩屋聚落，适合散步拍照，感受古韵与现代交融。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Bukchon+Hanok+Village+Seoul",
  },
  {
    id: 4,
    name_cn: "仁寺洞",
    name_en: "Insadong",
    full_address: "Insadong-gil, Jongno-gu, Seoul",
    district: "Jongno-gu",
    latitude: 37.5744,
    longitude: 126.9844,
    tags: ["shopping", "attraction"],
    description: "传统文化街区，茶馆、画廊和手工艺品店林立，适合选购纪念品。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Insadong+Seoul",
  },
  {
    id: 5,
    name_cn: "清溪川",
    name_en: "Cheonggyecheon Stream",
    full_address: "Cheonggyecheon-ro, Jung-gu, Seoul",
    district: "Jung-gu",
    latitude: 37.57,
    longitude: 126.9782,
    tags: ["attraction"],
    description: "市中心修复的城市溪流步道，白天夜晚皆适合悠闲散步。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Cheonggyecheon+Stream+Seoul",
  },
  {
    id: 6,
    name_cn: "明洞",
    name_en: "Myeongdong",
    full_address: "Myeongdong-gil, Jung-gu, Seoul",
    district: "Jung-gu",
    latitude: 37.5637,
    longitude: 126.984,
    tags: ["shopping", "food"],
    description: "首尔最热闹的购物区，美妆店和街头小吃高度集中。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Myeongdong+Seoul",
  },
  {
    id: 7,
    name_cn: "南山首尔塔",
    name_en: "N Seoul Tower",
    full_address: "105 Namsangongwon-gil, Yongsan-gu, Seoul",
    district: "Yongsan-gu",
    latitude: 37.5512,
    longitude: 126.9883,
    tags: ["attraction"],
    description: "首尔地标性观景塔，可俯瞰城市全景与璀璨夜景。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=N+Seoul+Tower",
  },
  {
    id: 8,
    name_cn: "南大门市场",
    name_en: "Namdaemun Market",
    full_address: "21 Namdaemunsijang 4-gil, Jung-gu, Seoul",
    district: "Jung-gu",
    latitude: 37.5594,
    longitude: 126.9774,
    tags: ["shopping", "food"],
    description: "拥有600年历史的韩国最大传统市场，商品种类极其丰富。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Namdaemun+Market+Seoul",
  },
  {
    id: 9,
    name_cn: "广藏市场",
    name_en: "Gwangjang Market",
    full_address: "88 Changgyeonggung-ro, Jongno-gu, Seoul",
    district: "Jongno-gu",
    latitude: 37.57,
    longitude: 126.999,
    tags: ["food", "attraction"],
    description: "首尔最知名的传统美食市场，绿豆煎饼和麻药紫菜饭卷必尝。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Gwangjang+Market+Seoul",
  },
  {
    id: 10,
    name_cn: "弘大",
    name_en: "Hongdae",
    full_address: "Hongik-ro, Mapo-gu, Seoul",
    district: "Mapo-gu",
    latitude: 37.5553,
    longitude: 126.9233,
    tags: ["nightlife", "food", "shopping"],
    description: "年轻潮流聚集地，街头表演、咖啡馆和夜店云集。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Hongdae+Seoul",
  },
  {
    id: 11,
    name_cn: "江南",
    name_en: "Gangnam",
    full_address: "Gangnam-daero, Gangnam-gu, Seoul",
    district: "Gangnam-gu",
    latitude: 37.4967,
    longitude: 127.0275,
    tags: ["shopping", "food"],
    description: "首尔现代商业核心区，高端购物与都市氛围并存。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Gangnam+Station+Seoul",
  },
  {
    id: 12,
    name_cn: "东大门设计广场",
    name_en: "Dongdaemun Design Plaza (DDP)",
    full_address: "281 Eulji-ro, Jung-gu, Seoul",
    district: "Jung-gu",
    latitude: 37.5669,
    longitude: 127.0094,
    tags: ["attraction", "shopping"],
    description: "扎哈·哈迪德设计的未来感地标建筑，常有展览与时尚活动。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Dongdaemun+Design+Plaza+Seoul",
  },
  {
    id: 13,
    name_cn: "乐天世界塔",
    name_en: "Lotte World Tower",
    full_address: "300 Olympic-ro, Songpa-gu, Seoul",
    district: "Songpa-gu",
    latitude: 37.5125,
    longitude: 127.1028,
    tags: ["attraction"],
    description: "韩国最高建筑，Seoul Sky观景台可360度俯瞰首尔全景。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Lotte+World+Tower+Seoul",
  },
  {
    id: 14,
    name_cn: "乐天世界",
    name_en: "Lotte World Adventure",
    full_address: "240 Olympic-ro, Songpa-gu, Seoul",
    district: "Songpa-gu",
    latitude: 37.5111,
    longitude: 127.098,
    tags: ["attraction"],
    description: "大型室内外主题乐园，适合各年龄段游客畅玩一整天。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Lotte+World+Adventure+Seoul",
  },
  {
    id: 15,
    name_cn: "国立中央博物馆",
    name_en: "National Museum of Korea",
    full_address: "137 Seobinggo-ro, Yongsan-gu, Seoul",
    district: "Yongsan-gu",
    latitude: 37.5239,
    longitude: 126.9803,
    tags: ["attraction"],
    description: "韩国规模最大的综合博物馆，系统展示韩国历史与文化。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=National+Museum+of+Korea+Seoul",
  },
  {
    id: 16,
    name_cn: "韩国战争纪念馆",
    name_en: "War Memorial of Korea",
    full_address: "29 Itaewon-ro, Yongsan-gu, Seoul",
    district: "Yongsan-gu",
    latitude: 37.534,
    longitude: 126.977,
    tags: ["attraction"],
    description: "全面展示韩国战争与军事历史的大型纪念馆，馆藏丰富。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=War+Memorial+of+Korea+Seoul",
  },
  {
    id: 17,
    name_cn: "梨泰院",
    name_en: "Itaewon",
    full_address: "Itaewon-ro, Yongsan-gu, Seoul",
    district: "Yongsan-gu",
    latitude: 37.534,
    longitude: 126.994,
    tags: ["nightlife", "food"],
    description: "国际化美食与夜生活街区，多元文化氛围浓厚。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Itaewon+Seoul",
  },
  {
    id: 18,
    name_cn: "汝矣岛汉江公园",
    name_en: "Yeouido Hangang Park",
    full_address: "330 Yeouidong-ro, Yeongdeungpo-gu, Seoul",
    district: "Yeongdeungpo-gu",
    latitude: 37.5277,
    longitude: 126.933,
    tags: ["attraction"],
    description: "汉江边最受欢迎的休闲公园，适合野餐、骑行和赏江景。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Yeouido+Hangang+Park+Seoul",
  },
  {
    id: 19,
    name_cn: "临津阁",
    name_en: "Imjingak (DMZ Gateway)",
    full_address: "177 Imjingak-ro, Munsan-eup, Paju-si, Gyeonggi-do",
    district: "Paju-si",
    latitude: 37.8896,
    longitude: 126.7401,
    tags: ["attraction"],
    description: "首尔出发DMZ一日游的主要起点，感受半岛分裂历史。",
    google_maps_url:
      "https://www.google.com/maps/search/?api=1&query=Imjingak+Paju",
  },
];
