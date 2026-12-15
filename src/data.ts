// ─────────────────────────────────────────────────────────────
//  ALL CONTENT LIVES HERE. To update the site later, edit this file only.
//  Search for "UPDATE LATER" to find the slots that need his files.
// ─────────────────────────────────────────────────────────────
export type L = { en: string; ja: string };
export type Lang = "en" | "ja";

export const profile = {
  name: "Pathange Hema Naga Sudarshan",
  short: "Sudarshan",
  ja: "スダルシャン",
  email: "sudarshanphn2005@gmail.com",
  // phone: kept off the public site at his request. Add it back here and re-add the Contact row in App.tsx if that changes.
  github: "https://github.com/Sudarshanphn",
  linkedin: "https://www.linkedin.com/in/hema-naga-sudarshan-pathange-b7a449291/",
  location: { en: "Vijayawada, Andhra Pradesh, India", ja: "インド・アーンドラ・プラデーシュ州" },
  // Portrait lives at public/photo.jpg. If it is missing, the site shows a monogram instead.
  photo: "/photo.jpg" as string | null,
  resumeEN: "/resume/Sudarshan_Resume_EN.pdf", // UPDATE LATER: drop the PDF in /public/resume
  resumeJP: "/resume/Sudarshan_Rirekisho_JP.pdf", // UPDATE LATER
  roles: [
    { en: "AI / ML Engineer", ja: "AI・機械学習エンジニア" },
    { en: "Software Engineer", ja: "ソフトウェアエンジニア" },
    { en: "Data Engineer", ja: "データエンジニア" },
    { en: "Generative AI Developer", ja: "生成AI開発者" },
  ] as L[],
};

export const japan = {
  n5: { exam: "NAT-TEST N5", date: { en: "16 Aug 2026", ja: "2026年8月16日" }, passed: true }, // confirm score before showing it
  n4: { exam: "NAT-TEST N4", dateISO: "2027-01-24", date: { en: "24 Jan 2027", ja: "2027年1月24日" } },
  n3Goal: { en: "N3 before graduation", ja: "卒業までにN3" },
};

export const stats = [
  { v: "7.68", l: { en: "CGPA / 10", ja: "CGPA / 10" } },
  { v: "5", l: { en: "Certifications", ja: "資格・認定" } },
  { v: "5", l: { en: "Projects shipped", ja: "プロジェクト" } },
  { v: "N5→N4", l: { en: "Japanese, in progress", ja: "日本語 学習中" } },
] as { v: string; l: L }[];

export const projects = [
  {
    id: "lora",
    cat: "ai",
    year: "2026",
    title: { en: "LoRA Compression for Efficient LLMs", ja: "LoRAによる大規模言語モデルの軽量化" },
    tag: { en: "Generative AI · Efficient AI", ja: "生成AI・効率化" },
    blurb: {
      en: "A reproducible pipeline that fine-tunes a language model with LoRA, then physically shrinks the adapters with structured pruning, so the model gets smaller and faster without losing task accuracy.",
      ja: "LoRAで言語モデルをファインチューニングし、構造化プルーニングでアダプタを実際に縮小。精度を保ちながら軽量化するパイプラインです。",
    },
    points: [
      { en: "Three pruning methods: magnitude, gradient and a combined A×B importance score", ja: "3種類のプルーニング：マグニチュード、勾配、A×B複合重要度" },
      { en: "Light / medium / aggressive sparsity configs (20–70%)", ja: "軽・中・強の3段階スパース設定（20〜70%）" },
      { en: "Tracks accuracy, F1, latency, memory and compression ratio", ja: "精度・F1・遅延・メモリ・圧縮率を計測" },
      { en: "Pytest unit tests and YAML-driven experiments", ja: "Pytestによるテストと、YAML駆動の実験設定" },
    ] as L[],
    stack: ["Python", "PyTorch", "Hugging Face", "LoRA / PEFT", "Unsloth", "Pytest"],
    repo: "https://github.com/Sudarshanphn/LoRA-Compression",
    demo: null as string | null, // UPDATE LATER if a demo/notebook is published
  },
  {
    id: "anomaly",
    cat: "ai",
    year: "2026",
    title: { en: "Video Anomaly Detection (research in progress)", ja: "動画異常検知（研究進行中）" },
    tag: { en: "Computer Vision · Research", ja: "コンピュータビジョン・研究" },
    blurb: {
      en: "A lightweight, real-time anomaly detector for surveillance video, built for resource-constrained devices. It learns only normal motion on UCSD Ped2 and flags what deviates.",
      ja: "計算資源が限られた環境向けの、軽量なリアルタイム動画異常検知。UCSD Ped2で正常な動きのみを学習し、逸脱を検出します。",
    },
    points: [
      { en: "MOG2 background subtraction plus Farneback optical flow", ja: "MOG2背景差分とFarnebackオプティカルフロー" },
      { en: "5 motion features per frame feeding a One-Class SVM and an autoencoder", ja: "フレームごとに5つの動き特徴量を抽出し、One-Class SVMとオートエンコーダに入力" },
      { en: "Weighted hybrid scoring with temporal smoothing to cut false alarms", ja: "重み付きハイブリッドスコアと時間平滑化で誤検知を削減" },
      { en: "Evaluated with F1, precision, recall and ROC-AUC", ja: "F1・適合率・再現率・ROC-AUCで評価" },
    ] as L[],
    stack: ["Python", "OpenCV", "scikit-learn", "PyTorch"],
    repo: "https://github.com/Sudarshanphn/Resource-Constrained-Video-Anomaly-Detection-using-Motion-Based-Hybrid-Learning-",
    demo: null as string | null,
  },
  {
    id: "safety",
    cat: "ai",
    year: "2025",
    title: { en: "Women Safety Prediction System", ja: "女性安全予測システム" },
    tag: { en: "Machine Learning · Web App", ja: "機械学習・Webアプリ" },
    blurb: {
      en: "Predicts a 0–100% safety score for routes in Vijayawada from time of day, distance, population, streetlights and nearby police stations, then suggests a safer alternate route on a live map.",
      ja: "時間帯・距離・人口密度・街灯・近隣の警察署などから、ビジャヤワーダの経路の安全度（0〜100%）を予測し、地図上に安全な代替ルートを提案します。",
    },
    points: [
      { en: "Compared Random Forest, SVM and Logistic Regression; shipped the best model", ja: "ランダムフォレスト・SVM・ロジスティック回帰を比較し、最良モデルを採用" },
      { en: "Safe / Moderate / Unsafe classification with time-based safety tips", ja: "安全・注意・危険の分類と、時間帯別の安全アドバイス" },
      { en: "Interactive Folium map with routes and police stations", ja: "Foliumによる経路・警察署のインタラクティブ地図" },
    ] as L[],
    stack: ["Python", "scikit-learn", "Streamlit", "Folium", "Geopy"],
    repo: "https://github.com/Sudarshanphn/Women-Safety-Prediction-ML-Model",
    demo: null as string | null,
  },
  {
    id: "health",
    cat: "web",
    year: "2025",
    title: { en: "HealthTrack – Healthcare Management", ja: "HealthTrack 医療予約・健康管理システム" },
    tag: { en: "Full-Stack Web", ja: "フルスタックWeb" },
    blurb: {
      en: "A web platform where patients and doctors manage appointments, medical records, prescriptions and medication reminders, with separate dashboards for each role.",
      ja: "患者と医師が予約・診療記録・処方・服薬リマインダーを管理できるWebシステム。役割ごとに専用ダッシュボードを用意しました。",
    },
    points: [
      { en: "Registration, login and role-based patient and doctor dashboards", ja: "登録・ログインと、患者／医師別のダッシュボード" },
      { en: "Appointment booking, doctor consultation and telemedicine pages", ja: "予約、医師相談、遠隔診療ページ" },
      { en: "Medication tracking, health goals and records, backed by a MySQL schema", ja: "服薬管理・健康目標・診療記録（MySQLスキーマ）" },
    ] as L[],
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    repo: "https://github.com/Sudarshanphn/Healthtrack-",
    demo: null as string | null,
  },
  {
    id: "spam",
    cat: "web",
    year: "2025",
    title: { en: "Inbox Spam Detector", ja: "メールスパム判定システム" },
    tag: { en: "NLP · Web App", ja: "自然言語処理・Webアプリ" },
    blurb: {
      en: "Paste an email and it answers spam or ham. Text is cleaned and stemmed, turned into TF-IDF features, and scored by a trained classifier served through a Flask API.",
      ja: "メール本文を貼り付けると、スパムか正常かを判定します。前処理とステミングの後、TF-IDFで特徴量化し、学習済み分類器がFlask API経由で判定します。",
    },
    points: [
      { en: "TF-IDF vectoriser and model saved as artefacts, so the API starts without retraining", ja: "TF-IDFベクトライザとモデルを保存し、再学習なしでAPIを起動" },
      { en: "Flask /predict endpoint returning JSON, with a plain web UI", ja: "JSONを返すFlaskの/predictエンドポイントとシンプルなWeb UI" },
      { en: "Graceful handling of missing models and bad input", ja: "モデル欠損や不正な入力にも安全に対応" },
    ] as L[],
    stack: ["Python", "scikit-learn", "NLTK", "Flask", "TF-IDF"],
    repo: "https://github.com/Sudarshanphn/Spam_Detection_For_Inbox",
    demo: null as string | null,
  },
];

// Set hidden:false once details are confirmed
export const research = [
  {
    hidden: false,
    status: { en: "In progress", ja: "進行中" },
    title: { en: "Resource-Constrained Video Anomaly Detection using Motion-Based Hybrid Learning", ja: "動きベースのハイブリッド学習による省リソース動画異常検知" },
    body: {
      en: "Co-authored research on lightweight anomaly detection for surveillance video. Responsible for data preprocessing, experiments and evaluation.",
      ja: "監視動画向けの軽量な異常検知に関する共同研究。データ前処理・実験・評価を担当。",
    },
  },
  {
    // UPDATE LATER: confirm his exact role and the paper title with the co-authors
    hidden: false,
    status: { en: "In progress · team research", ja: "進行中・チーム研究" },
    title: { en: "Alzheimer's detection and dementia-severity estimation from brain MRI", ja: "脳MRIによるアルツハイマー病の検出と認知症重症度の推定" },
    body: {
      en: "University research project (UROP) with a hybrid ANN and fuzzy-logic approach, carried out by a three-member student team under faculty supervision.",
      ja: "ANNとファジー論理のハイブリッド手法を用いた大学の研究プロジェクト（UROP）。教員の指導のもと、学生3名のチームで取り組んでいます。",
    },
  },
];

export const experience = [
  {
    when: { en: "Jun – Aug 2025", ja: "2025年6月〜8月" },
    role: { en: "Pentaho Data Integration (PDI) Intern", ja: "Pentaho Data Integration（PDI）インターン" },
    org: "SRM University AP",
    points: [
      { en: "Built and optimised ETL pipelines: extraction, transformation and loading on real datasets", ja: "実データを用いたETLパイプライン（抽出・変換・ロード）の構築と最適化" },
      { en: "Cleaned data, wrote SQL, scheduled workflows and handled business-analytics tasks", ja: "データクレンジング、SQL作成、ワークフローのスケジューリング、業務分析" },
      { en: "Learned data-warehousing and data-modelling fundamentals", ja: "データウェアハウスとデータモデリングの基礎を習得" },
    ] as L[],
  },
];

export const education = [
  { when: "2023 – 2027", title: { en: "B.Tech, Computer Science & Engineering (AI/ML)", ja: "工学士 コンピュータサイエンス（AI・機械学習）" }, org: "SRM University AP", score: "CGPA 7.68 / 10" },
  { when: "2021 – 2023", title: { en: "MPC (Mathematics, Physics, Chemistry)", ja: "数学・物理・化学専攻" }, org: "Sri Bhavishya Junior College", score: "86%" },
  { when: "2021", title: { en: "SSC (CBSE)", ja: "中学校修了（CBSE）" }, org: "St. John's EM School, Vijayawada", score: "98.6%" },
];

// UPDATE LATER: set file to "/certs/xxx.pdf" after dropping each PDF in /public/certs
export const certs = [
  { name: "Oracle Agentic AI Certified Foundations Associate", when: "Aug 2026", org: "Oracle", id: "103517405AAI26OFA", url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=86CBC8DBA8C5D4F3C2F8F922E80FDDCAA34518475E9DF945FD11216357C53605", file: null as string | null },
  { name: "AWS Certified Cloud Practitioner", when: "Jul 2026", org: "Amazon Web Services", id: "6a51928db77444259ce1679ae23aeb3c", url: "https://aws.amazon.com/verification", file: null as string | null },
  { name: "Oracle Certified Professional: Java SE 17 Developer", when: "Feb 2026", org: "Oracle", id: "103354668OCPJSE17", url: null as string | null, file: null as string | null },
  { name: "Pentaho Data Integration Fundamentals (PDI1000S)", when: "Aug 2025", org: "Pentaho", id: "", url: null as string | null, file: null as string | null },
  { name: "Pentaho Business Analytics (PDI1007S)", when: "Aug 2025", org: "Pentaho", id: "", url: null as string | null, file: null as string | null },
  { name: "Google Cloud Skill Badges: Vertex AI Prompt Design, Gemini Multimodal RAG", when: "2025", org: "Google Cloud", id: "", url: null as string | null, file: null as string | null },
];

export const skills: { group: L; items: string[] }[] = [
  { group: { en: "AI / Machine Learning", ja: "AI・機械学習" }, items: ["PyTorch", "Hugging Face Transformers", "LoRA / PEFT", "scikit-learn", "OpenCV", "Pandas", "NumPy", "Vertex AI", "Gemini RAG"] },
  { group: { en: "Languages", ja: "プログラミング言語" }, items: ["Python", "Java (SE 17)", "C", "C++", "SQL", "JavaScript", "PHP"] },
  { group: { en: "Data & Cloud", ja: "データ・クラウド" }, items: ["AWS", "Google Cloud", "Pentaho PDI (ETL)", "MySQL", "MongoDB"] },
  { group: { en: "Web & Tools", ja: "Web・ツール" }, items: ["React", "HTML / CSS", "Streamlit", "Git & GitHub", "Jupyter / Colab", "Pytest"] },
  { group: { en: "Languages spoken", ja: "話せる言語" }, items: ["English", "Telugu", "Hindi", "Marathi", "日本語 (N5)"] },
];
