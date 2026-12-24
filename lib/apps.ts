import type { L } from "./site.ts";

/**
 * SANDA app directory used by the hub, llms.txt and app cards.
 * Status text must stay honest: an app is only described as downloadable when a public build exists.
 */
export type SandaApp = {
  slug: string;
  identifier?: string;
  name: L;
  category: L;
  summary: L;
  status: L;
  /** Free web tool on this site that relates to the app. */
  tool?: string;
};

const t = (en: string, ko: string, ja: string): L => ({ en, ko, ja });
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
  {
    slug: "milevault", tool: "fuel-ev-cost-calculator",
    name: t("MileVault", "MileVault", "MileVault"),
    category: t("Vehicle log", "차량 관리", "車両記録"),
    summary: t("Keep fuel stops, EV charges and service intervals together on your device.", "주유·전기차 충전 내역과 정비 주기를 기기에 기록해요.", "給油、EV充電、整備の間隔を端末にまとめて記録します。"),
    status: PRE,
  },
  {
    slug: "streakgrid", tool: "quit-habit-savings-calculator",
    name: t("StreakGrid", "StreakGrid", "StreakGrid"),
    category: t("Habit tracker", "습관 기록", "習慣記録"),
    summary: t("Track habits across a 52-week grid and count days and money saved privately.", "52주 타일에 습관을 표시하고 중단한 기간과 절약액을 혼자 확인해요.", "52週のマスで習慣を振り返り、やめてからの日数と節約額を手元で確認します。"),
    status: PRE,
  },
  {
    slug: "passdeck", tool: "barcode-qr-generator",
    name: t("PassDeck", "PassDeck", "PassDeck"),
    category: t("Loyalty card wallet", "멤버십 지갑", "会員証ウォレット"),
    summary: t("Store membership barcodes and QR cards offline and present them on an ad-free scan screen.", "멤버십 바코드와 QR 카드를 기기에 보관하고 광고 없는 화면에서 보여줘요.", "会員証のバーコードとQRを端末に保存し、広告のない画面で提示します。"),
    status: PRE,
  },
  {
    slug: "tempohiit", tool: "tabata-hiit-timer",
    name: t("TempoHIIT", "TempoHIIT", "TempoHIIT"),
    category: t("Interval workouts", "인터벌 운동", "インターバル運動"),
    summary: t("Run Tabata, HIIT and boxing rounds offline with synthesized audio cues.", "합성음으로 운동과 휴식을 구분하며 타바타·HIIT·복싱을 오프라인으로 진행해요.", "合成音を合図にタバタ、HIIT、ボクシングをオフラインで進めます。"),
    status: PRE,
  },
  {
    slug: "subradar", tool: "subscription-burn-calculator",
    name: t("SubRadar", "SubRadar", "SubRadar"),
    category: t("Renewal reminders", "구독 갱신 알림", "更新通知"),
    summary: t("Track recurring costs and trial renewals on your device without linking a bank account.", "은행 연결 없이 구독 고정비와 무료 체험 갱신일을 기기에서 관리해요.", "銀行と連携せず、固定費や無料体験の更新日を端末で管理します。"),
    status: PRE,
  },
  {
    slug: "unitcraft", tool: "shoe-clothing-size-converter",
    name: t("UnitCraft", "UnitCraft", "UnitCraft"),
    category: t("Travel conversions", "여행 단위 변환", "旅行の換算"),
    summary: t("Convert shoe and clothing sizes, currencies and units and calculate tips and tax offline.", "신발·의류 사이즈, 통화와 단위를 바꾸고 팁과 세금을 오프라인에서 계산해요.", "靴や服のサイズ、通貨、単位を換算し、チップと税をオフラインで計算します。"),
    status: PRE,
  },
  {
    slug: "levelkit", tool: "slope-pitch-calculator",
    name: t("LevelKit", "LevelKit", "LevelKit"),
    category: t("Measuring tools", "측정 도구", "計測ツール"),
    summary: t("Use a bubble level, protractor, compass and ruler with local sensor processing.", "기기에서 센서 값을 처리하는 수평계·각도기·나침반·눈금자예요.", "端末でセンサー値を処理する水準器、分度器、コンパス、定規です。"),
    status: PRE,
  },
  {
    slug: "shiftflow", tool: "shift-night-pay-calculator",
    name: t("ShiftFlow", "ShiftFlow", "ShiftFlow"),
    category: t("Shift calendar", "교대 근무표", "シフト表"),
    summary: t("Plan rotating shifts, estimate night and weekly rest pay and export a calendar as ICS.", "교대 일정을 짜고 야간·주휴수당을 추산해요. 근무표는 ICS로 내보낼 수 있어요.", "交替勤務を計画し、深夜・週休手当を試算。予定をICSで出力できます。"),
    status: PRE,
  },
  {
    slug: "sociallens",
    name: t("SocialLens", "SocialLens", "SocialLens"),
    category: t("Social follow insights", "SNS 팔로우 분석", "SNSフォロー分析"),
    summary: t("Compare follows on device using official social network exports without sharing passwords.", "비밀번호를 입력하지 않고 SNS 공식 내보내기 파일로 팔로우 변화를 비교해요.", "パスワードを入力せず、公式のエクスポートからフォローの変化を端末で比較します。"),
    status: PRE,
  },
  {
    slug: "rowdoro",
    name: t("Rowdoro", "Rowdoro", "Rowdoro"),
    category: t("Database browser", "데이터베이스 탐색", "データベース閲覧"),
    summary: t("Browse PostgreSQL, MariaDB and SQLite directly without a SANDA relay.", "중계 서버 없이 PostgreSQL·MariaDB·SQLite를 직접 살펴봐요.", "中継サーバーなしでPostgreSQL、MariaDB、SQLiteを閲覧します。"),
    status: PRE,
  },
  {
    slug: "nuvipet",
    name: t("Nuvipet", "Nuvipet", "Nuvipet"),
    category: t("Digital plant companion", "디지털 반려 식물", "デジタル植物"),
    summary: t("Care for a sprout and record moods and notes offline without ads or purchases.", "광고와 결제 없이 새싹을 돌보고 기분과 메모를 오프라인으로 남겨요.", "広告や課金なしで芽を育て、気分とメモをオフラインで記録します。"),
    status: PRE,
  },
  {
    slug: "cradlelog", tool: "baby-wake-window-calculator",
    name: t("CradleLog", "CradleLog", "CradleLog"),
    category: t("Baby care", "아기 돌봄", "育児"),
    summary: t("Track feeds, diaper changes, sleep and wake windows offline.", "수유·기저귀 교체·수면과 깨시를 오프라인에서 기록해요.", "授乳、おむつ交換、睡眠と起きている時間を端末で記録します。"),
    status: PRE,
  },
  {
    slug: "pawcare", tool: "pet-food-rer-calculator",
    name: t("PawCare", "PawCare", "PawCare"),
    category: t("Pet care", "반려동물 관리", "ペットケア"),
    summary: t("Keep vaccination, deworming and weight records alongside food estimates.", "접종·구충·체중 기록과 하루 사료량 추정치를 함께 확인해요.", "予防接種や駆虫、体重の記録とフードの目安をまとめます。"),
    status: PRE,
  },
  {
    slug: "freshshelf",
    name: t("FreshShelf", "FreshShelf", "FreshShelf"),
    category: t("Kitchen inventory", "식재료 재고", "食品の在庫"),
    summary: t("Organize expiry dates in the fridge, freezer and pantry and build a shopping list.", "냉장·냉동·실온 식재료의 소비기한을 관리하고 장보기 목록을 만들어요.", "冷蔵・冷凍・常温の食品の期限を管理し、買い物リストを作ります。"),
    status: PRE,
  },
  {
    slug: "pacebreath", tool: "box-breathing-pacer",
    name: t("PaceBreath", "PaceBreath", "PaceBreath"),
    category: t("Breathing timer", "호흡 타이머", "呼吸タイマー"),
    summary: t("Follow box, 4-7-8 and resonance rhythms with vibration cues offline.", "진동에 맞춰 박스·4-7-8·공명 호흡을 오프라인에서 연습해요.", "振動に合わせてボックス呼吸、4-7-8呼吸、共鳴呼吸をオフラインで練習します。"),
    status: PRE,
  },
  {
    slug: "taskforge",
    name: t("TaskForge", "TaskForge", "TaskForge"),
    category: t("Tasks & kanban", "할 일·칸반", "タスク・カンバン"),
    summary: t("Organize tasks on an offline board with dependencies and milestones.", "오프라인 칸반 보드에서 할 일의 선후 관계와 마일스톤을 관리해요.", "端末のカンバンでタスクの依存関係とマイルストーンを管理します。"),
    status: PRE,
  },
  {
    slug: "macrodock", tool: "tdee-macro-calculator",
    name: t("MacroDock", "MacroDock", "MacroDock"),
    category: t("Nutrition log", "영양 기록", "栄養記録"),
    summary: t("Log calories and macros and compare TDEE with a smoothed weight trend.", "열량과 영양소를 기록하고 TDEE와 체중 추세를 비교해요.", "カロリーと三大栄養素を記録し、TDEEと体重の傾向を比べます。"),
    status: PRE,
  },
  {
    slug: "ironset", tool: "barbell-plate-1rm-calculator",
    name: t("IronSet", "IronSet", "IronSet"),
    category: t("Strength training", "웨이트 트레이닝", "筋トレ"),
    summary: t("Save routines, log sets and check personal records, 1RM and plate pairs.", "루틴과 세트를 기록하고 개인 최고 기록·1RM·원판 조합을 확인해요.", "ルーティンとセットを記録し、自己ベスト、1RM、プレートの組み合わせを確認します。"),
    status: PRE,
  },
  {
    slug: "recallgrid", tool: "spaced-repetition-exam-planner",
    name: t("RecallGrid", "RecallGrid", "RecallGrid"),
    category: t("Flashcards", "암기 카드", "暗記カード"),
    summary: t("Study cloze cards offline with spaced reviews and an exam countdown.", "빈칸 카드와 간격 반복 복습으로 시험일까지 학습량을 관리해요.", "穴埋めカードと間隔反復で試験までの学習量を管理します。"),
    status: PRE,
  },
  {
    slug: "billcraft", tool: "freelance-invoice-tax-calculator",
    name: t("BillCraft", "BillCraft", "BillCraft"),
    category: t("Freelance billing", "견적·청구", "見積・請求"),
    summary: t("Track quotes, invoices, partial payments and outstanding balances locally.", "견적서와 청구서, 부분 입금과 미수금을 기기에서 관리해요.", "見積書、請求書、一部入金と未収残高を端末で管理します。"),
    status: PRE,
  },
  {
    slug: "cufflog", tool: "blood-pressure-map-checker",
    name: t("CuffLog", "CuffLog", "CuffLog"),
    category: t("Blood pressure diary", "혈압 일지", "血圧手帳"),
    summary: t("Enter home cuff readings by hand and prepare a report for your clinician.", "가정용 혈압계 수치를 직접 입력하고 진료용 기록을 정리해요.", "家庭用血圧計の値を手入力し、受診用の記録をまとめます。"),
    status: PRE,
  },
  {
    slug: "leafkeep", tool: "plant-watering-schedule-calculator",
    name: t("LeafKeep", "LeafKeep", "LeafKeep"),
    category: t("Plant care", "식물 관리", "植物の管理"),
    summary: t("Adjust watering intervals for season and pot material and keep a plant journal.", "계절과 화분 재질에 맞춰 물주기 간격을 조절하고 일지를 써요.", "季節と鉢の素材で水やり間隔を調整し、栽培日誌をつけます。"),
    status: PRE,
  },
  {
    slug: "pagepace", tool: "book-reading-speed-eta-calculator",
    name: t("PagePace", "PagePace", "PagePace"),
    category: t("Reading journal", "독서 기록", "読書記録"),
    summary: t("Time reading sessions, estimate completion and save notes by page.", "독서 시간을 재고 완독 시점을 예상하며 쪽별로 메모를 남겨요.", "読書時間を計り、読了時期を予測してページ別のメモを残します。"),
    status: PRE,
  },
  {
    slug: "hydrocup", tool: "caffeine-halflife-hydration-calculator",
    name: t("HydroCup", "HydroCup", "HydroCup"),
    category: t("Hydration & caffeine", "수분·카페인", "水分とカフェイン"),
    summary: t("Log drinks offline and see an estimate of caffeine remaining at bedtime.", "음료를 오프라인으로 기록하고 취침 시 남을 카페인 추정량을 확인해요.", "飲み物をオフラインで記録し、就寝時に残るカフェイン量を推定します。"),
    status: PRE,
  },
  {
    slug: "brewratio", tool: "coffee-brew-ratio-calculator",
    name: t("BrewRatio", "BrewRatio", "BrewRatio"),
    category: t("Coffee brewing", "커피 추출", "コーヒー抽出"),
    summary: t("Time each pour and keep grind settings and tasting notes by bean.", "푸어 시간을 재고 원두별 분쇄도와 시음 노트를 남겨요.", "注ぐ時間を計り、豆ごとに挽き目と味を記録します。"),
    status: PRE,
  },
  {
    slug: "packgram", tool: "ultralight-pack-weight-calculator",
    name: t("PackGram", "PackGram", "PackGram"),
    category: t("Backpacking", "백패킹", "バックパッキング"),
    summary: t("Build a gear locker and separate base weight from worn items and supplies.", "장비 목록을 만들고 기본 중량과 착용품, 소모품을 구분해요.", "装備を登録し、基本重量と着用品、消耗品を分けて集計します。"),
    status: PRE,
  },
  {
    slug: "debtsnow", tool: "debt-snowball-avalanche-calculator",
    name: t("DebtSnow", "DebtSnow", "DebtSnow"),
    category: t("Debt planning", "부채 상환 계획", "返済計画"),
    summary: t("Compare repayment plans offline without a bank login. Estimates only.", "은행 로그인 없이 오프라인에서 두 상환 방식의 예상 결과를 비교해요.", "銀行へのログインなしで返済計画の試算をオフラインで比較します。"),
    status: PRE,
  },
  {
    slug: "timebill", tool: "billable-hours-rounding-calculator",
    name: t("TimeBill", "TimeBill", "TimeBill"),
    category: t("Billable time", "청구 시간", "請求時間"),
    summary: t("Track client work, round each session and export timesheets.", "거래처별 작업 시간을 재고 건별로 올림해 작업 내역을 내보내요.", "顧客ごとの作業を計測し、記録ごとに切り上げて作業表を出力します。"),
    status: PRE,
  },
  {
    slug: "bakescale", tool: "bakers-percentage-recipe-scaler",
    name: t("BakeScale", "BakeScale", "BakeScale"),
    category: t("Recipe scaling", "레시피 환산", "レシピ換算"),
    summary: t("Scale a recipe from one ingredient and include starter flour and water in hydration.", "재료 하나에 맞춰 레시피를 바꾸고 발효종 속 밀가루와 물까지 반영해요.", "一つの材料を基準に分量を変え、発酵種の粉と水を加水率に含めます。"),
    status: PRE,
  },
  {
    slug: "linkguard", tool: "url-phishing-tracker-cleaner",
    name: t("LinkGuard", "LinkGuard", "LinkGuard"),
    category: t("Link privacy", "링크 개인정보 보호", "リンクのプライバシー"),
    summary: t("Inspect QR links, filter tracking keys and remove GPS metadata from photos locally.", "기기에서 QR 링크를 점검하고 추적 항목과 사진 GPS 정보를 제거해요.", "端末でQRのリンクを確認し、追跡項目や写真のGPS情報を削除します。"),
    status: PRE,
  },
  {
    slug: "framelab", tool: "game-edpi-cm360-converter",
    name: t("FrameLab", "FrameLab", "FrameLab"),
    category: t("Gaming measurements", "게임 성능 측정", "ゲーム計測"),
    summary: t("Measure frame times and reaction time and convert mouse sensitivity between games.", "프레임 시간과 반응 속도를 측정하고 게임 간 마우스 감도를 환산해요.", "フレーム時間と反応時間を測り、ゲーム間でマウス感度を換算します。"),
    status: PRE,
  },
  {
    slug: "achemap",
    name: t("AcheMap", "AcheMap", "AcheMap"),
    category: t("Headache diary", "두통 일지", "頭痛日記"),
    summary: t("Start a low-glare entry with one tap and record pain locations for a visit. No diagnosis.", "어두운 화면에서 한 번 눌러 기록을 시작하고 진료용으로 통증 부위를 정리해요. 진단 기능은 없어요.", "暗い画面でワンタップで記録を始め、受診用に痛む場所を整理します。診断機能はありません。"),
    status: PRE,
  },
  {
    slug: "cleanswipe",
    name: t("CleanSwipe", "CleanSwipe", "CleanSwipe"),
    category: t("Photo cleanup", "사진 정리", "写真の整理"),
    summary: t("Review duplicate photos and videos on device before sending selections to the system trash.", "기기에서 중복 사진과 영상을 확인하고 선택한 항목을 휴지통으로 옮겨요.", "端末で重複写真や動画を確認し、選択したものをゴミ箱に移します。"),
    status: PRE,
  },
  {
    slug: "disksweep",
    name: t("DiskSweep", "DiskSweep", "DiskSweep"),
    category: t("macOS storage", "macOS 저장 공간", "macOSストレージ"),
    summary: t("Map disk usage locally on a Mac and preview developer caches before moving them to Trash.", "Mac에서 디스크 사용량을 트리맵으로 보고 개발 캐시를 휴지통으로 옮기기 전에 확인해요.", "Macでディスク使用量をツリーマップで確認し、開発キャッシュをゴミ箱へ移す前に確認します。"),
    status: PRE,
  },
  {
    slug: "keepsafe",
    name: t("KeepSafe", "KeepSafe", "KeepSafe"),
    category: t("Home inventory", "가정 자산 관리", "家財管理"),
    summary: t("Keep appliance serial numbers, warranty dates and filter schedules offline.", "가전 일련번호와 보증 만료일, 필터 교체 일정을 오프라인으로 관리해요.", "家電の製造番号と保証期限、フィルター交換日をオフラインで管理します。"),
    status: PRE,
  },
  {
    slug: "vaultotp", tool: "totp-tester",
    name: t("VaultOTP", "VaultOTP", "VaultOTP"),
    category: t("2FA security vault", "2FA 보안 금고", "2FAセキュリティ金庫"),
    summary: t("Generate TOTP and HOTP offline and manage your own encrypted backup file.", "오프라인에서 TOTP·HOTP 코드를 생성하고 암호화 백업 파일을 직접 관리해요.", "オフラインでTOTP・HOTPを生成し、暗号化バックアップを自分で管理します。"),
    status: PRE,
  },
  {
    slug: "cleanday", tool: "quit-savings",
    name: t("CleanDay", "CleanDay", "CleanDay"),
    category: t("Quit & recovery", "습관 단절·회복", "禁酒・習慣断ち"),
    summary: t("Track multiple habits, time and money saved, daily check-ins and personal milestones.", "여러 습관의 경과 시간과 절약액, 매일의 기록과 이정표를 관리해요.", "複数の習慣の経過時間や節約額、毎日の記録と節目を管理します。"),
    status: PRE,
  },
  {
    slug: "moodpulse", tool: "mood-checkin",
    name: t("MoodPulse", "MoodPulse", "MoodPulse"),
    category: t("Mood & energy journal", "기분·에너지 일기", "気分・エネルギー日記"),
    summary: t("Compare mood and energy over 14 days, explore activity patterns and view a year in pixels.", "14일간의 기분과 에너지, 활동별 차이와 한 해의 기록을 색으로 살펴봐요.", "14日間の気分とエネルギー、活動別の違い、色で示した1年の記録を確認できます。"),
    status: PRE,
  },
  {
    slug: "wealthdeck", tool: "fire-calculator",
    name: t("WealthDeck", "WealthDeck", "WealthDeck"),
    category: t("Net worth & FIRE", "순자산·FIRE 관리", "純資産・FIRE管理"),
    summary: t("Record assets and debts in four currencies, track monthly net worth and model FIRE without a bank login.", "은행 로그인 없이 네 통화로 자산·부채를 기록하고 월별 순자산과 FIRE 목표를 살펴봐요.", "銀行ログインなしで4通貨の資産・負債を記録し、毎月の純資産とFIRE目標を確認できます。"),
    status: PRE,
  },
  {
    slug: "keythock", identifier: "kr.sanda.keythock", tool: "mechanical-keyboard-tester",
    name: t("KeyThock", "KeyThock", "KeyThock"),
    category: t("Mechanical keyboard", "기계식 키보드", "メカニカルキーボード"),
    summary: t(
      "KeyThock is designed for offline typing with eight switch sounds, five Korean layouts and one-tap snippets.",
      "8가지 타건음과 한글 자판 5종을 고르고, 자주 쓰는 문구를 오프라인에서 한 번에 입력하도록 설계했어요.",
      "8種類の打鍵音と5種類の韓国語配列を選び、オフラインで定型文をワンタップ入力できる設計です。",
    ),
    status: PRE,
  },
  {
    slug: "cueprompt", identifier: "kr.sanda.cueprompt", tool: "teleprompter-online",
    name: t("CuePrompt", "CuePrompt", "CuePrompt"),
    category: t("Script rehearsal", "대본 리허설", "台本リハーサル"),
    summary: t("Rehearse saved scripts with timed pauses, stage cues and a mirrored reading surface.", "저장한 대본에 멈춤 시간과 연출 지시를 넣고 반전 화면으로 연습해요.", "保存した台本に間や演出の指示を入れ、反転表示で練習できます。"),
    status: PRE,
  },
  {
    slug: "sunarc", identifier: "kr.sanda.sunarc", tool: "golden-hour-calculator",
    name: t("SunArc", "SunArc", "SunArc"),
    category: t("Sun & shadow planner", "태양·그림자 플래너", "太陽と影の撮影計画"),
    summary: t("Save shooting locations, check sun and moon paths and estimate when a building blocks direct light.", "촬영 장소를 저장하고 해와 달의 경로, 건물이 햇빛을 가리는 시간을 확인해요.", "撮影地を保存し、太陽と月の軌道や建物が日差しを遮る時間を確認できます。"),
    status: PRE,
  },
  {
    slug: "tapecut", identifier: "kr.sanda.tapecut", tool: "audio-wav-trimmer",
    name: t("TapeCut", "TapeCut", "TapeCut"),
    category: t("Voice recorder & WAV editor", "음성 녹음·WAV 편집", "音声録音・WAV編集"),
    summary: t("Bookmark a take while recording, loop a passage and save an edited mono WAV copy.", "녹음 중에 북마크를 찍고 구간을 반복해서 들은 뒤 편집본을 모노 WAV로 저장해요.", "録音中に目印を付け、区間を繰り返し聴いて編集結果をモノラルWAVに保存できます。"),
    status: PRE,
  },
  {
    slug: "coredrill", identifier: "kr.sanda.coredrill", tool: "earth-drill-simulator",
    name: t("CoreDrill", "CoreDrill", "CoreDrill"),
    category: t("Offline drilling game", "오프라인 땅파기 게임", "オフライン掘削ゲーム"),
    summary: t(
      "Build a mining crew, turn spare ore into upgrade materials and challenge eight guardians. Export your progress as a JSON file.",
      "채굴대를 꾸리고 남는 광석을 강화 재료로 바꿔 수호자 8명에게 도전하세요. 진행 기록은 JSON 파일로 백업할 수 있어요.",
      "採掘隊を編成し、余った鉱石を強化素材に変えて8体の守護者に挑戦。進行状況をJSONファイルに保存できます。",
    ),
    status: PRE,
  },
];

export function appBySlug(slug: string): SandaApp {
  const app = APPS.find(a => a.slug === slug);
  if (!app) throw new Error("Unknown app " + slug);
  return app;
}
