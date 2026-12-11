/* ================= KeiCare — app logic (TH/JA/EN) ================= */
(function () {
  "use strict";

  /* ---------- i18n: static UI strings ---------- */
  const I18N = {
  "th": {
    "meta_title": "KeiCare — อนาคตสายบริบาลญี่ปุ่น",
    "brand_sub": "Japan Care Careers",
    "nav_home": "หน้าแรก",
    "nav_blog": "บทความ",
    "nav_refs": "ข้อมูลอ้างอิง",
    "hero_eyebrow": "บล็อกภาษาไทยสำหรับคนอยากทำงานบริบาลที่ญี่ปุ่น",
    "hero_title": "อนาคตของสายอาชีพบริบาลในญี่ปุ่น เปิดกว้างสำหรับคุณ",
    "hero_lead": "รวบรวมข้อมูลที่จำเป็นทั้งหมดเกี่ยวกับอาชีพผู้ดูแลผู้สูงอายุและพยาบาลในญี่ปุ่นสำหรับชาวต่างชาติ ตั้งแต่คุณสมบัติ หน้าที่ อุปสรรค แนวทางปรับตัว ไปจนถึงอนาคตของอาชีพนี้",
    "cta_read": "อ่านบทความ",
    "cta_refs": "ข้อมูลอ้างอิง",
    "stat1_n": "29.3%",
    "stat1_l": "ของประชากรญี่ปุ่นมีอายุ 65 ปีขึ้นไป สูงที่สุดในโลก",
    "stat2_n": "+60k",
    "stat2_l": "ตำแหน่งงานบริบาลที่ยังว่างทั่วประเทศ",
    "stat3_n": "2 ภาษา",
    "stat3_l": "เว็บนี้แปลไทยให้อ่านง่าย คุณโฟกัสแค่เรียนภาษาญี่ปุ่น",
    "stat4_n": "N2",
    "stat4_l": "ระดับภาษาญี่ปุ่นเป้าหมายสำหรับผู้ดูแลมืออาชีพ",
    "start_h": "เริ่มต้นจากตรงไหนดี",
    "start_p": "เลือกหัวข้อที่ตรงกับขั้นตอนของคุณที่สุด",
    "t1_h": "คุณสมบัติผู้สมัคร",
    "t1_p": "อายุ สุขภาพร่างกาย และเอกสารที่ต้องเตรียมก่อนสมัครงานบริบาลในญี่ปุ่น",
    "t2_h": "หน้าที่งานบริบาล",
    "t2_p": "ทำอะไรบ้างในชีวิตประจำวัน ตั้งแต่ช่วยกิน ช่วยอาบน้ำ ไปจนถึงการเคลื่อนไหวร่างกาย",
    "t3_h": "อุปสรรคและการปรับตัว",
    "t3_p": "อากาศ สังคม วัฒนธรรม ต่างจากไทยมากแค่ไหน แล้วจะเอาอยู่อย่างไร",
    "t4_h": "อนาคตของอาชีพ",
    "t4_p": "ทำไมช่วง 5–10 ปีข้างหน้าคือช่วงเวลาทองของคนที่อยากเข้าสายนี้",
    "band_h": "บทความล่าสุด",
    "band_cta": "ดูบทความทั้งหมด →",
    "blog_eyebrow": "บทความ",
    "blog_h1": "คลังบทความทั้งหมด",
    "chip_all": "ทั้งหมด",
    "chip_intro": "แนะนำอาชีพ",
    "chip_qualify": "คุณสมบัติ",
    "chip_duty": "หน้าที่การทำงาน",
    "chip_obstacle": "อุปสรรค",
    "chip_future": "อนาคตอาชีพ",
    "refs_eyebrow": "ข้อมูลอ้างอิง",
    "refs_h1": "แหล่งข้อมูลอ้างอิง",
    "refs_lead": "บทความทุกเรื่องบนเว็บไซต์นี้สรุปและแปลจากแหล่งข้อมูลทางการของญี่ปุ่นและหน่วยงานที่เกี่ยวข้อง ผู้อ่านสามารถตรวจสอบข้อมูลฉบับเต็มได้จากลิงก์ด้านล่าง",
    "ref1_h": "出入国在留管理庁 (สำนักงานตรวจคนเข้าเมืองญี่ปุ่น)",
    "ref1_p": "ข้อมูลวีซ่าและสถานะการพำนักทุกประเภท เช่น 特定技能 (Specified Skilled Worker), 技人国 และการต่ออายุ — www.moj.go.jp/isa",
    "ref2_h": "厚生労働省 (กระทรวงสาธารณสุข แรงงาน และสวัสดิการญี่ปุ่น)",
    "ref2_p": "นโยบายการรับแรงงานต่างชาติสายบริบาล การสอบ 介護福祉士 และ 看護師国家試験 รวมถึงมาตรฐานสถานพยาบาล — www.mhlw.go.jp",
    "ref3_h": "特定技能ポータルサイト (เว็บไซต์ทางการของโครงการ SSW)",
    "ref3_p": "รายชื่อสาขาอาชีพที่รับสมัคร เงื่อนไขการสมัคร และข้อมูลการสอบวัดระดับสำหรับวีซ่า 特定技能 — www.ssw.go.jp",
    "ref4_h": "สถานเอกอัครราชทูตไทย ณ กรุงโตเกียว",
    "ref4_p": "บริการคนไทยในญี่ปุ่น ข้อมูลรับรองเอกสาร และข่าวสารแรงงานไทยในญี่ปุ่น — www.thaiembassy.jp",
    "ref5_h": "กระทรวงการต่างประเทศ (ไทย)",
    "ref5_p": "คำแนะนำสำหรับคนไทยที่จะเดินทางไปทำงานต่างประเทศ และการตรวจสอบบริษัทจัดหางานที่ถูกต้อง — www.mofa.go.th",
    "ref6_h": "กรมการจัดหางาน กระทรวงแรงงาน (ไทย)",
    "ref6_p": "ทะเบียนบริษัทจัดหางานไทย–ญี่ปุ่นที่ได้รับอนุญาต และกระบวนการยื่นคำขอไปทำงานต่างประเทศถูกต้องตามกฎหมาย — www.doe.go.th",
    "note_h": "ข้อควรทราบ",
    "note_i1": "ข้อมูลในบทความเป็นการสรุปเพื่อความเข้าใจ ไม่ใช่คำแนะนำทางกฎหมาย นโยบายวีซ่าและค่าธรรมเนียมอาจเปลี่ยนแปลงได้ทุกปี",
    "note_i2": "ก่อนตัดสินใจยื่นสมัคร ควรตรวจสอบข้อมูลล่าสุดกับหน่วยงานทางการทั้งสองประเทศเสมอ",
    "note_i3": "หากพบบริษัทจัดหางานที่เรียกเก็บเงินผิดปกติหรือให้ข้อมูลเท็จ สามารถแจ้ง กรมการจัดหางาน หรือสถานทูตได้ทันที",
    "foot_p": "บล็อกภาษาไทยเพื่ออนาคตสายบริบาลในญี่ปุ่น",
    "foot_n": "© 2026 KeiCare · ข้อมูลในบทความเป็นความรู้ทั่วไป โปรดตรวจสอบกับหน่วยงานทางการเสมอ (ดูหน้าข้อมูลอ้างอิง)",
    "back": "← กลับไปหน้าบทความ",
    "prev": "← เรื่องก่อนหน้า",
    "next": "เรื่องถัดไป →",
    "empty": "ยังไม่มีบทความในหมวดนี้"
  },
  "ja": {
    "meta_title": "KeiCare — 日本の介護キャリアの未来",
    "brand_sub": "日本の介護キャリア",
    "nav_home": "ホーム",
    "nav_blog": "記事",
    "nav_refs": "参考情報",
    "hero_eyebrow": "日本で介護の仕事に就きたい人のためのブログ",
    "hero_title": "日本の介護キャリアの未来は、あなたに開かれています",
    "hero_lead": "外国人のための日本の高齢者介護・看護職に必要な情報をすべて集めました。資格、仕事内容、課題、適応の方法、そしてこの仕事の未来まで。",
    "cta_read": "記事を読む",
    "cta_refs": "参考情報",
    "stat1_n": "29.3%",
    "stat1_l": "日本の人口に占める65歳以上の割合。世界最高水準",
    "stat2_n": "+60k",
    "stat2_l": "全国でまだ空いている介護職のポジション",
    "stat3_n": "2言語",
    "stat3_l": "このサイトは言語を切り替えられます。日本語学習に集中するだけ",
    "stat4_n": "N2",
    "stat4_l": "プロの介護士を目指すための日本語目標レベル",
    "start_h": "どこから始めますか",
    "start_p": "あなたのステージに合ったトピックを選んでください",
    "t1_h": "応募資格",
    "t1_p": "年齢、健康状態、応募前に用意すべき書類について",
    "t2_h": "介護の仕事内容",
    "t2_p": "食事介助や入浴介助から移動支援まで、日々の業務を解説",
    "t3_h": "課題と適応",
    "t3_p": "気候・社会・文化はタイとどれほど違うのか、どう乗り越えるか",
    "t4_h": "この仕事の未来",
    "t4_p": "今後5〜10年がこの分野に入る人にとっての黄金期である理由",
    "band_h": "最新記事",
    "band_cta": "すべての記事を見る →",
    "blog_eyebrow": "記事",
    "blog_h1": "すべての記事",
    "chip_all": "すべて",
    "chip_intro": "職業紹介",
    "chip_qualify": "応募資格",
    "chip_duty": "仕事内容",
    "chip_obstacle": "課題",
    "chip_future": "将来性",
    "refs_eyebrow": "参考情報",
    "refs_h1": "参考情報ソース",
    "refs_lead": "このサイトのすべての記事は、日本の公式機関および関連機関の情報を要約・翻訳したものです。以下のリンクから原文を確認できます。",
    "ref1_h": "出入国在留管理庁（出入国在留管理庁）",
    "ref1_p": "特定技能、技人国など、すべてのビザ・在留資格に関する情報と更新手続き — www.moj.go.jp/isa",
    "ref2_h": "厚生労働省",
    "ref2_p": "外国人介護人材の受け入れ政策、介護福祉士・看護師国家試験、医療機関の基準 — www.mhlw.go.jp",
    "ref3_h": "特定技能ポータルサイト（SSW公式サイト）",
    "ref3_p": "受け入れ職種の一覧、応募条件、特定技能ビザの評価試験に関する情報 — www.ssw.go.jp",
    "ref4_h": "駐日タイ王国大使館",
    "ref4_p": "在留タイ人へのサービス、公文書の認証、日本でのタイ人労働者に関する情報 — www.thaiembassy.jp",
    "ref5_h": "タイ外務省",
    "ref5_p": "海外で働くタイ人のためのガイドライン、正規の労働紹介会社の確認方法 — www.mofa.go.th",
    "ref6_h": "タイ労働省雇用局",
    "ref6_p": "許可されたタイ・日本間の労働紹介会社の登録簿、合法な海外就労申請手続き — www.doe.go.th",
    "note_h": "注意事項",
    "note_i1": "記事の内容は理解のための要約であり、法的助言ではありません。ビザ政策や手数料は毎年変わる可能性があります",
    "note_i2": "応募を決める前に、必ず両国の公式機関で最新情報を確認してください",
    "note_i3": "異常な料金を請求したり虚偽の情報を提供したりする紹介会社を見つけた場合は、雇用局または大使館にすぐに連絡してください",
    "foot_p": "日本の介護キャリアの未来のための多言語ブログ",
    "foot_n": "© 2026 KeiCare · 記事の内容は一般的な情報です。必ず公式機関で確認してください（参考情報ページを参照）",
    "back": "← 記事一覧に戻る",
    "prev": "← 前の記事",
    "next": "次の記事 →",
    "empty": "このカテゴリにはまだ記事がありません"
  },
  "en": {
    "meta_title": "KeiCare — The Future of Care Careers in Japan",
    "brand_sub": "Japan Care Careers",
    "nav_home": "Home",
    "nav_blog": "Articles",
    "nav_refs": "References",
    "hero_eyebrow": "A blog for anyone who wants to work in care in Japan",
    "hero_title": "The future of care careers in Japan is open to you",
    "hero_lead": "Everything foreigners need to know about eldercare and nursing careers in Japan — requirements, duties, challenges, how to adapt, and where this career is heading.",
    "cta_read": "Read articles",
    "cta_refs": "References",
    "stat1_n": "29.3%",
    "stat1_l": "of Japan's population is aged 65+ — the highest in the world",
    "stat2_n": "+60k",
    "stat2_l": "vacant care positions nationwide",
    "stat3_n": "2 langs",
    "stat3_l": "Switch languages on this site and just focus on learning Japanese",
    "stat4_n": "N2",
    "stat4_l": "The Japanese target level for professional caregivers",
    "start_h": "Where to start",
    "start_p": "Pick the topic that matches your stage",
    "t1_h": "Applicant requirements",
    "t1_p": "Age, health, and the documents to prepare before applying for care work in Japan",
    "t2_h": "Duties of care work",
    "t2_p": "What a day looks like — from helping with meals and bathing to mobility support",
    "t3_h": "Challenges & adapting",
    "t3_p": "How different are the climate, society, and culture from Thailand — and how to cope",
    "t4_h": "The future of this career",
    "t4_p": "Why the next 5–10 years are a golden window for joining this field",
    "band_h": "Latest articles",
    "band_cta": "View all articles →",
    "blog_eyebrow": "Articles",
    "blog_h1": "All articles",
    "chip_all": "All",
    "chip_intro": "Career intro",
    "chip_qualify": "Requirements",
    "chip_duty": "Duties",
    "chip_obstacle": "Challenges",
    "chip_future": "Future",
    "refs_eyebrow": "References",
    "refs_h1": "Reference sources",
    "refs_lead": "Every article on this site summarizes and translates information from official Japanese institutions and related agencies. You can verify the full information via the links below.",
    "ref1_h": "Immigration Services Agency of Japan",
    "ref1_p": "Visa and residence status information of all types — e.g. Specified Skilled Worker (特定技能) and Engineer/Specialist in Humanities (技人国), plus renewals — www.moj.go.jp/isa",
    "ref2_h": "Ministry of Health, Labour and Welfare (MHLW)",
    "ref2_p": "Policies on accepting foreign care workers, the Certified Care Worker (介護福祉士) and national nursing exams, and medical facility standards — www.mhlw.go.jp",
    "ref3_h": "Specified Skilled Worker Portal Site (official SSW site)",
    "ref3_p": "List of eligible occupations, application conditions, and level-test information for the SSW visa (特定技能) — www.ssw.go.jp",
    "ref4_h": "Royal Thai Embassy, Tokyo",
    "ref4_p": "Services for Thais in Japan, document certification, and news about Thai workers in Japan — www.thaiembassy.jp",
    "ref5_h": "Ministry of Foreign Affairs (Thailand)",
    "ref5_p": "Guidance for Thais going to work abroad and how to verify legitimate recruitment agencies — www.mofa.go.th",
    "ref6_h": "Department of Employment, Ministry of Labour (Thailand)",
    "ref6_p": "Registry of licensed Thai–Japanese recruitment agencies and the legal process for applying to work abroad — www.doe.go.th",
    "note_h": "Notes",
    "note_i1": "Articles summarize information for understanding only and are not legal advice. Visa policies and fees may change every year.",
    "note_i2": "Always verify the latest information with official agencies of both countries before deciding to apply.",
    "note_i3": "If you find an agency charging abnormal fees or giving false information, report it immediately to the Department of Employment or the embassy.",
    "foot_p": "A multilingual blog for the future of care careers in Japan",
    "foot_n": "© 2026 KeiCare · Articles are general information only — always verify with official agencies (see the References page)",
    "back": "← Back to articles",
    "prev": "← Previous article",
    "next": "Next article →",
    "empty": "No articles in this category yet"
  }
};

  /* ---------- Data: tags ---------- */
  const TAGS = {
  "intro": {
    "cls": "c-intro",
    "th": "แนะนำอาชีพ",
    "ja": "職業紹介",
    "en": "Career intro"
  },
  "qualify": {
    "cls": "c-qualify",
    "th": "คุณสมบัติ",
    "ja": "応募資格",
    "en": "Requirements"
  },
  "duty": {
    "cls": "c-duty",
    "th": "หน้าที่การทำงาน",
    "ja": "仕事内容",
    "en": "Duties"
  },
  "obstacle": {
    "cls": "c-obstacle",
    "th": "อุปสรรค",
    "ja": "課題",
    "en": "Challenges"
  },
  "future": {
    "cls": "c-future",
    "th": "อนาคตอาชีพ",
    "ja": "将来性",
    "en": "Future"
  }
};

  /* ---------- Data: posts (JA/EN translations) ---------- */
  const TR = {
  "why-care-work-japan": {
    "ja": {
      "date": "2026年10月14日",
      "read": "12分で読めます",
      "title": "なぜ日本で介護の仕事を選ぶのか：タイ人のための完全ガイド",
      "excerpt": "職業紹介、高齢化問題の分析、資格、仕事内容、課題、適応方法、将来性まで、すべてを1本の記事にまとめました",
      "body": "\n<h2 id=\"sec-why\">なぜ日本で介護の仕事を選ぶのか</h2>\n<p>日本はアジアでもトップクラスの介護報酬を誇る国です。介護士は社会的に尊重され、福利厚生も充実し、キャリアパスも明確です。そして何より<strong>日本は私たちのような人材を必要としています</strong>。その需要は一時的な景気ではなく、永続的な人口構造の変化に由来します。</p>\n<h2 id=\"sec-problem\">課題：高齢化社会の日本は介護人材を必要とする</h2>\n<p>日本は長年「超高齢社会」を迎えています。65歳以上の人口は全国の29％を超え、近々30％に達すると予測されています。出生率の低下が続く中、働き手の数は高齢者を十分に介護できる水準まで減っています。</p>\n<p>その結果、全国の介護施設は深刻な人材不足に悩まされています。職員が足りず入居希望者を断らざるを得ない施設も少なくありません。これが日本政府が特定技能（Specified Skilled Worker）などの在留資格を通じて、外国人介護人材の受け入れに本腰を入れる理由です。</p>\n<h2 id=\"sec-qualify\">介護職に必要な資格</h2>\n<p>一般的に、日本の介護職に応募するには以下の条件が求められます。</p>\n<ul>\n<li><strong>年齢：</strong> 多くの場合18〜40歳（会社・施設による）。最も歓迎されるのは22〜35歳です</li>\n<li><strong>健康状態：</strong> 重い感染症がなく、介護や患者の移動に支障となる疾患がないこと。介護は丸一日中、人を支えたり運んだりする体力を要する仕事です</li>\n<li><strong>視力・聴力：</strong> 正常、または眼鏡・補聴器で補正できること。介護では常に被介護者の状態を観察する必要があります</li>\n<li><strong>日本語：</strong> 特定技能ビザの最低条件は基礎レベルの試験合格（JLPT N4またはJFT-Basic）。ただし実際に楽しく働くにはN2を目指すべきです</li>\n<li><strong>人をケアする心：</strong> 日本の面接では動機が非常に重視されます。「本当に高齢者をケアしたい」と明確に語れる人が合格しやすいです</li>\n</ul>\n<h2 id=\"sec-duty\">介護の仕事内容</h2>\n<p>介護はただ「高齢者の見守り」をする仕事ではありません。主な業務は以下の通りです。</p>\n<ul>\n<li><strong>日常生活動作（ADL）の支援：</strong> 食事介助、入浴介助、歯磨き、着替え、排泄介助、清拭</li>\n<li><strong>移動の支援：</strong> 床上での体位変換、ベッドと車椅子の間の移乗、歩行介助、転倒防止</li>\n<li><strong>状態観察と記録：</strong> 血圧・体温の測定、異常の発見、日次フォームへの記録、異常時は看護師へ報告（報連相）</li>\n<li><strong>レクリエーション：</strong> 高齢者のグループ活動、軽い運動、趣味活動の支援。脳と筋肉を刺激します</li>\n<li><strong>環境整備：</strong> 居室や共有スペース、介護用具の清掃</li>\n</ul>\n<h2 id=\"sec-obstacle\">介護職の課題</h2>\n<p>この仕事は魅力的ですが、事前に知っておくべき挑戦もあります。</p>\n<ul>\n<li><strong>気候：</strong> 日本は厳しい寒さ（北部や信越では冬に氷点下）から夏の蒸し暑さ、頻繁な台風まで様々です。タイから来た体は適応に時間がかかります。職場は一年中冷暖房が効いています</li>\n<li><strong>社会：</strong> 日本人の同僚との親交はタイより時間がかかります。最初は孤独に感じることも。日本人は遠慮する文化なので、空気を読む力が求められます</li>\n<li><strong>文化：</strong> 「報連相」（報告・連絡・相談）は非常に細かく、勤務時間、マナー、敬語は外国人がほぼすべて学び直す必要があります</li>\n<li><strong>言語：</strong> 介護・医療の専門用語は多く、高齢者の中には難しい方言を話す方もいます</li>\n</ul>\n<h2 id=\"sec-adapt\">適応のためのガイド</h2>\n<ul>\n<li><strong>出発前の体づくり：</strong> 定期的な運動を。介護は持ち上げ・支えの連続で、健康な体が最大の資産です</li>\n<li><strong>最低条件で止まらない言語学習：</strong> ビザのためのN4で止めず、渡航前にN2〜N3を目指せば生活は格段に楽になり、給与も高くなります</li>\n<li><strong>日本の労働文化の学習：</strong> 報連相、挨拶、敬語を事前に学べば、同僚が早く心を開きます</li>\n<li><strong>全季節対応の服：</strong> 特に冬用の上質な防寒着は不可欠。ここはケチらないでください</li>\n<li><strong>メンタルヘルスの維持：</strong> 家族と定期的に話し、現地のタイ人コミュニティやサークルを見つけ、先輩に助けを求めることも遠慮なく</li>\n</ul>\n<h2 id=\"sec-future\">介護職の未来</h2>\n<p>この職業の未来は多くの人が思う以上に明るいです。その理由は構造的な3つです。</p>\n<ul>\n<li><strong>少なくとも20年間の継続的な需要：</strong> 団塊の世代が2030年までにフルケアを必要とする年齢に入ります。介護人材の需要は一時的な波ではありません</li>\n<li><strong>明確なキャリアパス：</strong> 一般介護職 → 介護福祉士 → リーダー → 施設マネージャー。各段階で給与が明確に上がります</li>\n<li><strong>国家による門戸の拡大：</strong> 家族帯同、長期ビザ、永住権への道は年々緩和され続けています</li>\n</ul>\n<p>今から準備を始めるタイ人にとって、今後5〜10年は「仕事に選ばれる」のではなく「仕事を選ぶ」側になれるチャンスが非常に高い時期です。</p>\n<h2 id=\"sec-summary\">まとめ</h2>\n<p>日本の介護職は需要が高く、報酬も良く、将来性もある職業です。条件はたった一つ、<strong>準備を整えること</strong>——体と、言語と、心。計画的に準備し、公式機関の情報を確認し、日本の文化に誠実に適応した人は、多くの場合成功し、日本で幸せに暮らしています。</p>\n"
    },
    "en": {
      "date": "October 14, 2026",
      "read": "12 min read",
      "title": "Why Work in Care in Japan: The Complete Guide for Thais",
      "excerpt": "Career intro, analysis of the aging-society problem, requirements, duties, challenges, adaptation tips, and future outlook — everything summarized in one article",
      "body": "\n<h2 id=\"sec-why\">Why work in care in Japan</h2>\n<p>Japan is one of the highest-paying countries in Asia for care work. Caregivers (介護士) are respected, benefits are comprehensive, and career paths are clear — and above all, <strong>this country genuinely needs people like us</strong>. The demand comes not from a temporary economic cycle but from a permanent shift in population structure.</p>\n<h2 id=\"sec-problem\">The problem: Japan's aging society needs caregivers</h2>\n<p>Japan has been a \"super-aged society\" for years. People aged 65+ exceed 29% of the population and are expected to top 30% soon. With the birth rate low year after year, there aren't enough working-age people to care for all the elderly.</p>\n<p>As a result, eldercare facilities (介護施設) nationwide suffer severe staff shortages; many must turn away applicants because they lack the staff to look after them. This is why the Japanese government actively recruits foreign care workers via the Specified Skilled Worker (特定技能) visa and other pathways that open wider every year.</p>\n<h2 id=\"sec-qualify\">Requirements for care work</h2>\n<p>In general, applicants for care work in Japan need the following:</p>\n<ul>\n<li><strong>Age:</strong> usually 18–40 (varies by employer); the most sought-after range is 22–35</li>\n<li><strong>Physical health:</strong> no serious infectious diseases and no conditions that limit lifting or assisting patients — care work uses physical strength all day: turning residents, transferring them from bed to wheelchair, and more</li>\n<li><strong>Sight and hearing:</strong> normal, or correctable with glasses/hearing aids, since you must observe residents' conditions constantly</li>\n<li><strong>Japanese:</strong> the SSW visa minimum is passing the basic test (JLPT N4 or JFT-Basic), but aim for N2 to actually enjoy the work</li>\n<li><strong>A genuine heart for caring:</strong> Japanese interviewers weigh motivation heavily — those who clearly want to care for the elderly always have a better chance of passing</li>\n</ul>\n<h2 id=\"sec-duty\">Duties of care work</h2>\n<p>Care work (介護) is not just \"watching over the elderly.\" Standard duties include:</p>\n<ul>\n<li><strong>Assisting daily living (ADL):</strong> helping with meals, bathing, brushing teeth, dressing, toileting, and personal hygiene</li>\n<li><strong>Mobility assistance:</strong> turning in bed, transferring bed↔wheelchair, supporting walks, preventing falls</li>\n<li><strong>Observation and records:</strong> measuring blood pressure and temperature, spotting abnormalities, logging daily forms, and reporting to nurses (報連相)</li>\n<li><strong>Recreational activities (レクリエーション):</strong> group activities, light exercise, and hobbies to stimulate mind and muscle</li>\n<li><strong>Cleaning:</strong> keeping residents' rooms, common areas, and equipment clean</li>\n</ul>\n<h2 id=\"sec-obstacle\">Challenges of care work</h2>\n<p>This career is attractive, but know the challenges in advance to prepare yourself:</p>\n<ul>\n<li><strong>Climate:</strong> Japan ranges from severe cold (below freezing in northern/Shinetsu winters) to hot, humid summers with frequent typhoons. A Thai body needs time to adjust; workplaces are air-conditioned all year</li>\n<li><strong>Society:</strong> Friendships with Japanese colleagues take longer to build than in Thailand; you may feel lonely at first. Japanese people are indirect, so you must learn to read the air</li>\n<li><strong>Culture:</strong> The 報連相 (report–contact–consult) system is very detailed; work hours, manners, and keigo politeness levels are things foreigners must relearn almost entirely</li>\n<li><strong>Language:</strong> Care and medical vocabulary is vast, and some elderly people speak hard-to-understand regional dialects</li>\n</ul>\n<h2 id=\"sec-adapt\">How to adapt</h2>\n<ul>\n<li><strong>Build your body before departure:</strong> exercise regularly — lifting and supporting are constant; a strong body is your most important asset</li>\n<li><strong>Study beyond the visa minimum:</strong> don't stop at N4; target N2–N3 before flying and life becomes much easier, with higher pay</li>\n<li><strong>Learn Japanese work culture:</strong> learn 報連相, greetings (挨拶), and polite speech in advance — colleagues will open up faster</li>\n<li><strong>Pack for all seasons:</strong> especially quality winter wear; don't skimp here</li>\n<li><strong>Protect your mental health:</strong> talk to family regularly, find Thai communities or clubs, and never hesitate to ask senior coworkers for help</li>\n</ul>\n<h2 id=\"sec-future\">The future of care work</h2>\n<p>The future of this career is brighter than many think, for three structural reasons:</p>\n<ul>\n<li><strong>Demand continues for at least 20 years:</strong> the post-war baby boom generation (団塊の世代) will reach full-care age by 2030 — demand is no temporary wave</li>\n<li><strong>Clear growth path:</strong> general caregiver → certified 介護福祉士 → team leader → facility manager, with clear pay rises at each step</li>\n<li><strong>Policy keeps opening up:</strong> rules on bringing family, long-term visas, and permanent residency (永住) for care workers keep easing year by year</li>\n</ul>\n<p>For Thais who start preparing now, the odds are high that in the next 5–10 years you'll be the one choosing the job — not the one being chosen.</p>\n<h2 id=\"sec-summary\">Summary</h2>\n<p>Care work in Japan is a high-demand, well-paid career with a long future. The one key condition is <strong>be prepared</strong> — body, language, and mind. Those who plan ahead, verify information from official sources, and sincerely adapt to Japanese culture usually succeed and live happily in Japan.</p>\n"
    }
  },
  "qualification-checklist": {
    "ja": {
      "date": "2026年10月14日",
      "read": "4分で読めます",
      "title": "日本の介護職の応募資格：応募前のチェックリスト",
      "excerpt": "年齢、健康状態、書類、そして日本の会社が実際に求める資格。合格ラインに達するための準備方法つき",
      "body": "\n<h2>必須の基本資格</h2>\n<p>会社ごとに細部は異なりますが、日本の介護職の主な基準は以下の通りです。</p>\n<ul>\n<li><strong>年齢18〜40歳</strong> — 最も歓迎されるのは22〜35歳。それ以上の年齢でも、介護経験者など一部の経路では応募可能です</li>\n<li><strong>健康な身体</strong> — 渡航前の健康診断が必要。結核・重い感染症、または介護の持ち上げ・支えを妨げる疾患がないこと</li>\n<li><strong>仕事に適した体重・体型</strong> — 介護は重いものを運び、人を支える仕事。身体的な制限があってはいけません</li>\n<li><strong>正常な視力・聴力</strong> — または眼鏡・補聴器で補正できること</li>\n<li><strong>犯罪記録なし</strong> — ビザ申請に警察発行の無犯罪証明書（Police Clearance）が必要です</li>\n</ul>\n<h2>会社の目に留まる強みになる資格</h2>\n<ul>\n<li>看護・高齢者介護など関連分野の高等専門学校・専門学校・大学の学位</li>\n<li>高齢者や患者の介護経験。親族の介護やボランティアでも評価されます</li>\n<li>特定技能経路で必要な基礎日本語試験（JLPT N4またはJFT-Basic）の合格</li>\n<li>タイ国内の介護資格（例：技能開発局の高齢者介護NC）は大きな強みになります</li>\n</ul>\n"
    },
    "en": {
      "date": "October 14, 2026",
      "read": "4 min read",
      "title": "Requirements for Care Work in Japan: A Pre-Application Checklist",
      "excerpt": "Age, physical health, documents, and what Japanese employers actually look for — plus how to prepare to meet the criteria",
      "body": "\n<h2>Basic requirements</h2>\n<p>Details vary by employer, but the main criteria for care work in Japan are as follows.</p>\n<ul>\n<li><strong>Age 18–40</strong> — the most welcome range is 22–35. Older applicants can still apply through some pathways, especially with direct care experience</li>\n<li><strong>Good physical health</strong> — a pre-departure health check is required; no tuberculosis, serious infectious diseases, or conditions that hinder lifting or supporting residents</li>\n<li><strong>Weight and build suited to the job</strong> — care work involves carrying heavy loads and supporting people; there must be no physical limitations</li>\n<li><strong>Normal vision and hearing</strong> — or correctable with glasses and hearing aids</li>\n<li><strong>No criminal record</strong> — a police clearance certificate is required for the visa application</li>\n</ul>\n<h2>Bonus qualifications that catch employers' eyes</h2>\n<ul>\n<li>A vocational/associate/bachelor's degree in nursing, eldercare, or a related field</li>\n<li>Experience caring for the elderly or patients — even caring for relatives or volunteering counts</li>\n<li>Passing the basic Japanese test (JLPT N4 or JFT-Basic) required for the SSW pathway</li>\n<li>A Thai care qualification (e.g., the Skill Development Department's NC in eldercare) is a strong plus</li>\n</ul>\n"
    }
  },
  "duties-of-care": {
    "ja": {
      "date": "2026年10月14日",
      "read": "5分で読めます",
      "title": "日本の介護職の仕事内容：1日の流れと必要な日本語",
      "excerpt": "早番から夕方まで、介護士の実際の業務を詳しく解説。覚えておきたい日本語のキーワードつき",
      "body": "\n<h2>早番（07:00–16:00）：介護士の一日の始まり</h2>\n<ul>\n<li><strong>挨拶：</strong> 笑顔で一人ひとりの高齢者に挨拶。挨拶は日本の介護の心です</li>\n<li><strong>食事介助：</strong> 食事の支援、座位の調整。嚥下を観察し、誤嚥を防ぎます</li>\n<li><strong>入浴介助：</strong> 入浴できない方の入浴支援。皮膚の状態と浴室での転倒に特に注意します</li>\n<li><strong>排泄介助：</strong> トイレ介助、大人用おむつの装着と清拭</li>\n</ul>\n<h2>日勤〜夕方：活動と観察</h2>\n<ul>\n<li><strong>移動介助：</strong> 歩行介助、ベッドと車椅子の移乗、寝たきりの方の2時間ごとの体位変換（床ずれ予防）</li>\n<li><strong>レクリエーション：</strong> 軽い運動、歌、手工芸などで高齢者の脳と筋肉を刺激</li>\n<li><strong>バイタルチェック：</strong> 血圧・体温の測定、体重測定、記録への入力</li>\n<li><strong>記録：</strong> 症状、排便・排尿、食事量を記録フォームに記入。書類仕事は日本のシステムでは重要です</li>\n</ul>\n<h2>仕事の心：報連相</h2>\n<p>観察したすべてを「報告」「連絡」「相談」してチームの看護師に伝えます。食事量の減少など、どんな小さな変化でも。患者の命に関わるミスを防ぐためのシステムです。</p>\n"
    },
    "en": {
      "date": "October 14, 2026",
      "read": "5 min read",
      "title": "Duties of Care Work in Japan: A Day in the Life",
      "excerpt": "A detailed look at a caregiver's real daily routine from morning to evening, with the Japanese keywords you need to know",
      "body": "\n<h2>Morning shift (07:00–16:00): the caregiver's day begins</h2>\n<ul>\n<li><strong>挨拶 (greetings):</strong> greet each resident with a smile — greeting is the heart of Japanese care</li>\n<li><strong>食事介助 (meal assistance):</strong> support eating and adjust seating positions; watch swallowing to prevent choking</li>\n<li><strong>入浴介助 (bathing assistance):</strong> help residents who cannot bathe alone; pay special attention to skin condition and falls in the bathroom</li>\n<li><strong>排泄介助 (toileting assistance):</strong> assist with the toilet, adult diapers, and cleansing</li>\n</ul>\n<h2>Afternoon to evening: activities and observation</h2>\n<ul>\n<li><strong>移動介助 (mobility assistance):</strong> support walking, transfer between bed and wheelchair, and turn bedridden residents every 2 hours to prevent pressure sores</li>\n<li><strong>レクリエーション (recreation):</strong> light exercise, singing, and crafts to stimulate residents' minds and muscles</li>\n<li><strong>バイタルチェック (vital checks):</strong> measure blood pressure, temperature, and weight, and enter the readings into records</li>\n<li><strong>記録 (records):</strong> log symptoms, bowel movements, urination, and food intake on forms — paperwork matters a lot in the Japanese system</li>\n</ul>\n<h2>The heart of the job: 報連相</h2>\n<p>Everything you observe must be \"reported,\" \"communicated,\" and \"consulted\" with the team's nurses — even small changes like a resident eating less. This system prevents mistakes that could affect residents' lives.</p>\n"
    }
  }
};

  const TR2 = {
  "obstacles-and-culture": {
    "ja": {
      "date": "2026年10月14日",
      "read": "5分で読めます",
      "title": "介護職の課題：気候・社会・日本の労働文化",
      "excerpt": "厳しい冬の寒さ、孤独、日本の労働文化の鉄の掟——タイ人が実際にぶつかる難しさを正直に語ります",
      "body": "\n<h2>課題その1：気候</h2>\n<p>日本の気候はタイとは大きく異なります。北部や信越の冬は氷点下で大雪、夏は蒸し暑く台風が頻繁、梅雨（6月〜7月）は常に湿気が多いです。介護施設では一年中冷暖房が効いています。体は気温と空気の乾燥の両方に適応する必要があります。</p>\n<h2>課題その2：社会</h2>\n<p>日本人は感情をタイ人のように直接的に表現しません。最初は同僚が冷たく感じられることもありますが、実際はただ距離を置いているだけです。関係を築くには週ではなく月単位の時間がかかります。また、外国人の中には最初の3〜6ヶ月に「異国での孤独」を強く感じる人も少なくありません。</p>\n<h2>課題その3：労働文化</h2>\n<ul>\n<li><strong>報連相：</strong> すべてを手順通りに報告しなければなりません。タイ式の「自分で処理してしまえば時間の節約」は日本の職場では通用しません</li>\n<li><strong>時間：</strong> 出勤5〜10分前が当たり前。遅刻は深刻な問題です</li>\n<li><strong>敬語：</strong> 高齢者や先輩には常に丁寧語を使います。高齢者にくだけた言葉を使うことは介護では深刻なミスです</li>\n<li><strong>我慢の文化：</strong> まだ「涙を飲んで他者のために」の文化が残る職場もあります。正しいストレス発散法を学ぶ必要があります</li>\n</ul>\n"
    },
    "en": {
      "date": "October 14, 2026",
      "read": "5 min read",
      "title": "Challenges of Care Work: Climate, Society, and Japanese Work Culture",
      "excerpt": "Brutal winters, loneliness, and the iron rules of Japanese work culture — an honest look at what Thais really struggle with",
      "body": "\n<h2>Challenge 1: Climate</h2>\n<p>Japan's climate differs hugely from Thailand's: winters in the north and Shinetsu regions drop below freezing with heavy snow; summers are hot and humid with frequent typhoons; and the rainy season (梅雨, June–July) is damp throughout. Care facilities run air conditioning all year. Your body must adapt to both the temperature and the dry air.</p>\n<h2>Challenge 2: Society</h2>\n<p>Japanese people don't express emotions as directly as Thais. At first, colleagues may seem cold — in reality, they're just keeping a polite distance. Building relationships takes months, not weeks. Many foreigners also experience intense \"loneliness abroad\" during the first 3–6 months.</p>\n<h2>Challenge 3: Work culture</h2>\n<ul>\n<li><strong>報連相:</strong> everything must be reported through proper channels. The Thai mindset of \"just handle it yourself to save time\" doesn't work in a Japanese workplace</li>\n<li><strong>Time:</strong> arriving 5–10 minutes early is the norm; being late is a serious issue</li>\n<li><strong>Politeness (けいご):</strong> you must always use polite language with residents and seniors. Using casual speech with an elderly person is a serious mistake in care work</li>\n<li><strong>Culture of endurance:</strong> some workplaces still carry the \"swallow your tears for others\" mentality — you must learn healthy ways to release stress</li>\n</ul>\n"
    }
  },
  "adaptation-guide": {
    "ja": {
      "date": "2026年10月14日",
      "read": "5分で読めます",
      "title": "適応ガイド：日本で働き、生き抜き、幸せになる方法",
      "excerpt": "渡航前から入国後1年まで、気候・社会・文化の課題を具体的に解決する方法",
      "body": "\n<h2>出発前：3つの準備</h2>\n<ul>\n<li><strong>体：</strong> 最低3ヶ月前から定期的な運動を。特に体幹と腕の筋肉を。持ち上げ・支えは一日中続きます</li>\n<li><strong>言語：</strong> ビザの最低レベルで止めないでください。渡航前にN3を目指せると理想的です。特に介護・医療の基本語彙を</li>\n<li><strong>心：</strong> 報連相、挨拶、基本マナーを学び、日本の介護施設の実際の映像を見てイメージを持っておきましょう</li>\n</ul>\n<h2>最初の1ヶ月：まず生き残る</h2>\n<ul>\n<li>最初の1週間で書類を片付けましょう — 住所登録、健康保険、銀行口座、SIMカード（このサイトの記事にチェックリストがあります）</li>\n<li>質の良い防寒着と滑りにくい靴を買いましょう。これは支出ではなく投資です</li>\n<li>チームの先輩とできるだけ親しくなりましょう。ゆっくり話してもらったり、もう一度実演してもらうことも遠慮なく</li>\n</ul>\n<h2>3〜6ヶ月後：自分の生活を築く</h2>\n<ul>\n<li>タイ人コミュニティや地域のサークルを見つけ、タイ語を話す場所を持ちましょう</li>\n<li>次の言語目標を設定：将来の介護福祉士のためのN2</li>\n<li>規則正しいストレス発散を — 運動、趣味、親しい人との会話。一人で抱え込まないこと</li>\n</ul>\n"
    },
    "en": {
      "date": "October 14, 2026",
      "read": "5 min read",
      "title": "Adaptation Guide: Surviving and Thriving in Japan",
      "excerpt": "Practical solutions for the climate, society, and culture challenges — from before you fly until your first year is done",
      "body": "\n<h2>Before you fly: prepare in 3 areas</h2>\n<ul>\n<li><strong>Body:</strong> exercise regularly for at least 3 months — focus on core and arm muscles; lifting and supporting continue all day</li>\n<li><strong>Language:</strong> don't stop at the visa minimum. Aiming for N3 before departure is ideal — especially basic care and medical vocabulary</li>\n<li><strong>Mind:</strong> study 報連相, greetings, and basic manners; watch real footage of Japanese care facilities to build a clear picture</li>\n</ul>\n<h2>The first month: survive first</h2>\n<ul>\n<li>Finish the paperwork in week one — address registration, health insurance, bank account, SIM card (checklists are in this site's articles)</li>\n<li>Buy quality winter clothing and non-slip shoes — this is an investment, not an expense</li>\n<li>Get as close as possible to your team's seniors; don't hesitate to ask them to speak slowly or demonstrate again</li>\n</ul>\n<h2>After 3–6 months: build your own life</h2>\n<ul>\n<li>Find Thai communities or local clubs so you have a place to speak Thai</li>\n<li>Set your next language goal: N2 for the future 介護福祉士 certification</li>\n<li>Release stress in a disciplined way — exercise, hobbies, talking with people close to you; don't bottle it up alone</li>\n</ul>\n"
    }
  },
  "future-of-care-2030": {
    "ja": {
      "date": "2026年10月14日",
      "read": "6分で読めます",
      "title": "日本の介護職の未来：今後10年の機会",
      "excerpt": "介護を取り巻く5つの変化と、公式データから読み解く将来の需要。人口推計・介護人材推計・外国人材の門戸拡大つき",
      "body": "\n<h2>すべてを動かす数字：人口と介護需要</h2>\n<p>総務省統計局が「敬老の日」に合わせて公表した2026年9月15日現在の推計によると、日本の65歳以上人口は<strong>3,624万人、総人口に占める割合は29.6％</strong>。統計開始以来の過去最高で、39か国中 世界最高の水準です。</p>\n<p>さらに重要なのは今後の動きです。団塊の世代が2026〜2030年にフルケアを必要とする後期高齢者へ入り、国立社会保障・人口問題研究所の将来推計では高齢化率は2040年ごろまで上昇し続けます。つまり介護の需要は一時的な波ではなく、少なくとも15〜20年続く構造的なものです。</p>\n\n<h2>この仕事を取り巻く5つの変化</h2>\n<p>日本の介護は「力仕事」から「スキルと心の仕事」へ急速に変わりつつあります。注目すべき変化は5つです。</p>\n<ul>\n<li><strong>1. テクノロジーが重労働を担う：</strong> 移乗ロボット、AI見守りシステム、スマートベッドが現場に本格導入され、介護士の身体的負担は減りつつあります。一方で「高齢者と向き合う対話力」の需要はむしろ高まっています</li>\n<li><strong>2. 処遇は政策で底上げされる：</strong> 国は介護報酬の引き上げと処遇改善加算によって介護職の賃金を段階的に押し上げています。全産業平均との格差は残るものの、賃金のトレンドは明確に上向きです</li>\n<li><strong>3. ケアの場は施設から地域へ：</strong> 「地域包括ケア」の政策により、デイサービス・訪問介護・小規模多機能型施設などが拡大。働き方の選択肢が多様化しています</li>\n<li><strong>4. 外国人人材への門戸が拡大：</strong> 2019年に始まった特定技能に介護分野が含まれ、2024年には介護が特定技能2号の対象に追加されました。在留期間の事実上の無制限、家族帯同、永住権への道が開かれ、2025年4月からは訪問介護も対象になりました</li>\n<li><strong>5. 仕事の範囲が広がる：</strong> 認知症ケア、看取り（終末期ケア）、リハビリテーション支援が介護職の重要な領域に。これらのスキルは今後さらに評価されます</li>\n</ul>\n\n<h2>この職業の未来の需要はどう見えるか</h2>\n<p>厚生労働省の第9期介護保険事業計画（2024〜2026年度）の集計では、介護職員の必要数は<strong>2026年度に約240万人、2040年度に約272万人</strong>。基準の2022年度（約215万人）と比べると、このままの流れでは2026年度に約25万人、2040年度には約57万人が不足する計算です。</p>\n<p>労働市場の指標も同じことを示しています。介護関係職種の有効求人倍率は約3.7倍に対し、全職種平均は約1.0倍。「介護職は常に仕事を選べる側であり、資格と経験を持つ人材は市場で優位に立つ」——これがデータが示す未来です。</p>\n<ul>\n<li><strong>仕事が消えるリスクは極めて低い：</strong> 高齢社会が続く限り、介護職は日本の福祉システムに不可欠です</li>\n<li><strong>処遇交渉力は上がる：</strong> 国家資格と実務経験を持つ介護職員の待遇は、政策と人手不足の両方で押し上げられ続けます</li>\n<li><strong>スキルの値上がり：</strong> 認知症ケア、終末期ケア、介護テクノロジーの知識は、施設が費用をかけてでも求める専門性になります</li>\n</ul>\n\n<h2>変化に備えるために</h2>\n<ul>\n<li>認知症ケアや終末期ケアの現場で活きる日本語力 N2〜N3</li>\n<li>移乗機器、見守りセンサー、電子記録システムなど、介護テクノロジーの基礎知識</li>\n<li>介護を「専門職」として捉える姿勢。日本の制度は、専門性に見合った対価を支払う方向へ動いています</li>\n</ul>\n\n<h2>参考情報</h2>\n<p>この記事のデータは以下の公式情報に基づいています（詳細はサイトの「参考情報」ページもご覧ください）</p>\n<ul class=\"ref-list\">\n<li>総務省統計局「統計からみたわが国の高齢者（令和8年）」 — 65歳以上3,624万人（29.6％、2026年9月15日現在） · <a href='https://www.stat.go.jp/' target='_blank' rel='noopener'>www.stat.go.jp</a></li>\n<li>厚生労働省「第9期介護保険事業計画に基づく介護職員の必要数」 — 2026年度 約240万人／2040年度 約272万人 · <a href='https://www.mhlw.go.jp/' target='_blank' rel='noopener'>www.mhlw.go.jp</a></li>\n<li>国立社会保障・人口問題研究所「日本の将来推計人口（令和5年推計）」 — 2040年までの高齢化の見通し · <a href='https://www.ipss.go.jp/' target='_blank' rel='noopener'>www.ipss.go.jp</a></li>\n<li>出入国在留管理庁・特定技能ポータルサイト — 介護分野の特定技能2号への追加（2024年）、訪問介護への拡大（2025年4月） · <a href='https://www.ssw.go.jp/' target='_blank' rel='noopener'>www.ssw.go.jp</a></li>\n</ul>\n"
    },
    "en": {
      "date": "October 14, 2026",
      "read": "6 min read",
      "title": "The Future of Care Work in Japan: Opportunities in the Next 10 Years",
      "excerpt": "Five big shifts reshaping care work in Japan and what future demand looks like, based on official statistics and policy",
      "body": "\n<h2>The numbers behind everything: population and care demand</h2>\n<p>According to the Statistics Bureau of Japan's population estimate released for Respect-for-the-Aged Day (September 15, 2026), Japan's population aged 65+ is <strong>36.24 million, or 29.6% of the total population</strong> — an all-time record, and the highest share in the world among the 39 countries with comparable data.</p>\n<p>What matters even more is the trajectory. Tens of millions of baby boomers (団塊の世代) will enter the age of full long-term care between 2026 and 2030, and the National Institute of Population and Social Security Research projects the aging rate will keep rising until around 2040. Japan's need for eldercare is no temporary wave — it is a structural trend lasting at least the next 15–20 years.</p>\n\n<h2>Five big shifts reshaping this profession</h2>\n<p>Care work in Japan is rapidly changing from manual labor to skilled, people-centered work. Anyone considering this field should understand these five shifts.</p>\n<ul>\n<li><strong>1. Technology is taking over the heavy labor:</strong> Transfer robots, AI monitoring systems, and smart beds are being deployed in real facilities. The lifting and supporting that once injured caregivers is shrinking — while demand for communication skills and understanding of the elderly is growing</li>\n<li><strong>2. Wages and benefits are being lifted by policy:</strong> The government keeps raising care service fees (介護報酬) and the Care Worker Treatment Improvement Add-on (処遇改善加算). Care wages still trail the all-industry average, but the trend is clearly upward</li>\n<li><strong>3. Care is moving from large facilities into communities:</strong> The Community Comprehensive Care (地域包括ケア) policy is pushing services toward people's homes — day services, home-visit care, and small multifunctional units — creating more diverse ways to work</li>\n<li><strong>4. Doors for foreign workers keep opening wider:</strong> The Specified Skilled Worker (特定技能) visa has included care since 2019. In 2024, care was added to SSW No. 2, allowing effectively indefinite stay, job changes, and bringing family — and since April 2025 home-visit care has been included too</li>\n<li><strong>5. The job is broader than daily-life assistance:</strong> Dementia care (認知症ケア), end-of-life care (看取り), and rehabilitation support are now core areas of the work — skills that will only grow in value</li>\n</ul>\n\n<h2>What future demand for this career looks like</h2>\n<p>The Ministry of Health, Labour and Welfare's 9th Long-term Care Insurance Business Plan (FY 2024–2026) is explicit: Japan will need about <strong>2.40 million care workers in FY 2026 and 2.72 million in FY 2040</strong>. Compared with the baseline workforce (about 2.15 million in FY 2022), that means a shortfall of roughly <strong>250,000 workers by 2026 and 570,000 by 2040</strong> if nothing changes.</p>\n<p>Labor-market indicators tell the same story: the job-openings-to-applicants ratio for care occupations is about 3.7, versus roughly 1.0 for all occupations. In plain terms — caregivers will always have positions to choose from, and those with language skills and certification will be in demand rather than competing for jobs.</p>\n<ul>\n<li><strong>The risk of this job disappearing is extremely low:</strong> as long as the aging society continues, caregivers remain indispensable to Japan's welfare system</li>\n<li><strong>Bargaining power on pay will improve:</strong> certified, experienced caregivers will receive better terms year after year, driven by both policy and shortage</li>\n<li><strong>Skills appreciate:</strong> expertise in dementia care, end-of-life care, and care technology is something organizations will pay a premium for</li>\n</ul>\n\n<h2>How to prepare for these changes</h2>\n<ul>\n<li>Japanese at N2–N3 level, enough to work confidently with dementia patients and read care documentation</li>\n<li>Foundational knowledge of care technology: transfer equipment, monitoring sensors, electronic records</li>\n<li>A mindset that treats caregiving as a profession, not general labor — Japan's system is moving toward paying for expertise</li>\n</ul>\n\n<h2>References</h2>\n<p>This article is based on the following official sources (see also the site's References page)</p>\n<ul class=\"ref-list\">\n<li>Statistics Bureau of Japan — 'The Elderly in Japan' (2026 edition): 36.24M aged 65+ (29.6%), Sept 15, 2026 · <a href='https://www.stat.go.jp/' target='_blank' rel='noopener'>www.stat.go.jp</a></li>\n<li>Ministry of Health, Labour and Welfare — Care worker demand under the 9th LTCI plan: 2.40M (FY2026) / 2.72M (FY2040) · <a href='https://www.mhlw.go.jp/' target='_blank' rel='noopener'>www.mhlw.go.jp</a></li>\n<li>National Institute of Population and Social Security Research — Population Projections for Japan (2023): aging trends to 2040 · <a href='https://www.ipss.go.jp/' target='_blank' rel='noopener'>www.ipss.go.jp</a></li>\n<li>Immigration Services Agency / SSW Portal — Care added to Specified Skilled Worker No. 2 (2024), home-visit care included (Apr 2025) · <a href='https://www.ssw.go.jp/' target='_blank' rel='noopener'>www.ssw.go.jp</a></li>\n</ul>\n"
    }
  }
};
  Object.assign(TR, TR2);

  /* ---------- Data: posts ---------- */
  const POSTS = [
  {
    "id": "why-care-work-japan",
    "tag": "intro",
    "icon": "未",
    "l10n": {
      "th": {
        "date": "14 ตุลาคม 2026",
        "read": "อ่าน 12 นาที",
        "title": "ทำไมต้องทำงานสายงานบริบาลที่ญี่ปุ่น: คู่มือฉบับสมบูรณ์สำหรับคนไทย",
        "excerpt": "เกริ่นอาชีพ วิเคราะห์ปัญหาสังคมผู้สูงอายุ คุณสมบัติ หน้าที่ อุปสรรค แนวทางปรับตัว อนาคต และสรุปทุกอย่างในบทความเดียว",
        "body": "\n<h2 id=\"sec-why\">ทำไมต้องทำงานสายงานบริบาลที่ญี่ปุ่น</h2>\n<p>ญี่ปุ่นคือประเทศที่ให้ค่าตอบแทนสายบริบาลสูงที่สุดแห่งหนึ่งในเอเชีย ผู้ดูแลผู้สูงอายุ (介護士) ถือเป็นอาชีพที่ได้รับการยอมรับทางสังคม มีระบบสวัสดิการครบถ้วน เส้นทางเติบโตชัดเจน และที่สำคัญที่สุดคือ <strong>ประเทศนี้ต้องการคนอย่างเรามาก</strong> — ความต้องการไม่ได้มาจากเศรษฐกิจชั่วคราว แต่มาจากโครงสร้างประชากรที่เปลี่ยนไปถาวร</p>\n\n<h2 id=\"sec-problem\">ปัญหา: สังคมญี่ปุ่น คนแก่เยอะ จึงต้องการบริบาล</h2>\n<p>ญี่ปุ่นกลายเป็น「สังคมซูเปอร์อายุยืน」มานานหลายปีแล้ว ประชากรอายุ 65 ปีขึ้นไปเกิน 29% ของทั้งประเทศ และคาดการณ์ว่าจะทะลุ 30% ในเร็ว ๆ นี้ ขณะที่อัตราการเกิดใหม่ต่ำต่อเนื่อง ทำให้คนวัยทำงานไม่เพียงพอกับจำนวนผู้สูงอายุที่ต้องดูแล</p>\n<p>ผลที่ตามมาคือ สถานดูแลผู้สูงอายุ (介護施設) ทั่วประเทศประสบปัญหาขาดแคลนผู้ดูแลอย่างรุนแรง หลายแห่งต้องปฏิเสธผู้สมัครเข้าพักเพราะไม่มีเจ้าหน้าที่ดูแลเพียงพอ นี่คือเหตุผลที่รัฐบาลญี่ปุ่นออกนโยบายรับแรงงานต่างชาติสายบริบาลอย่างจริงจัง ผ่านวีซ่า 特定技能 (Specified Skilled Worker) และเส้นทางอื่น ๆ ที่เปิดกว้างขึ้นทุกปี</p>\n\n<h2 id=\"sec-qualify\">คุณสมบัติของผู้ทำงานบริบาล</h2>\n<p>โดยทั่วไป ผู้สมัครงานบริบาลในญี่ปุ่นต้องมีคุณสมบัติหลักดังนี้</p>\n<ul>\n<li><strong>อายุ:</strong> ส่วนใหญ่รับอายุ 18–40 ปี (แล้วแต่บริษัท/สถานประกอบการ) ช่วงอายุที่ได้รับความนิยมมากที่สุดคือ 22–35 ปี</li>\n<li><strong>สุขภาพร่างกาย:</strong> แข็งแรง ไม่มีโรคติดต่อร้ายแรง ไม่มีโรคที่เป็นข้อจำกัดในการยกของหรือการช่วยเหลือผู้ป่วย เพราะงานบริบาลต้องใช้แรงกายตลอดวัน — ช่วยพลิกตัวผู้สูงอายุ ช่วยย้ายจากเตียงไปรถเข็น เป็นต้น</li>\n<li><strong>สายตาและการได้ยิน:</strong> ต้องปกติหรือแก้ไขได้ด้วยแว่น/เครื่องช่วยฟัง เพราะงานดูแลต้องสังเกตอาการผู้ดูแลตลอดเวลา</li>\n<li><strong>ภาษาญี่ปุ่น:</strong> ขั้นต่ำสำหรับวีซ่า SSW คือผ่านการทดสอบระดับพื้นฐาน (JLPT N4 หรือ JFT-Basic) แต่เพื่อทำงานจริงอย่างมีความสุข ควรมุ่งเป้า N2</li>\n<li><strong>ใจรักงานดูแลผู้คน:</strong> ผู้สัมภาษณ์ญี่ปุ่นให้น้ำหนักกับแรงจูงใจมาก — คนที่บอกได้ชัดว่าอยากดูแลผู้สูงอายุจริง ๆ มีโอกาสผ่านสูงกว่าเสมอ</li>\n</ul>\n\n<h2 id=\"sec-duty\">หน้าที่ของงานบริบาล</h2>\n<p>งานบริบาล (介護) ไม่ใช่แค่ \"เฝ้าผู้สูงอายุ\" แต่ครอบคลุมหน้าที่ที่เป็นมาตรฐานดังนี้</p>\n<ul>\n<li><strong>ช่วยเหลือการดำรงชีวิตประจำวัน (ADL):</strong> ช่วยตัวเองรับประทานอาหาร ช่วยอาบน้ำ แปรงฟัน แต่งตัว ช่วยเข้าห้องน้ำ และทำความสะอาดร่างกาย</li>\n<li><strong>ช่วยการเคลื่อนไหว:</strong> พลิกตัวบนเตียง ย้ายจากเตียงสู่รถเข็น พยุงเดิน ป้องกันการหกล้ม</li>\n<li><strong>สังเกตและบันทึกอาการ:</strong> วัดความดัน วัดไข้ สังเกตอาการผิดปกติ บันทึกลงแบบฟอร์มประจำวัน และรายงานพยาบาลเมื่อพบสิ่งผิดปกติ (ระบบ「報連相」)</li>\n<li><strong>กิจกรรมฟื้นฟู (レクリエーション):</strong> พาผู้สูงอายุทำกิจกรรมกลุ่ม ออกกำลังกายเบา ๆ งานอดิเรก เพื่อกระตุ้นสมองและกล้ามเนื้อ</li>\n<li><strong>ทำความสะอาดพื้นที่:</strong> ดูแลความสะอาดห้องพัก พื้นที่ส่วนกลาง และเครื่องใช้ของผู้ดูแล</li>\n</ul>\n\n<h2 id=\"sec-obstacle\">อุปสรรคการทำงานบริบาล</h2>\n<p>แม้อาชีพนี้น่าสนใจ แต่ควรรู้เรื่องท้าทายล่วงหน้า เพื่อเตรียมใจให้พร้อม</p>\n<ul>\n<li><strong>อากาศ:</strong> ญี่ปุ่นมีทั้งหนาวจัด (ติดลบในฤดูหนาวของภูมิภาคเหนือ/ชินเอ็ตสึ) ร้อนชื้นในฤดูร้อน และพายูเข้าบ่อย ร่างกายจากเมืองไทยต้องใช้เวลาปรับตัว พิเศษคือที่ทำงานมักเปิดแอร์ตลอดปี</li>\n<li><strong>สังคม:</strong> มิตรภาพกับเพื่อนร่วมงานญี่ปุ่นใช้เวลาสร้างนานกว่า ช่วงแรกอาจรู้สึกโดดเดี่ยว คนญี่ปุ่นระวังตัวเรื่องการพูดตรง ๆ เราต้องเรียนรู้อ่านอาการ</li>\n<li><strong>วัฒนธรรม:</strong> ระบบ「報連相」(รายงาน–ติดต่อ–ปรึกษา) ละเอียดมาก เวลาทำงาน มารยาท การพูดจาแบบเกรดขั้น (けいご/คำสุภาพ) คือสิ่งที่คนต่างชาติต้องเรียนใหม่เกือบทั้งหมด</li>\n<li><strong>ภาษา:</strong> คำศัพท์การดูแลผู้สูงอายุและการแพทย์มีมาก และผู้สูงอายุบางท่านพูดสำเนียงท้องถิ่นที่ฟังยาก</li>\n</ul>\n\n<h2 id=\"sec-adapt\">แนวทางปรับตัว</h2>\n<ul>\n<li><strong>เตรียมร่างกายก่อนเดินทาง:</strong> ออกกำลังกายสม่ำเสมอ เพราะงานบริบาลใช้แรงยกและพยุงเป็นประจำ ร่างกายแข็งแรงคือทุนที่สำคัญที่สุด</li>\n<li><strong>เรียนภาษาให้เกินเกณฑ์ขั้นต่ำ:</strong> อย่าหยุดแค่ N4 สำหรับสมัครวีซ่า ตั้งเป้า N2–N3 ก่อนบิน ชีวิตจะง่ายขึ้นมาก และมีสิทธิ์เงินเดือนสูงกว่า</li>\n<li><strong>ศึกษาวัฒนธรรมการทำงานญี่ปุ่น:</strong> เรียนรู้ 報連相 การทักทาย (挨拶) และการใช้คำสุภาพล่วงหน้า จะช่วยให้เพื่อนร่วมงานเปิดใจเร็วขึ้น</li>\n<li><strong>เตรียมเสื้อผ้าสำหรับทุกฤดู:</strong> โดยเฉพาะชุดกันหนาวคุณภาพดีสำหรับฤดูหนาว อย่าประหยัดตรงนี้</li>\n<li><strong>รักษาสุขภาพจิต:</strong> ปรับตัวกับความโดดเดี่ยวด้วยการคุยกับครอบครัวสม่ำเสมอ หากามิกาเซะ (ชมรม) คนไทยในพื้นที่ และอย่าอายที่จะขอความช่วยเหลือจากรุ่นพี่ที่ทำงาน</li>\n</ul>\n\n<h2 id=\"sec-future\">อนาคตของงานบริบาล</h2>\n<p>อนาคตของอาชีพนี้สว่างกว่าที่หลายคนคิด ด้วยเหตุผลเชิงโครงสร้าง 3 ข้อ</p>\n<ul>\n<li><strong>ความต้องการยาวต่อเนื่องอย่างน้อย 20 ปี:</strong> กลุ่มคนเกิดบูมหลังสงคราม (団塊の世代) จะเข้าสู่วัยที่ต้องดูแลเต็มรูปแบบภายในปี 2030 ความต้องการผู้ดูแลจึงไม่ใช่คลื่นชั่วคราว</li>\n<li><strong>เส้นทางเติบโตชัดเจน:</strong> ผู้ดูแลทั่วไป → ผู้ดูแลมีใบประกอบ 介護福祉士 → หัวหน้าทีม → ผู้จัดการสถานดูแล แต่ละขั้นเงินเดือนเพิ่มขึ้นชัดเจน</li>\n<li><strong>นโยบายรัฐเปิดกว้างขึ้นเรื่อย ๆ:</strong> เงื่อนไขการพาครอบครัว การต่อวีซ่าระยะยาว และเส้นทางสู่ถิ่นฐานถาวร (永住) สำหรับคนสายบริบาลถูกผ่อนปรนลงอย่างต่อเนื่อง</li>\n</ul>\n<p>สำหรับคนไทยที่เริ่มเตรียมตัวตั้งแต่ตอนนี้ โอกาสได้เป็นฝ่ายเลือกงาน — ไม่ใช่เป็นฝ่ายถูกเลือก — สูงมากในช่วง 5–10 ปีข้างหน้า</p>\n\n<h2 id=\"sec-summary\">สรุป</h2>\n<p>งานบริบาลในญี่ปุ่นคืออาชีพที่ตลาดต้องการสูง ค่าตอบแทนดี และอนาคตยาวไกล โดยมีเงื่อนไขหลักเพียงข้อเดียวคือ <strong>เตรียมตัวให้พร้อม</strong> — ทั้งร่างกาย ภาษา และใจ ผู้ที่เริ่มวางแผนล่วงหน้า ศึกษาข้อมูลจากแหล่งทางการ และปรับตัวกับวัฒนธรรมญี่ปุ่นอย่างตั้งใจ มักประสบความสำเร็จและใช้ชีวิตในญี่ปุ่นได้อย่างมีความสุข</p>"
      },
      "ja": {
        "date": "2026年10月14日",
        "read": "12分で読めます",
        "title": "なぜ日本で介護の仕事を選ぶのか：タイ人のための完全ガイド",
        "excerpt": "職業紹介、高齢化問題の分析、資格、仕事内容、課題、適応方法、将来性まで、すべてを1本の記事にまとめました",
        "body": "\n<h2 id=\"sec-why\">なぜ日本で介護の仕事を選ぶのか</h2>\n<p>日本はアジアでもトップクラスの介護報酬を誇る国です。介護士は社会的に尊重され、福利厚生も充実し、キャリアパスも明確です。そして何より<strong>日本は私たちのような人材を必要としています</strong>。その需要は一時的な景気ではなく、永続的な人口構造の変化に由来します。</p>\n<h2 id=\"sec-problem\">課題：高齢化社会の日本は介護人材を必要とする</h2>\n<p>日本は長年「超高齢社会」を迎えています。65歳以上の人口は全国の29％を超え、近々30％に達すると予測されています。出生率の低下が続く中、働き手の数は高齢者を十分に介護できる水準まで減っています。</p>\n<p>その結果、全国の介護施設は深刻な人材不足に悩まされています。職員が足りず入居希望者を断らざるを得ない施設も少なくありません。これが日本政府が特定技能（Specified Skilled Worker）などの在留資格を通じて、外国人介護人材の受け入れに本腰を入れる理由です。</p>\n<h2 id=\"sec-qualify\">介護職に必要な資格</h2>\n<p>一般的に、日本の介護職に応募するには以下の条件が求められます。</p>\n<ul>\n<li><strong>年齢：</strong> 多くの場合18〜40歳（会社・施設による）。最も歓迎されるのは22〜35歳です</li>\n<li><strong>健康状態：</strong> 重い感染症がなく、介護や患者の移動に支障となる疾患がないこと。介護は丸一日中、人を支えたり運んだりする体力を要する仕事です</li>\n<li><strong>視力・聴力：</strong> 正常、または眼鏡・補聴器で補正できること。介護では常に被介護者の状態を観察する必要があります</li>\n<li><strong>日本語：</strong> 特定技能ビザの最低条件は基礎レベルの試験合格（JLPT N4またはJFT-Basic）。ただし実際に楽しく働くにはN2を目指すべきです</li>\n<li><strong>人をケアする心：</strong> 日本の面接では動機が非常に重視されます。「本当に高齢者をケアしたい」と明確に語れる人が合格しやすいです</li>\n</ul>\n<h2 id=\"sec-duty\">介護の仕事内容</h2>\n<p>介護はただ「高齢者の見守り」をする仕事ではありません。主な業務は以下の通りです。</p>\n<ul>\n<li><strong>日常生活動作（ADL）の支援：</strong> 食事介助、入浴介助、歯磨き、着替え、排泄介助、清拭</li>\n<li><strong>移動の支援：</strong> 床上での体位変換、ベッドと車椅子の間の移乗、歩行介助、転倒防止</li>\n<li><strong>状態観察と記録：</strong> 血圧・体温の測定、異常の発見、日次フォームへの記録、異常時は看護師へ報告（報連相）</li>\n<li><strong>レクリエーション：</strong> 高齢者のグループ活動、軽い運動、趣味活動の支援。脳と筋肉を刺激します</li>\n<li><strong>環境整備：</strong> 居室や共有スペース、介護用具の清掃</li>\n</ul>\n<h2 id=\"sec-obstacle\">介護職の課題</h2>\n<p>この仕事は魅力的ですが、事前に知っておくべき挑戦もあります。</p>\n<ul>\n<li><strong>気候：</strong> 日本は厳しい寒さ（北部や信越では冬に氷点下）から夏の蒸し暑さ、頻繁な台風まで様々です。タイから来た体は適応に時間がかかります。職場は一年中冷暖房が効いています</li>\n<li><strong>社会：</strong> 日本人の同僚との親交はタイより時間がかかります。最初は孤独に感じることも。日本人は遠慮する文化なので、空気を読む力が求められます</li>\n<li><strong>文化：</strong> 「報連相」（報告・連絡・相談）は非常に細かく、勤務時間、マナー、敬語は外国人がほぼすべて学び直す必要があります</li>\n<li><strong>言語：</strong> 介護・医療の専門用語は多く、高齢者の中には難しい方言を話す方もいます</li>\n</ul>\n<h2 id=\"sec-adapt\">適応のためのガイド</h2>\n<ul>\n<li><strong>出発前の体づくり：</strong> 定期的な運動を。介護は持ち上げ・支えの連続で、健康な体が最大の資産です</li>\n<li><strong>最低条件で止まらない言語学習：</strong> ビザのためのN4で止めず、渡航前にN2〜N3を目指せば生活は格段に楽になり、給与も高くなります</li>\n<li><strong>日本の労働文化の学習：</strong> 報連相、挨拶、敬語を事前に学べば、同僚が早く心を開きます</li>\n<li><strong>全季節対応の服：</strong> 特に冬用の上質な防寒着は不可欠。ここはケチらないでください</li>\n<li><strong>メンタルヘルスの維持：</strong> 家族と定期的に話し、現地のタイ人コミュニティやサークルを見つけ、先輩に助けを求めることも遠慮なく</li>\n</ul>\n<h2 id=\"sec-future\">介護職の未来</h2>\n<p>この職業の未来は多くの人が思う以上に明るいです。その理由は構造的な3つです。</p>\n<ul>\n<li><strong>少なくとも20年間の継続的な需要：</strong> 団塊の世代が2030年までにフルケアを必要とする年齢に入ります。介護人材の需要は一時的な波ではありません</li>\n<li><strong>明確なキャリアパス：</strong> 一般介護職 → 介護福祉士 → リーダー → 施設マネージャー。各段階で給与が明確に上がります</li>\n<li><strong>国家による門戸の拡大：</strong> 家族帯同、長期ビザ、永住権への道は年々緩和され続けています</li>\n</ul>\n<p>今から準備を始めるタイ人にとって、今後5〜10年は「仕事に選ばれる」のではなく「仕事を選ぶ」側になれるチャンスが非常に高い時期です。</p>\n<h2 id=\"sec-summary\">まとめ</h2>\n<p>日本の介護職は需要が高く、報酬も良く、将来性もある職業です。条件はたった一つ、<strong>準備を整えること</strong>——体と、言語と、心。計画的に準備し、公式機関の情報を確認し、日本の文化に誠実に適応した人は、多くの場合成功し、日本で幸せに暮らしています。</p>\n"
      },
      "en": {
        "date": "October 14, 2026",
        "read": "12 min read",
        "title": "Why Work in Care in Japan: The Complete Guide for Thais",
        "excerpt": "Career intro, analysis of the aging-society problem, requirements, duties, challenges, adaptation tips, and future outlook — everything summarized in one article",
        "body": "\n<h2 id=\"sec-why\">Why work in care in Japan</h2>\n<p>Japan is one of the highest-paying countries in Asia for care work. Caregivers (介護士) are respected, benefits are comprehensive, and career paths are clear — and above all, <strong>this country genuinely needs people like us</strong>. The demand comes not from a temporary economic cycle but from a permanent shift in population structure.</p>\n<h2 id=\"sec-problem\">The problem: Japan's aging society needs caregivers</h2>\n<p>Japan has been a \"super-aged society\" for years. People aged 65+ exceed 29% of the population and are expected to top 30% soon. With the birth rate low year after year, there aren't enough working-age people to care for all the elderly.</p>\n<p>As a result, eldercare facilities (介護施設) nationwide suffer severe staff shortages; many must turn away applicants because they lack the staff to look after them. This is why the Japanese government actively recruits foreign care workers via the Specified Skilled Worker (特定技能) visa and other pathways that open wider every year.</p>\n<h2 id=\"sec-qualify\">Requirements for care work</h2>\n<p>In general, applicants for care work in Japan need the following:</p>\n<ul>\n<li><strong>Age:</strong> usually 18–40 (varies by employer); the most sought-after range is 22–35</li>\n<li><strong>Physical health:</strong> no serious infectious diseases and no conditions that limit lifting or assisting patients — care work uses physical strength all day: turning residents, transferring them from bed to wheelchair, and more</li>\n<li><strong>Sight and hearing:</strong> normal, or correctable with glasses/hearing aids, since you must observe residents' conditions constantly</li>\n<li><strong>Japanese:</strong> the SSW visa minimum is passing the basic test (JLPT N4 or JFT-Basic), but aim for N2 to actually enjoy the work</li>\n<li><strong>A genuine heart for caring:</strong> Japanese interviewers weigh motivation heavily — those who clearly want to care for the elderly always have a better chance of passing</li>\n</ul>\n<h2 id=\"sec-duty\">Duties of care work</h2>\n<p>Care work (介護) is not just \"watching over the elderly.\" Standard duties include:</p>\n<ul>\n<li><strong>Assisting daily living (ADL):</strong> helping with meals, bathing, brushing teeth, dressing, toileting, and personal hygiene</li>\n<li><strong>Mobility assistance:</strong> turning in bed, transferring bed↔wheelchair, supporting walks, preventing falls</li>\n<li><strong>Observation and records:</strong> measuring blood pressure and temperature, spotting abnormalities, logging daily forms, and reporting to nurses (報連相)</li>\n<li><strong>Recreational activities (レクリエーション):</strong> group activities, light exercise, and hobbies to stimulate mind and muscle</li>\n<li><strong>Cleaning:</strong> keeping residents' rooms, common areas, and equipment clean</li>\n</ul>\n<h2 id=\"sec-obstacle\">Challenges of care work</h2>\n<p>This career is attractive, but know the challenges in advance to prepare yourself:</p>\n<ul>\n<li><strong>Climate:</strong> Japan ranges from severe cold (below freezing in northern/Shinetsu winters) to hot, humid summers with frequent typhoons. A Thai body needs time to adjust; workplaces are air-conditioned all year</li>\n<li><strong>Society:</strong> Friendships with Japanese colleagues take longer to build than in Thailand; you may feel lonely at first. Japanese people are indirect, so you must learn to read the air</li>\n<li><strong>Culture:</strong> The 報連相 (report–contact–consult) system is very detailed; work hours, manners, and keigo politeness levels are things foreigners must relearn almost entirely</li>\n<li><strong>Language:</strong> Care and medical vocabulary is vast, and some elderly people speak hard-to-understand regional dialects</li>\n</ul>\n<h2 id=\"sec-adapt\">How to adapt</h2>\n<ul>\n<li><strong>Build your body before departure:</strong> exercise regularly — lifting and supporting are constant; a strong body is your most important asset</li>\n<li><strong>Study beyond the visa minimum:</strong> don't stop at N4; target N2–N3 before flying and life becomes much easier, with higher pay</li>\n<li><strong>Learn Japanese work culture:</strong> learn 報連相, greetings (挨拶), and polite speech in advance — colleagues will open up faster</li>\n<li><strong>Pack for all seasons:</strong> especially quality winter wear; don't skimp here</li>\n<li><strong>Protect your mental health:</strong> talk to family regularly, find Thai communities or clubs, and never hesitate to ask senior coworkers for help</li>\n</ul>\n<h2 id=\"sec-future\">The future of care work</h2>\n<p>The future of this career is brighter than many think, for three structural reasons:</p>\n<ul>\n<li><strong>Demand continues for at least 20 years:</strong> the post-war baby boom generation (団塊の世代) will reach full-care age by 2030 — demand is no temporary wave</li>\n<li><strong>Clear growth path:</strong> general caregiver → certified 介護福祉士 → team leader → facility manager, with clear pay rises at each step</li>\n<li><strong>Policy keeps opening up:</strong> rules on bringing family, long-term visas, and permanent residency (永住) for care workers keep easing year by year</li>\n</ul>\n<p>For Thais who start preparing now, the odds are high that in the next 5–10 years you'll be the one choosing the job — not the one being chosen.</p>\n<h2 id=\"sec-summary\">Summary</h2>\n<p>Care work in Japan is a high-demand, well-paid career with a long future. The one key condition is <strong>be prepared</strong> — body, language, and mind. Those who plan ahead, verify information from official sources, and sincerely adapt to Japanese culture usually succeed and live happily in Japan.</p>\n"
      }
    }
  },
  {
    "id": "qualification-checklist",
    "tag": "qualify",
    "icon": "条",
    "l10n": {
      "th": {
        "date": "14 ตุลาคม 2026",
        "read": "อ่าน 4 นาที",
        "title": "คุณสมบัติผู้สมัครงานบริบาลญี่ปุ่น: เช็กลิสต์ก่อนสมัคร",
        "excerpt": "อายุ สุขภาพร่างกาย เอกสาร และคุณสมบัติที่บริษัทญี่ปุ่นต้องการจริง ๆ พร้อมวิธีเตรียมตัวให้ผ่านเกณฑ์",
        "body": "\n<h2>คุณสมบัติพื้นฐานที่ต้องมี</h2>\n<p>แม้แต่ละบริษัทจะกำหนดต่างกันเล็กน้อย แต่เกณฑ์หลักของงานบริบาลในญี่ปุ่นมีดังนี้</p>\n<ul>\n<li><strong>อายุ 18–40 ปี</strong> — ช่วงที่บริษัทนิยมสุดคือ 22–35 ปี อายุเยอะกว่านี้ยังสมัครได้บางเส้นทางโดยเฉพาะคนมีประสบการณ์ดูแลตรง</li>\n<li><strong>สุขภาพร่างกายแข็งแรง</strong> — ต้องผ่านการตรวจสุขภาพก่อนเดินทาง ไม่มีวัณโรค โรคติดต่อร้ายแรง หรือโรคที่ขัดขวางการยกพยุงผู้ดูแล</li>\n<li><strong>น้ำหนักและรูปร่างเหมาะกับงาน</strong> — งานบริบาลต้องยกของหนักและพยุงตัวคนเป็นประจำ ร่างกายต้องไม่มีข้อจำกัดทางกายภาพ</li>\n<li><strong>สายตา การได้ยินปกติ</strong> — หรือแก้ไขได้ด้วยแว่นและเครื่องช่วยฟัง</li>\n<li><strong>ไม่มีประวัติอาชญากรรม</strong> — ต้องขอหนังสือรับรองความประพฤติ (Police Clearance) ประกอบการยื่นวีซ่า</li>\n</ul>\n<h2>คุณสมบัติเสริมที่ทำให้เข้าตาบริษัท</h2>\n<ul>\n<li>วุฒิ ปวช./ปวส./ป.ตรี สาขาการพยาบาล การดูแลผู้สูงอายุ หรือสาขาที่เกี่ยวข้อง</li>\n<li>ประสบการณ์ดูแลผู้สูงอายุหรือผู้ป่วย แม้จากการดูแลญาติหรืองานอาสาสมัคร</li>\n<li>ผ่านการทดสอบภาษาญี่ปุ่นระดับพื้นฐาน (JLPT N4 หรือ JFT-Basic) สำหรับเส้นทาง SSW</li>\n<li>ใบรับรองผู้ดูแลผู้สูงอายุจากไทย (เช่น NC ผู้ดูแลผู้สูงอายุ ของกรมพัฒนาฝีมือแรงงาน) ถือเป็นแต้มต่อ</li>\n</ul>"
      },
      "ja": {
        "date": "2026年10月14日",
        "read": "4分で読めます",
        "title": "日本の介護職の応募資格：応募前のチェックリスト",
        "excerpt": "年齢、健康状態、書類、そして日本の会社が実際に求める資格。合格ラインに達するための準備方法つき",
        "body": "\n<h2>必須の基本資格</h2>\n<p>会社ごとに細部は異なりますが、日本の介護職の主な基準は以下の通りです。</p>\n<ul>\n<li><strong>年齢18〜40歳</strong> — 最も歓迎されるのは22〜35歳。それ以上の年齢でも、介護経験者など一部の経路では応募可能です</li>\n<li><strong>健康な身体</strong> — 渡航前の健康診断が必要。結核・重い感染症、または介護の持ち上げ・支えを妨げる疾患がないこと</li>\n<li><strong>仕事に適した体重・体型</strong> — 介護は重いものを運び、人を支える仕事。身体的な制限があってはいけません</li>\n<li><strong>正常な視力・聴力</strong> — または眼鏡・補聴器で補正できること</li>\n<li><strong>犯罪記録なし</strong> — ビザ申請に警察発行の無犯罪証明書（Police Clearance）が必要です</li>\n</ul>\n<h2>会社の目に留まる強みになる資格</h2>\n<ul>\n<li>看護・高齢者介護など関連分野の高等専門学校・専門学校・大学の学位</li>\n<li>高齢者や患者の介護経験。親族の介護やボランティアでも評価されます</li>\n<li>特定技能経路で必要な基礎日本語試験（JLPT N4またはJFT-Basic）の合格</li>\n<li>タイ国内の介護資格（例：技能開発局の高齢者介護NC）は大きな強みになります</li>\n</ul>\n"
      },
      "en": {
        "date": "October 14, 2026",
        "read": "4 min read",
        "title": "Requirements for Care Work in Japan: A Pre-Application Checklist",
        "excerpt": "Age, physical health, documents, and what Japanese employers actually look for — plus how to prepare to meet the criteria",
        "body": "\n<h2>Basic requirements</h2>\n<p>Details vary by employer, but the main criteria for care work in Japan are as follows.</p>\n<ul>\n<li><strong>Age 18–40</strong> — the most welcome range is 22–35. Older applicants can still apply through some pathways, especially with direct care experience</li>\n<li><strong>Good physical health</strong> — a pre-departure health check is required; no tuberculosis, serious infectious diseases, or conditions that hinder lifting or supporting residents</li>\n<li><strong>Weight and build suited to the job</strong> — care work involves carrying heavy loads and supporting people; there must be no physical limitations</li>\n<li><strong>Normal vision and hearing</strong> — or correctable with glasses and hearing aids</li>\n<li><strong>No criminal record</strong> — a police clearance certificate is required for the visa application</li>\n</ul>\n<h2>Bonus qualifications that catch employers' eyes</h2>\n<ul>\n<li>A vocational/associate/bachelor's degree in nursing, eldercare, or a related field</li>\n<li>Experience caring for the elderly or patients — even caring for relatives or volunteering counts</li>\n<li>Passing the basic Japanese test (JLPT N4 or JFT-Basic) required for the SSW pathway</li>\n<li>A Thai care qualification (e.g., the Skill Development Department's NC in eldercare) is a strong plus</li>\n</ul>\n"
      }
    }
  },
  {
    "id": "duties-of-care",
    "tag": "duty",
    "icon": "務",
    "l10n": {
      "th": {
        "date": "14 ตุลาคม 2026",
        "read": "อ่าน 5 นาที",
        "title": "หน้าที่งานบริบาลในญี่ปุ่น ทำอะไรบ้างในหนึ่งวัน",
        "excerpt": "เจาะลึกหน้าที่จริงในชีวิตประจำวันของผู้ดูแลผู้สูงอายุ ตั้งแต่เช้าจรดค่ำ พร้อมคำศัพท์ญี่ปุ่นที่ต้องรู้",
        "body": "\n<h2>กะเช้า (07:00–16:00): วันเริ่มต้นของผู้ดูแล</h2>\n<ul>\n<li><strong>挨拶 (ทักทาย):</strong> ทักทายผู้สูงอายุแต่ละท่านด้วยรอยยิ้ม การทักทายคือหัวใจของงานบริบาลญี่ปุ่น</li>\n<li><strong>食事介助 (ช่วยรับประทานอาหาร):</strong> ป้อนอาหาร หรือจัดท่านั่งให้ทานเองได้ สังเกตการกลืน ป้องกันสำลัก</li>\n<li><strong>入浴介助 (ช่วยอาบน้ำ):</strong> ช่วยอาบน้ำท่านที่ทำเองไม่ได้ ระวังผิวหนังและการหกล้มในห้องน้ำเป็นพิเศษ</li>\n<li><strong>排せつ介助 (ช่วยเข้าห้องน้ำ):</strong> ดูแลการเข้าห้องน้ำ การใส่ผ้าอ้อมผู้ใหญ่ และทำความสะอาด</li>\n</ul>\n<h2>กะบ่าย–เย็น: กิจกรรมและการสังเกต</h2>\n<ul>\n<li><strong>移動介助 (ช่วยการเคลื่อนไหว):</strong> พยุงเดิน ย้ายจากเตียงลงรถเข็น พลิกตัวผู้ป่วยที่นอนติดเตียงทุก 2 ชั่วโมง เพื่อป้องกันแผลกดทับ</li>\n<li><strong>レクリエーション (กิจกรรม):</strong> พาทำกายบริหารเบา ๆ ร้องเพลง งานฝีมือ เพื่อกระตุ้นสมองและอารมณ์ของผู้สูงอายุ</li>\n<li><strong>バイタルチェック (วัดสัญญาณชีพ):</strong> วัดความดัน วัดไข้ ชั่งน้ำหนัก และบันทึกลงเอกสารประจำวัน</li>\n<li><strong>記録 (บันทึก):</strong> จดบันทึกอาการ อุจจาระ ปัสสาวะ อาหารที่ทาน ลงแบบฟอร์ม — งานเอกสารเป็นเรื่องใหญ่ในระบบญี่ปุ่น</li>\n</ul>\n<h2>หัวใจของงาน: 報連相</h2>\n<p>ทุกสิ่งที่สังเกตได้ต้อง「報告」รายงาน、「連絡」ติดต่อ、「相談」ปรึกษา กับพยาบาลประจำทีมเสมอ ไม่ว่าจะเป็นเรื่องเล็กแค่ไหน เช่น ผู้สูงอายุทานอาหารน้อยลง หรือมีแผลร้อนในที่ใหม่ ระบบนี้ป้องกันความผิดพลาดที่อาจกระทบชีวิตผู้ดูแล</p>"
      },
      "ja": {
        "date": "2026年10月14日",
        "read": "5分で読めます",
        "title": "日本の介護職の仕事内容：1日の流れと必要な日本語",
        "excerpt": "早番から夕方まで、介護士の実際の業務を詳しく解説。覚えておきたい日本語のキーワードつき",
        "body": "\n<h2>早番（07:00–16:00）：介護士の一日の始まり</h2>\n<ul>\n<li><strong>挨拶：</strong> 笑顔で一人ひとりの高齢者に挨拶。挨拶は日本の介護の心です</li>\n<li><strong>食事介助：</strong> 食事の支援、座位の調整。嚥下を観察し、誤嚥を防ぎます</li>\n<li><strong>入浴介助：</strong> 入浴できない方の入浴支援。皮膚の状態と浴室での転倒に特に注意します</li>\n<li><strong>排泄介助：</strong> トイレ介助、大人用おむつの装着と清拭</li>\n</ul>\n<h2>日勤〜夕方：活動と観察</h2>\n<ul>\n<li><strong>移動介助：</strong> 歩行介助、ベッドと車椅子の移乗、寝たきりの方の2時間ごとの体位変換（床ずれ予防）</li>\n<li><strong>レクリエーション：</strong> 軽い運動、歌、手工芸などで高齢者の脳と筋肉を刺激</li>\n<li><strong>バイタルチェック：</strong> 血圧・体温の測定、体重測定、記録への入力</li>\n<li><strong>記録：</strong> 症状、排便・排尿、食事量を記録フォームに記入。書類仕事は日本のシステムでは重要です</li>\n</ul>\n<h2>仕事の心：報連相</h2>\n<p>観察したすべてを「報告」「連絡」「相談」してチームの看護師に伝えます。食事量の減少など、どんな小さな変化でも。患者の命に関わるミスを防ぐためのシステムです。</p>\n"
      },
      "en": {
        "date": "October 14, 2026",
        "read": "5 min read",
        "title": "Duties of Care Work in Japan: A Day in the Life",
        "excerpt": "A detailed look at a caregiver's real daily routine from morning to evening, with the Japanese keywords you need to know",
        "body": "\n<h2>Morning shift (07:00–16:00): the caregiver's day begins</h2>\n<ul>\n<li><strong>挨拶 (greetings):</strong> greet each resident with a smile — greeting is the heart of Japanese care</li>\n<li><strong>食事介助 (meal assistance):</strong> support eating and adjust seating positions; watch swallowing to prevent choking</li>\n<li><strong>入浴介助 (bathing assistance):</strong> help residents who cannot bathe alone; pay special attention to skin condition and falls in the bathroom</li>\n<li><strong>排泄介助 (toileting assistance):</strong> assist with the toilet, adult diapers, and cleansing</li>\n</ul>\n<h2>Afternoon to evening: activities and observation</h2>\n<ul>\n<li><strong>移動介助 (mobility assistance):</strong> support walking, transfer between bed and wheelchair, and turn bedridden residents every 2 hours to prevent pressure sores</li>\n<li><strong>レクリエーション (recreation):</strong> light exercise, singing, and crafts to stimulate residents' minds and muscles</li>\n<li><strong>バイタルチェック (vital checks):</strong> measure blood pressure, temperature, and weight, and enter the readings into records</li>\n<li><strong>記録 (records):</strong> log symptoms, bowel movements, urination, and food intake on forms — paperwork matters a lot in the Japanese system</li>\n</ul>\n<h2>The heart of the job: 報連相</h2>\n<p>Everything you observe must be \"reported,\" \"communicated,\" and \"consulted\" with the team's nurses — even small changes like a resident eating less. This system prevents mistakes that could affect residents' lives.</p>\n"
      }
    }
  },
  {
    "id": "obstacles-and-culture",
    "tag": "obstacle",
    "icon": "壁",
    "l10n": {
      "th": {
        "date": "14 ตุลาคม 2026",
        "read": "อ่าน 5 นาที",
        "title": "อุปสรรคการทำงานบริบาล: อากาศ สังคม และวัฒนธรรมญี่ปุ่น",
        "excerpt": "เปิดใจเรื่องยากจริงที่คนไทยมักเจอ ทั้งอากาศหนาวจัด ความโดดเดี่ยว และกฎเหล็กวัฒนธรรมการทำงาน",
        "body": "\n<h2>อุปสรรคที่ 1: อากาศ</h2>\n<p>ภูมิอากาศญี่ปุ่นแตกต่างจากไทยมาก — ฤดูหนาวภูมิภาคเหนือและชินเอ็ตสึหนาวติดลบหลายองศา หิมะตกหนัก ขณะที่ฤดูร้อนร้อนชื้นจัด มีพายูเข้า และช่วงฝนพายุ (つゆ/ฤดูฝนช่วง มิ.ย.–ก.ค.) ชื้นแฉะตลอด สถานดูแลผู้สูงอายุมักเปิดแอร์/ฮีทเตอร์ตลอดปี ร่างกายต้องปรับทั้งเรื่องอุณหภูมิและความแห้งของอากาศ</p>\n<h2>อุปสรรคที่ 2: สังคม</h2>\n<p>คนญี่ปุ่นไม่ได้แสดงออกทางอารมณ์ตรง ๆ เหมือนคนไทย ช่วงแรกอาจรู้สึกว่าเพื่อนร่วมงานเย็นชา ทั้งที่จริงเขาแค่กำลังเว้นระยะห่างตามมารยาท การสร้างความสัมพันธ์ต้องใช้เวลาเดือน ไม่ใช่สัปดาห์ นอกจากนี้ คนต่างชาติบางคนประสบภาวะ「ความโดดเดี่ยวในต่างแดน」อย่างหนักช่วง 3–6 เดือนแรก</p>\n<h2>อุปสรรคที่ 3: วัฒนธรรมการทำงาน</h2>\n<ul>\n<li><strong>報連相:</strong> ต้องรายงานทุกอย่างตามขั้นตอน ความคิดแบบไทยที่「จัดการเองเลยจะได้ไม่เสียเวลา」ใช้ไม่ได้ในที่ทำงานญี่ปุ่น</li>\n<li><strong>เวลา:</strong> มาก่อนเวลา 5–10 นาทีคือปกติ การมาสายถือเป็นเรื่องร้ายแรง</li>\n<li><strong>คำสุภาพ (けいご):</strong> ต้องใช้ภาษาสุภาพกับผู้สูงอายุและรุ่นพี่เสมอ การใช้ภาษาปากกับผู้สูงอายุถือเป็นความผิดร้ายแรงในงานบริบาล</li>\n<li><strong>การเก็บกด:</strong> บางสถานประกอบการยังมีวัฒนธรรม「กลืนน้ำตาเพื่อคนอื่น」เหลืออยู่ ผู้ดูแลต้องเรียนรู้หาทางระบายความเครียดอย่างถูกต้อง</li>\n</ul>"
      },
      "ja": {
        "date": "2026年10月14日",
        "read": "5分で読めます",
        "title": "介護職の課題：気候・社会・日本の労働文化",
        "excerpt": "厳しい冬の寒さ、孤独、日本の労働文化の鉄の掟——タイ人が実際にぶつかる難しさを正直に語ります",
        "body": "\n<h2>課題その1：気候</h2>\n<p>日本の気候はタイとは大きく異なります。北部や信越の冬は氷点下で大雪、夏は蒸し暑く台風が頻繁、梅雨（6月〜7月）は常に湿気が多いです。介護施設では一年中冷暖房が効いています。体は気温と空気の乾燥の両方に適応する必要があります。</p>\n<h2>課題その2：社会</h2>\n<p>日本人は感情をタイ人のように直接的に表現しません。最初は同僚が冷たく感じられることもありますが、実際はただ距離を置いているだけです。関係を築くには週ではなく月単位の時間がかかります。また、外国人の中には最初の3〜6ヶ月に「異国での孤独」を強く感じる人も少なくありません。</p>\n<h2>課題その3：労働文化</h2>\n<ul>\n<li><strong>報連相：</strong> すべてを手順通りに報告しなければなりません。タイ式の「自分で処理してしまえば時間の節約」は日本の職場では通用しません</li>\n<li><strong>時間：</strong> 出勤5〜10分前が当たり前。遅刻は深刻な問題です</li>\n<li><strong>敬語：</strong> 高齢者や先輩には常に丁寧語を使います。高齢者にくだけた言葉を使うことは介護では深刻なミスです</li>\n<li><strong>我慢の文化：</strong> まだ「涙を飲んで他者のために」の文化が残る職場もあります。正しいストレス発散法を学ぶ必要があります</li>\n</ul>\n"
      },
      "en": {
        "date": "October 14, 2026",
        "read": "5 min read",
        "title": "Challenges of Care Work: Climate, Society, and Japanese Work Culture",
        "excerpt": "Brutal winters, loneliness, and the iron rules of Japanese work culture — an honest look at what Thais really struggle with",
        "body": "\n<h2>Challenge 1: Climate</h2>\n<p>Japan's climate differs hugely from Thailand's: winters in the north and Shinetsu regions drop below freezing with heavy snow; summers are hot and humid with frequent typhoons; and the rainy season (梅雨, June–July) is damp throughout. Care facilities run air conditioning all year. Your body must adapt to both the temperature and the dry air.</p>\n<h2>Challenge 2: Society</h2>\n<p>Japanese people don't express emotions as directly as Thais. At first, colleagues may seem cold — in reality, they're just keeping a polite distance. Building relationships takes months, not weeks. Many foreigners also experience intense \"loneliness abroad\" during the first 3–6 months.</p>\n<h2>Challenge 3: Work culture</h2>\n<ul>\n<li><strong>報連相:</strong> everything must be reported through proper channels. The Thai mindset of \"just handle it yourself to save time\" doesn't work in a Japanese workplace</li>\n<li><strong>Time:</strong> arriving 5–10 minutes early is the norm; being late is a serious issue</li>\n<li><strong>Politeness (けいご):</strong> you must always use polite language with residents and seniors. Using casual speech with an elderly person is a serious mistake in care work</li>\n<li><strong>Culture of endurance:</strong> some workplaces still carry the \"swallow your tears for others\" mentality — you must learn healthy ways to release stress</li>\n</ul>\n"
      }
    }
  },
  {
    "id": "adaptation-guide",
    "tag": "obstacle",
    "icon": "適",
    "l10n": {
      "th": {
        "date": "14 ตุลาคม 2026",
        "read": "อ่าน 5 นาที",
        "title": "แนวทางปรับตัว: อยู่และทำงานในญี่ปุ่นให้รอดและมีความสุข",
        "excerpt": "วิธีแก้ปัญหาอากาศ สังคม และวัฒนธรรมอย่างเป็นรูปธรรม ตั้งแต่ก่อนบินไปจนถึงหลังทำงานครบปีแรก",
        "body": "\n<h2>ก่อนบิน: เตรียมพร้อม 3 ด้าน</h2>\n<ul>\n<li><strong>ร่างกาย:</strong> ออกกำลังกายสม่ำเสมออย่างน้อย 3 เดือน โฟกัสกล้ามเนื้อแกนกลางลำตัวและแขน เพราะงานยกพยุงใช้แรงส่วนนี้ตลอดวัน</li>\n<li><strong>ภาษา:</strong> อย่าหยุดที่ระดับขั้นต่ำของวีซ่า เรียนเพิ่มให้ถึง N3 ก่อนบินจะดีมาก โดยเฉพาะคำศัพท์การดูแลผู้สูงอายุและการแพทย์เบื้องต้น</li>\n<li><strong>ใจ:</strong> ศึกษาวัฒนธรรม 報連相 การทักทาย และมารยาทพื้นฐาน ดูคลิปชีวิตจริงในสถานดูแลผู้สูงอายุญี่ปุ่นให้เห็นภาพชัดก่อน</li>\n</ul>\n<h2>เดือนแรก: เอาตัวรอดให้ได้ก่อน</h2>\n<ul>\n<li>จัดการเอกสารให้เสร็จในสัปดาห์แรก — ที่อยู่ ประกันสุขภาพ บัญชีธนาคาร ซิมมือถือ (ดูเช็กลิสต์ในเนื้อหาบทความบนเว็บนี้)</li>\n<li>ซื้อเสื้อกันหนาวและรองเท้ากันลื่นคุณภาพดี — ของชิ้นนี้คือการลงทุน ไม่ใช่ค่าใช้จ่าย</li>\n<li>ทำความรู้จักรุ่นพี่ทีมตัวเองให้มากที่สุด อย่าลังเลที่จะขอให้เขาพูดช้า ๆ หรือสาธิตอีกครั้ง</li>\n</ul>\n<h2>หลัง 3–6 เดือน: สร้างชีวิตของตัวเอง</h2>\n<ul>\n<li>หากลุ่มคนไทยหรือชมรมในพื้นที่ (เชิงพาณิชย์หรือกิจกรรมร่วม) เพื่อมีพื้นที่พูดภาษาไทยบ้าง</li>\n<li>ตั้งเป้าภาษาถัดไป: N2 สำหรับเส้นทาง 介護福祉士 ในอนาคต</li>\n<li>เรียนรู้การระบายความเครียดอย่างมีวินัย — ออกกำลังกาย งานอดิเรก หรือคุยกับคนใกล้ตัว ไม่เก็บกดคนเดียว</li>\n</ul>"
      },
      "ja": {
        "date": "2026年10月14日",
        "read": "5分で読めます",
        "title": "適応ガイド：日本で働き、生き抜き、幸せになる方法",
        "excerpt": "渡航前から入国後1年まで、気候・社会・文化の課題を具体的に解決する方法",
        "body": "\n<h2>出発前：3つの準備</h2>\n<ul>\n<li><strong>体：</strong> 最低3ヶ月前から定期的な運動を。特に体幹と腕の筋肉を。持ち上げ・支えは一日中続きます</li>\n<li><strong>言語：</strong> ビザの最低レベルで止めないでください。渡航前にN3を目指せると理想的です。特に介護・医療の基本語彙を</li>\n<li><strong>心：</strong> 報連相、挨拶、基本マナーを学び、日本の介護施設の実際の映像を見てイメージを持っておきましょう</li>\n</ul>\n<h2>最初の1ヶ月：まず生き残る</h2>\n<ul>\n<li>最初の1週間で書類を片付けましょう — 住所登録、健康保険、銀行口座、SIMカード（このサイトの記事にチェックリストがあります）</li>\n<li>質の良い防寒着と滑りにくい靴を買いましょう。これは支出ではなく投資です</li>\n<li>チームの先輩とできるだけ親しくなりましょう。ゆっくり話してもらったり、もう一度実演してもらうことも遠慮なく</li>\n</ul>\n<h2>3〜6ヶ月後：自分の生活を築く</h2>\n<ul>\n<li>タイ人コミュニティや地域のサークルを見つけ、タイ語を話す場所を持ちましょう</li>\n<li>次の言語目標を設定：将来の介護福祉士のためのN2</li>\n<li>規則正しいストレス発散を — 運動、趣味、親しい人との会話。一人で抱え込まないこと</li>\n</ul>\n"
      },
      "en": {
        "date": "October 14, 2026",
        "read": "5 min read",
        "title": "Adaptation Guide: Surviving and Thriving in Japan",
        "excerpt": "Practical solutions for the climate, society, and culture challenges — from before you fly until your first year is done",
        "body": "\n<h2>Before you fly: prepare in 3 areas</h2>\n<ul>\n<li><strong>Body:</strong> exercise regularly for at least 3 months — focus on core and arm muscles; lifting and supporting continue all day</li>\n<li><strong>Language:</strong> don't stop at the visa minimum. Aiming for N3 before departure is ideal — especially basic care and medical vocabulary</li>\n<li><strong>Mind:</strong> study 報連相, greetings, and basic manners; watch real footage of Japanese care facilities to build a clear picture</li>\n</ul>\n<h2>The first month: survive first</h2>\n<ul>\n<li>Finish the paperwork in week one — address registration, health insurance, bank account, SIM card (checklists are in this site's articles)</li>\n<li>Buy quality winter clothing and non-slip shoes — this is an investment, not an expense</li>\n<li>Get as close as possible to your team's seniors; don't hesitate to ask them to speak slowly or demonstrate again</li>\n</ul>\n<h2>After 3–6 months: build your own life</h2>\n<ul>\n<li>Find Thai communities or local clubs so you have a place to speak Thai</li>\n<li>Set your next language goal: N2 for the future 介護福祉士 certification</li>\n<li>Release stress in a disciplined way — exercise, hobbies, talking with people close to you; don't bottle it up alone</li>\n</ul>\n"
      }
    }
  },
  {
    "id": "future-of-care-2030",
    "tag": "future",
    "icon": "来",
    "l10n": {
      "th": {
        "date": "14 ตุลาคม 2026",
        "read": "อ่าน 6 นาที",
        "title": "อนาคตของงานบริบาลญี่ปุ่น: โอกาส 10 ปีข้างหน้า",
        "excerpt": "วิเคราะห์ภาพรวมการเปลี่ยนแปลง 5 ด้านของอาชีพบริบาลญี่ปุ่นและความต้องการแรงงานในอนาคต พร้อมแหล่งอ้างอิงจากหน่วยงานทางการ",
        "body": "\n<h2>ตัวเลขที่เปลี่ยนทุกอย่าง: ประชากรและความต้องการดูแล</h2>\n<p>ตามการประกาศของสำนักงานสถิติแห่งชาติญี่ปุ่น (総務省統計局) เนื่องในวันผู้สูงอายุ ประจำวันที่ 15 กันยายน 2026 ประชากรญี่ปุ่นอายุ 65 ปีขึ้นไปมีจำนวน <strong>36.24 ล้านคน หรือคิดเป็น 29.6% ของประชากรทั้งประเทศ</strong> — สถิติสูงสุดเป็นประวัติการณ์ และสูงที่สุดในโลกเมื่อเทียบกับ 39 ประเทศที่มีข้อมูล</p>\n<p>สิ่งที่สำคัญกว่าคือแนวโน้มข้างหน้า กลุ่มคนเกิดในช่วงบูมหลังสงคราม (団塊の世代) จำนวนหลายสิบล้านคน จะเข้าสู่วัยที่ต้องการการดูแลระยะยาวเต็มรูปแบบในช่วง 2026–2030 พอดี สถาบันวิจัยประกันสังคมและประชากรศาสตร์แห่งชาติ (国立社会保障・人口問題研究所) คาดการณ์ว่าอัตราส่วนผู้สูงอายุจะยังเพิ่มขึ้นต่อเนื่องจนถึงราวปี 2040 ก่อนจะเริ่มชะลอ — ความต้องการดูแลผู้สูงอายุของญี่ปุ่นจึงไม่ใช่คลื่นชั่วคราว แต่เป็นโครงสร้างที่ยาวอย่างน้อย 15–20 ปีข้างหน้า</p>\n\n<h2>5 การเปลี่ยนแปลงใหญ่ที่กำลังเกิดขึ้นกับอาชีพนี้</h2>\n<p>งานบริบาลในญี่ปุ่นกำลังเปลี่ยนจาก「งานที่พึ่งแรงกาย」ไปเป็น「งานที่พึ่งทักษะและหัวใจ」อย่างรวดเร็ว ผู้ที่สนใจเข้าสายนี้ควรเข้าใจ 5 เรื่องใหญ่ต่อไปนี้</p>\n<ul>\n<li><strong>1. เทคโนโลยีรับงานหนักไปแล้ว:</strong> หุ่นยนต์ยกตัวผู้ป่วย ระบบ AI เฝ้าดูอาการ และเตียงอัจฉริยะ ถูกนำเข้าสู่สถานดูแลจริงจัง งานยกพยุงที่เคยเป็นสาเหตุสำคัญของอาการบาดเจ็บของผู้ดูแลกำลังลดลง ขณะที่ความต้องการ「ทักษะการสื่อสารและการเข้าใจผู้สูงอายุ」กลับเพิ่มขึ้น</li>\n<li><strong>2. ค่าแรงและสวัสดิการถูกปรับขึ้นตามนโยบายรัฐ:</strong> รัฐบาลปรับเพิ่มค่าบริการดูแล (介護報酬) และงบสนับสนุนปรับปรุงสภาพการจ้าง (処遇改善加算) อย่างต่อเนื่อง แนวโน้มค่าแรงผู้ดูแลจึงเป็นขาขึ้น แม้ยังตามหลังค่าแรงเฉลี่ยของทุกอาชีพอยู่บ้าง</li>\n<li><strong>3. รูปแบบงานดูแลกระจายจากสถานดูแลขนาดใหญ่สู่ชุมชน:</strong> นโยบายการดูแลครบวงจรในชุมชน (地域包括ケア) ผลักดันให้บริการย้ายไปสู่บ้านของผู้สูงอายุมากขึ้น เช่น ศูนย์ดูแลกลางวัน (デイサービス) บริการดูแลเยี่ยมบ้าน (訪問介護) และหน่วยดูแลขนาดเล็กหลายฟังก์ชัน — นี่คือโอกาสได้ลองงานหลากหลายรูปแบบ</li>\n<li><strong>4. ประตูรับแรงงานต่างชาติเปิดกว้างขึ้นทุกปี:</strong> วีซ่า 特定技能 (Specified Skilled Worker) เปิดรับสาขาบริบาลตั้งแต่ปี 2019 และในปี 2024 สาขาบริบาลถูกขยายไปสู่ 特定技能2号 ซึ่งอนุญาตให้อยู่ระยะยาวได้อย่างต่อเนื่อง เปลี่ยนสายงาน และพาครอบครัวมาอยู่ด้วยได้ — ส่วนตั้งแต่เดือนเมษายน 2025 ขอบเขตยังขยายไปถึงบริการดูแลเยี่ยมบ้านอีกด้วย</li>\n<li><strong>5. หน้าที่ขยายกว้างกว่าการช่วยเหลือชีวิตประจำวัน:</strong> งานดูแลผู้สูงอายุยุคใหม่ครอบคลุมการดูแลผู้มีภาวะสมองเสื่อม (認知症ケア) การดูแลช่วงปลายชีวิต (看取り) และการฟื้นฟูสมรรถภาพ — ทักษะเหล่านี้จะมีมูลค่าสูงขึ้นเรื่อย ๆ</li>\n</ul>\n\n<h2>แล้วความต้องการ「อาชีพนี้」ในอนาคตจะเป็นอย่างไร</h2>\n<p>กระทรวงสาธารณสุข แรงงาน และสวัสดิการญี่ปุ่น (厚生労働省) ประเมินไว้ชัดเจนในแผนบริการประกันดูแลผู้สูงอายุ (介護保険事業計画) ระยะที่ 9 (พ.ศ. 2024–2026): ประเทศจะต้องการผู้ดูแลผู้สูงอายุราว <strong>2.40 ล้านคนในปีงบ 2026 และ 2.72 ล้านคนในปีงบ 2040</strong> เมื่อเทียบกับจำนวนผู้ดูแลช่วงฐาน (ราว 2.15 ล้านคนในปี 2022) จะขาดแคลนราว <strong>250,000 คนในปี 2026 และ 570,000 คนในปี 2040</strong> หากผลิตกำลังคนเป็นไปตามแนวโน้มปัจจุบัน</p>\n<p>ตัวชี้วัดตลาดแรงงานสะท้อนภาวะนี้ชัดเจน: อัตราส่วนตำแหน่งว่างต่อผู้สมัครงานของสายบริบาลอยู่ที่ราว 3.7 เท่า ขณะที่ค่าเฉลี่ยทุกอาชีพอยู่แค่ราว 1.0 เท่า ความหมายตรง ๆ คือ ผู้ดูแลจะมีตำแหน่งให้เลือกเสมอ และผู้ที่มีทักษะภาษาและใบประกอบวิชาชีพจะเป็นฝ่ายถูกต้องการ ไม่ใช่ฝ่ายต้องแย่งชิง</p>\n<ul>\n<li><strong>ความเสี่ยงที่งานจะหายไปต่ำมาก:</strong> ตราบใดที่สังคมผู้สูงอายุยังเติบโต ผู้ดูแลยังคงเป็นตำแหน่งที่ระบบสวัสดิการของญี่ปุ่นขาดไม่ได้</li>\n<li><strong>อำนาจต่อรองด้านค่าตอบแทนดีขึ้น:</strong> ผู้ดูแลที่มีใบประกอบวิชาชีพและประสบการณ์ จะได้รับเงื่อนไขที่ดีขึ้นทุกปีตามนโยบายของรัฐและภาวะขาดแคลน</li>\n<li><strong>ทักษะมีมูลค่าเพิ่ม:</strong> องค์ความรู้เรื่องภาวะสมองเสื่อม การดูแลช่วงปลายชีวิต และเทคโนโลยีการดูแล คือทักษะที่องค์กรพร้อมลงทุนเพื่อให้ได้มา</li>\n</ul>\n\n<h2>สิ่งที่ควรเตรียมเพื่อรับการเปลี่ยนแปลงนี้</h2>\n<ul>\n<li>ภาษาญี่ปุ่นระดับ N2–N3 เพื่อทำงานกับผู้สูงอายุที่มีภาวะสมองเสื่อม และอ่านเอกสารการดูแลได้อย่างมั่นใจ</li>\n<li>ความรู้พื้นฐานเทคโนโลยีการดูแล เช่น เครื่องช่วยยกตัว เซ็นเซอร์ตรวจอาการ และระบบบันทึกอิเล็กทรอนิกส์</li>\n<li>ทัศนคติที่มองงานบริบาลเป็น「งานวิชาชีพ」 ไม่ใช่แรงงานทั่วไป — เพราะระบบญี่ปุ่นกำลังเคลื่อนไปในทิศทางจ่ายค่าตอบแทนตามความเชี่ยวชาญ</li>\n</ul>\n\n<h2>แหล่งอ้างอิง</h2>\n<p>ข้อมูลในบทความนี้อ้างอิงจากแหล่งทางการต่อไปนี้ ผู้อ่านสามารถตรวจสอบข้อมูลฉบับเต็มได้จากลิงก์เหล่านี้ (ดูเพิ่มเติมที่หน้า「ข้อมูลอ้างอิง」ของเว็บไซต์)</p>\n<ul class=\"ref-list\">\n<li>総務省統計局「統計からみたわが国の高齢者（令和8年）」 — ประชากร 65 ปีขึ้นไป 3,624 ล้านคน (29.6%) ณ 15 ก.ย. 2026 · <a href='https://www.stat.go.jp/' target='_blank' rel='noopener'>www.stat.go.jp</a></li>\n<li>厚生労働省「第9期介護保険事業計画に基づく介護職員の必要数」 — ความต้องการผู้ดูแล 2.40 ล้านคน (2026) / 2.72 ล้านคน (2040) · <a href='https://www.mhlw.go.jp/' target='_blank' rel='noopener'>www.mhlw.go.jp</a></li>\n<li>国立社会保障・人口問題研究所「日本の将来推計人口（令和5年推計）」 — แนวโน้มประชากรผู้สูงอายุถึงปี 2040 · <a href='https://www.ipss.go.jp/' target='_blank' rel='noopener'>www.ipss.go.jp</a></li>\n<li>出入国在留管理庁 / 特定技能ポータルサイト — การขยาย 特定技能2号 สาขาบริบาล (2024) และการขยายไปสู่บริการเยี่ยมบ้าน (เม.ย. 2025) · <a href='https://www.ssw.go.jp/' target='_blank' rel='noopener'>www.ssw.go.jp</a></li>\n</ul>\n"
      },
      "ja": {
        "date": "2026年10月14日",
        "read": "6分で読めます",
        "title": "日本の介護職の未来：今後10年の機会",
        "excerpt": "介護を取り巻く5つの変化と、公式データから読み解く将来の需要。人口推計・介護人材推計・外国人材の門戸拡大つき",
        "body": "\n<h2>すべてを動かす数字：人口と介護需要</h2>\n<p>総務省統計局が「敬老の日」に合わせて公表した2026年9月15日現在の推計によると、日本の65歳以上人口は<strong>3,624万人、総人口に占める割合は29.6％</strong>。統計開始以来の過去最高で、39か国中 世界最高の水準です。</p>\n<p>さらに重要なのは今後の動きです。団塊の世代が2026〜2030年にフルケアを必要とする後期高齢者へ入り、国立社会保障・人口問題研究所の将来推計では高齢化率は2040年ごろまで上昇し続けます。つまり介護の需要は一時的な波ではなく、少なくとも15〜20年続く構造的なものです。</p>\n\n<h2>この仕事を取り巻く5つの変化</h2>\n<p>日本の介護は「力仕事」から「スキルと心の仕事」へ急速に変わりつつあります。注目すべき変化は5つです。</p>\n<ul>\n<li><strong>1. テクノロジーが重労働を担う：</strong> 移乗ロボット、AI見守りシステム、スマートベッドが現場に本格導入され、介護士の身体的負担は減りつつあります。一方で「高齢者と向き合う対話力」の需要はむしろ高まっています</li>\n<li><strong>2. 処遇は政策で底上げされる：</strong> 国は介護報酬の引き上げと処遇改善加算によって介護職の賃金を段階的に押し上げています。全産業平均との格差は残るものの、賃金のトレンドは明確に上向きです</li>\n<li><strong>3. ケアの場は施設から地域へ：</strong> 「地域包括ケア」の政策により、デイサービス・訪問介護・小規模多機能型施設などが拡大。働き方の選択肢が多様化しています</li>\n<li><strong>4. 外国人人材への門戸が拡大：</strong> 2019年に始まった特定技能に介護分野が含まれ、2024年には介護が特定技能2号の対象に追加されました。在留期間の事実上の無制限、家族帯同、永住権への道が開かれ、2025年4月からは訪問介護も対象になりました</li>\n<li><strong>5. 仕事の範囲が広がる：</strong> 認知症ケア、看取り（終末期ケア）、リハビリテーション支援が介護職の重要な領域に。これらのスキルは今後さらに評価されます</li>\n</ul>\n\n<h2>この職業の未来の需要はどう見えるか</h2>\n<p>厚生労働省の第9期介護保険事業計画（2024〜2026年度）の集計では、介護職員の必要数は<strong>2026年度に約240万人、2040年度に約272万人</strong>。基準の2022年度（約215万人）と比べると、このままの流れでは2026年度に約25万人、2040年度には約57万人が不足する計算です。</p>\n<p>労働市場の指標も同じことを示しています。介護関係職種の有効求人倍率は約3.7倍に対し、全職種平均は約1.0倍。「介護職は常に仕事を選べる側であり、資格と経験を持つ人材は市場で優位に立つ」——これがデータが示す未来です。</p>\n<ul>\n<li><strong>仕事が消えるリスクは極めて低い：</strong> 高齢社会が続く限り、介護職は日本の福祉システムに不可欠です</li>\n<li><strong>処遇交渉力は上がる：</strong> 国家資格と実務経験を持つ介護職員の待遇は、政策と人手不足の両方で押し上げられ続けます</li>\n<li><strong>スキルの値上がり：</strong> 認知症ケア、終末期ケア、介護テクノロジーの知識は、施設が費用をかけてでも求める専門性になります</li>\n</ul>\n\n<h2>変化に備えるために</h2>\n<ul>\n<li>認知症ケアや終末期ケアの現場で活きる日本語力 N2〜N3</li>\n<li>移乗機器、見守りセンサー、電子記録システムなど、介護テクノロジーの基礎知識</li>\n<li>介護を「専門職」として捉える姿勢。日本の制度は、専門性に見合った対価を支払う方向へ動いています</li>\n</ul>\n\n<h2>参考情報</h2>\n<p>この記事のデータは以下の公式情報に基づいています（詳細はサイトの「参考情報」ページもご覧ください）</p>\n<ul class=\"ref-list\">\n<li>総務省統計局「統計からみたわが国の高齢者（令和8年）」 — 65歳以上3,624万人（29.6％、2026年9月15日現在） · <a href='https://www.stat.go.jp/' target='_blank' rel='noopener'>www.stat.go.jp</a></li>\n<li>厚生労働省「第9期介護保険事業計画に基づく介護職員の必要数」 — 2026年度 約240万人／2040年度 約272万人 · <a href='https://www.mhlw.go.jp/' target='_blank' rel='noopener'>www.mhlw.go.jp</a></li>\n<li>国立社会保障・人口問題研究所「日本の将来推計人口（令和5年推計）」 — 2040年までの高齢化の見通し · <a href='https://www.ipss.go.jp/' target='_blank' rel='noopener'>www.ipss.go.jp</a></li>\n<li>出入国在留管理庁・特定技能ポータルサイト — 介護分野の特定技能2号への追加（2024年）、訪問介護への拡大（2025年4月） · <a href='https://www.ssw.go.jp/' target='_blank' rel='noopener'>www.ssw.go.jp</a></li>\n</ul>\n"
      },
      "en": {
        "date": "October 14, 2026",
        "read": "6 min read",
        "title": "The Future of Care Work in Japan: Opportunities in the Next 10 Years",
        "excerpt": "Five big shifts reshaping care work in Japan and what future demand looks like, based on official statistics and policy",
        "body": "\n<h2>The numbers behind everything: population and care demand</h2>\n<p>According to the Statistics Bureau of Japan's population estimate released for Respect-for-the-Aged Day (September 15, 2026), Japan's population aged 65+ is <strong>36.24 million, or 29.6% of the total population</strong> — an all-time record, and the highest share in the world among the 39 countries with comparable data.</p>\n<p>What matters even more is the trajectory. Tens of millions of baby boomers (団塊の世代) will enter the age of full long-term care between 2026 and 2030, and the National Institute of Population and Social Security Research projects the aging rate will keep rising until around 2040. Japan's need for eldercare is no temporary wave — it is a structural trend lasting at least the next 15–20 years.</p>\n\n<h2>Five big shifts reshaping this profession</h2>\n<p>Care work in Japan is rapidly changing from manual labor to skilled, people-centered work. Anyone considering this field should understand these five shifts.</p>\n<ul>\n<li><strong>1. Technology is taking over the heavy labor:</strong> Transfer robots, AI monitoring systems, and smart beds are being deployed in real facilities. The lifting and supporting that once injured caregivers is shrinking — while demand for communication skills and understanding of the elderly is growing</li>\n<li><strong>2. Wages and benefits are being lifted by policy:</strong> The government keeps raising care service fees (介護報酬) and the Care Worker Treatment Improvement Add-on (処遇改善加算). Care wages still trail the all-industry average, but the trend is clearly upward</li>\n<li><strong>3. Care is moving from large facilities into communities:</strong> The Community Comprehensive Care (地域包括ケア) policy is pushing services toward people's homes — day services, home-visit care, and small multifunctional units — creating more diverse ways to work</li>\n<li><strong>4. Doors for foreign workers keep opening wider:</strong> The Specified Skilled Worker (特定技能) visa has included care since 2019. In 2024, care was added to SSW No. 2, allowing effectively indefinite stay, job changes, and bringing family — and since April 2025 home-visit care has been included too</li>\n<li><strong>5. The job is broader than daily-life assistance:</strong> Dementia care (認知症ケア), end-of-life care (看取り), and rehabilitation support are now core areas of the work — skills that will only grow in value</li>\n</ul>\n\n<h2>What future demand for this career looks like</h2>\n<p>The Ministry of Health, Labour and Welfare's 9th Long-term Care Insurance Business Plan (FY 2024–2026) is explicit: Japan will need about <strong>2.40 million care workers in FY 2026 and 2.72 million in FY 2040</strong>. Compared with the baseline workforce (about 2.15 million in FY 2022), that means a shortfall of roughly <strong>250,000 workers by 2026 and 570,000 by 2040</strong> if nothing changes.</p>\n<p>Labor-market indicators tell the same story: the job-openings-to-applicants ratio for care occupations is about 3.7, versus roughly 1.0 for all occupations. In plain terms — caregivers will always have positions to choose from, and those with language skills and certification will be in demand rather than competing for jobs.</p>\n<ul>\n<li><strong>The risk of this job disappearing is extremely low:</strong> as long as the aging society continues, caregivers remain indispensable to Japan's welfare system</li>\n<li><strong>Bargaining power on pay will improve:</strong> certified, experienced caregivers will receive better terms year after year, driven by both policy and shortage</li>\n<li><strong>Skills appreciate:</strong> expertise in dementia care, end-of-life care, and care technology is something organizations will pay a premium for</li>\n</ul>\n\n<h2>How to prepare for these changes</h2>\n<ul>\n<li>Japanese at N2–N3 level, enough to work confidently with dementia patients and read care documentation</li>\n<li>Foundational knowledge of care technology: transfer equipment, monitoring sensors, electronic records</li>\n<li>A mindset that treats caregiving as a profession, not general labor — Japan's system is moving toward paying for expertise</li>\n</ul>\n\n<h2>References</h2>\n<p>This article is based on the following official sources (see also the site's References page)</p>\n<ul class=\"ref-list\">\n<li>Statistics Bureau of Japan — 'The Elderly in Japan' (2026 edition): 36.24M aged 65+ (29.6%), Sept 15, 2026 · <a href='https://www.stat.go.jp/' target='_blank' rel='noopener'>www.stat.go.jp</a></li>\n<li>Ministry of Health, Labour and Welfare — Care worker demand under the 9th LTCI plan: 2.40M (FY2026) / 2.72M (FY2040) · <a href='https://www.mhlw.go.jp/' target='_blank' rel='noopener'>www.mhlw.go.jp</a></li>\n<li>National Institute of Population and Social Security Research — Population Projections for Japan (2023): aging trends to 2040 · <a href='https://www.ipss.go.jp/' target='_blank' rel='noopener'>www.ipss.go.jp</a></li>\n<li>Immigration Services Agency / SSW Portal — Care added to Specified Skilled Worker No. 2 (2024), home-visit care included (Apr 2025) · <a href='https://www.ssw.go.jp/' target='_blank' rel='noopener'>www.ssw.go.jp</a></li>\n</ul>\n"
      }
    }
  }
];


  /* ---------- State ---------- */
  let lang = "th";
  try { lang = localStorage.getItem("keicare-lang") || "th"; } catch (e) {}
  if (!["th", "ja", "en"].includes(lang)) lang = "th";

  let currentPage = "home";
  let currentPost = null;
  let filter = "all";

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const T = () => I18N[lang];
  const L = (post, field) => post.l10n[lang][field];
  const tagLabel = tag => TAGS[tag][lang];

  /* ---------- i18n: apply static strings ---------- */
  function applyLang() {
    const dict = T();
    $$("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.documentElement.lang = lang;
    $$("#langSwitch .lang-btn").forEach(b =>
      b.classList.toggle("active", b.dataset.lang === lang));
  }

  function setLang(l) {
    if (!["th", "ja", "en"].includes(l) || l === lang) return;
    lang = l;
    try { localStorage.setItem("keicare-lang", lang); } catch (e) {}
    applyLang();
    renderLatest();
    renderGrid();
    if (currentPage === "post" && currentPost) renderPost(currentPost.id);
  }

  /* ---------- Router ---------- */
  function showPage(page, postId) {
    $$(".page").forEach(p => p.classList.remove("show"));
    if (page === "post") {
      renderPost(postId);
      $("#page-post").classList.add("show");
    } else {
      const el = $("#page-" + page);
      if (!el) { page = "home"; $("#page-home").classList.add("show"); }
      else el.classList.add("show");
    }
    currentPage = page;
    $$(".nav-link").forEach(a => a.classList.toggle("active", a.dataset.page === page));
    $("#mainNav").classList.remove("open");
    $("#hamburger").setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function route() {
    const h = location.hash.replace("#", "");
    if (h.startsWith("post/")) {
      showPage("post", h.split("/")[1]);
    } else if (["home", "blog", "refs"].includes(h)) {
      showPage(h);
    } else {
      showPage("home");
    }
  }

  /* ---------- Rendering ---------- */
  function cardHTML(p, band) {
    if (band) {
      return `<a class="band-card" href="#post/${p.id}">
        <span class="tag">${tagLabel(p.tag)}</span>
        <h3>${L(p, "title")}</h3>
        <p>${L(p, "date")}</p>
      </a>`;
    }
    return `<a class="post-card" href="#post/${p.id}" data-tag="${p.tag}">
      <div class="post-cover ${TAGS[p.tag].cls}">${p.icon}</div>
      <div class="post-body">
        <span class="post-tag">${tagLabel(p.tag)}</span>
        <h3>${L(p, "title")}</h3>
        <p class="post-ex">${L(p, "excerpt")}</p>
        <div class="post-meta">${L(p, "date")} · ${L(p, "read")}</div>
      </div>
    </a>`;
  }

  function renderLatest() {
    $("#latestPosts").innerHTML = POSTS.slice(0, 3).map(p => cardHTML(p, true)).join("");
  }

  function renderGrid() {
    const list = filter === "all" ? POSTS : POSTS.filter(p => p.tag === filter);
    $("#postGrid").innerHTML = list.length
      ? list.map(p => cardHTML(p, false)).join("")
      : `<p class="post-empty">${T().empty}</p>`;
  }

  function renderPost(id) {
    const p = POSTS.find(x => x.id === id);
    if (!p) { location.hash = "#blog"; return; }
    currentPost = p;
    const dict = T();
    const idx = POSTS.indexOf(p);
    const prev = POSTS[idx - 1], next = POSTS[idx + 1];
    let nav = "";
    if (prev || next) {
      nav = `<div class="pd-nav">${
        prev ? `<a class="btn btn-ghost" href="#post/${prev.id}">${dict.prev}</a>` : "<span></span>"
      }${
        next ? `<a class="btn btn-ghost" href="#post/${next.id}">${dict.next}</a>` : "<span></span>"
      }</div>`;
    }
    $("#postDetail").innerHTML = `
      <a class="back-link" href="#blog">${dict.back}</a>
      <span class="post-tag">${tagLabel(p.tag)}</span>
      <h1>${L(p, "title")}</h1>
      <p class="pd-meta">${L(p, "date")} · ${L(p, "read")}</p>
      <div class="pd-content">${L(p, "body")}</div>
      ${nav}`;
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", e => {
    const nav = e.target.closest("[data-page]");
    if (nav) {
      e.preventDefault();
      location.hash = "#" + nav.dataset.page;
      return;
    }
    const lb = e.target.closest("#langSwitch .lang-btn");
    if (lb) {
      setLang(lb.dataset.lang);
      return;
    }
  });

  $("#hamburger").addEventListener("click", () => {
    const nav = $("#mainNav");
    const open = nav.classList.toggle("open");
    $("#hamburger").setAttribute("aria-expanded", String(open));
  });

  $("#filterBar").addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    filter = chip.dataset.tag;
    $$("#filterBar .chip").forEach(c => c.classList.toggle("active", c === chip));
    renderGrid();
  });

  window.addEventListener("hashchange", route);

  /* ---------- Init: language gate ---------- */
  let booted = false;
  function boot() {
    if (booted) return;
    booted = true;
    applyLang();
    renderLatest();
    renderGrid();
    route();
  }

  let hasSavedLang = false;
  try { hasSavedLang = !!localStorage.getItem("keicare-lang"); } catch (e) {}

  if (hasSavedLang) {
    boot();
  } else {
    const gate = $("#langGate");
    document.body.classList.add("gate-open");
    if (gate) gate.classList.add("open");
    $$("#langGate .lang-gate-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        lang = btn.dataset.lang;
        try { localStorage.setItem("keicare-lang", lang); } catch (e) {}
        document.body.classList.remove("gate-open");
        if (gate) gate.classList.remove("open");
        boot();
      });
    });
  }
})();
