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
];

export function toolBySlug(slug: string): ToolMeta | undefined {
  return TOOLS.find(tool => tool.slug === slug);
}
