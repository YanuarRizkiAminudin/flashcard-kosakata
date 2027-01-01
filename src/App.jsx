import { Routes, Route } from 'react-router-dom'
import FlashcardPage from './FlashcardPage'
import GamePage from './GamePage'
import VoicePage from './VoicePage'
import ToeicTestPage from './ToeicTestPage'
import LessonPage from './LessonPage'
import LessonListPage from './LessonListPage'
import FeedbackPage from './FeedbackPage'
import MyFlashcardPage from './MyFlashcardPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<FlashcardPage />} />
      <Route path="/game/flashcard-mandarin" element={<GamePage file="flashcard_lengkap_intact/flashcard_lengkap_intact.html" title="Flashcard Mandarin INTACT" />} />
      <Route path="/game/toeic-vocabulary" element={<GamePage file="flashcard_lengkap_intact/toeic_vocabulary_flashcard.html" title="TOEIC Vocabulary" />} />
      <Route path="/game/toeic-verb-guess" element={<GamePage file="flashcard_lengkap_intact/toeic_verb_guess.html" title="TOEIC Verb V1/V2/V3/Ving" />} />
      <Route path="/game/toeic-verb-pattern" element={<GamePage file="flashcard_lengkap_intact/toeic_verb_pattern.html" title="Pola Verb TOEIC/TOEFL" />} />
      <Route path="/game/wo-shi-zhen-de" element={<GamePage file="flashcard_lengkap_intact/wo_shi_zhen_de.html" title="我是真的真的真的很愛你" />} />
      <Route path="/game/toefl-test" element={<GamePage file="flashcard_lengkap_intact/toefl_test.html" title="TOEFL iBT Simulation" />} />
      <Route path="/game/toeic-test06-vocab" element={<GamePage file="flashcard_lengkap_intact/toeic_test06_vocab.html" title="TOEIC Test 06 Vocabulary" />} />
      <Route path="/game/mandarin-l10" element={<GamePage file="flashcard_lengkap_intact/mandarin_l10.html" title="Mandarin L10 — 看醫生" />} />
      <Route path="/game/mandarin-l11" element={<GamePage file="flashcard_lengkap_intact/mandarin_l11.html" title="Mandarin L11 — 以前 經驗 奇怪" />} />
      <Route path="/game/mandarin-l12" element={<GamePage file="flashcard_lengkap_intact/mandarin_l12.html" title="Mandarin L12 — 排隊 聲音 距離 就" />} />
      <Route path="/game/huaqiao-indonesia" element={<GamePage file="flashcard_lengkap_intact/huaqiao_indonesia.html" title="華僑對話 — Tionghoa Indonesia" />} />
      <Route path="/game/yanuar-prof-shen" element={<GamePage file="flashcard_lengkap_intact/yanuar_prof_shen.html" title="Yanuar × Prof. Shen — Emotion-Aware Interface" />} />
      <Route path="/game/english-stories" element={<GamePage file="flashcard_lengkap_intact/english_stories.html" title="English Stories — 3 Cerita Kehidupan" />} />
      <Route path="/game/mandarin-l13" element={<GamePage file="flashcard_lengkap_intact/mandarin_l13.html" title="Mandarin L13 — V一V · 馬上 · 歷史 · 世界" />} />
      <Route path="/game/top50-words" element={<GamePage file="flashcard_lengkap_intact/top50_words.html" title="Top 50 Most Used English Words" />} />
      <Route path="/game/taiwan-university" element={<GamePage file="flashcard_lengkap_intact/taiwan_university.html" title="台灣大學生 — University Life in Taiwan" />} />
      <Route path="/game/shen-laoshi-class" element={<GamePage file="flashcard_lengkap_intact/shen_laoshi_class.html" title="沈老師的課 — 設計研究方法" />} />
      <Route path="/game/shen-laoshi-per-kalimat" element={<GamePage file="flashcard_lengkap_intact/shen_laoshi_per_kalimat.html" title="沈老師的課 — Per Kalimat" />} />
      <Route path="/game/shen-laoshi-vocab" element={<GamePage file="flashcard_lengkap_intact/shen_laoshi_vocab.html" title="沈老師的課 — Kosakata Per Kata" />} />
      <Route path="/game/shen-laoshi-short" element={<GamePage file="flashcard_lengkap_intact/shen_laoshi_short.html" title="沈老師的課 — Per Kalimat Pendek" />} />
      <Route path="/game/shen-laoshi-english" element={<GamePage file="flashcard_lengkap_intact/shen_laoshi_english.html" title="Prof. Shen's Class — English Session" />} />
      <Route path="/game/yanuar-self-intro" element={<GamePage file="flashcard_lengkap_intact/yanuar_self_intro.html" title="Yanuar 的自我介紹 — 詞彙練習" />} />
      <Route path="/game/anruiqi-self-intro" element={<GamePage file="flashcard_lengkap_intact/anruiqi_self_intro.html" title="安睿祺 — 自我介紹簡報練習" />} />
      <Route path="/game/anruiqi-vocab" element={<GamePage file="flashcard_lengkap_intact/anruiqi_vocab.html" title="安睿祺 — 詞彙 Per Kata" />} />
      <Route path="/game/matlab-filter" element={<GamePage file="flashcard_lengkap_intact/matlab_filter.html" title="MATLAB Image Filter Flashcard" />} />
      <Route path="/game/bopomofo" element={<GamePage file="flashcard_lengkap_intact/bopomofo.html" title="注音符號 Bopomofo — 42 Kartu" />} />
      <Route path="/game/llm-vocab" element={<GamePage file="flashcard_lengkap_intact/llm_vocab.html" title="來！學華語 — 726 Kosakata" />} />
      <Route path="/game/anruiqi-intro-kalimat" element={<GamePage file="flashcard_lengkap_intact/anruiqi_intro_kalimat.html" title="安睿祺 自我介紹 — Per Kata" />} />
      <Route path="/game/artisan-slice-en" element={<GamePage file="flashcard_lengkap_intact/artisan_slice_en.html" title="Artisan Slice HCI — English" />} />
      <Route path="/game/artisan-slice-zh" element={<GamePage file="flashcard_lengkap_intact/artisan_slice_zh.html" title="Artisan Slice HCI — 中文" />} />
      <Route path="/game/ping-fan-yi-tian" element={<GamePage file="flashcard_lengkap_intact/ping_fan_yi_tian.html" title="平凡的一天 — 毛不易" />} />
      <Route path="/game/lin-dong-drama" element={<GamePage file="flashcard_lengkap_intact/lin_dong_drama.html" title="林動 · 荒宮 — Drama Flashcard" />} />
      <Route path="/game/llm-workbook" element={<GamePage file="flashcard_lengkap_intact/llm_workbook.html" title="來！學華語 — 作業本第一冊" />} />
      <Route path="/game/llm-teacher" element={<GamePage file="flashcard_lengkap_intact/llm_teacher.html" title="來！學華語 — 教師手冊" />} />
      <Route path="/game/satish-vocab" element={<GamePage file="flashcard_lengkap_intact/satish_vocab.html" title="Satish — 來！學華語 L1–L4" />} />
      <Route path="/game/satish-vocab2" element={<GamePage file="flashcard_lengkap_intact/satish_vocab2.html" title="Satish — 來！學華語 L7–L8" />} />
      <Route path="/game/satish-kinship" element={<GamePage file="flashcard_lengkap_intact/satish_kinship.html" title="Satish — 親屬稱謂 Kinship Unit" />} />
      <Route path="/game/satish-english" element={<GamePage file="flashcard_lengkap_intact/satish_english.html" title="Satish — English Vocabulary" />} />
      <Route path="/game/satish-english2" element={<GamePage file="flashcard_lengkap_intact/satish_english2.html" title="Satish — English Vocabulary 2" />} />
      <Route path="/game/yanuar-sempro" element={<GamePage file="flashcard_lengkap_intact/yanuar_sempro.html" title="Yanuar — Seminar Proposal APD" />} />
      <Route path="/game/yanuar-glosarium-all" element={<GamePage file="flashcard_lengkap_intact/yanuar_glosarium_all.html" title="Yanuar — Glosarium Skripsi Semua Istilah" />} />
      <Route path="/game/design-principles" element={<GamePage file="flashcard_lengkap_intact/design_principles.html" title="Design & Psychology Principles" />} />
      <Route path="/game/yanuar-istilah" element={<GamePage file="flashcard_lengkap_intact/yanuar_istilah.html" title="Yanuar — Istilah Skripsi APD" />} />
      <Route path="/game/yanuar-glosarium" element={<GamePage file="flashcard_lengkap_intact/yanuar_glosarium.html" title="Yanuar — Glosarium Skripsi Lengkap" />} />
      <Route path="/game/yanuar-glosarium2" element={<GamePage file="flashcard_lengkap_intact/yanuar_glosarium2.html" title="Yanuar — Glosarium Skripsi Bag. 2" />} />
      <Route path="/game/yanuar-glosarium3" element={<GamePage file="flashcard_lengkap_intact/yanuar_glosarium3.html" title="Yanuar — Glosarium Skripsi Bag. 3" />} />
      <Route path="/game/cars3-vocab" element={<GamePage file="flashcard_lengkap_intact/cars3_vocab.html" title="Cars 3 — Vocabulary Part 1" />} />
      <Route path="/game/cars3-vocab2" element={<GamePage file="flashcard_lengkap_intact/cars3_vocab2.html" title="Cars 3 — Vocabulary Part 2" />} />
      <Route path="/game/convenience-store" element={<GamePage file="flashcard_lengkap_intact/convenience_store.html" title="便利商店 — Percakapan Kasir Taiwan" />} />
      <Route path="/game/nfu-group-chat" element={<GamePage file="flashcard_lengkap_intact/nfu_group_chat.html" title="NFU Internship Group Chat" />} />
      <Route path="/game/discourse-markers" element={<GamePage file="flashcard_lengkap_intact/discourse_markers.html" title="Discourse Markers — Kata Penghubung" />} />
      <Route path="/game/bluf-communication" element={<GamePage file="flashcard_lengkap_intact/bluf_communication.html" title="Bottom Line Up Front — BLUF" />} />
      <Route path="/game/communication-skills" element={<GamePage file="flashcard_lengkap_intact/communication_skills.html" title="Communication Skills — 7 Videos" />} />
      <Route path="/game/polite-english" element={<GamePage file="flashcard_lengkap_intact/polite_english.html" title="Polite English — Prof. Shen" />} />
      <Route path="/game/mandarin-boscard" element={<GamePage file="flashcard_lengkap_intact/mandarin_boscard.html" title="要怎麼說 — Percakapan Sehari-hari" />} />
      <Route path="/game/wo-yue-cuo-yue-yong" element={<GamePage file="flashcard_lengkap_intact/wo_yue_cuo_yue_yong.html" title="我越挫越勇 — 張惠妹" />} />
      <Route path="/game/kata-penghubung" element={<GamePage file="flashcard_lengkap_intact/kata_penghubung.html" title="Kata Penghubung — Mandarin & English" />} />
      <Route path="/game/lhasa-conversation" element={<GamePage file="flashcard_lengkap_intact/lhasa_conversation.html" title="拉薩對話 — Percakapan di Lhasa" />} />
      <Route path="/game/survival-english" element={<GamePage file="flashcard_lengkap_intact/survival_english.html" title="Survival English — Taiwan Internship" />} />
      <Route path="/game/sentence-starters" element={<GamePage file="flashcard_lengkap_intact/sentence_starters.html" title="Sentence Starters — Academic English" />} />
      <Route path="/game/polite-phrases" element={<GamePage file="flashcard_lengkap_intact/polite_phrases.html" title="Polite Phrases — Formal English" />} />
      <Route path="/game/professor-phrases" element={<GamePage file="flashcard_lengkap_intact/professor_phrases.html" title="Professor Phrases — 20 Pola Wajib" />} />
      <Route path="/game/duimian-nvhai" element={<GamePage file="flashcard_lengkap_intact/duimian_nvhai.html" title="对面的女孩看过来 — Pinyin" />} />
      <Route path="/game/ayi-video" element={<GamePage file="flashcard_lengkap_intact/ayi_video.html" title="阿姨！Video Viral Mandarin" />} />
      <Route path="/game/waimai-video" element={<GamePage file="flashcard_lengkap_intact/waimai_video.html" title="外賣員 · Video Sosial Mandarin" />} />
      <Route path="/game/mandarin-adverbs" element={<GamePage file="flashcard_lengkap_intact/mandarin_adverbs_3lang.html" title="Kata Keterangan Mandarin 3 Bahasa" />} />
      <Route path="/game/mandarin-mei-vocab" element={<GamePage file="flashcard_lengkap_intact/mandarin_mei_vocab.html" title="Mandarin — 沒 Phrases & Kosakata" />} />
      <Route path="/game/psychology-of-money" element={<GamePage file="flashcard_lengkap_intact/psychology_of_money.html" title="The Psychology of Money" />} />
      <Route path="/game/pom-chapter1" element={<GamePage file="flashcard_lengkap_intact/pom_chapter1.html" title="Psychology of Money — Intro + Ch.1" />} />
      <Route path="/game/toeic-listening" element={<GamePage file="flashcard_lengkap_intact/toeic_listening_flashcard.html" title="TOEIC Listening Flashcard" />} />
      <Route path="/game/job-interview" element={<GamePage file="flashcard_lengkap_intact/job_interview.html" title="Job Interview Flashcard" />} />
      <Route path="/game/english-phrases" element={<GamePage file="flashcard_lengkap_intact/english_phrases.html" title="English Phrases Flashcard" />} />
      <Route path="/voice" element={<VoicePage />} />
      <Route path="/toeic-test" element={<ToeicTestPage />} />
      <Route path="/lessons" element={<LessonListPage />} />
      <Route path="/lesson/:id" element={<LessonPage />} />
      <Route path="/feedback" element={<FeedbackPage />} />
      <Route path="/my-flashcards" element={<MyFlashcardPage />} />
    </Routes>
  )
}

export default App
