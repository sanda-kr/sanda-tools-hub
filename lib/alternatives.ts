import type { L } from "./site.ts";
import type { Faq } from "./tools.ts";

/**
 * Comparison guides. Rule: state only verified facts about SANDA apps, and describe other apps
 * with linked sources for any plan or pricing examples.
 */
export type Row = { label: L; sanda: L; check: L };
export type Guide = {
  dateModified?: string;
  slug: string;
  app: string;
  tool?: string;
  companions?: { app: string; tool: string }[];
  sources?: Record<string, string>;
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
  check: t("Is it available for your device and region?", "사용 중인 기기와 지역에서 설치할 수 있나요?", "お使いの端末と地域で入手できますか？"),
});

const PLAN_NOTE = t(
  "Prices are examples from the linked listings. Check your country, platform, billing period and renewal price before paying.",
  "링크된 판매처의 예시입니다. 결제 전 국가, 기기, 청구 주기와 갱신 가격을 확인하세요.",
  "リンク先の掲載例です。購入前に国、端末、請求周期、更新料金を確認してください。",
);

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
  {
    slug: "stocard-offline-barcode-wallet-alternative",
    app: "passdeck",
    tool: "barcode-qr-generator",
    reference: "Stocard",
    title: t("After Stocard, an offline barcode wallet alternative with PassDeck", "Stocard 종료 후 오프라인 바코드 지갑 대안 PassDeck", "Stocard終了後のオフライン会員証ウォレット候補 PassDeck"),
    description: t("Compare membership wallet options after Stocard with a test for static codes, offline checkout and phone changes.", "Stocard 종료 후 멤버십 지갑을 고를 때 고정 코드 지원, 오프라인 결제대 사용과 기기 이전을 확인하세요.", "Stocard終了後の会員証アプリ選びで、固定コード、オフライン提示、機種変更への対応を確認します。"),
    lead: t("If you only need to show a loyalty card at checkout, start by checking whether the issuer uses a fixed barcode or a rotating code.", "계산대에서 회원증만 보여주면 된다면 발급처의 코드가 고정인지 주기적으로 바뀌는지 먼저 확인하세요.", "レジで会員証を見せたいなら、発行元のコードが固定か定期的に変わるかをまず確認します。"),
    rows: [
      {
        label: t("At the register", "계산대에서", "レジで"),
        sanda: t("Store membership barcodes and QR cards offline and present them on an ad-free scan screen.", "멤버십 바코드와 QR 카드를 기기에 보관하고 광고 없는 화면에서 보여줘요.", "会員証のバーコードとQRを端末に保存し、広告のない画面で提示します。"),
        check: t("Can you open the right card in airplane mode without an ad covering the code?", "비행기 모드에서 광고에 가리지 않고 카드를 바로 열 수 있나요?", "機内モードでも広告に隠れずカードを表示できますか？"),
      },
      ROW_ACCOUNT("PassDeck"), ROW_STORAGE("PassDeck"), ROW_PRICE, ROW_STATUS("PassDeck"),
    ],
    sections: [{ h: t("Test one card before moving the rest", "카드 한 장부터 옮겨 보세요", "まず1枚で確認"), p: t("Keep the original card. Match the barcode type, digits and leading zeros, then test at a store. Before changing phones, check the encrypted backup and restore process.", "원본을 보관하고 형식과 앞자리 0까지 대조한 뒤 매장에서 시험하세요. 휴대폰을 바꾸기 전에는 암호화 백업과 복원 절차를 확인하세요.", "原本を残し、形式と先頭の0を含む番号を照合して店舗で試します。機種変更前に暗号化バックアップと復元手順を確認してください。") }],
    faq: [
      { q: t("Can I recreate a rotating code?", "바뀌는 코드도 복원되나요?", "更新されるコードも再現できますか？"), a: t("A fixed SVG cannot refresh issuer tokens. Use the issuer’s app for changing codes. The generator does not import a Stocard archive.", "고정 SVG는 발급처 토큰을 갱신하지 못합니다. 변동 코드는 발급처 앱을 쓰세요. 생성기는 Stocard 자료를 가져오지 않아요.", "固定SVGはトークンを更新できません。変動コードは発行元アプリを使います。生成ツールにStocardの一括取込機能はありません。") },
      {
        q: t("Can I install PassDeck today?", "PassDeck을 지금 설치할 수 있나요?", "PassDeckは今インストールできますか？"),
        a: ROW_STATUS("PassDeck").sanda,
      },
    ],
  },
  {
    slug: "fuelio-drivvo-offline-car-log-alternative",
    app: "milevault",
    tool: "fuel-ev-cost-calculator",
    reference: "Fuelio / Drivvo",
    title: t("MileVault as a subscription-free offline alternative to Fuelio and Drivvo", "Fuelio·Drivvo 대안, 구독 없는 오프라인 차계부 MileVault", "Fuelio・Drivvoの代替候補、サブスク不要のオフライン車両記録 MileVault"),
    description: t("Compare fuel, EV and maintenance records with a sample mileage check before switching car logs to MileVault.", "Fuelio·Drivvo에서 차계부를 옮기기 전 주유·전기차 충전·정비 항목과 실제 주행거리 계산을 비교하세요.", "車両記録を移す前に給油、EV充電、整備項目と走行距離の計算をMileVaultと比較します。"),
    lead: t("A useful car log keeps litres and kilowatt-hours distinct. Compare energy cost per kilometre across vehicles, then review service costs separately.", "차계부는 리터와 kWh를 구분해야 합니다. 차량별 km당 에너지 비용을 비교하고 정비비는 따로 보세요.", "リットルとkWhを分けて記録し、車ごとの1km当たりの費用を比較してから整備費を別に確認します。"),
    rows: [
      {
        label: t("Vehicle history", "차량 이력", "車両履歴"),
        sanda: t("Keep fuel stops, EV charges and service intervals together on your device.", "주유·전기차 충전 내역과 정비 주기를 기기에 기록해요.", "給油、EV充電、整備の間隔を端末にまとめて記録します。"),
        check: t("Can you distinguish partial fills, billed energy and service intervals on each vehicle?", "차량별 부분 주유·청구 전력량·정비 주기를 구분할 수 있나요?", "車ごとに継ぎ足し給油、請求電力量、整備間隔を区別できますか？"),
      },
      ROW_ACCOUNT("MileVault"), ROW_STORAGE("MileVault"), ROW_PRICE, ROW_STATUS("MileVault"),
    ],
    sections: [{ h: t("Reconcile one full tank", "가득 주유한 구간 대조하기", "満タン区間を照合"), p: t("Keep your export before switching. Between two full tanks, divide distance by all litres added after the first fill, including the final fill. Check that partial fills are counted once.", "이전 전 내보낸 파일을 보관하세요. 두 번 가득 주유한 시점 사이의 주행 거리를 그동안 넣은 총 연료량으로 나눠요. 첫 주유량은 제외하고 마지막은 포함하세요. 중간 주유는 한 번씩만 셉니다.", "移行前に出力ファイルを残します。満タン間の距離を、初回を除き最後を含めた総給油量で割ります。途中の給油は一度ずつ数えます。") }],
    faq: [
      { q: t("Can I compare a petrol car with an EV?", "내연차와 전기차 비교가 되나요?", "ガソリン車とEVを比べられますか？"), a: t("Yes. Use the same route and currency in the web calculator. Compare the energy bills separately from taxes and maintenance.", "같은 거리와 통화로 웹 계산기를 써 보세요. 세금과 정비비는 에너지 비용과 분리해 보세요.", "Web計算機で同じ距離と通貨を使います。税金と整備費はエネルギー代と分けて比べます。") },
      {
        q: t("Can I install MileVault today?", "MileVault를 지금 설치할 수 있나요?", "MileVaultは今インストールできますか？"),
        a: ROW_STATUS("MileVault").sanda,
      },
    ],
  },
  {
    slug: "habitkit-i-am-sober-offline-alternative",
    app: "streakgrid",
    tool: "quit-habit-savings-calculator",
    reference: "HabitKit / I Am Sober",
    title: t("StreakGrid as a private offline alternative to HabitKit and I Am Sober", "HabitKit·I Am Sober 대안, 오프라인 습관 타일과 절약 기록 StreakGrid", "HabitKit・I Am Soberの代替候補、習慣と節約を記録するStreakGrid"),
    description: t("Compare a private 52-week habit grid and quit savings counter with your need for reminders or community support.", "습관과 중단 기간을 혼자 기록하는 52주 타일과 절약액 카운터가 알림이나 커뮤니티가 필요한 내 상황에 맞는지 살펴보세요.", "52週の習慣タイルと節約カウンターを、通知やコミュニティの必要性と合わせて比較します。"),
    lead: t("A streak counts consecutive days. A yearly grid also shows scattered successes. Choose which view helps you return after a missed day.", "연속 일수는 이어온 기간을, 연간 타일은 띄엄띄엄 성공한 날도 보여 줍니다. 하루 빠진 뒤 돌아오기 쉬운 쪽을 고르세요.", "連続日数は継続期間を、年間のマスは飛び飛びの達成日も示します。休んだ翌日に戻りやすい表示を選びましょう。"),
    rows: [
      {
        label: t("Privacy and motivation", "공개 범위와 동기", "公開範囲と動機"),
        sanda: t("Track habits across a 52-week grid and count days and money saved privately.", "52주 타일에 습관을 표시하고 중단한 기간과 절약액을 혼자 확인해요.", "52週のマスで習慣を振り返り、やめてからの日数と節約額を手元で確認します。"),
        check: t("Can you log privately, and would you miss a shared group?", "비공개 기록이 가능한가요? 함께하는 모임도 필요한가요?", "非公開で記録できますか。共有グループも必要ですか？"),
      },
      ROW_ACCOUNT("StreakGrid"), ROW_STORAGE("StreakGrid"), ROW_PRICE, ROW_STATUS("StreakGrid"),
    ],
    sections: [{ h: t("Define a single check-in", "체크 기준 하나 정하기", "記録の条件を決める"), p: t("For coffee, mark a tile when you skip a planned purchase. If you still buy a cheaper drink, enter only the difference in the calculator.", "커피를 사려다 건너뛴 날만 표시해 보세요. 더 싼 음료를 샀다면 계산기에는 가격 차이만 넣으세요.", "買う予定だったコーヒーを見送った日に印を付けます。安い飲み物に替えたなら差額だけを入力します。") }],
    faq: [
      { q: t("Does StreakGrid offer a public recovery group?", "공개 커뮤니티도 있나요?", "公開の支援グループはありますか？"), a: t("No. It is a personal log. If peer support is essential, keep that channel available separately.", "개인 기록용으로 공개 모임은 없어요. 동료 지원이 필요하면 기존 창구도 유지하세요.", "個人用の記録で公開グループはありません。仲間の支援が必要なら別の窓口も残してください。") },
      {
        q: t("Can I install StreakGrid today?", "StreakGrid를 지금 설치할 수 있나요?", "StreakGridは今インストールできますか？"),
        a: ROW_STATUS("StreakGrid").sanda,
      },
    ],
  },
  {
    slug: "seconds-intervals-pro-offline-hiit-alternative",
    app: "tempohiit",
    tool: "tabata-hiit-timer",
    reference: "Seconds / Intervals Pro",
    title: t("TempoHIIT as an offline, subscription-free alternative to Seconds and Intervals Pro", "Seconds·Intervals Pro 대안, 구독 없는 오프라인 타바타 타이머 TempoHIIT", "Seconds・Intervals Proの代替候補、サブスク不要のTempoHIIT"),
    description: t("Check interval timing, audio cues and the last rest when comparing HIIT and Tabata timers with TempoHIIT.", "HIIT·타바타 타이머를 고를 때 운동·휴식 전환음과 마지막 휴식 포함 여부를 TempoHIIT와 비교하세요.", "HIITやタバタのタイマー選びで、音の合図と最後の休憩の扱いをTempoHIITと比較します。"),
    lead: t("Start with the same short routine in each timer. Listen for a clear change between effort and rest without looking at your phone.", "각 타이머에 같은 짧은 루틴을 넣고 휴대폰을 보지 않아도 운동과 휴식 전환이 들리는지 확인하세요.", "同じ短いメニューで、画面を見なくても運動と休憩の切り替えが聞き取れるか試します。"),
    rows: [
      {
        label: t("Audio and rounds", "소리와 라운드", "音とラウンド"),
        sanda: t("Run Tabata, HIIT and boxing rounds offline with synthesized audio cues.", "합성음으로 운동과 휴식을 구분하며 타바타·HIIT·복싱을 오프라인으로 진행해요.", "合成音を合図にタバタ、HIIT、ボクシングをオフラインで進めます。"),
        check: t("Do cues work with your headphones and screen settings? Can you save a routine without a subscription?", "이어폰과 화면 설정에 맞게 들리나요? 구독 없이 루틴을 저장할 수 있나요?", "イヤホンや画面設定に合いますか。サブスクなしでメニューを保存できますか？"),
      },
      ROW_ACCOUNT("TempoHIIT"), ROW_STORAGE("TempoHIIT"), ROW_PRICE, ROW_STATUS("TempoHIIT"),
    ],
    sections: [{ h: t("Check two rounds first", "두 라운드로 시험하기", "まず2回で確認"), p: t("Use five seconds of work and four seconds of rest twice. Expect 18 seconds including the last rest. Pause in the second round and check that resume keeps your place.", "운동 5초와 휴식 4초를 두 번 반복하면 마지막 휴식 포함 18초입니다. 두 번째 라운드에서 멈췄다 이어 보세요.", "運動5秒と休憩4秒を2回なら最後の休憩込みで18秒です。2回目で一時停止し、同じ位置から再開できるか確認します。") }],
    faq: [
      { q: t("Will the browser timer sound when locked?", "화면을 잠가도 웹 타이머가 울리나요?", "画面ロック中もWeb版は鳴りますか？"), a: t("Playback may be suspended. Keep the browser visible and test sound before starting.", "재생이 멈출 수 있어요. 브라우저를 화면에 띄우고 소리를 미리 확인하세요.", "再生が中断する場合があります。ブラウザを表示して事前に音を確認します。") },
      {
        q: t("Can I install TempoHIIT today?", "TempoHIIT를 지금 설치할 수 있나요?", "TempoHIITは今インストールできますか？"),
        a: ROW_STATUS("TempoHIIT").sanda,
      },
    ],
  },
  {
    slug: "bobby-orbit-offline-subscription-tracker-alternative",
    app: "subradar",
    tool: "subscription-burn-calculator",
    reference: "Bobby / Orbit",
    title: t("SubRadar as an offline alternative to Bobby and Orbit without bank access", "Bobby·Orbit 대안, 은행 연결 없는 구독 갱신 관리 SubRadar", "Bobby・Orbitの代替候補、銀行連携不要のSubRadar"),
    description: t("Compare manual subscription tracking, trial deadlines and renewal costs without linking a bank to SubRadar.", "은행을 연결하지 않고 구독을 직접 관리하려면 무료 체험 종료일과 갱신 비용을 어떻게 확인할지 비교하세요.", "銀行に接続せず手入力で管理する場合の無料体験期限と更新費用の確認方法を比較します。"),
    lead: t("Manual tracking works best when you can check each renewal against a receipt. Keep the billing date separate from any cancellation deadline.", "수동 기록은 갱신 때마다 영수증과 대조할 수 있을 때 유용합니다. 청구일과 해지 마감일을 구분하세요.", "手入力では更新ごとに領収書と照合すると便利です。請求日と解約期限を分けます。"),
    rows: [
      {
        label: t("Renewals", "갱신 관리", "更新管理"),
        sanda: t("Track recurring costs and trial renewals on your device without linking a bank account.", "은행 연결 없이 구독 고정비와 무료 체험 갱신일을 기기에서 관리해요.", "銀行と連携せず、固定費や無料体験の更新日を端末で管理します。"),
        check: t("Can you enter a trial deadline without granting bank access and test the reminder?", "은행 연결 없이 체험 종료일을 넣고 알림을 시험할 수 있나요?", "銀行連携なしで体験期限を登録し通知を試せますか？"),
      },
      ROW_ACCOUNT("SubRadar"), ROW_STORAGE("SubRadar"), ROW_PRICE, ROW_STATUS("SubRadar"),
    ],
    sections: [{ h: t("Compare cash flow with monthly cost", "청구액과 월평균 구분하기", "請求額と月平均の違い"), p: t("An annual charge of 120 averages 10 per month, but the full 120 falls due at renewal. Check both numbers before dropping a plan.", "연 120을 내면 월평균은 10이지만 갱신일에는 120 전액이 청구됩니다. 해지를 결정하기 전 둘 다 확인하세요.", "年120なら月平均は10でも、更新日には120全額が請求されます。解約前に両方確認します。") }],
    faq: [
      { q: t("Does a reminder stop a charge?", "알림으로 청구가 멈추나요?", "通知で請求は止まりますか？"), a: t("No. Cancel with the provider and retain its confirmation before removing your tracking entry.", "서비스에서 직접 해지하고 확인서를 보관한 뒤 기록을 지우세요.", "提供元で解約し、確認書を残してから記録を削除してください。") },
      {
        q: t("Can I install SubRadar today?", "SubRadar를 지금 설치할 수 있나요?", "SubRadarは今インストールできますか？"),
        a: ROW_STATUS("SubRadar").sanda,
      },
    ],
  },
  {
    slug: "supershift-myshiftplanner-offline-shift-alternative",
    app: "shiftflow",
    tool: "shift-night-pay-calculator",
    reference: "Supershift / MyShiftPlanner",
    title: t("ShiftFlow as a subscription-free alternative to Supershift and MyShiftPlanner", "Supershift·MyShiftPlanner 대안, 구독 없는 3교대·수당 관리 ShiftFlow", "Supershift・MyShiftPlannerの代替候補、3交替と手当のShiftFlow"),
    description: t("Compare three-shift calendars, ICS export and Korean overnight pay estimates before moving your roster to ShiftFlow.", "3교대 근무표를 옮기기 전에 야간 근무 날짜와 한국 수당 추산, ICS 일정 내보내기를 비교하세요.", "3交替の勤務表を移す前に、夜勤の日付、韓国の手当試算、ICS出力を比較します。"),
    lead: t("Try a day, evening and night rotation that crosses a month boundary. Check which day owns the overnight shift before sharing a calendar.", "월말에 걸친 주간·오후·야간 근무를 넣고 야간 근무가 어느 날짜에 표시되는지 확인한 뒤 공유하세요.", "月末をまたぐ日勤・準夜勤・夜勤を入力し、夜勤がどの日に表示されるか確認してから共有します。"),
    rows: [
      {
        label: t("Calendar portability", "일정 이전", "予定の移行"),
        sanda: t("Plan rotating shifts, estimate night and weekly rest pay and export a calendar as ICS.", "교대 일정을 짜고 야간·주휴수당을 추산해요. 근무표는 ICS로 내보낼 수 있어요.", "交替勤務を計画し、深夜・週休手当を試算。予定をICSで出力できます。"),
        check: t("Does an exported overnight event retain both dates and the intended time zone?", "내보낸 야간 일정의 시작일·종료일과 시간대가 유지되나요?", "出力した夜勤の開始日、終了日、タイムゾーンは保たれますか？"),
      },
      ROW_ACCOUNT("ShiftFlow"), ROW_STORAGE("ShiftFlow"), ROW_PRICE, ROW_STATUS("ShiftFlow"),
    ],
    sections: [{ h: t("Check a midnight break", "자정 휴게 대조하기", "深夜休憩を確認"), p: t("For 22:00 to 06:00 with an unpaid break from 01:00 to 02:00, the estimator counts seven paid night hours. Compare with the roster before applying premiums.", "22시부터 다음 날 6시까지 일하며 1~2시에 무급으로 쉬면 야간 유급 시간은 7시간입니다. 가산 전 근무표와 대조하세요.", "22時から翌6時までで1〜2時が無給休憩なら深夜の実働は7時間です。割増前に勤務表と照合します。") }],
    faq: [
      { q: t("Can I add weekly rest pay to every shift?", "매 근무에 주휴수당을 더하나요?", "毎勤務に週休手当を足しますか？"), a: t("No. The Korean estimator shows it separately for the week. Confirm eligibility and adjustments with payroll.", "아니요. 한국 기준 주휴수당은 주 단위로 따로 보여줘요. 지급 요건과 조정액은 급여 담당자에게 확인하세요.", "いいえ。韓国基準の週休手当は週単位で別に表示します。適用条件と調整額は給与担当者に確認してください。") },
      {
        q: t("Can I install ShiftFlow today?", "ShiftFlow를 지금 설치할 수 있나요?", "ShiftFlowは今インストールできますか？"),
        a: ROW_STATUS("ShiftFlow").sanda,
      },
    ],
  },
  {
    slug: "todoist-things-offline-pro-todo-alternative", app: "taskforge", reference: "Todoist / Things 3",
    sources: {"Todoist":"https://www.todoist.com/pricing","Things 3":"https://culturedcode.com/things/support/articles/2803552/"},
    title: t("Todoist & Things 3 vs TaskForge for offline kanban", "Todoist·Things 3 대안, 오프라인 칸반 TaskForge", "Todoist・Things 3とオフラインのTaskForgeを比較"),
    description: t("Compare Todoist and Things 3 with TaskForge for solo work. Decide whether a local board, dependencies and milestones fit your projects.", "개인 프로젝트에 Todoist·Things 3와 TaskForge를 비교하세요. 로컬 칸반, 선후 관계, 마일스톤이 필요한지 살펴봅니다.", "個人作業でTodoist・Things 3とTaskForgeを比較し、端末内のカンバン、依存関係、マイルストーンの必要性を考えます。"),
    lead: t("Compare Todoist and Things 3 with TaskForge for solo work. Decide whether a local board, dependencies and milestones fit your projects.", "개인 프로젝트에 Todoist·Things 3와 TaskForge를 비교하세요. 로컬 칸반, 선후 관계, 마일스톤이 필요한지 살펴봅니다.", "個人作業でTodoist・Things 3とTaskForgeを比較し、端末内のカンバン、依存関係、マイルストーンの必要性を考えます。"),
    rows: [
      {label: t("Workflow", "사용 방식", "使い方"), sanda: t("Move issues across columns and mark blocking tasks on one device.", "한 기기에서 이슈를 열 사이로 옮기고 선행 작업을 표시해요.", "端末内で課題を列間で移動し、前提タスクを記録します。"),
        check: t("Do teammates need live assignments or shared comments?", "동료와 실시간 배정·댓글을 공유해야 하나요?", "担当の割り振りやコメントの共有が必要ですか？")},
      ROW_STORAGE("TaskForge"), ROW_STATUS("TaskForge", false),
    ],
    sections: [{h: t("Plan and price checks", "요금제와 조건", "料金と条件"),
      p: t("Todoist Pro lists US$60 billed yearly. Things 3 is a separate one-time purchase per platform. Add up the devices you actually use.", "Todoist Pro는 연 US$60으로 표시됩니다. Things 3는 플랫폼별로 한 번씩 구매합니다. 사용하는 기기별 비용을 합산해 보세요.", "Todoist Proは年払いでUS$60です。Things 3はプラットフォームごとの買い切りです。利用端末の合計費用を比べましょう。")}],
    faq: [{q: t("Does it sync GitHub or Linear issues?", "GitHub·Linear와 동기화되나요?", "GitHubやLinearと同期しますか？"),
      a: t("The issue-style workflow is local. If a team relies on a shared backlog, keep its shared system as the source of truth.", "이슈 중심의 개인용 로컬 보드입니다. 팀 백로그가 필요하면 기존 협업 도구를 기준으로 관리하세요.", "課題形式の個人用ローカルボードです。チームのバックログには既存の共有システムを使いましょう。")},
      {q: t("Are these prices universal?", "모든 지역에서 같은 가격인가요?", "どの地域でも同じ価格ですか？"), a: PLAN_NOTE}],
  },
  {
    slug: "myfitnesspal-macrofactor-offline-calorie-alternative", app: "macrodock", reference: "MyFitnessPal / MacroFactor",
    tool: "tdee-macro-calculator",
    sources: {"MyFitnessPal":"https://frontend.myfitnesspal.com/premium","MacroFactor":"https://help.macrofactorapp.com/dashboard/expenditure"},
    title: t("MyFitnessPal & MacroFactor vs offline MacroDock", "MyFitnessPal·MacroFactor와 오프라인 MacroDock 비교", "MyFitnessPal・MacroFactorと端末記録のMacroDock"),
    description: t("Compare food logging in MyFitnessPal, adaptive expenditure in MacroFactor and the offline food list and weight trends in MacroDock.", "MyFitnessPal의 식사 기록, MacroFactor의 소비량 보정과 MacroDock의 오프라인 식품 목록·체중 추세를 비교하세요.", "MyFitnessPalの食事記録、MacroFactorの消費量調整、MacroDockのオフライン食品一覧と体重推移を比較します。"),
    lead: t("Compare food logging in MyFitnessPal, adaptive expenditure in MacroFactor and the offline food list and weight trends in MacroDock.", "MyFitnessPal의 식사 기록, MacroFactor의 소비량 보정과 MacroDock의 오프라인 식품 목록·체중 추세를 비교하세요.", "MyFitnessPalの食事記録、MacroFactorの消費量調整、MacroDockのオフライン食品一覧と体重推移を比較します。"),
    rows: [
      {label: t("Workflow", "사용 방식", "使い方"), sanda: t("Log meals and view a seven-day smoothed weight trend.", "식사를 기록하고 7일 지수이동평균 체중을 봐요.", "食事を記録し、7日間の指数移動平均で体重を確認します。"),
        check: t("Try finding three meals you regularly eat before switching.", "자주 먹는 세 끼를 검색해 보세요.", "よく食べる3食を検索してみましょう。")},
      ROW_STORAGE("MacroDock"), ROW_STATUS("MacroDock", true),
    ],
    sections: [{h: t("Plan and price checks", "요금제와 조건", "料金と条件"),
      p: t("MyFitnessPal lists Premium at US$79.99 per year. MacroFactor uses logged intake and weight changes to update expenditure. Decide whether you need those updates or a fixed calculation.", "MyFitnessPal Premium은 연 US$79.99입니다. MacroFactor는 섭취량과 체중 변화로 소비량을 갱신합니다. 자동 보정이 필요한지 확인하세요.", "MyFitnessPal Premiumは年US$79.99です。MacroFactorは摂取量と体重の変化から消費量を更新します。自動調整が必要か確認しましょう。")}],
    faq: [{q: t("Does the calculator learn from weigh-ins?", "체중 기록에 따라 계산기가 학습하나요?", "体重記録から自動学習しますか？"),
      a: t("No. The browser tool uses your current measurements and activity factor. MacroDock adds a local diary for comparing days.", "웹 계산기는 현재 신체 수치와 활동 계수를 씁니다. MacroDock에서는 기기 내 일지로 날짜별 비교가 가능해요.", "Web版は入力値と活動係数を使います。MacroDockでは端末内の日誌で日ごとに比較できます。")},
      {q: t("Are these prices universal?", "모든 지역에서 같은 가격인가요?", "どの地域でも同じ価格ですか？"), a: PLAN_NOTE}],
  },
  {
    slug: "strong-hevy-offline-gym-tracker-alternative", app: "ironset", reference: "Strong / Hevy",
    tool: "barbell-plate-1rm-calculator",
    sources: {"Strong":"https://help.strongapp.io/article/105-about-routines","Hevy":"https://help.hevyapp.com/hc/en-us/articles/33106320824727-Everything-You-Need-to-Know-About-the-Hevy-App-2026-Features-Guide"},
    title: t("Strong & Hevy vs IronSet for offline gym logs", "Strong·Hevy 대안, 오프라인 운동 기록 IronSet", "Strong・Hevyとオフライン筋トレ記録のIronSet"),
    description: t("Compare free workout template limits in Strong and Hevy with the offline routines, barbell loading and personal records in IronSet.", "Strong과 Hevy 무료 루틴 한도를 IronSet의 오프라인 루틴·원판 조합·개인 기록 기능과 비교하세요.", "StrongとHevyの無料ルーティン上限をIronSetの端末内ルーティン、プレート計算、自己記録と比べます。"),
    lead: t("Compare free workout template limits in Strong and Hevy with the offline routines, barbell loading and personal records in IronSet.", "Strong과 Hevy 무료 루틴 한도를 IronSet의 오프라인 루틴·원판 조합·개인 기록 기능과 비교하세요.", "StrongとHevyの無料ルーティン上限をIronSetの端末内ルーティン、プレート計算、自己記録と比べます。"),
    rows: [
      {label: t("Workflow", "사용 방식", "使い方"), sanda: t("Keep unlimited routines and log weight and reps by set.", "루틴 수 제한 없이 세트별 무게와 횟수를 기록해요.", "ルーティン数の制限なくセット別の重量と回数を記録します。"),
        check: t("Count separate training days and variations in your rotation.", "요일별 훈련과 변형 루틴을 따로 세어 보세요.", "曜日別の種目や派生メニューを数えます。")},
      ROW_STORAGE("IronSet"), ROW_STATUS("IronSet", true),
    ],
    sections: [{h: t("Plan and price checks", "요금제와 조건", "料金と条件"),
      p: t("Strong documents three custom templates on its free tier. Hevy documents four free routines. A five-day split with a different template each day exceeds both limits.", "Strong 무료판은 사용자 템플릿 3개, Hevy는 루틴 4개까지입니다. 매일 다른 루틴을 쓰는 5분할은 두 한도를 넘어요.", "無料版ではStrongが自作テンプレート3件、Hevyがルーティン4件までです。毎日別メニューの5分割はどちらの上限も超えます。")}],
    faq: [{q: t("Does a template cap limit logged sessions?", "템플릿 한도가 운동 횟수 제한인가요?", "テンプレート数は記録回数の制限ですか？"),
      a: t("These counts concern reusable plans only. Compare workout history separately and check whether you can retrieve an old set offline.", "저장해 다시 쓰는 계획의 개수입니다. 과거 세트 기록을 오프라인에서도 볼 수 있는지 따로 확인하세요.", "再利用するプランの数です。過去のセットをオフラインで参照できるかは別に確認します。")},
      {q: t("Are these prices universal?", "모든 지역에서 같은 가격인가요?", "どの地域でも同じ価格ですか？"), a: PLAN_NOTE}],
  },
  {
    slug: "ankimobile-quizlet-offline-flashcard-alternative", app: "recallgrid", reference: "AnkiMobile / Quizlet",
    tool: "spaced-repetition-exam-planner",
    sources: {"AnkiMobile":"https://apps.apple.com/us/app/ankimobile-flashcards/id373493387","Quizlet":"https://help.quizlet.com/hc/en-ca/articles/360030565412-Studying-offline-with-Quizlet-mobile-apps"},
    title: t("AnkiMobile & Quizlet vs RecallGrid for exam prep", "AnkiMobile·Quizlet 대안, 시험 암기용 RecallGrid", "AnkiMobile・Quizletと試験対策のRecallGrid"),
    description: t("Compare AnkiMobile and Quizlet with RecallGrid for offline flashcards, tab-separated imports, cloze practice and exam pacing.", "AnkiMobile·Quizlet과 RecallGrid의 오프라인 암기 카드, TSV 가져오기, 빈칸 연습과 시험 진도 계획을 비교하세요.", "AnkiMobile・QuizletとRecallGridで、オフライン学習、TSV取込、穴埋め、試験前の進度管理を比べます。"),
    lead: t("Compare AnkiMobile and Quizlet with RecallGrid for offline flashcards, tab-separated imports, cloze practice and exam pacing.", "AnkiMobile·Quizlet과 RecallGrid의 오프라인 암기 카드, TSV 가져오기, 빈칸 연습과 시험 진도 계획을 비교하세요.", "AnkiMobile・QuizletとRecallGridで、オフライン学習、TSV取込、穴埋め、試験前の進度管理を比べます。"),
    rows: [
      {label: t("Workflow", "사용 방식", "使い方"), sanda: t("Use SM-2 reviews and a daily target for new cards.", "SM-2 복습과 하루 신규 카드 목표를 함께 봐요.", "SM-2復習と新規カードの日別目標を確認します。"),
        check: t("Try opening a deck in airplane mode before a trip.", "이동 전 비행기 모드에서 카드 묶음을 열어 보세요.", "移動前に機内モードでデッキを開きます。")},
      ROW_STORAGE("RecallGrid"), ROW_STATUS("RecallGrid", true),
    ],
    sections: [{h: t("Plan and price checks", "요금제와 조건", "料金と条件"),
      p: t("The US App Store lists AnkiMobile at US$24.99. Quizlet documents offline study on its iOS and Android apps. Check which sets are downloaded before leaving Wi-Fi.", "미국 앱스토어의 AnkiMobile 가격은 US$24.99입니다. Quizlet은 iOS·Android 앱에서 오프라인 학습을 안내합니다. 연결을 끊기 전에 다운로드한 세트를 확인하세요.", "米国App StoreのAnkiMobileはUS$24.99です。QuizletはiOS・Androidでオフライン学習に対応します。出発前にダウンロード済みのセットを確認しましょう。")}],
    faq: [{q: t("Will a TSV move my whole Anki collection?", "TSV로 Anki 전체를 옮길 수 있나요?", "TSVでAnkiを丸ごと移せますか？"),
      a: t("Test a few front and back fields first. Keep the original collection for media, formatting and review history.", "앞뒷면 몇 장부터 확인하세요. 미디어와 서식, 복습 이력을 위해 원본은 보관하세요.", "まず数枚の表裏を確認し、画像、書式、復習履歴のために元データを残します。")},
      {q: t("Are these prices universal?", "모든 지역에서 같은 가격인가요?", "どの地域でも同じ価格ですか？"), a: PLAN_NOTE}],
  },
  {
    slug: "huckleberry-offline-baby-tracker-alternative", app: "cradlelog", reference: "Huckleberry",
    tool: "baby-wake-window-calculator",
    sources: {"Huckleberry Premium":"https://huckleberrycare.com/product/flex"},
    title: t("Huckleberry vs CradleLog for offline baby tracking", "Huckleberry 대안, 오프라인 육아 기록 CradleLog", "Huckleberryとオフライン育児記録のCradleLog"),
    description: t("Compare Huckleberry sleep planning with a local CradleLog diary for feeds, diapers, naps and approximate wake windows.", "Huckleberry 수면 계획과 CradleLog의 기기 내 수유·기저귀·낮잠 일지 및 깨시 참고 기능을 비교하세요.", "Huckleberryの睡眠プランとCradleLogの端末内での授乳、おむつ、昼寝、活動時間の記録を比べます。"),
    lead: t("Compare Huckleberry sleep planning with a local CradleLog diary for feeds, diapers, naps and approximate wake windows.", "Huckleberry 수면 계획과 CradleLog의 기기 내 수유·기저귀·낮잠 일지 및 깨시 참고 기능을 비교하세요.", "Huckleberryの睡眠プランとCradleLogの端末内での授乳、おむつ、昼寝、活動時間の記録を比べます。"),
    rows: [
      {label: t("Workflow", "사용 방식", "使い方"), sanda: t("Keep feeds, sleep and diaper changes together on one device.", "수유·수면·기저귀를 한 기기에 기록해요.", "授乳、睡眠、おむつを1台で記録します。"),
        check: t("Do two caregivers need the same live timeline?", "두 보호자가 실시간으로 같은 일지를 봐야 하나요?", "複数の保護者が同じ記録をリアルタイムで見ますか？")},
      ROW_STORAGE("CradleLog"), ROW_STATUS("CradleLog", true),
    ],
    sections: [{h: t("Plan and price checks", "요금제와 조건", "料金と条件"),
      p: t("Huckleberry lists Premium at US$119.99 per year with custom sleep plans. For a simpler handoff, try writing down the last feed, last wake time and diaper change together.", "Huckleberry Premium은 맞춤 수면 계획을 포함해 연 US$119.99입니다. 간단한 인계라면 마지막 수유·기상·기저귀 교체 시각을 함께 적어 보세요.", "Huckleberry Premiumは個別の睡眠プランを含み年US$119.99です。簡単な引き継ぎなら直近の授乳、起床、おむつ交換をまとめてみましょう。")}],
    faq: [{q: t("Does the web tool predict my baby’s sleep?", "우리 아기의 수면을 예측하나요?", "個別の睡眠を予測しますか？"),
      a: t("It adds an age range to the last wake time. It has no personal sleep history. Follow your baby’s cues.", "월령별 범위를 마지막 기상 시각에 더합니다. 개인 수면 이력은 쓰지 않아요. 아기의 신호를 우선하세요.", "月齢別の幅を起床時刻に足します。個人の睡眠履歴は使いません。赤ちゃんのサインを優先してください。")},
      {q: t("Are these prices universal?", "모든 지역에서 같은 가격인가요?", "どの地域でも同じ価格ですか？"), a: PLAN_NOTE}],
  },
  {
    slug: "invoice-simple-bookipi-offline-invoice-alternative", app: "billcraft", reference: "Invoice Simple / Bookipi",
    tool: "freelance-invoice-tax-calculator",
    sources: {"Invoice Simple":"https://www.invoicesimple.com/pricing-packages/","Bookipi":"https://bookipi.com/pricing/"},
    title: t("Invoice Simple & Bookipi vs offline BillCraft", "Invoice Simple·Bookipi 대안, 오프라인 청구서 BillCraft", "Invoice Simple・Bookipiとオフライン請求のBillCraft"),
    description: t("Compare Invoice Simple and Bookipi plans with BillCraft for local estimates, discounted invoices, partial payments and unpaid balances.", "Invoice Simple·Bookipi 요금제와 BillCraft의 로컬 견적·할인 청구·부분 입금·미수금 관리를 비교하세요.", "Invoice Simple・BookipiのプランとBillCraftの端末内見積、割引請求、一部入金、未収管理を比べます。"),
    lead: t("Compare Invoice Simple and Bookipi plans with BillCraft for local estimates, discounted invoices, partial payments and unpaid balances.", "Invoice Simple·Bookipi 요금제와 BillCraft의 로컬 견적·할인 청구·부분 입금·미수금 관리를 비교하세요.", "Invoice Simple・BookipiのプランとBillCraftの端末内見積、割引請求、一部入金、未収管理を比べます。"),
    rows: [
      {label: t("Workflow", "사용 방식", "使い方"), sanda: t("Record a quote, invoice and payments against the outstanding amount.", "견적·청구와 입금액을 적고 잔액을 확인해요.", "見積、請求、入金を記録し残額を確認します。"),
        check: t("Do you need payment links, automatic reminders or accountant access?", "결제 링크, 자동 알림, 회계 담당자 접근이 필요한가요?", "決済リンク、自動通知、経理担当者のアクセスは必要ですか？")},
      ROW_STORAGE("BillCraft"), ROW_STATUS("BillCraft", true),
    ],
    sections: [{h: t("Plan and price checks", "요금제와 조건", "料金と条件"),
      p: t("For a US$15–30 monthly budget, check the billing term. Invoice Simple lists Plus at US$14.99/month and Premium at US$21.99/month. Bookipi shows a US$9.99 monthly option. Compare renewal costs without introductory discounts.", "월 US$15~30 예산이면 청구 주기를 확인하세요. Invoice Simple은 Plus 월 US$14.99, Premium 월 US$21.99, Bookipi는 월 US$9.99 선택지도 표시합니다. 첫 할인 이후 갱신 비용을 비교하세요.", "月US$15〜30の予算なら請求周期を確認します。Invoice SimpleはPlus月US$14.99、Premium月US$21.99、Bookipiは月US$9.99の選択肢も表示しています。初回割引後の更新料金を比べましょう。")}],
    faq: [{q: t("Does recording a deposit collect money?", "입금을 기록하면 돈이 이체되나요?", "入金を記録すると送金されますか？"),
      a: t("No. A 300 payment recorded on a 1,000 invoice leaves a ledger balance of 700. Confirm the actual transfer with your bank.", "아니요. 1,000 청구에 300을 기록하면 장부 잔액은 700입니다. 실제 이체는 은행에서 확인하세요.", "いいえ。1,000の請求に300を記録すると帳簿残高は700です。実際の入金は銀行で確認します。")},
      {q: t("Are these prices universal?", "모든 지역에서 같은 가격인가요?", "どの地域でも同じ価格ですか？"), a: PLAN_NOTE}],
  },
  {
    slug: "smartbp-blood-pressure-offline-npa-alternative", app: "cufflog", reference: "SmartBP",
    tool: "blood-pressure-map-checker",
    sources: {"SmartBP":"https://www.smartbp.app/faq","Blood Pressure: Heart Tracker":"https://apps.apple.com/us/app/blood-pressure-heart-tracker/id6741199545"},
    title: t("SmartBP vs CuffLog for manual blood pressure logs", "SmartBP 대안, 가정혈압 수동 기록 CuffLog", "SmartBPと家庭血圧の手入力用CuffLog"),
    description: t("Compare SmartBP and CuffLog for cuff readings, device connections and privacy. Check weekly subscription terms and where ads appear.", "SmartBP와 CuffLog의 가정혈압 수동 기록과 기기 연결, 광고 위치와 주간 구독 조건을 비교하세요.", "SmartBPとCuffLogの血圧記録、機器接続、広告の位置、週単位の購読条件を比較します。"),
    lead: t("Compare SmartBP and CuffLog for cuff readings, device connections and privacy. Check weekly subscription terms and where ads appear.", "SmartBP와 CuffLog의 가정혈압 수동 기록과 기기 연결, 광고 위치와 주간 구독 조건을 비교하세요.", "SmartBPとCuffLogの血圧記録、機器接続、広告の位置、週単位の購読条件を比較します。"),
    rows: [
      {label: t("Workflow", "사용 방식", "使い方"), sanda: t("Type in measurements from a home cuff. Only settings may show a non-personalized ad (NPA) if enabled.", "가정용 혈압계 값을 직접 적어요. 광고를 켠 버전에서도 설정에만 비개인화 광고(NPA)를 허용해요.", "家庭用血圧計の値を手入力します。広告有効時も設定画面のみ非パーソナライズド広告（NPA）を許可します。"),
        check: t("SmartBP describes monitor integrations. Check compatibility with your exact cuff.", "SmartBP는 혈압계 연동을 안내합니다. 기종 호환성을 확인하세요.", "SmartBPは機器連携を案内しています。お使いの型番を確認してください。")},
      ROW_STORAGE("CuffLog"), ROW_STATUS("CuffLog", true),
    ],
    sections: [{h: t("Plan and price checks", "요금제와 조건", "料金と条件"),
      p: t("A separate US listing, Blood Pressure: Heart Tracker, shows a US$9.99 weekly option. That price belongs to that listing alone. Check SmartBP pricing separately.", "미국 스토어의 별도 앱 Blood Pressure: Heart Tracker에 주 US$9.99 옵션이 있습니다. 해당 앱만의 예시이며 SmartBP 가격은 따로 확인하세요.", "米国の別アプリBlood Pressure: Heart Trackerには週US$9.99の選択肢があります。この例は同アプリのものです。SmartBPの価格は別途確認してください。")}],
    faq: [{q: t("Can a phone take a reading here?", "휴대폰으로 혈압을 측정하나요?", "スマートフォンで測定できますか？"),
      a: t("No. CuffLog and the calculator require an external cuff reading. A diary helps you share results with a clinician. It cannot diagnose or adjust treatment.", "아니요. CuffLog와 계산기는 외부 혈압계 수치가 필요합니다. 일지는 의료진과 기록을 공유하기 위한 것으로 진단이나 치료 조정을 할 수 없습니다.", "いいえ。CuffLogも計算機も外部血圧計の値が必要です。日誌は受診時の共有用で、診断や治療の調整はできません。")},
      {q: t("Are these prices universal?", "모든 지역에서 같은 가격인가요?", "どの地域でも同じ価格ですか？"), a: PLAN_NOTE}],
  },
  {
    slug: "planta-bookly-offline-lifestyle-alternatives", app: "leafkeep", reference: "Planta / Bookly",
    tool: "plant-watering-schedule-calculator",
    companions: [{app: "pagepace", tool: "book-reading-speed-eta-calculator"}],
    sources: {"Planta · Bahrain":"https://apps.apple.com/bh/app/planta-plant-garden-care/id1410126781","Bookly · App Store":"https://apps.apple.com/us/app/bookly-book-tracker/id1085047737?platform=mac&see-all=reviews"},
    title: t("Planta & Bookly alternatives · LeafKeep and PagePace", "Planta·Bookly 대안, LeafKeep과 PagePace", "Planta・Booklyの代替候補、LeafKeepとPagePace"),
    description: t("Compare Planta with LeafKeep for watering reminders and Bookly with PagePace for reading time, shelf limits and offline notes.", "Planta와 LeafKeep의 물주기 관리, Bookly와 PagePace의 독서 시간·서재 한도·오프라인 노트를 비교하세요.", "PlantaとLeafKeepの水やり管理、BooklyとPagePaceの読書時間、蔵書上限、オフラインメモを比べます。"),
    lead: t("Compare Planta with LeafKeep for watering reminders and Bookly with PagePace for reading time, shelf limits and offline notes.", "Planta와 LeafKeep의 물주기 관리, Bookly와 PagePace의 독서 시간·서재 한도·오프라인 노트를 비교하세요.", "PlantaとLeafKeepの水やり管理、BooklyとPagePaceの読書時間、蔵書上限、オフラインメモを比べます。"),
    rows: [
      {label: t("Workflow", "사용 방식", "使い方"), sanda: t("LeafKeep adjusts soil checks by pot and season. PagePace tracks reading across an unlimited shelf.", "LeafKeep은 계절과 화분에 맞춰 주기를 조절하고 PagePace는 권수 제한 없이 독서를 기록해요.", "LeafKeepは季節と鉢で間隔を調整し、PagePaceは冊数制限なく読書を記録します。"),
        check: t("Do you need plant identification, or are reminders enough? Can you add book eleven?", "식물 식별도 필요한가요? 서재에 11번째 책을 추가할 수 있나요?", "植物の判別も必要ですか。11冊目を登録できますか？")},
      { ...ROW_STORAGE("LeafKeep"), sanda: t("Both apps keep your records on your device.", "두 앱 모두 기록을 기기에 보관해요.", "どちらも端末に記録を保存します。") },
      { ...ROW_STATUS("LeafKeep"), sanda: t("Both apps are in pre-release. The two browser calculators are available now.", "두 앱은 출시 준비 중입니다. 웹 계산기 두 개는 지금 쓸 수 있어요.", "両アプリはリリース準備中です。Web計算機はどちらも今すぐ使えます。") },
    ],
    sections: [{h: t("Plan and price checks", "요금제와 조건", "料金と条件"),
      p: t("Planta lists a US$39.99 annual option in Bahrain. Bookly’s developer says free users can go beyond ten books by spending diamonds earned with the timer.", "Planta 바레인 스토어에는 연 US$39.99 옵션이 있습니다. Bookly 개발자는 무료 이용자도 타이머로 모은 다이아몬드를 써서 10권을 넘길 수 있다고 안내합니다.", "Plantaのバーレーン版には年US$39.99の選択肢があります。Booklyの開発者によると無料版でもタイマーで得たダイヤを使い10冊を超えて追加できます。")}],
    faq: [{q: t("Which timer should I try first?", "무엇부터 시험해 볼까요?", "どちらから試せますか？"),
      a: t("For a plant, enter the last watering date and check the soil on the suggested day. For a book, time ten pages and use the reading calculator to plan the rest.", "식물은 마지막 물주기 날짜를 넣고 안내일에 흙을 확인하세요. 책은 10쪽을 읽는 시간을 재고 독서 계산기로 남은 시간을 알아보세요.", "植物は前回の水やり日を入力し、目安の日に土を確認します。本は10ページを計測して読書計算機で残り時間を求めます。")},
      {q: t("Are these prices universal?", "모든 지역에서 같은 가격인가요?", "どの地域でも同じ価格ですか？"), a: PLAN_NOTE}],
  },
  {
    slug: "waterllama-waterminder-offline-hydration-caffeine-alternative",
    app: "hydrocup", tool: "caffeine-halflife-hydration-calculator",
    reference: "Waterllama / WaterMinder",
    sources: {
      "Waterllama": "https://waterllama.com/",
      "WaterMinder": "https://waterminder.com/",
      "CDC / NIOSH": "https://archive.cdc.gov/www_cdc_gov/niosh/emres/longhourstraining/caffeine.html/caffeine.html"
    },
    title: t("Waterllama and WaterMinder alternatives for offline caffeine tracking", "Waterllama·WaterMinder 대안, HydroCup의 오프라인 수분·카페인 기록", "Waterllama・WaterMinderの代替とHydroCupのオフライン記録"),
    description: t("Compare Waterllama challenges and WaterMinder reminders with HydroCup’s offline drink log and bedtime caffeine estimate.", "Waterllama의 챌린지와 WaterMinder의 알림을 HydroCup의 오프라인 음료 기록 및 취침 시 카페인 추정과 비교해요.", "Waterllamaのチャレンジ、WaterMinderの通知とHydroCupのオフライン記録・就寝時のカフェイン推定を比べます。"),
    lead: t("Do you want a reminder on your wrist or an estimate of what is left from your afternoon coffee? Test the second question in the web calculator before choosing a tracker.", "손목 알림이 필요한지, 오후에 마신 커피가 밤에 얼마나 남는지 궁금한지 생각해 보세요. 후자는 웹 계산기로 바로 확인할 수 있어요.", "手首での通知と午後のコーヒーが夜にどれほど残るかのどちらを重視しますか。後者はWebで試算できます。"),
    rows: [
      { label: t("Daily log", "하루 기록", "日々の記録"),
        sanda: t("HydroCup keeps drink and electrolyte entries offline.", "HydroCup은 음료와 전해질을 기기에 기록해요.", "HydroCupは飲み物と電解質を端末に記録します。"),
        check: t("Waterllama offers challenges and Apple Health sync.", "Waterllama는 챌린지와 Apple 건강 동기화를 제공해요.", "WaterllamaにはチャレンジとAppleヘルスケア同期があります。") },
      { label: t("Timing", "시간", "時間"),
        sanda: t("HydroCup estimates residual caffeine across drinks.", "여러 음료의 카페인 잔량을 합산해요.", "複数の飲み物のカフェイン残量を合計します。"),
        check: t("WaterMinder offers reminders on Apple Watch.", "WaterMinder는 Apple Watch 알림을 지원해요.", "WaterMinderはApple Watchで通知できます。") },
      ROW_STATUS("HydroCup", true),
    ],
    sections: [{ h: t("Try changing just one time", "시각 하나만 바꿔 보기", "時刻を一つだけ変更"),
      p: t("Keep the dose and bedtime fixed. Move the last drink earlier by 5 hours 42 minutes. Its contribution halves in this model, while the other drinks stay unchanged.", "함량과 취침 시각을 고정하고 마지막 음료만 5시간 42분 앞당겨 보세요. 이 모델에서는 그 음료의 잔량만 절반으로 줄어요.", "量と就寝時刻を固定し、最後の1杯だけ5時間42分早めます。このモデルではその1杯の残量だけが半分になります。") }],
    faq: [{ q: t("Does this predict sleep quality?", "수면의 질도 예측하나요?", "睡眠の質も予測しますか？"),
      a: t("No. The 5.7-hour half-life is a modeling choice. Metabolism varies.", "아니요. 반감기 5.7시간은 계산 가정이고 대사 속도는 개인마다 달라요.", "いいえ。半減期5.7時間は計算上の仮定で、代謝には個人差があります。") },
    ],
  },
  {
    slug: "migraine-buddy-offline-low-glare-alternative",
    app: "achemap",
    reference: "Migraine Buddy",
    sources: {
      "Migraine Buddy · US App Store": "https://apps.apple.com/us/app/migraine-buddy-track-headache/id975074413"
    },
    title: t("Migraine Buddy alternative for a low-glare diary — AcheMap", "Migraine Buddy 대안, 저조도 원탭 두통 일지 AcheMap", "Migraine Buddyの代替に暗い画面で記録できるAcheMap"),
    description: t("Compare Migraine Buddy reports and annual plans with AcheMap’s offline one-tap start, six pain regions and settings-only ad policy.", "Migraine Buddy의 리포트와 연간 요금제를 AcheMap의 저조도 시작, 통증 6구역 기록, 설정 전용 광고 정책과 비교해요.", "Migraine Buddyのレポートと年額プランをAcheMapの暗い画面、6部位の記録、設定限定広告と比べます。"),
    lead: t("AcheMap is designed to mark the start with one tap and let you fill in details later. Migraine Buddy also offers reports and a community.", "AcheMap은 한 번 눌러 시작 시각부터 남기고 상세 내용을 나중에 적도록 설계했어요. Migraine Buddy는 리포트와 커뮤니티도 제공해요.", "AcheMapはワンタップで開始を記録し、後から詳細を加える設計です。Migraine Buddyにはレポートや交流機能もあります。"),
    rows: [
      { label: t("During an episode", "통증이 있을 때", "痛みがある時"),
        sanda: t("Low-glare entry and six pain regions.", "저조도 기록 화면과 통증 위치 6구역을 써요.", "暗い画面で痛みの位置を6部位から記録します。"),
        check: t("Can optional questions wait until later?", "선택 질문을 나중에 작성할 수 있나요?", "任意項目は後から入力できますか？") },
      { label: t("Ads", "광고", "広告"),
        sanda: t("Only non-personalized ads in Settings are planned. The diary stays ad-free.", "설정에서만 비개인화 광고를 허용하며 일지에는 광고가 없어요.", "非パーソナライズ広告は設定のみの予定です。日記に広告は出ません。"),
        check: t("Check what appears when starting an entry.", "기록 시작 시 어떤 화면이 나타나는지 보세요.", "記録開始時に表示される内容を確認します。") },
      ROW_STATUS("AcheMap", false),
    ],
    sections: [{ h: t("Annual plan example", "연간 요금 예시", "年額の例"),
      p: t("The US App Store lists a US$89.99 Migraine Buddy annual option alongside other prices. Check which reports your plan includes.", "미국 App Store의 Migraine Buddy 연간 옵션 중 하나는 US$89.99예요. 요금제별 리포트 범위를 확인하세요.", "米国App StoreにはMigraine Buddyの年額US$89.99の選択肢もあります。対象のレポートを確認してください。") }],
    faq: [{ q: t("Does AcheMap diagnose migraine?", "편두통을 진단하나요?", "片頭痛を診断しますか？"),
      a: t("No. It organizes observations for a clinician. Patterns cannot establish a cause.", "아니요. 진료 때 보여 줄 기록을 정리해요. 기록 패턴으로 원인을 단정할 수 없어요.", "いいえ。受診用の記録を整理します。傾向だけで原因は特定できません。") },
      { q: t("Do prices vary?", "가격은 달라질 수 있나요?", "料金は変わりますか？"), a: PLAN_NOTE },
    ],
  },
  {
    slug: "cleanup-phone-storage-cleaner-no-weekly-subscription-alternative",
    app: "cleanswipe",
    reference: "Cleanup",
    sources: {
      "Cleanup · US App Store": "https://apps.apple.com/us/app/cleanup-phone-storage-cleaner/id1510944943"
    },
    title: t("Cleanup alternative without weekly billing — CleanSwipe", "Cleanup 대안, 주간 구독 없는 사진 정리 CleanSwipe", "Cleanupの代替に週額課金のないCleanSwipe"),
    description: t("Compare Cleanup’s weekly option with CleanSwipe’s on-device duplicate review, swipe undo and system trash confirmation.", "Cleanup의 주간 구독 옵션과 CleanSwipe의 기기 내 중복 검사, 스와이프 실행 취소, 휴지통 확인 절차를 비교해요.", "Cleanupの週額プランとCleanSwipeの端末内での重複確認、操作の取り消し、ゴミ箱への移動手順を比べます。"),
    lead: t("CleanSwipe is designed for an occasional photo cleanup. You can review the queue before any selected media moves to the system trash.", "CleanSwipe는 가끔 사진을 정리할 때 쓰도록 설계했어요. 선택한 사진과 영상을 시스템 휴지통으로 옮기기 전에 목록을 확인해요.", "CleanSwipeは時々写真を整理するための設計です。選んだ写真や動画をシステムのゴミ箱に移す前に一覧で確認できます。"),
    rows: [
      { label: t("Media", "미디어", "メディア"),
        sanda: t("Photo and video matching runs entirely on device without uploads.", "사진과 영상 비교는 업로드 없이 기기 안에서만 해요.", "写真や動画の比較はアップロードせず端末内で完結します。"),
        check: t("Check photo permissions and processing location.", "사진 접근 권한과 처리 위치를 확인하세요.", "写真への権限と処理場所を確認します。") },
      { label: t("Consent", "동의", "同意"),
        sanda: t("Undo a swipe or leave the queue without deleting. No forced trial or weekly renewal.", "스와이프를 취소하거나 삭제 없이 나갈 수 있어요. 강제 체험이나 주간 갱신은 없어요.", "スワイプを取り消し、削除せずに終了できます。体験の強制や毎週の更新はありません。"),
        check: t("Does dismissal start a trial or confirm a removal?", "닫을 때 체험 시작이나 삭제가 확정되나요?", "閉じると体験開始や削除が確定しますか？") },
      ROW_STATUS("CleanSwipe", false),
    ],
    sections: [{ h: t("Check the renewal interval", "갱신 주기 확인", "更新周期の確認"),
      p: t("Cleanup lists a US$9.99 one-week Pro option in the US App Store. Other offers coexist. Check the renewal date on the purchase sheet.", "미국 App Store에서 Cleanup Pro 1주 US$9.99 옵션을 볼 수 있어요. 다른 옵션도 있으니 결제 화면에서 갱신일을 확인하세요.", "米国App StoreにはCleanup Proの1週間US$9.99の選択肢があります。他の料金もあるため購入画面で更新日を確認してください。") }],
    faq: [{ q: t("Will space be freed immediately?", "바로 공간이 생기나요?", "すぐ空き容量が増えますか？"),
      a: t("Items in Recently Deleted may still use space. Check your backups and system trash before permanently deleting anything.", "최근 삭제 항목도 공간을 차지할 수 있어요. 영구 삭제 전 백업과 휴지통을 확인하세요.", "最近削除した項目が容量を使う場合があります。完全削除の前にバックアップとゴミ箱を確認してください。") },
      { q: t("Do prices vary?", "가격은 달라질 수 있나요?", "料金は変わりますか？"), a: PLAN_NOTE },
    ],
  },
  {
    slug: "cleanmymac-daisydisk-local-macos-cleaner-alternative",
    app: "disksweep",
    reference: "CleanMyMac / DaisyDisk",
    sources: {
      "CleanMyMac": "https://macpaw.com/store/cleanmymac",
      "DaisyDisk": "https://daisydiskapp.com/"
    },
    title: t("CleanMyMac and DaisyDisk alternatives for macOS — DiskSweep", "CleanMyMac·DaisyDisk 대안, macOS 로컬 정리 DiskSweep", "CleanMyMac・DaisyDiskの代替とMac用DiskSweep"),
    description: t("Compare CleanMyMac annual plans and DaisyDisk disk maps with DiskSweep’s local Rust scan, developer cache preview and Trash workflow.", "CleanMyMac 연간 옵션과 DaisyDisk 시각화를 DiskSweep의 Rust 로컬 스캔, 개발 캐시 미리보기 및 휴지통 이동과 비교해요.", "CleanMyMacの年額プランとDaisyDiskの可視化をDiskSweepのRustによるローカル走査、開発キャッシュの確認と比べます。"),
    lead: t("DiskSweep is a macOS app in development. Its Rust scanner builds a local treemap to help you inspect large directories without sending file data off the Mac.", "개발 중인 macOS 앱 DiskSweep은 Rust로 디스크를 읽고 기기 안에서 트리맵을 만들어요. 파일 데이터를 외부로 보내지 않고 큰 폴더를 살펴봅니다.", "開発中のmacOS用DiskSweepはRustで走査し、Macからファイル情報を送信せずにツリーマップで大きなフォルダを確認できます。"),
    rows: [
      { label: t("Disk map", "사용량 지도", "容量マップ"),
        sanda: t("Inspect a treemap and developer cache paths.", "트리맵과 개발 도구 캐시 경로를 확인해요.", "ツリーマップと開発ツールのキャッシュの場所を確認します。"),
        check: t("DaisyDisk visualizes disk usage. Check how it counts shared data.", "DaisyDisk는 디스크 사용량을 시각화해요. 공유 데이터 집계 방식을 보세요.", "DaisyDiskは容量を可視化します。共有データの集計方法を確認します。") },
      { label: t("License", "라이선스", "ライセンス"),
        sanda: t("A one-time license without ads is planned.", "광고 없는 일회성 구매를 계획하고 있어요.", "広告なしの買い切りを予定しています。"),
        check: t("CleanMyMac offers annual and monthly plans.", "CleanMyMac은 연간·월간 요금제를 제공해요.", "CleanMyMacには年額と月額のプランがあります。") },
      ROW_STATUS("DiskSweep", false),
    ],
    sections: [{ h: t("Preview a developer cache", "개발 캐시 확인하기", "開発キャッシュの確認"),
      p: t("DiskSweep defaults to a dry run. Check the full path, close the related tool and select only rebuildable files. Confirmed items go to macOS Trash.", "기본 동작은 미리보기예요. 전체 경로를 확인하고 관련 도구를 닫은 뒤 다시 만들 수 있는 파일만 고르세요. 확정한 항목은 macOS 휴지통으로 옮겨요.", "初期動作はプレビューです。パスを確認し、関連ツールを閉じて再作成可能なものだけを選びます。確定分はmacOSのゴミ箱に移します。") }],
    faq: [{ q: t("Is a large directory disposable?", "큰 폴더는 지워도 되나요?", "大きなフォルダは削除できますか？"),
      a: t("Size alone cannot tell you. Inspect source files and backups before clearing Trash.", "크기만으로 판단할 수 없어요. 휴지통을 비우기 전 원본과 백업을 확인하세요.", "容量だけでは判断できません。ゴミ箱を空にする前に原本とバックアップを確認してください。") },
      { q: t("Do prices vary?", "가격은 달라질 수 있나요?", "料金は変わりますか？"), a: PLAN_NOTE },
    ],
  },
  {
    slug: "centriq-under-my-roof-offline-home-inventory-alternative",
    app: "keepsafe",
    reference: "Centriq / Under My Roof",
    sources: {
      "Centriq · Dib": "https://dib.io/blog/centriq-shutting-down-alternative",
      "Under My Roof FAQ": "https://binaryformations.com/support/under-my-roof-faq/"
    },
    title: t("After Centriq — Under My Roof and offline inventory with KeepSafe", "Centriq 종료 후 Under My Roof와 오프라인 자산 관리 KeepSafe 비교", "Centriq終了後の家財管理にUnder My RoofとKeepSafeを比較"),
    description: t("Compare the Under My Roof trial limit and KeepSafe’s local appliance records, warranty dates and filter schedules after Centriq’s closure.", "Centriq 종료 후 Under My Roof 체험판 한도와 KeepSafe의 기기 내 가전 기록·보증 만료일·필터 일정을 비교해요.", "Centriq終了後の選択肢としてUnder My Roofの試用制限とKeepSafeの家電記録・保証期限・フィルター予定を比べます。"),
    lead: t("Start with a receipt and the serial number on one appliance. Check whether you can find both when you need a repair and whether you can keep a separate copy.", "영수증과 가전 한 대의 일련번호로 시작하세요. 수리할 때 둘 다 찾을 수 있는지, 별도 사본을 보관할 수 있는지 확인하세요.", "領収書と家電1台の製造番号から始めます。修理時に両方が見つかるか、別のコピーを保管できるかを確認します。"),
    rows: [
      { label: t("Appliances", "가전", "家電"),
        sanda: t("KeepSafe stores serial numbers and warranty dates offline.", "KeepSafe는 일련번호와 보증 만료일을 기기에 저장해요.", "KeepSafeは製造番号と保証期限を端末に保存します。"),
        check: t("Under My Roof allows 10 items in its free trial.", "Under My Roof는 무료 체험에서 항목 10개를 허용해요.", "Under My Roofの無料試用は10件までです。") },
      { label: t("Maintenance", "관리", "手入れ"),
        sanda: t("Keep filter replacement dates with each appliance.", "가전별 필터 교체일을 함께 관리해요.", "家電ごとにフィルター交換日を管理します。"),
        check: t("Can you retrieve records offline after changing devices?", "기기를 바꿔도 오프라인 기록을 복원할 수 있나요?", "機種変更後にオフライン記録を復元できますか？") },
      ROW_STATUS("KeepSafe", false),
    ],
    sections: [{ h: t("Preserve the originals", "원본 보관", "原本の保管"),
      p: t("Following Centriq’s shutdown, start from copies you already have. Keep original receipts and exports in a separate, backed-up location.", "Centriq 종료 후에는 이미 보관한 사본부터 확인하세요. 영수증과 내보낸 원본은 별도로 백업해 두세요.", "Centriq終了後は手元のコピーから確認します。領収書や書き出した原本は別の場所にもバックアップしてください。") }],
    faq: [{ q: t("Can KeepSafe recover a closed account?", "종료된 계정을 복구할 수 있나요?", "終了したアカウントを復元できますか？"),
      a: t("No. The local inventory cannot retrieve missing Centriq records. Verify any migration format before switching.", "아니요. 누락된 Centriq 기록을 가져올 수 없어요. 전환 전에 이전 가능한 형식을 확인하세요.", "いいえ。失われたCentriqの記録は取得できません。移行前に対応形式を確認してください。") },
    ],
  },
  {
    slug: "debt-payoff-toggl-paprika-offline-utility-alternatives",
    app: "debtsnow", tool: "debt-snowball-avalanche-calculator",
    companions: [{ app: "timebill", tool: "billable-hours-rounding-calculator" }, { app: "bakescale", tool: "bakers-percentage-recipe-scaler" }],
    reference: "Debt Payoff Planner / Toggl / Paprika 4",
    sources: {
      "Debt Payoff Planner": "https://www.debtpayoffplanner.com/about-us/",
      "Toggl Track": "https://community.toggl.com/t/overview-of-reports-in-the-track-webapp/51",
      "Paprika 4": "https://paprikaapp.com/news/2026/11/06/paprika-4-is-now-available-for-all-users/"
    },
    title: t("Offline alternatives to Debt Payoff Planner, Toggl and Paprika 4", "Debt Payoff Planner·Toggl·Paprika 4 오프라인 대안 3종", "Debt Payoff Planner・Toggl・Paprika 4のオフライン代替3選"),
    description: t("Try DebtSnow payoff comparisons, TimeBill session rounding and BakeScale dough math with three free browser calculators.", "DebtSnow의 부채 상환 비교, TimeBill의 건별 청구 올림, BakeScale의 반죽 계산을 무료 웹 도구 3종으로 체험하세요.", "DebtSnowの返済比較、TimeBillの請求時間切り上げ、BakeScaleの生地計算を無料Webツール3種で試せます。"),
    lead: t("Choose by the result you need today. The three calculators work independently and require no account. The corresponding offline apps are in development.", "오늘 필요한 결과부터 고르세요. 세 계산기는 각각 가입 없이 이용할 수 있어요. 연결된 오프라인 앱은 출시 준비 중입니다.", "今日必要な結果から選んでください。計算機はそれぞれ登録不要です。対応するオフラインアプリは開発中です。"),
    rows: [
      { label: t("Debt Payoff Planner", "Debt Payoff Planner", "Debt Payoff Planner"),
        sanda: t("DebtSnow compares two payoff orders with no bank login.", "DebtSnow는 은행 로그인 없이 두 상환 순서를 비교해요.", "DebtSnowは銀行ログインなしで返済順を比較します。"),
        check: t("Compare payoff dates using identical minimums.", "같은 최소 납입액으로 완납월을 비교하세요.", "最低返済額をそろえて完済月を比べます。") },
      { label: t("Toggl Track", "Toggl Track", "Toggl Track"),
        sanda: t("TimeBill focuses on individual time entries and billable rounding.", "TimeBill은 개인별 작업 시간과 청구 올림에 집중해요.", "TimeBillは個人の作業記録と請求単位の切り上げに特化します。"),
        check: t("Check Toggl plan terms for team reporting.", "팀 리포트가 필요하면 Toggl 요금제를 확인하세요.", "チーム集計にはTogglのプランを確認します。") },
      { label: t("Paprika 4", "Paprika 4", "Paprika 4"),
        sanda: t("BakeScale rescales dough from available flour.", "BakeScale은 보유한 밀가루로 반죽량을 역산해요.", "BakeScaleは手元の粉量から生地を換算します。"),
        check: t("Check Paprika 4 if you need cross-platform recipe management.", "여러 기기에서 레시피를 관리한다면 Paprika 4를 확인하세요.", "複数の環境でレシピを管理するならPaprika 4を確認します。") },
      { ...ROW_STATUS("DebtSnow"), sanda: t("All three apps are in development. The three web tools are available now.", "세 앱은 출시 준비 중이며 웹 도구 세 가지는 지금 이용할 수 있어요.", "3アプリは開発中です。Webツールは3種類とも今すぐ利用できます。") },
    ],
    sections: [{ h: t("Three checks you can repeat", "직접 비교할 세 가지", "試せる三つの計算"),
      p: t("Try a fixed monthly debt budget, a 7-minute session rounded to 6-minute blocks, or a 500 g flour recipe with 350 g available. The last two yield 12 minutes and a 0.7 multiplier.", "고정 월 예산으로 상환 방식을 비교해 보세요. 7분 작업은 6분 단위 올림 시 12분, 밀가루 500g 레시피에 350g만 있으면 배율은 0.7이에요.", "月予算を固定して返済方法を比べます。7分の作業は6分単位なら12分、粉500gのレシピで350gしかなければ倍率は0.7です。") }],
    faq: [{ q: t("Do the calculators send payments or invoices?", "결제나 청구서 발송도 하나요?", "支払いや請求書送付もできますか？"),
      a: t("No. They return estimates only. Save your results separately before leaving.", "아니요. 계산 결과만 보여 줍니다. 나가기 전에 결과를 따로 보관하세요.", "いいえ。試算のみです。閉じる前に結果を別途保存してください。") },
    ],
  },
  {
    slug: "offline-2fa-authenticator-alternatives", app: "vaultotp", tool: "totp-tester", dateModified: "2026-12-23",
    reference: "Google Authenticator",
    sources: { "Google Authenticator": "https://support.google.com/accounts/answer/1066447?hl=en", "RFC 6238": "https://www.rfc-editor.org/rfc/rfc6238.html" },
    title: t("Offline 2FA alternatives · VaultOTP and Google Authenticator", "오프라인 2FA 인증기 비교 · VaultOTP와 Google Authenticator", "オフライン2FA比較・VaultOTPとGoogle Authenticator"),
    description: t("Compare offline codes, optional sync and encrypted backups before choosing a 2FA authenticator or paying for a plan.", "2FA 인증기의 오프라인 코드, 선택적 동기화, 암호화 백업과 구독 전 확인할 점을 비교해요.", "2FA認証アプリのオフラインコード、任意の同期、暗号化バックアップ、契約前の確認点を比べます。"),
    lead: t("Both support offline codes. The key difference is how you move to a new phone. VaultOTP uses a file you manage. Google Authenticator offers account sync or manual transfer.", "둘 다 오프라인 코드를 지원해요. 휴대폰을 바꿀 때 VaultOTP는 직접 관리하는 파일을 쓰고 Google Authenticator는 계정 동기화와 수동 이전 중에 고를 수 있어요.", "どちらもオフラインでコードを生成できます。機種変更時にVaultOTPは自分で管理するファイルを使い、Google Authenticatorはアカウント同期か手動移行を選べます。"),
    rows: [
      { label: t("Cloud", "클라우드", "クラウド"),
        sanda: t("VaultOTP keeps tokens on the device without cloud sync.", "VaultOTP는 클라우드 동기화 없이 기기에 키를 보관해요.", "VaultOTPはクラウド同期せず端末にキーを保存します。"),
        check: t("Google Authenticator can also run without a Google Account.", "Google Authenticator도 Google 계정 없이 쓸 수 있어요.", "Google AuthenticatorもGoogleアカウントなしで使えます。") },
      { label: t("Cost", "비용", "費用"),
        sanda: t("VaultOTP plans a one-time ad removal option.", "VaultOTP는 광고 제거를 일회성 구매로 제공할 예정이에요.", "VaultOTPは買い切りの広告削除を予定しています。"),
        check: t("Before subscribing, check whether export and restore remain available after cancellation.", "구독 전 해지 후에도 내보내기와 복원이 가능한지 확인하세요.", "契約前に解約後も書き出しと復元ができるか確認します。") },
      ROW_STATUS("VaultOTP"),
    ],
    sections: [{ h: t("Rehearse with a public example", "공개 예시로 이전 연습", "公開例で移行を試す"),
      p: t("Use only the sample key in the browser. Compare the algorithm, digit count and 30-second interval. For VaultOTP recovery, keep both the encrypted backup and its passphrase accessible.", "브라우저에서는 예시 키로만 알고리즘과 자릿수, 30초 주기를 비교하세요. VaultOTP를 복원하려면 암호화 파일과 암호구를 모두 보관해야 해요.", "ブラウザではサンプルキーだけでアルゴリズム、桁数、30秒周期を比べます。VaultOTPの復元には暗号化ファイルとパスフレーズの両方を保管してください。") }],
    faq: [{ q: t("Can I keep tokens in the tester?", "테스터에 키를 보관할 수 있나요?", "テスターにキーを保管できますか？"),
      a: t("No. It compares temporary test codes and stores no vault. Never paste real enrollment links.", "아니요. 테스트 코드만 대조하고 금고를 저장하지 않아요. 실제 등록 링크는 입력하지 마세요.", "いいえ。テストコードを照合するだけで保管機能はありません。実際の登録リンクは入力しないでください。") }],
  },
  {
    slug: "offline-sobriety-habit-quit-tracker-alternatives", app: "cleanday", tool: "quit-savings", dateModified: "2026-12-23",
    reference: "I Am Sober", sources: { "I Am Sober": "https://iamsober.com/en/site/home" },
    title: t("Offline sobriety and habit tracking · CleanDay vs I Am Sober", "오프라인 금주·습관 단절 기록 비교 · CleanDay와 I Am Sober", "禁酒・習慣断ちの記録比較・CleanDayとI Am Sober"),
    description: t("Compare CleanDay’s private habit counters with daily pledges and peer support in I Am Sober. Estimate time and money saved.", "CleanDay의 개인 습관 기록과 I Am Sober의 매일 다짐·커뮤니티를 비교하고 절약액을 계산해요.", "CleanDayの個人記録とI Am Soberの毎日の誓い・交流機能を比べ、節約額と時間を試算できます。"),
    lead: t("For private progress across several habits, consider CleanDay. If sharing a milestone with peers helps you return each day, look at the I Am Sober community.", "여러 습관의 변화를 혼자 기록하고 싶다면 CleanDay를 살펴보세요. 매일 기록하는 데 경험 공유가 도움이 된다면 I Am Sober의 커뮤니티도 확인해 보세요.", "複数の習慣を一人で記録するならCleanDay、毎日続けるために節目を仲間と共有したいならI Am Soberのコミュニティも確認してください。"),
    rows: [
      { label: t("Daily routine", "매일 하는 일", "毎日の習慣"),
        sanda: t("Log a check-in and review each habit’s elapsed time and savings.", "체크인하고 습관별 경과 시간과 절약액을 확인해요.", "チェックインして習慣ごとの経過時間と節約額を確認します。"),
        check: t("I Am Sober pairs a daily pledge with a review.", "I Am Sober에는 매일 다짐과 돌아보기 기능이 있어요.", "I Am Soberには毎日の誓いと振り返りがあります。") },
      { label: t("Support", "지원", "サポート"),
        sanda: t("Revisit your own reasons in a 60-second pause.", "60초 동안 잠시 멈추고 나의 이유를 다시 봐요.", "60秒間立ち止まり、自分の理由を振り返ります。"),
        check: t("Check who can read posts before sharing in a group.", "그룹에 글을 올리기 전 공개 범위를 확인하세요.", "グループ投稿の前に公開範囲を確認します。") },
      ROW_STATUS("CleanDay"),
    ],
    sections: [{ h: t("Compare a week first", "먼저 일주일 비교하기", "まず1週間を比べる"),
      p: t("At 20 minutes per day, one week frees 2 hours and 20 minutes. Change the start date to compare calendar months. Milestones describe time, with no medical assessment.", "하루 20분이면 일주일에 2시간 20분이에요. 시작일을 바꿔 달력 기준 한 달도 비교해 보세요. 이정표는 경과 시간만 알려 주며 의학적 평가는 하지 않아요.", "1日20分なら1週間で2時間20分です。開始日を変えて暦の1か月も比べてください。節目は経過時間だけを示し、医学的な評価はしません。") }],
    faq: [{ q: t("Can I track two habits online here?", "웹에서 습관 두 개를 관리할 수 있나요?", "Webで習慣を二つ管理できますか？"),
      a: t("The calculator estimates one habit at a time. CleanDay keeps separate counters on your device.", "웹은 한 번에 한 가지씩 계산해요. CleanDay에서는 기기에 습관별로 기록해요.", "Webは一度に一つを計算します。CleanDayは端末に習慣別の記録を残します。") }],
  },
  {
    slug: "private-offline-mood-tracker-alternatives", app: "moodpulse", tool: "mood-checkin", dateModified: "2026-12-23",
    reference: "Daylio", sources: { "Daylio": "https://daylio.net/" },
    title: t("Private offline mood logs · MoodPulse and Daylio", "비공개 오프라인 기분 일기 비교 · MoodPulse와 Daylio", "非公開のオフライン気分日記・MoodPulseとDaylio"),
    description: t("Compare activity tags, energy scores and backup choices in MoodPulse and Daylio. Try a seven-day browser log.", "MoodPulse와 Daylio의 활동 태그, 에너지 점수, 백업 방식을 비교하고 7일 기록을 체험해 보세요.", "MoodPulseとDaylioの活動タグ、エネルギー評価、バックアップ方法を比べ、7日間の記録を試せます。"),
    lead: t("Choose MoodPulse to score mood and energy separately. Daylio combines mood and activity entries with charts and goals. Decide where a backup should live before you begin.", "기분과 에너지를 따로 매기고 싶다면 MoodPulse를 살펴보세요. Daylio는 기분·활동 기록에 차트와 목표를 연결해요. 시작 전 백업할 위치도 정해 보세요.", "気分とエネルギーを別々に記録するならMoodPulseが候補です。Daylioは気分と活動をグラフや目標に結び付けます。先にバックアップ先も決めましょう。"),
    rows: [
      { label: t("Patterns", "패턴", "傾向"),
        sanda: t("Compare a 14-day trend and a color-coded year.", "14일 추이와 색으로 표시한 1년을 확인해요.", "14日間の推移と色で示す1年間を確認します。"),
        check: t("Daylio charts mood and activities together.", "Daylio는 기분과 활동을 함께 시각화해요.", "Daylioは気分と活動を一緒に可視化します。") },
      { label: t("Backup", "백업", "バックアップ"),
        sanda: t("Manage exported JSON or CSV files yourself.", "JSON·CSV로 내보낸 파일을 직접 관리해요.", "書き出したJSON・CSVを自分で管理します。"),
        check: t("Daylio describes backup to Google Drive or iCloud.", "Daylio는 Google Drive 또는 iCloud 백업을 안내해요.", "DaylioはGoogle DriveまたはiCloudへのバックアップを案内しています。") },
      ROW_STATUS("MoodPulse"),
    ],
    sections: [{ h: t("Read the two scores together", "두 점수를 함께 읽기", "二つの点数を一緒に見る"),
      p: t("Two days can have the same mood and different energy. Try 4/2 and 4/5 on separate dates. Compare tagged and untagged days while checking how many days each average covers.", "기분이 같아도 에너지는 다를 수 있어요. 서로 다른 날에 4/2와 4/5를 기록해 보세요. 활동 여부별 평균을 볼 때는 기록한 날 수도 확인하세요.", "気分が同じでもエネルギーは変わります。別の日に4/2と4/5を記録して、活動の有無による平均と日数を比べましょう。") }],
    faq: [{ q: t("Will the web log sync to MoodPulse?", "웹 기록이 MoodPulse로 동기화되나요?", "Web記録はMoodPulseに同期されますか？"),
      a: t("No. This tab holds up to seven days for this browser session. The averages show associations only and cannot diagnose a condition.", "아니요. 이 탭의 세션에 최대 7일만 기록해요. 평균은 관련성을 보여 줄 뿐 진단할 수 없어요.", "いいえ。このタブのセッションに最大7日分を保存します。平均は関連を示すだけで診断はできません。") }],
  },
  {
    slug: "offline-net-worth-fire-tracker-alternatives", app: "wealthdeck", tool: "fire-calculator", dateModified: "2026-12-23",
    reference: "Monarch", sources: { "Monarch": "https://www.monarch.com/pricing", "Charles Schwab": "https://www.schwab.com/learn/story/beyond-4-rule-how-much-can-you-spend-retirement" },
    title: t("Offline net worth and FIRE alternatives · WealthDeck vs Monarch", "오프라인 순자산·FIRE 관리 비교 · WealthDeck과 Monarch", "オフライン純資産・FIRE管理比較・WealthDeckとMonarch"),
    description: t("Compare manual net worth snapshots with subscription account syncing, then test the 4% rule in a local FIRE calculator.", "직접 기록하는 월별 순자산과 구독형 계좌 동기화를 비교하고 4% 룰로 FIRE 목표액을 계산해요.", "月次の手入力とサブスク型の口座同期を比較し、4％ルールでFIRE目標額を試算できます。"),
    lead: t("WealthDeck suits a monthly review without connecting accounts. Monarch offers a subscription with account syncing. Decide how often you want balances refreshed.", "계좌를 연결하지 않고 월별로 점검하려면 WealthDeck을 살펴보세요. Monarch는 구독으로 계좌 동기화를 제공해요. 잔액을 얼마나 자주 갱신할지 정해 보세요.", "口座をつながず月ごとに確認するならWealthDeck、口座同期を利用するなら有料のMonarchが候補です。残高を更新する頻度を決めましょう。"),
    rows: [
      { label: t("Balances", "잔액", "残高"),
        sanda: t("Enter assets and liabilities manually in four currencies.", "네 통화로 자산과 부채를 직접 입력해요.", "4通貨で資産と負債を手入力します。"),
        check: t("Check support for your institutions before subscribing to Monarch.", "Monarch 구독 전에 사용하는 금융기관의 지원 여부를 확인하세요.", "Monarchを契約する前に利用中の金融機関が対象か確認します。") },
      { label: t("Planning", "계획", "計画"),
        sanda: t("Review monthly snapshots and model a FIRE target.", "월별 순자산을 검토하고 FIRE 목표액을 추정해요.", "毎月の純資産を確認しFIRE目標額を試算します。"),
        check: t("Can you change the withdrawal rate and return independently?", "인출률과 수익률을 따로 바꿀 수 있나요?", "引出率と利回りを別々に変えられますか？") },
      ROW_STATUS("WealthDeck"),
    ],
    sections: [{ h: t("Check the target first", "목표액부터 확인하기", "まず目標額を確認"),
      p: t("At $2,000 a month, annual spending is $24,000. Dividing by 0.04 gives a $600,000 target. Try 3.5% with the same spending to see how the timeline changes.", "월 200만 원이면 연 2,400만 원이에요. 0.04로 나누면 목표는 6억 원이에요. 지출을 그대로 두고 3.5%로 바꿔 기간을 비교해 보세요.", "月20万円なら年間240万円です。0.04で割ると目標は6,000万円です。支出を固定して3.5%に変え、期間を比べましょう。") }],
    faq: [{ q: t("Does reaching the target guarantee retirement income?", "목표를 달성하면 은퇴 소득이 보장되나요?", "目標に達すれば退職後の収入は保証されますか？"),
      a: t("No. The calculator assumes steady returns and omits inflation, taxes and fees. It provides no investment advice.", "아니요. 일정한 수익률을 가정하며 물가·세금·수수료는 제외해요. 투자 자문이 아닙니다.", "いいえ。一定の利回りを仮定し物価変動、税金、手数料は含みません。投資助言ではありません。") }],
  },
  {
    slug: "sokey-wordboard-offline-mechanical-keyboard-alternative", dateModified: "2026-12-23",
    app: "keythock", tool: "mechanical-keyboard-tester", reference: "SoKey · WordBoard",
    sources: {
      "SoKey (쏘키) · App Store KR": "https://apps.apple.com/kr/app/id6790016733",
      "WordBoard · App Store US": "https://apps.apple.com/us/app/wordboard-copy-paste-keyboard/id960167417",
      "Apple Developer · Configuring open access for a custom keyboard": "https://developer.apple.com/documentation/uikit/configuring-open-access-for-a-custom-keyboard",
    },
    title: t(
      "SoKey and WordBoard alternatives for offline typing",
      "쏘키·WordBoard 대안 비교와 오프라인 키보드 선택법",
      "SoKey・WordBoardの代替候補とオフラインキーボードの選び方",
    ),
    description: t(
      "Compare SoKey switch sounds, WordBoard shortcuts and KeyThock’s planned offline keyboard. Check iOS Full Access, Korean layouts and recurring costs.",
      "쏘키의 타건음, WordBoard의 단축 문구와 KeyThock의 오프라인 키보드 설계를 비교해요. iOS 전체 접근, 한글 자판과 구독 조건도 확인하세요.",
      "SoKeyの打鍵音、WordBoardの定型文、KeyThockのオフライン設計を比較。iOSのフルアクセス、韓国語配列、継続料金を確認できます。",
    ),
    lead: t(
      "For switch sounds and AI editing, look at SoKey. For reusable templates across devices, consider WordBoard. KeyThock is a pre-release option designed to combine mechanical sounds and saved phrases offline.",
      "타건음과 AI 교정이 필요하면 쏘키를, 여러 기기에서 같은 문구를 쓰려면 WordBoard를 살펴보세요. 출시 준비 중인 KeyThock은 타건음과 저장 문구를 오프라인에서 함께 쓰도록 설계했어요.",
      "打鍵音とAI校正ならSoKey、複数の端末で定型文を使うならWordBoardが候補です。リリース準備中のKeyThockは、打鍵音と定型文をオフラインで併用できる設計です。",
    ),
    rows: [
      { label: t("Sounds & cost", "타건음·비용", "打鍵音と料金"),
        sanda: t("All eight sounds are planned to be free. Ad removal is a one-time purchase.", "타건음 8종은 모두 무료로 제공하고, 광고 제거는 한 번만 결제하는 방식으로 준비 중이에요.", "打鍵音8種はすべて無料で、広告の削除は買い切りの予定です。"),
        check: t("SoKey’s Korean listing offers Red and Brown free. Blue, Black, Cream and AI editing are among the Pass subscription features.", "쏘키의 한국 스토어 설명에 따르면 적축·갈축은 무료이고 청축·흑축·크림축과 AI 교정 등은 Pass 구독에 포함돼요.", "韓国ストアのSoKeyでは赤軸と茶軸が無料で、青軸・黒軸・クリーム軸やAI校正などはPassの対象です。") },
      { label: t("Phrases", "저장 문구", "定型文"),
        sanda: t("Tap once to insert a phrase saved on the device.", "기기에 저장한 문구를 한 번 눌러 입력하는 방식이에요.", "端末に保存した文をワンタップで挿入する設計です。"),
        check: t("WordBoard’s US listing includes six free keys, unlimited keys with Pro and optional iCloud sync.", "WordBoard 미국 스토어는 무료 키 6개, Pro 무제한 키와 선택형 iCloud 동기화를 안내해요.", "米国ストアのWordBoardでは無料で6キー、Proで無制限となり、iCloud同期も選べます。") },
      { label: t("Typing offline", "오프라인 입력", "オフライン入力"),
        sanda: t("The keyboard is designed to process typing and insert snippets without a network connection.", "키보드는 네트워크 연결 없이 입력을 처리하고 저장 문구를 불러오도록 설계했어요.", "キーボードはネット接続なしで文字入力と定型文の挿入を行う設計です。"),
        check: t("For cloud AI, check what text leaves the device when you request a rewrite and whether plain typing still works offline.", "클라우드 AI로 문장을 고칠 때 어떤 내용이 전송되는지, 오프라인에서도 기본 입력이 되는지 확인하세요.", "クラウドAIで文章を直す際に送信される範囲と、オフラインでも通常の入力ができるかを確認しましょう。") },
      { ...ROW_STATUS("KeyThock"), label: t("Status", "출시", "提供状況") },
    ],
    sections: [
      { h: t("What iOS Full Access changes", "iOS 전체 접근을 켜면 달라지는 점", "iOSのフルアクセスで変わること"),
        p: t(
          "Apple blocks network and speaker access for a keyboard extension by default. Allow Full Access enables additional capabilities, including networking. The switch alone cannot tell you whether text is sent. WordBoard requests it for sharing keys with its app. KeyThock’s zero-network design applies to typing, so check iOS sound permissions separately from the host app’s ads and purchases.",
          "Apple은 기본적으로 키보드 확장의 네트워크와 스피커 접근을 막아요. ‘전체 접근 허용’을 켜면 네트워크 사용 등이 가능해져요. 권한만으로 입력 내용의 실제 전송 여부를 판단할 수는 없어요. WordBoard는 앱과 키를 공유하기 위해 이 권한을 요청한다고 설명해요. KeyThock의 무통신 설계는 키보드 입력에 적용돼요. iOS 타건음 권한과 본앱의 광고·결제 통신은 따로 확인하세요.",
          "Appleは初期状態でキーボード拡張のネット通信とスピーカー利用を制限します。「フルアクセスを許可」で通信などが可能になります。権限だけでは実際の送信の有無はわかりません。WordBoardはアプリとキーを共有するために求めると説明しています。KeyThockで通信しない設計の対象はキー入力です。iOSの音声権限や本体アプリの広告・購入時の通信は個別に確認してください。",
        ) },
      { h: t("Which Korean layouts are planned?", "어떤 한글 자판을 준비하고 있나요?", "対応予定の韓国語配列は？"),
        p: t(
          "The five layouts planned for KeyThock are Dubeolsik (두벌식), Cheonjiin (천지인), Cheonjiin Plus (천지인 플러스), Naratgeul (나랏글) and Danmoeum (단모음). Test a word with a final consonant and then correct it with Backspace. The web tester uses your current input method and previews sounds only.",
          "KeyThock은 두벌식, 천지인, 천지인 플러스, 나랏글, 단모음까지 한글 자판 5종을 준비하고 있어요. 받침이 있는 단어를 쓴 뒤 지우기 키로 고쳐 보세요. 웹 테스트는 현재 기기 자판으로 입력하며 타건음만 미리 들어볼 수 있어요.",
          "KeyThockの韓国語配列は두벌식（2ボル式）、천지인、천지인 플러스、나랏글、단모음の5種類を予定しています。パッチムのある単語を打ち、削除キーで直してみましょう。Web版は端末の入力方式を使う打鍵音の試聴用です。",
        ) },
    ],
    faq: [
      { q: t("Do I need AI to repeat a reply?", "같은 답변을 보낼 때도 AI가 필요한가요?", "同じ返信にAIは必要ですか？"),
        a: t("A saved snippet works for identical replies like “I’ll check and get back to you.” AI rewriting is useful when you want the tone or wording to change.", "‘확인 후 연락드리겠습니다’처럼 그대로 쓰는 답변은 저장 문구로 충분해요. 말투나 표현을 바꾸고 싶다면 AI 교정을 살펴보세요.", "「確認してご連絡します」のように同じ返信なら定型文で十分です。口調や表現を変えたい場合はAIによる書き換えが役立ちます。") },
      { q: t("Can I compare sounds before subscribing?", "구독 전에 소리를 비교할 수 있나요?", "契約前に音を比べられますか？"),
        a: t("Try the same sentence with all eight synthesized sounds here for free. They simulate switch styles. Check each app’s own samples and your local renewal terms before paying.", "이 페이지에서 연결한 무료 도구로 같은 문장을 8가지 합성음으로 입력해 보세요. 스위치 특성을 흉내 낸 소리예요. 결제 전 각 앱의 실제 소리와 지역별 갱신 조건도 확인하세요.", "無料ツールで同じ文を8種類の合成音で試せます。スイッチの特徴を再現した音です。購入前に各アプリの実際の音と地域ごとの更新条件も確認しましょう。") },
    ],
  },
  {
    slug: "teleprompter-offline-free-alternative", dateModified: "2026-12-24",
    app: "cueprompt", tool: "teleprompter-online", reference: "Teleprompter for Video",
    title: t("Free offline teleprompter or a video subscription?", "무료 오프라인 프롬프터와 영상 구독 앱, 어느 쪽이 맞을까요?", "無料のオフラインプロンプターと動画サブスクの選び方"),
    description: t("Compare timed scrolling in the free web tool and CuePrompt with the recording and voice-assisted features in Teleprompter for Video.", "무료 웹 도구와 CuePrompt의 정속 스크롤을 Teleprompter for Video의 녹화·음성 지원 기능과 비교해요.", "無料WebツールとCuePromptの定速表示を、Teleprompter for Videoの録画や音声連動と比べます。"),
    lead: t("If another device films you, try the browser prompter first. If you pause often or film yourself on one phone, voice tracking or an integrated camera may be worth paying for.", "다른 기기로 촬영한다면 웹 프롬프터부터 써 보세요. 자주 멈추거나 휴대폰 한 대로 촬영한다면 음성 추적이나 녹화 기능을 살펴보세요.", "別の機器で撮るなら、まずブラウザで試せます。間が多い場合やスマホ1台で撮る場合は音声連動や録画機能に価値があります。"),
    rows: [
      { label: t("Pacing","속도","速度"), sanda: t("Set a tempo and insert timed pauses in saved scripts.","저장한 대본에 속도와 멈춤 시간을 지정해요.","台本に速度と間を指定できます。"), check: t("Can the text follow your voice in your language?","내 언어로 말할 때도 음성을 따라가나요?","使う言語で音声に追従しますか？") },
      { label: t("Camera","카메라","カメラ"), sanda: t("Rehearsal and mirror display only. Use a separate camera.","리허설과 반전 표시를 지원해요. 촬영은 별도예요.","練習と反転表示用です。撮影は別途行います。"), check: t("Do you need captions on the same phone?","한 기기에서 자막 작업까지 해야 하나요?","同じ端末で字幕も必要ですか？") },
      ROW_STATUS("CuePrompt"),
    ],
    sections: [
      { h: t("What the subscription offers","구독 전에 볼 기능","契約前に確認する機能"), p: t("The US App Store lists monthly and annual Premium options for Teleprompter for Video. The app describes voice-assisted scrolling, recording and captions. Check the tier for each feature and your local renewal price.", "미국 App Store에는 Teleprompter for Video의 월간·연간 Premium이 있어요. 앱은 음성 연동 스크롤, 녹화, 자막을 소개해요. 필요한 기능이 어느 요금제에 있는지와 현지 갱신가를 확인하세요.", "米国App StoreにはTeleprompter for Videoの月額・年額Premiumがあります。音声連動、録画、字幕が紹介されています。必要な機能の対象プランと地域の更新料金を確認しましょう。") },
      { h: t("Run a one-minute rehearsal","1분 리허설","1分間の練習"), p: t("Read 120 words at 120 WPM and pause once for emphasis. If the line gets ahead, slow the browser down. CuePrompt adds saved scripts and timed holds for repeated takes.", "120 WPM으로 영어 120단어를 읽으며 한 번 쉬어 보세요. 글이 앞서면 속도를 낮추세요. CuePrompt에서는 대본과 멈춤 시간을 저장해 반복할 수 있어요.", "120 WPMで英語120語を読み、一度間を取ります。表示が先行したら速度を下げます。CuePromptでは台本と間を保存して繰り返せます。") },
    ],
    faq: [
      { q: t("Can I rehearse offline today?","지금 오프라인 연습이 되나요?","今すぐオフラインで練習できますか？"), a: t("Load the free tool before disconnecting and keep the tab open. Reloading clears the script.","무료 도구를 먼저 열고 연결을 끊은 뒤 탭을 유지하세요. 새로고침하면 대본이 사라져요.","無料ツールを読み込んでから切断し、タブを開いたまま使います。再読み込みで台本は消えます。") },
      { q: t("Should I mirror the script?","반전이 필요한가요?","反転は必要ですか？"), a: t("Mirror it for a single reflection in prompter glass. Leave it off when reading directly.","반사판에 한 번 비추면 켜고 화면을 직접 읽을 때는 꺼 두세요.","反射板に一度映す場合はオン、画面を直接読む場合はオフにします。") },
    ],
    sources: { "Teleprompter for Video · US App Store": "https://apps.apple.com/us/app/teleprompter-for-video/id1139307843" },
  },
  {
    slug: "photopills-sun-seeker-offline-alternative", dateModified: "2026-12-24",
    app: "sunarc", tool: "golden-hour-calculator", reference: "PhotoPills · Sun Seeker",
    title: t("PhotoPills and Sun Seeker alternatives for offline golden hour planning", "PhotoPills·Sun Seeker 대안으로 골든아워 계산하기", "PhotoPills・Sun Seekerの代わりにオフラインで撮影時間を調べる"),
    description: t("Compare free solar calculations and SunArc with paid map and AR planners for photography.", "무료 태양 계산기와 SunArc를 유료 지도·AR 촬영 플래너와 비교해요.", "無料の太陽計算とSunArcを、有料の地図・AR撮影プランナーと比較します。"),
    lead: t("For a start time and shadow length, coordinates are enough. For a shot of the sun between two towers, a map or camera overlay can save a scouting trip.", "촬영 시간과 그림자 길이는 좌표로 계산해요. 건물 두 동 사이로 해가 뜨는 구도를 찾으려면 지도나 카메라 오버레이가 유용해요.", "撮影時刻と影の長さは座標から計算できます。ビルの間に太陽を入れる構図なら地図やカメラへの重ね表示が役立ちます。"),
    rows: [
      { label: t("Location","장소","場所"), sanda: t("Save cities or coordinates and dates on the device.","도시나 좌표와 날짜를 기기에 저장해요.","都市や座標と日付を端末に保存します。"), check: t("Do you need to place a pin on a map?","지도에서 지점을 찍어야 하나요?","地図で地点を指定しますか？") },
      { label: t("Light","빛","光"), sanda: t("Check sun and moon paths and model an obstruction by height and distance.","해와 달의 경로를 보고 높이와 거리로 장애물 영향을 계산해요.","太陽と月の軌道を確認し、障害物の高さと距離で遮光を試算します。"), check: t("Do you need an AR preview in the field?","현장에서 AR로 미리 봐야 하나요?","現地でAR表示が必要ですか？") },
      ROW_STATUS("SunArc"),
    ],
    sections: [
      { h: t("When an upfront purchase helps","선결제 앱이 유용할 때","有料アプリが役立つ場面"), p: t("Both US App Store pages list an upfront price. PhotoPills includes map planning for the sun, moon and Milky Way. Sun Seeker shows a solar path over the camera view. Check local pricing and device compatibility before buying.", "미국 App Store에서 두 앱 모두 구매 가격을 표시해요. PhotoPills는 지도에서 해·달·은하수 구도를 계획하고 Sun Seeker는 카메라 화면에 태양 경로를 표시해요. 결제 전 국내 가격과 호환 기기를 확인하세요.", "米国App Storeではどちらも購入価格が表示されます。PhotoPillsは太陽・月・天の川の地図計画、Sun Seekerはカメラ上の太陽軌道に対応します。地域の価格と対応端末を確認しましょう。") },
      { h: t("Plan a portrait without a map","지도 없이 인물 촬영 준비하기","地図なしでポートレートを計画"), p: t("Enter the subject’s height and try two times near sunset. As altitude falls, the shadow grows in the direction opposite the sun. Check the actual horizon for walls and trees.", "키를 입력하고 일몰 전 두 시각을 비교하세요. 고도가 낮아질수록 그림자가 해 반대쪽으로 길어져요. 현장에서는 벽이나 나무가 가리는지 살펴보세요.", "身長を入れて日没前の2時刻を比べます。高度が下がるほど太陽の反対側に影が伸びます。現地では壁や木の位置も確認します。") },
    ],
    faq: [
      { q: t("Is GPS required?","GPS가 필요한가요?","GPSは必要ですか？"), a: t("The free calculator uses typed coordinates or eight city presets. Once loaded it needs no location permission or network.","무료 계산기는 좌표나 도시 8곳을 사용해요. 페이지를 연 뒤에는 위치 권한과 네트워크가 필요 없어요.","無料計算機は座標入力か8都市から選べます。読み込み後は位置情報の許可も通信も不要です。") },
      { q: t("Why can two planners disagree?","계산기마다 결과가 다른 이유는요?","時刻がアプリごとに違う理由は？"), a: t("Compare time zones, daylight saving and the chosen altitude limits. This tool uses −4° to +6° for golden hour.","시간대와 서머타임, 기준 고도를 확인하세요. 여기서는 골든아워를 −4°~+6°로 계산해요.","時差、夏時間、高度の基準を確認してください。ここでは−4°〜+6°を使います。") },
    ],
    sources: { "PhotoPills · US App Store": "https://apps.apple.com/us/app/photopills/id596026805", "Sun Seeker · US App Store": "https://apps.apple.com/us/app/sun-seeker-sunlight-tracker/id330247123" },
  },
  {
    slug: "voice-recorder-wav-trimmer-offline-alternative", dateModified: "2026-12-24",
    app: "tapecut", tool: "audio-wav-trimmer", reference: "Voice Recorder & Audio Editor",
    title: t("Offline WAV trimming or a voice recorder subscription?", "오프라인 WAV 편집과 음성 녹음 앱 구독 비교", "オフラインWAV編集と録音アプリのサブスクを比較"),
    description: t("Compare a local cut and download with TapeCut bookmarks and the subscription options in Voice Recorder & Audio Editor.", "기기에서 바로 자르고 저장하는 방법, TapeCut 북마크, Voice Recorder & Audio Editor 구독 범위를 비교해요.", "端末内での切り出し、TapeCutの目印、Voice Recorder & Audio Editorの契約範囲を比較します。"),
    lead: t("Already have a 16-bit PCM WAV? Trim a copy in the free browser tool. If you still need to capture an interview, choose a recorder based on how you will find and share a passage later.", "이미 16비트 PCM WAV가 있다면 무료 웹 도구로 사본을 만드세요. 인터뷰를 녹음하기 전이라면 나중에 필요한 구간을 찾고 공유하는 방식부터 비교하세요.", "16ビットPCM WAVがあれば無料Webツールで切り出せます。これから取材するなら、後で該当箇所を探して渡す方法で録音アプリを選びましょう。"),
    rows: [
      { label: t("Capture","녹음","録音"), sanda: t("Mark moments during a voice recording and replay a loop.","녹음 중에 표시하고 구간을 반복 재생해요.","録音中に目印を付け、区間を繰り返し再生します。"), check: t("Do you need searchable text or just bookmarks?","검색할 수 있는 텍스트가 필요한가요, 북마크면 충분한가요?","文字検索が必要ですか？目印で足りますか？") },
      { label: t("Output","저장","保存"), sanda: t("Save an edited mono WAV separately from the take.","원본과 별도로 모노 WAV를 저장해요.","元の録音とは別にモノラルWAVを保存します。"), check: t("Can you export the format your editor needs?","편집기에 맞는 형식으로 내보낼 수 있나요?","編集ソフト用の形式で書き出せますか？") },
      ROW_STATUS("TapeCut"),
    ],
    sections: [
      { h: t("Check what actually needs a plan","구독이 필요한 기능 확인하기","契約が必要な機能を確認"), p: t("TapMedia’s Voice Recorder & Audio Editor lists trimming, speed control and cloud export. Its US listing identifies call recording as subscription-based and also lists a monthly Pro bundle. That does not establish a paywall for basic trimming. Check your regional offer.", "TapMedia의 Voice Recorder & Audio Editor는 자르기, 속도 조절, 클라우드 내보내기를 소개해요. 미국 설명은 통화 녹음에 구독이 필요하다고 밝히며 월간 Pro 묶음도 안내해요. 기본 자르기까지 유료라는 뜻은 아니에요. 현지 조건을 확인하세요.", "TapMediaのVoice Recorder & Audio Editorは切り出し、速度調整、クラウド出力を案内しています。米国版では通話録音に契約が必要で、月額Proも掲載されています。基本の切り出しまで有料とは限りません。地域の条件を確認しましょう。") },
      { h: t("Test an edit before choosing","직접 편집해 보기","編集を試して選ぶ"), p: t("Select a few seconds of the demo tone. Add a short fade to each edge, listen at half speed and download. Open the copy to verify its length at normal speed.", "데모 음에서 몇 초를 고르고 양끝에 짧은 페이드를 넣어 보세요. 절반 속도로 들은 후 저장하고 다시 열어 원래 속도에서 길이를 확인하세요.", "デモ音の数秒を選び、両端に短いフェードをかけます。半速で聴いて保存し、再度開いて通常速度で長さを確認しましょう。") },
    ],
    faq: [
      { q: t("Can the web tool record my voice?","웹에서 녹음도 되나요?","Webで録音できますか？"), a: t("It edits existing files up to 32 MiB and never asks for a microphone. TapeCut is a separate pre-release recorder.","웹은 32 MiB 이하 파일을 편집하며 마이크를 쓰지 않아요. 녹음 앱 TapeCut은 출시 준비 중이에요.","Webは32 MiB以下のファイル編集用でマイクを使いません。録音用のTapeCutは公開準備中です。") },
      { q: t("Where does the audio go?","오디오는 어디에 저장되나요?","音声の保存先は？"), a: t("Audio stays in browser memory until you download a new WAV. The page sends no audio to SANDA. Check whether your download folder syncs elsewhere.","오디오는 브라우저 메모리에서 처리하고 새 WAV로 저장해요. SANDA에 전송하지 않아요. 다운로드 폴더의 동기화 설정은 따로 확인하세요.","音声はブラウザのメモリ内で処理し、新しいWAVとして保存します。SANDAへの送信はありません。保存先の同期設定も確認しましょう。") },
    ],
    sources: { "Voice Recorder & Audio Editor · US App Store": "https://apps.apple.com/us/app/voice-recorder-audio-editor/id685310398" },
  },
  {
    dateModified: "2026-12-24",
    slug: "offline-digging-drill-game-no-forced-ads", app: "coredrill", tool: "earth-drill-simulator",
    reference: "Offline digging games",
    title: t("How to Choose an Offline Digging Game Without Forced Ads", "강제 광고 없는 오프라인 땅파기 게임 고르는 법", "強制広告のないオフライン掘削ゲームの選び方"),
    description: t("Compare forced videos, stamina timers, ore exchange rates and JSON backups with CoreDrill’s pre-release design. Try a free browser drill run.", "강제 광고와 행동력 제한, 광석 교환 비율, JSON 백업을 출시 준비 중인 CoreDrill과 비교하고 브라우저에서 직접 굴착해 보세요.", "強制広告、スタミナ制限、鉱石の交換比率、JSONバックアップを公開準備中のCoreDrillと比較。ブラウザで掘削を試せます。"),
    lead: t(
      "You have five minutes on a train and need one more ore for a faster engine. Can you get it without signal, a video or a refill timer? Use these checks for any digging game. The CoreDrill column describes SANDA’s pre-release build.",
      "기차에서 5분 정도 시간이 나고 엔진 강화에 광석이 하나 모자라요. 통신이 끊겨도 영상 시청이나 행동력 충전 없이 얻을 수 있을까요? 아래 기준으로 비교해 보세요. CoreDrill 항목은 산다의 출시 전 버전을 기준으로 정리했어요.",
      "電車の中で遊べるのは5分。エンジン強化に鉱石があと1個必要です。圏外でも動画や回復待ちなしで入手できるでしょうか。次の項目で比べてみましょう。CoreDrill欄はSANDAの公開前の仕様です。",
    ),
    rows: [
      { label: t("Ad breaks", "광고 시점", "広告のタイミング"),
        sanda: t("No forced gameplay ads. Ads default to off. Only the settings footer has a banner slot.", "플레이 도중 강제 광고가 없어요. 광고는 기본으로 꺼져 있고 설정 하단에만 배너 자리가 있어요.", "プレイ中の強制広告はありません。初期設定では広告はオフで、バナー枠は設定画面の下部だけです。"),
        check: t("Decline a bonus video. Can you still collect the base reward and keep drilling?", "보너스 영상을 거절해도 기본 보상을 받고 계속 팔 수 있나요?", "ボーナス動画を断っても基本報酬を受け取り、掘り続けられますか？") },
      { label: t("Stamina", "행동력", "スタミナ"),
        sanda: t("No stamina refills. Heat slows the rig. Guardians can stop progress until you fight them.", "행동력 충전은 없어요. 과열되면 느려지고 수호자를 만나면 처치할 때까지 진행이 멈춰요.", "スタミナの回復待ちはありません。過熱で減速し、守護者を倒すまで先には進めません。"),
        check: t("After a long run, can you start another immediately in airplane mode?", "오래 플레이한 뒤 비행기 모드에서 곧바로 다시 시작할 수 있나요?", "長く遊んだ後、機内モードですぐ次のプレイを始められますか？") },
      { label: t("Ore exchange", "광석 변환", "鉱石変換"),
        sanda: t("Exchange five lower-tier ores for one unlocked ore one tier higher. Research improves the rate to four, then three.", "하위 광석 5개를 이미 해금한 바로 위 등급 광석 1개로 바꿔요. 연구하면 필요한 수량이 4개, 3개로 줄어요.", "下位の鉱石5個を解放済みの1段上の鉱石1個に変換。研究で必要数は4個、さらに3個に減ります。"),
        check: t("Can you see the cost before trading? Is the output guaranteed or random?", "교환 전 비용이 보이나요? 결과가 확정인가요, 무작위인가요?", "交換前に必要数が分かりますか？結果は確定ですか、抽選ですか？") },
      { label: t("Save files", "저장 파일", "セーブファイル"),
        sanda: t("Local saves with manual JSON export and confirmed restore in Settings.", "기기에 저장하며 설정에서 JSON으로 내보내거나 확인 후 복원해요.", "端末に保存し、設定からJSONの書き出しと確認後の復元ができます。"),
        check: t("Can you keep a copy outside the app and restore it on a compatible device?", "앱 밖에 사본을 보관하고 호환 기기에서 복원할 수 있나요?", "アプリの外にコピーを保管し、対応端末で復元できますか？") },
      ROW_STATUS("CoreDrill"),
    ],
    sections: [
      { h: t("Count the cost of two ore conversions", "두 단계 변환 비용 계산하기", "2段階の変換費用を計算する"),
        p: t("At five for one, skipping two ore tiers takes 25 pieces. At three for one it takes nine. If your next upgrade also uses the lower ore, set those pieces aside first. A fixed exchange gives you a choice between mining longer and spending a known amount now.", "5개로 1개를 만들면 두 등급 위 광석 하나에 25개가 들어요. 3개로 1개를 만들면 9개예요. 다음 강화에도 하위 광석이 필요하면 그만큼 먼저 남겨 두세요. 비율이 고정되면 채굴을 더 할지 지금 교환할지 판단하기 쉬워요.", "5個で1個なら2段上の鉱石には25個、3個で1個なら9個必要です。次の強化にも下位の鉱石を使うなら先に取り分けましょう。比率が固定なら、掘り続けるか今交換するかを判断できます。") },
      { h: t("Before changing phones", "휴대폰을 바꾸기 전에", "機種変更の前に"),
        p: t("Keep the original installation. Export a dated copy outside the app, transfer it to the new device and back up any existing run there before restoring. Check depth and rig levels before erasing the old copy. A manual backup only includes progress up to export time.", "기존 앱을 그대로 두고 날짜를 붙인 파일을 앱 밖에 저장해 새 기기로 옮기세요. 새 기기에도 진행 기록이 있으면 먼저 백업하세요. 복원 뒤 깊이와 장비 레벨을 대조하고 나서 이전 사본을 지우세요. 수동 백업에는 내보낸 시점까지만 담겨요.", "元のアプリを残し、日付を付けてアプリ外に書き出したファイルを新端末に移します。新端末にも記録があれば復元前に退避します。深さと装備レベルを照合してから古いコピーを消しましょう。手動保存の対象は書き出し時点までです。") },
    ],
    faq: [
      { q: t("Does offline play rule out forced ads?", "오프라인 게임은 강제 광고가 없나요?", "オフラインなら強制広告はありませんか？"),
        a: t("Offline support tells you what works without a connection. Test a second run online too, especially after a reward or a restart.", "오프라인 지원은 연결 없이 가능한 범위를 뜻해요. 온라인에서도 다시 플레이하며 보상을 받거나 재시작한 직후를 확인하세요.", "オフライン対応は通信なしで使える範囲を示します。オンラインでも再度遊び、報酬の受け取り直後や再開時を確認しましょう。") },
      { q: t("Can I move this browser run to CoreDrill?", "웹에서 판 기록을 CoreDrill로 옮길 수 있나요?", "ブラウザの記録をCoreDrillに移せますか？"),
        a: t("No. The browser simulator is a short, ad-free run with three upgrades. It resets on reload. Ore exchange and JSON backups belong to the separate CoreDrill app.", "아니요. 브라우저에서는 광고 없이 세 가지 장비를 강화하며 짧게 플레이하고 새로고침하면 초기화돼요. 광석 변환과 JSON 백업은 별도 앱 CoreDrill의 기능이에요.", "移せません。ブラウザ版は広告なしで3種類の装備を強化するミニゲームで、再読み込みでリセットされます。鉱石変換とJSON保存は別アプリのCoreDrillの機能です。") },
    ],
  },
];

export function guideBySlug(slug: string): Guide | undefined {
  return GUIDES.find(g => g.slug === slug);
}
