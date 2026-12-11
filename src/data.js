// Blessings. Each line is [word ids, English]; {h: "..."} is a small heading inside a blessing.
const OPEN = ["barukh", "atah", "adonai"], KING = ["eloheinu", "melekh", "haolam"];
const BA = [[OPEN, "Blessed are You, Lord"], [KING, "our God, King of the universe,"]];
const B = {
  // ---------- Hanukkah ----------
  "h-candles": {name: "Hanukkah candles", he: "לְהַדְלִיק נֵר חֲנֻכָּה", tr: "L'hadlik ner Chanukah", tags: "menorah chanukah light candle lighting",
    when: "Every night of Hanukkah, just before lighting.", why: "Lighting is itself a commandment, and this blessing names it. The lights recall the Temple menorah, relit when the Maccabees rededicated the Temple in 164 BCE.", lines: [
    ...BA, [["asher", "kidshanu", "bemitzvotav"], "who made us holy with His commandments"],
    [["vetzivanu", "lehadlik", "ner", "shel", "hanukkah"], "and commanded us to light the Hanukkah light."]]},
  "h-miracles": {name: "For the miracles", he: "שֶׁעָשָׂה נִסִּים", tr: "She'asah nisim", tags: "hanukkah chanukah menorah",
    when: "Every night of Hanukkah, right after the candle blessing.", why: "Thanks for the miracles of the Hanukkah story: a small band of Jews beating an empire and, by tradition, one day's oil burning for eight.", lines: [
    ...BA, [["sheasah", "nisim", "laavoteinu"], "who did miracles for our ancestors"],
    [["bayamim", "hahem", "bazman", "hazeh"], "in those days, at this time of year."]]},
  "shehecheyanu": {name: "Shehecheyanu", he: "שֶׁהֶחֱיָנוּ", tr: "Shehecheyanu", tags: "first time new firsts milestone holiday new clothes new fruit season birthday new home",
    when: "For firsts: a holiday's first night, the season's first fruit, new clothes, a milestone.", why: "Gratitude for being alive to reach this moment.", lines: [
    ...BA, [["shehecheyanu", "vekiymanu"], "who has kept us alive and sustained us"],
    [["vehigianu", "lazman", "hazeh"], "and brought us to this time."]]},
  "h-hanerot": {name: "Hanerot Halalu", he: "הַנֵּרוֹת הַלָּלוּ", tr: "Haneirot halalu", tags: "hanukkah chanukah menorah",
    when: "Said after the first candle is lit, while lighting the rest.", why: "Says why we light: the candles are holy, only for looking at and showing off the miracle, never for reading by or any other use.", lines: [
    [["haneirot", "halalu", "anu", "madlikin"], "We light these lights"],
    [["al", "hanisim", "veal", "haniflaot"], "for the miracles and the wonders,"],
    [["veal", "hateshuot", "veal", "hamilchamot"], "for the rescues and the battles"],
    [["sheasita", "laavoteinu", "bayamim", "hahem", "bazman", "hazeh"], "that You did for our ancestors in those days, at this time,"],
    [["al", "yedei", "kohanecha", "hakedoshim"], "through Your holy priests."],
    [["vekhol", "shemonat", "yemei", "hanukkah"], "Throughout the eight days of Hanukkah"],
    [["haneirot", "halalu", "kodesh", "hem"], "these lights are holy,"],
    [["veein", "lanu", "reshut", "lehishtamesh", "bahem"], "and we may not use them for anything,"],
    [["ela", "lirotam", "bilvad"], "only look at them,"],
    [["kedei", "lehodot", "ulehallel", "leshimcha", "hagadol"], "so that we thank and praise Your great name"],
    [["al", "nisecha", "veal", "nifleotecha", "veal", "yeshuatecha"], "for Your miracles, Your wonders and Your saving."]]},
  "h-maoz": {name: "Ma'oz Tzur", he: "מָעוֹז צוּר", tr: "Ma'oz Tzur", tags: "rock of ages song hanukkah chanukah",
    when: "Sung after all the candles are lit.", why: "A song from around the 13th century whose six verses tell of rescues from Egypt, Babylon, Persia and the Greeks. Verse 1 prays for the Temple to be restored.",
    more: "Most families sing only this first verse. The song has five more; they'll come in a later version.", lines: [
    [["maoz", "tzur", "yeshuati"], "Mighty rock of my salvation,"],
    [["lecha", "naeh", "leshabeach"], "to You it is fitting to give praise."],
    [["tikon", "beit", "tefilati"], "Restore my house of prayer,"],
    [["vesham", "todah", "nezabeach"], "and there we will bring a thank-offering."],
    [["leet", "tachin", "matbeach"], "When You have prepared the slaughter"],
    [["mitzar", "hamenabeach"], "of the barking foe,"],
    [["az", "egmor", "beshir", "mizmor"], "then I will complete, with song and psalm,"],
    [["chanukat", "hamizbeach"], "the dedication of the altar."]]},

  // ---------- Shabbat ----------
  "s-candles": {name: "Shabbat candles", he: "נֵר שֶׁל שַׁבָּת", tr: "Ner shel Shabbat", tags: "candle lighting friday night shabbos sabbath",
    when: "Friday, about 18 minutes before sunset. Light first, cover your eyes, then say the blessing.", why: "Usually blessings come before the act, but saying this one would start Shabbat, after which lighting isn't allowed. So you light, cover your eyes, bless, then look: the light is \"new\" to you.", lines: [
    ...BA, [["asher", "kidshanu", "bemitzvotav"], "who made us holy with His commandments"],
    [["vetzivanu", "lehadlik", "ner", "shel", "shabbat"], "and commanded us to light the Shabbat light."]]},
  "children": {name: "Blessing the children", he: "בִּרְכַּת הַבָּנִים", tr: "Birkat habanim", tags: "kids son daughter baby child priestly blessing friday night shabbos",
    when: "Friday night, before Kiddush. Hands on the child's head.", why: "Parents bless each of their children: a first line for a son or for a daughter, then, for every child, the blessing the priests gave the people in the Temple. Babies get it too, often while being held, and many families bless grown children who are home.", lines: [
    {h: "For a son"},
    [["yesimcha", "elohim", "kefrayim", "vechimnasheh"], "May God make you like Ephraim and Menashe."],
    {h: "For a daughter"},
    [["yesimech", "elohim", "kesarah", "rivkah", "rachel", "veleah"], "May God make you like Sarah, Rebecca, Rachel and Leah."],
    {h: "Then, for every child"},
    [["yevarechecha", "adonai", "veyishmerecha"], "May the Lord bless you and keep you."],
    [["yaer", "adonai", "panav", "elecha", "vichuneka"], "May the Lord shine His face on you and be gracious to you."],
    [["yisa", "adonai", "panav", "elecha", "veyasem", "lekha", "shalom"], "May the Lord turn His face toward you and give you peace."]]},
  "kiddush": {name: "Kiddush", he: "קִדּוּשׁ", tr: "Kiddush", tags: "wine friday night shabbos sabbath dinner cup",
    when: "Friday night at the table, over a full cup of wine or grape juice, before washing for challah.", why: "Kiddush means \"making holy\": Shabbat is announced over wine. It opens with the Torah's account of God resting on the seventh day.",
    more: "On Saturday morning, a shorter Kiddush is said; it'll come in a later version.", lines: [
    {h: "Said quietly"},
    [["yom", "hashishi"], "The sixth day."],
    {h: "Genesis 2:1–3"},
    [["vaychulu", "hashamayim", "vehaaretz", "vekol", "tzevaam"], "The heavens and the earth were finished, and all they hold."],
    [["vaychal", "elohim", "bayom", "hashevii", "melachto", "asher", "asah"], "On the seventh day God finished the work He had done,"],
    [["vayishbot", "bayom", "hashevii", "mikol", "melachto", "asher", "asah"], "and on the seventh day He rested from all the work He had done."],
    [["vayvarech", "elohim", "et", "yom", "hashevii", "vaykadesh", "oto"], "God blessed the seventh day and made it holy,"],
    [["ki", "bo", "shavat", "mikol", "melachto"], "because on it He rested from all His work"],
    [["asher", "bara", "elohim", "laasot"], "that God created and made."],
    {h: "Over the wine"},
    [["savri", "maranan", "verabanan", "verabotai"], "With your attention, friends:"],
    ...BA, [["borei", "peri", "hagafen"], "who creates the fruit of the vine."],
    {h: "For the day"},
    ...BA, [["asher", "kidshanu", "bemitzvotav", "veratzah", "vanu"], "who made us holy with His commandments and delighted in us,"],
    [["veshabbat", "kodsho", "beahavah", "uvratzon", "hinchilanu"], "and lovingly, gladly gave us His holy Shabbat,"],
    [["zikaron", "lemaaseh", "vereshit"], "a reminder of the work of creation."],
    [["ki", "hu", "yom", "techilah", "lemikraei", "kodesh"], "It is the first of the holy days,"],
    [["zecher", "litziat", "mitzrayim"], "a reminder of leaving Egypt."],
    [["ki", "vanu", "vacharta", "veotanu", "kidashta", "mikol", "haamim"], "For You chose us and made us holy among all the peoples,"],
    [["veshabbat", "kodshecha", "beahavah", "uvratzon", "hinchaltanu"], "and lovingly, gladly gave us Your holy Shabbat."],
    [[...OPEN, "mekadesh", "hashabbat"], "Blessed are You, Lord, who makes Shabbat holy."]]},
  "washing": {name: "Washing hands", he: "נְטִילַת יָדַיִם", tr: "Netilat yadayim", tags: "wash hands water cup before bread challah",
    when: "Before eating bread: pour water from a cup over each hand, usually twice, right then left. Say this while drying, then stay quiet until Hamotzi.", why: "A ritual washing, not a hygienic one: it recalls how priests washed before eating holy food.", lines: [
    ...BA, [["asher", "kidshanu", "bemitzvotav"], "who made us holy with His commandments"],
    [["vetzivanu", "al", "netilat", "yadayim"], "and commanded us to wash our hands."]]},
  "hamotzi": {name: "Hamotzi", he: "הַמּוֹצִיא", tr: "Hamotzi", tags: "bread challah bagel pita sandwich toast rolls meal",
    when: "Before eating bread. On Shabbat, over two challahs.", why: "One blessing over the bread covers the whole meal. On Shabbat the two loaves recall the double portion of manna that fell before each Shabbat in the desert.", lines: [
    ...BA, [["hamotzi", "lechem", "min", "haaretz"], "who brings bread out of the earth."]]},

  // ---------- Havdalah ----------
  "wine": {name: "Wine", he: "בּוֹרֵא פְּרִי הַגָּפֶן", tr: "Borei p'ri hagafen", tags: "wine grape juice drink cup havdalah kiddush",
    when: "Before drinking wine or grape juice.", why: "Wine gets its own blessing, above other drinks, because it marks every Jewish celebration.", lines: [
    ...BA, [["borei", "peri", "hagafen"], "who creates the fruit of the vine."]]},
  "spices": {name: "Spices", he: "בּוֹרֵא מִינֵי בְשָׂמִים", tr: "Borei minei v'samim", tags: "havdalah besamim smell cloves cinnamon saturday night",
    when: "Havdalah: then smell the spices (cloves, cinnamon) and pass them around.", why: "A sweet smell to lift the spirit as Shabbat leaves.", lines: [
    ...BA, [["borei", "minei", "vesamim"], "who creates kinds of spices."]]},
  "fire": {name: "Fire", he: "בּוֹרֵא מְאוֹרֵי הָאֵשׁ", tr: "Borei m'orei ha'eish", tags: "havdalah candle braided flame saturday night",
    when: "Havdalah: then hold your hands up to the braided candle and look at the light on your fingernails.", why: "You use the fire's light right away, so the blessing isn't for nothing.", lines: [
    ...BA, [["borei", "meorei", "haesh"], "who creates the lights of fire."]]},
  "havdalah": {name: "Havdalah", he: "הַבְדָּלָה", tr: "Havdalah", tags: "separation saturday night end of shabbat motzei shabbos",
    when: "Saturday night, once three stars are out. Then drink the wine and put the candle out in it.", why: "Kiddush welcomes Shabbat over wine; Havdalah sends it off the same way.",
    more: "Many families start with a few verses (Hineh El yeshuati); they'll come in a later version.", lines: [
    ...BA, [["hamavdil", "bein", "kodesh", "lechol"], "who separates holy from ordinary,"],
    [["bein", "or", "lechoshech"], "light from darkness,"],
    [["bein", "yisrael", "laamim"], "Israel from the nations,"],
    [["bein", "yom", "hashevii", "leshes", "yemei", "hamaaseh"], "the seventh day from the six working days."],
    [[...OPEN, "hamavdil", "bein", "kodesh", "lechol"], "Blessed are You, Lord, who separates holy from ordinary."]]},

  // ---------- Food ----------
  "mezonot": {name: "Mezonot", he: "בּוֹרֵא מִינֵי מְזוֹנוֹת", tr: "Borei minei m'zonot", tags: "cake cookies crackers pasta noodles oatmeal cereal rice grain snack",
    when: "Before grain foods that aren't bread: cake, cookies, crackers, pasta, oatmeal, rice.", why: "Bread is special enough for its own blessing; other foods from the five grains (wheat, barley, rye, oats, spelt) get this one.", lines: [
    ...BA, [["borei", "minei", "mezonot"], "who creates kinds of nourishment."]]},
  "haetz": {name: "Fruit from trees", he: "בּוֹרֵא פְּרִי הָעֵץ", tr: "Borei p'ri ha'eitz", tags: "fruit apple orange pear grapes nuts tree",
    when: "Before fruit that grows on trees: apples, oranges, grapes, nuts.", why: "The test is a plant that stays year to year and grows new fruit on old branches.", lines: [
    ...BA, [["borei", "peri", "haetz"], "who creates the fruit of the tree."]]},
  "haadamah": {name: "From the ground", he: "בּוֹרֵא פְּרִי הָאֲדָמָה", tr: "Borei p'ri ha'adamah", tags: "vegetables veggies banana strawberries potato salad ground",
    when: "Before vegetables, and fruit that grows from the ground: bananas, strawberries, melons.", why: "For plants that grow from the soil each year rather than on a lasting tree.", lines: [
    ...BA, [["borei", "peri", "haadamah"], "who creates the fruit of the ground."]]},
  "shehakol": {name: "Shehakol", he: "שֶׁהַכֹּל נִהְיָה בִּדְבָרוֹ", tr: "Shehakol nih'yah bidvaro", tags: "everything else meat fish eggs dairy milk cheese water drink juice coffee candy chocolate",
    when: "Before everything else: meat, fish, eggs, dairy, water and drinks, candy.", why: "The catch-all blessing. If you're unsure which one applies, this one still counts.", lines: [
    ...BA, [["shehakol", "nihyah", "bidvaro"], "by whose word everything came to be."]]},
  "borei-nefashot": {name: "After eating", he: "בּוֹרֵא נְפָשׁוֹת", tr: "Borei n'fashot", tags: "after food snack drink grace after",
    when: "After a snack or drink that wasn't bread.", why: "A short thank-you for food, said once you've eaten.",
    more: "After grain foods, wine, or grapes, figs, olives, dates and pomegranates, a different short blessing (Al hamichya) is said instead. It'll come in a later version.", lines: [
    ...BA, [["borei", "nefashot", "rabot", "vechesronan"], "who creates many living things and what they need,"],
    [["al", "kol", "mah", "shebarata"], "for everything You have created"],
    [["lehachayot", "bahem", "nefesh", "kol", "chai"], "to keep every living thing alive."],
    [["barukh", "chei", "haolamim"], "Blessed is the Life of the worlds."]]},
  "birkat": {name: "Grace after meals", he: "בִּרְכַּת הַמָּזוֹן", tr: "Birkat Hamazon", tags: "after bread meal benching bentsch grace",
    when: "After a meal with bread.", why: "The one blessing the Torah itself asks for: \"You will eat, be satisfied, and bless\" (Deuteronomy 8:10).",
    more: "This is the first of its four blessings, for food. The rest will come in a later version.", lines: [
    ...BA, [["hazan", "et", "haolam", "kulo", "betuvo"], "who feeds the whole world in His goodness,"],
    [["bechen", "bechesed", "uvrachamim"], "with grace, kindness and compassion."],
    [["hu", "noten", "lechem", "lekhol", "basar"], "He gives food to every creature,"],
    [["ki", "leolam", "chasdo"], "for His kindness is forever."],
    [["uvetuvo", "hagadol", "tamid", "lo", "chasar", "lanu2"], "Through His great goodness we have never gone without,"],
    [["vealnot", "yechsar", "lanu2", "mazon", "leolam", "vaed"], "and may we never go without food,"],
    [["baavur", "shemo", "hagadol"], "for the sake of His great name."],
    [["ki", "hu", "el", "zan", "umefarnes", "lakol"], "For He is God who feeds and provides for all,"],
    [["umetiv", "lakol"], "does good to all,"],
    [["umechin", "mazon", "lekhol", "beriyotav", "asher", "bara"], "and prepares food for all the creatures He made."],
    [[...OPEN, "hazan", "et", "hakol"], "Blessed are You, Lord, who feeds all."]]},

  // ---------- Daily ----------
  "modeh-ani": {name: "Modeh Ani", he: "מוֹדֶה אֲנִי", tr: "Modeh ani", tags: "morning wake up waking first thing",
    when: "First thing on waking, still in bed. A woman says modah.", why: "Sleep was seen as a little like death; waking up is getting your soul back. No God's name is said, so you can say it before washing.", lines: [
    [["modeh", "ani", "lefanecha"], "I thank You,"],
    [["melekh", "chaiK", "vekayam"], "living and lasting King,"],
    [["shehechezarta", "bi", "nishmati", "bechemlah"], "for giving my soul back to me with compassion."],
    [["rabah", "emunatecha"], "Great is Your faithfulness."]]},
  "shema": {name: "Shema", he: "שְׁמַע יִשְׂרָאֵל", tr: "Sh'ma Yisrael", tags: "bedtime night morning shema yisrael hear o israel",
    when: "Morning and night, and at bedtime. Cover your eyes for the first line.", why: "The central line of Jewish belief, from Deuteronomy 6:4. Many say it with children at bedtime.",
    more: "The paragraph that follows, V'ahavta, will come in a later version.", lines: [
    [["shema", "yisrael", "adonai", "eloheinu", "adonai", "echad"], "Hear, Israel: the Lord is our God, the Lord is One."],
    {h: "Quietly"},
    [["barukh", "shem", "kevod", "malchuto", "leolam", "vaed"], "Blessed is the name of His glorious kingdom forever and ever."]]},

  // ---------- Life moments ----------
  "travel": {name: "Traveler's prayer", he: "תְּפִלַּת הַדֶּרֶךְ", tr: "T'filat haderech", tags: "travel trip flight plane car drive road journey",
    when: "Once you're on the road out of town, or once a plane takes off. Once a day.", why: "A prayer for a safe journey, from the Talmud (Berakhot 29b).",
    more: "Siddurim differ a little here: some add or leave out a phrase or two.", lines: [
    [["yehi", "ratzon", "milfanecha", "adonai", "eloheinu", "veelohei", "avoteinu"], "May it be Your will, Lord our God and God of our ancestors,"],
    [["shetolichenu", "leshalom", "vetatzidenu", "leshalom"], "to lead us in peace, guide our steps in peace,"],
    [["vetadrichenu", "leshalom"], "direct us in peace,"],
    [["vetagienu", "limchoz", "cheftzenu"], "and bring us where we want to go"],
    [["lechayim", "ulesimcha", "uleshalom"], "in life, joy and peace."],
    {h: "If you're coming back the same day"},
    [["vetachzirenu", "leshalom"], "And bring us home in peace."],
    [["vetatzilenu", "mikaf", "kol", "oyev", "veorev"], "Save us from every enemy and ambush,"],
    [["velistim", "vechayot", "raot", "baderech"], "bandits and wild animals on the way,"],
    [["umikol", "minei", "puraniyot", "hamitragshot", "lavo", "laolam"], "and every kind of disaster that strikes the world."],
    [["vetishlach", "beracha", "bechol", "maaseh", "yadeinu"], "Bless all the work of our hands,"],
    [["vetitenenu", "lechen", "ulechesed", "ulerachamim"], "and let us find grace, kindness and compassion"],
    [["beeinecha", "uveeinei", "chol", "roeinu"], "in Your eyes and in the eyes of all who see us."],
    [["vetishma", "kolv", "tachanuneinu"], "Hear our pleas,"],
    [["ki", "el", "shomea", "tefilah", "vetachanun", "atahp"], "for You are God who hears prayer and pleading."],
    [[...OPEN, "shomea", "tefilah"], "Blessed are You, Lord, who hears prayer."]]},
  "mezuzah": {name: "Putting up a mezuzah", he: "לִקְבּוֹעַ מְזוּזָה", tr: "Likbo'a m'zuzah", tags: "new home house apartment door moving",
    when: "Moving in: hold the mezuzah against the right doorpost, say this, then fix it in place.", why: "The mezuzah holds the Shema on a small scroll, for the verse \"write them on the doorposts of your house\".", lines: [
    ...BA, [["asher", "kidshanu", "bemitzvotav"], "who made us holy with His commandments"],
    [["vetzivanu", "likboa", "mezuzah"], "and commanded us to put up a mezuzah."]]},
  "good-news": {name: "Good news", he: "הַטּוֹב וְהַמֵּטִיב", tr: "Hatov v'hameitiv", tags: "good news birth baby celebration wine",
    when: "Good news that's good for others too, like a birth in the family. Also over a second, different wine at a meal.", why: "For good that's shared: God is good to me and does good to others.", lines: [
    ...BA, [["hatov", "vehametiv"], "who is good and does good."]]},
  "rainbow": {name: "Rainbow", he: "זוֹכֵר הַבְּרִית", tr: "Zocheir hab'rit", tags: "rainbow weather sky",
    when: "On seeing a rainbow.", why: "The rainbow was the sign of God's promise to Noah never to flood the world again.", lines: [
    ...BA, [["zocher", "habrit"], "who remembers the covenant,"],
    [["veneeman", "bivrito", "vekayam", "bemaamaro"], "is faithful to it, and keeps His word."]]},
  "thunder": {name: "Thunder", he: "שֶׁכֹּחוֹ וּגְבוּרָתוֹ", tr: "Shekocho ug'vurato", tags: "thunder storm weather",
    when: "On hearing thunder, once per storm.", why: "A storm's power is a glimpse of the Creator's.", lines: [
    ...BA, [["shekocho", "ugvurato", "malei", "olam"], "whose strength and power fill the world."]]},
  "lightning": {name: "Lightning", he: "עוֹשֶׂה מַעֲשֵׂה בְרֵאשִׁית", tr: "Oseh ma'aseih v'reishit", tags: "lightning storm weather shooting star mountains ocean",
    when: "On seeing lightning, once per storm. Also for great sights of nature: high mountains, a shooting star.", why: "Wonders that look like creation happening all over again.", lines: [
    ...BA, [["oseh", "maaseh", "vereshit"], "who does the work of creation."]]},
  "dayan": {name: "On hearing of a death", he: "דַּיַּן הָאֱמֶת", tr: "Dayan ha'emet", tags: "death loss funeral passed away died condolence",
    when: "On hearing that someone has died. Most people say only the short form: Baruch dayan ha'emet.", why: "Accepting what can't be understood. Mourners say the full form at the funeral.", lines: [
    ...BA, [["dayan", "haemet"], "the true Judge."]]},
};

// Occasions, in the order things are said. An item may override when/why/name for that occasion.
const O = [
  {id: "shabbat", name: "Shabbat evening", he: "לֵיל שַׁבָּת", when: "Friday night", lede: "From the candles to the first bite of challah, in order.",
    items: ["s-candles", "children", "kiddush", "washing", "hamotzi"]},
  {id: "havdalah", name: "Havdalah", he: "הַבְדָּלָה", when: "Saturday night", lede: "Ending Shabbat with wine, spices and a braided candle, in order.",
    items: ["wine", "spices", "fire", "havdalah"]},
  {id: "meals", name: "Meals and snacks", he: "בְּרָכוֹת הַנֶּהֱנִין", when: "Before and after eating", lede: "Each food has its blessing. Type what you're eating to find yours.",
    items: ["washing", "hamotzi", "mezonot", "wine", "haetz", "haadamah", "shehakol", "borei-nefashot", "birkat"]},
  {id: "daily", name: "Waking up and bedtime", he: "בֹּקֶר וָעֶרֶב", when: "Every day", lede: "The first words of the morning and the last of the night.",
    items: ["modeh-ani", "shema"]},
  {id: "moments", name: "Life moments", he: "רְגָעִים", when: "Whenever they happen", lede: "Firsts, journeys, a new home, the weather, news good and hard.",
    items: ["shehecheyanu", "travel", "mezuzah", "good-news", "rainbow", "thunder", "lightning", "dayan"]},
  {id: "hanukkah", name: "Hanukkah", he: "חֲנֻכָּה", when: "Eight nights in Kislev", lede: "What to say when you light the candles, in order. New to the holiday? <a class=\"storylink\" href=\"#story\" data-story>Read the story</a>.",
    items: [{b: "h-candles", name: "The candle blessing"}, "h-miracles",
      {b: "shehecheyanu", when: "First night only, after the other two blessings.", why: "Gratitude for being alive to reach this moment. It's said at firsts, so only on the first night.", first: true},
      "h-hanerot", "h-maoz"]},
];

// Foods for the finder. s7: one of the seven species (after-blessing is Al ha'etz / Al hamichya, not Borei nefashot).
const F = (b, list, o = {}) => list.split(",").map(f => ({f: f.trim(), b, ...o}));
const FOODS = [
  ...F("hamotzi", "bread, challah, bagel, pita, rolls, sandwich, toast, wrap"),
  ...F("hamotzi", "pizza", {note: "as a meal; as a small snack many say Mezonot"}),
  ...F("mezonot", "cake, cookies, crackers, pretzels, pasta, noodles, oatmeal, cereal, muffin, pancakes, waffles, couscous, granola, donut, croissant", {s7: 1}),
  ...F("mezonot", "rice", {note: "after it: Borei nefashot"}),
  ...F("wine", "wine, grape juice", {s7: 1}),
  ...F("haetz", "apple, pear, peach, plum, cherries, orange, grapefruit, clementine, lemon, mango, kiwi, apricot, nectarine, avocado, blueberries, almonds, walnuts, pecans, cashews, pistachios, coconut"),
  ...F("haetz", "grapes, raisins, figs, olives, dates, pomegranate", {s7: 1}),
  ...F("haadamah", "banana, strawberries, pineapple, watermelon, melon, cantaloupe, carrots, cucumber, tomato, lettuce, salad, potatoes, sweet potato, broccoli, peppers, corn, peanuts, sunflower seeds, potato chips, french fries, vegetables"),
  ...F("shehakol", "meat, chicken, fish, eggs, cheese, milk, yogurt, ice cream, water, juice, soda, coffee, tea, chocolate, candy, mushrooms, beer, soup"),
];
