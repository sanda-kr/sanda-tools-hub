import type { L } from "../site.ts";

export type Climate = "hot" | "mild" | "cold" | "rainy";
export type Activity = "business" | "beach" | "hiking" | "city" | "kids";
export type PackingInput = { days: number; climate: Climate; activities: Activity[]; laundry: boolean };
export type PackingItem = { id: string; label: L; qty: number };
export type PackingGroup = { id: "documents" | "clothes" | "toiletries" | "tech" | "health" | "extras"; items: PackingItem[] };

const t = (en: string, ko: string, ja: string): L => ({ en, ko, ja });

/** Builds a deterministic checklist. `laundry` caps daily clothing at 4 sets. */
export function buildChecklist(input: PackingInput): PackingGroup[] {
  const days = Math.min(60, Math.max(1, Math.round(input.days)));
  const sets = input.laundry ? Math.min(days, 4) : days;
  const has = (a: Activity) => input.activities.includes(a);
  const { climate } = input;
  const groups: PackingGroup[] = [
    { id: "documents", items: [
      { id: "passport", label: t("Passport or ID", "여권·신분증", "パスポート・身分証"), qty: 1 },
      { id: "cards", label: t("Payment cards and some cash", "카드와 약간의 현금", "カードと少しの現金"), qty: 1 },
      { id: "bookings", label: t("Booking confirmations (offline copy)", "예약 확인서(오프라인 사본)", "予約確認書(オフライン保存)"), qty: 1 },
      { id: "insurance", label: t("Travel insurance details", "여행자 보험 정보", "旅行保険の情報"), qty: 1 },
    ] },
    { id: "clothes", items: [
      { id: "underwear", label: t("Underwear", "속옷", "下着"), qty: sets + 1 },
      { id: "socks", label: t("Socks", "양말", "靴下"), qty: sets + 1 },
      { id: "tops", label: t("Tops", "상의", "トップス"), qty: sets },
      { id: "bottoms", label: t("Trousers / skirts", "하의", "ボトムス"), qty: Math.max(1, Math.ceil(sets / 2)) },
      { id: "sleepwear", label: t("Sleepwear", "잠옷", "パジャマ"), qty: days > 4 ? 2 : 1 },
      { id: "shoes", label: t("Comfortable walking shoes", "편한 신발", "歩きやすい靴"), qty: 1 },
    ] },
    { id: "toiletries", items: [
      { id: "toothbrush", label: t("Toothbrush and toothpaste", "칫솔·치약", "歯ブラシ・歯磨き粉"), qty: 1 },
      { id: "skincare", label: t("Skincare and deodorant", "스킨케어·데오드란트", "スキンケア・デオドラント"), qty: 1 },
      { id: "razor", label: t("Razor / hair care", "면도기·헤어용품", "カミソリ・ヘアケア"), qty: 1 },
    ] },
    { id: "tech", items: [
      { id: "phone-charger", label: t("Phone charger", "휴대폰 충전기", "スマホ充電器"), qty: 1 },
      { id: "power-bank", label: t("Power bank (carry-on only)", "보조배터리(기내 휴대)", "モバイルバッテリー(機内持ち込み)"), qty: 1 },
      { id: "adapter", label: t("Plug adapter", "멀티 어댑터", "変換プラグ"), qty: 1 },
    ] },
    { id: "health", items: [
      { id: "meds", label: t("Regular medication (+2 spare days)", "상비약·복용약(여유 2일분)", "常備薬・服用薬(予備2日分)"), qty: 1 },
      { id: "first-aid", label: t("Plasters and pain relief", "밴드·진통제", "絆創膏・鎮痛薬"), qty: 1 },
    ] },
    { id: "extras", items: [
      { id: "bottle", label: t("Reusable water bottle", "텀블러·물병", "マイボトル"), qty: 1 },
    ] },
  ];
  const add = (gid: PackingGroup["id"], item: PackingItem) => groups.find(g => g.id === gid)!.items.push(item);

  if (climate === "hot") {
    add("clothes", { id: "shorts", label: t("Shorts", "반바지", "ショートパンツ"), qty: Math.max(1, Math.ceil(sets / 2)) });
    add("health", { id: "sunscreen", label: t("Sunscreen SPF 30+", "자외선 차단제 SPF30+", "日焼け止め SPF30+"), qty: 1 });
    add("extras", { id: "sunglasses", label: t("Sunglasses and hat", "선글라스·모자", "サングラス・帽子"), qty: 1 });
  }
  if (climate === "cold") {
    add("clothes", { id: "coat", label: t("Warm coat", "따뜻한 외투", "防寒コート"), qty: 1 });
    add("clothes", { id: "thermal", label: t("Thermal base layers", "발열 내의", "保温インナー"), qty: Math.min(3, sets) });
    add("clothes", { id: "gloves", label: t("Gloves, hat and scarf", "장갑·비니·목도리", "手袋・ニット帽・マフラー"), qty: 1 });
    add("toiletries", { id: "lip-balm", label: t("Lip balm and hand cream", "립밤·핸드크림", "リップ・ハンドクリーム"), qty: 1 });
  }
  if (climate === "mild") add("clothes", { id: "light-jacket", label: t("Light jacket or cardigan", "가벼운 겉옷", "薄手の上着"), qty: 1 });
  if (climate === "rainy") {
    add("clothes", { id: "rain-jacket", label: t("Waterproof jacket", "방수 재킷", "防水ジャケット"), qty: 1 });
    add("extras", { id: "umbrella", label: t("Compact umbrella", "접이식 우산", "折りたたみ傘"), qty: 1 });
    add("extras", { id: "dry-bags", label: t("Zip bags for wet items", "젖은 옷용 지퍼백", "濡れ物用ジップ袋"), qty: 3 });
  }
  if (has("business")) {
    add("clothes", { id: "formal", label: t("Business outfits", "정장·비즈니스 복장", "ビジネスウェア"), qty: Math.min(days, 3) });
    add("tech", { id: "laptop", label: t("Laptop and charger", "노트북·충전기", "ノートPC・充電器"), qty: 1 });
  }
  if (has("beach")) {
    add("clothes", { id: "swimwear", label: t("Swimwear", "수영복", "水着"), qty: days > 3 ? 2 : 1 });
    add("extras", { id: "beach-towel", label: t("Quick-dry towel", "속건 타월", "速乾タオル"), qty: 1 });
    add("clothes", { id: "sandals", label: t("Sandals", "샌들", "サンダル"), qty: 1 });
  }
  if (has("hiking")) {
    add("clothes", { id: "hiking-shoes", label: t("Hiking shoes", "등산화", "登山靴"), qty: 1 });
    add("extras", { id: "daypack", label: t("Daypack", "보조 배낭", "デイパック"), qty: 1 });
    add("health", { id: "blister", label: t("Blister plasters", "물집 밴드", "靴擦れ用パッド"), qty: 1 });
  }
  if (has("city")) add("extras", { id: "tote", label: t("Foldable tote bag", "접이식 에코백", "折りたたみエコバッグ"), qty: 1 });
  if (has("kids")) {
    add("extras", { id: "snacks", label: t("Snacks and entertainment for kids", "아이 간식·놀잇감", "子どものおやつ・遊び道具"), qty: 1 });
    add("health", { id: "kids-meds", label: t("Children's medicine", "어린이 상비약", "子ども用常備薬"), qty: 1 });
  }
  if (input.laundry && days > 4) add("toiletries", { id: "detergent", label: t("Travel laundry detergent", "여행용 세제", "旅行用洗剤"), qty: 1 });
  return groups;
}

export function itemCount(groups: PackingGroup[]): number {
  return groups.reduce((s, g) => s + g.items.length, 0);
}
