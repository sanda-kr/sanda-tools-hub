import type { L } from "./site.ts";

export type Faq = { q: L; a: L };
export type ToolMeta = {
  slug: string;
  /** SANDA apps this tool leads to (first is primary). */
  apps: string[];
  category: "health" | "music" | "money" | "travel" | "life";
  name: L;
  /** <title> without the site suffix. */
  title: L;
  description: L;
  intro: L;
  steps: L[];
  faq: Faq[];
  disclaimer?: L;
  sources?: Record<string, string>;
};

const t = (en: string, ko: string, ja: string): L => ({ en, ko, ja });

const PRIVATE = t(
  "Everything is calculated in your browser. Nothing you type is sent to a server or stored.",
  "모든 계산은 브라우저 안에서만 이뤄져요. 입력한 값은 서버로 전송되거나 저장되지 않아요.",
  "計算はすべてブラウザ内で行われます。入力内容がサーバーに送信・保存されることはありません。",
);

export const TOOLS: ToolMeta[] = [
  {
    slug: "fasting-calculator",
    apps: ["fastwell"],
    category: "health",
    name: t("Fasting window & hydration calculator", "단식 시간·수분 계산기", "断食時間・水分計算機"),
    title: t(
      "16:8, 18:6 & OMAD Fasting Calculator with Drink Hydration Check",
      "16:8·18:6·OMAD 간헐적 단식 시간 계산기 + 음료 수분 판정",
      "16:8・18:6・OMAD 断食時間計算機と飲み物の水分チェック",
    ),
    description: t(
      "Enter your last meal to see when a 16:8, 18:6, 20:4 or OMAD fast ends, when each fasting phase begins, and how much water each drink really adds and whether it breaks the fast.",
      "마지막 식사 시각을 넣으면 16:8·18:6·20:4·OMAD 단식이 끝나는 시각과 단계별 시각, 음료별 실제 수분량과 단식 유지 여부를 바로 계산해요.",
      "最後の食事時刻を入れると、16:8・18:6・20:4・OMADの断食終了時刻と各段階の時刻、飲み物ごとの水分量と断食を破るかどうかをすぐに計算します。",
    ),
    intro: t(
      "Pick a protocol and the time you finished eating. The calculator shows when your fast ends, when your eating window closes, and a drink log that converts each beverage into effective hydration.",
      "단식 방식과 마지막 식사 시각을 고르세요. 단식 종료·식사 가능 시간과 함께, 마신 음료를 실제 수분량으로 환산해 보여 줘요.",
      "断食方式と食べ終えた時刻を選んでください。断食終了時刻と食事可能時間に加え、飲んだ飲み物を実質的な水分量に換算して表示します。",
    ),
    steps: [
      t("Choose 14:10, 16:8, 18:6, 20:4 or OMAD.", "14:10, 16:8, 18:6, 20:4, OMAD 중에서 고르세요.", "14:10・16:8・18:6・20:4・OMADから選びます。"),
      t("Set the date and time of your last meal.", "마지막 식사 날짜와 시각을 입력하세요.", "最後の食事の日時を入力します。"),
      t("Add drinks to see effective water and whether the fast is kept.", "음료를 추가해 실제 수분량과 단식 유지 여부를 확인하세요.", "飲み物を追加して実質水分量と断食が続いているかを確認します。"),
    ],
    faq: [
      {
        q: t("When does a 16:8 fast end?", "16:8 단식은 언제 끝나나요?", "16:8断食はいつ終わりますか？"),
        a: t(
          "Exactly 16 hours after your last meal. If you finish dinner at 8:00 pm, you can eat again at 12:00 pm the next day and your 8-hour eating window closes at 8:00 pm.",
          "마지막 식사 후 정확히 16시간 뒤예요. 저녁 8시에 식사를 마쳤다면 다음 날 낮 12시부터 먹을 수 있고, 8시간 식사 시간은 저녁 8시에 끝나요.",
          "最後の食事からちょうど16時間後です。夜8時に夕食を終えたら翌日の正午から食事ができ、8時間の食事時間は夜8時に終わります。",
        ),
      },
      {
        q: t("Does black coffee break a fast?", "블랙커피를 마시면 단식이 깨지나요?", "ブラックコーヒーは断食を破りますか？"),
        a: t(
          "Plain black coffee, water, sparkling water and unsweetened tea are generally treated as fast-friendly. Milk, juice and sugary soda contain calories and are marked as breaking the fast. This tool counts black coffee at 80% hydration.",
          "설탕 없는 블랙커피, 물, 탄산수, 무가당 차는 보통 단식 중에도 괜찮다고 봐요. 우유·주스·탄산음료는 열량이 있어 단식 해제로 표시해요. 이 도구는 블랙커피를 수분 80%로 계산해요.",
          "砂糖なしのブラックコーヒー、水、炭酸水、無糖茶は一般に断食中でも可とされます。牛乳・ジュース・甘い炭酸飲料はカロリーがあるため断食終了として表示します。ブラックコーヒーは水分80%で計算します。",
        ),
      },
      {
        q: t("What are the fasting phases shown?", "표시되는 단식 단계는 무엇인가요?", "表示される断食の段階とは？"),
        a: t(
          "Commonly cited milestones: digestion (0–4 h), stable blood sugar (4–12 h), switching to fat burning (12–16 h), ketosis begins (16–24 h) and deeper ketosis (24 h+). They are general reference points, not medical measurements; timing varies by person.",
          "흔히 쓰는 기준점으로 소화(0~4시간), 혈당 안정(4~12시간), 지방 연소 전환(12~16시간), 케토시스 진입(16~24시간), 깊은 케토시스(24시간 이후)예요. 의학적 측정값이 아닌 일반 참고 정보이며 사람마다 달라요.",
          "よく使われる目安で、消化(0〜4時間)、血糖安定(4〜12時間)、脂肪燃焼への切り替え(12〜16時間)、ケトーシス開始(16〜24時間)、深いケトーシス(24時間以降)です。医学的な測定値ではなく、個人差があります。",
        ),
      },
    ],
    disclaimer: t(
      "General information, not medical advice. Talk to a doctor before fasting if you are pregnant, diabetic, take medication or have a history of eating disorders.",
      "일반 참고 정보이며 의학적 조언이 아니에요. 임신 중이거나 당뇨·복용 약·섭식 장애 이력이 있다면 단식 전에 의사와 상담하세요.",
      "一般的な情報であり、医学的助言ではありません。妊娠中、糖尿病、服薬中、摂食障害の既往がある場合は、断食前に医師に相談してください。",
    ),
  },
  {
    slug: "pill-refill-calculator",
    apps: ["dosedock"],
    category: "health",
    name: t("Pill & supplement refill calculator", "복약·영양제 리필 계산기", "薬・サプリの補充日計算機"),
    title: t(
      "Pill Refill Date Calculator: When Will My Medication Run Out?",
      "약·영양제 리필 날짜 계산기: 남은 알약이 언제 떨어질까?",
      "薬の補充日計算機：手持ちの錠剤はいつなくなる？",
    ),
    description: t(
      "Enter how many pills you have, how often you take them and a safety margin. Get the exact run-out date and the day to reorder your prescription or supplements.",
      "남은 알약 수, 하루 복용 횟수, 여유일을 넣으면 정확한 소진일과 처방약·영양제를 다시 주문할 날짜를 알려 줘요.",
      "手持ちの錠剤数、1日の服用回数、余裕日数を入れると、なくなる日と処方薬・サプリを再注文すべき日を正確に計算します。",
    ),
    intro: t(
      "Count what is left in the bottle, enter your dose, and see the last full day of supply plus a reorder date that leaves time for the pharmacy.",
      "약통에 남은 수량과 복용량을 넣으면, 온전히 복용할 수 있는 마지막 날과 약국 준비 기간을 고려한 리필 날짜를 보여 줘요.",
      "残りの数と服用量を入れると、全量を服用できる最後の日と、薬局の準備期間を考えた補充日を表示します。",
    ),
    steps: [
      t("Enter the number of tablets, capsules or ml you have now.", "지금 남은 정·캡슐·ml 수를 입력하세요.", "今ある錠・カプセル・mlの数を入力します。"),
      t("Set doses per day and units per dose.", "하루 복용 횟수와 1회 복용량을 입력하세요.", "1日の服用回数と1回量を入力します。"),
      t("Choose how many days early you want to reorder.", "며칠 일찍 리필할지 정하세요.", "何日前に補充するかを選びます。"),
    ],
    faq: [
      {
        q: t("How do I calculate when my pills run out?", "약이 떨어지는 날은 어떻게 계산하나요?", "薬がなくなる日はどう計算しますか？"),
        a: t(
          "Divide the units you have by your daily use (doses per day × units per dose) and round down. That is how many full days you are covered, starting today. For example, 60 tablets taken twice a day last 30 days.",
          "남은 수량을 하루 사용량(하루 횟수 × 1회 수량)으로 나누고 내림하면 오늘부터 온전히 복용할 수 있는 일수가 나와요. 예를 들어 60정을 하루 2번 먹으면 30일이에요.",
          "手持ち数を1日の使用量(1日の回数 × 1回量)で割り、切り捨てると、今日から全量を服用できる日数になります。例えば60錠を1日2回なら30日です。",
        ),
      },
      {
        q: t("How many days before running out should I refill?", "며칠 전에 리필하는 게 좋나요?", "何日前に補充すべきですか？"),
        a: t(
          "Many people reorder 5–7 days ahead to cover pharmacy delays, weekends and holidays. Use a longer margin for mail-order or hard-to-find medicines.",
          "약국 사정·주말·공휴일을 고려해 보통 5~7일 전에 리필해요. 우편 배송이나 구하기 어려운 약이라면 여유를 더 두세요.",
          "薬局の都合や週末・祝日を考え、5〜7日前に補充する人が多いです。通販や入手しにくい薬なら余裕を長めにとりましょう。",
        ),
      },
      {
        q: t("Is my medication data stored?", "입력한 복약 정보가 저장되나요?", "入力した服薬情報は保存されますか？"),
        a: PRIVATE,
      },
    ],
    disclaimer: t(
      "A planning aid, not medical advice. Follow your prescriber's and pharmacist's instructions.",
      "복약 계획 보조 도구이며 의학적 조언이 아니에요. 처방의와 약사의 안내를 따르세요.",
      "服薬計画の補助ツールであり、医学的助言ではありません。医師・薬剤師の指示に従ってください。",
    ),
  },
  {
    slug: "tuner-tone-metronome",
    apps: ["tunebeat"],
    category: "music",
    name: t("Reference tone tuner & tap-tempo metronome", "기준음 튜너·탭 템포 메트로놈", "基準音チューナー・タップテンポメトロノーム"),
    title: t(
      "Online Reference Tone Tuner (Guitar, Bass, Ukulele, Violin) & Tap Tempo Metronome",
      "온라인 기준음 튜너(기타·베이스·우쿨렐레·바이올린) & 탭 템포 메트로놈",
      "オンライン基準音チューナー(ギター・ベース・ウクレレ・バイオリン)とタップテンポメトロノーム",
    ),
    description: t(
      "Play accurate reference pitches for every guitar, bass, ukulele and violin string with A4 calibration from 415 to 466 Hz, then keep time with a metronome and tap tempo. Runs in your browser, no microphone needed.",
      "기타·베이스·우쿨렐레·바이올린 각 현의 기준음을 A4 415~466Hz 보정으로 정확히 들려주고, 메트로놈과 탭 템포로 박자를 맞춰요. 마이크 없이 브라우저에서 바로 동작해요.",
      "ギター・ベース・ウクレレ・バイオリンの各弦の基準音をA4 415〜466Hzで較正して再生し、メトロノームとタップテンポでテンポを合わせます。マイク不要でブラウザで動作します。",
    ),
    intro: t(
      "Tune by ear: tap a string to hear its exact pitch, adjust A4 if your band uses 442 Hz or baroque 415 Hz, then start the metronome or tap in a tempo.",
      "귀로 맞추는 튜너예요. 현을 누르면 정확한 음이 나오고, 밴드가 442Hz나 바로크 415Hz를 쓰면 A4를 조정하세요. 메트로놈을 켜거나 탭으로 템포를 정할 수 있어요.",
      "耳で合わせるチューナーです。弦をタップすると正確な音が鳴ります。442Hzやバロックの415Hzを使う場合はA4を調整し、メトロノームを開始するかタップでテンポを決めます。",
    ),
    steps: [
      t("Choose an instrument and tuning.", "악기와 튜닝을 고르세요.", "楽器とチューニングを選びます。"),
      t("Tap a string to play its reference tone and tune until the beating disappears.", "현을 눌러 기준음을 듣고, 맥놀이가 사라질 때까지 맞추세요.", "弦をタップして基準音を鳴らし、うなりが消えるまで合わせます。"),
      t("Set BPM or tap the tempo, then press Start.", "BPM을 정하거나 탭으로 템포를 입력한 뒤 시작을 누르세요.", "BPMを設定するかタップで入力し、開始を押します。"),
    ],
    faq: [
      {
        q: t("What are the standard guitar string frequencies?", "기타 표준 튜닝 각 현의 주파수는?", "ギターの標準チューニングの周波数は？"),
        a: t(
          "With A4 = 440 Hz: E2 82.41 Hz, A2 110.00 Hz, D3 146.83 Hz, G3 196.00 Hz, B3 246.94 Hz and E4 329.63 Hz.",
          "A4 = 440Hz 기준 E2 82.41Hz, A2 110.00Hz, D3 146.83Hz, G3 196.00Hz, B3 246.94Hz, E4 329.63Hz예요.",
          "A4 = 440Hzの場合、E2 82.41Hz、A2 110.00Hz、D3 146.83Hz、G3 196.00Hz、B3 246.94Hz、E4 329.63Hzです。",
        ),
      },
      {
        q: t("Should I tune to 440 Hz or 432 Hz?", "440Hz와 432Hz 중 어디에 맞춰야 하나요?", "440Hzと432Hz、どちらに合わせるべき？"),
        a: t(
          "440 Hz is the international standard and what most recordings and fixed-pitch instruments use. Some orchestras use 442–443 Hz and baroque ensembles 415 Hz. Match whoever you play with.",
          "440Hz가 국제 표준이고 대부분의 녹음과 건반 악기가 이 기준이에요. 일부 오케스트라는 442~443Hz, 바로크 합주는 415Hz를 써요. 함께 연주하는 기준에 맞추세요.",
          "440Hzが国際標準で、多くの録音や鍵盤楽器が採用しています。オーケストラによっては442〜443Hz、バロック合奏では415Hzを使います。一緒に演奏する相手に合わせましょう。",
        ),
      },
      {
        q: t("Why can't I hear any sound?", "소리가 들리지 않아요.", "音が聞こえません。"),
        a: t(
          "Browsers only allow audio after you tap or click. Tap a string button again, check your volume and turn off silent mode on iPhone.",
          "브라우저는 화면을 누른 뒤에만 소리를 재생해요. 현 버튼을 다시 누르고 볼륨과 iPhone 무음 모드를 확인하세요.",
          "ブラウザはタップやクリックの後にのみ音を再生します。弦ボタンをもう一度押し、音量とiPhoneの消音モードを確認してください。",
        ),
      },
    ],
  },
  {
    slug: "sleep-cycle-calculator",
    apps: ["somnilo"],
    category: "health",
    name: t("Sleep cycle calculator", "수면 사이클 계산기", "睡眠サイクル計算機"),
    title: t(
      "Sleep Cycle Calculator: Best Time to Wake Up or Go to Bed (90-Minute Cycles)",
      "수면 사이클 계산기: 90분 주기로 보는 최적 기상·취침 시간",
      "睡眠サイクル計算機：90分周期で見る最適な起床・就寝時刻",
    ),
    description: t(
      "Find bedtimes and wake-up times that line up with 90-minute sleep cycles, including the time it takes to fall asleep. Free, instant and private.",
      "잠드는 데 걸리는 시간까지 반영해 90분 수면 주기에 맞는 취침·기상 시각을 바로 찾아 줘요. 무료이고 입력값은 저장되지 않아요.",
      "寝付くまでの時間も含めて、90分の睡眠周期に合う就寝・起床時刻をすぐに見つけます。無料で入力内容は保存されません。",
    ),
    intro: t(
      "Waking at the end of a cycle often feels easier than waking in the middle of one. Choose whether you know your wake-up time or your bedtime.",
      "수면 주기 중간보다 끝에 깨면 덜 피곤하다고 느끼는 경우가 많아요. 기상 시각이나 취침 시각 중 아는 쪽을 고르세요.",
      "睡眠周期の途中より終わりに起きる方が楽に感じることが多いです。起床時刻か就寝時刻か、わかっている方を選んでください。",
    ),
    steps: [
      t("Choose “I want to wake up at” or “I'm going to bed at”.", "‘이 시각에 일어나고 싶어요’ 또는 ‘이 시각에 잘 거예요’를 고르세요.", "「この時刻に起きたい」か「この時刻に寝る」を選びます。"),
      t("Enter the time and how long you usually take to fall asleep.", "시각과 평소 잠드는 데 걸리는 시간을 입력하세요.", "時刻と、普段寝付くまでの時間を入力します。"),
      t("Pick one of the suggested times; 5–6 cycles suit most adults.", "제안된 시각 중 하나를 고르세요. 성인은 보통 5~6주기가 적당해요.", "提案された時刻から選びます。多くの大人には5〜6周期が目安です。"),
    ],
    faq: [
      {
        q: t("How long is one sleep cycle?", "수면 주기 한 번은 얼마나 걸리나요?", "睡眠周期1回の長さは？"),
        a: t(
          "Roughly 90 minutes on average, though real cycles vary from about 70 to 120 minutes and change through the night.",
          "평균 약 90분이에요. 실제로는 70~120분 정도로 사람마다, 밤 시간대마다 달라요.",
          "平均で約90分です。実際は70〜120分ほどで、人や時間帯によって変わります。",
        ),
      },
      {
        q: t("What time should I go to bed to wake up at 7 am?", "아침 7시에 일어나려면 몇 시에 자야 하나요?", "朝7時に起きるには何時に寝ればいい？"),
        a: t(
          "With 15 minutes to fall asleep: 9:45 pm (6 cycles, 9 h), 11:15 pm (5 cycles, 7.5 h) or 12:45 am (4 cycles, 6 h).",
          "잠드는 데 15분이 걸린다면 밤 9시 45분(6주기·9시간), 11시 15분(5주기·7.5시간), 새벽 12시 45분(4주기·6시간)이에요.",
          "寝付くまで15分なら、21:45(6周期・9時間)、23:15(5周期・7.5時間)、0:45(4周期・6時間)です。",
        ),
      },
      {
        q: t("Is this a medical sleep assessment?", "이 계산기가 수면 진단인가요?", "これは医学的な睡眠評価ですか？"),
        a: t(
          "No. It is arithmetic on average cycle length. If you have ongoing insomnia, snoring or daytime sleepiness, talk to a doctor.",
          "아니요. 평균 주기 길이로 계산한 값이에요. 불면, 코골이, 낮 졸림이 계속되면 의사와 상담하세요.",
          "いいえ。平均周期で計算した値です。不眠、いびき、日中の眠気が続く場合は医師に相談してください。",
        ),
      },
    ],
  },
  {
    slug: "cycle-window-estimator",
    apps: ["rosemoon"],
    category: "health",
    name: t("Period & cycle estimator", "생리 주기·예정일 계산기", "生理周期・予定日計算機"),
    title: t(
      "Private Period Calculator: Next Period & Fertile Window Estimator (No Data Sent)",
      "생리 예정일·가임기 계산기 — 서버 전송 없는 브라우저 계산",
      "生理予定日・妊娠しやすい時期の計算機 — データ送信なし",
    ),
    description: t(
      "Estimate your next six periods, ovulation and fertile window from your last start date and cycle length. Calculated entirely in your browser; nothing is uploaded or saved.",
      "마지막 시작일과 주기 길이로 다음 6번의 생리 예정일, 배란일, 가임기를 추정해요. 모든 계산은 브라우저에서만 하고 아무것도 업로드·저장하지 않아요.",
      "最終開始日と周期の長さから、次の6回の生理予定日、排卵日、妊娠しやすい時期を推定します。計算はすべてブラウザ内で行い、何もアップロード・保存しません。",
    ),
    intro: t(
      "A calendar-method estimate that never leaves your device. Enter the first day of your last period, your usual cycle length and how many days your period lasts.",
      "기기 밖으로 나가지 않는 달력법 추정이에요. 마지막 생리 시작일, 평소 주기 길이, 생리 기간을 입력하세요.",
      "端末の外に出ないカレンダー法の推定です。最後の生理の初日、普段の周期、生理の日数を入力してください。",
    ),
    steps: [
      t("Enter the first day of your last period.", "마지막 생리 시작일을 입력하세요.", "最後の生理の初日を入力します。"),
      t("Set cycle length (21–45 days) and period length.", "주기 길이(21~45일)와 생리 기간을 입력하세요.", "周期(21〜45日)と生理の日数を設定します。"),
      t("Review the next six estimated periods and fertile windows.", "다음 6번의 예정일과 가임기를 확인하세요.", "次の6回の予定日と妊娠しやすい時期を確認します。"),
    ],
    faq: [
      {
        q: t("How is the next period calculated?", "다음 생리 예정일은 어떻게 계산하나요?", "次の生理予定日はどう計算しますか？"),
        a: t(
          "The last start date plus your cycle length. Ovulation is estimated about 14 days before the next period, and the fertile window spans the 5 days before ovulation to 1 day after.",
          "마지막 시작일에 주기 길이를 더해요. 배란일은 다음 생리 약 14일 전으로, 가임기는 배란 5일 전부터 1일 후까지로 추정해요.",
          "最終開始日に周期の長さを足します。排卵日は次の生理の約14日前、妊娠しやすい時期は排卵の5日前から1日後までと推定します。",
        ),
      },
      {
        q: t("Can I use this for birth control?", "피임에 써도 되나요?", "避妊に使えますか？"),
        a: t(
          "No. Calendar estimates are not reliable contraception, especially with irregular cycles. Talk to a healthcare professional about contraception.",
          "아니요. 달력법 추정은 특히 주기가 불규칙할 때 피임 수단으로 믿을 수 없어요. 피임은 의료 전문가와 상담하세요.",
          "いいえ。カレンダー法は特に周期が不規則な場合、避妊法として信頼できません。避妊については医療専門家に相談してください。",
        ),
      },
      { q: t("Is my data sent anywhere?", "입력한 날짜가 어딘가로 전송되나요?", "入力した日付はどこかに送信されますか？"), a: PRIVATE },
    ],
    disclaimer: t(
      "Estimates only. Not for contraception or diagnosis.",
      "참고용 추정치예요. 피임이나 진단에 쓰지 마세요.",
      "参考用の推定値です。避妊や診断には使わないでください。",
    ),
  },
  {
    slug: "group-split-calculator",
    apps: ["moimsettle"],
    category: "money",
    name: t("Group expense split calculator", "모임·여행 경비 정산 계산기", "割り勘・グループ精算計算機"),
    title: t(
      "Group Expense Split Calculator: Settle Up in the Fewest Transfers",
      "여행·모임 경비 정산 계산기: 최소 송금으로 깔끔하게 나누기",
      "旅行・グループの割り勘計算機：少ない送金回数で精算",
    ),
    description: t(
      "Add people and who paid for what, including expenses shared by only some of the group. Get a short list of who pays whom so everyone is square.",
      "참여자와 누가 무엇을 냈는지 입력하세요. 일부만 함께한 지출도 나눌 수 있고, 누가 누구에게 얼마를 보내면 되는지 짧은 목록으로 알려 줘요.",
      "参加者と誰が何を払ったかを入力します。一部の人だけの支出にも対応し、誰が誰にいくら送ればよいかを短いリストで表示します。",
    ),
    intro: t(
      "Instead of everyone paying everyone, the calculator nets out balances and matches the biggest debts with the biggest credits, so a group of n people settles in at most n − 1 transfers.",
      "모두가 서로 주고받는 대신, 각자의 차액을 계산해 가장 많이 낸 사람과 가장 덜 낸 사람을 먼저 연결해요. n명이면 송금은 최대 n − 1번이면 끝나요.",
      "全員が互いに送り合う代わりに差額を計算し、多く払った人と少なく払った人から順に組み合わせます。n人なら送金は最大n − 1回で済みます。",
    ),
    steps: [
      t("List everyone in the group.", "모임 참여자를 모두 입력하세요.", "グループの参加者を入力します。"),
      t("Add each expense, who paid it and who shared it.", "지출마다 결제한 사람과 함께 쓴 사람을 고르세요.", "支出ごとに払った人と対象者を選びます。"),
      t("Follow the transfer list to settle up.", "송금 목록대로 보내면 정산 끝이에요.", "送金リストの通りに送れば精算完了です。"),
    ],
    faq: [
      {
        q: t("How do you split expenses with the fewest transfers?", "송금 횟수를 줄이려면 어떻게 정산하나요?", "送金回数を減らすにはどう精算しますか？"),
        a: t(
          "Work out each person's net balance (paid minus share). Then repeatedly have the person who owes the most pay the person who is owed the most. This never needs more than n − 1 transfers.",
          "각자의 차액(낸 돈 − 부담할 몫)을 구한 뒤, 가장 많이 내야 하는 사람이 가장 많이 받아야 하는 사람에게 보내는 일을 반복해요. 송금은 n − 1번을 넘지 않아요.",
          "各人の差額(払った額 − 負担分)を求め、最も多く払うべき人が最も多く受け取るべき人に送ることを繰り返します。送金はn − 1回を超えません。",
        ),
      },
      {
        q: t("What happens to amounts that don't divide evenly?", "나누어떨어지지 않는 금액은요?", "割り切れない金額はどうなりますか？"),
        a: t(
          "The remainder is assigned one unit at a time to the first participants of that expense, so totals always match to the last cent or won.",
          "남는 금액은 그 지출 참여자 앞쪽부터 1단위씩 배정해, 합계가 마지막 1원까지 정확히 맞아요.",
          "端数はその支出の参加者の先頭から1単位ずつ割り当てるので、合計は最後の1円まで一致します。",
        ),
      },
      { q: t("Are names and amounts saved?", "이름과 금액이 저장되나요?", "名前や金額は保存されますか？"), a: PRIVATE },
    ],
  },
  {
    slug: "packing-checklist-builder",
    apps: ["packready"],
    category: "travel",
    name: t("Packing checklist builder", "여행 짐 체크리스트 만들기", "旅行の持ち物チェックリスト作成"),
    title: t(
      "Packing List Generator: Checklist by Trip Length, Weather & Activities",
      "여행 짐 싸기 체크리스트 생성기: 일정·날씨·활동별 준비물",
      "旅行の持ち物リスト作成：日数・天気・アクティビティ別",
    ),
    description: t(
      "Generate a packing checklist with quantities from the number of days, the climate and what you plan to do. Tick items off and copy the list as text.",
      "여행 일수, 날씨, 활동을 고르면 수량까지 계산한 준비물 체크리스트를 만들어 줘요. 체크하고 텍스트로 복사할 수 있어요.",
      "日数、気候、予定のアクティビティから数量付きの持ち物リストを作成します。チェックしてテキストとしてコピーできます。",
    ),
    intro: t(
      "Clothing counts follow the trip length, and laundry caps them at four sets. Weather and activities add what you would otherwise forget.",
      "옷 수량은 여행 일수에 맞추고, 세탁이 가능하면 4벌까지만 잡아요. 날씨와 활동에 따라 빠뜨리기 쉬운 물건을 더해요.",
      "服の数は日数に合わせ、洗濯できる場合は4セットまでにします。天気やアクティビティに応じて忘れやすい物を追加します。",
    ),
    steps: [
      t("Enter the number of days.", "여행 일수를 입력하세요.", "日数を入力します。"),
      t("Pick the climate and activities, and whether you can do laundry.", "날씨와 활동, 세탁 가능 여부를 고르세요.", "気候とアクティビティ、洗濯できるかを選びます。"),
      t("Tick items as you pack or copy the list.", "챙긴 물건을 체크하거나 목록을 복사하세요.", "詰めた物にチェックするか、リストをコピーします。"),
    ],
    faq: [
      {
        q: t("How many outfits should I pack for a week?", "일주일 여행이면 옷을 몇 벌 챙겨야 하나요?", "1週間の旅行に服は何着必要？"),
        a: t(
          "Without laundry, one top per day plus one spare set of underwear and socks. With laundry, four sets are usually enough for any trip length.",
          "세탁하지 않는다면 하루 상의 1벌에 속옷·양말은 하루분 + 1개 여유예요. 세탁할 수 있으면 기간과 관계없이 4벌이면 대개 충분해요.",
          "洗濯しないなら1日1枚のトップスに、下着と靴下は日数+1。洗濯できるなら期間に関係なく4セットで足りることが多いです。",
        ),
      },
      {
        q: t("Can I take a power bank in checked luggage?", "보조배터리를 위탁 수하물에 넣어도 되나요?", "モバイルバッテリーは預け荷物に入れられる？"),
        a: t(
          "Generally no. Airlines require lithium power banks in carry-on bags, often with capacity limits. Check your airline's current rules.",
          "대부분 안 돼요. 리튬 보조배터리는 기내 휴대만 허용되고 용량 제한이 있는 경우가 많아요. 항공사 최신 규정을 확인하세요.",
          "一般的に不可です。リチウム電池のモバイルバッテリーは機内持ち込みのみで、容量制限があることが多いです。航空会社の最新規定を確認してください。",
        ),
      },
      {
        q: t("Does the list cover visas and medicine rules?", "비자나 의약품 반입 규정도 알려 주나요?", "ビザや薬の持ち込み規定もわかりますか？"),
        a: t(
          "No. Check passport, visa, medicine and airline rules for your destination yourself.",
          "아니요. 여권·비자·의약품·항공사 규정은 목적지 기준으로 직접 확인하세요.",
          "いいえ。パスポート、ビザ、薬、航空会社の規定は渡航先に合わせてご自身で確認してください。",
        ),
      },
    ],
  },
  {
    slug: "military-discharge-calculator",
    apps: ["mililife"],
    category: "life",
    name: t("Korean military discharge date calculator", "군 전역일 계산기", "韓国の除隊日計算機"),
    title: t(
      "Korean Military Discharge Date Calculator (Army, Navy, Air Force, Marines, Social Service)",
      "군 전역일 계산기 — 육군·해군·공군·해병대·사회복무요원 복무율·D-Day",
      "韓国の兵役除隊日計算機(陸軍・海軍・空軍・海兵隊・社会服務)",
    ),
    description: t(
      "Enter the enlistment date and branch to get the discharge date, days served, days left and percentage of service completed for Korean mandatory military service.",
      "입대일과 군별을 고르면 전역일, 복무일수, 남은 날(D-Day), 복무율을 바로 계산해요. 육군 18개월, 해군 20개월, 공군 21개월, 해병대 18개월, 사회복무요원 21개월 기준이에요.",
      "入隊日と軍種を選ぶと、除隊日、服務日数、残り日数、服務率を計算します。韓国の義務兵役の現行期間に基づきます。",
    ),
    intro: t(
      "Based on current statutory periods: Army and Marines 18 months, Navy 20 months, Air Force and social service 21 months. The discharge date is the day before the same date after those months.",
      "현행 복무 기간(육군·해병대 18개월, 해군 20개월, 공군·사회복무요원 21개월)을 기준으로, 입대일에서 복무 개월 수만큼 지난 같은 날짜의 하루 전을 전역일로 계산해요.",
      "現行の服務期間(陸軍・海兵隊18か月、海軍20か月、空軍・社会服務要員21か月)に基づき、入隊日から服務月数後の同じ日付の前日を除隊日とします。",
    ),
    steps: [
      t("Enter the enlistment date.", "입대일을 입력하세요.", "入隊日を入力します。"),
      t("Choose the branch or social service.", "군별(또는 사회복무요원)을 고르세요.", "軍種(または社会服務)を選びます。"),
      t("See the discharge date, D-Day and progress.", "전역일, D-Day, 복무율을 확인하세요.", "除隊日、残り日数、進捗を確認します。"),
    ],
    faq: [
      {
        q: t("How long is military service in Korea?", "현재 군 복무 기간은 얼마인가요?", "韓国の兵役期間は？"),
        a: t(
          "Army 18 months, Marines 18 months, Navy 20 months, Air Force 21 months and social service personnel 21 months.",
          "육군 18개월, 해병대 18개월, 해군 20개월, 공군 21개월, 사회복무요원 21개월이에요.",
          "陸軍18か月、海兵隊18か月、海軍20か月、空軍21か月、社会服務要員21か月です。",
        ),
      },
      {
        q: t("How is the discharge date calculated?", "전역일은 어떻게 계산하나요?", "除隊日はどう計算しますか？"),
        a: t(
          "Add the service months to the enlistment date and subtract one day. Someone who enlists in the Army on 5 January 2026 is discharged on 4 July 2027.",
          "입대일에 복무 개월 수를 더하고 하루를 빼요. 2026년 1월 5일 육군 입대라면 전역일은 2027년 7월 4일이에요.",
          "入隊日に服務月数を足して1日引きます。2026年1月5日に陸軍に入隊した場合、除隊日は2027年7月4日です。",
        ),
      },
      {
        q: t("Does it include early discharge or reductions?", "조기 전역이나 단축도 반영되나요?", "早期除隊や短縮は反映されますか？"),
        a: t(
          "No. Personal adjustments, leave and changes to the law are not included. Check the official notice from your unit or the Military Manpower Administration.",
          "아니요. 개인 사정에 따른 조정, 휴가, 법 개정은 반영하지 않아요. 소속 부대나 병무청 공지를 확인하세요.",
          "いいえ。個別の調整、休暇、法改正は含みません。所属部隊や兵務庁の公式案内を確認してください。",
        ),
      },
    ],
  },
  {
    slug: "decibel-safety-guide",
    apps: ["hushmark"],
    category: "life",
    name: t("Decibel comparison & noise safety guide", "생활 소음 데시벨 비교·안전 기준", "生活騒音デシベル比較・安全基準"),
    title: t(
      "Decibel Chart & Safe Listening Time Calculator: How Loud Is Too Loud?",
      "생활 소음 데시벨(dB) 비교표 & 안전 노출 시간 계산기",
      "デシベル比較表と安全な聴取時間の計算：どこからがうるさすぎる？",
    ),
    description: t(
      "Compare everyday sounds from a whisper to a siren, see how long you can safely be exposed at each level (NIOSH 85 dBA, 3 dB rule) and how much louder one sound is than another.",
      "속삭임부터 사이렌까지 생활 소음을 비교하고, 수준별 안전 노출 시간(NIOSH 85dBA·3dB 규칙)과 두 소리의 체감 크기 차이를 확인해요.",
      "ささやき声からサイレンまで生活音を比較し、レベル別の安全な暴露時間(NIOSH 85dBA・3dBルール)と、2つの音の体感差を確認できます。",
    ),
    intro: t(
      "Pick a sound or drag the level. The guide shows its risk band, the daily exposure limit and the share of a safe daily dose for the hours you choose.",
      "소리를 고르거나 레벨을 조절하세요. 위험 단계, 하루 노출 한도, 선택한 시간 동안의 안전 노출량 비율을 보여 줘요.",
      "音を選ぶかレベルを調整してください。リスク段階、1日の暴露上限、選んだ時間での安全な1日量に対する割合を表示します。",
    ),
    steps: [
      t("Choose an everyday sound or set a dB level.", "생활 소음을 고르거나 dB 값을 정하세요.", "生活音を選ぶかdB値を設定します。"),
      t("Set how many hours you are exposed.", "노출 시간을 입력하세요.", "暴露時間を入力します。"),
      t("Read the safe limit and daily dose.", "안전 한도와 하루 노출량을 확인하세요.", "安全上限と1日の暴露量を確認します。"),
    ],
    faq: [
      {
        q: t("How many decibels are safe?", "몇 데시벨까지 안전한가요?", "何デシベルまで安全？"),
        a: t(
          "NIOSH recommends no more than 85 dBA averaged over 8 hours. Every 3 dB more halves the safe time: 88 dBA for 4 hours, 94 dBA for 1 hour, 100 dBA for 15 minutes.",
          "NIOSH는 8시간 평균 85dBA 이하를 권고해요. 3dB 높아질 때마다 안전 시간이 절반으로 줄어 88dBA는 4시간, 94dBA는 1시간, 100dBA는 15분이에요.",
          "NIOSHは8時間平均85dBA以下を推奨しています。3dB上がるごとに安全時間は半分になり、88dBAで4時間、94dBAで1時間、100dBAで15分です。",
        ),
      },
      {
        q: t("Is 10 dB louder twice as loud?", "10dB 높으면 두 배 시끄러운가요?", "10dB上がると2倍うるさい？"),
        a: t(
          "Roughly, yes: a 10 dB increase is perceived as about twice as loud, even though the sound energy is ten times greater.",
          "대체로 그래요. 10dB가 높아지면 소리 에너지는 10배지만 귀로는 약 두 배 크게 느껴져요.",
          "おおむねそうです。10dB上がると音のエネルギーは10倍ですが、耳には約2倍の大きさに感じられます。",
        ),
      },
      {
        q: t("Can my phone measure decibels accurately?", "휴대폰으로 데시벨을 정확히 잴 수 있나요?", "スマホでデシベルを正確に測れますか？"),
        a: t(
          "Phone microphones are not calibrated sound level meters, so readings are approximate. For disputes or legal evidence, use a certified meter or an official measurement service.",
          "휴대폰 마이크는 공인 소음계가 아니어서 측정값은 참고용이에요. 분쟁이나 법적 증거에는 공인 측정기나 공식 측정 서비스를 이용하세요.",
          "スマホのマイクは校正された騒音計ではないため、数値は目安です。紛争や法的証拠には認定騒音計や公式の測定サービスを利用してください。",
        ),
      },
    ],
  },
  {
    slug: "monthly-budget-planner",
    apps: ["sanda-ledger", "hakgisallim"],
    category: "money",
    name: t("50/30/20 monthly budget planner", "50/30/20 월 생활비 계산기", "50/30/20 月の家計配分計算機"),
    title: t(
      "50/30/20 Budget Calculator: Split Your Monthly Income and Check Fixed Costs",
      "50/30/20 월급 생활비 배분 계산기 + 고정비 점검",
      "50/30/20 予算計算機：月収の配分と固定費チェック",
    ),
    description: t(
      "Enter your take-home pay and fixed costs. See the 50/30/20 split for needs, wants and savings, whether fixed costs fit, and a daily flexible spending figure.",
      "실수령액과 고정비를 넣으면 필수·선택·저축 50/30/20 배분, 고정비가 예산 안에 들어오는지, 하루에 쓸 수 있는 금액을 알려 줘요.",
      "手取り額と固定費を入れると、必要・欲しい・貯蓄の50/30/20配分、固定費が予算内か、1日に使える金額を表示します。",
    ),
    intro: t(
      "The 50/30/20 rule puts half of take-home pay toward needs, 30% toward wants and 20% toward savings or debt. Adjust the ratio if your rent is high.",
      "50/30/20 규칙은 실수령액의 절반을 필수 지출, 30%를 선택 지출, 20%를 저축·부채 상환에 쓰는 방법이에요. 월세가 높다면 비율을 조정하세요.",
      "50/30/20ルールは手取りの半分を必要な支出、30%を欲しい物、20%を貯蓄や返済に回す方法です。家賃が高い場合は比率を調整してください。",
    ),
    steps: [
      t("Enter your monthly take-home income.", "한 달 실수령액을 입력하세요.", "月の手取り額を入力します。"),
      t("Add fixed costs such as rent, phone and insurance.", "월세·통신비·보험 같은 고정비를 추가하세요.", "家賃・通信費・保険などの固定費を追加します。"),
      t("Adjust the ratio and read your daily flexible budget.", "비율을 조정하고 하루 사용 가능 금액을 확인하세요.", "比率を調整し、1日に使える金額を確認します。"),
    ],
    faq: [
      {
        q: t("What is the 50/30/20 rule?", "50/30/20 규칙이 뭔가요?", "50/30/20ルールとは？"),
        a: t(
          "A simple budgeting guideline: 50% of after-tax income for needs (housing, food, transport, insurance), 30% for wants and 20% for savings and extra debt payments.",
          "세후 소득의 50%는 필수(주거·식비·교통·보험), 30%는 선택 지출, 20%는 저축과 추가 부채 상환에 쓰는 간단한 예산 기준이에요.",
          "手取りの50%を必要な支出(住居・食費・交通・保険)、30%を欲しい物、20%を貯蓄と追加返済に充てるシンプルな目安です。",
        ),
      },
      {
        q: t("What if my rent alone is more than 50%?", "월세만으로 50%가 넘으면요?", "家賃だけで50%を超えたら？"),
        a: t(
          "Then the calculator flags it as over. Try 60/20/20 or 70/10/20 while keeping savings at 20% if you can, and review subscriptions and other fixed costs.",
          "‘초과’로 표시돼요. 가능하면 저축 20%는 유지한 채 60/20/20이나 70/10/20으로 바꿔 보고, 구독료 같은 고정비를 점검하세요.",
          "「超過」と表示されます。できれば貯蓄20%を保ったまま60/20/20や70/10/20を試し、サブスクなどの固定費を見直しましょう。",
        ),
      },
      { q: t("Is my income stored?", "입력한 소득이 저장되나요?", "入力した収入は保存されますか？"), a: PRIVATE },
    ],
  },
  {
    slug: "fuel-ev-cost-calculator",
    apps: ["milevault"],
    category: "travel",
    name: t("Fuel vs EV trip cost", "연비·전기차 주행 비용", "燃費とEV走行費"),
    title: t("Fuel and EV cost calculator with km/L, MPG and L/100 km", "연비 변환과 전기차 주행 비용 계산기", "燃費換算と電気自動車の走行費計算機"),
    description: t("Convert US MPG, km/L and L/100 km and compare fuel and charging costs over the same distance using km/kWh.", "미국 MPG, km/L, L/100km를 변환하고 같은 거리에서 연료비와 전기차 충전비를 전비 기준으로 비교해요.", "米国MPG、km/L、L/100kmを換算し、同じ距離の燃料代と電費に基づく充電代を比較します。"),
    intro: t("Use one currency for both prices. A positive difference means electricity costs less on this trip.", "두 단가는 같은 통화로 입력하세요. 차액이 양수이면 이 구간은 전기차 충전비가 더 저렴해요.", "単価の通貨は統一してください。差額が正ならこの区間では充電代の方が安くなります。"),
    steps: [
      t("Choose the fuel unit and enter your observed economy.", "연비 단위와 실측값을 입력하세요.", "燃費の単位を選び実測値を入力します。"),
      t("Set the distance, fuel price, EV efficiency and power tariff.", "거리, 기름값, 전비와 전기 요금을 입력하세요.", "距離、燃料単価、電費と電力単価を入力します。"),
    ],
    faq: [
      { q: t("Which gallon is used?", "어떤 갤런 기준인가요?", "ガロンの基準は？"), a: t("One US gallon is about 3.785 litres. Divide 100 by the km/L reading for L/100 km.", "미국 갤런은 약 3.785L예요. 100을 연비(km/L)로 나누면 L/100km가 됩니다.", "米ガロンは約3.785 Lです。100をkm/Lで割るとL/100kmになります。") },
      { q: t("Are charging losses included?", "충전 손실도 반영하나요?", "充電ロスは含まれますか？"), a: t("Only if your km/kWh uses energy billed at the charger. Fixed fees are excluded.", "충전기 청구 전력량으로 구한 전비라면 포함돼요. 기본료는 제외합니다.", "充電器の請求電力量で電費を求めた場合のみ含みます。基本料金は除きます。") },
    ],
  },
  {
    slug: "quit-habit-savings-calculator",
    apps: ["streakgrid"],
    category: "life",
    name: t("Habit savings", "습관 절약액", "習慣の節約額"),
    title: t("Quit smoking, alcohol or coffee savings and compound growth calculator", "금연·금주·커피·배달 절약액과 복리 계산기", "禁煙・禁酒・コーヒーの節約額と複利計算機"),
    description: t("Compare cash saved by skipping cigarettes, alcohol, coffee or delivery with a hypothetical daily investment over any number of days up to 100 years.", "담배·술·커피·배달을 줄여 모은 현금과 매일 복리로 투자했다고 가정한 금액을 기간별로 비교해요.", "たばこ、お酒、コーヒー、宅配を減らした節約額と、毎日積み立てた場合の複利運用額を期間別に比べます。"),
    intro: t("Count only purchases you plan to skip. Use your own prices throughout.", "실제로 줄일 횟수만 세고 평소 지출액을 넣어 보세요.", "減らす予定の回数と普段の金額を入力してください。"),
    steps: [
      t("Enter the cost per purchase and how many you skip each week.", "한 번 쓰는 금액과 매주 줄일 횟수를 정하세요.", "1回の金額と週に減らす回数を決めます。"),
      t("Choose a period and vary the annual return to compare outcomes.", "기간과 가정 수익률을 바꾸며 결과를 비교하세요.", "期間と想定年利を変えて比較します。"),
    ],
    faq: [
      { q: t("How is interest applied?", "복리는 어떻게 계산하나요?", "複利の計算方法は？"), a: t("Weekly savings are spread evenly over seven days and deposited at day-end. The effective yearly rate uses a 365-day year.", "주간 절약액을 7로 나눠 매일 하루가 끝날 때 넣고 연 실효수익률을 365일 기준 일 수익률로 바꿔요.", "週の節約額を7等分し、毎日の終わりに積み立てます。実効年利を365日基準の日利に換算します。") },
      { q: t("Can the balance fall below cash saved?", "원금보다 줄어들 수도 있나요?", "元本を下回る場合は？"), a: t("Yes. Try a negative rate. This illustration excludes fees and tax and makes no forecast.", "음수 수익률을 넣어 보세요. 세금·수수료를 뺀 가정이며 실제 수익을 예측하지 않아요.", "マイナスの年利を試せます。税と手数料を除いた試算で、予測ではありません。") },
    ],
  },
  {
    slug: "barcode-qr-generator",
    apps: ["passdeck"],
    category: "life",
    name: t("Barcode and QR generator", "바코드·QR 생성기", "バーコード・QR生成"),
    title: t("Offline Code 128, EAN-13 and QR generator with SVG download", "오프라인 Code 128·EAN-13 바코드와 QR 생성기", "オフラインのCode 128・EAN-13・QR生成とSVG保存"),
    description: t("Create vector barcodes and QR codes locally, calculate or validate an EAN-13 check digit and save a scalable SVG.", "브라우저에서 벡터 바코드와 QR을 만들고 EAN-13 검증 숫자를 계산하거나 확인한 뒤 SVG로 저장해요.", "ブラウザでバーコードとQRを生成し、EAN-13の検査数字を計算・確認してSVGで保存できます。"),
    intro: t("After loading, the encoder works offline. The SVG contains the data you enter.", "페이지를 불러온 뒤에는 오프라인으로 생성합니다. SVG에는 입력 정보가 담겨요.", "読み込み後はオフラインで生成できます。SVGには入力内容が含まれます。"),
    steps: [
      t("Choose the original format and preserve leading zeros.", "원본 형식을 선택하고 맨 앞의 0도 입력하세요.", "元の形式を選び、先頭の0も入力します。"),
      t("Save the SVG with its white border and test it on your scanner.", "흰 여백을 유지한 채 저장하고 스캐너로 확인하세요.", "白い余白ごと保存して読み取りを試します。"),
    ],
    faq: [
      { q: t("Why enter only 12 digits?", "왜 12자리만 넣어도 되나요?", "12桁でよい理由は？"), a: t("EAN-13 uses alternating weights of 1 and 3. The last digit brings the sum to a multiple of ten. A full 13-digit input is checked.", "EAN-13은 1과 3을 번갈아 곱한 합이 10의 배수가 되도록 끝자리를 붙여요. 13자리는 검증합니다.", "EAN-13は1と3を交互に掛けた合計が10の倍数になる末尾を付けます。13桁なら検証します。") },
      { q: t("Which format accepts Korean and Japanese?", "한글과 일본어는 어떤 형식으로 만드나요?", "日本語や韓国語に使える形式は？"), a: t("Choose QR for Unicode. Code 128 here accepts printable ASCII. A generated code does not issue a membership or register a product.", "유니코드는 QR을 쓰세요. 여기서 Code 128은 인쇄 가능한 ASCII만 받아요. 코드 생성으로 회원권 발급이나 상품 등록이 되지는 않아요.", "UnicodeにはQRを選びます。ここでのCode 128は印字可能なASCII用です。会員証発行や商品登録は行いません。") },
    ],
  },
  {
    slug: "tabata-hiit-timer",
    apps: ["tempohiit"],
    category: "health",
    name: t("Tabata and HIIT timer", "타바타·HIIT 타이머", "タバタ・HIITタイマー"),
    title: t("Tabata 20/10 × 8, HIIT and boxing interval timer with sound", "타바타 20초·10초 8세트와 HIIT·복싱 인터벌 타이머", "タバタ20秒・10秒×8回とHIIT・ボクシングの音声タイマー"),
    description: t("Run timed work and rest rounds with start and finish bells, a three-second countdown and adjustable boxing and HIIT presets.", "운동·휴식 시간을 바꾸고 시작·종료 벨과 3초 카운트다운으로 타바타·복싱·HIIT 라운드를 진행하세요.", "運動と休憩の時間を調整し、開始・終了ベルと3秒のカウント音でタバタ、ボクシング、HIITを進めます。"),
    intro: t("Start with a preset or enter seconds and rounds. The final rest counts toward total time.", "프리셋을 고르거나 초와 횟수를 입력하세요. 마지막 휴식도 전체 시간에 들어가요.", "プリセットを選ぶか秒数と回数を入力します。最後の休憩も総時間に含みます。"),
    steps: [
      t("Set the volume on your device and press Start.", "기기 음량을 확인하고 시작을 누르세요.", "端末の音量を確認して開始します。"),
      t("Pause between efforts or reset to edit the routine.", "잠시 멈췄다 재개하거나 초기화 후 설정을 바꾸세요.", "一時停止と再開ができます。変更するにはリセットします。"),
    ],
    faq: [
      { q: t("How long is the Tabata preset?", "기본 타바타는 몇 분인가요?", "タバタの初期設定は何分？"), a: t("Eight rounds of 20 seconds on and 10 seconds off total four minutes.", "운동 20초와 휴식 10초를 8회 반복해 4분입니다.", "運動20秒と休憩10秒を8回繰り返し、合計4分です。") },
      { q: t("Why did I miss a beep?", "소리가 빠지는 이유는 뭔가요?", "音が抜ける理由は？"), a: t("Background tabs can be throttled. Keep the screen awake and check site sound permissions.", "백그라운드에서는 브라우저가 동작을 제한할 수 있어요. 화면을 켜고 사이트 소리 권한을 확인하세요.", "裏のタブは処理が制限される場合があります。画面を点灯し、音声の許可を確認してください。") },
    ],
  },
  {
    slug: "subscription-burn-calculator",
    apps: ["subradar"],
    category: "money",
    name: t("Subscription costs", "구독 고정비", "サブスク固定費"),
    title: t("Subscription burn calculator for monthly, annual and five-year costs", "월·연·5년 구독료와 해지 절약액 계산기", "月額・年額・5年分のサブスク費用と解約効果の計算機"),
    description: t("Convert recurring bills into one currency and see how much cancelling selected plans would save each month and year.", "여러 통화의 정기 결제를 한 통화로 합산하고 선택한 구독 해지 시 월·연 절약액을 확인해요.", "複数通貨の定期支払いを一つの通貨に換算し、選んだ契約の解約による月間・年間節約額を確認します。"),
    intro: t("Compare recurring costs at fixed prices and exchange rates. Annual bills are spread over 12 months.", "요금과 환율이 일정하다고 가정해요. 연간 결제는 12개월로 나눕니다.", "料金とレートを固定し、年払いは12か月に分けて比較します。"),
    steps: [
      t("Add each plan and enter the amount charged per billing period.", "구독별 결제 주기와 한 번에 청구되는 금액을 입력하세요.", "各契約の支払い周期と1回の請求額を入力します。"),
      t("Mark plans to simulate cancelling them. Remove the examples first.", "예시를 지우고 해지할 항목에 표시하세요.", "例を削除し、解約を検討する項目に印を付けます。"),
    ],
    faq: [
      { q: t("Where do rates come from?", "어떤 환율을 쓰나요?", "どのレートを使いますか？"), a: t("Enter the value of one billed currency unit in your report currency. Rates are never fetched.", "결제 통화 1단위에 해당하는 합산 통화 금액을 직접 입력하세요. 환율을 조회하지 않아요.", "支払通貨1単位に対する集計通貨の額を入力します。自動取得はしません。") },
      { q: t("Does this cancel my plan?", "실제로 해지되나요?", "実際に解約されますか？"), a: t("No. This estimates future savings only. Check renewal dates and refund terms with each provider.", "아니요. 향후 절약액만 추산해요. 갱신일과 환불 조건은 각 서비스에서 확인하세요.", "いいえ。将来の節約額の試算です。更新日や返金条件は各サービスでご確認ください。") },
    ],
  },
  {
    slug: "shoe-clothing-size-converter",
    apps: ["unitcraft"],
    category: "travel",
    name: t("Shoe and clothing sizes", "신발·의류 사이즈 변환", "靴・服のサイズ換算"),
    title: t("International shoe and clothing size converter with tip and VAT calculator", "해외 신발·의류 사이즈 변환과 여행 팁·부가세 계산기", "海外の靴・服サイズ換算とチップ・消費税計算機"),
    description: t("Compare US, UK, EU, JP, KR and cm sizes for shoes, tops and bottoms, then check a travel bill with VAT and tip.", "신발과 상·하의의 미국·영국·유럽·일본·한국 사이즈와 cm를 비교하고 여행 중 팁과 부가세를 계산해요.", "靴・トップス・ボトムスの米英欧日韓サイズとcmを比較し、旅行中のチップとVATも計算します。"),
    intro: t("Choose an item before converting. The separate bill calculator accepts tax-inclusive or tax-exclusive prices.", "품목부터 고르세요. 별도 경비 계산에는 세금 포함 또는 별도 가격을 넣을 수 있어요.", "まず種類を選びます。別の会計欄では税込と税抜の両方に対応します。"),
    steps: [
      t("Select the size system and a label from your item.", "제품에 적힌 국가와 사이즈를 고르세요.", "商品の規格と表記を選びます。"),
      t("Compare all matching rows and check the brand chart.", "일치하는 행을 모두 보고 브랜드 표와 대조하세요.", "該当するすべての行をブランド表と照合します。"),
    ],
    faq: [
      { q: t("Why are there several matches?", "결과가 여러 개인 이유는요?", "候補が複数ある理由は？"), a: t("One label can cover two measurement ranges. Shoe cm is a nominal size and may differ from measured foot length.", "한 표기가 여러 실측 구간에 걸칠 수 있어요. 신발 cm는 표기 치수라 실제 발 길이와 다를 수 있어요.", "一つの表記が複数の範囲に当たる場合があります。靴のcm表示は実際の足長と異なることがあります。") },
      { q: t("What is the tip based on?", "팁은 어떤 금액 기준인가요?", "チップの基準は？"), a: t("Both tip and VAT use the pre-tax amount. For an inclusive price, divide by one plus the VAT rate first.", "팁과 부가세 모두 세전 금액 기준입니다. 세금 포함가는 먼저 1에 세율을 더한 값으로 나눠요.", "どちらも税抜金額が基準です。税込なら最初に1に税率を加えた値で割ります。") },
    ],
  },
  {
    slug: "slope-pitch-calculator",
    apps: ["levelkit"],
    category: "life",
    name: t("Slope and roof pitch", "경사도·지붕 기울기", "勾配と屋根の傾斜"),
    title: t("Slope calculator for degrees, percent grade, 1:N ramps and roof pitch", "경사도·경사율·경사비와 지붕·램프 계산기", "角度・勾配率・1対Nと屋根・スロープの計算機"),
    description: t("Convert degrees, percent slope, 1:N and rise per 12. Find the height and inclined length from a horizontal run.", "각도·경사율·1:N·지붕 12단위당 높이를 바꾸고 수평 거리로 높이 차와 빗면 길이를 구해요.", "角度、勾配率、1対N、水平12に対する高さを換算し、水平距離から高低差と斜面長を求めます。"),
    intro: t("Enter the horizontal distance in metres. Use the magnitude of the slope for either direction.", "수평 거리는 미터로, 오르막과 내리막 모두 기울기의 크기를 입력하세요.", "水平距離はメートル、上り下りともに傾きの大きさを入力します。"),
    steps: [
      t("For 1:12 choose 1:N and enter 12. For a 6:12 roof choose x:12 and enter 6.", "1:12는 1:N에서 12, 지붕 6:12는 x:12에서 6을 넣으세요.", "1対12なら1:Nで12、屋根6対12ならx:12で6を入力します。"),
      t("Use angles from zero up to but excluding 90 degrees.", "각도는 0도 이상 90도 미만으로 입력하세요.", "角度は0度以上90度未満で入力します。"),
    ],
    faq: [
      { q: t("Is a 100% grade vertical?", "경사율 100%는 수직인가요?", "100%勾配は垂直ですか？"), a: t("No. Equal rise and run give 45°. A flat surface has no finite 1:N ratio.", "아니요. 높이와 수평 거리가 같아 45도예요. 평지에서는 유한한 N이 없어요.", "いいえ。高さと水平距離が等しく45度です。水平面ではNは有限になりません。") },
      { q: t("Does this verify a ramp design?", "램프 설계 기준도 확인되나요?", "スロープの適合性も判定できますか？"), a: t("This is geometry only. Check local requirements and site measurements with a qualified professional.", "기하 계산만 제공합니다. 현장 실측과 지역별 설계 기준은 전문가에게 확인하세요.", "幾何計算のみです。現場の測定値や地域の規定は専門家にご確認ください。") },
    ],
  },
  {
    slug: "shift-night-pay-calculator",
    apps: ["shiftflow"],
    category: "money",
    name: t("Shift and night pay", "교대·알바 수당", "シフト・深夜手当"),
    title: t("Korean night shift, overtime and weekly rest pay calculator", "교대·알바 야간수당·연장수당·주휴수당 계산기", "韓国の深夜勤務・残業・週休手当計算機"),
    description: t("Estimate Korean gross shift pay with a timed unpaid break, 22:00–06:00 night hours, overtime and separate weekly rest pay.", "한국 근무 기준으로 무급 휴게 시간을 빼고 22~06시 야간·연장 가산액과 별도 주휴수당을 추산해요.", "韓国の勤務を想定し、無給休憩を除いた22〜6時の深夜・残業割増と週休手当を別々に試算します。"),
    intro: t("Estimate one ordinary shift in KRW. An earlier end is the following day. Keep the weekly amount separate from daily pay.", "일반 근무일 1회의 원화 세전액입니다. 퇴근이 더 이르면 다음 날로 봅니다. 주휴수당은 따로 표시해요.", "通常勤務1回の税引前額をウォンで試算します。終了が早い場合は翌日扱いです。週休手当は別枠です。"),
    steps: [
      t("Enter start, finish and one unpaid break, or zero break minutes.", "출퇴근과 무급 휴게 한 구간을 넣으세요. 휴게가 없으면 0분입니다.", "始業、終業、無給休憩1回を入力します。休憩なしなら0分です。"),
      t("Set regular hours before overtime. Adjust for a shorter contract or weekly limit.", "연장 전 기본시간을 정하세요. 단시간 계약이나 주간 한도에 따라 조정하세요.", "残業までの時間を短時間契約や週の上限に応じて調整します。"),
    ],
    faq: [
      { q: t("How do overlapping hours work?", "야간과 연장이 겹치면요?", "深夜と残業が重なったら？"), a: t("When enabled, each adds 50% of ordinary hourly pay for eligible hours. A break reduces night hours only where it overlaps 22:00–06:00.", "가산 적용 시 해당 시간에 통상시급의 50%씩 각각 더해요. 휴게 중 22~06시와 겹친 구간만 야간에서 빼요.", "適用時は各対象時間に通常時給の50%ずつ加算。休憩は22〜6時に重なる分だけ深夜時間から引きます。") },
      { q: t("How is weekly rest pay estimated?", "주휴수당은 어떻게 추산하나요?", "週休手当の試算方法は？"), a: t("Assuming a five-day full-time schedule, divide average contracted weekly hours by five and multiply by hourly pay. Requires at least 15 hours on average over four weeks and full attendance while employed for the week.", "통상근로자 주 5일 기준으로 4주 평균 주 소정시간을 5로 나눠 시급을 곱합니다. 평균 15시간 이상이고 한 주 재직·개근한 경우로 가정해요.", "通常労働者が週5日と仮定し、4週平均の週所定時間を5で割り時給を掛けます。平均15時間以上で1週間在籍・皆勤が前提です。") },
    ],
    disclaimer: t("Estimate only. Holiday work, flexible schedules and deductions are excluded. Confirm eligibility and actual pay with your employer or the labour ministry.", "참고용 추산입니다. 휴일근로·유연근무·공제는 제외합니다. 적용 여부와 실제 급여는 사업장 또는 고용노동부에 확인하세요.", "試算です。休日労働、変形労働時間、控除は対象外です。適用条件と実際の給与は勤務先や韓国雇用労働部にご確認ください。"),
  },
  {
    sources: {"Cleveland Clinic":"https://health.clevelandclinic.org/wake-windows-by-age","Taking Cara Babies":"https://www.takingcarababies.com/blogs/sleep-basics/wake-windows-and-baby-sleep"},
    slug: "baby-wake-window-calculator", apps: ["cradlelog"], category: "health",
    name: t("Baby wake window & next nap calculator", "아기 깨시·다음 낮잠 계산기", "赤ちゃんの活動時間・次のお昼寝計算機"),
    title: t("Baby wake window & next nap calculator", "아기 깨시·다음 낮잠 계산기", "赤ちゃんの活動時間・次のお昼寝計算機"),
    description: t("Estimate a nap time range from the last wake time and age in months, from birth to 24 months. See when the window crosses midnight.", "생후 0~24개월 아기의 월령과 마지막에 깬 시각으로 다음 낮잠의 예상 범위와 날짜 변경을 확인하세요.", "生後0〜24か月の月齢と最後に起きた時刻から、次の昼寝の目安と日付の変わり目を確認できます。"),
    intro: t("When might your baby be sleepy again? Start with the last time they woke up.", "아기가 다시 졸릴 때를 가늠하려면 마지막으로 깬 시각을 입력하세요.", "最後に起きた時刻をもとに、眠くなる頃の目安を確認できます。"),
    steps: [t("Enter completed months. Use 0 for a newborn.", "만 월령을 입력하세요. 신생아는 0입니다.", "満月齢を入力します。新生児は0です。"),
      t("Add the last wake time and look for sleepy cues around the displayed range.", "기상 시각을 넣고 예상 범위 전후로 졸음 신호를 살펴보세요.", "起きた時刻を入れ、表示した時間帯の前後に眠気のサインを確認します。")],
    faq: [{ q: t("Is the end of the window a deadline?", "범위 끝까지 깨어 있어야 하나요?", "時間の最後まで起こしておく必要はありますか？"),
      a: t("No. An 08:00 wake time at six months gives 10:00–12:00. Your baby may be ready earlier.", "아니요. 생후 6개월에 8시에 깨면 10~12시로 표시되지만 더 일찍 졸릴 수도 있어요.", "いいえ。生後6か月で8時起床なら10〜12時と表示されますが、早く眠くなることもあります。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
    disclaimer: t("A rough planning aid. Follow feeding and sleep cues and ask your pediatrician about concerns.", "참고용 예상입니다. 수유·수면 신호를 우선하고 걱정되는 점은 소아청소년과에 문의하세요.", "大まかな目安です。授乳と眠気のサインを優先し、気になる点は小児科にご相談ください。"),
  },
  {
    sources: {"MSD Veterinary Manual":"https://www.msdvetmanual.com/multimedia/table/daily-maintenance-energy-requirements-for-dogs-and-cats"},
    slug: "pet-food-rer-calculator", apps: ["pawcare"], category: "life",
    name: t("Dog & cat RER, DER and food calculator", "반려견·반려묘 RER·DER 사료량 계산기", "犬・猫のRER・DERとフード量計算機"),
    title: t("Dog & cat RER, DER and food calculator", "반려견·반려묘 RER·DER 사료량 계산기", "犬・猫のRER・DERとフード量計算機"),
    description: t("Estimate daily energy and grams of food for an adult dog or cat using weight, an activity factor and the kcal/kg on the food label.", "성견·성묘의 체중과 활동 계수, 사료 포장의 kg당 열량으로 하루 필요 열량과 사료 무게를 추정합니다.", "成犬・成猫の体重、活動係数、フードの表示熱量から1日のエネルギーとグラム数を試算します。"),
    intro: t("Check the energy density on the bag before converting calories to grams.", "열량을 그램으로 바꾸기 전에 사료 포장의 열량 단위를 확인하세요.", "グラムに換算する前にフードの表示単位を確認してください。"),
    steps: [t("Choose the species, weight and adult profile.", "동물 종류와 체중, 활동 조건을 선택하세요.", "動物の種類、体重、活動条件を選びます。"),
      t("Multiply kcal per 100 g by ten to enter kcal/kg.", "100g당 열량은 10을 곱해 입력하세요.", "100gあたりの熱量は10倍して入力します。")],
    faq: [{ q: t("How do RER and DER differ?", "RER과 DER은 어떻게 다른가요?", "RERとDERの違いは？"),
      a: t("RER = 70 × kg^0.75 at rest. DER multiplies this by the profile factor. Grams assume all energy comes from this food.", "휴식 열량 RER은 70 × 체중(kg)^0.75입니다. 여기에 계수를 곱하면 DER입니다. 전량을 이 사료로 먹는다고 가정해요.", "安静時のRERは70 × 体重(kg)^0.75です。係数を掛けてDERを求め、全量をこのフードで摂ると仮定します。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
    disclaimer: t("For healthy adult pets only. Ask a vet to adjust for treats, growth, pregnancy or illness.", "건강한 성체 기준입니다. 간식, 성장기, 임신, 질병에 따른 조정은 수의사에게 문의하세요.", "健康な成犬・成猫向けです。おやつ、成長期、妊娠、病気による調整は獣医師にご相談ください。"),
  },
  {
    slug: "box-breathing-pacer", apps: ["pacebreath"], category: "health",
    name: t("Box, 4-7-8 & resonance breathing pacer", "박스·4-7-8·공명 호흡 페이서", "ボックス・4-7-8・共鳴呼吸ペーサー"),
    title: t("Box, 4-7-8 & resonance breathing pacer", "박스·4-7-8·공명 호흡 페이서", "ボックス・4-7-8・共鳴呼吸ペーサー"),
    description: t("Follow a breathing circle with optional audio chimes, a phase countdown and cycle counter for box, 4-7-8 or 5.5-second resonance breathing.", "움직이는 원과 남은 시간, 선택형 차임에 맞춰 박스·4-7-8·5.5초 공명 호흡을 연습하고 횟수를 확인하세요.", "動く円、残り時間、任意のチャイムに合わせてボックス・4-7-8・5.5秒の共鳴呼吸を練習できます。"),
    intro: t("Breathe in as the circle expands and out as it contracts. The label shows when to pause.", "원이 커지면 들이쉬고 작아지면 내쉬세요. 멈추는 구간은 글자로 표시합니다.", "円が広がったら吸い、縮んだら吐きます。止める区間は文字で示します。"),
    steps: [t("Select a pattern and enable chimes if desired.", "패턴을 고르고 필요하면 차임을 켜세요.", "パターンを選び、必要なら音を有効にします。"),
      t("Press Start. Pause to rest or reset to begin a fresh count.", "시작을 누르세요. 잠시 쉬거나 초기화해 다시 셀 수 있어요.", "開始を押します。一時停止で休み、リセットで数え直せます。")],
    faq: [{ q: t("Which option has no holds?", "숨을 참지 않는 방식은 무엇인가요?", "息を止めない方法は？"),
      a: t("Resonance alternates 5.5 seconds in and 5.5 seconds out. Box uses four equal phases. 4-7-8 holds only after inhaling.", "공명은 5.5초씩 들이쉬고 내쉽니다. 박스는 네 구간이 같고 4-7-8은 들숨 뒤에만 멈춰요.", "共鳴は吸う・吐く各5.5秒です。ボックスは4区間が同じ長さで、4-7-8は吸った後だけ止めます。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
    disclaimer: t("Keep breathing comfortably. Stop if dizzy or short of breath.", "무리하지 말고 어지럽거나 숨이 차면 중단하세요.", "無理をせず、めまいや息苦しさがあれば中止してください。"),
  },
  {
    sources: {"Mifflin et al. (1990)":"https://doi.org/10.1093/ajcn/51.2.241"},
    slug: "tdee-macro-calculator", apps: ["macrodock"], category: "health",
    name: t("TDEE & macro calculator · Mifflin-St Jeor", "미플린 공식 TDEE·탄단지 계산기", "ミフリン式TDEE・三大栄養素計算機"),
    title: t("TDEE & macro calculator · Mifflin-St Jeor", "미플린 공식 TDEE·탄단지 계산기", "ミフリン式TDEE・三大栄養素計算機"),
    description: t("Estimate adult BMR and TDEE and compare protein, carbohydrate and fat grams for weight loss, maintenance and gain scenarios.", "성인의 기초대사량과 하루 소비 열량을 추정하고 감량·유지·증량에 따른 단백질·탄수화물·지방량을 비교하세요.", "成人の基礎代謝と消費エネルギーを推定し、減量・維持・増量別にたんぱく質、炭水化物、脂質を比べます。"),
    intro: t("Compare three example energy budgets while keeping your activity level fixed.", "활동량을 고정하고 세 가지 목표별 열량 예시를 비교해 보세요.", "活動量を固定して3つの目標別の熱量を比較できます。"),
    steps: [t("Enter age, height and weight and choose a sex coefficient.", "나이·키·체중을 넣고 성별 계수를 선택하세요.", "年齢、身長、体重を入力し性別係数を選びます。"),
      t("Select an activity multiplier and change the scenario to see grams per day.", "활동 계수를 고른 뒤 목표를 바꿔 하루 영양소 양을 확인하세요.", "活動係数と目標を選び、1日あたりのグラム数を確認します。")],
    faq: [{ q: t("How are macros split?", "탄단지는 어떻게 나누나요?", "栄養素の配分方法は？"),
      a: t("The model uses 25% of calories for fat and 2, 1.6 or 1.8 g/kg of protein for loss, maintenance or gain. Carbs take the remainder. Very low budgets are hidden.", "지방은 열량의 25%, 단백질은 감량·유지·증량 순으로 체중 1kg당 2·1.6·1.8g을 가정하고 나머지는 탄수화물로 계산합니다. 지나치게 낮은 예시는 숨겨요.", "脂質は熱量の25%、たんぱく質は減量・維持・増量の順に体重1kgあたり2・1.6・1.8gとし、残りを炭水化物にします。極端に低い例は表示しません。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
    disclaimer: t("Adult examples only. Excludes pregnancy and lactation. Consult a dietitian for personal targets.", "성인용 예시로 임신·수유 중에는 적용하지 않습니다. 개인 목표는 영양사와 상담하세요.", "成人向けの試算です。妊娠・授乳中は対象外です。個人の目標は管理栄養士にご相談ください。"),
  },
  {
    slug: "barbell-plate-1rm-calculator", apps: ["ironset"], category: "health",
    name: t("Barbell plates & 1RM calculator", "바벨 원판·1RM 계산기", "バーベルプレート・1RM計算機"),
    title: t("Barbell plates & 1RM calculator", "바벨 원판·1RM 계산기", "バーベルプレート・1RM計算機"),
    description: t("See matching plates for a 20 kg or 45 lb bar and compare Epley and Brzycki one-rep maximum estimates for sets of 1–10 reps.", "20kg 또는 45lb 바벨의 양쪽 원판 조합을 그림으로 확인하고 에플리·브지키 공식의 1RM을 비교하세요.", "20kgまたは45lbバーの左右のプレートを図で確認し、Epley式とBrzycki式の推定1RMを比較します。"),
    intro: t("Enter the weight of a completed set, including the bar, to see both sides of the barbell.", "마친 세트의 무게를 바까지 포함해 입력하고 양쪽의 원판 조합을 확인하세요.", "終えたセットの重量をバー込みで入力し、左右のプレートを確認します。"),
    steps: [t("Choose a bar and enter the total in that unit.", "바를 고르고 해당 단위로 총중량을 입력하세요.", "バーを選び、同じ単位で総重量を入力します。"),
      t("Enter repetitions and compare the two estimates.", "반복 횟수를 입력해 두 추정치를 비교하세요.", "回数を入力し、2つの推定値を比べます。")],
    faq: [{ q: t("Why is the loaded weight lower?", "조립 중량이 더 낮은 이유는 무엇인가요?", "装着重量が軽くなるのはなぜ？"),
      a: t("We use matching pairs down to 1.25 kg or 2.5 lb per side. For 100 kg on a 20 kg bar, each side takes 25 + 15 kg.", "양쪽에 최소 1.25kg 또는 2.5lb씩 같은 원판을 씁니다. 20kg 바에 총 100kg이면 한쪽에 25+15kg입니다.", "左右に最小1.25kgまたは2.5lbの同じプレートを使います。20kgバーで合計100kgなら片側は25＋15kgです。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
    disclaimer: t("Estimated strength only. Check equipment and safety supports before lifting.", "추정치입니다. 운동 전 기구와 안전 장치를 확인하세요.", "推定値です。挙上前に器具と安全装置を確認してください。"),
  },
  {
    sources: {"SuperMemo · SM-2":"https://www.super-memory.com/english/ol/sm2.htm"},
    slug: "spaced-repetition-exam-planner", apps: ["recallgrid"], category: "life",
    name: t("SM-2 exam & flashcard planner", "SM-2 시험 디데이 암기 계획표", "SM-2試験日・暗記カード計画表"),
    title: t("SM-2 exam & flashcard planner", "SM-2 시험 디데이 암기 계획표", "SM-2試験日・暗記カード計画表"),
    description: t("Plan daily new flashcards before an exam and estimate average, peak and total review counts with an SM-2 schedule.", "시험일까지 하루에 익힐 새 카드 수와 SM-2 방식의 평균·최대·누적 복습량을 추정하세요.", "試験までの新規カード数とSM-2方式による平均・最大・累計の復習枚数を試算します。"),
    intro: t("How many cards fit before exam day? Count new material and repeat reviews separately.", "시험 전까지 익힐 새 카드와 다시 볼 카드를 나눠 계산하세요.", "試験前までに覚える新しいカードと復習するカードを分けて計算します。"),
    steps: [t("Set the first study day and exam date.", "시작일과 시험일을 정하세요.", "開始日と試験日を選びます。"),
      t("Enter unseen cards. The final batch can be smaller.", "새 카드 수를 입력하세요. 마지막 묶음은 더 작을 수 있어요.", "未学習の枚数を入力します。最後の組は少なくなることがあります。")],
    faq: [{ q: t("Which reviews count?", "어떤 복습을 세나요?", "どの復習を数えますか？"),
      a: t("Each batch scores 4 out of 5 every time, so intervals are 1, 6, 15 and 38 days, then grow by 2.5× rounded up. Misses add work. Exam day is excluded.", "매번 5점 중 4점으로 가정해 1·6·15·38일 간격으로 복습하고 이후 2.5배씩 올림합니다. 오답은 부담을 늘립니다. 시험 당일은 제외해요.", "毎回5点中4点と仮定し、1・6・15・38日間隔で復習し、その後も2.5倍して切り上げます。誤答で負荷は増えます。試験当日は除きます。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
  },
  {
    slug: "freelance-invoice-tax-calculator", apps: ["billcraft"], category: "money",
    name: t("Freelance quote, invoice & VAT calculator", "프리랜서 견적·청구·부가세 계산기", "フリーランス見積・請求・消費税計算機"),
    title: t("Freelance quote, invoice & VAT calculator", "프리랜서 견적·청구·부가세 계산기", "フリーランス見積・請求・消費税計算機"),
    description: t("Calculate a discounted invoice total, VAT or GST, and pre-tax hourly rate in USD, EUR, GBP, JPY or KRW without uploading a client file.", "고객 자료 없이 견적 할인액, 부가세, 최종 청구액과 세전 시급을 달러·유로·파운드·엔·원으로 계산하세요.", "顧客情報なしで値引き、消費税、請求総額と税抜時給を米ドル、ユーロ、ポンド、円、ウォンで計算します。"),
    intro: t("See how a discount changes what you charge and earn per hour.", "할인율을 바꾸며 청구 총액과 시간당 금액을 확인하세요.", "値引き率を変えて請求総額と時間単価を確認できます。"),
    steps: [t("Choose a currency and enter a tax-exclusive quote and hours.", "통화를 고르고 세전 견적과 시간을 넣으세요.", "通貨を選び税抜見積額と時間を入力します。"),
      t("Set discount and tax rates. Use zero when inapplicable.", "할인율과 세율을 입력하세요. 해당 없으면 0입니다.", "割引率と税率を設定します。該当しない場合は0です。")],
    faq: [{ q: t("Is the hourly rate tax inclusive?", "환산 시급에 세금이 포함되나요?", "時給は税込ですか？"),
      a: t("No. The discounted subtotal divided by hours gives the rate. Tax is added separately. Discount and tax round half up in cents or whole yen and won.", "할인 후 공급가를 시간으로 나눕니다. 세금은 별도로 더해요. 할인·세액은 센트 또는 원·엔 단위로 반올림합니다.", "割引後の税抜額を時間で割り、税は別に加算します。値引きと税額は最小通貨単位で四捨五入します。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
    disclaimer: t("Estimates only. Currency selection does not convert exchange rates. Confirm local tax and rounding rules.", "예시 계산이며 환율 변환은 하지 않습니다. 지역별 세율과 반올림 규정을 확인하세요.", "試算用で為替換算は行いません。現地の税率と端数処理を確認してください。"),
  },
  {
    sources: {"AHA 2017":"https://www.heart.org/-/media/PHD-Files-2/Science-News/h/Hypertension_Highlights_Detailed_Summary_ucm_497446.pdf","American Heart Association":"https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings","ESC 2024 · Table 5":"https://academic.oup.com/eurheartj/article/45/38/3912/7741010","JSH 2019 · Table 2-5":"https://www.nature.com/articles/s41440-019-0284-9","NCBI · MAP":"https://www.ncbi.nlm.nih.gov/medgen/1830648"},
    slug: "blood-pressure-map-checker", apps: ["cufflog"], category: "health",
    name: t("Blood pressure, pulse pressure & MAP checker", "혈압 구간·맥압·평균동맥압 계산기", "血圧区分・脈圧・平均動脈圧計算機"),
    title: t("Blood pressure, pulse pressure & MAP checker", "혈압 구간·맥압·평균동맥압 계산기", "血圧区分・脈圧・平均動脈圧計算機"),
    description: t("Compare manual cuff readings with the AHA 2017 adult chart and ESC 2024 and JSH 2019 home thresholds. Calculate PP and estimated MAP.", "가정용 혈압계 수치를 AHA 2017 성인표 및 ESC 2024·JSH 2019 가정혈압 기준과 비교하고 맥압·평균동맥압을 추정하세요.", "家庭用血圧計の値をAHA 2017成人区分とESC 2024・JSH 2019家庭血圧基準で比較し、脈圧と平均動脈圧を計算します。"),
    intro: t("Enter an adult home cuff reading manually. This reference cannot measure blood pressure or diagnose hypertension.", "성인 가정용 혈압계 수치를 직접 입력하세요. 측정이나 의료 진단을 할 수 없는 참고 도구입니다.", "成人の家庭用血圧計の値を手入力してください。参考用で、血圧測定や医療診断はできません。"),
    steps: [t("Replace both sample values with your systolic and diastolic readings.", "예시 두 값을 수축기·이완기 측정값으로 바꾸세요.", "見本の2つの値を収縮期・拡張期の測定値に置き換えます。"),
      t("Read each category separately. PP = systolic − diastolic. MAP ≈ diastolic + PP/3.", "기준별로 따로 확인하세요. 맥압은 수축기에서 이완기를 뺀 값이며 MAP은 이완기 + 맥압/3입니다.", "基準ごとに確認します。脈圧は収縮期と拡張期の差、平均動脈圧は拡張期＋脈圧の約3分の1です。")],
    faq: [{ q: t("Why do the labels differ?", "구간 이름이 다른 이유는 무엇인가요?", "区分が違うのはなぜですか？"),
      a: t("The AHA adult chart starts stage 1 at 130 systolic or 80 diastolic. ESC and JSH use 135 or 85 for hypertension in home averages. One reading cannot establish an average.", "AHA 성인표는 수축기 130 또는 이완기 80부터 1기입니다. ESC와 JSH의 가정혈압 평균 기준은 135 또는 85입니다. 한 번의 수치는 평균을 대신할 수 없어요.", "AHA成人区分は収縮期130または拡張期80からステージ1です。ESCとJSHの家庭血圧平均の高血圧基準は135または85です。1回の値では平均は分かりません。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
    disclaimer: t("For adult home cuff reference only. Never change medication based on this page. Seek emergency help for chest pain, difficulty breathing or sudden weakness.", "성인 가정혈압 참고용입니다. 이 결과로 약을 바꾸지 마세요. 흉통·호흡곤란·갑작스러운 힘 빠짐이 있으면 즉시 119에 연락하세요.", "成人の家庭血圧の参考用です。自己判断で薬を変更しないでください。胸痛、呼吸困難、突然の脱力があれば直ちに119番へ。"),
  },
  {
    slug: "plant-watering-schedule-calculator", apps: ["leafkeep"], category: "life",
    name: t("Plant watering schedule calculator", "식물 물주기 주기 계산기", "植物の水やり間隔計算機"),
    title: t("Plant watering schedule calculator", "식물 물주기 주기 계산기", "植物の水やり間隔計算機"),
    description: t("Estimate when to check the soil again, adjusting the interval for plant type, season and terracotta, ceramic or plastic pots.", "식물 유형과 계절, 토분·세라믹·플라스틱 화분에 맞춰 물주기 주기와 다음 흙 확인 날짜를 계산하세요.", "植物の種類と季節、素焼き・陶器・プラスチックの鉢に合わせて水やり間隔と次の土の確認日を計算します。"),
    intro: t("Start with the last watering date to plan your next soil check.", "마지막으로 물을 준 날짜로 다음 흙 확인일을 정해 보세요.", "前回の水やり日から次に土を確認する日を決めましょう。"),
    steps: [t("Choose your plant and local season.", "식물과 현재 계절을 고르세요.", "植物と現地の季節を選びます。"),
      t("Select the pot and set the last watering date.", "화분과 마지막 물주기 날짜를 선택하세요.", "鉢の種類と前回の水やり日を選びます。")],
    faq: [{ q: t("Should I always water on this date?", "표시된 날에 꼭 물을 줘야 하나요?", "この日に必ず水をあげますか？"),
      a: t("Check moisture first. The model multiplies a starting interval by seasonal and pot factors, then rounds to days. Light and indoor heating can change drying time.", "흙의 습기를 먼저 확인하세요. 기본 주기에 계절·화분 계수를 곱해 일 단위로 반올림해요. 빛과 난방에 따라 마르는 속도가 달라집니다.", "まず土の湿り具合を確認します。基本日数に季節と鉢の係数を掛け、日単位に丸めます。光や暖房で乾き方は変わります。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
  },
  {
    slug: "book-reading-speed-eta-calculator", apps: ["pagepace"], category: "life",
    name: t("Reading speed & book finish ETA", "독서 속도·완독 시간 계산기", "読書速度・読了時間計算機"),
    title: t("Reading speed & book finish ETA", "독서 속도·완독 시간 계산기", "読書速度・読了時間計算機"),
    description: t("Convert timed pages to pages per hour and estimate the time to finish the remaining pages or read the entire book at this pace.", "읽은 쪽수와 시간으로 시간당 독서 속도를 구하고 남은 쪽과 책 전체를 읽는 데 필요한 시간을 추정하세요.", "読んだページ数と時間から1時間あたりの速度を求め、残りと本全体の読了時間を試算します。"),
    intro: t("Use one timed session to estimate how much reading time remains.", "한 번의 독서 기록으로 완독까지 남은 시간을 확인하세요.", "1回の読書記録から読了までの残り時間を確認できます。"),
    steps: [t("Enter pages read in one sitting and minutes spent reading.", "이번에 읽은 쪽수와 실제로 읽은 시간을 분으로 입력하세요.", "今回読んだページ数と読書時間を分で入力します。"),
      t("Enter the full length and total pages finished, including this session.", "책 전체 쪽수와 이번 독서를 포함한 누적 쪽수를 입력하세요.", "本の総ページ数と今回を含む累計ページ数を入れます。")],
    faq: [{ q: t("How is time remaining calculated?", "남은 시간은 어떻게 계산하나요?", "残り時間の求め方は？"),
      a: t("Multiply unread pages by minutes per page and round up to a minute. At 25 pages in 30 minutes, 100 pages take two hours.", "남은 쪽수에 한 쪽당 시간을 곱해 분 단위로 올려요. 30분에 25쪽이면 100쪽에 2시간이 걸립니다.", "残りページ数に1ページの時間を掛けて分単位で切り上げます。30分で25ページなら100ページに2時間です。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
  },
  {
    slug: "caffeine-halflife-hydration-calculator", apps: ["hydrocup"], category: "health",
    name: t("Caffeine half-life & hydration", "카페인 반감기·수분 계산기", "カフェイン半減期と水分計算"),
    title: t("Bedtime caffeine calculator with 24-hour curve and fluid goal", "취침 시 카페인 잔량 계산기와 24시간 곡선·수분 목표", "就寝時のカフェイン残量計算と24時間グラフ・水分目標"),
    description: t("Estimate how much caffeine remains from several drinks using a 5.7-hour half-life. Compare logged volume with a daily fluid goal.", "여러 음료의 카페인 잔량을 반감기 5.7시간으로 계산하고 마신 양과 하루 수분 목표를 비교해요.", "複数の飲み物から半減期5.7時間でカフェイン残量を推定し、飲んだ量を1日の水分目標と比べます。"),
    intro: t("Every drink falls in the 24 hours ending at bedtime. For a 1 am bedtime, an 8 pm coffee was five hours earlier.", "취침 직전 24시간의 음료를 계산해요. 새벽 1시에 잔다면 저녁 8시 커피는 5시간 전으로 봅니다.", "就寝までの24時間が対象です。午前1時に寝る場合、午後8時のコーヒーは5時間前として計算します。"),
    steps: [t("Set bedtime and weight. The illustrative goal is 30 ml/kg plus your two adjustments.", "취침 시각과 체중을 입력하세요. 예시 목표는 체중 1kg당 30ml에 두 보정값을 더해요.", "就寝時刻と体重を入力します。目安は体重1kgあたり30mlに二つの補正値を足した量です。"),
      t("Enter the label dose per drink, or zero for water. Volume counts in full.", "음료 한 잔당 카페인 함량을 넣고 물은 0으로 두세요. 용량은 전량 합산해요.", "1杯分のカフェイン量を入れ、水は0にします。体積はそのまま加算します。")],
    faq: [{ q: t("How does the curve work?", "곡선은 어떻게 그리나요?", "グラフの計算方法は？"),
      a: t("Each dose starts immediately and halves every 5 hours 42 minutes. We sum the remaining doses and omit earlier days.", "마시자마자 전량 반영하고 5시간 42분마다 절반이 되는 양을 합쳐요. 이전 날의 잔량은 제외해요.", "飲んだ時点で全量を加え、5時間42分ごとに半分になる量を合計します。対象時間より前の分は含みません。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
    disclaimer: t("Illustrative model only. Individual clearance and fluid needs vary. Follow any prescribed fluid limits.", "개인별 대사와 수분 필요량은 달라요. 참고용이며 의료진이 정한 수분 제한을 우선하세요.", "代謝と必要な水分量には個人差があります。目安として使い、医師の水分制限を優先してください。"),
    sources: {"CDC / NIOSH":"https://archive.cdc.gov/www_cdc_gov/niosh/emres/longhourstraining/caffeine.html/caffeine.html"},
  },
  {
    slug: "coffee-brew-ratio-calculator", apps: ["brewratio"], category: "life",
    name: t("Coffee brew ratio", "커피 추출 비율 계산기", "コーヒー抽出比率"),
    title: t("V60, AeroPress and espresso ratio calculator with pour targets", "V60·에어로프레스·에스프레소 원두와 물 비율 계산기", "V60・エアロプレス・エスプレッソの比率と注湯量計算"),
    description: t("Convert coffee grams to water or shot weight and back. See how much to add and where the scale should stop at each step.", "원두량과 물 또는 에스프레소 추출량을 양방향으로 환산하고 단계별로 부을 양과 누적 무게를 봅니다.", "粉量から湯量やエスプレッソの抽出量を逆算し、注ぐ量と各段階での累計重量を確認します。"),
    intro: t("Use the default recipe as a starting point. With 18 g at 1 to 16, the last V60 pour should bring the scale to 288 g.", "기본 레시피에서 시작해 보세요. 원두 18g에 16배의 물을 쓰면 V60 마지막 푸어의 누적값은 288g이에요.", "初期設定を出発点にします。粉18gに16倍のお湯を使うとV60の最後の累計は288gです。"),
    steps: [t("Select a method, then choose which ingredient you weighed.", "추출 방법과 무게를 잰 재료를 선택하세요.", "抽出方法と計量したものを選びます。"),
      t("Adjust the ratio and follow the cumulative targets without resetting the scale.", "비율을 조절하고 저울을 초기화하지 않은 채 누적값을 맞추세요.", "比率を変え、はかりをリセットせず累計値に合わせます。")],
    faq: [{ q: t("What does espresso yield mean?", "에스프레소 추출량은 무엇인가요?", "エスプレッソの抽出量とは？"),
      a: t("It is the drink in the cup. For an 18 g dose at 1 to 2, stop at 36 g in the cup.", "잔에 담긴 음료 무게예요. 원두 18g에 2배 비율이면 잔에 36g이 담길 때 멈춰요.", "カップ内の飲料の重さです。粉18gの2倍なら36gで止めます。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
  },
  {
    slug: "ultralight-pack-weight-calculator", apps: ["packgram"], category: "travel",
    name: t("Ultralight pack weight", "백패킹 배낭 무게 계산기", "軽量装備の重量計算"),
    title: t("Backpacking base weight and UL calculator in g, oz and lb", "백패킹 베이스웨이트·UL 등급 계산기 (g·oz·lb)", "バックパックのベース重量とUL判定 (g・oz・lb)"),
    description: t("Add gear in grams, ounces or pounds. Separate base, worn and consumable weights to see your loaded pack and total carried weight.", "장비별 g·oz·lb를 합산하고 기본 장비, 착용품, 소모품을 구분해 배낭 무게와 전체 중량을 확인하세요.", "g・oz・lbで装備を登録し、基本装備・着用品・消耗品を分けてザックと全体の重さを求めます。"),
    intro: t("The base includes the backpack itself. Food, water and fuel add to the loaded pack. Worn items count only in the final total.", "배낭 자체도 기본 장비에 넣으세요. 식량·물·연료는 배낭 총중량에, 착용품은 전체 합계에만 더합니다.", "ザック自体も基本装備に含めます。食料・水・燃料はザックに、着用品は全体の合計だけに加わります。"),
    steps: [t("Enter the weight of one item and its quantity.", "한 개 무게와 수량을 넣으세요.", "1個の重さと数量を入れます。"),
      t("Classify each item and compare the three unit conversions.", "품목을 분류하고 세 단위 환산값을 비교하세요.", "各項目を分類して3単位の換算結果を比べます。")],
    faq: [{ q: t("What qualifies as ultralight?", "UL 등급 기준은 무엇인가요?", "ULの判定基準は？"),
      a: t("PackGram uses base weight under 2.3 kg for SUL, under 4.5 kg for UL and under 9 kg for lightweight. These are labels for comparison.", "PackGram은 기본 중량 2.3kg 미만을 SUL, 그다음 4.5kg 미만을 UL, 9kg 미만을 경량으로 구분해요. 비교용 기준이에요.", "PackGramでは基本重量2.3kg未満をSUL、次に4.5kg未満をUL、9kg未満を軽量とする比較用の分類です。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
  },
  {
    slug: "debt-snowball-avalanche-calculator", apps: ["debtsnow"], category: "money",
    name: t("Debt snowball vs avalanche", "눈덩이·눈사태 부채 상환 계산기", "借金返済方式の比較"),
    title: t("Debt snowball vs avalanche calculator for payoff dates and interest", "눈덩이와 눈사태 상환 방식별 완납월·이자 절감 계산기", "スノーボールとアバランチの完済月・利息比較計算機"),
    description: t("Compare total interest, the month each loan ends and potential savings under the same monthly repayment budget.", "같은 월 상환 예산에서 잔액 순과 금리 순의 총이자, 대출별 완납월, 예상 이자 절감액을 비교해요.", "同じ月間予算で残高順と金利順の総利息、ローンごとの完済月、利息の差を比較します。"),
    intro: t("Snowball prioritizes the smallest balance. Avalanche prioritizes the highest APR. Each month starts with interest and minimum payments.", "눈덩이는 잔액이 작은 순, 눈사태는 금리가 높은 순이에요. 매달 이자를 더하고 최소 금액부터 갚습니다.", "スノーボールは少額順、アバランチは高金利順です。毎月利息を加えて最低返済額から支払います。"),
    steps: [t("Enter balances, fixed APRs and monthly minimums in one currency.", "같은 통화로 잔액과 월 최소 납입액을 넣고 고정 연이율을 입력하세요.", "通貨を統一し、残高と固定年利、毎月の最低返済額を入力します。"),
      t("Add your extra budget and optionally set the first payment month.", "월 추가 예산을 넣고 필요하면 첫 납입월을 지정하세요.", "追加予算を入力し、必要なら初回の返済月を選びます。")],
    faq: [{ q: t("Where does a freed payment go?", "완납 후 남는 돈은 어떻게 되나요?", "完済して浮いた分は？"),
      a: t("The monthly budget stays fixed. Unused funds go to the next priority immediately, including in the payoff month.", "월 예산은 유지해요. 완납한 달부터 남는 돈을 바로 다음 우선순위 대출에 써요.", "月の予算は固定です。完済した月から余りを次の優先先に回します。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
    disclaimer: t("Estimate only. APR divided by 12, rounded to two decimals in currency each month. No fees, daily accrual or new borrowing.", "참고용입니다. 연이율을 12로 나눈 월이율로 이자를 계산해 소수 둘째 자리까지 반올림해요. 수수료·일할 계산·추가 대출은 제외해요.", "試算です。年利を12で割り毎月の利息を小数第2位に丸めます。手数料・日割り・追加借入は含みません。"),
    sources: {"CFPB":"https://files.consumerfinance.gov/f/documents/cfpb_ymyg-toolkit_reducing-debt-worksheet.pdf"},
  },
  {
    slug: "billable-hours-rounding-calculator", apps: ["timebill"], category: "money",
    name: t("Billable hours calculator", "청구 시간 계산기", "請求時間計算"),
    title: t("Freelance billable hours with rounding and overtime", "프리랜서 청구 시간 올림·초과 배율·시급 계산기", "請求時間の切り上げ・割増料金計算"),
    description: t("Deduct breaks, round up to 1, 5, 6 or 15 minutes and total fees at different rates.", "작업별로 휴식을 빼고 1·5·6·15분 단위로 올려 시급과 할증 배율에 따른 청구액을 합산해요.", "休憩を引き1・5・6・15分単位で切り上げ、時給と割増倍率から請求額を合計します。"),
    intro: t("Use your agreed interval. Create separate entries for regular work and overtime.", "계약한 단위를 쓰고 일반 근무와 초과 근무를 나눠 입력하세요.", "契約の単位を使い、通常作業と時間外作業を分けます。"),
    steps: [t("Enter elapsed minutes including breaks, then break time.", "휴식 포함 작업 시간과 휴식 시간을 입력하세요.", "休憩込みの経過時間と休憩を入力します。"),
      t("Set rates and multipliers. Currency affects rounding and display only.", "시급과 배율을 정하세요. 통화는 반올림과 표시에만 쓰여요.", "時給と倍率を設定します。通貨は丸めと表示のみに使います。")],
    faq: [{ q: t("Why round each session?", "왜 건별로 올리나요?", "個別に切り上げる違いは？"),
      a: t("Two 7-minute entries rounded up to 6-minute blocks bill 24 minutes. Combined first, they bill 18. Check the contract.", "7분씩 두 건을 6분 단위로 올리면 24분, 먼저 합치면 18분이에요. 계약 조건을 확인하세요.", "7分の作業2件を6分単位で切り上げると24分、合算してからなら18分です。契約を確認してください。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
  },
  {
    slug: "bakers-percentage-recipe-scaler", apps: ["bakescale"], category: "life",
    name: t("Baker’s percentage & recipe scaler", "베이커스 퍼센트·레시피 환산", "ベーカーズ％とレシピ換算"),
    title: t("Sourdough hydration and baker’s percentage recipe scaler", "사워도우 진수화율·베이커스 퍼센트·재료 역산 계산기", "サワードウの実質加水率・ベーカーズ％と材料の逆算"),
    description: t("Scale ingredients by a multiplier or a target weight and calculate hydration including starter.", "배율이나 한 재료의 목표 무게로 레시피를 바꾸고 발효종을 포함한 진수화율과 베이커스 퍼센트를 구해요.", "倍率や一つの材料の重量から全量を換算し、発酵種を含む実質加水率とベーカーズ％を求めます。"),
    intro: t("Enter flour and water outside the starter in grams. Extras like salt only add mass.", "발효종 외의 밀가루와 물을 g으로 입력하세요. 소금 등 추가 재료는 무게에만 더해요.", "発酵種以外の粉と水をgで入力します。塩などの追加材料は重量のみに加えます。"),
    steps: [t("Set starter mass to zero for straight dough.", "발효종이 없으면 0g을 입력하세요.", "発酵種なしなら0gにします。"),
      t("Pick a multiplier or set a new ingredient weight.", "배율을 고르거나 재료 하나의 새 무게를 지정하세요.", "倍率か材料の新しい重量を指定します。")],
    faq: [{ q: t("What counts as 100%?", "100% 기준은 무엇인가요?", "100％の基準は？"),
      a: t("Total flour is 100%. A 100 g starter at 100% hydration adds 50 g each of flour and water. Divide total water by total flour.", "총 밀가루가 100%예요. 수화율 100%인 발효종 100g은 밀가루와 물 각 50g이에요. 총 물을 총 밀가루로 나누면 진수화율입니다.", "総粉量が100％です。加水率100％の発酵種100gには粉と水が各50g含まれます。総水量を総粉量で割ると実質加水率です。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
  },
  {
    slug: "url-phishing-tracker-cleaner", apps: ["linkguard"], category: "life",
    name: t("URL check & tracker removal", "URL 피싱 점검·추적 제거", "URL確認と追跡項目の削除"),
    title: t("Local URL phishing check, Punycode viewer and tracker cleaner", "로컬 URL 피싱·동형문자 점검과 추적 파라미터 제거", "ローカルURLフィッシング確認と追跡パラメータ削除"),
    description: t("Compare ASCII and Unicode hosts without visiting them. Check mixed scripts and strip utm_*, fbclid and over 60 tracking keys.", "접속 없이 ASCII와 유니코드 호스트를 비교하고 혼합 문자를 확인해 utm_*, fbclid 등 60종 이상의 추적 항목을 제거해요.", "接続せずにASCIIとUnicodeのホストを比較し、文字種の混在を調べてutm_*、fbclidなど60種類以上の追跡項目を除去します。"),
    intro: t("A Punycode label can represent a legitimate name. Check for unexpected letters and verify the actual host.", "Punycode는 정상적인 다국어 주소에도 쓰여요. 낯선 문자와 실제 호스트를 확인하세요.", "Punycodeは正当な国際化ドメインにも使われます。意図しない文字やホストを確認してください。"),
    steps: [t("Paste a public link without private tokens.", "비밀 토큰이 없는 공개 링크를 붙여 넣으세요.", "秘密のトークンを含まない公開リンクを貼ります。"),
      t("Review removed keys before copying. Signed links can break.", "복사 전에 제거 항목을 확인하세요. 서명된 링크는 작동하지 않을 수 있어요.", "コピー前に削除項目を確認します。署名付きリンクは動かなくなる場合があります。")],
    faq: [{ q: t("Does cleaning make it safe?", "정리하면 안전한가요?", "削除すれば安全ですか？"),
      a: t("No. Static rules miss some lookalikes and cannot check redirects or site content.", "아니요. 정적 규칙은 일부 동형문자를 놓치며 리디렉션이나 사이트 내용을 검사하지 않아요.", "いいえ。類似文字の見落としがあり、転送先やサイト内容も検査できません。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
    sources: {"Chromium":"https://chromium.googlesource.com/chromium/src/+/HEAD/docs/security/lookalikes/lookalike-domains.md"},
  },
  {
    slug: "game-edpi-cm360-converter", apps: ["framelab"], category: "life",
    name: t("FPS eDPI & cm/360°", "FPS 감도 변환기", "FPS感度変換"),
    title: t("Mouse sensitivity converter for 10 FPS games in eDPI and cm/360°", "FPS 게임 10종 eDPI·cm/360° 마우스 감도 변환기", "FPSゲーム10種のeDPI・cm/360°マウス感度変換"),
    description: t("Match turn distance across Valorant, CS2, Apex Legends, Overwatch 2, Fortnite, PUBG PC and more.", "Valorant, CS2, Apex, 오버워치 2, 포트나이트, PUBG PC 등에서 같은 회전 거리를 갖는 감도를 환산해요.", "Valorant、CS2、Apex、Overwatch 2、Fortnite、PUBG PCなどで同じ回転距離になる感度を換算します。"),
    intro: t("Match hip-fire turns at one DPI with default horizontal yaw and no acceleration. Scopes may differ.", "같은 DPI에서 기본 수평 회전 계수와 가속 없는 비조준 감도를 비교해요. 조준경 설정은 다를 수 있어요.", "同じDPIで標準の水平回転係数、加速なしの腰撃ちを想定します。スコープ使用時は異なる場合があります。"),
    steps: [t("Select two games and DPI. Enter PUBG PC FOV if shown.", "두 게임과 DPI를 고르고 PUBG PC는 시야각도 넣으세요.", "ゲームを二つとDPIを選び、PUBG PCでは視野角も入れます。"),
      t("Enter sensitivity, eDPI or cm/360°. Use 8 for 8% in Fortnite.", "감도, eDPI 또는 cm/360°를 입력하세요. 포트나이트는 8%라면 8을 넣어요.", "感度、eDPIまたはcm/360°を入力します。Fortniteの8％は8と入力します。")],
    faq: [{ q: t("Why does eDPI change?", "eDPI가 왜 바뀌나요?", "eDPIが変わる理由は？"),
      a: t("eDPI multiplies DPI by displayed sensitivity. Rotation factors differ. PUBG PC uses a nonlinear FOV model. Verify with a measured turn.", "eDPI는 DPI와 표시 감도의 곱이에요. 게임마다 회전 계수가 다르고 PUBG PC는 시야각을 반영한 비선형 모델을 써요. 직접 한 바퀴 돌려 확인하세요.", "eDPIはDPIと表示感度の積です。回転係数は異なり、PUBG PCは視野角を用いた非線形モデルです。実際の一回転で確かめてください。") },
      { q: t("Are my entries saved?", "입력값은 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE }],
  },
  {
    slug: "totp-tester", apps: ["vaultotp"], category: "life",
    name: t("TOTP tester & URI builder", "TOTP 테스트·URI 생성기", "TOTPテスト・URI作成"),
    title: t("2FA TOTP code generator, checker and otpauth URI builder", "2FA TOTP 코드 생성·검증과 otpauth URI 만들기", "2FA TOTPコードの生成・照合とotpauth URI作成"),
    description: t("Test RFC 6238 codes and parse otpauth URIs locally with SHA-1, SHA-256 or SHA-512, six or eight digits and a 30-second countdown.", "브라우저에서 RFC 6238 코드와 otpauth URI를 시험해요. SHA-1·256·512, 6·8자리와 30초 타이머를 지원해요.", "ブラウザ内でRFC 6238コードとotpauth URIをテスト。SHA-1・256・512、6桁・8桁と30秒タイマーに対応します。"),
    intro: t("Use the public example or a test key only. Never enter real account secrets or setup URIs. The generated URI contains the key.", "공개 예시나 테스트 키만 쓰세요. 실제 계정의 비밀 키나 등록 URI는 입력하지 마세요. 생성된 URI에도 키가 들어 있어요.", "公開例またはテストキーだけを使ってください。実際の秘密鍵や登録URIは入力しないでください。生成したURIにもキーが含まれます。"),
    steps: [
      t("Choose a hash and code length, or apply a 30-second test URI below.", "해시와 자릿수를 고르거나 아래에서 30초 주기 테스트 URI를 적용하세요.", "ハッシュと桁数を選ぶか、下で30秒周期のテストURIを適用します。"),
      t("Compare a code in the same interval. Edit issuer and account to rebuild the URI.", "같은 시간 구간의 코드를 대조하세요. 발급자와 계정을 바꾸면 URI가 갱신돼요.", "同じ時間帯のコードを照合します。発行元とアカウントを変えるとURIも更新されます。"),
    ],
    faq: [{ q: t("Does a match sign me in?", "일치하면 로그인되나요?", "一致すればログインできますか？"),
      a: t("No. Only the current local interval is compared. Check the device clock and parameters if the test codes differ.", "아니요. 기기 시간 기준 현재 구간만 비교해요. 결과가 다르면 시계와 설정을 확인하세요.", "いいえ。端末の現在の区間だけを比較します。異なる場合は時計と設定を確認してください。") },
      { q: t("Is the key saved?", "키를 저장하나요?", "キーは保存されますか？"), a: PRIVATE }],
    sources: { "RFC 6238": "https://www.rfc-editor.org/rfc/rfc6238.html", "Google Authenticator URI": "https://github.com/google/google-authenticator/wiki/Key-Uri-Format" },
  },
  {
    slug: "quit-savings", apps: ["cleanday"], category: "life",
    name: t("Quit habit savings & milestones", "습관 단절 절약액·회복 이정표", "習慣をやめた節約額と節目"),
    title: t("Quit drinking, smoking or a habit · time and money saved", "금주·금연·습관 단절 절약액과 회복 이정표 계산기", "禁酒・禁煙・習慣断ちで浮くお金と時間の計算機"),
    description: t("Estimate hours and money saved from a start date across one week, one month, one year and five years with ten personal milestones.", "시작일과 하루 지출·시간으로 1주, 1개월, 1년, 5년의 절약액과 확보 시간, 10단계 이정표를 확인해요.", "開始日と毎日の支出・時間から1週間、1か月、1年、5年の節約額と時間、10段階の節目を確認できます。"),
    intro: t("Enter what you used to spend each day on one habit. Compare time and money saved from the same start date.", "한 가지 습관에 평소 들이던 하루 비용과 시간을 입력하세요. 같은 시작일을 기준으로 기간별로 비교해요.", "一つの習慣に使っていた1日あたりの費用と時間を入力し、同じ開始日から期間別に比べます。"),
    steps: [
      t("Choose a currency and a start date up to today.", "통화를 선택하고 시작일을 오늘이나 이전 날짜로 정하세요.", "通貨と今日以前の開始日を選びます。"),
      t("Enter spending and whole minutes per day. Changing currency does not convert amounts.", "하루 지출과 분 단위 시간을 입력하세요. 통화를 바꿔도 환율은 적용하지 않아요.", "1日の支出と時間を分単位で入力します。通貨を変えても為替換算はしません。"),
    ],
    faq: [{ q: t("How are days counted?", "날짜는 어떻게 계산하나요?", "日数の数え方は？"),
      a: t("The start date is day zero. Months and years follow the calendar, using the last valid day for shorter months.", "시작일은 0일이에요. 달력 기준으로 계산하며 해당 날짜가 없는 달은 말일을 써요.", "開始日は0日です。暦に従い、該当日がない月は月末に合わせます。") },
      { q: t("Are entries saved?", "기록이 저장되나요?", "記録は保存されますか？"), a: PRIVATE }],
    disclaimer: t("Milestones mark elapsed time only. This calculator cannot assess recovery or provide treatment.", "이정표는 경과 시간만 표시해요. 신체 회복을 판단하거나 치료를 제공하지 않아요.", "節目は経過時間だけを示します。身体の回復の判定や治療は行いません。"),
  },
  {
    slug: "mood-checkin", apps: ["moodpulse"], category: "health",
    name: t("Mood & energy check-in", "기분·에너지 체크인", "気分とエネルギーの記録"),
    title: t("One-minute mood map and 7-day activity journal", "1분 기분·에너지 지도와 7일 활동 일지", "1分でわかる気分マップと7日間の活動記録"),
    description: t("Rate mood and energy from 1 to 5. See a four-quadrant map and compare activity days across seven days in this tab.", "기분과 에너지를 1~5점으로 표시하고 사분면 지도와 이 탭에 기록한 7일간의 활동별 차이를 살펴봐요.", "気分とエネルギーを5段階で記録し、4象限のマップとこのタブに記録した7日間の活動別の差を確認できます。"),
    intro: t("Place today's mood and energy on the map, then select activities. This tab keeps up to seven days of check-ins for the session.", "오늘의 기분과 에너지를 지도에 표시하고 활동을 고르세요. 이 탭의 세션에 최근 7일 기록을 보관해요.", "今日の気分とエネルギーをマップに示し、活動を選びます。このタブのセッションに直近7日分を保存します。"),
    steps: [
      t("Choose two scores and save. Pick an earlier day to add a missed entry.", "두 점수를 고르고 저장하세요. 빠진 날은 아래 날짜를 선택해 입력하세요.", "二つの点数を選んで保存します。過去の日付を選ぶと記録を追加できます。"),
      t("Save again to replace a day, or delete it. Blank days are excluded.", "다시 저장하면 해당 날짜를 수정해요. 삭제할 수도 있어요. 빈 날은 평균에서 제외해요.", "再保存でその日の記録を更新できます。削除も可能です。空白の日は平均から除きます。"),
    ],
    faq: [{ q: t("Can the log explain my mood?", "기분이 달라진 원인을 알 수 있나요?", "気分の原因はわかりますか？"),
      a: t("No. It compares averages for logged days with and without each tag. Other factors may differ too.", "아니요. 기록한 날 중 활동을 선택한 날과 아닌 날의 평균을 비교해요. 다른 요인도 영향을 줄 수 있어요.", "いいえ。記録した日のうち活動を選んだ日と選ばなかった日の平均を比べます。他の要因も考えられます。") }],
    disclaimer: t("For reflection only. This tool provides no medical diagnosis or treatment.", "개인 기록용이며 의학적 진단이나 치료를 제공하지 않아요.", "振り返り用です。医学的な診断や治療は行いません。"),
  },
  {
    slug: "fire-calculator", apps: ["wealthdeck"], category: "money",
    name: t("Net worth & FIRE calculator", "순자산·FIRE 계산기", "純資産・FIRE計算機"),
    title: t("4% rule FIRE calculator with annual net worth chart", "4% 룰 FIRE 목표액 계산기와 연도별 순자산 그래프", "4％ルールのFIRE目標額計算機と年間純資産グラフ"),
    description: t("Model financial independence in KRW, USD, JPY or EUR with monthly compounding, a withdrawal rate from 3.5% to 4.5% and annual balances.", "원·달러·엔·유로로 3.5~4.5% 인출률에 따른 경제적 자유 목표액과 월복리 기준 예상 기간을 계산해요.", "ウォン、ドル、円、ユーロで引出率3.5〜4.5%の目標額と月次複利による到達期間を試算します。"),
    intro: t("Divide annual spending by your withdrawal rate to set the target. At 4% the target is 25 times annual spending.", "연간 생활비를 인출률로 나눠 목표액을 구해요. 4%라면 연간 생활비의 25배예요.", "年間生活費を引出率で割って目標を求めます。4%なら年間生活費の25倍です。"),
    steps: [
      t("Use one currency for all amounts. Enter net worth, monthly savings and an assumed annual return.", "한 통화로 순자산과 월 저축액을 입력하고 예상 연 수익률을 정하세요.", "金額は一つの通貨で入力し、純資産、毎月の貯蓄、想定年利を設定します。"),
      t("Adjust monthly expenses and withdrawal rate to compare targets.", "월 생활비와 인출률을 바꿔 목표액을 비교하세요.", "毎月の生活費と引出率を変えて目標額を比べます。"),
    ],
    faq: [{ q: t("How is the date estimated?", "기간은 어떻게 추정하나요?", "期間の求め方は？"),
      a: t("A constant effective annual return compounds monthly on the entire balance. Savings arrive at month-end for up to 100 years. Taxes, fees, inflation and market swings are excluded.", "전체 잔액에 일정한 연 수익률을 월복리로 적용하고 매월 말 저축해요. 최대 100년을 계산하며 세금·수수료·물가·시장 변동은 제외해요.", "残高全体に一定の実効年利を月次複利で適用し月末に積み立てます。上限は100年で、税金・手数料・物価・市場の変動は含みません。") },
      { q: t("Are balances saved?", "잔액을 저장하나요?", "残高は保存されますか？"), a: PRIVATE }],
    disclaimer: t("Illustrative estimates only. No financial advice or guarantee that funds will last.", "예시 계산으로 재무 자문에 해당하지 않으며 자금 지속을 보장하지 않아요.", "試算であり、金融助言や資金が持続する保証ではありません。"),
    sources: { "Charles Schwab": "https://www.schwab.com/learn/story/beyond-4-rule-how-much-can-you-spend-retirement" },
  },
  {
    slug: "mechanical-keyboard-tester", apps: ["keythock"], category: "life",
    name: t("Mechanical keyboard sound tester", "기계식 키보드 타건음 테스트", "メカニカルキーボード打鍵音テスト"),
    title: t("Mechanical keyboard tester with 8 switch sounds", "기계식 키보드 타건음 8종과 타자 속도 테스트", "メカニカルキーボードの打鍵音8種とタイピング速度テスト"),
    description: t(
      "Try eight synthesized switch sounds, from Creamy Thock to a typewriter with an Enter bell. Type in English, Korean or Japanese and see live WPM, CPM and keystrokes.",
      "크림축부터 엔터 벨이 울리는 타자기까지 8가지 타건음을 비교하세요. 한글·영어·일본어 예문으로 WPM, CPM과 타수를 바로 볼 수 있어요.",
      "クリーミーな打鍵音から改行ベル付きタイプライターまで8種類を聴き比べ、日本語・英語・韓国語の例文でWPM、CPM、打鍵数を確認できます。",
    ),
    intro: t(
      "Tap a switch to hear it, then type on your keyboard or the keys below. Try Enter on Vintage Typewriter for the bell.",
      "스위치를 골라 소리를 듣고 실제 키보드나 화면의 키를 눌러 보세요. 타자기에서 엔터를 누르면 벨이 울려요.",
      "スイッチを選び、手元のキーボードか画面のキーを押してみましょう。タイプライターではEnterでベルが鳴ります。",
    ),
    steps: [
      t("Set the volume and compare the same keys across switches.", "음량을 맞추고 스위치를 바꿔 가며 같은 키를 눌러 보세요.", "音量を調整し、スイッチを替えながら同じキーを押します。"),
      t("Choose EN, KO or JA. For Korean or Japanese, focus the text box and use your device’s input method. Changing languages clears the test.", "EN, KO, JA 중 예문 언어를 고르세요. 한글·일본어는 입력란을 누르고 기기 자판으로 입력하세요. 언어를 바꾸면 기록이 초기화돼요.", "EN、KO、JAから例文を選びます。日本語や韓国語は入力欄を選び、端末の入力方式を使ってください。言語を替えると記録がリセットされます。"),
      t("Match the sentence to stop the clock, or type freely. Reset clears the text and counters.", "예문과 일치하면 시간이 멈춰요. 자유롭게 써도 됩니다. 초기화를 누르면 입력과 기록이 지워져요.", "例文と一致すると計測が止まります。自由入力もできます。リセットで入力内容と記録が消えます。"),
    ],
    faq: [
      { q: t("Are these recordings?", "실제 키보드를 녹음한 소리인가요?", "実機の録音ですか？"),
        a: t("Web Audio synthesizes the sounds locally. Once loaded, the tester works offline without audio downloads. Real keyboards vary with the case and keycaps.", "웹 오디오로 브라우저에서 합성한 소리예요. 페이지를 불러오면 음원 다운로드 없이 오프라인으로 작동해요. 실제 타건음은 하우징과 키캡에 따라 달라져요.", "Web Audioで合成した音です。読み込み後は音源のダウンロードなしでオフラインで動きます。実際の音はケースやキーキャップによって変わります。") },
      { q: t("How is speed measured?", "타자 속도는 어떻게 계산하나요?", "速度の計算方法は？"),
        a: t("After one second, CPM uses the characters left in the box, including spaces, per minute. WPM counts five characters as one word. One composed character can take several keystrokes.", "첫 1초가 지나면 공백을 포함해 입력란에 남은 글자 수를 분당 글자 수(CPM)로 환산해요. WPM은 5자를 한 단어로 봐요. 한 글자에 여러 타가 필요할 수 있어요.", "1秒後から空白を含む入力欄の文字数を1分あたりに換算します（CPM）。WPMは5文字を1語とします。1文字に複数回の打鍵が必要な場合があります。") },
      { q: t("Is my text saved?", "입력한 내용이 저장되나요?", "入力内容は保存されますか？"), a: PRIVATE },
    ],
  },
];

export function toolBySlug(slug: string): ToolMeta | undefined {
  return TOOLS.find(tool => tool.slug === slug);
}
