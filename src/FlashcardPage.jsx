import { useNavigate } from 'react-router-dom'
import './FlashcardPage.css'

const flashcards = [
  // ══════════════════════════════════════════
  // SATISH — PALING ATAS
  // ══════════════════════════════════════════
  {
    id: 'SAT1',
    category: 'Mandarin',
    categoryColor: '#ede9fe', categoryTextColor: '#5b21b6',
    icon: '🎓',
    title: 'Satish — 來！學華語 L1–L4',
    kartu: 220,
    level: 'L1 貴姓 · L2 早好 · L3 電影 · L4 多少錢 · 數字',
    route: '/game/satish-vocab',
  },
  {
    id: 'SAT2',
    category: 'Mandarin',
    categoryColor: '#ede9fe', categoryTextColor: '#5b21b6',
    icon: '🎓',
    title: 'Satish — 來！學華語 L7–L8',
    kartu: 256,
    level: 'L7 法文念得好聽 · L8 電視機書法畫家 · Grammar · Dialog',
    route: '/game/satish-vocab2',
  },
  {
    id: 'SAT3',
    category: 'Mandarin',
    categoryColor: '#fff7ed', categoryTextColor: '#c2410c',
    icon: '👨‍👩‍👧‍👦',
    title: 'Satish — 親屬稱謂 · 文化單元一',
    kartu: 111,
    level: '父系 · 母系 · 工作 · 正反問句 · 呢 · 課文',
    route: '/game/satish-kinship',
  },
  {
    id: 'CARS3',
    category: 'English',
    categoryColor: '#1a0a00', categoryTextColor: '#fbbf24',
    icon: '🏎️',
    title: 'Cars 3 — Vocabulary Part 1',
    kartu: 988,
    level: 'Racing · Feelings · Actions · Characters · Idioms · Film',
    route: '/game/cars3-vocab',
  },
  {
    id: 'CARS3B',
    category: 'English',
    categoryColor: '#1a0a00', categoryTextColor: '#f59e0b',
    icon: '🏎️',
    title: 'Cars 3 — Vocabulary Part 2',
    kartu: 885,
    level: 'Script Lines · Grammar · Phrases · Quotes · Analysis',
    route: '/game/cars3-vocab2',
  },
  {
    id: 'SAT4',
    category: 'English',
    categoryColor: '#f0fdf4', categoryTextColor: '#15803d',
    icon: '📖',
    title: 'Satish — English Vocabulary',
    kartu: 268,
    level: 'Apology · Occasions · Requests · Character · Time · Social · Mail',
    route: '/game/satish-english',
  },
  {
    id: 'SAT5',
    category: 'English',
    categoryColor: '#f0fdf4', categoryTextColor: '#15803d',
    icon: '📝',
    title: 'Satish — English Vocabulary 2',
    kartu: 90,
    level: 'Function Words · Food · Home · School · Clothing · Fun',
    route: '/game/satish-english2',
  },
  // ══════════════════════════════════════════
  // MANDARIN
  // ══════════════════════════════════════════
  {
    id: 'SEMPRO1',
    category: 'Skripsi',
    categoryColor: '#0f172a', categoryTextColor: '#a5b4fc',
    icon: '🎓',
    title: 'Seminar Proposal — Latihan Menjawab',
    kartu: 40,
    level: '40 Pertanyaan Penguji · 15 Konsep · ⚠️ Jangan Bilang · 💡 Kunci Jawaban',
    route: '/game/yanuar-sempro',
  },
  {
    id: 'SEMPRO2',
    category: 'Skripsi',
    categoryColor: '#0f172a', categoryTextColor: '#67e8f9',
    icon: '📚',
    title: 'Istilah Skripsi APD — Glossary',
    kartu: 79,
    level: 'CV · Tracking · Evaluasi · Data · Sistem · K3 · Statistik · Akademik',
    route: '/game/yanuar-istilah',
  },
  {
    id: 'SEMPRO3',
    category: 'Skripsi',
    categoryColor: '#0f172a', categoryTextColor: '#86efac',
    icon: '📖',
    title: 'Glosarium Skripsi — Bag. 1',
    kartu: 147,
    level: 'Akademik · Metodologi · CV · Evaluasi · Dataset · Peringatan · K3',
    route: '/game/yanuar-glosarium',
  },
  {
    id: 'SEMPRO4',
    category: 'Skripsi',
    categoryColor: '#0f172a', categoryTextColor: '#fde68a',
    icon: '📗',
    title: 'Glosarium Skripsi — Bag. 2',
    kartu: 146,
    level: 'Bimbingan · Kualitas · Literatur · Statistik · Teknis · Manajemen',
    route: '/game/yanuar-glosarium2',
  },
  {
    id: 'SEMPRO5',
    category: 'Skripsi',
    categoryColor: '#0f172a', categoryTextColor: '#fdba74',
    icon: '📘',
    title: 'Glosarium Skripsi — Bag. 3',
    kartu: 326,
    level: 'Riset · Sistem · K3 · CV · Warning · Literatur · Data · Training · Notif · Match · Metrik · Etika',
    route: '/game/yanuar-glosarium3',
  },
  {
    id: 'ASE1',
    category: 'English',
    categoryColor: '#fef3e2', categoryTextColor: '#b45309',
    icon: '🍕',
    title: 'Artisan Slice HCI — English',
    kartu: 60,
    level: 'Principles · Deliverables · Process · Tools · Rubric',
    route: '/game/artisan-slice-en',
  },
  {
    id: 'LDD1',
    category: 'Mandarin',
    categoryColor: '#2a1a3e', categoryTextColor: '#a855f7',
    icon: '⚔️',
    title: '林動 · 荒宮 Drama — 大主宰',
    kartu: 100,
    level: '中文 ↔ Indonesia · Pertarungan · Misi · Dialog',
    route: '/game/lin-dong-drama',
  },
  {
    id: 'PFYT1',
    category: 'Music',
    categoryColor: '#ecfeff', categoryTextColor: '#0891b2',
    icon: '🎵',
    title: '平凡的一天 — 毛不易',
    kartu: 25,
    level: 'Hafal baris per baris · Lirik ↔ Pinyin',
    route: '/game/ping-fan-yi-tian',
  },
  {
    id: 'ASZ1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🍕',
    title: 'Artisan Slice HCI — 中文',
    kartu: 60,
    level: '設計法則 · 產出成果 · 流程 · 工具 · 評分',
    route: '/game/artisan-slice-zh',
  },
  {
    id: 'LLMT1',
    category: 'Mandarin',
    categoryColor: '#ecfeff', categoryTextColor: '#0891b2',
    icon: '📚',
    title: '來！學華語 — 教師手冊',
    kartu: 181,
    level: '🎓 Pedagogi · 🔤 Linguistik · 📐 Grammar · ⚠️ Kesalahan Umum · 🏮 Budaya',
    route: '/game/llm-teacher',
  },
  {
    id: 'LLMWB1',
    category: 'Mandarin',
    categoryColor: '#f0fdf4', categoryTextColor: '#15803d',
    icon: '📝',
    title: '來！學華語 — 作業本第一冊',
    kartu: 345,
    level: '🖊️ 162 Karakter · 🔤 101 Kosakata · 💬 82 Kalimat · L1–L10',
    route: '/game/llm-workbook',
  },
  {
    id: 'LLM1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '📖',
    title: '來！學華語 — 全冊 726 Kosakata',
    kartu: 726,
    level: 'L1–L10 · Angka · Hari · Bulan · Negara · Grammar',
    route: '/game/llm-vocab',
  },
  {
    id: 'BPF1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🔤',
    title: '注音符號 Bopomofo — 42 Kartu',
    kartu: 42,
    level: '21 Konsonan · 16 Vokal · 5 Nada · Keyboard Taiwan',
    route: '/game/bopomofo',
  },
  {
    id: 'ARQ1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🎤',
    title: '安睿祺 自我介紹 — Per Kata',
    kartu: 31,
    level: 'Sapaan · Identitas · Karya · Kata Kerja · Kata Hubung',
    route: '/game/anruiqi-intro-kalimat',
  },
  {
    id: 'MC1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '📗',
    title: '時代華語 Tradisional Chinese',
    kartu: 9,
    level: 'BAB 1–9 · A1',
    route: '/lessons',
  },
  {
    id: 'INTACT1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🀄',
    title: 'Flashcard Mandarin INTACT',
    kartu: 642,
    level: 'Intermediate · 10 Bab',
    route: '/game/flashcard-mandarin',
  },
  {
    id: 'MC10',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🏥',
    title: 'L10 — 看醫生 (Ke Dokter)',
    kartu: 45,
    level: '生詞 · 語法 · 句型 · Pertemuan 10',
    route: '/game/mandarin-l10',
  },
  {
    id: 'MC11',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🔮',
    title: 'L11 — 以前 經驗 奇怪',
    kartu: 122,
    level: 'Vocab · Kalimat · Dialog · Soal',
    route: '/game/mandarin-l11',
  },
  {
    id: 'MC12',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🗣️',
    title: 'L12 — 排隊 聲音 距離 就',
    kartu: 79,
    level: 'Vocab · Kalimat · Dialog · Soal',
    route: '/game/mandarin-l12',
  },
  {
    id: 'ML13',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🏛️',
    title: 'L13 — V一V · 馬上 · 歷史 · 世界',
    kartu: 63,
    level: 'Vocab · Tata Bahasa · Kalimat · Dialog',
    route: '/game/mandarin-l13',
  },
  {
    id: 'TWU1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🎓',
    title: '台灣大學生 — University Life in Taiwan',
    kartu: 56,
    level: 'Jurusan · Orang Tua · Gap Year · Kehidupan',
    route: '/game/taiwan-university',
  },
  {
    id: 'SLC1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🏫',
    title: '沈老師的課 — 設計研究方法',
    kartu: 55,
    level: 'Kelas · Tesis · Administrasi · Nasihat',
    route: '/game/shen-laoshi-class',
  },
  {
    id: 'SLPK1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '📝',
    title: '沈老師的課 — Per Kalimat',
    kartu: 55,
    level: 'Dialog Lengkap Per Kalimat',
    route: '/game/shen-laoshi-per-kalimat',
  },
  {
    id: 'SLVB1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🈳',
    title: '沈老師的課 — Kosakata Per Kata',
    kartu: 55,
    level: 'Vocab · HCI · Desain',
    route: '/game/shen-laoshi-vocab',
  },
  {
    id: 'CVS1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🏪',
    title: '便利商店 — Percakapan Kasir Taiwan',
    kartu: 21,
    level: 'Kasir Tanya · Kamu Jawab · 7-Eleven',
    route: '/game/convenience-store',
  },
  {
    id: 'HQ1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🏮',
    title: '華僑對話 — Tionghoa Indonesia',
    kartu: 17,
    level: 'Identitas · Asal Usul · Hakka · Chaozhou',
    route: '/game/huaqiao-indonesia',
  },
  {
    id: 'BC1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🗣️',
    title: '要怎麼說 — Percakapan Sehari-hari',
    kartu: 9,
    level: '情緒 · 認錯 · 機會 · Minta Maaf ke Bos',
    route: '/game/mandarin-boscard',
  },
  {
    id: 'LSA1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🏔️',
    title: '拉薩對話 — Percakapan di Lhasa',
    kartu: 30,
    level: 'Perkenalan · Bahasa · Kota · Harga',
    route: '/game/lhasa-conversation',
  },
  {
    id: 'MADV1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '📝',
    title: 'Kata Keterangan — 3 Bahasa',
    kartu: 30,
    level: '中文 · Indonesia · English',
    route: '/game/mandarin-adverbs',
  },
  {
    id: 'MEI1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🈲',
    title: '沒 Phrases & Kosakata',
    kartu: 131,
    level: '沒有 · 沒問題 · negation phrases',
    route: '/game/mandarin-mei-vocab',
  },
  {
    id: 'AYI1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '😂',
    title: '阿姨！· Video Viral',
    kartu: 51,
    level: 'Vocab · Kalimat · Video Seru',
    route: '/game/ayi-video',
  },
  {
    id: 'WM1',
    category: 'Mandarin',
    categoryColor: '#fef3e2', categoryTextColor: '#92400e',
    icon: '🛵',
    title: '外賣員 · Video Sosial',
    kartu: 50,
    level: 'Vocab · Kalimat · Empati',
    route: '/game/waimai-video',
  },
  {
    id: 'YSI1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🙋',
    title: 'Yanuar 的自我介紹',
    kartu: 40,
    level: 'Perkenalan · Vocab · Dialog',
    route: '/game/yanuar-self-intro',
  },
  {
    id: 'ARQS1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '🎤',
    title: '安睿祺 —簡報練習',
    kartu: 50,
    level: 'Vocab · Dialog · Presentasi',
    route: '/game/anruiqi-self-intro',
  },
  {
    id: 'ARQV1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '📋',
    title: '安睿祺 — Vocab Per Kata',
    kartu: 50,
    level: 'Kata per Kata · Presentasi',
    route: '/game/anruiqi-vocab',
  },
  {
    id: 'DMN1',
    category: 'Music',
    categoryColor: '#fdf2f8', categoryTextColor: '#a21caf',
    icon: '🎵',
    title: '对面的女孩看过来 — Hafal Pinyin',
    kartu: 20,
    level: '任賢齊 Richie Jen · 20 baris',
    route: '/game/duimian-nvhai',
  },
  {
    id: 'WYCYY1',
    category: 'Music',
    categoryColor: '#f3e8ff', categoryTextColor: '#6d28d9',
    icon: '🎵',
    title: '我越挫越勇 — 張惠妹 A-Mei',
    kartu: 25,
    level: '詞: 小蟲 · Lirik + Terjemahan',
    route: '/game/wo-yue-cuo-yue-yong',
  },
  {
    id: 'WSSZDL1',
    category: 'Music',
    categoryColor: '#fdf2f8', categoryTextColor: '#a21caf',
    icon: '🎵',
    title: '我是真的真的真的很愛你',
    kartu: 32,
    level: 'Jerry Yan · 言承旭 · Lyrics + Translation',
    route: '/game/wo-shi-zhen-de',
  },
  {
    id: 'MATLAB1',
    category: 'Mandarin',
    categoryColor: '#fce7f3', categoryTextColor: '#9d174d',
    icon: '💻',
    title: 'MATLAB Image Filter — Flashcard',
    kartu: 28,
    level: 'INIT · FILTER · EDGE · Kode → Fungsi',
    route: '/game/matlab-filter',
  },
  {
    id: 'KP1',
    category: 'Grammar',
    categoryColor: '#fef9c3', categoryTextColor: '#854d0e',
    icon: '🔗',
    title: 'Kata Penghubung — Mandarin & English',
    kartu: 50,
    level: '但是 · 因為 · however · although…',
    route: '/game/kata-penghubung',
  },

  // ══════════════════════════════════════════
  // ENGLISH
  // ══════════════════════════════════════════
  {
    id: 'EP1',
    category: 'English',
    categoryColor: '#d1fae5', categoryTextColor: '#065f46',
    icon: '💬',
    title: 'English Phrases — Greetings to Prohibit',
    kartu: 403,
    level: '🇬🇧→🇮🇩 / 🇮🇩→🇬🇧 · 9 Kategori',
    route: '/game/english-phrases',
  },
  {
    id: 'SE1',
    category: 'English',
    categoryColor: '#e0f2fe', categoryTextColor: '#075985',
    icon: '✈️',
    title: 'Survival English — Taiwan Internship',
    kartu: 100,
    level: 'Kenalan · Dosen · Admin · Bandara · Darurat',
    route: '/game/survival-english',
  },
  {
    id: 'SS1',
    category: 'English',
    categoryColor: '#e0f2fe', categoryTextColor: '#075985',
    icon: '💬',
    title: 'Sentence Starters — Academic English',
    kartu: 100,
    level: 'Meminta · Bertanya · Klarifikasi · Konfirmasi',
    route: '/game/sentence-starters',
  },
  {
    id: 'PP1',
    category: 'English',
    categoryColor: '#e0f2fe', categoryTextColor: '#075985',
    icon: '🎩',
    title: 'Polite Phrases — Formal English',
    kartu: 100,
    level: 'Meminta · Izin · Klarifikasi · Maaf · Penutup',
    route: '/game/polite-phrases',
  },
  {
    id: 'PROF1',
    category: 'English',
    categoryColor: '#fef3e2', categoryTextColor: '#92400e',
    icon: '🎓',
    title: 'Professor Phrases — 20 Pola Wajib',
    kartu: 20,
    level: '🔥 5 Wajib · Could you · May I · I would like to',
    route: '/game/professor-phrases',
  },
  {
    id: 'PE1',
    category: 'English',
    categoryColor: '#f3e8ff', categoryTextColor: '#6d28d9',
    icon: '🎓',
    title: 'Polite English — Prof. Shen',
    kartu: 50,
    level: 'Desain · Jurnal · Ujian · Dana · Kontak',
    route: '/game/polite-english',
  },
  {
    id: 'SLE1',
    category: 'English',
    categoryColor: '#e0f2fe', categoryTextColor: '#075985',
    icon: '🏫',
    title: 'Prof. Shen\'s Class — English Session',
    kartu: 55,
    level: 'Academic · Research · Design',
    route: '/game/shen-laoshi-english',
  },
  {
    id: 'CS1',
    category: 'English',
    categoryColor: '#e0f2fe', categoryTextColor: '#075985',
    icon: '🎤',
    title: 'Communication Skills — 7 Videos',
    kartu: 90,
    level: 'P1 BLUF · P2 3-2-1 · P3 Networking',
    route: '/game/communication-skills',
  },
  {
    id: 'BLUF1',
    category: 'English',
    categoryColor: '#e0f2fe', categoryTextColor: '#075985',
    icon: '🎯',
    title: 'Bottom Line Up Front (BLUF)',
    kartu: 40,
    level: 'Konsep · Contoh · Tips · Komunikasi Kerja',
    route: '/game/bluf-communication',
  },
  {
    id: 'DM1',
    category: 'English',
    categoryColor: '#e0f2fe', categoryTextColor: '#075985',
    icon: '💬',
    title: 'Discourse Markers — Kata Penghubung',
    kartu: 50,
    level: 'Well · Actually · However · Besides · Though',
    route: '/game/discourse-markers',
  },
  {
    id: 'T50',
    category: 'English',
    categoryColor: '#e0f2fe', categoryTextColor: '#075985',
    icon: '🔤',
    title: 'Top 50 Most Used English Words',
    kartu: 50,
    level: 'the · to · you · and · for · your · we',
    route: '/game/top50-words',
  },
  {
    id: 'ES1',
    category: 'English',
    categoryColor: '#e0f2fe', categoryTextColor: '#075985',
    icon: '📚',
    title: 'English Stories — 3 Cerita Kehidupan',
    kartu: 59,
    level: 'Millie Belajar · Leila Pindah · John & Istri',
    route: '/game/english-stories',
  },
  {
    id: 'YPS1',
    category: 'English',
    categoryColor: '#e0f2fe', categoryTextColor: '#075985',
    icon: '🎓',
    title: 'Yanuar × Prof. Shen — Emotion-Aware',
    kartu: 22,
    level: 'HCI · ML · Image Processing · Dialog Akademik',
    route: '/game/yanuar-prof-shen',
  },
  {
    id: 'NFU1',
    category: 'English',
    categoryColor: '#e0f2fe', categoryTextColor: '#075985',
    icon: '📱',
    title: 'NFU Internship Group Chat',
    kartu: 53,
    level: 'Aug 6–13, 2026 · Real Messages',
    route: '/game/nfu-group-chat',
  },
  {
    id: 'JI1',
    category: 'English',
    categoryColor: '#d1fae5', categoryTextColor: '#065f46',
    icon: '💼',
    title: 'Job Interview — ABC Controls',
    kartu: 92,
    level: 'Interviewer · Interviewee · Vocab',
    route: '/game/job-interview',
  },

  // ══════════════════════════════════════════
  // TOEIC / TOEFL
  // ══════════════════════════════════════════
  {
    id: 2,
    category: 'TOEIC',
    categoryColor: '#dbeafe', categoryTextColor: '#1e40af',
    icon: '📖',
    title: 'Flashcard TOEIC Vocabulary',
    kartu: 235,
    level: 'B1–B2',
    route: '/game/toeic-vocabulary',
  },
  {
    id: 'TL1',
    category: 'TOEIC',
    categoryColor: '#dbeafe', categoryTextColor: '#1d4ed8',
    icon: '🎧',
    title: 'TOEIC Listening — Part 1–4',
    kartu: 170,
    level: 'Sentences · Vocabulary · Full Script',
    route: '/game/toeic-listening',
  },
  {
    id: 10,
    category: 'TOEIC',
    categoryColor: '#e0e7ff', categoryTextColor: '#3730a3',
    icon: '📘',
    title: 'TOEIC Test 06 Vocabulary',
    kartu: 116,
    level: 'Verbs · Nouns · Adj · Adv · Phrases',
    route: '/game/toeic-test06-vocab',
  },
  {
    id: 6,
    category: 'TOEIC',
    categoryColor: '#dbeafe', categoryTextColor: '#1e40af',
    icon: '🔤',
    title: 'TOEIC Verb V1/V2/V3/Ving',
    kartu: 92,
    level: 'Guess verb forms · TOEIC 101–200',
    route: '/game/toeic-verb-guess',
  },
  {
    id: 4,
    category: 'TOEIC',
    categoryColor: '#e0e7ff', categoryTextColor: '#3730a3',
    icon: '📝',
    title: 'TOEIC Reading Test',
    kartu: 100,
    level: 'Part 5 · 6 · 7',
    route: '/toeic-test',
  },
  {
    id: 9,
    category: 'TOEFL',
    categoryColor: '#d1fae5', categoryTextColor: '#065f46',
    icon: '🎓',
    title: 'TOEFL iBT Simulation',
    kartu: 70,
    level: 'Listening + Reading · 2 Hours',
    route: '/game/toefl-test',
  },

  // ══════════════════════════════════════════
  // GRAMMAR / LAINNYA
  // ══════════════════════════════════════════
  {
    id: 7,
    category: 'Grammar',
    categoryColor: '#fef9c3', categoryTextColor: '#854d0e',
    icon: '📋',
    title: 'Pola Verb TOEIC/TOEFL',
    kartu: 8,
    level: 'Beginner · V1 V2 V3 Ving',
    route: '/game/toeic-verb-pattern',
  },
  {
    id: 'POM1',
    category: 'English',
    categoryColor: '#fef3e2', categoryTextColor: '#92400e',
    icon: '📖',
    title: 'The Psychology of Money',
    kartu: 35,
    level: 'Morgan Housel · Quotes & Lessons',
    route: '/game/psychology-of-money',
  },
  {
    id: 'POM2',
    category: 'English',
    categoryColor: '#fef3e2', categoryTextColor: '#92400e',
    icon: '📜',
    title: "PoM — Intro + Ch.1: No One's Crazy",
    kartu: 87,
    level: '62 Sentences · 25 Vocab · Terjemahan',
    route: '/game/pom-chapter1',
  },
  {
    id: 3,
    category: 'Audio',
    categoryColor: '#f3e8ff', categoryTextColor: '#6b21a8',
    icon: '🎙️',
    title: 'Voice Record Mandarin',
    kartu: 3,
    level: 'Recording',
    route: '/voice',
  },
  {
    id: 5,
    category: 'Personal',
    categoryColor: '#f3f4f6', categoryTextColor: '#374151',
    icon: '🗂️',
    title: 'My Flashcards',
    kartu: 0,
    level: 'Custom · Self-study',
    route: '/my-flashcards',
  },
]

// ── Card ──────────────────────────────────────────────────────────────────────
function FlashcardCard({ card }) {
  const navigate = useNavigate()
  return (
    <div className="card">
      <div className="card-header">
        <span className="badge" style={{ backgroundColor: card.categoryColor, color: card.categoryTextColor }}>
          {card.category}
        </span>
        <button className="menu-btn" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div className="card-icon">{card.icon}</div>
      <div>
        <h2 className="card-title">{card.title}</h2>
        <p className="card-meta">{card.kartu} {card.id === 'MC1' ? 'Lessons' : card.id === 5 ? 'Cards saved' : card.id === 9 ? 'Questions' : 'Cards'} &bull; {card.level}</p>
      </div>
      <button className="belajar-btn" onClick={() => navigate(card.route)}>
        Start Learning →
      </button>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function FlashcardPage() {
  const navigate = useNavigate()
  return (
    <div className="page">
      <div className="watermark" aria-hidden="true">
        <span className="wm wm-1">華語文能力測驗</span>
        <span className="wm wm-2">托福</span>
        <span className="wm wm-3">TOCFL</span>
        <span className="wm wm-4">語言學習</span>
        <span className="wm wm-5">TOEFL</span>
        <span className="wm wm-6">詞彙練習</span>
        <span className="wm wm-7">華語文能力測驗</span>
        <span className="wm wm-8">托福考試</span>
        <span className="wm wm-9">TOCFL</span>
        <span className="wm wm-10">語言能力</span>
      </div>

      <div className="page-header">
        <h1 className="page-title">Flashcard Kosakata</h1>
        <p className="page-subtitle">Choose your study material for today</p>
      </div>

      <div className="grid">
        {flashcards.map((card) => (
          <FlashcardCard key={card.id} card={card} />
        ))}
      </div>

      <div className="coming-soon-section">
        <div className="coming-soon-header">
          <span className="coming-soon-label">🚀 Coming Soon</span>
        </div>
        <div className="coming-soon-grid">
          <div className="coming-soon-card">
            <div className="cs-icon">🔒</div>
            <div className="cs-info">
              <div className="cs-title">Something is coming...</div>
              <div className="cs-meta">New content is being prepared</div>
            </div>
            <span className="cs-badge">Coming Soon</span>
          </div>
          <div className="coming-soon-card">
            <div className="cs-icon">🔒</div>
            <div className="cs-info">
              <div className="cs-title">A surprise for you</div>
              <div className="cs-meta">Stay tuned for the next update</div>
            </div>
            <span className="cs-badge">Coming Soon</span>
          </div>
          <div className="coming-soon-card">
            <div className="cs-icon">🔒</div>
            <div className="cs-info">
              <div className="cs-title">Still a secret...</div>
              <div className="cs-meta">We can't tell you just yet</div>
            </div>
            <span className="cs-badge">Coming Soon</span>
          </div>
        </div>
      </div>

      <div className="feedback-footer">
        <p className="feedback-footer-text">Have suggestions or found an issue?</p>
        <button className="feedback-footer-btn" onClick={() => navigate('/feedback')}>
          📬 Send Feedback
        </button>
      </div>
    </div>
  )
}
