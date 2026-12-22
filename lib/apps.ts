import type { L } from "./site.ts";

/**
 * SANDA app directory used by the hub, llms.txt and app cards.
 * Status text must stay honest: an app is only described as downloadable when a public build exists.
 */
export type SandaApp = {
  slug: string;
  name: L;
  category: L;
  summary: L;
  status: L;
  /** Free web tool on this site that relates to the app. */
  tool?: string;
};

const PRE: L = {
  en: "Pre-release · not yet in app stores",
  ko: "출시 준비 중 · 아직 앱스토어 미출시",
  ja: "リリース準備中 · ストア未公開",
};
const ANDROID_KO: L = {
  en: "Android direct download (APK) · Korean interface",
  ko: "Android 직접 설치(APK) 가능 · 한국어",
  ja: "Android 直接インストール(APK) · 韓国語表示",
};

export const APPS: SandaApp[] = [
  {
    slug: "fastwell", tool: "fasting-calculator",
    name: { en: "FastWell", ko: "FastWell", ja: "FastWell" },
    category: { en: "Intermittent fasting & hydration", ko: "간헐적 단식·수분 기록", ja: "断食・水分記録" },
    summary: {
      en: "Fasting timer with 14:10 to OMAD protocols, editable past start times and per-drink hydration factors. Records stay on the device.",
      ko: "14:10부터 OMAD까지 단식 타이머, 지난 시작 시각 수정, 음료별 수분 환산을 기기 안에 기록해요.",
      ja: "14:10からOMADまでの断食タイマー、過去の開始時刻の修正、飲み物別の水分換算を端末内に記録します。",
    },
    status: PRE,
  },
  {
    slug: "dosedock", tool: "pill-refill-calculator",
    name: { en: "DoseDock", ko: "DoseDock", ja: "DoseDock" },
    category: { en: "Medication & supplement reminders", ko: "복약·영양제 알림", ja: "服薬・サプリのリマインダー" },
    summary: {
      en: "Unlimited medications, take/snooze/skip with undo, stock that counts down as you log doses, and refill warnings. Lock-screen reminders can hide medication names.",
      ko: "약 개수 제한 없이 등록하고 복용·미룸·건너뜀을 기록해요. 복용하면 재고가 줄고 리필 시점을 알려 주며, 잠금화면 알림에서 약 이름을 숨길 수 있어요.",
      ja: "薬の登録数は無制限。服用・後で・スキップを記録すると在庫が減り、補充時期を知らせます。ロック画面の通知で薬名を隠せます。",
    },
    status: PRE,
  },
  {
    slug: "tunebeat", tool: "tuner-tone-metronome",
    name: { en: "TuneBeat", ko: "TuneBeat", ja: "TuneBeat" },
    category: { en: "Instrument tuner & metronome", ko: "악기 튜너·메트로놈", ja: "チューナー・メトロノーム" },
    summary: {
      en: "Chromatic tuner with A4 calibration (415–466 Hz), guitar, bass, ukulele and violin presets, reference tones, a metronome with tap tempo and a setlist.",
      ko: "A4 보정(415~466Hz) 크로매틱 튜너, 기타·베이스·우쿨렐레·바이올린 프리셋, 기준음, 탭 템포 메트로놈과 세트리스트를 담았어요.",
      ja: "A4較正(415〜466Hz)対応のクロマチックチューナー、ギター・ベース・ウクレレ・バイオリンのプリセット、基準音、タップテンポ付きメトロノームとセットリスト。",
    },
    status: PRE,
  },
  {
    slug: "somnilo", tool: "sleep-cycle-calculator",
    name: { en: "Somnilo", ko: "Somnilo", ja: "Somnilo" },
    category: { en: "Sleep sounds & alarm", ko: "수면 사운드·알람", ja: "睡眠サウンド・アラーム" },
    summary: {
      en: "Mix sleep sounds generated on the device and set a wake-up alarm that runs separately from playback. Not a medical device.",
      ko: "기기에서 만든 수면 사운드를 섞어 틀고, 기상 알람은 재생과 따로 맞춰요. 의료기기가 아니에요.",
      ja: "端末で生成した睡眠サウンドをミックスし、再生とは別に起床アラームを設定します。医療機器ではありません。",
    },
    status: PRE,
  },
  {
    slug: "rosemoon", tool: "cycle-window-estimator",
    name: { en: "Rosemoon", ko: "로즈문", ja: "Rosemoon" },
    category: { en: "Period tracker", ko: "생리 주기 기록", ja: "生理周期の記録" },
    summary: {
      en: "Period, symptom and temperature log stored on the device with optional PIN or biometric lock. No account. Predictions are estimates, not contraception.",
      ko: "생리·증상·기초체온 기록을 기기 안에 저장하고 PIN·생체 인증 잠금을 켤 수 있어요. 계정이 없고, 예측은 피임용이 아닌 참고값이에요.",
      ja: "生理・症状・基礎体温の記録を端末内に保存し、PINや生体認証でロックできます。アカウント不要。予測は避妊用ではない参考値です。",
    },
    status: PRE,
  },
  {
    slug: "moimsettle", tool: "group-split-calculator",
    name: { en: "Moimsettle", ko: "모임정산", ja: "Moimsettle" },
    category: { en: "Group expense splitting", ko: "공동 경비 정산", ja: "割り勘・グループ精算" },
    summary: {
      en: "Track shared trip and group expenses, see who owes whom, and mark repayments, all in an on-device database.",
      ko: "여행·모임 공동 경비를 기록하고 누가 누구에게 보내면 되는지 확인해 상환을 표시해요. 모두 기기 안에 저장돼요.",
      ja: "旅行やグループの共同経費を記録し、誰が誰に送ればよいかを確認して返済を記録します。データは端末内に保存されます。",
    },
    status: PRE,
  },
  {
    slug: "packready", tool: "packing-checklist-builder",
    name: { en: "Packready", ko: "짐챙김", ja: "Packready" },
    category: { en: "Packing lists", ko: "여행 준비물", ja: "旅行の持ち物リスト" },
    summary: {
      en: "Packing lists suggested from trip length and activities, with quantities and check-off status saved on the device.",
      ko: "여행 기간과 활동에 맞춰 준비물과 수량을 제안하고, 챙긴 항목을 기기에 저장해요.",
      ja: "旅行日数とアクティビティから持ち物と数量を提案し、チェック状態を端末に保存します。",
    },
    status: PRE,
  },
  {
    slug: "mililife", tool: "military-discharge-calculator",
    name: { en: "MiliLife", ko: "밀리라이프", ja: "MiliLife" },
    category: { en: "Military service in Korea", ko: "한국 군 복무", ja: "韓国の兵役" },
    summary: {
      en: "Service timeline, days until discharge and fitness goals for people serving in the Korean military.",
      ko: "복무 일정과 전역일까지 남은 시간, 체력 목표를 한곳에서 확인해요.",
      ja: "韓国で兵役中の人向けに、服務スケジュール、除隊までの日数、体力目標をまとめて確認できます。",
    },
    status: { en: "Korean only · not yet in app stores", ko: "한국어 전용 · 앱스토어 출시 전", ja: "韓国語のみ · ストア未公開" },
  },
  {
    slug: "hushmark", tool: "decibel-safety-guide",
    name: { en: "Hushmark", ko: "Hushmark", ja: "Hushmark" },
    category: { en: "Noise journal", ko: "생활 소음 일지", ja: "生活騒音の記録" },
    summary: {
      en: "Keep a dated journal of when noise happens, with an optional video saved separately on the device. Not a calibrated sound meter.",
      ko: "언제 어떤 소음이 났는지 글로 남기고 필요할 때 영상을 기기에 따로 보관해요. 공인 소음 측정기가 아니에요.",
      ja: "いつどんな騒音があったかを記録し、必要なら動画を端末に別保存します。校正済みの騒音計ではありません。",
    },
    status: PRE,
  },
  {
    slug: "sanda-ledger", tool: "monthly-budget-planner",
    name: { en: "SANDA Ledger", ko: "산다가계부", ja: "SANDA Ledger" },
    category: { en: "Personal budgeting", ko: "일상 가계부", ja: "家計簿" },
    summary: {
      en: "Record income and expenses, then reconcile the ledger with your actual balance at month end.",
      ko: "수입과 지출을 기록하고 월말에 장부가 실제 잔액과 맞는지 확인해요.",
      ja: "収入と支出を記録し、月末に帳簿と実際の残高が合っているかを確認します。",
    },
    status: ANDROID_KO,
  },
  {
    slug: "hakgisallim", tool: "monthly-budget-planner",
    name: { en: "Hakgisallim", ko: "학기살림", ja: "Hakgisallim" },
    category: { en: "Student budget", ko: "생활비 가계부", ja: "留学生の生活費管理" },
    summary: {
      en: "Semester budget for students abroad: KRW and USD transactions with your own exchange rate, plus planned expenses.",
      ko: "유학생을 위한 학기 예산: 직접 입력한 환율로 원화·달러 거래와 예정 지출을 관리해요.",
      ja: "留学生向けの学期予算。自分で入力した為替レートでウォン・ドルの取引と予定支出を管理します。",
    },
    status: PRE,
  },
  {
    slug: "malsseum-yeobaek",
    name: { en: "Malsseum Yeobaek", ko: "말씀여백", ja: "Malsseum Yeobaek" },
    category: { en: "Korean Bible & devotional journal", ko: "성경과 묵상 일기", ja: "韓国語聖書・ディボーション日記" },
    summary: {
      en: "Korean Revised Version (1961) Bible text bundled for offline reading, with a devotional and prayer journal in an encrypted on-device database.",
      ko: "개역한글판(1961) 성경 본문을 앱에 담아 인터넷 없이 읽고, 묵상·기도 일기를 암호화된 기기 안 데이터베이스에 저장해요.",
      ja: "韓国語聖書(開訳ハングル版・1961年)をオフラインで読め、ディボーション・祈りの日記を端末内の暗号化データベースに保存します。",
    },
    status: PRE,
  },
  {
    slug: "sanda-pocket",
    name: { en: "SANDA Pocket", ko: "산다포켓", ja: "SANDA Pocket" },
    category: { en: "Offline file library", ko: "오프라인 자료 보관", ja: "オフライン資料ライブラリ" },
    summary: {
      en: "Gather videos and PDFs into bundles and open them on the device without a connection. No sign-up.",
      ko: "영상과 PDF를 묶음으로 모아 인터넷 없이 기기에서 열어요. 가입이 필요 없어요.",
      ja: "動画やPDFをまとめて端末に保存し、オフラインで開けます。登録不要です。",
    },
    status: ANDROID_KO,
  },
  {
    slug: "folvilo",
    name: { en: "Folvilo", ko: "Folvilo", ja: "Folvilo" },
    category: { en: "Document & file tools", ko: "문서·파일 도구", ja: "文書・ファイルツール" },
    summary: {
      en: "Web tools for opening and converting work files. A separate mobile workspace is in development.",
      ko: "업무 파일을 열고 바꾸는 웹 도구예요. 모바일 작업공간은 따로 개발하고 있어요.",
      ja: "業務ファイルを開いて変換するWebツール。モバイル版は別途開発中です。",
    },
    status: { en: "Web available · mobile app in development", ko: "웹 이용 가능 · 모바일 앱 개발 중", ja: "Web版あり · モバイル版は開発中" },
  },
  {
    slug: "posecut",
    name: { en: "Posecut", ko: "포즈컷", ja: "Posecut" },
    category: { en: "Photo booth", ko: "셀프 포토부스", ja: "フォトブース" },
    summary: {
      en: "Pick a frame, shoot or import four photos and swap only the shots you want to retake.",
      ko: "프레임을 골라 네 컷을 찍거나 불러오고, 마음에 들지 않는 컷만 바꿔 한 장으로 남겨요.",
      ja: "フレームを選んで4枚を撮影または読み込み、撮り直したいカットだけ差し替えられます。",
    },
    status: PRE,
  },
];

export function appBySlug(slug: string): SandaApp {
  const app = APPS.find(a => a.slug === slug);
  if (!app) throw new Error("Unknown app " + slug);
  return app;
}
