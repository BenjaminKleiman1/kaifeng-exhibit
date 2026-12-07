/*
  ============================================================
  ALL SITE CONTENT LIVES IN THIS FILE.
  To add or change text, entries, sources or pictures you only edit this file.
  (One exception: once the real title is chosen, also change the
  <title> line near the top of index.html. Link previews and search
  engines read that line.)
  ============================================================

  HOW TO ADD A NEW ENTRY
  1. Copy one whole entry block below (not a one-line group line), from
     its opening {  down to its closing },  (include the comma), and
     paste it just above the line "Paste new entries above this line".
     Using groups? That puts the entry in the last group. To put it in
     another group, paste it among that group's entries instead.
  2. Give it a new id that no other entry uses, e.g. "entry-7".
  3. Fill in the English (_en) and Chinese (_zh) fields.
     - title:   the heading, on the card and in the detail view.
     - summary: one or two sentences, shown on the card. Optional: leave
                it "" and the card shows the first lines of the body.
     - body:    the full text, shown in the detail view. It is a list of
                paragraphs: each paragraph is its own "quoted string"
                on ONE line, followed by a comma.
     - sources: the short source line shown under the text, e.g.
                "Laytner 30; Eber 32." Written once, for both languages
                ("" for none).
     - Not translated yet? Leave a _zh field as "" (or the body as [])
       and the English text is shown in its place.
  4. Image (optional):
     - Put the image file in the images folder, e.g. images/my-photo.jpg
     - Set  image: "images/my-photo.jpg",     <- keep the comma at the end.
       No "/" at the start, forward slashes only, and the same capital
       letters as the file name.
     - image_alt_en / image_alt_zh: a short description of the picture,
       read aloud by screen readers.
     - image_caption_en / image_caption_zh: the caption or credit line
       shown under the picture ("" for none).
     - image_focus (optional): the cards crop each picture to the same
       shape. For a tall picture whose top matters (a face, a title),
       add  image_focus: "top",  under the image line. "bottom", "left"
       and "right" work too; leave the line out to keep the middle.
       For finer control give two percentages, across then down:
       "50% 20%" keeps the middle, a little below the top.
     - No image yet? Use  image: null,  and an empty "Image" box is shown.
  5. Save, then reload the page.

  Entries appear in the order they are listed here and are numbered
  01, 02, 03 ... automatically.

  HOW TO GROUP ENTRIES (optional)
  A group line puts a larger caption above a group of entries. It is
  one line, and like an entry it ends with  },
     { group_en: "Group Title 1", group_zh: "分组标题 1" },
  1. Copy a group line from the entries list below and paste it just
     above the first entry of the new group, as a line of its own
     (never inside an entry).
  2. Change the two titles. Every entry below a group line, up to the
     next group line, belongs to that group. Entries above the first
     group line are shown without a caption.
  3. Save, then reload the page.
  Groups are numbered I, II, III ... automatically; the entries keep
  their numbers 01, 02, 03 ... across the groups. To move an entry to
  another group, cut its whole block (from { to },) and paste it below
  that group's line. No Chinese title yet? Leave group_zh as "" and the
  English one is shown. A group line with empty titles, or with no
  entries below it, shows no caption. Write group_en and group_zh
  exactly so: small letters, with the _. To go back to one plain list,
  delete all the group lines.

  HOW TO ADD A SOURCE (the "Sources" list at the bottom of the page)
  1. Find  sources: [  near the end of this file.
  2. Add the source just above the line "Paste new sources above this
     line": one source per line, as a "quoted string" followed by a comma.
  3. Write it in Chicago bibliography style, and keep the list in
     alphabetical order by the first word of each source: the first
     author's or editor's last name (or, with no author, the title,
     skipping A, An or The). The site shows the sources in the order
     they are written here.
     - *Title* for italic: the whole title (subtitle included) of a
       book, journal, magazine, newspaper or blog.
     - Curly quotes “ ” around the titles of chapters, articles and web
       pages (copy them from a source below). The period or comma goes
       inside the closing quote: “Chapter Title.”
     - The name of a website itself (e.g. Wikipedia) stays plain: no
       italics and no quotes.
     - A web address written out in full (https://...) becomes a link
       by itself.
  Sources are shown exactly as written, in both languages (they are not
  translated). No sources? Use  sources: [],  and the section is hidden.

  TEXT STYLES (in titles, group titles, summaries, body text, captions and sources)
     *some words*                 shows the words in italic (e.g. the title of a book)
     [link text](https://...)     makes a link (body text, captions and sources only)

  IF THE PAGE GOES BLANK OR SHOWS A RED NOTICE after an edit, this file
  has a typing slip. Check near your last change:
   - A missing comma. Every line inside an entry ends with a comma,
     except lines ending in [ or {. Every entry (and every group
     line) ends with  },
     (An extra comma at the end of a line is fine.)
   - Chinese punctuation used for the code itself. The quote marks and
     commas AROUND the text must be typed on the English keyboard
     (" and ,), not “ ” or ，. Inside the text anything is fine.
   - Enter pressed inside a "quoted string": each paragraph (and each
     source) stays on one line.
   - A straight double quote inside the text: write \" or use “ ” instead.
  Press F12 (on a Mac in Chrome: Cmd+Option+J) and open the Console tab:
  it names the line number in data.js where the problem is.
*/

window.SITE = {
  // Site-wide text: title area, labels and footer, in both languages.
  text: {
    site_name:     { en: "Kaifeng Jews",                      zh: "开封犹太人" },
    title:         { en: "Kaifeng Jews",                      zh: "开封犹太人" },
    subtitle:      { en: "An Interactive Exhibit",
                     zh: "互动展览" },
    intro:         { en: "An interactive experience covering the history of the Kaifeng Jews and their legacy, from the 12th century to the modern era.",
                     zh: "一场互动体验，讲述开封犹太人的历史及其遗产，从12世纪一直到现代。" },
    entries_label: { en: "Entries",                           zh: "条目" },
    read_more:     { en: "Read more",                         zh: "阅读全文" },
    close:         { en: "Close",                             zh: "关闭" },
    back:          { en: "Back to entries",                   zh: "返回条目" },
    image:         { en: "Image",                             zh: "图片" },
    language:      { en: "Language",                          zh: "语言" },
    skip:          { en: "Skip to entries",                   zh: "跳至条目" },
    empty:         { en: "No entries yet.",                   zh: "暂无条目。" },
    entry_sources: { en: "Sources",                           zh: "资料来源" },
    sources_label: { en: "Sources",                           zh: "参考文献" },
    // zh left "" on purpose: the course name and author read the same on the Chinese page
    footer:        { en: "EAS396 Jews and China · Benjamin Kleiman · 2026",
                     zh: "" },
  },

  entries: [
    // A group line: a caption over the entries below it. See HOW TO GROUP ENTRIES at the top.
    // (The English PDF had no title for this group, so group_en is a translation of the Chinese one: change it if you like.)
    { group_en: "The Arrival of the Kaifeng Jews", group_zh: "开封犹太人的到来" },
    {
      id: "entry-1",
      title_en: "Cloth for the Emperor",
      title_zh: "献给皇帝的布匹",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "In the 12th century, Kaifeng was a huge city with over a million people and markets open all day. The city served as the capital of the Northern Song in the beginning of the 12th century. Due to the nature of the city as an economic and trade hub, merchants arrived often, including a group of merchants carrying cloth from foreign lands. These merchants presented their cloth in the emperor’s court, who allowed them to stay and keep the customs of their ancestors. Nobody can say for certain whether this was tribute, or if this was simple trade dressed in polite language, however it did lead to enough Jews in the city of Kaifeng by 1163 to build a house of prayer. While Kaifeng was no longer a capital, as it had been conquered, the merchants stayed, and founded a community.",
      ],
      body_zh: [
        "12世纪的开封是一座人口逾百万的大城，集市终日不歇。12世纪初，开封是北宋的都城。由于开封是经济与贸易的中心，商人往来频繁，其中便有一群携带异域布匹而来的商人。他们在朝廷上献上布匹，皇帝准许他们留居于此，并保持祖先的习俗。这究竟是朝贡，抑或只是用客气的言辞包装起来的普通贸易，如今已无从确知；但无论如何，到了1163年，开封的犹太人已多到足以修建一座礼拜堂。此时开封已被攻占，不再是都城，但这些商人留了下来，并建立起一个社群。",
      ],
      sources: "Laytner 30; Eber 32.",
      image: "images/entry-1.jpg",
      image_alt_en: "Detail of a long painted scroll: crowds cross a wooden arched bridge lined with stalls over a river, with a large boat, houses and trees along the banks.",
      image_alt_zh: "长卷画局部：人群走过河上一座摆满摊棚的木拱桥，岸边有一艘大船，两岸有房屋和树木。",
      image_caption_en: "*Along the River During the Qingming Festival* (detail), Qing Court Version, 1736, after Zhang Zeduan’s 12th-century original depicting the Northern Song capital. National Palace Museum, Taipei.",
      image_caption_zh: "《清明上河图》（局部），清院本，1736年，仿张择端描绘北宋都城的12世纪原作。台北故宫博物院藏。",
    },
    {
      id: "entry-2",
      title_en: "A Rabbi Called “Master”",
      title_zh: "名为“师傅”的拉比",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "The first leaders of the Kaifeng synagogue that we know about were known as Ustad Levi and Andula. Ustad is a Persian word meaning “master,” a word that Persian-speaking Jews used for Rabbis, while Andula likely comes from the name Abdullah, a common name in the Islamic world. Their assistants were known as *manla*, a word likely coming from the Arabic *mullah*. Their synagogue contained many manuscripts that had notes in Judeo-Persian, a language written in the Hebrew script that is identical to Persian, and their Torah scrolls were similar to versions that were used in Iran and other areas of Central Asia. It is very possible that the Kaifeng Jews originated from the Persian speaking world, and even as late as 1615, there were Kaifeng Jews who understood a few Persian words. Nonetheless, from the early 15th century, these Jews were mentioned by their Chinese names, rather than by Hebrew or Persian names.",
      ],
      body_zh: [
        "我们所知最早的开封犹太会堂领袖，名为五思达·列微（Ustad Levi）和俺都剌（Andula）。“五思达”（Ustad）是波斯语，意为“师傅”，讲波斯语的犹太人用它来称呼拉比；“俺都剌”则很可能源自阿卜杜拉（Abdullah），这是伊斯兰世界中常见的名字。他们的助手称为“满剌”（manla），这个词可能源自阿拉伯语的“毛拉”（mullah）。会堂中藏有许多附有犹太-波斯语注释的抄本——犹太-波斯语是一种用希伯来字母书写、与波斯语完全相同的语言；他们的妥拉经卷也与伊朗及中亚等地使用的版本相近。开封犹太人很可能源自波斯语世界；直到1615年，仍有开封犹太人懂得几个波斯语单词。不过，从15世纪初开始，文献中提到这些犹太人时用的是中文名字，而不再是希伯来语或波斯语名字。",
      ],
      sources: "Laytner 29–30, 32.",
      image: "images/entry-2.jpg",
      image_alt_en: "Two facing pages of a handwritten Hebrew prayer book, in black ink on yellowed paper.",
      image_alt_zh: "一本手写希伯来文祈祷书摊开的两页，黑色墨迹写在泛黄的纸上。",
      image_caption_en: "Hebrew evening prayers (*Ma’ariv*) from Kaifeng, ca. 1642–1699, likely recopied after the 1642 flood. Museum of the Bible, Washington, D.C., MS.000663.",
      image_caption_zh: "开封希伯来文晚祷经文抄本，约1642–1699年，很可能是1642年洪水后重新抄写的。华盛顿圣经博物馆藏，编号MS.000663。",
    },
    {
      id: "entry-3",
      title_en: "When Did They Come?",
      title_zh: "他们何时到来？",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "What should be a simple question to answer is not. The community’s 1489 Stele, a stone erected in 1489 that still survives today, points to an arrival in the early 12th century, while the Song still ruled Kaifeng, with most scholars, including Irene Eber, agreeing with this claim. Later inscriptions, however, tell a different story, one that places the arrival of the Jewish faith in China back in the days of the Han dynasty, centuries earlier. Nonetheless, it is likely that the community that came to be known as the Kaifeng Jews did arrive when Kaifeng was the capital of the Northern Song, settled, and built their community even after the Northern Song dynasty fell.",
      ],
      body_zh: [
        "这本应是一个简单的问题，答案却并不简单。社群于1489年立下的石碑至今仍存，碑文表明他们是在12世纪初、宋朝仍统治开封时到来的，包括伊爱莲（Irene Eber）在内的大多数学者都认同这一说法。然而，后来的碑文却讲述了另一个故事，把犹太教传入中国的时间上推到早得多的汉代。尽管如此，后来被称为“开封犹太人”的这个群体，很可能确实是在开封作为北宋都城时到来并定居下来的；即使在北宋灭亡之后，他们依然在此建设自己的社群。",
      ],
      sources: "Laytner 25; Eber 31–32, 38.",
      image: "images/entry-3.jpg",
      image_focus: "top",
      image_alt_en: "Black-and-white rubbing of a tall, round-topped stone tablet covered in columns of Chinese characters, with a large title at the top.",
      image_alt_zh: "一块圆顶高石碑的黑白拓片，碑面布满竖行汉字，顶部有大字碑额。",
      image_caption_en: "Rubbing of the 1489 stele from the Kaifeng synagogue, made in the Republican period. Royal Ontario Museum, Toronto, Bishop William C. White Collection, 920.23.1.A.",
      image_caption_zh: "开封犹太会堂1489年石碑（《重建清真寺记》）拓片，民国时期拓制。多伦多皇家安大略博物馆藏，怀履光（William C. White）主教收藏，编号920.23.1.A。",
    },

    // A group line (see HOW TO GROUP ENTRIES at the top).
    { group_en: "The Hall of Israel", group_zh: "以色列殿" },
    {
      id: "entry-4",
      title_en: "A Synagogue in Chinese Dress",
      title_zh: "中式外衣下的犹太会堂",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "If a traveler in eastern Kaifeng was to walk down Earth Market Street, they would have passed by a gate which, according to one account, was guarded by two stone lions, like would be found at most Buddhist temples. Past that gate would lay three courtyards facing towards Jerusalem, red pillars, and sweeping tiled roofs. It looked nothing like the synagogues we may see every day in Israel and the West, but that is what it was. This synagogue was known as the Hall of Israel, or by its other name, the Temple of Purity and Truth, which was the same name Chinese Muslims often gave their mosques. The only pictures we have of the synagogue are the drawings of a Jesuit named Jean Domenge.",
      ],
      body_zh: [
        "假如一位旅人走在开封城东的土市字街上，他会经过一座大门——据一份记载，门前有两尊石狮把守，就像大多数佛寺门前那样。穿过大门，是朝向耶路撒冷的三进院落、朱红的柱子和舒展的瓦顶。它看起来与我们今天在以色列和西方常见的犹太会堂毫无相似之处，但它确实是一座犹太会堂。这座会堂被称为“以色列殿”，又名“清真寺”，意为“纯洁与真理之寺”——这也正是中国穆斯林常为其礼拜寺所取的名字。我们今天所能见到的这座会堂的图像，只有耶稣会士孟正气（Jean Domenge）留下的素描。",
      ],
      sources: "Laytner 30–31, 28.",
      image: "images/entry-4.jpg",
      image_alt_en: "Numbered line drawing of a walled compound seen from above: gates and halls stand one behind another across courtyards with trees, leading to a large main hall at the back.",
      image_alt_zh: "带编号的围墙院落鸟瞰线描图：一道道大门和殿堂在植有树木的庭院间前后排列，通向后方的大殿。",
      image_caption_en: "The Kaifeng synagogue compound, after a drawing by the Jesuit Jean Domenge, 1722. From W. C. White, *Chinese Jews*.",
      image_caption_zh: "开封犹太会堂院落全景，据耶稣会士孟正气（Jean Domenge）1722年素描绘制。出自怀履光《中国犹太人》。",
    },
    {
      id: "entry-5",
      title_en: "Long Live the Emperor",
      title_zh: "皇帝万岁",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "Officially recognized temples in China had to display a tablet that wished the reigning emperor ten thousand years of life. Of course, the Hall of Israel was no exception, and the tablet stood in its own pavilion in the main hall. Just above the tablet, however, were words in Hebrew, which together formed one of the most important lines in Judaism as a whole: the Shema, “Hear, O Israel, the Lord is our God, the Lord is one.” Behind the tablet and the Shema were the Chair of Moses, and the Ark that contained the Torah scrolls.",
      ],
      body_zh: [
        "中国官方认可的寺庙都必须供奉一块牌位，祝当朝皇帝万岁。以色列殿自然也不例外，这块牌位就立在大殿中一座小亭之内。然而，就在牌位上方，写着一行希伯来文，构成了整个犹太教中最重要的经文之一——“示玛”（Shema）：“以色列啊，你要听！耶和华我们的神是独一的主。”在牌位和“示玛”经文后方，是“摩西椅”和存放妥拉经卷的约柜。",
      ],
      sources: "Laytner 29, 31–32.",
      image: "images/entry-5.jpg",
      image_alt_en: "Numbered line drawing of the inside of a hall: tall columns, an altar table with an incense burner, vases, candlesticks and lamps, a tall chair, and behind it a small pavilion holding an inscribed tablet. A printed caption runs along the bottom.",
      image_alt_zh: "带编号的大殿内部线描图：高大的立柱，摆着香炉、花瓶、烛台和灯台的供桌，一把高椅，椅后是供奉题字牌位的小亭。底部有印刷的说明文字。",
      image_caption_en: "Interior of the Kaifeng synagogue, after Jean Domenge, 1722. The numbered key marks the Emperor’s Tablet, the Hebrew inscription above it, and the Chair of Moses. From W. C. White, *Chinese Jews*.",
      image_caption_zh: "开封犹太会堂内部图，据孟正气1722年素描绘制。图中编号标出了皇帝万岁牌、牌位上方的希伯来文题字以及“摩西椅”。出自怀履光《中国犹太人》。",
    },
    {
      id: "entry-6",
      title_en: "Hebrew in Four Tones",
      title_zh: "用四声诵读希伯来文",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "By around the year 1700, the traditional melodies for chanting the Torah had been forgotten by the Jewish community of Kaifeng. The congregation adapted in its own way, reading the Hebrew aloud using the four tones of spoken Chinese, sounding similar to Mandarin. Jean Domenge heard the recitation of prayers with this method and, as someone who spoke Hebrew fluently, found the pronunciation dreadful. Other customs had also changed as time went on, prayers were led by a barefoot Rabbi, with his face covered and a red sash across his body. And on Simchat Torah, when the scrolls were carried, an attendant would hold a silk parasol over his head, just like in a Chinese festival parade.",
      ],
      body_zh: [
        "到了1700年前后，开封犹太社群已经遗忘了诵唱妥拉的传统曲调。会众以自己的方式加以适应：他们用汉语口语的四个声调来朗读希伯来文，听起来就像在说中文。孟正气听过用这种方式进行的诵读；作为一位精通希伯来语的人，他觉得这种发音糟糕透顶。随着时间推移，其他习俗也发生了变化：领祷的拉比赤着双脚，面部遮盖，身上斜披一条红色绶带。在西赫托拉节（诵经节）上，当经卷被抬出巡行时，会有一名侍从为拉比撑起一把丝绸伞盖，就像中国节庆游行中那样。",
      ],
      sources: "Laytner 32.",
      image: "images/entry-6.jpg",
      image_alt_en: "A pen drawing in a museum display case: a man in a robe stands on a round, stepped platform before a tall chair, with a second man beside him and a third standing to the left. Two lines of Hebrew run across the top and a handwritten French caption across the bottom.",
      image_alt_zh: "展柜中的一幅钢笔画：一名身穿长袍的男子站在圆形台阶上，面对一把高椅，身旁另有一人，左边还站着第三人。画纸上方写有两行希伯来文，下方是手写的法文说明。",
      image_caption_en: "Jean Domenge, “A Jew of Kaifeng reading the Bible at the Chair of Moses, with two prompters,” 1722. Jesuit Archives, Rome. Above: Domenge’s notes on the Hebrew of the Shema as read in Kaifeng. Photo of an exhibition display.",
      image_caption_zh: "孟正气，《开封犹太人在摩西椅前诵读〈圣经〉，旁有两名提词人》，1722年。罗马耶稣会档案馆藏。上方为孟正气记录的开封人诵读“示玛”经文时的希伯来文笔记。图为展览展品照片。",
    },
    {
      id: "entry-7",
      title_en: "Adam and Pan Gu",
      title_zh: "亚当与盘古",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "When the Jews of Kaifeng inscribed their history into stone, it was written for Chinese readers. God was written as Tian, meaning “Heaven.” The Ten Commandments were said to match the Five Relationships of Confucius, and Adam, the first man in the Bible, was merged with Pan Gu, the giant in Chinese mythology whose body became the world. Abraham and Moses were dated to the calendar of the Zhou dynasty. Key figures in Judaism such as Abraham and Ezra were honoured as Chinese families would honour their ancestors, with the burning of incense. To the Kaifeng Jews, this was how they told their story in a way their neighbours could understand.",
      ],
      body_zh: [
        "开封犹太人把自己的历史刻在石碑上时，是写给中国读者看的。上帝被写作“天”。十诫被认为与儒家的“五伦”相合；《圣经》中的第一个人亚当，则与盘古——中国神话中那位身躯化为天地万物的巨人——合而为一。亚伯拉罕和摩西的年代被换算成周朝的纪年。亚伯拉罕、以斯拉等犹太教中的重要人物，像中国家庭祭祀祖先那样，受到焚香供奉。对开封犹太人而言，这就是他们以邻里能够理解的方式讲述自身故事的办法。",
      ],
      sources: "Eber 37–38; Laytner 29.",
      image: "images/entry-7.jpg",
      image_alt_en: "Woodblock print of Pan Gu: a broad, bearded figure with two small horns, his body covered in long hair and his hands together at his chest, beneath three large Chinese characters.",
      image_alt_zh: "盘古木刻像：一位胡须浓密、头顶有两只小角的魁梧人物，全身覆盖长毛，双手合于胸前，上方有三个大字。",
      image_caption_en: "Pan Gu, the giant of Chinese creation myth, from the Ming illustrated encyclopedia *Sancai Tuhui* (1609).",
      image_caption_zh: "盘古像，出自明代类书《三才图会》（1609年）。",
    },
    {
      id: "entry-8",
      title_en: "The Sect That Plucks the Sinew",
      title_zh: "挑筋教",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "The neighbours of the Kaifeng Jews called them the *Tiaojin jiao*, the “sect that plucks out the sinew.” They were called this because of a dietary law part of Jewish kosher dietary laws, as Jews do not eat the sciatic sinew of various animals, as in Genesis Jacob was struck by an angel in the hip at the sinew. As a result, Kaifeng butchers removed it from every animal. Other nicknames for the Kaifeng Jews were the “blue-cap Muslims,” as the kippahs they wore were small blue caps. The Jews called their religion a *jiao*, meaning a teaching or sect. In Kaifeng, as time went on, they were not foreigners, rather they were just another sect with their own scriptures, temple, and laws.",
      ],
      body_zh: [
        "开封犹太人的邻居称他们为“挑筋教”。这个名字来自犹太洁食律法中的一条饮食规定：在《创世记》中，雅各被天使击中了大腿窝的筋，因此犹太人不吃动物大腿窝的筋。于是，开封的屠夫会把每头牲畜的这根筋剔除。开封犹太人的另一个外号是“蓝帽回回”，因为他们所戴的基帕（kippah）是蓝色的小帽。犹太人则把自己的宗教称为“教”，意为一种教导或教派。随着时间推移，在开封人眼中，他们不再是外国人，而只是又一个拥有自己经书、寺庙和律法的教派。",
      ],
      sources: "Eber 35–36; Laytner 31.",
      image: "images/entry-8.jpg",
      image_focus: "top",
      image_alt_en: "Old black-and-white photograph of a man in a dark robe and cap seated in a chair, with a boy in a cap and jacket standing beside him.",
      image_alt_zh: "一张黑白老照片：一位身穿深色长袍、头戴便帽的男子坐在椅子上，身旁站着一个戴帽穿褂的男孩。",
      image_caption_en: "Kaifeng Jews, photographed c. 1907. Anonymous photograph, first published in *National Geographic*, 1907.",
      image_caption_zh: "开封犹太人，约摄于1907年。佚名摄影，最初刊登于1907年《国家地理》杂志。",
    },

    // A group line (see HOW TO GROUP ENTRIES at the top).
    { group_en: "Scholars and Officials", group_zh: "士大夫" },
    {
      id: "entry-9",
      title_en: "Jewish Mandarins",
      title_zh: "犹太士大夫",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "In Imperial China, there was one main path to gain wealth and honour: the civil service examinations. Candidates for civil service spent years studying the Confucian classics, with only a tiny fraction passing the highest level. The Jews of Kaifeng achieved extraordinary success in this regard, passing in remarkable numbers. On a stone tablet of 1512 to commemorate the rebuilding of the synagogue years earlier, the names of 214 donors were carved in stone, and of them, 38 held civil or military office. Each man named had a Chinese name for the outside world and a Hebrew name for the synagogue. This success that the Kaifeng Jews achieved raised a quiet dilemma, as district magistrates were also the priests of the government temples, and had to make offerings at these government temples. However, the commandments state “You shall have no other gods before me.” How did Jewish magistrates deal with this dilemma? We cannot be certain.",
      ],
      body_zh: [
        "在中华帝国，获取财富与荣誉的主要途径只有一条：科举考试。应试者要花多年时间研读儒家经典，而能通过最高一级考试的只是极少数。开封犹太人在这方面取得了非凡的成就，中第者人数之多令人瞩目。1512年社群重修会堂时，有214位捐助者的名字被刻在石碑上，其中38人担任文职或武职官员。碑上所列的每个人，都有一个对外使用的中文名字，以及一个在会堂中使用的希伯来名字。开封犹太人的这番成功也带来了一个隐而不显的难题：知县同时也是官方祠庙的主祭，必须向天、地和地方神灵献祭。然而，第一条诫命说：“除了我以外，你不可有别的神。”犹太官员是如何面对这一难题的？我们无从确知。",
      ],
      sources: "Laytner 30, 83.",
      image: "images/entry-9.jpg",
      image_focus: "top",
      image_alt_en: "Rubbing of a tall, round-topped stone tablet covered in columns of Chinese characters, with a large title framed by carvings at the top.",
      image_alt_zh: "一块圆顶高石碑的拓片，碑面布满竖行汉字，顶部是大字碑额，两侧有雕饰。",
      image_caption_en: "Rubbing of the 1512 stele, “Record of the Temple Honouring the Scriptures of the Way” (尊崇道经寺记), from the Kaifeng synagogue. University of Washington East Asia Library.",
      image_caption_zh: "开封犹太会堂1512年《尊崇道经寺记》碑拓片。华盛顿大学东亚图书馆藏。",
    },
    {
      id: "entry-10",
      title_en: "Zhao Yingcheng, “The Great Advisor”",
      title_zh: "赵映乘：“伟大的顾问”",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "Zhao Yingcheng was a 17th century Chinese Jew. Born in 1619, he grew up with a dynasty nearing its end, as the Manchu armies were closing in and the Ming dynasty was about to collapse once and for all. He read Hebrew, and earned the highest examination degree in 1646. In that same year, he was put in charge of the Board of Punishments for the Qing Dynasty. He was sent to Fujian, he fought bandits and founded schools. In 1653, he returned to Kaifeng and found his community damaged and destroyed by a great flood, the 1642 Yellow River Flood. He spent money he had accumulated throughout his career to rebuild the synagogue and restore the damaged scrolls. He even wrote a book about the rescue of the scrolls, which is lost. His Hebrew name was Moshe ben Avram.",
      ],
      body_zh: [
        "赵映乘是17世纪的一位中国犹太人。他生于1619年，成长于一个王朝走向末路的时代：满洲大军步步逼近，明朝即将彻底覆灭。他能读希伯来文，并于1646年考取了科举的最高功名——进士。同年，他被任命主管清朝的刑部。他曾被派往福建，在那里剿灭盗匪、兴办学校。1653年，他回到开封，发现自己的社群已被一场大洪水——1642年黄河大水——摧残殆尽。他拿出多年仕途积攒的钱财，重建会堂并修复受损的经卷。他甚至写了一本关于抢救经卷的书，可惜已经失传。他的希伯来名字是摩西·本·亚伯兰（Moshe ben Avram）。",
      ],
      sources: "Laytner 97–100.",
      image: "images/entry-10.jpg",
      image_focus: "top",
      image_alt_en: "Illustration: a Qing official in a dark robe with an embroidered crane badge sits by a window; outside, workers labour around a large hall under construction, surrounded by scaffolding.",
      image_alt_zh: "插图：一位身穿深色官服、胸前绣有仙鹤补子的清朝官员坐在窗边；窗外，工人们在一座搭着脚手架、尚未完工的大殿周围劳作。",
      image_caption_en: "AI illustration: Zhao Yingcheng (1619–c. 1657), Qing official and leader of the Kaifeng Jewish community, with the synagogue being rebuilt behind him.",
      image_caption_zh: "AI插图：赵映乘（1619–约1657），清朝官员、开封犹太社群领袖，身后为正在重建的会堂。",
    },

    // A group line (see HOW TO GROUP ENTRIES at the top).
    { group_en: "Visitors from Rome", group_zh: "来自罗马的访客" },
    {
      id: "entry-11",
      title_en: "The Wrong Guest",
      title_zh: "错认的来客",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "In 1605, a scholar named Ai Tian from Kaifeng called on a Jesuit named Matteo Ricci present in Beijing. He had heard that these foreigners also worshipped one God, and viewed Ricci as a potential brother in faith, and greeted him as such. Ricci believed he had found long-lost Chinese Christians, though he would soon realize that assumption was incorrect. Ai Tian looked at a painting of Mary with the infant children Jesus and John and saw Rebecca with her sons Jacob and Esau. Ricci eventually showed him a Hebrew Bible, and Ai Tian quickly recognized the script as his people’s language, though his capability to read it was limited. It became clear to both men the other was not who they thought.",
      ],
      body_zh: [
        "1605年，一位名叫艾田的开封学者前往北京，拜访当时在京的耶稣会士利玛窦。他听说这些外国人也敬拜唯一的神，便把利玛窦视为可能的同道教友，并以此相待。利玛窦则以为自己找到了失散已久的中国基督徒，不过他很快就会意识到这一判断并不正确。艾田看到一幅描绘圣母马利亚与婴孩耶稣和约翰的画，却把它看成了利百加与她的两个儿子雅各和以扫。后来，利玛窦给他看了一部希伯来文《圣经》，艾田立刻认出这正是本民族的文字，尽管他的阅读能力有限。两人都明白了：对方并不是自己所以为的那种人。",
      ],
      sources: "Laytner 26; Eber 33.",
      image: "images/entry-11.jpg",
      image_alt_en: "Illustration: a Jesuit priest in black robes talks with a Chinese scholar in a room hung with a painting of the Madonna and Child and a second religious painting, above a crucifix and two candles.",
      image_alt_zh: "插图：一位身穿黑袍的耶稣会士与一位中国学者交谈，屋内挂着一幅圣母子画像和另一幅宗教画，画下摆着十字苦像和两支蜡烛。",
      image_caption_en: "AI illustration: Ai Tian visits the Jesuit Matteo Ricci in Beijing, 1605.",
      image_caption_zh: "AI插图：1605年，艾田在北京拜访耶稣会士利玛窦。",
    },
    {
      id: "entry-12",
      title_en: "An Offer from the Rabbi",
      title_zh: "拉比的邀请",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "Ricci attempted to convert the Kaifeng Jews. Three years later, in 1608, he sent two Chinese converts to Kaifeng with a letter, stating the Messiah had already come and offering the New Testament. The rabbi was clear in his reply, stating the Messiah would not come for another ten thousand years. Nonetheless, they said they would gladly welcome Ricci in their community, even stating he could become a rabbi, as long as he ceased eating pork.",
      ],
      body_zh: [
        "利玛窦曾试图让开封犹太人皈依。三年后，也就是1608年，他派两名中国信徒携信前往开封，信中称弥赛亚已经降临，并愿意为他们提供《新约》。拉比在回信中说得很明白：弥赛亚还要再过一万年才会到来。尽管如此，他们仍表示乐意接纳利玛窦加入社群，甚至表示他可以成为拉比，只要他不再吃猪肉。",
      ],
      sources: "Laytner 26.",
      image: "images/entry-12.jpg",
      image_alt_en: "Illustration: an elderly Chinese scholar writes with a brush at a desk, beside an opened letter in Western handwriting with a red wax seal.",
      image_alt_zh: "插图：一位年长的中国学者在书桌前执笔书写，旁边放着一封已拆开、以西文手写并带有红色火漆印的信。",
      image_caption_en: "AI illustration: the rabbi of Kaifeng writes his reply to Matteo Ricci, 1608.",
      image_caption_zh: "AI插图：1608年，开封拉比给利玛窦写回信。",
    },
    {
      id: "entry-13",
      title_en: "The Scroll Hunters",
      title_zh: "寻经者",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "Ricci’s book on China eventually spread the news of the Jews of Kaifeng throughout all of Europe. The Jesuits were interested for their own reasons; they believed that prophecies of Jesus had been erased from the Bible by Jewish scribes, and hoped that the Kaifeng scrolls, isolated, would provide an older, uncensored text. For a whole century, Jesuit visitors came to Kaifeng to look at, copy, and buy these scrolls, though the community refused to sell. This includes Domenge, who knew Hebrew, and who found the scrolls nearly identical to those in Europe. He was told that “selling your sacred texts is like selling the Lord himself.”",
      ],
      body_zh: [
        "利玛窦关于中国的著作最终把开封犹太人的消息传遍了整个欧洲。耶稣会士对此兴趣浓厚，自有其原因：他们相信，《圣经》中关于耶稣的预言曾被犹太抄经人删去，因而希望与世隔绝的开封经卷能保存一个更古老、未经删改的文本。整整一个世纪里，耶稣会访客不断来到开封，查看、抄录并购买这些经卷，但社群拒绝出售。其中就包括精通希伯来文的孟正气，他发现这些经卷与欧洲的版本几乎完全相同。他得到的回答是：“卖经，卖了主一样。”",
      ],
      sources: "Laytner 26–28.",
      image: "images/entry-13.jpg",
      image_alt_en: "Illustration: a Jesuit reaches toward an open cabinet of scrolls while a Qing official raises his hand to stop him.",
      image_alt_zh: "插图：一位耶稣会士伸手探向一个敞开的卷轴柜，一位清朝官员举手拦住他。",
      image_caption_en: "AI illustration: a Jesuit visitor is refused the synagogue’s Torah scrolls, Kaifeng, 1720s.",
      image_caption_zh: "AI插图：18世纪20年代，一位耶稣会访客在开封求购会堂的妥拉经卷，遭到拒绝。",
    },

    // A group line (see HOW TO GROUP ENTRIES at the top).
    { group_en: "Flood and Silence", group_zh: "洪水与沉寂" },
    {
      id: "entry-14",
      title_en: "The Year the River Came",
      title_zh: "黄河泛滥之年",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "In the mid-17th century, rebel leader Li Zicheng and his armies laid siege to Kaifeng. While the siege was ongoing, the dikes holding back the Yellow River were broken, and the city was flooded, with over 80% of the population perishing. The synagogue was destroyed, however some members of the community survived and went into its ruins to save the damaged scrolls. There are contradicting claims as to who broke the dikes. A 1663 Kaifeng synagogal stele claims that it was the fault of the rebel armies, while modern historians tend to put the blame on the Ming Army. Either way, the flood damaged and reshaped Kaifeng beyond recognition. The synagogue itself, however, would be rebuilt.",
      ],
      body_zh: [
        "17世纪中叶，起义军首领李自成率军围攻开封。围城期间，挡住黄河的堤坝被决开，全城遭淹，八成以上的人口罹难。会堂被毁，但部分幸存的社群成员冒险进入废墟，抢救出受损的经卷。关于究竟是谁决开了堤坝，说法相互矛盾：开封犹太会堂1663年的石碑认为是起义军所为，而现代历史学家则倾向于归咎于明军。无论如何，这场洪水让开封面目全非。不过，会堂本身后来得到了重建。",
      ],
      sources: "Laytner 98–99; Eber 51 n. 8.",
      image: "images/entry-14.jpg",
      image_alt_en: "Illustration in the style of an oil painting: under storm clouds, brown floodwater pours through a broken earthen bank and sweeps across a walled Chinese city; only roofs, a pagoda and the city wall rise above the water, with people crowded on the rooftops.",
      image_alt_zh: "仿油画风格插图：乌云密布之下，浑浊的洪水从决口的土堤奔涌而出，漫过一座有城墙的中国城市；水面上只露出屋顶、一座宝塔和城墙，屋顶上挤满了人。",
      image_caption_en: "AI illustration: the Yellow River floods Kaifeng during the siege of 1642.",
      image_caption_zh: "AI插图：1642年开封被围期间，黄河决口淹没全城。",
    },
    {
      id: "entry-15",
      title_en: "A Century Without Visitors",
      title_zh: "无人到访的一个世纪",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "1723 marked the beginning of a period where visitors to Kaifeng were few and far between, if any. The emperor had confined the Jesuits to Beijing and Canton. When visitors returned, the Kaifeng Jewish community had changed. No rabbi could read Hebrew, as the last one who could died around 1810. As a result, in 1850, a Jew named Zhao Nianzu wrote a letter pleading to Western Jews to send teachers and money to save the synagogue, however it took twenty years for the letter to reach anyone. By that time, six of the Torah scrolls were sold, likely to people the sellers believed were fellow Jews. In 1866, an American missionary arrived, finding only a muddy field with pools of standing water. The building was sold piece by piece.",
      ],
      body_zh: [
        "1723年起，前往开封的访客寥寥无几，甚至几乎绝迹。当时，皇帝已将耶稣会士限制在北京和广州。等到访客再度到来时，开封犹太社群已今非昔比。再也没有能读希伯来文的拉比——最后一位能读的拉比已于1810年前后去世。于是，1850年，一位名叫赵念祖的犹太人写信恳求西方犹太人派遣教师、提供资金，以挽救会堂，但这封信过了二十年才送到收信人手中。到那时，已有六卷妥拉经卷被卖掉，买主很可能被卖方当成了同胞犹太人。1866年，一位美国传教士来到这里，只看到一片泥泞的空地和几洼积水。会堂建筑早已被一块一块地拆卖。",
      ],
      sources: "Laytner 32–34; Eber 33–34.",
      image: "images/entry-15.jpg",
      image_alt_en: "Old black-and-white photograph of a narrow street lined with shops, with large cloth signboards bearing Chinese characters hung overhead; men stand along the street and a rickshaw waits at the left.",
      image_alt_zh: "一张黑白老照片：狭窄的街道两旁店铺林立，头顶悬挂着写有汉字的大幅布招牌；街边站着几名男子，左侧停着一辆人力车。",
      image_caption_en: "Earth Market Street, Kaifeng, 1910. The site of the vanished synagogue lay just beyond the shops on the right. From W. C. White, *Chinese Jews*.",
      image_caption_zh: "1910年的开封土市字街。早已消失的犹太会堂旧址就在右侧店铺后方。出自怀履光《中国犹太人》。",
    },

    // A group line (see HOW TO GROUP ENTRIES at the top).
    { group_en: "Afterlives", group_zh: "余韵" },
    {
      id: "entry-16",
      title_en: "A Bishop from Toronto",
      title_zh: "来自多伦多的主教",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "In the year 1909, William Charles White, a Canadian Anglican missionary, became bishop in Kaifeng. He became fascinated with the history of the Kaifeng Jews and by the vanished synagogue. He bought the site of the synagogue, moved the last standing stone tablet near his church, and collected whatever relics he could. In 1919, he gathered the remaining Jewish families of Kaifeng to try and revive their community, though practically nothing came of it. He returned to Canada in 1933 and became keeper of the Chinese collection at the Royal Ontario Museum, which includes several Kaifeng objects he brought. Not everyone in Kaifeng viewed White as some kind of rescuer, with a local scholar calling the sale of the synagogue’s site a national disgrace, and local papers accusing the bishop of trying to bring the stones to foreign countries.",
      ],
      body_zh: [
        "1909年，加拿大圣公会传教士怀履光（William Charles White）出任开封主教。他对开封犹太人的历史和早已消失的会堂产生了浓厚兴趣。他买下会堂旧址，把最后一块仍然矗立的石碑移到他的教堂附近，并尽力收集各种遗物。1919年，他召集开封仅存的犹太家族，试图复兴他们的社群，但几乎毫无成果。1933年，他回到加拿大，成为皇家安大略博物馆中国藏品的主管；馆中有若干件他带回的开封文物。并非所有开封人都把怀履光视为救星：一位本地学者称出售会堂旧址是国耻，当地报纸也指责这位主教企图把石碑运往国外。",
      ],
      sources: "Laytner 34, 166–167, 249–250.",
      image: "images/entry-16.jpg",
      image_focus: "50% 20%",
      image_alt_en: "Sepia portrait photograph of a balding man with a moustache, wearing a dark suit and a clerical collar.",
      image_alt_zh: "一张棕褐色肖像照：一位头发稀疏、留着小胡子的男子，身穿深色西装，戴着牧师领。",
      image_caption_en: "Bishop William Charles White (1873–1960), c. 1930. Royal Ontario Museum, via Wikimedia Commons.",
      image_caption_zh: "怀履光主教（William Charles White，1873–1960），约1930年。皇家安大略博物馆藏，经维基共享资源。",
    },
    {
      id: "entry-17",
      title_en: "A Revival Interrupted",
      title_zh: "中断的复兴",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "Many Kaifeng Jews never forgot their origins. In a 1920 census, the descendants of Kaifeng Jews occasionally wrote “Jew” as their nationality. In the 1980s, when China opened up, Jewish visitors from abroad arrived, and some descendants began learning Hebrew and about Judaism. Schools opened and by 2016, nineteen descendants of Kaifeng Jews had made Aliyah to Israel, converted, and became Israeli citizens. In 2008 the city placed a stone marker outside a hospital that stands on the site of the old synagogue, however in 2014–2015, the schools were shut down, the markers removed, and foreign Jewish tour groups were turned away.",
      ],
      body_zh: [
        "许多开封犹太人从未忘记自己的根源。在1920年的一次人口普查中，偶尔有开封犹太人的后裔在民族一栏填写“犹太”。20世纪80年代中国对外开放后，海外犹太访客纷至沓来，一些后裔开始学习希伯来语和犹太教知识。学校陆续开办；到2016年，已有十九名开封犹太后裔移居以色列（阿利亚），皈依犹太教并成为以色列公民。2008年，开封市在旧会堂遗址上的一家医院门外立了一块石碑；然而在2014至2015年间，学校被关闭，标志被拆除，外国犹太旅游团也被拒之门外。",
      ],
      sources: "Laytner 216, 250–251.",
      image: "images/entry-17.jpg",
      image_alt_en: "Photograph of an elderly woman with grey hair and folded arms, seated in a plain room; behind her are a bamboo chair, a washstand and enamel basins.",
      image_alt_zh: "一张照片：一位白发老妇人双臂交叉，坐在一间简朴的屋子里；她身后有一把竹椅、一个脸盆架和几个搪瓷盆。",
      image_caption_en: "A member of the Jewish Zhao clan, Kaifeng, 2005. Photo: Asteiner, CC BY-SA 3.0, via Wikimedia Commons.",
      image_caption_zh: "开封犹太赵氏家族成员，2005年。摄影：Asteiner，CC BY-SA 3.0授权，经维基共享资源。",
    },
    {
      id: "entry-18",
      title_en: "Why Did They Last So Long?",
      title_zh: "他们为何能延续如此之久？",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "What history shows us is that for nearly seven full centuries, the Jews of Kaifeng managed to keep their Jewish identity to some significant extent despite being almost entirely cut off from other Jews. How did they manage? Irene Eber argues that the Jews of Kaifeng adopted the Chinese lineage system, so being Jewish became a matter of family rather than of a belonging to the Jewish people. Erik Zürcher notes that their ability to maintain their identity in an environment which lacked oppression, at least on the level that Western Jews experienced, contradicts the theory that the maintaining of Jewish identity has historically been caused by oppression, and he sees the Kaifeng Jews as a people who were Confucian in public and Jewish at home, and amongst themselves. Historians generally do agree that there is no record of persecution against the Jews of Kaifeng, and as a result, one must lend credence to Zürcher’s claim that this acts as a counter-point to the idea Jews held onto their identity because of hostile surroundings.",
      ],
      body_zh: [
        "历史告诉我们，在将近整整七个世纪里，开封犹太人几乎与其他犹太人完全隔绝，却在相当程度上保住了自己的犹太身份。他们是如何做到的？伊爱莲（Irene Eber）认为，开封犹太人采纳了中国的宗族制度，因此犹太身份成了家族的事，而不再是归属于犹太民族的问题。许理和（Erik Zürcher）指出，他们能在没有压迫——至少没有西方犹太人所经历的那种程度的压迫——的环境中保持身份认同，这与“犹太身份的维系历来源于压迫”的理论相矛盾；在他看来，开封犹太人在公开场合是儒者，在家中和彼此之间则是犹太人。历史学家普遍认同，没有任何开封犹太人遭受迫害的记录，因此我们不得不承认许理和观点的分量：开封的例子反驳了“犹太人之所以坚守身份，是因为身处敌意环境”这一看法。",
      ],
      sources: "Eber 35; Laytner 36–37.",
      image: "images/entry-18.jpg",
      image_alt_en: "Two facing pages of an old handwritten book: Chinese names in vertical columns, with short lines of Hebrew script between them.",
      image_alt_zh: "一本旧手抄本摊开的两页：竖行书写的汉字人名之间，穿插着一行行简短的希伯来文。",
      image_caption_en: "Names of men of the Kaifeng Jewish community in Hebrew and Chinese characters, from the community’s Memorial Book (genealogy), c. 17th century. Hebrew Union College, Cincinnati.",
      image_caption_zh: "开封犹太社群男性成员名录，以希伯来字母和汉字书写，出自社群的《纪念簿》（族谱），约17世纪。辛辛那提希伯来联合学院藏。",
    },
    {
      id: "entry-19",
      title_en: "The Price Tag",
      title_zh: "标价",
      summary_en: "",
      summary_zh: "",
      body_en: [
        "At some point in the 1930s, a Jewish American traveler in a small town in northeast China stopped at a stall selling bowls. The seller glanced at the bottom of the bowl and named the price, twenty-five cents. The buyer looked too, and noticed that, on the base, painted with a Chinese brush, appeared the letters *kaph* and *hey* from the Hebrew script, which acted as the Hebrew way to write 25. The buyer was shocked, he recognized the script, and asked where the merchant had learned it. The seller had learned it from his father, who learned it from his. This way of marking prices has always been in his family, and he had no clue it was Hebrew.",
      ],
      body_zh: [
        "20世纪30年代的某一天，一位美国犹太旅人在中国东北一座小镇上的碗摊前停下脚步。摊主瞥了一眼碗底，报出价钱：二十五分。买主也看了看，发现碗底用毛笔写着两个希伯来字母——kaph（כ）和he（ה），这正是希伯来文表示“25”的写法。买主大吃一惊，他认得这种文字，便问摊主是从哪里学来的。摊主说，他是跟父亲学的，父亲又是跟祖父学的。家里一直用这种方式标价，而他根本不知道那是希伯来文。",
      ],
      sources: "Laytner 35.",
      image: "images/entry-19.jpg",
      image_alt_en: "Illustration: an upturned blue-and-white bowl on a wooden market stall, with two Hebrew letters painted on its base; behind it, a street of shops leads to a city gate.",
      image_alt_zh: "插图：木制货摊上倒扣着一只青花瓷碗，碗底写着两个希伯来字母；后方是一条店铺林立、通向城门的街道。",
      image_caption_en: "AI illustration: a bowl priced in Hebrew numerals (כה, “25”), northeast China, 1930s.",
      image_caption_zh: "AI插图：用希伯来数字（כה，即“25”）标价的瓷碗，20世纪30年代，中国东北。",
    },
    // ↑ Paste new entries above this line. Every entry ends with  },
  ],

  // The "Sources" list at the bottom of the page, in Chicago bibliography style and
  // alphabetical order: one source per line. See HOW TO ADD A SOURCE at the top.
  sources: [
    "Bernstein, Moshe Y. “Zhao Yingcheng from Fact to Fiction: The Story of ‘The Great Advisor.’” In *The Chinese Jews of Kaifeng: A Millennium of Adaptation and Endurance*, edited by Anson H. Laytner and Jordan Paper, 97–127. Lanham, MD: Lexington Books, 2017.",
    "Eber, Irene. “Chinese Jews and Jews in China: Kaifeng–Shanghai.” In *Jews in China: Cultural Conversations, Changing Perceptions*, edited by Kathryn Hellerstein, 31–53. University Park: Pennsylvania State University Press, 2019.",
    "Kong, Xianyi. “Delving into the Israelite Religion of Kaifeng: The Patriotic Scholar Shi Jingxun and His Study of the Origins of the Plucking the Sinews Sect of Henan.” In *The Chinese Jews of Kaifeng: A Millennium of Adaptation and Endurance*, edited by Anson H. Laytner and Jordan Paper, 165–177. Lanham, MD: Lexington Books, 2017.",
    "Laytner, Anson H. “Between Survival and Revival: The Impact of Western Jewish Interaction on Kaifeng-Jewish Identity.” In *The Chinese Jews of Kaifeng: A Millennium of Adaptation and Endurance*, edited by Anson H. Laytner and Jordan Paper, 213–246. Lanham, MD: Lexington Books, 2017.",
    "Laytner, Anson H., and Jordan Paper, eds. *The Chinese Jews of Kaifeng: A Millennium of Adaptation and Endurance*. Lanham, MD: Lexington Books, 2017.",
    "Paper, Jordan. “The Issue of the Jewishness of the Chinese Jewish Magistrates.” In *The Chinese Jews of Kaifeng: A Millennium of Adaptation and Endurance*, edited by Anson H. Laytner and Jordan Paper, 83–95. Lanham, MD: Lexington Books, 2017.",
    "Zürcher, Erik. “Eight Centuries in the Chinese Diaspora: The Jews of Kaifeng.” In *The Chinese Jews of Kaifeng: A Millennium of Adaptation and Endurance*, edited by Anson H. Laytner and Jordan Paper, 25–38. Lanham, MD: Lexington Books, 2017.",
    // ↑ Paste new sources above this line. Every source is one line ending with  ",
  ],
};
