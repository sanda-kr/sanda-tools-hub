import type { L } from "./site.ts";
import type { Faq } from "./tools.ts";

/**
 * Comparison guides. Rule: state only verified facts about SANDA apps, and describe other apps
 * as criteria to check rather than as claims about a specific product's current pricing.
 */
export type Row = { label: L; sanda: L; check: L };
export type Guide = {
  slug: string;
  app: string;
  tool?: string;
  /** Name of the well-known app people search for. */
  reference: string;
  title: L;
  description: L;
  lead: L;
  rows: Row[];
  sections: { h: L; p: L }[];
  faq: Faq[];
};

const t = (en: string, ko: string, ja: string): L => ({ en, ko, ja });

const ROW_ACCOUNT = (app: string): Row => ({
  label: t("Account", "계정", "アカウント"),
  sanda: t(`${app} has no sign-up or login.`, `회원가입·로그인 없이 바로 써요.`, `${app}は登録・ログイン不要です。`),
  check: t("Does the app require an email or social login before you can start?", "시작하기 전에 이메일·소셜 로그인을 요구하나요?", "使い始める前にメールやSNSログインが必要ですか？"),
});
const ROW_STORAGE = (app: string): Row => ({
  label: t("Where records live", "기록 저장 위치", "記録の保存先"),
  sanda: t(`Stored only on your device; ${app} does not send them to SANDA servers.`, `기기 안에만 저장하고 SANDA 서버로 보내지 않아요.`, `端末内にのみ保存し、SANDAのサーバーには送信しません。`),
  check: t("Are records synced to a company cloud by default? Can you export and delete them?", "기록이 기본으로 회사 클라우드에 동기화되나요? 내보내기·삭제가 쉬운가요?", "記録は標準で企業のクラウドに同期されますか？エクスポートや削除は簡単ですか？"),
});
const ROW_PRICE: Row = {
  label: t("Pricing model", "가격 구조", "料金体系"),
  sanda: t(
    "Core features free; a single one-time purchase removes ads in store builds. No subscription.",
    "핵심 기능은 무료이고, 스토어 버전에서는 한 번 구매로 광고를 없앨 수 있어요. 구독이 없어요.",
    "主要機能は無料。ストア版では1回の購入で広告を削除できます。サブスクなし。",
  ),
  check: t("Which features need a monthly or yearly subscription, and what does the free tier include?", "어떤 기능이 월·연 구독이 필요하고, 무료로 쓸 수 있는 범위는 어디까지인가요?", "どの機能に月額・年額のサブスクが必要で、無料版でどこまで使えますか？"),
};
const ROW_STATUS = (app: string, hasTool = true): Row => ({
  label: t("Availability", "이용 가능 여부", "提供状況"),
  sanda: t(
    `${app} is in pre-release and not yet in app stores.` + (hasTool ? " The free web tool on this site works today." : ""),
    "출시 준비 중이며 아직 앱스토어에 없어요." + (hasTool ? " 이 사이트의 무료 웹 도구는 지금 바로 쓸 수 있어요." : ""),
    `${app}はリリース準備中で、まだストアにありません。` + (hasTool ? "このサイトの無料Webツールは今すぐ使えます。" : ""),
  ),
  check: t("Available now on iOS and Android.", "iOS·Android에서 바로 설치할 수 있어요.", "iOS・Androidですぐに入手できます。"),
});

export const GUIDES: Guide[] = [
  {
    slug: "zero-fasting-offline-alternative",
    app: "fastwell",
    tool: "fasting-calculator",
    reference: "Zero",
    title: t(
      "Offline Alternative to Zero Fasting Tracker: No Account, No Subscription",
      "제로(Zero) 단식 앱 대안 — 계정·구독 없는 오프라인 단식 타이머",
      "Zero断食アプリの代替 — アカウント・サブスク不要のオフライン断食タイマー",
    ),
    description: t(
      "What to compare when choosing a fasting tracker, and how SANDA's FastWell handles accounts, data storage, hydration and pricing. Try the free fasting calculator now.",
      "단식 앱을 고를 때 비교할 점과 SANDA FastWell의 계정·데이터 저장·수분 기록·가격 구조를 정리했어요. 무료 단식 계산기를 지금 써 보세요.",
      "断食アプリを選ぶときの比較ポイントと、SANDA FastWellのアカウント・データ保存・水分記録・料金体系をまとめました。無料の断食計算機を今すぐ試せます。",
    ),
    lead: t(
      "Many people search for a fasting timer that works without signing up. FastWell is built around that: protocols from 14:10 to OMAD, editable past start times and a drink log with hydration factors, all stored on the phone.",
      "가입 없이 쓰는 단식 타이머를 찾는 사람이 많아요. FastWell은 14:10부터 OMAD까지의 방식, 지난 시작 시각 수정, 수분 환산 음료 기록을 모두 휴대폰 안에 저장하도록 만들었어요.",
      "登録なしで使える断食タイマーを探す人は多いです。FastWellは14:10からOMADまでの方式、過去の開始時刻の修正、水分換算付きの飲み物記録をすべてスマホ内に保存します。",
    ),
    rows: [
      ROW_ACCOUNT("FastWell"),
      ROW_STORAGE("FastWell"),
      {
        label: t("Editing past fasts", "지난 단식 수정", "過去の断食の修正"),
        sanda: t("Start and end times can be edited after the fact at no cost.", "시작·종료 시각을 나중에 무료로 수정할 수 있어요.", "開始・終了時刻を後から無料で修正できます。"),
        check: t("Is editing history or custom fasts part of a paid plan?", "기록 수정이나 맞춤 단식이 유료 기능인가요?", "履歴の修正やカスタム断食は有料プランですか？"),
      },
      {
        label: t("Hydration", "수분 기록", "水分記録"),
        sanda: t("Per-drink hydration factors, with milk, juice and soda flagged as breaking the fast.", "음료별 수분 환산 계수를 쓰고, 우유·주스·탄산음료는 단식 해제로 표시해요.", "飲み物別の水分換算係数を使い、牛乳・ジュース・炭酸飲料は断食終了として表示します。"),
        check: t("Do you need a separate water-tracking app?", "물 마시기 기록을 위해 앱을 따로 써야 하나요?", "水分記録に別のアプリが必要ですか？"),
      },
      ROW_PRICE,
      ROW_STATUS("FastWell"),
    ],
    sections: [
      {
        h: t("Why offline matters for a fasting log", "단식 기록이 오프라인이어야 하는 이유", "断食記録がオフラインであるべき理由"),
        p: t(
          "Fasting times, weight and drinks are personal health habits. Keeping them on the device means nothing to leak from a server, no account to delete later, and the timer works on a plane.",
          "단식 시간, 체중, 음료 기록은 개인 건강 습관이에요. 기기에만 두면 서버에서 유출될 일도, 나중에 계정을 지울 일도 없고 비행기 안에서도 타이머가 동작해요.",
          "断食時間、体重、飲み物の記録は個人的な健康習慣です。端末内に置けばサーバーから漏れる心配も、後でアカウントを削除する手間もなく、機内でもタイマーが動きます。",
        ),
      },
      {
        h: t("Try it without installing anything", "설치 없이 먼저 써 보기", "インストールせずに試す"),
        p: t(
          "The free fasting calculator on this site uses the same protocol and hydration rules as FastWell. It runs in your browser and saves nothing.",
          "이 사이트의 무료 단식 계산기는 FastWell과 같은 단식 방식·수분 규칙을 써요. 브라우저에서만 동작하고 아무것도 저장하지 않아요.",
          "このサイトの無料断食計算機はFastWellと同じ方式・水分ルールを使います。ブラウザ内で動作し、何も保存しません。",
        ),
      },
    ],
    faq: [
      {
        q: t("Is there a fasting app that works without an account?", "계정 없이 쓰는 단식 앱이 있나요?", "アカウントなしで使える断食アプリはありますか？"),
        a: t("FastWell is designed to work with no sign-up and stores everything on the device. It is in pre-release; the web calculator here works now.", "FastWell은 가입 없이 쓰고 모든 기록을 기기에 저장하도록 만들었어요. 출시 준비 중이며, 이 사이트의 웹 계산기는 지금 쓸 수 있어요.", "FastWellは登録不要で、すべて端末に保存する設計です。リリース準備中ですが、このサイトのWeb計算機は今すぐ使えます。"),
      },
      {
        q: t("Is FastWell affiliated with Zero?", "FastWell은 Zero와 관련이 있나요?", "FastWellはZeroと関係がありますか？"),
        a: t("No. Zero is a trademark of its owner. SANDA is an independent developer.", "아니요. Zero는 해당 소유자의 상표이며 SANDA는 독립 개발사예요.", "いいえ。Zeroは各所有者の商標であり、SANDAは独立した開発者です。"),
      },
    ],
  },
  {
    slug: "medisafe-offline-alternative",
    app: "dosedock",
    tool: "pill-refill-calculator",
    reference: "Medisafe",
    title: t(
      "Medisafe Alternative: Offline Pill Reminder with Unlimited Medications",
      "메디세이프(Medisafe) 대안 — 약 개수 제한 없는 오프라인 복약 알림",
      "Medisafeの代替 — 薬の数に制限のないオフライン服薬リマインダー",
    ),
    description: t(
      "Compare medication reminder apps on account requirements, medication limits, lock-screen privacy and refill tracking. See how DoseDock works and try the free refill calculator.",
      "복약 알림 앱을 계정, 약 등록 개수, 잠금화면 프라이버시, 리필 관리 기준으로 비교하고 DoseDock의 방식을 확인하세요. 무료 리필 계산기도 바로 쓸 수 있어요.",
      "服薬リマインダーをアカウント、登録数、ロック画面のプライバシー、補充管理で比較し、DoseDockの仕組みを確認できます。無料の補充日計算機もすぐ使えます。",
    ),
    lead: t(
      "A pill reminder should not limit how many medicines you can add or show drug names on a locked screen. DoseDock lets you add unlimited prescriptions and supplements, counts down stock as you log doses and warns before you run out.",
      "복약 알림 앱이 약 개수를 제한하거나 잠금화면에 약 이름을 드러내면 곤란하죠. DoseDock은 처방약·영양제를 개수 제한 없이 등록하고, 복용을 기록하면 재고를 줄여 떨어지기 전에 알려 줘요.",
      "服薬リマインダーが薬の数を制限したり、ロック画面に薬名を表示したりするのは困ります。DoseDockは処方薬・サプリを無制限に登録でき、服用を記録すると在庫が減り、なくなる前に知らせます。",
    ),
    rows: [
      ROW_ACCOUNT("DoseDock"),
      ROW_STORAGE("DoseDock"),
      {
        label: t("Number of medications", "등록 가능한 약 개수", "登録できる薬の数"),
        sanda: t("Unlimited prescriptions, vitamins and as-needed medicines.", "처방약·비타민·필요 시 복용약을 개수 제한 없이 등록해요.", "処方薬・ビタミン・頓服薬を無制限に登録できます。"),
        check: t("Is the free plan limited to a few medications?", "무료로는 몇 개까지만 등록할 수 있나요?", "無料プランでは数個までしか登録できませんか？"),
      },
      {
        label: t("Lock-screen privacy", "잠금화면 프라이버시", "ロック画面のプライバシー"),
        sanda: t("Discreet reminders that hide medication names are on by default.", "약 이름을 숨긴 알림이 기본으로 켜져 있어요.", "薬名を隠した通知が標準でオンです。"),
        check: t("Do notifications show the drug name to anyone who sees your phone?", "알림에 약 이름이 그대로 보이나요?", "通知に薬名がそのまま表示されますか？"),
      },
      {
        label: t("Ads and health data", "광고와 건강 정보", "広告と健康情報"),
        sanda: t("Medication names, doses and logs are never sent to ad or analytics SDKs. Ads, if enabled, are non-personalized and only on the settings screen.", "약 이름·용량·복용 기록은 광고·분석 SDK로 보내지 않아요. 광고는 비개인화 광고로 설정 화면에만 표시돼요.", "薬名・用量・服用記録は広告や分析SDKに送信しません。広告は非パーソナライズで設定画面のみに表示されます。"),
        check: t("Is medication data used for marketing or shared with partners?", "복약 정보가 마케팅이나 제휴사 공유에 쓰이나요?", "服薬データがマーケティングや提携先との共有に使われますか？"),
      },
      ROW_PRICE,
      ROW_STATUS("DoseDock"),
    ],
    sections: [
      {
        h: t("Refill tracking that does the maths", "계산까지 해 주는 리필 관리", "計算までしてくれる補充管理"),
        p: t(
          "Each logged dose subtracts from stock, undo restores it, and a warning card appears when the days left drop below your threshold. The free refill calculator here shows the same run-out maths.",
          "복용을 기록하면 재고가 줄고, 되돌리면 복원되며, 남은 일수가 기준보다 적어지면 경고 카드가 떠요. 이 사이트의 리필 계산기로 같은 계산을 해 볼 수 있어요.",
          "服用を記録すると在庫が減り、取り消すと戻り、残り日数が基準を下回ると警告カードが表示されます。このサイトの補充日計算機で同じ計算を試せます。",
        ),
      },
      {
        h: t("Reports for your doctor without a cloud account", "클라우드 계정 없이 의사에게 보여 줄 리포트", "クラウドなしで医師に見せるレポート"),
        p: t(
          "7- and 30-day adherence summaries export as CSV or printable text, so you choose exactly who receives them.",
          "7일·30일 복용 순응도 요약을 CSV나 인쇄용 텍스트로 내보내, 누구에게 줄지 직접 정해요.",
          "7日・30日の服薬順守率のまとめをCSVや印刷用テキストで書き出し、誰に渡すかを自分で決められます。",
        ),
      },
    ],
    faq: [
      {
        q: t("Is there a pill reminder with no medication limit and no subscription?", "약 개수 제한과 구독이 없는 복약 알림 앱이 있나요?", "薬の数の制限もサブスクもない服薬アプリはありますか？"),
        a: t("DoseDock is designed that way: unlimited medications, no account, and an optional one-time purchase to remove ads. It is in pre-release.", "DoseDock이 그렇게 설계됐어요. 약 개수 제한과 계정이 없고, 광고 제거는 선택형 1회 구매예요. 현재 출시 준비 중이에요.", "DoseDockはそのように設計されています。登録数無制限、アカウント不要、広告削除は任意の1回購入です。現在リリース準備中です。"),
      },
      {
        q: t("Does DoseDock replace medical advice?", "DoseDock이 의학적 조언을 대신하나요?", "DoseDockは医学的助言の代わりになりますか？"),
        a: t("No. It is a dose-logging aid. Follow your doctor's and pharmacist's instructions. Medisafe is a trademark of its owner; SANDA is not affiliated.", "아니요. 복용 기록 보조 도구예요. 의사·약사의 안내를 따르세요. Medisafe는 해당 소유자의 상표이며 SANDA와 관련이 없어요.", "いいえ。服用記録の補助ツールです。医師・薬剤師の指示に従ってください。Medisafeは各所有者の商標で、SANDAとは無関係です。"),
      },
    ],
  },
  {
    slug: "guitartuna-offline-alternative",
    app: "tunebeat",
    tool: "tuner-tone-metronome",
    reference: "GuitarTuna",
    title: t(
      "GuitarTuna Alternative: Offline Tuner with Every Tuning Unlocked + Metronome",
      "기타투나(GuitarTuna) 대안 — 모든 튜닝을 여는 오프라인 튜너·메트로놈",
      "GuitarTunaの代替 — 全チューニング開放のオフラインチューナー＋メトロノーム",
    ),
    description: t(
      "Compare tuner apps on locked tunings, A4 calibration, metronome features and pricing. See how TuneBeat works and play reference tones in your browser now.",
      "튜너 앱을 잠긴 튜닝, A4 보정, 메트로놈 기능, 가격 구조로 비교하고 TuneBeat의 방식을 확인하세요. 브라우저에서 기준음을 바로 들어 볼 수 있어요.",
      "チューナーアプリをロックされたチューニング、A4較正、メトロノーム機能、料金で比較し、TuneBeatの仕組みを確認できます。ブラウザで基準音をすぐに鳴らせます。",
    ),
    lead: t(
      "TuneBeat combines a chromatic tuner, instrument presets, reference tones and a metronome with tap tempo and a setlist. Alternate tunings such as Drop D, DADGAD and Open G are not locked behind a subscription.",
      "TuneBeat은 크로매틱 튜너, 악기 프리셋, 기준음, 탭 템포 메트로놈과 세트리스트를 한 앱에 담았어요. Drop D, DADGAD, Open G 같은 변칙 튜닝을 구독으로 잠그지 않아요.",
      "TuneBeatはクロマチックチューナー、楽器プリセット、基準音、タップテンポ付きメトロノームとセットリストを1つにまとめました。Drop D、DADGAD、Open Gなどの変則チューニングをサブスクでロックしません。",
    ),
    rows: [
      ROW_ACCOUNT("TuneBeat"),
      {
        label: t("Tunings", "튜닝 프리셋", "チューニング"),
        sanda: t("Guitar standard, Drop D, DADGAD, half-step down, Open G/D, Drop C, 7-string, bass, ukulele, violin and chromatic, all included.", "기타 표준, Drop D, DADGAD, 반음 다운, Open G/D, Drop C, 7현, 베이스, 우쿨렐레, 바이올린, 크로매틱 모두 포함이에요.", "ギター標準、Drop D、DADGAD、半音下げ、Open G/D、Drop C、7弦、ベース、ウクレレ、バイオリン、クロマチックをすべて搭載。"),
        check: t("Which tunings or instruments need a paid plan?", "어떤 튜닝·악기가 유료인가요?", "どのチューニングや楽器が有料ですか？"),
      },
      {
        label: t("A4 calibration", "A4 보정", "A4較正"),
        sanda: t("Adjustable from 415 to 466 Hz.", "415~466Hz로 조정할 수 있어요.", "415〜466Hzで調整できます。"),
        check: t("Can you set 442 Hz or baroque pitch?", "442Hz나 바로크 피치로 바꿀 수 있나요?", "442Hzやバロックピッチに設定できますか？"),
      },
      {
        label: t("Microphone not available", "마이크를 쓸 수 없을 때", "マイクが使えないとき"),
        sanda: t("Reference tones and the metronome work without microphone permission.", "마이크 권한 없이도 기준음과 메트로놈이 동작해요.", "マイク権限がなくても基準音とメトロノームが動作します。"),
        check: t("Does the app stop working if you deny the microphone?", "마이크를 거부하면 앱을 쓸 수 없나요?", "マイクを拒否すると使えなくなりますか？"),
      },
      ROW_PRICE,
      ROW_STATUS("TuneBeat"),
    ],
    sections: [
      {
        h: t("Tuning by ear in the browser", "브라우저에서 귀로 튜닝하기", "ブラウザで耳を使ってチューニング"),
        p: t(
          "The free tool on this site plays each string's exact pitch with WebAudio and includes a tap-tempo metronome. It is a quick way to tune when you do not have an app installed.",
          "이 사이트의 무료 도구는 WebAudio로 각 현의 정확한 음을 들려주고 탭 템포 메트로놈도 있어요. 앱이 없을 때 빠르게 튜닝할 수 있어요.",
          "このサイトの無料ツールはWebAudioで各弦の正確な音を鳴らし、タップテンポ付きメトロノームもあります。アプリがないときに手早くチューニングできます。",
        ),
      },
    ],
    faq: [
      {
        q: t("Is there a free guitar tuner with all tunings unlocked?", "모든 튜닝이 열려 있는 무료 기타 튜너가 있나요?", "全チューニングが使える無料ギターチューナーはありますか？"),
        a: t("TuneBeat includes every preset without a subscription; an optional one-time purchase only removes ads. It is in pre-release.", "TuneBeat은 구독 없이 모든 프리셋을 제공하고, 선택형 1회 구매는 광고만 없애요. 현재 출시 준비 중이에요.", "TuneBeatはサブスクなしで全プリセットを提供し、任意の1回購入は広告を消すだけです。現在リリース準備中です。"),
      },
      {
        q: t("Is TuneBeat affiliated with GuitarTuna?", "TuneBeat은 GuitarTuna와 관련이 있나요?", "TuneBeatはGuitarTunaと関係がありますか？"),
        a: t("No. GuitarTuna is a trademark of its owner. SANDA is an independent developer.", "아니요. GuitarTuna는 해당 소유자의 상표이며 SANDA는 독립 개발사예요.", "いいえ。GuitarTunaは各所有者の商標であり、SANDAは独立した開発者です。"),
      },
    ],
  },
  {
    slug: "flo-privacy-offline-alternative",
    app: "rosemoon",
    tool: "cycle-window-estimator",
    reference: "Flo",
    title: t(
      "Private Flo Alternative: Offline Period Tracker with No Account",
      "플로(Flo) 대안 — 계정 없는 오프라인 생리 주기 앱",
      "Floの代替 — アカウント不要のオフライン生理管理アプリ",
    ),
    description: t(
      "What to check in a period tracker if privacy matters: accounts, cloud sync, ads and app lock. See how Rosemoon keeps cycle data on your device and try the private cycle calculator.",
      "프라이버시가 중요하다면 생리 주기 앱에서 확인할 것: 계정, 클라우드 동기화, 광고, 앱 잠금. 로즈문이 주기 기록을 기기 안에 두는 방식을 보고, 전송 없는 주기 계산기를 써 보세요.",
      "プライバシーを重視するなら生理管理アプリで確認すべき点：アカウント、クラウド同期、広告、アプリロック。Rosemoonが記録を端末内に置く仕組みを確認し、送信なしの周期計算機を試せます。",
    ),
    lead: t(
      "Cycle data is among the most sensitive information on a phone. Rosemoon stores periods, symptoms and temperature only on the device, has no account, and can be locked with a PIN or biometrics.",
      "생리 주기 정보는 휴대폰 속 가장 민감한 정보 중 하나예요. 로즈문은 생리·증상·기초체온을 기기 안에만 저장하고, 계정이 없으며, PIN이나 생체 인증으로 잠글 수 있어요.",
      "生理周期の情報はスマホの中でも特に機微な情報です。Rosemoonは生理・症状・基礎体温を端末内にのみ保存し、アカウントがなく、PINや生体認証でロックできます。",
    ),
    rows: [
      ROW_ACCOUNT("Rosemoon"),
      ROW_STORAGE("Rosemoon"),
      {
        label: t("App lock", "앱 잠금", "アプリロック"),
        sanda: t("Optional PIN or biometric lock checked every time the app opens.", "PIN·생체 인증 잠금을 켜면 앱을 열 때마다 확인해요.", "PIN・生体認証ロックをオンにすると、起動のたびに確認します。"),
        check: t("Can you lock the app separately from the phone?", "휴대폰과 별도로 앱을 잠글 수 있나요?", "スマホとは別にアプリをロックできますか？"),
      },
      {
        label: t("Ads and health data", "광고와 건강 정보", "広告と健康情報"),
        sanda: t("Health data and notes are never used for ad targeting; ads are non-personalized and never on logging, calendar, lock or backup screens.", "건강 정보와 메모는 광고 타기팅에 쓰지 않아요. 광고는 비개인화이며 기록·달력·잠금·백업 화면에는 나오지 않아요.", "健康情報とメモを広告ターゲティングに使いません。広告は非パーソナライズで、記録・カレンダー・ロック・バックアップ画面には表示しません。"),
        check: t("Does the privacy policy allow sharing health data with advertising or analytics partners?", "개인정보 처리방침상 건강 정보를 광고·분석 업체와 공유할 수 있나요?", "プライバシーポリシーで健康情報を広告・分析企業と共有できますか？"),
      },
      ROW_PRICE,
      ROW_STATUS("Rosemoon"),
    ],
    sections: [
      {
        h: t("Predictions are estimates", "예측은 참고값이에요", "予測は参考値です"),
        p: t(
          "Rosemoon and the calculator on this site estimate dates from your own entries. They are not contraception and not a diagnosis; irregular cycles make estimates less reliable.",
          "로즈문과 이 사이트의 계산기는 입력한 기록으로 날짜를 추정해요. 피임이나 진단 수단이 아니며, 주기가 불규칙하면 정확도가 떨어져요.",
          "Rosemoonとこのサイトの計算機は入力した記録から日付を推定します。避妊や診断の手段ではなく、周期が不規則だと精度が下がります。",
        ),
      },
    ],
    faq: [
      {
        q: t("Which period tracker doesn't need an account?", "계정이 필요 없는 생리 주기 앱은?", "アカウント不要の生理管理アプリは？"),
        a: t("Rosemoon is designed with no account and on-device storage. It is in pre-release; the browser calculator here sends nothing anywhere.", "로즈문은 계정 없이 기기 안에 저장하도록 설계됐어요. 출시 준비 중이며, 이 사이트의 브라우저 계산기는 아무것도 전송하지 않아요.", "Rosemoonはアカウント不要・端末内保存の設計です。リリース準備中で、このサイトのブラウザ計算機は何も送信しません。"),
      },
      {
        q: t("Is Rosemoon affiliated with Flo?", "로즈문은 Flo와 관련이 있나요?", "RosemoonはFloと関係がありますか？"),
        a: t("No. Flo is a trademark of its owner. SANDA is an independent developer.", "아니요. Flo는 해당 소유자의 상표이며 SANDA는 독립 개발사예요.", "いいえ。Floは各所有者の商標であり、SANDAは独立した開発者です。"),
      },
    ],
  },
  {
    slug: "calm-offline-sleep-alarm-alternative",
    app: "somnilo",
    tool: "sleep-cycle-calculator",
    reference: "Calm",
    title: t(
      "Calm Alternative for Sleep Sounds & Alarm: Offline, No Subscription",
      "캄(Calm) 대안 — 구독 없는 오프라인 수면 사운드·알람",
      "Calmの代替 — サブスク不要のオフライン睡眠サウンド・アラーム",
    ),
    description: t(
      "Looking for sleep sounds and a wake-up alarm without a subscription? Compare what matters and see how Somnilo generates sounds on the device. Try the free sleep cycle calculator.",
      "구독 없이 수면 사운드와 기상 알람을 쓰고 싶다면 비교할 점을 확인하고, 기기에서 소리를 만드는 Somnilo를 살펴보세요. 무료 수면 사이클 계산기도 있어요.",
      "サブスクなしで睡眠サウンドと起床アラームを使いたいなら、比較ポイントと端末で音を生成するSomniloを確認してください。無料の睡眠サイクル計算機もあります。",
    ),
    lead: t(
      "Somnilo focuses on two things: mixing sleep sounds that are synthesized on the phone, and a wake-up alarm registered with the operating system so it rings even if playback has stopped.",
      "Somnilo는 두 가지에 집중해요. 휴대폰에서 합성한 수면 사운드를 섞어 트는 것, 그리고 재생이 멈춰도 울리도록 운영체제에 등록하는 기상 알람이에요.",
      "Somniloは2つに集中しています。スマホで合成した睡眠サウンドのミックス再生と、再生が止まっても鳴るようOSに登録する起床アラームです。",
    ),
    rows: [
      ROW_ACCOUNT("Somnilo"),
      {
        label: t("Sounds", "사운드", "サウンド"),
        sanda: t("Synthesized on the device, so they play offline with no downloads.", "기기에서 합성하므로 다운로드 없이 오프라인으로 재생돼요.", "端末で合成するため、ダウンロードなしでオフライン再生できます。"),
        check: t("Do sounds need streaming or a download, and are most behind a paywall?", "사운드가 스트리밍·다운로드가 필요하거나 대부분 유료인가요?", "サウンドはストリーミングやダウンロードが必要ですか？多くが有料ですか？"),
      },
      {
        label: t("Alarm", "알람", "アラーム"),
        sanda: t("Registered separately with the OS; alarms that fail to schedule are never shown as scheduled.", "운영체제 알람으로 따로 등록하고, 예약에 실패한 알람은 ‘예약됨’으로 표시하지 않아요.", "OSのアラームとして別に登録し、予約に失敗したアラームは「予約済み」と表示しません。"),
        check: t("Does the alarm depend on the app staying open?", "앱이 켜져 있어야 알람이 울리나요?", "アプリを開いたままでないとアラームが鳴りませんか？"),
      },
      {
        label: t("Ads", "광고", "広告"),
        sanda: t("Only on the sound list and settings screens, never during playback or on alarm screens.", "사운드 목록과 설정 화면에만 표시하고, 재생 중·알람 화면에는 표시하지 않아요.", "サウンド一覧と設定画面のみ。再生中やアラーム画面には表示しません。"),
        check: t("Can ads or upsells interrupt you at bedtime?", "잠들기 전에 광고나 결제 유도가 끼어드나요?", "就寝前に広告や課金案内が割り込みますか？"),
      },
      ROW_PRICE,
      ROW_STATUS("Somnilo"),
    ],
    sections: [
      {
        h: t("What Somnilo is not", "Somnilo가 하지 않는 것", "Somniloがしないこと"),
        p: t(
          "Somnilo does not measure or score your sleep and is not a medical device. If you want to plan bedtimes around 90-minute cycles, use the free sleep cycle calculator on this site.",
          "Somnilo는 수면을 측정하거나 점수를 매기지 않으며 의료기기가 아니에요. 90분 주기에 맞춰 취침 시각을 정하고 싶다면 이 사이트의 무료 수면 사이클 계산기를 쓰세요.",
          "Somniloは睡眠を測定・採点せず、医療機器ではありません。90分周期で就寝時刻を決めたいなら、このサイトの無料睡眠サイクル計算機を使ってください。",
        ),
      },
    ],
    faq: [
      {
        q: t("Is there a sleep sound app that works offline without a subscription?", "구독 없이 오프라인으로 쓰는 수면 사운드 앱이 있나요?", "サブスクなしでオフラインで使える睡眠サウンドアプリは？"),
        a: t("Somnilo synthesizes sounds on the device and has no subscription; an optional one-time purchase removes ads. It is in pre-release.", "Somnilo는 기기에서 소리를 합성하고 구독이 없어요. 선택형 1회 구매로 광고를 없앨 수 있어요. 현재 출시 준비 중이에요.", "Somniloは端末で音を合成し、サブスクはありません。任意の1回購入で広告を消せます。現在リリース準備中です。"),
      },
      {
        q: t("Is Somnilo affiliated with Calm?", "Somnilo는 Calm과 관련이 있나요?", "SomniloはCalmと関係がありますか？"),
        a: t("No. Calm is a trademark of its owner. SANDA is an independent developer.", "아니요. Calm은 해당 소유자의 상표이며 SANDA는 독립 개발사예요.", "いいえ。Calmは各所有者の商標であり、SANDAは独立した開発者です。"),
      },
    ],
  },
  {
    slug: "offline-korean-bible-journal",
    app: "malsseum-yeobaek",
    reference: "",
    title: t(
      "Offline Korean Bible & Devotional Journal App (Korean Revised Version)",
      "오프라인 성경 묵상 일기 앱 — 개역한글 성경과 암호화된 기도 노트",
      "オフラインで読める韓国語聖書とディボーション日記アプリ",
    ),
    description: t(
      "Read the Korean Revised Version Bible offline and keep a devotional, gratitude and prayer journal in an encrypted on-device database. No account. See how Malsseum Yeobaek works.",
      "개역한글 성경을 인터넷 없이 읽고, 묵상·감사·기도 일기를 암호화된 기기 안 데이터베이스에 남겨요. 계정이 없어요. 말씀여백을 소개해요.",
      "韓国語聖書(開訳ハングル版)をオフラインで読み、ディボーション・感謝・祈りの日記を端末内の暗号化データベースに残せます。アカウント不要。Malsseum Yeobaekを紹介します。",
    ),
    lead: t(
      "Malsseum Yeobaek bundles the Korean Revised Version (1961, Korean Bible Society) so Scripture opens without a connection, and keeps journal entries, prayers and answers in an encrypted SQLite database on the phone.",
      "말씀여백은 개역한글판(1961, 대한성서공회) 본문을 앱에 담아 인터넷 없이 성경을 열고, 묵상 일기·기도·응답 기록을 휴대폰 안 암호화된 SQLite 데이터베이스에 보관해요.",
      "Malsseum Yeobaekは開訳ハングル版(1961年、大韓聖書公会)を収録し、オフラインで聖書を開けます。日記・祈り・応答の記録はスマホ内の暗号化SQLiteデータベースに保存します。",
    ),
    rows: [
      ROW_ACCOUNT("Malsseum Yeobaek"),
      {
        label: t("Bible text", "성경 본문", "聖書本文"),
        sanda: t("Korean Revised Version, bundled for offline reading and used unaltered with attribution.", "개역한글판을 앱에 담아 오프라인으로 읽고, 출처를 밝혀 변경 없이 사용해요.", "開訳ハングル版を収録し、オフラインで読めます。出典を明記し改変せずに使用しています。"),
        check: t("Does reading require a connection or streaming?", "성경을 읽으려면 인터넷이 필요한가요?", "聖書を読むのにネット接続が必要ですか？"),
      },
      {
        label: t("Journal security", "일기 보안", "日記のセキュリティ"),
        sanda: t("Encrypted database (SQLCipher) with the key in the device's secure storage; optional biometric lock; password-encrypted backups.", "암호화된 데이터베이스(SQLCipher)에 저장하고 키는 기기 보안 저장소에 둬요. 생체 인증 잠금과 비밀번호 암호화 백업을 지원해요.", "暗号化データベース(SQLCipher)に保存し、鍵は端末の安全な領域に保管。生体認証ロックとパスワード暗号化バックアップに対応。"),
        check: t("Are prayers and notes stored in plain text or on a server?", "기도와 메모가 평문이나 서버에 저장되나요?", "祈りやメモは平文やサーバーに保存されますか？"),
      },
      {
        label: t("Ads", "광고", "広告"),
        sanda: t("Non-personalized, only in the guide area of the Today screen, at most twice a day; never while reading or writing.", "비개인화 광고를 ‘오늘’ 화면 하단 안내 영역에만 하루 최대 2회 요청하고, 읽기·쓰기 중에는 표시하지 않아요.", "非パーソナライズ広告を「今日」画面の案内エリアのみに1日最大2回。閲読・執筆中は表示しません。"),
        check: t("Do ads appear while you read or pray?", "읽거나 기도하는 중에 광고가 나오나요?", "読書や祈りの最中に広告が出ますか？"),
      },
      ROW_PRICE,
      ROW_STATUS("Malsseum Yeobaek", false),
    ],
    sections: [
      {
        h: t("Who it is for", "이런 분께 맞아요", "こんな方に"),
        p: t(
          "Korean-speaking Christians, including those abroad, who want a quiet daily devotional routine without social features, accounts or a cloud copy of their prayers.",
          "SNS 기능·계정·기도 내용의 클라우드 사본 없이 조용히 매일 묵상하고 싶은 한국어 사용 그리스도인(해외 거주자 포함)에게 맞아요.",
          "SNS機能やアカウント、祈りのクラウド保存なしに、静かに毎日のディボーションを続けたい韓国語話者のクリスチャン(海外在住者を含む)に向いています。",
        ),
      },
    ],
    faq: [
      {
        q: t("Which Bible translation does it use?", "어떤 성경 번역본을 쓰나요?", "どの聖書翻訳を使っていますか？"),
        a: t("The Korean Revised Version (성경전서 개역한글판), Korean Bible Society, 1961.", "성경전서 개역한글판(대한성서공회, 1961)이에요.", "開訳ハングル版(성경전서 개역한글판、大韓聖書公会、1961年)です。"),
      },
      {
        q: t("Can SANDA read my journal?", "SANDA가 내 일기를 볼 수 있나요?", "SANDAは日記を読めますか？"),
        a: t("No. There is no account or server for journal data. If you forget your backup password, SANDA cannot recover it.", "아니요. 일기를 위한 계정이나 서버가 없어요. 백업 비밀번호를 잊으면 SANDA도 복구할 수 없어요.", "いいえ。日記用のアカウントやサーバーはありません。バックアップのパスワードを忘れるとSANDAも復元できません。"),
      },
    ],
  },
];

export function guideBySlug(slug: string): Guide | undefined {
  return GUIDES.find(g => g.slug === slug);
}
