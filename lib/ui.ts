import type { L, Locale } from "./site.ts";

const t = (en: string, ko: string, ja: string): L => ({ en, ko, ja });

export const UI = {
  brand: t("SANDA Tools", "SANDA 도구", "SANDA ツール"),
  navTools: t("Tools", "도구", "ツール"),
  navGuides: t("Comparisons", "비교 가이드", "比較ガイド"),
  navApps: t("Apps", "앱", "アプリ"),
  language: t("Language", "언어", "言語"),
  skip: t("Skip to content", "본문 바로가기", "本文へスキップ"),
  heroKicker: t("Free browser tools · no sign-up", "무료 브라우저 도구 · 가입 없음", "無料ブラウザツール · 登録不要"),
  heroTitle: t(
    "Everyday calculators that run in your browser",
    "브라우저에서 바로 쓰는 생활 계산기",
    "ブラウザですぐ使える生活計算ツール",
  ),
  heroLead: t(
    "Fasting windows, pill refills, sleep cycles, tuning tones, group splits and more. Nothing you type leaves your device. When you want to keep a record, each tool points to the offline SANDA app made for it.",
    "단식 시간, 약 리필, 수면 주기, 기준음, 모임 정산까지. 입력한 값은 기기 밖으로 나가지 않아요. 기록을 남기고 싶다면 도구마다 연결된 오프라인 SANDA 앱을 확인하세요.",
    "断食時間、薬の補充、睡眠周期、基準音、割り勘など。入力内容は端末の外に出ません。記録を残したいときは、各ツールに対応するオフラインのSANDAアプリをご覧ください。",
  ),
  toolsHeading: t("Free tools", "무료 도구", "無料ツール"),
  guidesHeading: t("Offline app comparisons", "오프라인 앱 비교 가이드", "オフラインアプリ比較ガイド"),
  guidesLead: t(
    "What to check before choosing a fasting, medication, tuner, period or sleep app, and how SANDA's apps answer each point.",
    "단식·복약·튜너·생리 주기·수면 앱을 고르기 전에 확인할 점과 SANDA 앱의 답을 정리했어요.",
    "断食・服薬・チューナー・生理・睡眠アプリを選ぶ前に確認すべき点と、SANDAアプリの答えをまとめました。",
  ),
  appsHeading: t("SANDA apps", "SANDA 앱", "SANDA アプリ"),
  appsLead: t(
    "Small single-purpose apps that keep records on your phone. No account required. Status is shown honestly for each app.",
    "기록을 휴대폰 안에 두는 작은 단일 목적 앱이에요. 계정이 필요 없고, 앱마다 출시 상태를 그대로 표시해요.",
    "記録をスマホ内に保つ小さな単機能アプリです。アカウント不要。各アプリの提供状況をそのまま表示しています。",
  ),
  allApps: t("See all SANDA apps", "SANDA 앱 전체 보기", "SANDAアプリ一覧"),
  howHeading: t("How it works", "이렇게 쓰세요", "使い方"),
  how: [
    t("Open a tool. No sign-up, no install.", "도구를 열어요. 가입도 설치도 없어요.", "ツールを開きます。登録もインストールも不要です。"),
    t("Get the answer instantly, calculated on your device.", "기기에서 계산한 결과를 바로 확인해요.", "端末で計算した結果をすぐに確認できます。"),
    t("Want history and reminders? Try the matching SANDA app.", "기록과 알림이 필요하면 연결된 SANDA 앱을 확인하세요.", "記録や通知が必要なら、対応するSANDAアプリをご覧ください。"),
  ],
  home: t("Home", "홈", "ホーム"),
  howToUse: t("How to use", "사용 방법", "使い方"),
  faq: t("Frequently asked questions", "자주 묻는 질문", "よくある質問"),
  related: t("More free tools", "다른 무료 도구", "ほかの無料ツール"),
  relatedGuide: t("Comparison guide", "비교 가이드", "比較ガイド"),
  privacyBadge: t("Calculated in your browser · nothing sent", "브라우저에서 계산 · 전송 없음", "ブラウザ内で計算 · 送信なし"),
  ctaKicker: t("Keep it in an app", "앱으로 이어서 기록하기", "アプリで続けて記録"),
  ctaButton: t("View the official app page", "공식 앱 페이지 보기", "公式アプリページを見る"),
  ctaNote: t("Opens the SANDA website", "SANDA 홈페이지로 이동해요", "SANDAのWebサイトが開きます"),
  tryTool: t("Try the free tool", "무료 도구 써 보기", "無料ツールを試す"),
  compare: t("What to compare", "비교 항목", "比較項目"),
  colSanda: t("SANDA app", "SANDA 앱", "SANDAアプリ"),
  colCheck: t("What to check in other apps", "다른 앱에서 확인할 점", "他のアプリで確認すべき点"),
  trademark: t(
    "Product names mentioned are trademarks of their respective owners. SANDA is an independent developer and is not affiliated with them. Features and prices of other apps change; check their current terms.",
    "언급된 제품명은 각 소유자의 상표예요. SANDA는 독립 개발사로 이들과 관련이 없어요. 다른 앱의 기능과 가격은 바뀔 수 있으니 최신 조건을 확인하세요.",
    "記載の製品名は各所有者の商標です。SANDAは独立した開発者であり、これらとは無関係です。他のアプリの機能や価格は変わるため、最新の条件をご確認ください。",
  ),
  footerAbout: t(
    "Free tools by SANDA, a small software studio in Korea. No ads, no trackers and no cookies on this site.",
    "한국의 소프트웨어 스튜디오 SANDA가 만든 무료 도구예요. 이 사이트에는 광고·추적기·쿠키가 없어요.",
    "韓国の小さなソフトウェアスタジオSANDAによる無料ツールです。このサイトには広告・トラッカー・Cookieはありません。",
  ),
  footerCompany: t("SANDA website", "SANDA 홈페이지", "SANDA Webサイト"),
  openApp: t("App page", "앱 페이지", "アプリページ"),
  status: t("Status", "상태", "状況"),
  notFound: t("Page not found", "페이지를 찾을 수 없어요", "ページが見つかりません"),
} satisfies Record<string, L | L[]>;

export const LANG_LABEL: Record<Locale, string> = { en: "English", ko: "한국어", ja: "日本語" };
export const LANG_SHORT: Record<Locale, string> = { en: "EN", ko: "KO", ja: "JA" };
