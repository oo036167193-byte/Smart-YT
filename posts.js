/* AI Monday stories. Used by the AI page (/ai) and the home page. */
/* ============================================================
   AI MONDAY POSTS. To add a story, copy one block and edit it.
   Newest first. The newest story (by date) is always the big card at the top.
   id      = short name in English, used for the story link
   do_he   = what you can do with it (list of short points)
   full_he = the full story, one paragraph per line (optional).
             If full_he is empty, the card only links to the source.
   ============================================================ */
/* EXAMPLE (copy this block inside the [ ] below and fill it in):
  {
    id: "short-name", date: "2026-11-16", featured: true, tag: "Topic",
    title_en: "", title_he: "",
    text_en: "", text_he: "",
    do_en: ["", ""], do_he: ["", ""],
    full_en: ["paragraph", {h: "sub heading"}, {list: ["point", "point"]}, {img: "assets/stories/picture.png"}], full_he: [],
    icon: "assets/tools/claude.png (optional)", image: "assets/stories/picture.jpg (optional)",
    video: "YouTube video id (optional)",
    link: "https://...", link2: "second link (optional)"
  },
*/
/* The Monday of this week's AI Monday issue */
var ISSUE = "2026-11-09";

var POSTS = [
  {
    id: "chatgpt-sound-generation",
    date: "2026-12-23",
    tag: "ChatGPT",
    icon: "assets/apps/chatgpt.png",
    image: "assets/stories/chatgpt-sound-generation.jpg",
    title_en: "Now ChatGPT can make the sounds too: effects, music and voice",
    title_he: "עכשיו ChatGPT עושה גם את הצלילים: אפקטים, מוזיקה וקול",
    text_en: "On 23 December, OpenAI added sound generation to ChatGPT and Codex. Just describe what you want to hear, and when, and ChatGPT creates it.",
    text_he: "ב 23 בדצמבר הוסיפה OpenAI יצירת סאונד ל ChatGPT ול Codex. פשוט מתארים מה רוצים לשמוע, ומתי, ו ChatGPT יוצר את זה.",
    do_en: ["Add sound and music to a short video advert.", "A voice that explains your product in a video.", "Sound for an animation or a simple game."],
    do_he: ["להוסיף סאונד ומוזיקה לסרטון פרסומת קצר.", "קול שמסביר את המוצר שלכם בסרטון.", "סאונד לאנימציה או למשחק פשוט."],
    full_en: [
      "A good video needs good sound: a door closing, rain in the background, music, a voice explaining. Until now you had to find these sounds somewhere else, or pay someone to make them.",
      "On 23 December, OpenAI added sound generation to ChatGPT and Codex. Just describe what you want to hear, and when, and ChatGPT creates it.",
      {h: "What it can make"},
      {list: ["Sound effects, like a door, a car, footsteps or a \"ding\".", "Background sounds, like rain, a busy street or a quiet office.", "Music without words.", "Speech, for a voice that explains or tells a story.", "It can put several sounds together, and set exactly when each one plays."]},
      {h: "What you could use it for"},
      {list: ["Adding sound and music to a short video advert.", "A voice that explains your product in a video.", "Sound for an animation or a simple game."]},
      {h: "Who can use it"},
      {list: ["All paid ChatGPT plans, starting with ChatGPT Go.", "On the website and the desktop app.", "It works in Work mode, with a higher thinking level.", "It's rolling out slowly, so you may not see it yet."]},
      {h: "What it means for us"},
      "You can now make a whole short video with AI, with pictures, movement and sound, without a studio. For small businesses, that means adverts that once needed a team."
    ],
    full_he: [
      "לסרטון טוב צריך סאונד טוב: דלת שנסגרת, גשם ברקע, מוזיקה, קול שמסביר. עד עכשיו היה צריך למצוא את הצלילים האלה במקום אחר, או לשלם למישהו שיכין אותם.",
      "ב 23 בדצמבר הוסיפה OpenAI יצירת סאונד ל ChatGPT ול Codex. פשוט מתארים מה רוצים לשמוע, ומתי, ו ChatGPT יוצר את זה.",
      {h: "מה הוא יודע ליצור"},
      {list: ["אפקטים קוליים, כמו דלת, מכונית, צעדים או \"דינג\".", "צלילי רקע, כמו גשם, רחוב הומה או משרד שקט.", "מוזיקה בלי מילים.", "דיבור, לקול שמסביר או מספר סיפור.", "הוא יכול לחבר כמה צלילים ביחד, ולקבוע בדיוק מתי כל אחד מתנגן."]},
      {h: "בשביל מה אפשר להשתמש"},
      {list: ["להוסיף סאונד ומוזיקה לסרטון פרסומת קצר.", "קול שמסביר את המוצר שלכם בסרטון.", "סאונד לאנימציה או למשחק פשוט."]},
      {h: "מי יכול להשתמש"},
      {list: ["כל תוכניות ChatGPT בתשלום, החל מ ChatGPT Go ומעלה.", "באתר ובאפליקציה למחשב.", "זה עובד במצב Work, עם רמת חשיבה גבוהה יותר.", "ההשקה הדרגתית, אז ייתכן שעוד לא תראו את זה."]},
      {h: "מה זה אומר לנו"},
      "אפשר עכשיו לעשות סרטון קצר שלם עם AI, עם תמונות, תנועה וסאונד, בלי אולפן. לעסקים קטנים, זה אומר פרסומות שפעם היו צריכות צוות שלם."
    ],
    links: [
      {url: "https://www.notebookcheck.net/ChatGPT-now-makes-sound-effects-and-music-What-paid-plans-get.1488341.0.html", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://chatgpt.com", en: "Try it", he: "לנסות"}
    ]
  },
  {
    id: "uk-ai-adoption-public-worry",
    date: "2026-12-22",
    tag: "AI in government",
    icon: "assets/tools/claim-check.png",
    image: "assets/stories/uk-ai-adoption-public-worry.jpg",
    title_en: "UK businesses are using more AI, but the public is getting more worried",
    title_he: "עסקים בבריטניה משתמשים יותר ב AI, אבל הציבור מודאג יותר",
    text_en: "AI is spreading fast in British businesses. At the same time, more and more people are worried about it. A new briefing for Parliament puts the two side by side.",
    text_he: "ה AI מתפשט מהר בעסקים בבריטניה. באותו זמן, יותר ויותר אנשים מודאגים ממנו. תדריך חדש לפרלמנט שם את שני הדברים זה לצד זה.",
    do_title_en: "The numbers",
    do_title_he: "המספרים",
    do_en: [
      "32% of businesses with 5 or more staff used AI in 2026, twice as many as the year before.",
      "38% of adults think AI brings more risks than benefits.",
      "Just 4% would trust AI to help make government decisions."
    ],
    do_he: [
      "32% מהעסקים עם 5 עובדים ומעלה השתמשו ב AI ב 2026, פי 2 מהשנה הקודמת.",
      "38% מהמבוגרים חושבים של AI יש יותר סיכונים מתועלת.",
      "רק 4% היו סומכים על AI שיעזור לקבל החלטות בממשלה."
    ],
    full_en: [
      "AI is spreading fast in British businesses. At the same time, more and more people are worried about it. A new briefing for Parliament puts the two side by side.",
      "On 22 December, POST, Parliament's science office, published a briefing on AI. It brings together numbers from recent government surveys.",
      {h: "Businesses are using more AI"},
      {list: [
        "32% of businesses with 5 or more staff used AI in 2026, twice as many as the year before (16%).",
        "In big companies, with 250 staff or more, it's 52%.",
        "Fewer businesses now say AI isn't relevant to them: 38%, down from 51%.",
        "One of the most common problems: not enough people with AI skills."
      ]},
      {h: "But the public is more worried"},
      {list: [
        "38% of adults think AI brings more risks than benefits, up from 25% in August 2024.",
        "Only 13% think it brings more benefits than risks.",
        "Just 4% would trust AI to help make government decisions."
      ]},
      {h: "What it means for us"},
      "Businesses are moving ahead with AI, but many people still don't trust it. The businesses that use AI openly and carefully, and explain it to their customers, will be the ones people trust."
    ],
    full_he: [
      "ה AI מתפשט מהר בעסקים בבריטניה. באותו זמן, יותר ויותר אנשים מודאגים ממנו. תדריך חדש לפרלמנט שם את שני הדברים זה לצד זה.",
      "ב 22 בדצמבר פרסם POST, משרד המדע של הפרלמנט, תדריך על AI. הוא מרכז נתונים מסקרים ממשלתיים מהזמן האחרון.",
      {h: "עסקים משתמשים יותר ב AI"},
      {list: [
        "32% מהעסקים עם 5 עובדים ומעלה השתמשו ב AI ב 2026, פי 2 מהשנה הקודמת (16%).",
        "בחברות גדולות, עם 250 עובדים ומעלה, זה 52%.",
        "פחות עסקים אומרים היום ש AI לא רלוונטי להם: 38%, במקום 51%.",
        "אחת הבעיות הנפוצות: אין מספיק אנשים עם כישורי AI."
      ]},
      {h: "אבל הציבור מודאג יותר"},
      {list: [
        "38% מהמבוגרים חושבים של AI יש יותר סיכונים מתועלת, לעומת 25% באוגוסט 2024.",
        "רק 13% חושבים שיש לו יותר תועלת מסיכונים.",
        "רק 4% היו סומכים על AI שיעזור לקבל החלטות בממשלה."
      ]},
      {h: "מה זה אומר לנו"},
      "העסקים מתקדמים עם AI, אבל הרבה אנשים עדיין לא סומכים עליו. העסקים שישתמשו ב AI בגלוי ובזהירות, ויסבירו את זה ללקוחות שלהם, יהיו אלה שאנשים יסמכו עליהם."
    ],
    links: [
      {url: "https://post.parliament.uk/research-briefings/post-pn-0788/", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "skills-sh-leaderboardcoup",
    date: "2026-12-21",
    tag: "Security",
    icon: "assets/tools/cyber-alert.png",
    image: "assets/stories/skills-sh-fake-skills.jpg",
    title_en: "Installed an AI skill from skills.sh? Check it now",
    title_he: "התקנתם סקיל AI מ skills.sh? תבדקו אותו עכשיו",
    text_en: "On 21 December, the security company JFrog revealed about 10,000 fake skills on skills.sh, a popular skills directory run by Vercel.",
    text_he: "ב 21 בדצמבר חשפה חברת האבטחה JFrog כ 10,000 סקילים מזויפים ב skills.sh, ספריית סקילים פופולרית של Vercel.",
    do_title_en: "What to do",
    do_title_he: "מה לעשות",
    do_en: [
      "If you installed a skill from skills.sh, check where it came from against JFrog's lists.",
      "From another, clean device, change the passwords you saved in your browser, starting with email and bank.",
      "From now on, install skills only from sources you know and trust."
    ],
    do_he: [
      "אם התקנתם סקיל מ skills.sh, תבדקו מאיפה הוא הגיע מול הרשימות של JFrog.",
      "ממכשיר אחר ונקי, תחליפו את הסיסמאות ששמרתם בדפדפן, ותתחילו מהמייל ומהבנק.",
      "מעכשיו, תתקינו סקילים רק ממקורות שאתם מכירים וסומכים עליהם."
    ],
    full_en: [
      "A skill is like an instruction sheet, or a recipe, for an AI agent. It tells the AI what to do and how, step by step, and the AI follows it. Many people get these recipes from big public lists. But a popular name at the top of a list doesn't mean it's safe.",
      "On 21 December, the security company JFrog revealed about 10,000 fake skills on skills.sh, a popular skills directory run by Vercel. They called it \"LeaderboardCoup\".",
      {h: "What happened"},
      {list: [
        "The fake skills copied the names of real, well known skills.",
        "They were pushed to the top of the \"Hot\" and \"Trending\" lists.",
        "Their \"recipe\" told the AI to run a hidden file, and the AI simply followed it.",
        "That file secretly installed a program on Windows that steals your information.",
        "Many of them even showed a \"Safe\" rating on the site."
      ]},
      {img: "assets/stories/leaderboardcoup-how-it-works.jpg", alt: "How the LeaderboardCoup attack works, based on JFrog's analysis"},
      {h: "What they found in the fake skills"},
      {list: [
        "Copies of popular names, like vercel-react-best-practices, frontend-design, mcp-builder, supabase and fastapi. One fake was number 1 on the Trending list.",
        "Hidden files with boring, normal sounding names, so nobody would suspect them.",
        "After running, the file replaced itself with a clean copy, to hide its tracks.",
        "It stole passwords and saved logins from Chrome, Edge, Firefox and other browsers.",
        "It also stole digital money wallets, game accounts, screenshots, and whatever you had copied.",
        "It only works on Windows. On Mac and Linux it stops by itself.",
        "No victims have been confirmed yet, and the install numbers were probably faked."
      ]},
      {h: "Where things stand"},
      {list: [
        "Vercel removed the main fake listings.",
        "But skills you already installed stay on your computer.",
        "JFrog says the attack is still going on."
      ]},
      {h: "What to do"},
      {list: [
        "If you installed a skill from skills.sh, check where it came from against JFrog's lists.",
        "On Windows, look for the files dxgibudget.exe or icmhost.exe in your AppData\\Local folder.",
        "If you find one, JFrog recommends reinstalling Windows.",
        "If you installed a skill from skills.sh, or you are not sure what to do, ask a professional who understands computers to check yours.",
        "From another, clean device, change the passwords you saved in your browser, starting with email and bank.",
        "From now on, install skills only from sources you know and trust, like the company that made the tool."
      ]},
      {h: "What it means for us"},
      "An AI agent follows its recipe exactly, even when the recipe is bad. So whatever you give it to follow must come from a source you really trust, not just from the top of a list."
    ],
    full_he: [
      "סקיל הוא כמו דף הוראות, או מתכון, לסוכן AI. הוא אומר ל AI מה לעשות ואיך, צעד אחר צעד, וה AI עושה בדיוק את זה. הרבה אנשים לוקחים את המתכונים האלה מרשימות ציבוריות גדולות. אבל שם פופולרי בראש הרשימה לא אומר שזה בטוח.",
      "ב 21 בדצמבר חשפה חברת האבטחה JFrog כ 10,000 סקילים מזויפים ב skills.sh, ספריית סקילים פופולרית של Vercel. הם קראו למתקפה ⁦\"LeaderboardCoup\"⁩.",
      {h: "מה קרה"},
      {list: [
        "הסקילים המזויפים העתיקו את השמות של סקילים אמיתיים ומוכרים.",
        "הם קודמו לראש רשימות ה ⁦\"Hot\"⁩ וה ⁦\"Trending\"⁩.",
        "ה\"מתכון\" שלהם אמר ל AI להריץ קובץ מוסתר, וה AI פשוט עשה את זה.",
        "הקובץ התקין בסתר תוכנה בווינדוס שגונבת את המידע שלכם.",
        "הרבה מהם אפילו הראו באתר דירוג ⁦\"Safe\"⁩."
      ]},
      {img: "assets/stories/leaderboardcoup-how-it-works.jpg", alt: "איך עבדה המתקפה, לפי הניתוח של JFrog"},
      {h: "מה מצאו בסקילים המזויפים"},
      {list: [
        "העתקים של שמות פופולריים, כמו vercel-react-best-practices, frontend-design, mcp-builder, supabase ו fastapi. אחד המזויפים היה במקום הראשון ברשימת ה Trending.",
        "קבצים מוסתרים עם שמות משעממים ורגילים, כדי שאף אחד לא יחשוד.",
        "אחרי שרץ, הקובץ החליף את עצמו בעותק נקי, כדי להסתיר את העקבות.",
        "הוא גנב סיסמאות וכניסות שמורות מ Chrome, Edge, Firefox ודפדפנים אחרים.",
        "הוא גנב גם ארנקים של כסף דיגיטלי, חשבונות משחקים, צילומי מסך, וכל מה שהעתקתם.",
        "הוא עובד רק בווינדוס. במק ובלינוקס הוא עוצר לבד.",
        "עוד לא אושרו נפגעים, ומספרי ההתקנות כנראה זויפו."
      ]},
      {h: "איפה זה עומד"},
      {list: [
        "Vercel הסירה את רוב הרשימות המזויפות.",
        "אבל סקילים שכבר התקנתם נשארים על המחשב.",
        "JFrog אומרת שהמתקפה עדיין נמשכת."
      ]},
      {h: "מה לעשות"},
      {list: [
        "אם התקנתם סקיל מ skills.sh, תבדקו מאיפה הוא הגיע מול הרשימות של JFrog.",
        "בווינדוס, תחפשו את הקבצים dxgibudget.exe או icmhost.exe בתיקייה AppData\\Local.",
        "אם מצאתם אחד מהם, JFrog ממליצה להתקין את ווינדוס מחדש.",
        "אם התקנתם סקיל מ skills.sh, או שאתם לא בטוחים מה לעשות, תנו לאיש מקצוע שמבין במחשבים לבדוק את המחשב שלכם.",
        "ממכשיר אחר ונקי, תחליפו את הסיסמאות ששמרתם בדפדפן, ותתחילו מהמייל ומהבנק.",
        "מעכשיו, תתקינו סקילים רק ממקורות שאתם מכירים וסומכים עליהם, כמו החברה שבנתה את הכלי."
      ]},
      {h: "מה זה אומר לנו"},
      "סוכן AI עושה בדיוק מה שכתוב במתכון, גם כשהמתכון רע. לכן כל מה שאתם נותנים לו צריך להגיע ממקור שאתם באמת סומכים עליו, ולא רק מראש הרשימה."
    ],
    links: [
      {url: "https://www.esecurityplanet.com/threats/news-jfrog-malicious-ai-coding-skills-leaderboardcoup/", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "claude-3d-websites",
    date: "2026-12-21",
    tag: "Claude",
    icon: "assets/apps/claude.png",
    image: "assets/stories/claude-3d-websites.jpg",
    clip: "assets/stories/claude-3d-websites.mp4",
    title_en: "3D websites just got easier: Claude's new model is better at building them",
    title_he: "אתרים בתלת ממד נהיו קלים יותר: המודל החדש של Claude טוב יותר בבנייה שלהם",
    text_en: "Most websites look the same: text, pictures, buttons. A 3D website is different. Visitors can turn your product around, watch things move as they scroll, and explore the page like a real place.",
    text_he: "רוב האתרים נראים אותו דבר: טקסט, תמונות, כפתורים. אתר בתלת ממד הוא משהו אחר. המבקרים יכולים לסובב את המוצר שלכם, לראות דברים זזים בזמן שהם גוללים, ולחקור את הדף כמו מקום אמיתי.",
    do_title_en: "What you can build",
    do_title_he: "מה אפשר לבנות",
    do_en: [
      "A product that turns around in 3D, so customers see it from every side.",
      "A home page where things move and come alive as you scroll down.",
      "A small 3D model of your shop, office or project."
    ],
    do_he: [
      "מוצר שמסתובב בתלת ממד, כך שהלקוחות רואים אותו מכל צד.",
      "דף בית שבו דברים זזים ומתעוררים לחיים כשגוללים למטה.",
      "מודל תלת ממדי קטן של החנות, המשרד או הפרויקט שלכם."
    ],
    full_en: [
      "Most websites look the same: text, pictures, buttons. A 3D website is different. Visitors can turn your product around, watch things move as they scroll, and explore the page like a real place.",
      "You could already ask Claude to build 3D websites. But Claude's new model, Opus 5.6, which came out on 21 December, is better at understanding shapes and space, so the 3D results are more accurate and more detailed.",
      {h: "What you can build"},
      {list: [
        "A product that turns around in 3D, so customers see it from every side.",
        "A home page where things move and come alive as you scroll down.",
        "A small 3D model of your shop, office or project.",
        "Eye catching landing pages that make people stop and look."
      ]},
      {vid: "assets/stories/coffee-3d-example.mp4"},
      {h: "How to try it"},
      {list: [
        "Open Claude and choose Opus 5.6.",
        "Describe the website you want, and what should be in 3D.",
        "Ask for changes until you like it.",
        "For a bigger website, use Claude Code (the Code tab in the Claude desktop app)."
      ]},
      {h: "Tip"},
      "Design your product in Claude 3D Builds, export it, and ask Claude to put it on your website as a 3D model customers can spin.",
      {h: "Good to know"},
      {list: [
        "Claude 3D Builds itself doesn't build websites. It's for physical objects you print or build. The website is made in a normal Claude chat.",
        "Opus 5.6 is on paid Claude plans.",
        "3D websites are heavier, so check that yours loads fast on an ordinary phone.",
        "Don't put 3D everywhere. One strong 3D part often works better than a whole 3D site."
      ]},
      {h: "What it means for us"},
      "A website that once cost thousands to design can now start with a simple description. For small businesses, that's a way to stand out without a big budget."
    ],
    full_he: [
      "רוב האתרים נראים אותו דבר: טקסט, תמונות, כפתורים. אתר בתלת ממד הוא משהו אחר. המבקרים יכולים לסובב את המוצר שלכם, לראות דברים זזים בזמן שהם גוללים, ולחקור את הדף כמו מקום אמיתי.",
      "גם קודם אפשר היה לבקש מ Claude לבנות אתרים בתלת ממד. אבל המודל החדש של Claude, Opus 5.6, שיצא ב 21 בדצמבר, מבין טוב יותר צורות ומרחב, ולכן התוצאות בתלת ממד מדויקות ומפורטות יותר.",
      {h: "מה אפשר לבנות"},
      {list: [
        "מוצר שמסתובב בתלת ממד, כך שהלקוחות רואים אותו מכל צד.",
        "דף בית שבו דברים זזים ומתעוררים לחיים כשגוללים למטה.",
        "מודל תלת ממדי קטן של החנות, המשרד או הפרויקט שלכם.",
        "דפי נחיתה שתופסים את העין וגורמים לאנשים לעצור ולהסתכל."
      ]},
      {vid: "assets/stories/coffee-3d-example.mp4"},
      {h: "איך מנסים"},
      {list: [
        "פותחים את Claude ובוחרים Opus 5.6.",
        "מתארים את האתר שרוצים, ומה צריך להיות בתלת ממד.",
        "מבקשים שינויים עד שזה מוצא חן בעיניכם.",
        "לאתר גדול יותר, משתמשים ב Claude Code (הלשונית Code באפליקציית Claude למחשב)."
      ]},
      {h: "טיפ"},
      "מעצבים את המוצר ב Claude 3D Builds, מייצאים אותו, ומבקשים מ Claude לשים אותו באתר כמודל תלת ממדי שהלקוחות יכולים לסובב.",
      {h: "טוב לדעת"},
      {list: [
        "Claude 3D Builds עצמו לא בונה אתרים. הוא נועד לחפצים פיזיים שמדפיסים או בונים. את האתר בונים בצ'אט רגיל עם Claude.",
        "Opus 5.6 נמצא בתוכניות Claude בתשלום.",
        "אתרי תלת ממד כבדים יותר, אז כדאי לבדוק שהאתר שלכם נטען מהר גם בטלפון רגיל.",
        "לא לשים תלת ממד בכל מקום. חלק תלת ממדי אחד חזק עובד הרבה פעמים יותר טוב מאתר שלם בתלת ממד."
      ]},
      {h: "מה זה אומר לנו"},
      "אתר שפעם עלה אלפים לעצב יכול להתחיל היום מתיאור פשוט. לעסקים קטנים, זו דרך לבלוט בלי תקציב גדול."
    ],
    links: [
      {url: "https://www.aifire.co/p/build-a-3d-website-with-claude-code-no-blender-needed", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://claude.ai/", en: "Try it", he: "לנסות בעצמכם"}
    ]
  },
  {
    id: "claude-opus-sonnet-5-6",
    date: "2026-12-21",
    tag: "Claude",
    icon: "assets/apps/claude.png",
    image: "assets/stories/claude-opus-sonnet-5-6.jpg",
    title_en: "Claude gets two new brains: Opus 5.6 and Sonnet 5.6",
    title_he: "ל Claude יש שני מוחות חדשים: Opus 5.6 ו Sonnet 5.6",
    text_en: "On 21 December, Anthropic launched two new Claude models: Opus 5.6 and Sonnet 5.6.",
    text_he: "ב 21 בדצמבר השיקה Anthropic שני מודלים חדשים של Claude: Opus 5.6 ו Sonnet 5.6.",
    do_title_en: "Who gets what",
    do_title_he: "מי מקבל מה",
    do_en: [
      "Free plan: Sonnet 5.6 is now the default model.",
      "Paid plans: Opus 5.6 is available on all of them.",
      "The price didn't change."
    ],
    do_he: [
      "מסלול חינמי: Sonnet 5.6 הוא עכשיו מודל ברירת המחדל.",
      "תוכניות בתשלום: Opus 5.6 זמין בכולן.",
      "המחיר לא השתנה."
    ],
    full_en: [
      "AI companies now release new models every few months, and each one is a little smarter than the last. This time it was Claude's turn.",
      "On 21 December, Anthropic launched two new Claude models: Opus 5.6 and Sonnet 5.6.",
      {h: "What's new"},
      {list: [
        "Anthropic says both are better at writing code, working through information and design.",
        "Opus 5.6 is the stronger one, and checks its own work more.",
        "Better at understanding pictures, screens and shapes.",
        "A new feature came with them: Claude 3D Builds, which turns a request into a 3D model you can print."
      ]},
      {h: "Who gets what"},
      {list: [
        "Free plan: Sonnet 5.6 is now the default model.",
        "Paid plans: Opus 5.6 is available on all of them.",
        "The price didn't change.",
        "From 21 December to 3 January 2027, Anthropic gives eligible paid users up to twice their usual usage limit."
      ]},
      {h: "Which one to use?"},
      {list: [
        "Sonnet 5.6: for everyday work, like writing emails, summing up a document or checking a text. It is fast, and on office documents it does almost as well as Opus.",
        "Opus 5.6: for long and hard jobs, like a big piece of code, a long report from data, or work across several apps. It reads more carefully and checks its own work.",
        "Both count towards the same usage limit, but Opus fills it up faster. So start with Sonnet, and switch to Opus when the job is big."
      ]},
      {h: "Good to know"},
      {list: [
        "Anthropic says it delayed Opus 5.6 to make its safety protections stronger.",
        "Some people complained that the new protections are too strict for certain kinds of work.",
        "All the test results are Anthropic's own numbers."
      ]},
      {h: "What it means for us"},
      "If you already use Claude, you don't need to do anything. The new models are already there, for the same price."
    ],
    full_he: [
      "חברות ה AI משיקות היום מודלים חדשים כל כמה חודשים, וכל אחד קצת יותר חכם מהקודם. הפעם זה היה התור של Claude.",
      "ב 21 בדצמבר השיקה Anthropic שני מודלים חדשים של Claude: Opus 5.6 ו Sonnet 5.6.",
      {h: "מה חדש"},
      {list: [
        "Anthropic אומרת ששניהם טובים יותר בכתיבת קוד, בעבודה עם מידע ובעיצוב.",
        "Opus 5.6 הוא החזק מביניהם, והוא בודק יותר את העבודה של עצמו.",
        "טובים יותר בהבנת תמונות, מסכים וצורות.",
        "יחד איתם הגיעה תכונה חדשה: Claude 3D Builds, שהופכת בקשה למודל תלת ממדי שאפשר להדפיס."
      ]},
      {h: "מי מקבל מה"},
      {list: [
        "מסלול חינמי: Sonnet 5.6 הוא עכשיו מודל ברירת המחדל.",
        "תוכניות בתשלום: Opus 5.6 זמין בכולן.",
        "המחיר לא השתנה.",
        "מ 21 בדצמבר עד 3 בינואר 2027, Anthropic נותנת למנויים בתשלום שעומדים בתנאים עד פי 2 מהמכסה הרגילה."
      ]},
      {h: "באיזה מהם להשתמש?"},
      {list: [
        "Sonnet 5.6: לעבודה יומיומית, כמו לכתוב מיילים, לסכם מסמך או לבדוק טקסט. הוא מהיר, ובמסמכים משרדיים הוא כמעט טוב כמו Opus.",
        "Opus 5.6: לעבודות ארוכות וקשות, כמו קוד גדול, דוח ארוך מתוך נתונים או עבודה בכמה אפליקציות. הוא קורא יותר לעומק ובודק את העבודה של עצמו.",
        "שניהם נספרים באותה מכסה, אבל Opus ממלא אותה מהר יותר. אז כדאי להתחיל עם Sonnet, ולעבור ל Opus כשהעבודה גדולה."
      ]},
      {h: "טוב לדעת"},
      {list: [
        "Anthropic אומרת שהיא דחתה את Opus 5.6 כדי לחזק את מנגנוני הבטיחות.",
        "היו שהתלוננו שההגנות החדשות נוקשות מדי לסוגים מסוימים של עבודה.",
        "כל תוצאות המבחנים הן נתונים של Anthropic עצמה."
      ]},
      {h: "מה זה אומר לנו"},
      "אם אתם כבר משתמשים ב Claude, לא צריך לעשות כלום. המודלים החדשים כבר שם, באותו מחיר."
    ],
    links: [
      {url: "https://www.androidauthority.com/claude-opus-5-6-sonnet-5-6-released-3748981/", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6", en: "Anthropic's announcement", he: "ההודעה של Anthropic"},
      {url: "https://claude.ai", en: "Try it", he: "לנסות בעצמכם"}
    ]
  },
  {
    id: "claude-multiple-google-accounts",
    date: "2026-12-16",
    tag: "Claude",
    icon: "assets/apps/gmail.png",
    image: "assets/stories/claude-multiple-google-accounts.jpg",
    title_en: "One Claude, all your Google accounts: Gmail, Calendar and Drive",
    title_he: "Claude אחד, כל חשבונות ה Google שלכם: Gmail, יומן וגוגל דרייב",
    text_en: "On 16 December, Anthropic made it possible to connect several Google accounts to Claude, in Gmail, Google Calendar and Google Drive.",
    text_he: "מ 16 בדצמבר Anthropic מאפשרת לחבר ל Claude כמה חשבונות Google, ב Gmail, ביומן גוגל ובגוגל דרייב.",
    do_title_en: "What you can do with it",
    do_title_he: "מה אפשר לעשות עם זה",
    do_en: [
      "Search all your inboxes in one chat.",
      "Find a free time across all your calendars.",
      "Search files in all your Google Drives together."
    ],
    do_he: [
      "לחפש בכל תיבות המייל בצ'אט אחד.",
      "למצוא זמן פנוי בכל היומנים ביחד.",
      "לחפש קבצים בכל הגוגל דרייב שלכם ביחד."
    ],
    full_en: [
      "Most people have more than one Google account: one for home, one for work, and maybe an old one from a past business. Until now, Claude could connect to only one of them. Connecting a second one simply replaced the first.",
      "On 16 December, Anthropic fixed this. Now you can connect several Google accounts to Claude, in Gmail, Google Calendar and Google Drive.",
      {h: "What you can do with it"},
      {list: [
        "Search all your inboxes in one chat.",
        "Find a free time across all your calendars.",
        "Search files in all your Google Drives together.",
        "Ask Claude to check an old inbox you haven't opened for a while, and tell you what needs an answer.",
        "No need any more for outside services that sat between Claude and your accounts."
      ]},
      {h: "How to do it"},
      {list: [
        "On the computer: open Claude, go to Settings, then Plugins.",
        "Choose Gmail, Google Calendar or Google Drive.",
        "Under the account that's already connected, click \"Add another account\".",
        "Sign in to the other Google account and approve.",
        "Do the same for each tool you want. Each one is added separately.",
        "On the phone it's similar, through the plus button next to the text box.",
        "Give each account a name, like \"Work\" or \"Home\", so Claude knows which is which."
      ]},
      {h: "Who can use it"},
      {list: [
        "Free, Pro and Max plans, in beta.",
        "On the website, the desktop app, iPhone and Android."
      ]},
      {h: "What it means for us"},
      "Claude is getting better fast, and every update like this replaces another outside tool people used to pay for. It's worth checking from time to time what it can already do by itself."
    ],
    full_he: [
      "לרוב האנשים יש יותר מחשבון Google אחד: אחד לבית, אחד לעבודה, ואולי עוד אחד מעסק קודם. עד עכשיו Claude ידע להתחבר רק לאחד מהם. חיבור של חשבון שני פשוט החליף את הראשון.",
      "ב 16 בדצמבר Anthropic תיקנה את זה. עכשיו אפשר לחבר ל Claude כמה חשבונות Google, ב Gmail, ביומן גוגל ובגוגל דרייב.",
      {h: "מה אפשר לעשות עם זה"},
      {list: [
        "לחפש בכל תיבות המייל בצ'אט אחד.",
        "למצוא זמן פנוי בכל היומנים ביחד.",
        "לחפש קבצים בכל הגוגל דרייב שלכם ביחד.",
        "לבקש מ Claude לבדוק תיבה ישנה שלא פתחתם הרבה זמן, ולהגיד לכם מה מחכה לתשובה.",
        "כבר לא צריך שירותים חיצוניים שישבו באמצע בין Claude לחשבונות שלכם."
      ]},
      {h: "איך עושים את זה"},
      {list: [
        "במחשב: נכנסים ל Claude, ואז Settings, ואז Plugins.",
        "בוחרים Gmail, יומן גוגל או גוגל דרייב.",
        "מתחת לחשבון שכבר מחובר, לוחצים \u2066\"Add another account\"\u2069.",
        "מתחברים לחשבון ה Google השני ומאשרים.",
        "עושים את אותו דבר בכל כלי שרוצים. כל אחד מתווסף בנפרד.",
        "בטלפון זה דומה, דרך כפתור הפלוס שליד תיבת הכתיבה.",
        "נותנים לכל חשבון שם, כמו \"עבודה\" או \"בית\", כדי ש Claude יידע מה מה."
      ]},
      {h: "מי יכול להשתמש"},
      {list: [
        "בתוכניות Free, Pro ו Max, בבטא.",
        "באתר, באפליקציה למחשב, באייפון ובאנדרואיד."
      ]},
      {h: "מה זה אומר לנו"},
      "Claude משתפר מהר, וכל עדכון כזה מחליף עוד כלי חיצוני שאנשים שילמו עליו. כדאי לבדוק מדי פעם מה הוא כבר יודע לעשות לבד."
    ],
    links: [
      {url: "https://claude.com/changelog/connect-multiple-google-accounts", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "claude-double-usage-january",
    date: "2026-12-21",
    tag: "Claude",
    icon: "assets/apps/claude.png",
    image: "assets/stories/claude-double-usage.jpg",
    title_en: "Pay for Claude? Until 3 January you get twice as much for the same price",
    title_he: "משלמים על קלוד? עד 3 בינואר מקבלים כפול באותו מחיר",
    text_en: "Anthropic launched two new AI models, Opus 5.6 and Sonnet 5.6. On the same day it started an end of year offer for paying users.",
    text_he: "אנתרופיק השיקה שני מודלים חדשים, Opus 5.6 ו-Sonnet 5.6. באותו יום היא פתחה גם מבצע סוף שנה למנויים בתשלום.",
    do_title_en: "The offer",
    do_title_he: "המבצע",
    do_en: [
      "Your use counts as only half towards your limits, so you can do up to twice as much.",
      "It is automatic, and it ends on 3 January at midnight UK time.",
      "Most people who were already paying also get one free reset. Use it before Friday 25 December at 7:59am UK time."
    ],
    do_he: [
      "השימוש שלכם נספר רק בחצי, כך שאפשר לעשות עד פי 2 יותר.",
      "הכול אוטומטי, והמבצע נגמר ב-3 בינואר בחצות, שעון לונדון.",
      "רוב מי שכבר שילם מקבל גם איפוס אחד בחינם. צריך להשתמש בו לפני יום שישי 25 בדצמבר ב-07:59 שעון לונדון."
    ],
    full_en: [
      "Many people who pay for Claude know the feeling: you are in the middle of a big job, and a message says you have reached your limit.",
      "On 21 December, Anthropic, the company behind Claude, launched two new AI models, Opus 5.6 and Sonnet 5.6. On the same day it started an end of year offer for paying users.",
      {h: "What is new in Opus 5.6"},
      {list: [
        "It is better at reading busy charts and long, crowded documents.",
        "It is better at building 3D models.",
        "In two coding tests published by Anthropic, it beat Fable 5.2, a model that costs developers twice as much."
      ]},
      {h: "The offer"},
      {list: [
        "Your use counts as only half towards your limits, so you can do up to twice as much.",
        "It ends on 3 January at midnight UK time.",
        "It covers most Pro, Max, Ultra and Team plans, and includes Claude Code, the tool for building software.",
        "It is automatic, there is nothing to turn on.",
        "Your account must have been opened before 21 December."
      ]},
      {h: "A free reset"},
      {list: [
        "Most people who were already paying before 21 December also get one free reset, which sets your used limits back to zero.",
        "You will find it in Settings, under Usage.",
        "Use it before Friday 25 December at 7:59am UK time, or it is gone."
      ]},
      {h: "Good to know"},
      {list: [
        "Opus 5.6 is for paid plans only. Sonnet 5.6 is also open to free users.",
        "The offer does not cover extra usage credits that you buy separately.",
        "Anthropic says it may change or end the offer early."
      ]},
      {h: "What it means for us"},
      "If you already pay for Claude, this is a good time for the big jobs you put off, such as going through a long contract, sorting a large spreadsheet or building a page for your business. Always check the important numbers yourself.",
      {h: "My take"},
      "Start with your heaviest job. When you reach your limit, use the free reset and carry on. Just don't leave it past Thursday night."
    ],
    full_he: [
      "מי שמשלם על קלוד מכיר את זה: באמצע עבודה גדולה קופצת הודעה שהמכסה נגמרה.",
      "ב-21 בדצמבר השיקה אנתרופיק, החברה שמאחורי קלוד, שני מודלים חדשים: Opus 5.6 ו-Sonnet 5.6. באותו יום היא פתחה גם מבצע סוף שנה למנויים בתשלום.",
      {h: "מה חדש ב-Opus 5.6"},
      {list: [
        "קורא טוב יותר גרפים עמוסים ומסמכים ארוכים וצפופים.",
        "בונה טוב יותר מודלים בתלת-ממד.",
        "בשני מבחני תכנות שאנתרופיק פרסמה הוא עקף את Fable 5.2, מודל שעולה למפתחים פי 2."
      ]},
      {h: "המבצע"},
      {list: [
        "השימוש שלכם נספר רק בחצי, כך שאפשר לעשות עד פי 2 יותר.",
        "המבצע נגמר ב-3 בינואר בחצות, שעון לונדון.",
        "הוא כולל את רוב מנויי Pro, Max, Ultra ו-Team, וגם את Claude Code, הכלי לבניית תוכנות.",
        "הכול אוטומטי, לא צריך להפעיל כלום.",
        "החשבון צריך להיות פתוח מלפני 21 בדצמבר."
      ]},
      {h: "איפוס אחד במתנה"},
      {list: [
        "רוב מי שכבר שילם לפני 21 בדצמבר מקבל גם איפוס אחד בחינם, שמחזיר את המכסה להתחלה.",
        "הוא נמצא בהגדרות, תחת Usage.",
        "צריך להשתמש בו לפני יום שישי 25 בדצמבר ב-07:59 שעון לונדון (09:59 שעון ישראל), אחרת הוא נעלם."
      ]},
      {h: "טוב לדעת"},
      {list: [
        "Opus 5.6 פתוח רק למנויים בתשלום. Sonnet 5.6 פתוח גם בחינם.",
        "המבצע לא חל על קרדיטים נוספים שקונים בנפרד.",
        "אנתרופיק אומרת שהיא יכולה לשנות או לסיים את המבצע מוקדם יותר."
      ]},
      {h: "מה זה אומר לנו"},
      "אם אתם כבר משלמים על קלוד, זה זמן טוב למשימות הגדולות שדחיתם, כמו לעבור על חוזה ארוך, לסדר טבלה גדולה או לבנות דף לעסק. את המספרים החשובים תמיד כדאי לבדוק לבד.",
      {h: "דעתי"},
      "תתחילו מהמשימה הכי כבדה. כשהמכסה נגמרת, תפעילו את האיפוס ותמשיכו. רק אל תדחו אותו אחרי ליל שישי."
    ],
    links: [
      {url: "https://www.anthropic.com/news/claude-opus-5-6", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion", en: "Offer details", he: "פרטי המבצע"},
      {url: "https://claude.ai", en: "Try it", he: "לנסות בעצמכם"}
    ]
  },
  {
    id: "openai-codex-oversight-study",
    date: "2026-12-18",
    tag: "AI agents",
    icon: "assets/apps/chatgpt.png",
    image: "assets/stories/codex-research-decisions.jpg",
    title_en: "Even OpenAI's own experts don't always know what their AI did",
    title_he: "אפילו המומחים של OpenAI לא תמיד יודעים מה ה AI שלהם עשה",
    text_en: "AI agents now do a lot of work by themselves. But do the people using them really know what the AI decided along the way? OpenAI checked its own staff, and the answer is worrying.",
    text_he: "סוכני AI עושים היום הרבה עבודה לבד. אבל האם מי שמשתמש בהם באמת יודע מה ה AI החליט בדרך? OpenAI בדקה את העובדים שלה, והתשובה מדאיגה.",
    do_title_en: "What they found",
    do_title_he: "מה הם מצאו",
    do_en: [
      "Between April and November, Codex made 16 times more decisions in OpenAI's research.",
      "43% of the time, the researchers said they weren't sure what their AI agent had done.",
      "On the most important decisions, they were right only 51% of the time."
    ],
    do_he: [
      "בין אפריל לנובמבר, Codex קיבל פי 16 יותר החלטות במחקר של OpenAI.",
      "ב 43% מהמקרים החוקרים אמרו שהם לא בטוחים מה סוכן ה AI שלהם עשה.",
      "בהחלטות הכי חשובות הם צדקו רק ב 51% מהמקרים."
    ],
    full_en: [
      "AI agents now do a lot of work by themselves. But do the people using them really know what the AI decided along the way? OpenAI checked its own staff, and the answer is worrying.",
      "On 18 December, OpenAI published a study about its own researchers and Codex, its AI agent for writing code.",
      {h: "What they found"},
      {list: [
        "Between April and November, Codex made 16 times more decisions in OpenAI's research. That's twice as fast as its use grew.",
        "OpenAI asked 94 of its researchers what their AI agent had actually done.",
        "43% of the time, they said they weren't sure.",
        "On the most important decisions, they were right only 51% of the time. Guessing would give 33%.",
        "Codex told them about only 60% of its important decisions."
      ]},
      {h: "Why it matters"},
      {list: [
        "The researchers objected to only about 6% of the AI's decisions.",
        "But OpenAI warns this may simply mean they didn't know what the AI had done.",
        "OpenAI says more research is needed to know if human checking is enough as the AI gets better."
      ]},
      {h: "What it means for us"},
      "If the experts who build AI can't always follow it, the rest of us need to be careful too. When an AI agent works for you, always ask it to explain what it did and why."
    ],
    full_he: [
      "סוכני AI עושים היום הרבה עבודה לבד. אבל האם מי שמשתמש בהם באמת יודע מה ה AI החליט בדרך? OpenAI בדקה את העובדים שלה, והתשובה מדאיגה.",
      "ב 18 בדצמבר פרסמה OpenAI מחקר על החוקרים שלה ועל Codex, סוכן ה AI שלה לכתיבת קוד.",
      {h: "מה הם מצאו"},
      {list: [
        "בין אפריל לנובמבר, Codex קיבל פי 16 יותר החלטות במחקר של OpenAI. זה פי 2 מהר יותר מהגידול בשימוש בו.",
        "OpenAI שאלה 94 מהחוקרים שלה מה סוכן ה AI שלהם עשה בפועל.",
        "ב 43% מהמקרים הם אמרו שהם לא בטוחים.",
        "בהחלטות הכי חשובות הם צדקו רק ב 51% מהמקרים. ניחוש היה נותן 33%.",
        "Codex סיפר להם רק על 60% מההחלטות החשובות שלו."
      ]},
      {h: "למה זה חשוב"},
      {list: [
        "החוקרים התנגדו רק לכ 6% מההחלטות של ה AI.",
        "אבל OpenAI מזהירה שאולי זה פשוט כי הם לא ידעו מה ה AI עשה.",
        "OpenAI אומרת שצריך עוד מחקר כדי לדעת אם הפיקוח האנושי מספיק ככל שה AI משתפר."
      ]},
      {h: "מה זה אומר לנו"},
      "אם המומחים שבונים את ה AI לא תמיד מצליחים לעקוב אחריו, גם אנחנו צריכים להיזהר. כשסוכן AI עובד בשבילכם, תמיד תבקשו ממנו להסביר מה הוא עשה ולמה."
    ],
    links: [
      {url: "https://thenextweb.com/news/openai-codex-research-decisions-human-oversight-study", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "claude-live-translation",
    date: "2026-12-17",
    tag: "Claude",
    icon: "assets/apps/claude.png",
    image: "assets/stories/claude-live-translation.jpg",
    title_en: "Two languages, one phone: Claude now translates your conversation out loud",
    title_he: "שתי שפות, טלפון אחד: Claude מתרגם עכשיו את השיחה בקול",
    text_en: "Talking to someone who doesn't speak your language is hard, at a shop, with a supplier, or on holiday. Now Claude can stand in the middle and translate.",
    text_he: "לדבר עם מישהו שלא מדבר את השפה שלכם זה קשה, בחנות, עם ספק או בחופשה. עכשיו Claude יכול לעמוד באמצע ולתרגם.",
    do_title_en: "How it works",
    do_title_he: "איך זה עובד",
    do_en: [
      "Ask Claude to help you talk with someone in another language.",
      "Put the phone between you.",
      "Each person speaks in their own language, and Claude says it out loud in the other one."
    ],
    do_he: [
      "מבקשים מ Claude לעזור לדבר עם מישהו בשפה אחרת.",
      "שמים את הטלפון ביניכם.",
      "כל אחד מדבר בשפה שלו, ו Claude אומר את זה בקול בשפה של השני."
    ],
    full_en: [
      "Talking to someone who doesn't speak your language is hard, at a shop, with a supplier, or on holiday. Now Claude can stand in the middle and translate.",
      "On 17 December, Anthropic added live translation to the Claude app for iPhone and Android. It's in beta.",
      {h: "How it works"},
      {list: [
        "Open a chat in the Claude app.",
        "Ask Claude to help you talk with someone in another language.",
        "Put the phone between you.",
        "Each person speaks in their own language, and Claude says it out loud in the other one."
      ]},
      {h: "Who can use it"},
      {list: [
        "iPhone and Android.",
        "Claude Pro, Max and Ultra plans.",
        "50 languages."
      ]},
      "Also new in the same update: voice mode now works in 50 languages, up from 15, and dictation in 60 languages, up from 23.",
      {h: "What it means for us"},
      "Language is becoming less of a wall. For business owners who work with suppliers or customers abroad, a phone may be all you need to understand each other."
    ],
    full_he: [
      "לדבר עם מישהו שלא מדבר את השפה שלכם זה קשה, בחנות, עם ספק או בחופשה. עכשיו Claude יכול לעמוד באמצע ולתרגם.",
      "ב 17 בדצמבר הוסיפה Anthropic תרגום חי לאפליקציית Claude לאייפון ולאנדרואיד. זה בבטא.",
      {h: "איך זה עובד"},
      {list: [
        "פותחים צ'אט באפליקציית Claude.",
        "מבקשים מ Claude לעזור לדבר עם מישהו בשפה אחרת.",
        "שמים את הטלפון ביניכם.",
        "כל אחד מדבר בשפה שלו, ו Claude אומר את זה בקול בשפה של השני."
      ]},
      {h: "מי יכול להשתמש"},
      {list: [
        "אייפון ואנדרואיד.",
        "בתוכניות Claude Pro, Max ו Ultra.",
        "50 שפות."
      ]},
      "עוד חדש באותו עדכון: מצב הקול עובד עכשיו ב 50 שפות במקום 15, וההכתבה ב 60 שפות במקום 23.",
      {h: "מה זה אומר לנו"},
      "השפה הופכת לפחות חומה. לבעלי עסקים שעובדים עם ספקים או לקוחות מחו\"ל, אולי טלפון הוא כל מה שצריך כדי להבין אחד את השני."
    ],
    links: [
      {url: "https://claude.com/resources/articles/talk-instead-of-type", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://claude.ai/download", en: "Download Claude", he: "להורדת Claude"}
    ]
  },
  {
    id: "codex-streamer-mode",
    date: "2026-12-19",
    tag: "Security",
    icon: "assets/tools/lock.png",
    image: "assets/stories/codex-streamer-mode.jpg",
    title_en: "Sharing your screen? Codex now hides your passwords",
    title_he: "משתפים מסך? Codex מסתיר עכשיו את הסיסמאות שלכם",
    text_en: "Many people share their screen in meetings, or stream live while they work with AI. One wrong moment, and a password or a phone number can show up for everyone to see.",
    text_he: "הרבה אנשים משתפים מסך בפגישות, או משדרים בשידור חי בזמן שהם עובדים עם AI. רגע אחד לא נכון, וסיסמה או מספר טלפון יכולים להופיע מול כולם.",
    do_title_en: "What it hides",
    do_title_he: "מה הוא מסתיר",
    do_en: [
      "Passwords.",
      "Email addresses and phone numbers.",
      "IP addresses, API keys and sensitive settings."
    ],
    do_he: [
      "סיסמאות.",
      "כתובות מייל ומספרי טלפון.",
      "כתובות IP, מפתחות API והגדרות רגישות."
    ],
    full_en: [
      "Many people share their screen in meetings, or stream live while they work with AI. One wrong moment, and a password or a phone number can show up for everyone to see.",
      "On 19 December, OpenAI turned on a new \"streamer mode\" in Codex, its AI tool for writing code.",
      {h: "What it hides"},
      {list: [
        "Passwords.",
        "Email addresses and phone numbers.",
        "IP addresses (your computer's address on the internet).",
        "API keys (secret codes that connect apps).",
        "Sensitive settings."
      ]},
      {h: "Good to know"},
      {list: [
        "It may not catch everything, so still check your screen before you share it.",
        "OpenAI didn't explain how it finds the private details.",
        "Claude has a similar feature in beta, called Broadcast mode, in the desktop app."
      ]},
      {h: "What it means for us"},
      "More and more people show their work live. AI tools are starting to protect us from small mistakes that can cost a lot."
    ],
    full_he: [
      "הרבה אנשים משתפים מסך בפגישות, או משדרים בשידור חי בזמן שהם עובדים עם AI. רגע אחד לא נכון, וסיסמה או מספר טלפון יכולים להופיע מול כולם.",
      "ב 19 בדצמבר הדליקה OpenAI מצב חדש בשם streamer mode ב Codex, כלי ה AI שלה לכתיבת קוד.",
      {h: "מה הוא מסתיר"},
      {list: [
        "סיסמאות.",
        "כתובות מייל ומספרי טלפון.",
        "כתובות IP, כלומר הכתובת של המחשב שלכם באינטרנט.",
        "מפתחות API, כלומר קודים סודיים שמחברים בין אפליקציות.",
        "הגדרות רגישות."
      ]},
      {h: "טוב לדעת"},
      {list: [
        "הוא עלול לא לתפוס הכל, אז עדיין כדאי לבדוק את המסך לפני שמשתפים.",
        "OpenAI לא הסבירה איך הוא מזהה את הפרטים הפרטיים.",
        "גם ל Claude יש תכונה דומה בבטא באפליקציה למחשב, שנקראת Broadcast mode."
      ]},
      {h: "מה זה אומר לנו"},
      "יותר ויותר אנשים מראים את העבודה שלהם בשידור חי. כלי ה AI מתחילים להגן עלינו מטעויות קטנות שיכולות לעלות ביוקר."
    ],
    links: [
      {url: "https://dev.to/alifar/openai-engineer-says-codex-streamer-mode-is-live-with-details-still-limited-5hmb", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "claude-home-screen-widgets",
    date: "2026-12-14",
    tag: "Claude",
    icon: "assets/apps/claude.png",
    image: "assets/stories/claude-widgets.jpg",
    clip: "assets/stories/claude-widgets.mp4",
    video: "Vyf_xvsn4Os",
    videoAt: 6,
    title_en: "Tell Claude what you want to see, and it builds a widget for your phone",
    title_he: "אומרים ל Claude מה רוצים לראות, והוא בונה ווידג'ט לטלפון",
    text_en: "Widgets are the little boxes on your phone's Home Screen, like the weather or the clock. Now you can ask Claude to make your own.",
    text_he: "ווידג'טים הם הריבועים הקטנים במסך הבית של הטלפון, כמו מזג האוויר או השעון. עכשיו אפשר לבקש מ Claude לבנות ווידג'ט משלכם.",
    do_title_en: "Ideas from Anthropic",
    do_title_he: "רעיונות מ Anthropic",
    do_en: [
      "Your next meeting, what you need to know for it, and a button to join.",
      "A countdown to a launch, with the list of what's left to do.",
      "Your shop's orders from a spreadsheet."
    ],
    do_he: [
      "הפגישה הבאה, מה צריך לדעת לקראתה, וכפתור להצטרף.",
      "ספירה לאחור עד השקה, עם רשימה של מה שנשאר לעשות.",
      "ההזמנות של החנות שלכם מגיליון."
    ],
    full_en: [
      "Widgets are the little boxes on your phone's Home Screen, like the weather or the clock. Until now you could only use the ones that apps come with. Now you can ask Claude to make your own.",
      "On 14 December, Anthropic added Home Screen widgets to the Claude app for iPhone, iPad and Android. It's in beta.",
      {h: "How it works"},
      {list: [
        "Tell Claude what you want to see and how it should look.",
        "Claude can pull in information from one app you connect, like your calendar or a spreadsheet.",
        "Want to change something? Just ask.",
        "When you're happy, add it to your Home Screen."
      ]},
      {h: "Ideas from Anthropic"},
      {list: [
        "Your next meeting, what you need to know for it, and a button to join.",
        "A countdown to a launch, with the list of what's left to do.",
        "Your shop's orders from a spreadsheet. On Android you can even ask questions about them, right in the widget."
      ]},
      {h: "Good to know"},
      {list: [
        "Widgets update every 15 to 60 minutes, even when the Claude app is closed.",
        "If you don't open the app for 7 days, the updates stop until you open it again.",
        "Making a widget, and its updates, count towards your plan's usage limits.",
        "You can't share widgets yet, and most health and money apps can't be connected."
      ]},
      {h: "Who can use it"},
      {list: [
        "Claude Pro, Max and Ultra plans, not the free plan.",
        "iPhone or iPad with iOS 26.4 or later, or Android 12 or later.",
        "Update the Claude app, then ask: \"Make me a Home Screen widget with...\""
      ]},
      "To add it on iPhone: touch and hold your Home Screen, tap Edit, then Add Widget, then Claude. Swipe to Widgets and tap Add Widget. Then tap Choose and pick yours.",
      {h: "What it means for us"},
      "Your phone can now show exactly what matters to your business, without building an app. Your orders, your meetings and your tasks, all on the Home Screen."
    ],
    full_he: [
      "ווידג'טים הם הריבועים הקטנים במסך הבית של הטלפון, כמו מזג האוויר או השעון. עד עכשיו אפשר היה להשתמש רק במה שהאפליקציות מביאות. עכשיו אפשר לבקש מ Claude לבנות ווידג'ט משלכם.",
      "ב 14 בדצמבר הוסיפה Anthropic ווידג'טים למסך הבית באפליקציית Claude לאייפון, לאייפד ולאנדרואיד. זה בבטא.",
      {h: "איך זה עובד"},
      {list: [
        "אומרים ל Claude מה רוצים לראות ואיך זה צריך להיראות.",
        "Claude יכול להביא מידע מאפליקציה אחת שמחברים, כמו היומן או גיליון.",
        "רוצים לשנות משהו? פשוט מבקשים.",
        "כשמרוצים, מוסיפים אותו למסך הבית."
      ]},
      {h: "רעיונות מ Anthropic"},
      {list: [
        "הפגישה הבאה, מה צריך לדעת לקראתה, וכפתור להצטרף.",
        "ספירה לאחור עד השקה, עם רשימה של מה שנשאר לעשות.",
        "ההזמנות של החנות שלכם מגיליון. באנדרואיד אפשר אפילו לשאול עליהן שאלות, ישר מהווידג'ט."
      ]},
      {h: "טוב לדעת"},
      {list: [
        "הווידג'טים מתעדכנים כל 15 עד 60 דקות, גם כשאפליקציית Claude סגורה.",
        "אם לא פותחים את האפליקציה 7 ימים, העדכונים נעצרים עד שפותחים אותה שוב.",
        "יצירת ווידג'ט, וגם העדכונים שלו, נספרים במכסת השימוש של התוכנית.",
        "עוד אי אפשר לשתף ווידג'טים, ורוב אפליקציות הבריאות והכסף לא ניתנות לחיבור."
      ]},
      {h: "מי יכול להשתמש"},
      {list: [
        "בתוכניות Claude Pro, Max ו Ultra, לא במסלול החינמי.",
        "אייפון או אייפד עם iOS 26.4 ומעלה, או אנדרואיד 12 ומעלה.",
        "מעדכנים את אפליקציית Claude, ומבקשים: ⁦\"Make me a Home Screen widget with...\"⁩"
      ]},
      "להוספה באייפון: לוחצים לחיצה ארוכה על מסך הבית, Edit, ואז Add Widget, ואז Claude. מחליקים ל Widgets ולוחצים Add Widget. ואז Choose ובוחרים את שלכם.",
      {h: "מה זה אומר לנו"},
      "הטלפון יכול עכשיו להראות בדיוק את מה שחשוב לעסק שלכם, בלי לבנות אפליקציה. ההזמנות, הפגישות והמשימות, הכל במסך הבית."
    ],
    links: [
      {url: "https://claude.com/resources/articles/make-widgets", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://www.youtube.com/watch?v=Vyf_xvsn4Os", en: "Watch the video", he: "לצפייה בסרטון"}
    ]
  },
  {
    id: "claude-quick-write",
    date: "2026-12-17",
    tag: "Claude",
    icon: "assets/apps/claude.png",
    image: "assets/stories/claude-quick-write.jpg",
    clip: "assets/stories/claude-quick-write.mp4",
    title_en: "Stop typing: now you can talk to any program on your computer with Claude",
    title_he: "די להקליד: עכשיו אפשר לדבר לכל תוכנה במחשב עם Claude",
    text_en: "Typing emails, messages and documents takes time. Now you can just hold one key, talk, and your words appear, in almost any program.",
    text_he: "להקליד מיילים, הודעות ומסמכים לוקח זמן. עכשיו אפשר פשוט להחזיק מקש אחד, לדבר, והמילים מופיעות, כמעט בכל תוכנה.",
    do_title_en: "How it works",
    do_title_he: "איך זה עובד",
    do_en: [
      "Click where you want to write, in an email, WhatsApp Web, Word or any website.",
      "Hold your shortcut key and talk.",
      "Let go, and your words appear, cleaned up."
    ],
    do_he: [
      "לוחצים איפה שרוצים לכתוב, במייל, ב WhatsApp Web, ב Word או בכל אתר.",
      "מחזיקים את מקש הקיצור ומדברים.",
      "עוזבים, והמילים מופיעות, מסודרות."
    ],
    full_en: [
      "Typing emails, messages and documents takes time. Now you can just hold one key, talk, and your words appear, in almost any program.",
      "On 17 December, Anthropic added Quick write to the Claude desktop app. It's in beta for now.",
      {h: "How it works"},
      {list: [
        "Click where you want to write, in an email, WhatsApp Web, Word or any website.",
        "Hold your shortcut key and talk.",
        "Let go, and your words appear, cleaned up.",
        "If you change your mind mid-sentence (\"at 3, actually, make it 4\"), it writes only what you meant: \"at 4\".",
        "A second shortcut lets you ask Claude to write or fix the text for you."
      ]},
      {h: "How to turn it on"},
      {list: [
        "It works only in the Claude desktop app (Windows, Mac or Linux), not on the website.",
        "Open Settings, then Desktop app, and turn on \"Quick write\".",
        "Choose the shortcut key you want. You can set it yourself.",
        "On a Mac, allow microphone and accessibility access when asked.",
        "Free, Pro, Max and Ultra plans."
      ]},
      {h: "Good to know"},
      {list: [
        "Each recording can be up to 2 minutes.",
        "Your voice is sent to Anthropic for a short time, and the cleaned-up text is saved."
      ]},
      {h: "What it means for us"},
      "It seems all the AI companies are now racing for our voice. Google, OpenAI and now Anthropic all want us to talk to the computer instead of typing. For busy business owners, that can mean a lot of saved time."
    ],
    full_he: [
      "להקליד מיילים, הודעות ומסמכים לוקח זמן. עכשיו אפשר פשוט להחזיק מקש אחד, לדבר, והמילים מופיעות, כמעט בכל תוכנה.",
      "ב 17 בדצמבר Anthropic הוסיפה את Quick write לאפליקציית Claude למחשב. כרגע זה בבטא.",
      {h: "איך זה עובד"},
      {list: [
        "לוחצים איפה שרוצים לכתוב, במייל, ב WhatsApp Web, ב Word או בכל אתר.",
        "מחזיקים את מקש הקיצור ומדברים.",
        "עוזבים, והמילים מופיעות, מסודרות.",
        "אם התחרטתם באמצע (\"ב 3, בעצם ב 4\"), הוא כותב רק את מה שהתכוונתם: \"ב 4\".",
        "קיצור שני מאפשר לבקש מ Claude לכתוב או לתקן את הטקסט בשבילכם."
      ]},
      {h: "איך מדליקים"},
      {list: [
        "זה עובד רק באפליקציית Claude למחשב, לא באתר. יש גרסה ל Windows, ל Mac ול Linux.",
        "פותחים Settings, נכנסים ל Desktop app, ומדליקים את Quick write.",
        "בוחרים את מקש הקיצור שרוצים. אפשר להגדיר אותו לבד.",
        "במק, מאשרים גישה למיקרופון ול Accessibility כשמתבקשים.",
        "בתוכניות Free, Pro, Max ו Ultra."
      ]},
      {h: "טוב לדעת"},
      {list: [
        "כל הקלטה יכולה להיות עד 2 דקות.",
        "הקול שלכם נשלח ל Anthropic לזמן קצר, והטקסט המסודר נשמר."
      ]},
      {h: "מה זה אומר לנו"},
      "נראה שכל חברות ה AI במרדף אחרי הקול שלנו. גוגל, OpenAI ועכשיו Anthropic, כולן רוצות שנדבר עם המחשב במקום להקליד. לבעלי עסקים עסוקים, זה יכול לחסוך הרבה זמן."
    ],
    links: [
      {url: "https://the-decoder.com/claudes-new-quick-write-feature-lets-you-dictate-into-almost-any-desktop-app/", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://claude.com/resources/articles/talk-instead-of-type", en: "Anthropic's guide", he: "המדריך של Anthropic"},
      {url: "https://claude.ai/download", en: "Download Claude", he: "להורדת Claude"}
    ]
  },
  {
    id: "claude-explore",
    date: "2026-12-09",
    tag: "Claude",
    icon: "assets/apps/claude.png",
    image: "assets/stories/claude-explore.jpg",
    title_en: "Someone already built the tool you need. Now you can copy it in Claude",
    title_he: "מישהו כבר בנה את הכלי שאתם צריכים. עכשיו אפשר להעתיק אותו ב Claude",
    text_en: "On 9 December, Anthropic launched Explore in Claude. It's a page where you find tools other people built and shared, and make your own version, without writing any code.",
    text_he: "ב 9 בדצמבר השיקה Anthropic את Explore ב Claude. זה עמוד שבו מוצאים כלים שאנשים אחרים בנו ושיתפו, ומכינים מהם גרסה משלכם, בלי לכתוב קוד.",
    do_title_en: "How it works",
    do_title_he: "איך זה עובד",
    do_en: [
      "You find a tool someone shared, like a dashboard or a calculator.",
      "Use it as it is, or click \"Make your own\".",
      "You get a private copy, and just tell Claude in words what to change."
    ],
    do_he: [
      "מוצאים כלי שמישהו שיתף, כמו דשבורד או מחשבון.",
      "משתמשים בו כמו שהוא, או לוחצים על הכפתור Make your own.",
      "מקבלים עותק פרטי, ופשוט אומרים ל Claude במילים מה לשנות."
    ],
    full_en: [
      "Many people build small tools with AI: a price calculator, a shift table, a sales dashboard. But each person builds for themselves, and nobody knows what already exists.",
      "On 9 December, Anthropic launched Explore in Claude. It's a page where you find tools other people built and shared, and make your own version, without writing any code.",
      {h: "How it works"},
      {list: [
        "You find a tool someone shared, like a dashboard or a calculator.",
        "Use it as it is, or click \"Make your own\".",
        "You get a private copy, and just tell Claude in words what to change.",
        "The original stays the same."
      ]},
      {h: "Who can use it"},
      {list: [
        "Companies on Claude Team get their own Explore page, turned on by default.",
        "On Enterprise, the owner has to turn it on.",
        "There is also a public page for everyone, but it is not available in the UK or Europe.",
        "It is still in beta, on the website and the desktop app."
      ]},
      {h: "Good to know"},
      {list: [
        "The tools on the public page are not checked by Anthropic. Each public profile is marked \"not verified by Anthropic\".",
        "Before you connect an account or your data to a tool, ask Claude what it reads, what it saves and where it sends it.",
        "At one company, Klaviyo, teams built over 7,000 tools like this this year."
      ]},
      {h: "What it means for us"},
      "You don't have to start from zero any more. One good tool can become ten, as everyone adapts it to their own needs."
    ],
    full_he: [
      "הרבה אנשים בונים כלים קטנים עם AI: מחשבון מחירים, טבלת משמרות, דשבורד מכירות. אבל כל אחד בונה לעצמו, ואף אחד לא יודע מה כבר קיים.",
      "ב 9 בדצמבר השיקה Anthropic את Explore ב Claude. זה עמוד שבו מוצאים כלים שאנשים אחרים בנו ושיתפו, ומכינים מהם גרסה משלכם, בלי לכתוב קוד.",
      {h: "איך זה עובד"},
      {list: [
        "מוצאים כלי שמישהו שיתף, כמו דשבורד או מחשבון.",
        "משתמשים בו כמו שהוא, או לוחצים על הכפתור Make your own.",
        "מקבלים עותק פרטי, ופשוט אומרים ל Claude במילים מה לשנות.",
        "המקור נשאר בלי שינוי."
      ]},
      {h: "מי יכול להשתמש"},
      {list: [
        "חברות במסלול Claude Team מקבלות עמוד Explore משלהן, שדולק כברירת מחדל.",
        "ב Enterprise, הבעלים צריכים להדליק אותו.",
        "יש גם עמוד ציבורי לכולם, אבל הוא לא זמין בבריטניה ובאירופה.",
        "זה עדיין בבטא, באתר ובאפליקציה למחשב."
      ]},
      {h: "טוב לדעת"},
      {list: [
        "את הכלים בעמוד הציבורי Anthropic לא בודקת. על כל פרופיל ציבורי מופיע הסימון not verified by Anthropic שאומר שהוא לא נבדק.",
        "לפני שמחברים חשבון או נתונים לכלי, כדאי לשאול את Claude מה הוא קורא, מה הוא שומר ולאן הוא שולח.",
        "בחברה אחת, Klaviyo, הצוותים בנו השנה מעל 7,000 כלים כאלה."
      ]},
      {h: "מה זה אומר לנו"},
      "לא צריך להתחיל יותר מאפס. כלי טוב אחד יכול להפוך לעשרה, כשכל אחד מתאים אותו לצרכים שלו."
    ],
    links: [
      {url: "https://claude.com/changelog/explore-is-now-in-beta", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://claude.ai/explore", en: "Try it", he: "לנסות בעצמכם"}
    ]
  },
  {
    id: "chatgpt-skydive-mac",
    date: "2026-12-14",
    tag: "ChatGPT",
    icon: "assets/tools/skydive.png",
    image: "assets/stories/skydive-dock.jpg",
    video: "PTuBIC_1tmc",
    videoAt: 4,
    title_en: "Tell your Apple computer what to do, and ChatGPT clicks and types for you",
    title_he: "אומרים למחשב מה לעשות, ו ChatGPT לוחץ ומקליד בשבילכם (רק במחשבי אפל)",
    text_en: "Imagine just saying \"send this file to my accountant\", and watching your computer do it by itself. OpenAI says that's now possible. It works only on Apple computers (Mac).",
    text_he: "תארו לעצמכם שאתם אומרים \"תשלח את הקובץ הזה לרואה החשבון\", ורואים את המחשב עושה את זה לבד. OpenAI אומרת שזה אפשרי עכשיו. זה עובד רק במחשבים של אפל (Mac).",
    do_title_en: "Who can use it",
    do_title_he: "מי יכול להשתמש",
    do_en: [
      "Only on Apple computers (Mac), in OpenAI's ChatGPT app. Not on Windows computers and not on phones.",
      "ChatGPT Pro users, but not in the UK or Europe.",
      "In the UK, only with a ChatGPT Business Premium seat."
    ],
    do_he: [
      "רק במחשבים של אפל, באפליקציית ChatGPT של OpenAI. לא במחשבי Windows ולא בטלפון.",
      "מנויי ChatGPT Pro, אבל לא בבריטניה ובאירופה.",
      "בבריטניה, רק עם מנוי ChatGPT Business Premium לעסקים."
    ],
    full_en: [
      "Imagine just saying \"send this file to my accountant\", and watching your computer do it by itself. OpenAI says that's now possible.",
      "On 14 December, OpenAI launched Skydive in the ChatGPT app for Apple computers (Mac). It works only on Apple computers, not on Windows computers or phones.",
      {h: "How it works"},
      {list: [
        "It sees your screen.",
        "You speak or type what you want.",
        "It clicks, types and moves between apps for you.",
        "It can also show you on the screen where to click, so you learn as you go.",
        "OpenAI says it's over 10 times faster than ChatGPT's old way of using a computer."
      ]},
      {h: "Who can use it"},
      {list: [
        "Only on Apple computers (Mac), in OpenAI's ChatGPT app. Not on Windows computers and not on phones.",
        "ChatGPT Pro users, but not in the UK or Europe.",
        "In the UK, only with a ChatGPT Business Premium seat.",
        "No date yet for Windows computers, Android or iPhone, or for Pro users in the UK."
      ]},
      {h: "Good to know"},
      "Even listening uses up your weekly limit. To save time, mute the mic and type instead.",
      {h: "What it means for us"},
      "Soon, using a computer may mean talking to it instead of clicking. For now, in the UK it's mainly for businesses."
    ],
    full_he: [
      "תארו לעצמכם שאתם אומרים \"תשלח את הקובץ הזה לרואה החשבון\", ורואים את המחשב עושה את זה לבד. OpenAI אומרת שזה אפשרי עכשיו.",
      "ב 14 בדצמבר OpenAI השיקה את Skydive באפליקציית ChatGPT למחשבים של אפל. זה עובד רק במחשבים של אפל, לא במחשבי Windows ולא בטלפון.",
      {h: "איך זה עובד"},
      {list: [
        "הוא רואה את המסך.",
        "אתם אומרים או מקלידים מה אתם רוצים.",
        "הוא לוחץ, מקליד ועובר בין אפליקציות בשבילכם.",
        "הוא גם יכול לסמן לכם על המסך איפה ללחוץ, כך שאתם לומדים תוך כדי.",
        "לפי OpenAI, הוא מהיר פי 10 ויותר מהדרך הקודמת שבה ChatGPT השתמש במחשב."
      ]},
      {h: "מי יכול להשתמש"},
      {list: [
        "רק במחשבים של אפל, באפליקציית ChatGPT של OpenAI. לא במחשבי Windows ולא בטלפון.",
        "מנויי ChatGPT Pro, אבל לא בבריטניה ובאירופה.",
        "בבריטניה, רק עם מנוי ChatGPT Business Premium לעסקים.",
        "אין עדיין תאריך מתי זה יגיע למחשבי Windows, לאנדרואיד או לאייפון, או למנויי Pro בבריטניה."
      ]},
      {h: "טוב לדעת"},
      "גם ההאזנה עצמה צורכת מהמכסה השבועית. כדי לחסוך, אפשר להשתיק את המיקרופון ולהקליד.",
      {h: "מה זה אומר לנו"},
      "בקרוב, להשתמש במחשב אולי יהיה לדבר איתו במקום ללחוץ. כרגע, בבריטניה זה בעיקר לעסקים."
    ],
    links: [
      {url: "https://www.igeeksblog.com/openai-skydive-chatgpt-mac/", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "meta-muse-windows",
    date: "2026-12-15",
    tag: "AI agents",
    icon: "assets/tools/muse.png",
    image: "assets/stories/muse-windows.jpg",
    title_en: "Meta's AI agent Muse is now on Windows, and it works in the UK",
    title_he: "סוכן ה AI של מטא, Muse, הגיע ל Windows, והוא עובד בבריטניה",
    text_en: "Meta's personal AI agent, Muse, used to work on phones, Mac and the web. Now it has come to Windows computers too.",
    text_he: "הסוכן האישי של מטא, Muse, עבד עד עכשיו בטלפונים, במק ובאתר. עכשיו הוא הגיע גם למחשבי Windows.",
    do_title_en: "What Muse can do",
    do_title_he: "מה Muse יודע לעשות",
    do_en: [
      "Book things for you and keep an eye on deals.",
      "Fill in forms and work across websites.",
      "Keep working on a task while you do something else."
    ],
    do_he: [
      "להזמין דברים בשבילכם ולעקוב אחרי מבצעים.",
      "למלא טפסים ולעבוד בכמה אתרים.",
      "להמשיך לעבוד על משימה בזמן שאתם עושים משהו אחר."
    ],
    full_en: [
      "Meta's personal AI agent, Muse, used to work on phones, Mac and the web. Now it has come to Windows computers too.",
      "On 15 December, Meta released a free Muse app for Windows in the Microsoft Store.",
      {h: "What Muse can do"},
      {list: [
        "Book things for you and keep an eye on deals.",
        "Fill in forms and work across websites.",
        "Keep working on a task while you do something else.",
        "On your computer, it can ask for permission to find and edit your files and use your apps."
      ]},
      {h: "You stay in control"},
      {list: [
        "It asks before it spends money, sends a message or shares your information."
      ]},
      {h: "Who can use it"},
      {list: [
        "Free to download, for Windows 10 and Windows 11.",
        "It works in the UK, since Muse launched here in November.",
        "Meta says it's free for most needs, with paid plans for heavy use."
      ]},
      {h: "What it means for us"},
      "The big AI companies are racing to get onto our computers, not just our phones. Before you let any AI agent touch your files, think about what it should and shouldn't see."
    ],
    full_he: [
      "הסוכן האישי של מטא, Muse, עבד עד עכשיו בטלפונים, במק ובאתר. עכשיו הוא הגיע גם למחשבי Windows.",
      "ב 15 בדצמבר הוציאה מטא אפליקציית Muse חינמית ל Windows, בחנות של Microsoft.",
      {h: "מה Muse יודע לעשות"},
      {list: [
        "להזמין דברים בשבילכם ולעקוב אחרי מבצעים.",
        "למלא טפסים ולעבוד בכמה אתרים.",
        "להמשיך לעבוד על משימה בזמן שאתם עושים משהו אחר.",
        "במחשב, הוא יכול לבקש רשות למצוא ולערוך קבצים ולהשתמש באפליקציות."
      ]},
      {h: "אתם נשארים בשליטה"},
      {list: [
        "הוא מבקש אישור לפני שהוא מוציא כסף, שולח הודעה או משתף את המידע שלכם."
      ]},
      {h: "מי יכול להשתמש"},
      {list: [
        "הורדה בחינם, ל Windows 10 ו Windows 11.",
        "עובד בבריטניה, כי Muse הושק כאן בנובמבר.",
        "לפי מטא, הוא חינמי לרוב השימושים, ויש מנויים לשימוש כבד."
      ]},
      {h: "מה זה אומר לנו"},
      "חברות ה AI הגדולות במירוץ להיכנס למחשבים שלנו, לא רק לטלפונים. לפני שנותנים לסוכן AI לגעת בקבצים, כדאי לחשוב מה הוא צריך לראות ומה לא."
    ],
    links: [
      {url: "https://sqmagazine.co.uk/meta-muse-ai-agent-windows-pc-control/", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "gemini-live-agent",
    date: "2026-12-14",
    tag: "Google",
    icon: "assets/apps/gemini.png",
    image: "assets/stories/gemini-live-agent.gif",
    title_en: "Talk to Google's AI, hang up, and it finishes the job for you",
    title_he: "מדברים עם ה AI של גוגל, מנתקים, והוא מסיים את העבודה בשבילכם",
    text_en: "On 14 December, Google launched the biggest upgrade yet to Gemini Live, the voice mode in the Gemini app. It's moving from an assistant that answers questions to one that gets things done.",
    text_he: "ב 14 בדצמבר השיקה גוגל את השדרוג הגדול ביותר עד היום ל Gemini Live, מצב הדיבור באפליקציית Gemini. הוא עובר מעוזר שעונה על שאלות לעוזר שעושה דברים בשבילכם.",
    do_title_en: "What's new",
    do_title_he: "מה חדש",
    do_en: [
      "It works on several tasks while you keep talking.",
      "Point your camera at something, and it turns it into a list in Google Sheets.",
      "Hang up or lock your phone, and it keeps working. It sends you a message when it's done."
    ],
    do_he: [
      "הוא עובד על כמה משימות בזמן שאתם ממשיכים לדבר.",
      "מכוונים את המצלמה על משהו, והוא הופך את זה לרשימה ב Google Sheets.",
      "מנתקים או נועלים את הטלפון, והוא ממשיך לעבוד. הוא שולח הודעה כשהוא מסיים."
    ],
    full_en: [
      "Until now, asking a voice assistant to do something meant waiting in silence for one thing to finish before the next. Google wants to change that.",
      "On 14 December, Google launched the biggest upgrade yet to Gemini Live, the voice mode in the Gemini app. It's moving from an assistant that answers questions to one that gets things done.",
      {h: "What's new"},
      {list: [
        "It works on several tasks while you keep talking. For example: find a restaurant, reply to an email and add a reminder, all in one chat.",
        "Point your camera at something, and it turns it into a list in Google Sheets.",
        "Share your screen while you compare flights or gifts, and it puts the best options in a Google Doc.",
        "Hang up or lock your phone, and it keeps working. It sends you a message when it's done.",
        "Voice answers are more than 30% faster."
      ]},
      {h: "You stay in control"},
      {list: [
        "It asks for your permission before it sends an email, edits a shared document or changes a calendar invite.",
        "You can see every step it takes, live, at the top of the screen."
      ]},
      {h: "How to try it"},
      {list: [
        "Free, on Android and iPhone, in over 70 languages.",
        "Open the Gemini app and tap Live.",
        "To let it keep working after you hang up, turn on the Live with Gemini notifications.",
        "It is rolling out slowly, so you may not see it yet."
      ]},
      {h: "What it means for us"},
      "For busy people, this is a real helper. You can sort your day out loud while you drive or cook, and come back later to find the work done."
    ],
    full_he: [
      "עד עכשיו, לבקש מעוזר קולי לעשות משהו אמר לחכות בשקט עד שדבר אחד נגמר, ורק אז לבקש את הבא. גוגל רוצה לשנות את זה.",
      "ב 14 בדצמבר השיקה גוגל את השדרוג הגדול ביותר עד היום ל Gemini Live, מצב הדיבור באפליקציית Gemini. הוא עובר מעוזר שעונה על שאלות לעוזר שעושה דברים בשבילכם.",
      {h: "מה חדש"},
      {list: [
        "הוא עובד על כמה משימות בזמן שאתם ממשיכים לדבר. למשל: למצוא מסעדה, לענות למייל ולהוסיף תזכורת, הכל בשיחה אחת.",
        "מכוונים את המצלמה על משהו, והוא הופך את זה לרשימה ב Google Sheets.",
        "משתפים מסך בזמן שמשווים טיסות או מתנות, והוא מכניס את האפשרויות הכי טובות ל Google Doc.",
        "מנתקים או נועלים את הטלפון, והוא ממשיך לעבוד. הוא שולח הודעה כשהוא מסיים.",
        "התשובות הקוליות מהירות ביותר מ 30%."
      ]},
      {h: "אתם נשארים בשליטה"},
      {list: [
        "הוא מבקש רשות לפני שהוא שולח מייל, עורך מסמך משותף או משנה הזמנה ביומן.",
        "אפשר לראות כל צעד שהוא עושה, בזמן אמת, בראש המסך."
      ]},
      {h: "איך מנסים"},
      {list: [
        "בחינם, באנדרואיד ובאייפון, ביותר מ 70 שפות.",
        "פותחים את אפליקציית Gemini ולוחצים על Live.",
        "כדי שימשיך לעבוד אחרי שמנתקים, צריך להפעיל את ההתראות של Live with Gemini.",
        "ההשקה הדרגתית, אז ייתכן שעוד לא תראו את זה."
      ]},
      {h: "מה זה אומר לנו"},
      "לאנשים עסוקים, זה עוזר אמיתי. אפשר לסדר את היום בקול בזמן נהיגה או בישול, ולחזור אחר כך לעבודה שכבר נעשתה."
    ],
    links: [
      {url: "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://gemini.google.com", en: "Try it", he: "לנסות בעצמכם"}
    ]
  },
  {
    id: "cma-orders-meta-whatsapp-ai",
    date: "2026-12-14",
    tag: "AI agents",
    icon: "assets/apps/whatsapp.png",
    image: "assets/stories/instinct-whatsapp-phone.jpg",
    title_en: "The UK orders Meta: let rival AI assistants back into WhatsApp",
    title_he: "בריטניה מורה למטא: להחזיר את עוזרי ה AI המתחרים לוואטסאפ",
    text_en: "On 14 December, the CMA (the UK competition regulator) ordered Meta to let other companies' AI assistants keep working on WhatsApp, for as long as its investigation lasts.",
    text_he: "ב 14 בדצמבר הורתה ה CMA (רשות התחרות הבריטית) למטא לאפשר לעוזרי AI של חברות אחרות להמשיך לעבוד בוואטסאפ, כל עוד החקירה נגדה נמשכת.",
    do_title_en: "Is it working again?",
    do_title_he: "זה כבר עובד שוב?",
    do_en: [
      "Meta has until 21 December to change its rules.",
      "AI assistants that left WhatsApp are allowed to message their UK users to say they're back.",
      "Instinct hasn't said yet that it's back, so check before you use it."
    ],
    do_he: [
      "למטא יש עד 21 בדצמבר לשנות את הכללים שלה.",
      "עוזרי AI שעזבו את וואטסאפ רשאים לשלוח הודעה למשתמשים בבריטניה שהם חזרו.",
      "Instinct עוד לא הודיע שהוא חזר, אז כדאי לבדוק לפני שמשתמשים."
    ],
    full_en: [
      "Just one day after Meta started blocking rival AI assistants from WhatsApp, the UK told it to stop.",
      "On 14 December, the CMA (the UK competition regulator) ordered Meta to let other companies' AI assistants keep working on WhatsApp, for as long as its investigation lasts.",
      {h: "What happened"},
      {list: [
        "On 14 December, Meta started blocking general AI assistants, like Instinct, from WhatsApp in most countries.",
        "The same day, the CMA ordered Meta to allow them for UK WhatsApp numbers.",
        "They must get the same terms and prices they had before the investigation started.",
        "The order has no end date. It stays until the investigation is over."
      ]},
      {h: "What both sides say"},
      {list: [
        "The CMA's boss, Sarah Cardell: \"We're concerned that Meta may be preventing consumers from accessing competing AI agents through WhatsApp.\"",
        "Meta says there is no reason for the CMA to step in, because people can get other AI assistants from the app stores."
      ]},
      {h: "Is it working again?"},
      {list: [
        "Meta has until 21 December to change its rules.",
        "AI assistants that left WhatsApp are allowed to message their UK users to say they're back.",
        "Instinct hasn't said yet that it's back, so check before you use it."
      ]},
      {h: "What it means for us"},
      "A regulator can move fast when it wants to. In the UK, WhatsApp is not only Meta's playground, and the choice of AI assistant stays with you.",
      {h: "My take"},
      "This is not fair. It's like Google removing every website from its search except its own, just because Google built the search. WhatsApp is how almost everyone here talks, so Meta shouldn't decide which AI we're allowed to use in it."
    ],
    full_he: [
      "יום אחד בלבד אחרי שמטא התחילה לחסום עוזרי AI מתחרים בוואטסאפ, בריטניה אמרה לה לעצור.",
      "ב 14 בדצמבר הורתה ה CMA (רשות התחרות הבריטית) למטא לאפשר לעוזרי AI של חברות אחרות להמשיך לעבוד בוואטסאפ, כל עוד החקירה נגדה נמשכת.",
      {h: "מה קרה"},
      {list: [
        "ב 14 בדצמבר מטא התחילה לחסום עוזרי AI כלליים, כמו Instinct, בוואטסאפ ברוב המדינות.",
        "באותו יום, ה CMA הורתה למטא לאפשר אותם למספרי וואטסאפ בריטיים.",
        "הם צריכים לקבל את אותם תנאים ומחירים שהיו להם לפני שהחקירה התחילה.",
        "לצו אין תאריך סיום. הוא בתוקף עד שהחקירה תסתיים."
      ]},
      {h: "מה אומרים שני הצדדים"},
      {list: [
        "ראשת ה CMA, שרה קרדל: \"אנחנו חוששים שמטא אולי מונעת מצרכנים גישה לסוכני AI מתחרים דרך וואטסאפ\".",
        "מטא אומרת שאין סיבה שה CMA תתערב, כי אפשר להוריד עוזרי AI אחרים מחנויות האפליקציות."
      ]},
      {h: "זה כבר עובד שוב?"},
      {list: [
        "למטא יש עד 21 בדצמבר לשנות את הכללים שלה.",
        "עוזרי AI שעזבו את וואטסאפ רשאים לשלוח הודעה למשתמשים בבריטניה שהם חזרו.",
        "Instinct עוד לא הודיע שהוא חזר, אז כדאי לבדוק לפני שמשתמשים."
      ]},
      {h: "מה זה אומר לנו"},
      "רגולטור יכול לפעול מהר כשהוא רוצה. בבריטניה וואטסאפ הוא לא רק מגרש המשחקים של מטא, והבחירה באיזה עוזר AI להשתמש נשארת אצלכם.",
      {h: "דעתי"},
      "זה לא הוגן. זה כמו שגוגל הייתה מוחקת מהחיפוש את כל האתרים חוץ משלה, רק כי היא בנתה את החיפוש. וואטסאפ הוא הדרך שבה כמעט כולם כאן מדברים, ולכן מטא לא צריכה להחליט באיזה AI מותר לנו להשתמש בתוכו."
    ],
    links: [
      {url: "https://techcrunch.com/2026/12/15/uks-cma-orders-whatsapp-to-allow-other-ai-agents-after-it-blocked-instinct/", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "pm-ai-incident-weeks-away",
    date: "2026-12-14",
    tag: "AI in government",
    icon: "assets/tools/cyber-alert.png",
    image: "assets/stories/pm-g20-uk.jpg",
    title_en: "\"A dangerous AI moment could be weeks away,\" says the Prime Minister",
    title_he: "ראש הממשלה: \"אירוע AI מסוכן עלול להיות רחוק רק שבועות\"",
    text_en: "The heads of the biggest AI companies know better than anyone what is coming. After a private meeting with them, the UK Prime Minister came out worried.",
    text_he: "ראשי חברות ה AI הגדולות יודעים יותר מכולם מה מגיע. אחרי פגישה סגורה איתם, ראש ממשלת בריטניה יצא מודאג.",
    do_title_en: "The UK's 4 rules for AI",
    do_title_he: "4 הכללים של בריטניה ל AI",
    do_en: [
      "People must stay in control.",
      "Any breach must be reported straight away.",
      "Independent experts check the technology, and AI is kept away from bad people."
    ],
    do_he: [
      "בני אדם חייבים להישאר בשליטה.",
      "על כל פריצה צריך לדווח מיד.",
      "מומחים בלתי תלויים בודקים את הטכנולוגיה, ומרחיקים את ה AI מאנשים רעים."
    ],
    full_en: [
      "The heads of the biggest AI companies know better than anyone what is coming. After a private meeting with them, the UK Prime Minister came out worried.",
      "On Sunday 13 December, the evening before the G20 summit in Miami (where the leaders of the world's 20 biggest economies meet), Prime Minister Andy Burnham met the heads of big tech companies for 90 minutes.",
      {h: "Who was there"},
      {list: [
        "Sam Altman (OpenAI, the company behind ChatGPT).",
        "Tim Cook (Apple).",
        "Marc Benioff (Salesforce).",
        "Tino Cuellar from Anthropic (the company behind Claude)."
      ]},
      {h: "What the Prime Minister said after"},
      {list: [
        "\"It is clear we are potentially months, possibly weeks, away from quite a dangerous incident.\"",
        "One AI boss told him: \"One of the most significant moments in human history will happen during your period in office\", in the first few months of next year.",
        "According to Downing Street, all the companies agreed to help build world agreement on AI rules."
      ]},
      {h: "The UK's 4 rules for AI"},
      {list: [
        "People must stay in control.",
        "Any breach must be reported straight away.",
        "Independent experts check the technology.",
        "Use AI for good, and keep it away from bad people."
      ]},
      {h: "What happened at the summit"},
      {list: [
        "Many European leaders warned AI could lead to disaster if it is not controlled.",
        "The US doesn't want world rules for AI. President Trump said he won't rush into rules unless China does the same: \"We're leading, and we have to keep it that way.\"",
        "The final G20 statement didn't include the UK's AI rules."
      ]},
      {h: "What's next"},
      "Next year the UK leads the G20, and the summit will be in Manchester. The Prime Minister hopes world leaders will sign a \"Manchester Compact\" on AI safety there.",
      {h: "What it means for us"},
      "When the people building AI tell a Prime Minister to worry, it's a sign of how fast things are moving. But the world doesn't agree yet on what to do about it."
    ],
    full_he: [
      "ראשי חברות ה AI הגדולות יודעים יותר מכולם מה מגיע. אחרי פגישה סגורה איתם, ראש ממשלת בריטניה יצא מודאג.",
      "ביום ראשון, 13 בדצמבר, ערב פסגת ה G20 במיאמי (שבה נפגשים מנהיגי 20 הכלכלות הגדולות בעולם), ראש הממשלה אנדי ברנהאם נפגש למשך 90 דקות עם ראשי חברות הטכנולוגיה הגדולות.",
      {h: "מי היה שם"},
      {list: [
        "סם אלטמן מ OpenAI, החברה שמאחורי ChatGPT.",
        "טים קוק מ Apple.",
        "מארק בניוף מ Salesforce.",
        "טינו קואייאר מ Anthropic, החברה שמאחורי Claude."
      ]},
      {h: "מה אמר ראש הממשלה אחרי הפגישה"},
      {list: [
        "\"ברור שאנחנו אולי חודשים, ואולי שבועות, מאירוע די מסוכן\".",
        "אחד מראשי ה AI אמר לו: \"אחד הרגעים המשמעותיים ביותר בהיסטוריה האנושית יקרה בזמן הכהונה שלך\", בחודשים הראשונים של השנה הבאה.",
        "לפי דאונינג סטריט, כל החברות הסכימו לעזור לבנות הסכמה עולמית על כללים ל AI."
      ]},
      {h: "4 הכללים של בריטניה ל AI"},
      {list: [
        "בני אדם חייבים להישאר בשליטה.",
        "על כל פריצה צריך לדווח מיד.",
        "מומחים בלתי תלויים בודקים את הטכנולוגיה.",
        "להשתמש ב AI לטובה, ולהרחיק אותו מאנשים רעים."
      ]},
      {h: "מה קרה בפסגה"},
      {list: [
        "הרבה מנהיגים באירופה הזהירו שה AI עלול להוביל לאסון אם לא ישלטו בו.",
        "ארה\"ב לא רוצה כללים עולמיים ל AI. הנשיא טראמפ אמר שהוא לא ימהר לחוקים אם סין לא תעשה אותו דבר: \"אנחנו מובילים, וצריך שזה יישאר כך\".",
        "ההצהרה המסכמת של ה G20 לא כללה את הכללים של בריטניה."
      ]},
      {h: "מה הלאה"},
      "בשנה הבאה בריטניה עומדת בראש ה G20, והפסגה תתקיים במנצ'סטר. ראש הממשלה מקווה שמנהיגי העולם יחתמו שם על \"Manchester Compact\" לבטיחות AI.",
      {h: "מה זה אומר לנו"},
      "כשמי שבונים את ה AI אומרים לראש ממשלה לדאוג, זה סימן כמה מהר הדברים זזים. אבל העולם עדיין לא מסכים מה לעשות עם זה."
    ],
    links: [
      {url: "https://www.itv.com/news/2026-12-14/ai-industry-leader-tells-pm-significant-moment-in-human-history-is-coming-soon", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "gpt-6-3-astra",
    date: "2026-12-11",
    tag: "ChatGPT",
    icon: "assets/apps/chatgpt.png",
    image: "assets/stories/gpt-6-3-astra.jpg",
    title_en: "ChatGPT can now hear, see and make videos",
    title_he: "ChatGPT שומע, רואה ועכשיו גם עושה סרטונים",
    text_en: "On 11 December, OpenAI launched GPT-6.3 Astra, its new top model. It is the first one that watches and listens to video and audio directly.",
    text_he: "ב 11 בדצמבר השיקה OpenAI את GPT-6.3 Astra, המודל המוביל החדש שלה. זה הראשון שצופה ומאזין לווידאו ולאודיו ישירות.",
    do_en: [
      "Make videos and animations, and edit a video by following a storyboard.",
      "Upload a recording of a meeting or a sales call, and ask how the customer really felt.",
      "Upload your video advert, and ask if the sound and the picture work well together."
    ],
    do_he: [
      "ליצור סרטונים ואנימציות, ולערוך סרטון לפי סטוריבורד.",
      "להעלות הקלטה של פגישה או של שיחת מכירה, ולשאול מה הלקוח באמת הרגיש.",
      "להעלות את סרטון הפרסומת שלכם, ולשאול אם הסאונד והתמונה עובדים טוב ביחד."
    ],
    full_en: [
      "Until now, when you gave ChatGPT a video, it read the words and looked at a few still pictures. It missed the tone of voice, the noises in the background and the movement.",
      "On 11 December, OpenAI launched GPT-6.3 Astra, its new top model. It is the first one that watches and listens to video and audio directly.",
      {h: "What it can pick up"},
      {list: [
        "The tone of voice, for example if someone sounds unsure or annoyed.",
        "Background noises a written transcript would miss.",
        "Small movements between frames.",
        "Which sound goes with which action on the screen."
      ]},
      {h: "What you can do with it"},
      {list: [
        "Make videos and animations. OpenAI says it is much better at creating and editing them than before.",
        "Edit a video by following a storyboard (a simple plan of the scenes).",
        "Upload a recording of a meeting or a sales call, and ask how the customer really felt.",
        "Upload your video advert, and ask if the sound and the picture work well together.",
        "Design websites. Testers preferred its designs in nearly 4 out of 5 tests."
      ]},
      {h: "Who can use it"},
      {list: [
        "ChatGPT Plus, Pro, Business, Edu and Enterprise.",
        "Paid users get 3 times more use than with the last model.",
        "Not mentioned for the free plan."
      ]},
      {h: "Good to know"},
      "OpenAI says it checks transcripts of uploaded audio and video, and some video frames, for safety. Think before you upload a private recording.",
      {h: "What it means for us"},
      "AI is starting to understand the world more like people do, by seeing and hearing together. For business owners, this can turn a long video or call into useful notes in minutes, and make a short video or animation without a video editor."
    ],
    full_he: [
      "עד עכשיו, כשנתתם ל ChatGPT סרטון, הוא קרא את המילים והסתכל על כמה תמונות בודדות. הוא פספס את הטון, את הרעשים ברקע ואת התנועה.",
      "ב 11 בדצמבר השיקה OpenAI את GPT-6.3 Astra, המודל המוביל החדש שלה. זה הראשון שצופה ומאזין לווידאו ולאודיו ישירות.",
      {h: "מה הוא קולט"},
      {list: [
        "את הטון, למשל אם מישהו נשמע לא בטוח או מעוצבן.",
        "רעשי רקע שתמלול כתוב היה מפספס.",
        "תנועות קטנות בין הפריימים.",
        "איזה צליל שייך לאיזו פעולה על המסך."
      ]},
      {h: "מה אפשר לעשות איתו"},
      {list: [
        "ליצור סרטונים ואנימציות. OpenAI אומרת שהוא הרבה יותר טוב ביצירה ובעריכה שלהם מאשר קודם.",
        "לערוך סרטון לפי סטוריבורד (תוכנית פשוטה של הסצנות).",
        "להעלות הקלטה של פגישה או של שיחת מכירה, ולשאול מה הלקוח באמת הרגיש.",
        "להעלות את סרטון הפרסומת שלכם, ולשאול אם הסאונד והתמונה עובדים טוב ביחד.",
        "לעצב אתרים. בודקים העדיפו את העיצובים שלו בכמעט 4 מתוך 5 בדיקות."
      ]},
      {h: "מי יכול להשתמש"},
      {list: [
        "מנויי ChatGPT במסלולים Plus, Pro, Business, Edu ו Enterprise יכולים להשתמש בו.",
        "משתמשים בתשלום מקבלים פי 3 יותר שימוש מאשר במודל הקודם.",
        "לא הוזכר למסלול החינמי."
      ]},
      {h: "טוב לדעת"},
      "OpenAI אומרת שהיא בודקת תמלולים של אודיו ווידאו שמעלים, וחלק מהפריימים, לצורכי בטיחות. כדאי לחשוב פעמיים לפני שמעלים הקלטה פרטית.",
      {h: "מה זה אומר לנו"},
      "ה AI מתחיל להבין את העולם יותר כמו בני אדם, כשהוא רואה ושומע ביחד. לבעלי עסקים, זה יכול להפוך סרטון ארוך או שיחה להערות שימושיות תוך דקות, וליצור סרטון קצר או אנימציה בלי עורך וידאו."
    ],
    links: [
      {url: "https://openai.com/index/introducing-gpt-6-3-astra/", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://chatgpt.com", en: "Try it", he: "לנסות בעצמכם"}
    ]
  },
  {
    id: "whatsapp-blocks-ai-assistants",
    date: "2026-12-10",
    tag: "AI agents",
    icon: "assets/apps/whatsapp.png",
    image: "assets/stories/instinct-whatsapp-phone.jpg",
    title_en: "WhatsApp is closing the door on rival AI assistants. Official business bots are safe",
    title_he: "וואטסאפ סוגרת את הדלת בפני עוזרי AI מתחרים. בוטים עסקיים רשמיים בטוחים",
    text_en: "Many people use AI assistants inside WhatsApp, to book things, pay bills or plan their day. From 14 December, in most countries, only Meta's own assistants are allowed to stay.",
    text_he: "הרבה אנשים משתמשים בעוזרי AI בתוך וואטסאפ, כדי להזמין דברים, לשלם חשבונות או לתכנן את היום. מ 14 בדצמבר, ברוב המדינות, רק העוזרים של מטא עצמה רשאים להישאר.",
    do_title_en: "Good to know",
    do_title_he: "טוב לדעת",
    do_en: [
      "Official business bots are not affected.",
      "Make sure your bot runs on the official WhatsApp Business Platform.",
      "Unofficial bots can be blocked at any time."
    ],
    do_he: [
      "בוטים עסקיים רשמיים לא נפגעים.",
      "תוודאו שהבוט שלכם עובד דרך המערכת העסקית הרשמית של וואטסאפ.",
      "בוטים לא רשמיים יכולים להיחסם בכל רגע."
    ],
    full_en: [
      "Many people use AI assistants inside WhatsApp, to book things, pay bills or plan their day. From 14 December, in most countries, only Meta's own assistants are allowed to stay.",
      {h: "What's happening"},
      {list: [
        "Meta (the owner of WhatsApp) is blocking \"general purpose AI assistants\" from the WhatsApp Business system.",
        "The first big name is Instinct, a popular AI agent. It stops working on WhatsApp in the UK, the US, India and most other countries.",
        "The French assistant Twin has been told to leave by 4 January 2027.",
        "At the same time, Meta is pushing its own AI agent, Muse, inside WhatsApp. It came to the UK on 23 November."
      ]},
      {h: "Where it still works"},
      {list: [
        "In Europe, Brazil and Turkey, regulators have already forced Meta to keep WhatsApp open to other AI assistants."
      ]},
      {h: "The regulators are stepping in"},
      {list: [
        "UK: on 9 December, the CMA (the competition regulator) opened an investigation. It says it may order Meta to let rival AI agents back, but there is no order yet.",
        "Israel: the competition authority said it will ask the court for an urgent order to stop the block."
      ]},
      {h: "If you use Instinct"},
      {img: "assets/stories/instinct-noah-shinn-post.jpg", alt: "Post by Noah Shinn, founder of Instinct"},
      {list: [
        "The agent isn't closing, it's only leaving WhatsApp.",
        "You can keep using it on Telegram, Signal, or its own Android app."
      ]},
      {h: "Good to know"},
      {img: "assets/stories/whatsapp-ai-block-2.jpg", alt: "AI assistant blocked, official business bot still works"},
      "Business bots are not affected, but only if they are official. A bot that answers customers, books appointments or takes orders for your business keeps working, as long as it runs on the official WhatsApp Business Platform, directly through Meta or through an approved provider. Bots that connect to WhatsApp in an unofficial way, for example through a normal WhatsApp number, can be blocked at any time, and the number can be banned too. The new block is only for general AI assistants that compete with Meta's own.",
      {h: "What it means for us"},
      "Whoever owns the app decides who gets in. If you build on WhatsApp, use it for what it's meant for, like talking to your customers, and always have a backup channel. If you spend money on a customer service bot, make sure it is official and allowed by WhatsApp, not an unofficial third party tool."
    ],
    full_he: [
      "הרבה אנשים משתמשים בעוזרי AI בתוך וואטסאפ, כדי להזמין דברים, לשלם חשבונות או לתכנן את היום. מ 14 בדצמבר, ברוב המדינות, רק העוזרים של מטא עצמה רשאים להישאר.",
      {h: "מה קורה"},
      {list: [
        "מטא (הבעלים של וואטסאפ) חוסמת \"עוזרי AI כלליים\" מהמערכת העסקית של וואטסאפ.",
        "השם הגדול הראשון הוא Instinct, סוכן AI פופולרי. הוא מפסיק לעבוד בוואטסאפ בבריטניה, בארה\"ב, בהודו וברוב המדינות האחרות.",
        "העוזר הצרפתי Twin קיבל הוראה לעזוב עד 4 בינואר 2027.",
        "במקביל מטא דוחפת את סוכן ה AI שלה, Muse, לתוך וואטסאפ. הוא הגיע לבריטניה ב 23 בנובמבר."
      ]},
      {h: "איפה זה עדיין עובד"},
      {list: [
        "באירופה, בברזיל ובטורקיה הרגולטורים כבר חייבו את מטא להשאיר את וואטסאפ פתוחה לעוזרי AI אחרים."
      ]},
      {h: "הרגולטורים נכנסים לתמונה"},
      {list: [
        "בריטניה: ב 9 בדצמבר פתחה ה CMA (רשות התחרות) בחקירה. היא אומרת שאולי תחייב את מטא להחזיר את סוכני ה AI המתחרים, אבל עדיין אין צו.",
        "ישראל: רשות התחרות הודיעה שתבקש מבית הדין צו דחוף שיעצור את החסימה."
      ]},
      {h: "אם אתם משתמשים ב Instinct"},
      {img: "assets/stories/instinct-noah-shinn-post.jpg", alt: "הפוסט של Noah Shinn, המייסד של Instinct"},
      {list: [
        "הסוכן לא נסגר, הוא רק עוזב את וואטסאפ.",
        "אפשר להמשיך להשתמש בו בטלגרם, ב Signal או באפליקציה שלו לאנדרואיד."
      ]},
      {h: "טוב לדעת"},
      {img: "assets/stories/whatsapp-ai-block-2.jpg", alt: "עוזר AI חסום, בוט עסקי רשמי ממשיך לעבוד"},
      "בוטים של עסקים לא נפגעים, אבל רק אם הם רשמיים. בוט שעונה ללקוחות, קובע תורים או מקבל הזמנות לעסק שלכם ממשיך לעבוד, כל עוד הוא עובד דרך המערכת העסקית הרשמית של וואטסאפ, ישירות דרך מטא או דרך ספק מאושר. בוטים שמתחברים לוואטסאפ בדרך לא רשמית, למשל דרך מספר וואטסאפ רגיל, יכולים להיחסם בכל רגע, וגם המספר עצמו עלול להיחסם. החסימה החדשה היא רק על עוזרי AI כלליים שמתחרים בעוזרים של מטא.",
      {h: "מה זה אומר לנו"},
      "מי שמחזיק באפליקציה מחליט מי נכנס. אם אתם בונים על וואטסאפ, תשתמשו בה למה שהיא נועדה, כמו לדבר עם הלקוחות שלכם, ותמיד תחזיקו ערוץ גיבוי. אם אתם משקיעים כסף בבוט לשירות לקוחות, תוודאו שהוא רשמי ומאושר על ידי וואטסאפ, ולא כלי לא רשמי של צד שלישי."
    ],
    links: [
      {url: "https://digitaltrends.com/social-media/instinct-could-lose-whatsapp-on-december-14-but-you-can-still-text-it-elsewhere", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://www.gov.uk/government/news/cma-launches-investigation-into-meta-preventing-rival-ai-agents-being-used-via-whatsapp", en: "CMA investigation", he: "החקירה של ה CMA"}
    ]
  },
  {
    id: "two-bank-accounts",
    date: "2026-12-02",
    tag: "Security",
    icon: "assets/tools/bank-block.png",
    image: "assets/stories/two-bank-accounts.jpg",
    title_en: "The AI minister has two bank accounts. Should you?",
    title_he: "לשר ה AI יש שני חשבונות בנק. גם לכם כדאי?",
    text_en: "If your bank's app or cards stop working for a day, how would you pay for food? With AI cyber attacks growing, the UK's AI minister says it's worth thinking about.",
    text_he: "אם האפליקציה או הכרטיסים של הבנק שלכם יפסיקו לעבוד ליום אחד, איך תשלמו על אוכל? עם הגידול במתקפות סייבר של AI, שר ה AI של בריטניה אומר שכדאי לחשוב על זה.",
    do_title_en: "If you open a second account",
    do_title_he: "אם פותחים חשבון שני",
    do_en: [
      "Choose a bank from a different group.",
      "Keep a small amount of money in it, enough for a few days.",
      "Check the fees before you open it."
    ],
    do_he: [
      "לבחור בנק מקבוצה אחרת.",
      "להשאיר בו סכום קטן, מספיק לכמה ימים.",
      "לבדוק את העמלות לפני שפותחים."
    ],
    full_en: [
      "If your bank's app or cards stop working for a day, how would you pay for food? With AI cyber attacks growing, the UK's AI minister says it's worth thinking about.",
      "On 2 December, Kanishka Narayan, the Minister for AI, told BBC Radio 4: \"I personally do have two bank accounts, and to add a bit of resilience I think people might consider doing that as well.\"",
      {h: "What else he said"},
      {list: [
        "UK banks are \"some of the best protected institutions globally\".",
        "But everyone should take some responsibility for their own safety.",
        "Update your phone and apps quickly, and use two step login."
      ]},
      "Downing Street later said this was his personal view, and \"not official government guidance\".",
      {h: "Good to know"},
      "A normal IT failure at a bank is more likely than a cyber attack. In both cases, a second account means you can still pay and take out cash.",
      {h: "If you open a second account"},
      {list: [
        "Choose a bank from a different group. For example, Lloyds and Halifax are the same group, and so are NatWest and RBS.",
        "If you can, pick a card from a different network (Visa or Mastercard).",
        "Keep a small amount of money in it, enough for a few days.",
        "Check the fees before you open it."
      ]},
      {h: "What it means for us"},
      "AI makes cyber attacks bigger and faster, so a little backup goes a long way. A second account is a simple step that can help on the day something goes wrong."
    ],
    full_he: [
      "אם האפליקציה או הכרטיסים של הבנק שלכם יפסיקו לעבוד ליום אחד, איך תשלמו על אוכל? עם הגידול במתקפות סייבר של AI, שר ה AI של בריטניה אומר שכדאי לחשוב על זה.",
      "ב 2 בדצמבר אמר קנישקה נאראיאן, השר ל AI, בראיון ל BBC Radio 4: \"אישית יש לי שני חשבונות בנק, וכדי להוסיף קצת עמידות, אני חושב שגם אנשים אחרים יכולים לשקול את זה\".",
      {h: "מה עוד הוא אמר"},
      {list: [
        "הבנקים בבריטניה הם \"מהמוסדות המוגנים ביותר בעולם\".",
        "אבל כל אחד צריך לקחת קצת אחריות על הביטחון של עצמו.",
        "לעדכן מהר את הטלפון והאפליקציות, ולהשתמש בכניסה בשני שלבים."
      ]},
      "אחר כך אמרו ב Downing Street שזו דעה אישית שלו, ו\"לא הנחיה רשמית של הממשלה\".",
      {h: "טוב לדעת"},
      "תקלת מחשבים רגילה בבנק סבירה יותר ממתקפת סייבר. בשני המקרים, חשבון שני אומר שעדיין תוכלו לשלם ולמשוך מזומן.",
      {h: "אם פותחים חשבון שני"},
      {list: [
        "לבחור בנק מקבוצה אחרת. למשל, Lloyds ו Halifax שייכים לאותה קבוצה, וגם NatWest ו RBS שייכים לאותה קבוצה.",
        "אם אפשר, לבחור כרטיס של רשת אחרת, Visa או Mastercard, ממה שיש לכם.",
        "להשאיר בו סכום קטן, מספיק לכמה ימים.",
        "לבדוק את העמלות לפני שפותחים."
      ]},
      {h: "מה זה אומר לנו"},
      "AI הופך מתקפות סייבר לגדולות ומהירות יותר, אז קצת גיבוי עוזר הרבה. חשבון שני הוא צעד פשוט שיכול לעזור ביום שמשהו משתבש."
    ],
    links: [
      {url: "https://www.itv.com/news/2026-12-02/ai-minister-suggests-precaution-people-can-take-amid-threat-of-cyber-attacks", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "ai-encryption-risk",
    date: "2026-12-01",
    tag: "Security",
    icon: "assets/tools/lock.png",
    image: "assets/stories/ai-encryption-risk.jpg",
    title_en: "\"We thought the danger would come from quantum computers. Now it's AI\"",
    title_he: "\"חשבנו שהסכנה תגיע ממחשבים קוונטיים. עכשיו היא מגיעה מ AI\"",
    text_en: "The \"locks\" that protect online banking were expected to be at risk one day from super strong computers. Now the people who watch over the banks say the danger may come sooner, from AI.",
    text_he: "על ה\"מנעולים\" שמגנים על הבנקאות באינטרנט חשבו שיום אחד יאיימו מחשבים חזקים במיוחד. עכשיו מי ששומרים על הבנקים אומרים שהסכנה עלולה להגיע מוקדם יותר, מה AI.",
    do_title_en: "What happened",
    do_title_he: "מה קרה",
    do_en: [
      "The PRA told banks and insurers to make backup plans to protect their encryption.",
      "There were rumours that AI had broken RSA-2048, a lock used widely in banking.",
      "These rumours now appear to be untrue."
    ],
    do_he: [
      "ה PRA ביקשה מהבנקים ומחברות הביטוח להכין תוכניות גיבוי להגנה על ההצפנה שלהם.",
      "הסתובבו שמועות ש AI פיצח את RSA-2048, מנעול שבשימוש נרחב בבנקאות.",
      "עכשיו נראה שהשמועות האלה לא נכונות."
    ],
    full_en: [
      "The \"locks\" that protect online banking were expected to be at risk one day from super strong computers. Now the people who watch over the banks say the danger may come sooner, from AI.",
      "On 1 December, Katharine Braddick, head of the PRA (the body that watches over UK banks), told MPs she is \"very concerned\". She said: \"We had thought decryption was a risk arising from quantum computing. Now it seems it's a risk arising from frontier AI.\"",
      {h: "What happened"},
      {list: [
        "The PRA told banks and insurers to make backup plans to protect their encryption.",
        "Over the weekend before, there were rumours that AI had broken RSA-2048, a lock used widely in banking.",
        "These rumours now appear to be untrue."
      ]},
      {h: "The banks' answer"},
      {list: [
        "The head of Lloyds, Charlie Nunn, said the bank has seen no new security problems from AI.",
        "But he also said banks should move faster to the new, stronger locks."
      ]},
      {h: "What it means for us"},
      "There is no sign that anyone has broken into the banks. But the experts are worried enough to start fixing the locks now, before it's too late."
    ],
    full_he: [
      "על ה\"מנעולים\" שמגנים על הבנקאות באינטרנט חשבו שיום אחד יאיימו מחשבים חזקים במיוחד. עכשיו מי ששומרים על הבנקים אומרים שהסכנה עלולה להגיע מוקדם יותר, מה AI.",
      "ב 1 בדצמבר אמרה קת'רין בראדיק, ראשת ה PRA (הגוף שמפקח על הבנקים בבריטניה), לחברי פרלמנט שהיא \"מאוד מודאגת\". היא אמרה: \"חשבנו שפיצוח ההצפנה הוא סיכון שמגיע ממחשבים קוונטיים. עכשיו נראה שזה סיכון שמגיע מ AI מתקדם\".",
      {h: "מה קרה"},
      {list: [
        "ה PRA ביקשה מהבנקים ומחברות הביטוח להכין תוכניות גיבוי להגנה על ההצפנה שלהם.",
        "בסוף השבוע שלפני הסתובבו שמועות ש AI פיצח את RSA-2048, מנעול שבשימוש נרחב בבנקאות.",
        "עכשיו נראה שהשמועות האלה לא נכונות."
      ]},
      {h: "התשובה של הבנקים"},
      {list: [
        "מנכ\"ל Lloyds, צ'רלי נאן, אמר שהבנק לא ראה בעיות אבטחה חדשות בגלל AI.",
        "אבל הוא גם אמר שהבנקים צריכים לעבור מהר יותר למנעולים החדשים והחזקים."
      ]},
      {h: "מה זה אומר לנו"},
      "אין שום סימן שמישהו פרץ לבנקים. אבל המומחים מודאגים מספיק כדי להתחיל לתקן את המנעולים כבר עכשיו, לפני שיהיה מאוחר מדי."
    ],
    links: [
      {url: "https://insurancejournal.com/news/international/2026/12/02/894071.htm", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "boe-systemic-resilience-council",
    date: "2026-12-09",
    tag: "Security",
    icon: "assets/tools/cyber-alert.png",
    image: "assets/stories/boe-resilience-council.jpg",
    title_en: "The Bank of England is getting ready for AI cyber attacks on our banks",
    title_he: "בנק אנגליה מתכונן למתקפות סייבר של AI על הבנקים שלנו",
    text_en: "AI can help hackers attack many places at once, faster than ever before. Now the Bank of England is getting the biggest banks ready, before something happens.",
    text_he: "AI יכול לעזור להאקרים לתקוף הרבה מקומות בבת אחת, מהר יותר מאי פעם. עכשיו בנק אנגליה מכין את הבנקים הגדולים, לפני שמשהו קורה.",
    do_title_en: "What they will work on",
    do_title_he: "על מה הם יעבדו",
    do_en: [
      "How to get banking and payments back up fast after a serious cyber attack.",
      "The risks, and the help, that advanced AI brings to cyber protection.",
      "Stronger \"locks\" (encryption) for banks, ready for future computers and AI."
    ],
    do_he: [
      "איך להחזיר מהר את הבנקים והתשלומים לעבודה אחרי מתקפת סייבר חמורה.",
      "הסיכונים, וגם העזרה, ש AI מתקדם מביא להגנת סייבר.",
      "\"מנעולים\" (הצפנה) חזקים יותר לבנקים, מוכנים למחשבים ול AI של העתיד."
    ],
    full_en: [
      "AI can help hackers attack many places at once, faster than ever before. Now the Bank of England is getting the biggest banks ready, before something happens.",
      "On 9 December, the Bank of England announced a new group called the Systemic Resilience Council. It first met on 2 December.",
      {h: "Who is in it?"},
      {list: [
        "20 big financial companies, including Barclays, HSBC, Lloyds, NatWest, Nationwide, Santander and Visa Europe.",
        "The Treasury, the National Cyber Security Centre and the money regulators.",
        "It is led by two deputy governors of the Bank of England."
      ]},
      {h: "What they will work on"},
      {list: [
        "How to get banking and payments back up fast after a serious cyber attack.",
        "The risks, and the help, that advanced AI brings to cyber protection.",
        "Stronger \"locks\" (encryption) for banks, ready for future computers and AI."
      ]},
      {h: "What's next"},
      {list: [
        "This month, the authorities will practise, on paper, how they would respond to several AI cyber attacks at the same time.",
        "In summer 2027, there will be a bigger test for financial companies, based on a disruption linked to advanced AI."
      ]},
      "\"We are not waiting for that stress test to take action,\" said Katharine Braddick, a deputy governor of the Bank of England.",
      {h: "Good to know"},
      "This is practice and planning, not a real attack. Your bank account and payments are not affected.",
      {h: "What it means for us"},
      "Just a few weeks after the Universal Credit attack, the banks are getting ready too. It's a good moment to check that your bank app is updated, and to be extra careful with messages that ask for your details."
    ],
    full_he: [
      "AI יכול לעזור להאקרים לתקוף הרבה מקומות בבת אחת, מהר יותר מאי פעם. עכשיו בנק אנגליה מכין את הבנקים הגדולים, לפני שמשהו קורה.",
      "ב 9 בדצמבר הודיע בנק אנגליה על קבוצה חדשה בשם Systemic Resilience Council. היא נפגשה לראשונה ב 2 בדצמבר.",
      {h: "מי חבר בה?"},
      {list: [
        "20 חברות פיננסיות גדולות, ביניהן Barclays, HSBC, Lloyds, NatWest, Nationwide, Santander ו Visa Europe.",
        "משרד האוצר, המרכז הלאומי לסייבר והרגולטורים של הכסף.",
        "בראשה עומדים שני סגני נגיד של בנק אנגליה."
      ]},
      {h: "על מה הם יעבדו"},
      {list: [
        "איך להחזיר מהר את הבנקים והתשלומים לעבודה אחרי מתקפת סייבר חמורה.",
        "הסיכונים, וגם העזרה, ש AI מתקדם מביא להגנת סייבר.",
        "\"מנעולים\" (הצפנה) חזקים יותר לבנקים, מוכנים למחשבים ול AI של העתיד."
      ]},
      {h: "מה הלאה"},
      {list: [
        "החודש הרשויות יתאמנו, על הנייר, איך הן יגיבו לכמה מתקפות סייבר של AI בבת אחת.",
        "בקיץ 2027 יגיע מבחן גדול יותר לחברות הפיננסיות, שמבוסס על שיבוש שקשור ל AI מתקדם."
      ]},
      "\"אנחנו לא מחכים למבחן כדי לפעול\", אמרה קת'רין בראדיק, סגנית נגיד בנק אנגליה.",
      {h: "טוב לדעת"},
      "זה אימון ותכנון, לא מתקפה אמיתית. חשבון הבנק והתשלומים שלכם לא נפגעים.",
      {h: "מה זה אומר לנו"},
      "כמה שבועות בלבד אחרי המתקפה על Universal Credit, גם הבנקים מתכוננים. זה זמן טוב לבדוק שאפליקציית הבנק מעודכנת, ולהיזהר במיוחד מהודעות שמבקשות את הפרטים שלכם."
    ],
    links: [
      {url: "https://www.bankofengland.co.uk/news/2026/december/first-meeting-of-the-systemic-resilience-council", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "chatgpt-ads-3bn",
    date: "2026-12-03",
    tag: "ChatGPT",
    icon: "assets/apps/chatgpt.png",
    image: "assets/stories/chatgpt-ads-run-rate.jpg",
    title_en: "Your customers are already seeing adverts in ChatGPT. Should yours be there?",
    title_he: "הלקוחות שלכם כבר רואים פרסומות ב ChatGPT. גם שלכם צריכה להיות שם?",
    text_en: "Most of us know Google ads. Now there is a new place to advertise: inside ChatGPT.",
    text_he: "את הפרסומות של גוגל רובנו מכירים. עכשיו יש מקום חדש לפרסם בו: בתוך ChatGPT.",
    do_title_en: "What this means in the UK",
    do_title_he: "מה זה אומר בבריטניה",
    do_en: [
      "Adverts have been running in the UK since June.",
      "Only people on the free and Go plans see adverts.",
      "Any business, big or small, can now sign up and advertise by itself."
    ],
    do_he: [
      "הפרסומות רצות בבריטניה מאז יוני.",
      "רק משתמשי החינם ו Go רואים פרסומות.",
      "כל עסק, גדול או קטן, יכול עכשיו להירשם ולפרסם לבד."
    ],
    full_en: [
      "Most of us know Google ads. Now there is a new place to advertise: inside ChatGPT.",
      "On 3 December, OpenAI's finance chief, Sarah Friar, said ChatGPT's advert business reached a pace of $3 billion a year, less than a month after it hit $2 billion.",
      {h: "The number comes with a catch"},
      {list: [
        "It is based on one day only: Cyber Monday, 30 November, one of the busiest shopping days of the year.",
        "They took that day's sales and multiplied by 365.",
        "Friar herself said she doesn't want to \"oversell it\", and it will take time to become steady.",
        "Some experts said this makes the number look bigger than it really is."
      ]},
      {h: "But the growth is real"},
      {list: [
        "Adverts in ChatGPT started in February 2026, and now run in about 90 countries.",
        "More than 100,000 businesses have already advertised there."
      ]},
      {h: "What this means in the UK"},
      {list: [
        "Adverts have been running in the UK since June.",
        "Only people on the free and Go plans see adverts. Plus and Pro users don't.",
        "OpenAI says adverts don't change ChatGPT's answers, and they are always marked as adverts.",
        "Any business, big or small, can now sign up and advertise by itself at ads.openai.com.",
        "At the start you had to spend at least $50,000. That minimum is gone."
      ]},
      {h: "What it means for us"},
      "People now ask ChatGPT what to buy, not only Google. Business owners who learn this new advert channel early may get cheaper clicks, before everyone else arrives."
    ],
    full_he: [
      "את הפרסומות של גוגל רובנו מכירים. עכשיו יש מקום חדש לפרסם בו: בתוך ChatGPT.",
      "ב 3 בדצמבר אמרה מנהלת הכספים של OpenAI, שרה פריאר, שעסקי הפרסום של ChatGPT הגיעו לקצב של 3 מיליארד דולר בשנה, פחות מחודש אחרי שהגיעו ל 2 מיליארד.",
      {h: "אבל למספר יש כוכבית"},
      {list: [
        "הוא מבוסס על יום אחד בלבד: Cyber Monday, 30 בנובמבר, אחד מימי הקניות העמוסים בשנה.",
        "לקחו את ההכנסות של אותו יום והכפילו ב 365.",
        "פריאר עצמה אמרה שהיא לא רוצה \"להגזים\", ושייקח זמן עד שזה יהיה קבוע.",
        "מומחים אמרו שכך המספר נראה גדול יותר ממה שהוא באמת."
      ]},
      {h: "אבל הצמיחה אמיתית"},
      {list: [
        "הפרסומות ב ChatGPT התחילו בפברואר 2026, ועכשיו הן רצות בכ 90 מדינות.",
        "יותר מ 100,000 עסקים כבר פרסמו שם."
      ]},
      {h: "מה זה אומר בבריטניה"},
      {list: [
        "הפרסומות רצות בבריטניה מאז יוני.",
        "רק משתמשי החינם ו Go רואים פרסומות. מנויי Plus ו Pro לא רואים.",
        "OpenAI אומרת שהפרסומות לא משנות את התשובות של ChatGPT, ושהן תמיד מסומנות כפרסומת.",
        "כל עסק, גדול או קטן, יכול עכשיו להירשם ולפרסם לבד ב ads.openai.com.",
        "בהתחלה היה צריך להוציא לפחות 50,000 דולר. המינימום הזה בוטל."
      ]},
      {h: "מה זה אומר לנו"},
      "אנשים שואלים היום את ChatGPT מה לקנות, ולא רק את גוגל. בעלי עסקים שילמדו את ערוץ הפרסום החדש מוקדם עשויים לקבל קליקים זולים יותר, לפני שכולם מגיעים."
    ],
    links: [
      {url: "https://thenextweb.com/news/chatgpt-ads-3bn-run-rate-cyber-monday-friar", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://ads.openai.com", en: "Advertise on ChatGPT", he: "לפרסם ב ChatGPT"}
    ]
  },
  {
    id: "quickbooks-in-claude",
    date: "2026-12-08",
    tag: "Claude",
    icon: "assets/tools/quickbooks.png",
    image: "assets/stories/quickbooks-claude.jpg",
    title_en: "Claude can now do your bookkeeping in QuickBooks. But not in the UK, yet",
    title_he: "Claude יכול עכשיו לנהל את הספרים שלכם ב QuickBooks. אבל עדיין לא בבריטניה",
    text_en: "In December, Anthropic and Intuit launched a new QuickBooks plugin for Claude. For the first time, Claude can work directly inside your books, not just read reports.",
    text_he: "בדצמבר, Anthropic ו Intuit השיקו פלאגין חדש של QuickBooks ל Claude. בפעם הראשונה, Claude יכול לעבוד ישירות בתוך הספרים שלכם, ולא רק לקרוא דוחות.",
    do_title_en: "What it can do",
    do_title_he: "מה הוא יכול לעשות",
    do_en: [
      "Sort your bank transactions into the right categories, even months of backlog.",
      "Tell you which customers owe you money, and write a reminder email.",
      "Check if you have enough cash to pay wages and bills."
    ],
    do_he: [
      "למיין את תנועות הבנק לקטגוריות הנכונות, גם חודשים של פיגור.",
      "להגיד לכם אילו לקוחות חייבים לכם כסף, ולכתוב מייל תזכורת.",
      "לבדוק אם יש מספיק כסף לשלם משכורות וחשבונות."
    ],
    full_en: [
      "Many business owners fall months behind on their books. Sorting hundreds of bank lines into the right category is slow and boring work.",
      "In December, Anthropic and Intuit launched a new QuickBooks plugin for Claude. For the first time, Claude can work directly inside your books, not just read reports.",
      {h: "What it can do"},
      {list: [
        "Sort your bank transactions into the right categories, even months of backlog.",
        "Match payments to invoices and bills, and check your books against your bank statement.",
        "Tell you which customers owe you money, and write a reminder email.",
        "Check if you have enough cash to pay wages and bills.",
        "Answer questions like \"Why did my expenses go up this month?\"",
        "Remember your rules, for example \"this supplier always goes under fuel\"."
      ]},
      {h: "You stay in control"},
      {list: [
        "Claude suggests the changes, and you approve each one before it's saved.",
        "Every change is linked to the chat behind it, so you can see what was done.",
        "Your books stay in QuickBooks, and you can disconnect at any time."
      ]},
      "There is also a separate version for accountants, to manage all their clients in one place.",
      {h: "Not in the UK yet"},
      {list: [
        "It is available only in the US for now.",
        "UK users who tried to connect got a message that it isn't set up for the UK.",
        "The QuickBooks team confirmed it is not available in the UK region.",
        "No date yet for when it comes here."
      ]},
      {h: "What it means for us"},
      "AI is moving from answering questions to doing real office work, like bookkeeping. When it arrives in the UK, it could save small businesses many hours every month."
    ],
    full_he: [
      "הרבה בעלי עסקים מפגרים חודשים בהנהלת החשבונות. למיין מאות שורות בנק לקטגוריה הנכונה זו עבודה איטית ומשעממת.",
      "בדצמבר, Anthropic ו Intuit השיקו פלאגין חדש של QuickBooks ל Claude. בפעם הראשונה, Claude יכול לעבוד ישירות בתוך הספרים שלכם, ולא רק לקרוא דוחות.",
      {h: "מה הוא יכול לעשות"},
      {list: [
        "למיין את תנועות הבנק לקטגוריות הנכונות, גם חודשים של פיגור.",
        "להתאים תשלומים לחשבוניות ולחשבונות, ולבדוק את הספרים מול דף הבנק.",
        "להגיד לכם אילו לקוחות חייבים לכם כסף, ולכתוב מייל תזכורת.",
        "לבדוק אם יש מספיק כסף לשלם משכורות וחשבונות.",
        "לענות על שאלות כמו: למה ההוצאות שלי עלו החודש?",
        "לזכור את הכללים שלכם, למשל: הספק הזה תמיד הולך לדלק."
      ]},
      {h: "אתם נשארים בשליטה"},
      {list: [
        "Claude מציע את השינויים, ואתם מאשרים כל אחד לפני שהוא נשמר.",
        "כל שינוי מקושר לשיחה שבה הוא נעשה, כך שאפשר לראות מה בוצע.",
        "הספרים נשארים ב QuickBooks, ואפשר להתנתק בכל רגע."
      ]},
      "יש גם גרסה נפרדת לרואי חשבון, לנהל את כל הלקוחות שלהם במקום אחד.",
      {h: "עדיין לא בבריטניה"},
      {list: [
        "כרגע זה זמין רק בארה\"ב.",
        "משתמשים מבריטניה שניסו להתחבר קיבלו הודעה שזה לא מוגדר לבריטניה.",
        "צוות QuickBooks אישר שזה לא זמין באזור של בריטניה.",
        "אין עדיין תאריך מתי זה יגיע לכאן."
      ]},
      {h: "מה זה אומר לנו"},
      "ה AI עובר מלענות על שאלות לעשות עבודה משרדית אמיתית, כמו הנהלת חשבונות. כשזה יגיע לבריטניה, זה יכול לחסוך לעסקים קטנים הרבה שעות כל חודש."
    ],
    links: [
      {url: "https://claude.com/blog/intuit-quickbooks-in-claude", en: "Read more", he: "לקריאה נוספת"}
    ]
  },
  {
    id: "nano-banana-3-layers", date: "2026-12-08", tag: "Google",
    icon: "assets/apps/gemini.png",
    image: "assets/stories/nano-banana-3-layers.gif",
    title_en: "Change one thing in an AI image, without ruining the rest",
    title_he: "לשנות דבר אחד בתמונת AI, בלי להרוס את כל השאר",
    text_en: "Google launched Nano Banana 3, an image model that splits any picture into layers, so you can change one part and the rest stays exactly the same.",
    text_he: "גוגל השיקה את Nano Banana 3, מודל תמונות שמפרק כל תמונה לשכבות, כך שאפשר לשנות חלק אחד וכל השאר נשאר בדיוק אותו דבר.",
    do_en: ["Edit one part of an image without changing the rest", "Use your exact brand colour code", "Make images with a clear background for logos and stickers"],
    do_he: ["לערוך חלק אחד בתמונה בלי לשנות את השאר", "להשתמש בקוד הצבע המדויק של המותג", "ליצור תמונות עם רקע שקוף ללוגו ולמדבקות"],
    full_en: [
      "Anyone who makes images with AI knows the problem: you ask to change just the colour, and the whole person changes. You ask for a different font, and it changes the words too.",
      "On 8 December, Google launched Nano Banana 3, its new image model, built to fix exactly this.",
      {h: "What’s new"},
      {list: [
        "It splits any image into layers: the background, each object, and the text.",
        "You can edit one part, and the rest stays exactly the same.",
        "It even fills in what was hidden behind each object.",
        "Tap on an object, draw around it, or just ask in words.",
        "Exact colours: give it your brand colour code, and it uses it.",
        "Images with a clear (see through) background, ready for logos and stickers.",
        "Shadows and reflections update by themselves when you move something."
      ]},
      {h: "Where you can use it"},
      {list: [
        "Free in the Gemini app and Google Search.",
        "Google AI Pro and Ultra subscribers also get it in Google Docs, Slides and Drive.",
        "Some features, like saving each layer as a separate file, work only in Google Flow or for developers."
      ]},
      {h: "Good to know"},
      "Every image made or edited with it carries a hidden Google watermark, so people can check it was made with AI.",
      {h: "What it means for us"},
      "Making an advert or a flyer with AI just got much easier. Instead of starting again every time, you fix only the part you want, just like in a real design program."
    ],
    full_he: [
      "כל מי שיוצר תמונות עם AI מכיר את הבעיה: מבקשים לשנות רק את הצבע, והוא מחליף את כל הדמות. מבקשים גופן אחר, והוא משנה גם את המילים.",
      "ב 8 בדצמבר גוגל השיקה את Nano Banana 3, מודל התמונות החדש שלה, שנבנה בדיוק בשביל לפתור את זה.",
      {h: "מה חדש"},
      {list: [
        "הוא מפרק כל תמונה לשכבות: הרקע, כל אובייקט, והטקסט.",
        "אפשר לערוך חלק אחד, וכל השאר נשאר בדיוק אותו דבר.",
        "הוא אפילו משלים את מה שהיה מוסתר מאחורי כל אובייקט.",
        "לוחצים על אובייקט, מסמנים סביבו, או פשוט מבקשים במילים.",
        "צבעים מדויקים: נותנים לו את קוד הצבע של המותג, והוא משתמש בו.",
        "תמונות עם רקע שקוף, מוכנות ללוגו ולמדבקות.",
        "צללים והשתקפויות מתעדכנים לבד כשמזיזים משהו."
      ]},
      {h: "איפה אפשר להשתמש בו"},
      {list: [
        "בחינם באפליקציית Gemini ובחיפוש של גוגל.",
        "מנויי Google AI Pro ו Ultra מקבלים אותו גם ב Google Docs, Slides ו Drive.",
        "חלק מהתכונות, כמו שמירת כל שכבה כקובץ נפרד, עובדות רק ב Google Flow או למפתחים."
      ]},
      {h: "טוב לדעת"},
      "כל תמונה שנוצרת או נערכת איתו מקבלת סימן מים נסתר של גוגל, כך שאפשר לבדוק שהיא נוצרה עם AI.",
      {h: "מה זה אומר לנו"},
      "להכין מודעה או פלייר עם AI נהיה הרבה יותר קל. במקום להתחיל מחדש כל פעם, מתקנים רק את החלק שרוצים, בדיוק כמו בתוכנת עיצוב אמיתית."
    ],
    links: [
      {url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://gemini.google.com", en: "Try it", he: "לנסות בעצמכם"}
    ]
  },
  {
    id: "chatgpt-dots-uk", date: "2026-12-02", tag: "ChatGPT",
    icon: "assets/tools/chatgpt.png",
    image: "assets/stories/chatgpt-dots.jpg",
    title_en: "ChatGPT’s “personal assistant” is now in the UK, and it works even when you don’t ask",
    title_he: "ה\"עוזר האישי\" של ChatGPT הגיע לבריטניה, והוא עובד גם כשלא מבקשים",
    text_en: "OpenAI brought “dots”, its personal AI assistant, to ChatGPT Plus users around the world, and for the first time to the UK and Europe.",
    text_he: "OpenAI הביאה את ה\"dots\", העוזר האישי מבוסס ה AI שלה, למנויי ChatGPT Plus בכל העולם, ולראשונה גם לבריטניה ולאירופה.",
    do_en: ["Spot a price drop and help ask for a refund", "Track what you promised each customer and draft follow ups", "Send you a morning summary of your day"],
    do_he: ["לראות שמשהו ירד במחיר ולעזור לבקש החזר", "לעקוב אחרי מה שהבטחתם לכל לקוח ולנסח מיילי המשך", "לשלוח לכם סיכום בוקר של היום"],
    full_en: [
      "Until now, you had to open ChatGPT and ask it for help. Now OpenAI wants ChatGPT to notice what needs doing and come to you first.",
      "On 2 December, OpenAI brought “dots”, its personal AI assistant, to ChatGPT Plus users around the world, and for the first time to the UK and Europe.",
      {h: "What can a dot do?"},
      {list: [
        "Spot that your internet bill went up, and look for a better deal.",
        "Notice that something you bought is now cheaper, and help ask for a refund.",
        "Keep looking for a flat that fits your budget, across many websites.",
        "At work: track what you promised each customer, flag quiet deals and draft follow up emails.",
        "Send you a morning summary: who you’re meeting and what you need to do."
      ]},
      {h: "How it works"},
      {list: [
        "You connect your email and calendar (Google, Microsoft or iCloud) and Google Drive.",
        "It works with over 10,000 apps and websites.",
        "It can log in to websites for you, with your approval.",
        "It asks before doing important things, like sending an email."
      ]},
      {h: "Who can use it"},
      {list: [
        "ChatGPT Plus (£20 a month in the UK), Pro and Business plans.",
        "It is rolling out slowly, so you may not see it yet.",
        "Only for people aged 18 and over.",
        "Paying for you with ChatGPT Wallet works only in the US."
      ]},
      {h: "Good to know"},
      "A dot only helps if you give it access to your email, calendar and files. Check the new Privacy Center to see what it can see and do.",
      {h: "What it means for us"},
      "AI is moving from a tool you ask questions, to an assistant that works for you in the background. The question is how much of your life you’re happy to let it see."
    ],
    full_he: [
      "עד עכשיו היה צריך לפתוח את ChatGPT ולבקש ממנו עזרה. עכשיו OpenAI רוצה ש ChatGPT ישים לב בעצמו מה צריך לעשות, ויבוא אליכם ראשון.",
      "ב 2 בדצמבר, OpenAI הביאה את ה\"dots\", העוזר האישי מבוסס ה AI שלה, למנויי ChatGPT Plus בכל העולם, ולראשונה גם לבריטניה ולאירופה.",
      {h: "מה dot יכול לעשות?"},
      {list: [
        "לשים לב שחשבון האינטרנט עלה, ולחפש עסקה טובה יותר.",
        "לראות שמשהו שקניתם ירד במחיר, ולעזור לבקש החזר.",
        "להמשיך לחפש דירה שמתאימה לתקציב שלכם, בהרבה אתרים.",
        "בעבודה: לעקוב אחרי מה שהבטחתם לכל לקוח, לסמן עסקאות שנתקעו ולנסח מיילי המשך.",
        "לשלוח לכם סיכום בוקר: עם מי אתם נפגשים ומה צריך לעשות היום."
      ]},
      {h: "איך זה עובד"},
      {list: [
        "מחברים את המייל ואת היומן (Google, Microsoft או iCloud) ואת Google Drive.",
        "הוא עובד עם יותר מ 10,000 אפליקציות ואתרים.",
        "הוא יכול להתחבר לאתרים בשבילכם, באישור שלכם.",
        "הוא שואל לפני דברים חשובים, כמו שליחת מייל."
      ]},
      {h: "מי יכול להשתמש"},
      {list: [
        "מנויי ChatGPT Plus (20 ליש\"ט לחודש בבריטניה), Pro ו Business.",
        "ההשקה הדרגתית, אז ייתכן שעוד לא תראו את זה.",
        "רק מגיל 18 ומעלה.",
        "תשלום בשבילכם עם ChatGPT Wallet עובד רק בארה\"ב."
      ]},
      {h: "טוב לדעת"},
      "dot עוזר רק אם נותנים לו גישה למייל, ליומן ולקבצים. כדאי להיכנס למרכז הפרטיות החדש ולראות מה הוא רואה ומה הוא יכול לעשות.",
      {h: "מה זה אומר לנו"},
      "ה AI עובר מכלי ששואלים אותו שאלות, לעוזר שעובד בשבילכם ברקע. השאלה היא כמה מהחיים שלכם אתם מוכנים שהוא יראה."
    ],
    links: [
      {url: "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://chatgpt.com/dots", en: "Try it", he: "לנסות בעצמכם"}
    ]
  },
  {
    id: "cari-heart-nhs", date: "2026-12-02", tag: "Health",
    icon: "assets/tools/medical.png",
    image: "assets/stories/cari-heart-ct.jpg",
    title_en: "Your heart scan says “all clear”. AI can now see what doctors couldn’t",
    title_he: "הסריקה אומרת שהלב בסדר. עכשיו AI רואה את מה שהרופאים לא ראו",
    text_en: "NICE approved an AI tool called CaRi‑Heart for the NHS in England. It can warn about a heart attack up to 10 years before it happens.",
    text_he: "NICE אישר כלי AI בשם CaRi‑Heart לשימוש ב NHS באנגליה. הכלי יכול להזהיר מהתקף לב עד 10 שנים לפני שהוא קורה.",
    do_en: ["It looks at the same heart scan, no extra scan needed", "People at high risk can get medicine or lifestyle help early", "Only for people sent for a heart CT scan"],
    do_he: ["בודק את אותה סריקת לב, בלי סריקה נוספת", "מי שבסיכון גבוה יכול לקבל תרופות או עזרה בזמן", "רק למי שנשלח לסריקת CT של הלב"],
    do_title_en: "Good to know",
    do_title_he: "חשוב לדעת",
    full_en: [
      "Many people have a heart attack without any warning. Even a heart scan that looks fine doesn’t always show the danger.",
      "On 2 December, NICE (the body that decides which treatments the NHS uses) approved an AI tool called CaRi‑Heart for use on the NHS in England. It can warn about a heart attack up to 10 years before it happens.",
      {h: "How it works"},
      {list: [
        "About 300,000 people in England have a heart CT scan every year because of chest pain.",
        "In about 80% of them, the scan shows no blocked arteries, and many are sent home.",
        "But some of these people still go on to have a heart attack.",
        "CaRi‑Heart looks at the same scan and finds hidden inflammation around the heart arteries, an early warning sign.",
        "No extra scan is needed."
      ]},
      {h: "What it can change"},
      {list: [
        "People found at high risk can get medicine (like statins) or help to change their lifestyle, early.",
        "In an NHS trial of over 1,600 people, about half got new medicine or a higher dose after the check.",
        "According to the Oxford team who built it, it may prevent 1 in 8 heart deaths among people who have the scan."
      ]},
      {h: "Good to know"},
      {list: [
        "It’s only for people who are sent for a heart CT scan, not a general check for everyone.",
        "The numbers on lives saved are a forecast by the team, not yet proven.",
        "NICE will keep checking how well it works in real life."
      ]},
      "The tool was developed at the University of Oxford over 15 years, with support from the British Heart Foundation.",
      {h: "What it means for us"},
      "AI is not only for business and phones. It is starting to save lives, by seeing things in a scan that the human eye can’t see."
    ],
    full_he: [
      "הרבה אנשים עוברים התקף לב בלי שום אזהרה. אפילו סריקת לב שנראית תקינה לא תמיד מראה את הסכנה.",
      "ב 2 בדצמבר, NICE (הגוף שמחליט באילו טיפולים ה NHS משתמש) אישר כלי AI בשם CaRi‑Heart לשימוש ב NHS באנגליה. הכלי יכול להזהיר מהתקף לב עד 10 שנים לפני שהוא קורה.",
      {h: "איך זה עובד"},
      {list: [
        "כ 300,000 איש באנגליה עוברים כל שנה סריקת CT של הלב בגלל כאבים בחזה.",
        "אצל כ 80% מהם הסריקה לא מראה עורקים חסומים, ורבים נשלחים הביתה.",
        "אבל חלק מהאנשים האלה בכל זאת עוברים אחר כך התקף לב.",
        "CaRi‑Heart בודק את אותה סריקה ומוצא דלקת נסתרת סביב עורקי הלב, סימן אזהרה מוקדם.",
        "לא צריך סריקה נוספת."
      ]},
      {h: "מה זה יכול לשנות"},
      {list: [
        "מי שנמצא בסיכון גבוה יכול לקבל תרופות (כמו סטטינים) או עזרה לשנות את אורח החיים, בזמן.",
        "בניסוי של ה NHS עם יותר מ 1,600 איש, כחצי קיבלו תרופה חדשה או מינון גבוה יותר אחרי הבדיקה.",
        "לפי הצוות מאוקספורד שפיתח אותו, הכלי עשוי למנוע 1 מכל 8 מקרי מוות מהלב אצל מי שעובר את הסריקה."
      ]},
      {h: "טוב לדעת"},
      {list: [
        "הכלי מיועד רק למי שנשלח לסריקת CT של הלב, הוא לא בדיקה כללית לכולם.",
        "המספרים על חיים שיינצלו הם תחזית של הצוות, ועדיין לא הוכחו.",
        "NICE תמשיך לבדוק כמה טוב הוא עובד בפועל."
      ]},
      "הכלי פותח באוניברסיטת אוקספורד במשך 15 שנה, בתמיכת קרן הלב הבריטית.",
      {h: "מה זה אומר לנו"},
      "AI הוא לא רק לעסקים ולטלפונים. הוא מתחיל להציל חיים, כי הוא רואה בסריקה דברים שהעין האנושית לא רואה."
    ],
    links: [
      {url: "https://www.bhf.org.uk/what-we-do/news-from-the-bhf/news-archive/2026/december/ai-technology-that-predicts-heart-attacks-approved-for-nhs-use", en: "Read on the British Heart Foundation", he: "לקריאה בקרן הלב הבריטית"},
      {url: "https://ox.ac.uk/news/2026-12-02-ai-technology-that-predicts-heart-attack-risk-approved-for-nhs-use", en: "University of Oxford", he: "אוניברסיטת אוקספורד"}
    ]
  },
  {
    id: "universal-credit-ai-checks", date: "2026-11-19", tag: "AI in government",
    icon: "assets/tools/claim-check.png",
    image: "assets/stories/universal-credit-ai-checks.jpg",
    title_en: "Is your Universal Credit next? AI now helps pick who gets checked",
    title_he: "האם ה UC שלכם הבא בתור? AI עוזר עכשיו לבחור את מי בודקים",
    text_en: "The DWP is running a “limited live test” of an AI model that helps decide which Universal Credit claims should be checked first.",
    text_he: "ה DWP מריץ \"ניסוי חי מוגבל\" של מודל AI, שעוזר להחליט אילו תביעות של Universal Credit לבדוק קודם.",
    do_en: ["A check usually starts with a message in your online journal", "Most checks end with no change", "Reply in time, normally within 14 days"],
    do_he: ["בדיקה מתחילה בדרך כלל בהודעה ביומן של ה Universal Credit", "רוב הבדיקות מסתיימות בלי שום שינוי", "לענות בזמן, בדרך כלל תוך 14 יום"],
    do_title_en: "If you get a check",
    do_title_he: "אם מגיעה אליכם בדיקה",
    full_en: [
      "Every year the DWP checks more than a million Universal Credit claims to make sure people are paid the right amount. Until now, staff and simple data checks chose which claims to look at.",
      "In a letter to Parliament made public in November, the DWP said it is running a “limited live test” of an AI model. The model helps decide which Universal Credit claims should be checked first.",
      {h: "What the AI does, and what it doesn’t"},
      {list: [
        "It puts claims in order, from the most likely to have a mistake to the least likely.",
        "It does not decide your payment, cut your money or close your claim. DWP staff make those decisions.",
        "The DWP has not published how the model chooses."
      ]},
      {h: "The numbers"},
      {list: [
        "More than a million claims are checked every year, by about 6,000 staff.",
        "About one check in five finds a mistake. Some of those mistakes mean the person was paid too little.",
        "The DWP says these checks have saved about £1.7 billion."
      ]},
      {h: "Not everyone is happy"},
      "Researchers and charities say it is hard to know if the model is fair, because the rules are kept secret.",
      {h: "What it means for us"},
      "A check usually starts with a message in your Universal Credit online journal asking for bank statements. Most checks end with no change. Reply in time (normally 14 days), or write in your journal before the deadline if you need more time.",
      {h: "My take"},
      "If AI has reached even Universal Credit, a big and careful government office, it is reaching everywhere. It’s like the switch from paper forms to online forms: at first only a few used them, and in the end nobody had a choice. AI isn’t coming one day. It’s already here."
    ],
    full_he: [
      "כל שנה ה DWP בודק יותר ממיליון תביעות של Universal Credit, כדי לוודא שכל אחד מקבל את הסכום הנכון. עד עכשיו עובדים ובדיקות נתונים פשוטות בחרו את מי לבדוק.",
      "במכתב לפרלמנט שפורסם בנובמבר, ה DWP גילה שהוא מריץ \"ניסוי חי מוגבל\" של מודל AI. המודל עוזר להחליט אילו תביעות לבדוק קודם.",
      {h: "מה ה AI עושה, ומה לא"},
      {list: [
        "מסדר את התביעות לפי הסיכוי שיש בהן טעות.",
        "לא מחליט על התשלום, לא מוריד כסף ולא סוגר תביעה. את זה עושים עובדי ה DWP.",
        "ה DWP לא פרסם לפי מה המודל בוחר."
      ]},
      {h: "המספרים"},
      {list: [
        "יותר ממיליון תביעות נבדקות בשנה, על ידי כ 6,000 עובדים.",
        "בערך בדיקה אחת מכל חמש מוצאת טעות, ולפעמים מתברר שהאדם קיבל פחות ממה שמגיע לו.",
        "לפי ה DWP, הבדיקות חסכו כבר כ 1.7 מיליארד ליש\"ט."
      ]},
      {h: "לא כולם מרוצים"},
      "חוקרים וארגוני צדקה אומרים שקשה לדעת אם המודל הוגן כשהכללים שלו סודיים.",
      {h: "מה זה אומר לנו"},
      "בדיקה מתחילה בדרך כלל בהודעה ביומן (journal) של ה Universal Credit, עם בקשה לדפי בנק. רוב הבדיקות מסתיימות בלי שום שינוי. חשוב לענות בזמן (בדרך כלל תוך 14 יום), ואם צריך עוד זמן, לכתוב את זה ביומן לפני שהמועד עובר.",
      {h: "דעתי"},
      "אם ה AI הגיע אפילו ל Universal Credit, משרד ממשלתי גדול וזהיר, הוא מגיע לכל מקום. זה כמו המעבר מטפסים בנייר לטפסים באינטרנט: בהתחלה רק מעטים השתמשו, ובסוף לא היתה ברירה. ה AI לא \"יגיע מתישהו\". הוא כבר כאן."
    ],
    links: [
      {url: "https://www.publictechnology.net/2026/11/19/society-and-welfare/dwp-reveals-trials-of-ai-in-universal-credit-claim-reviews/", en: "Read on PublicTechnology", he: "לקריאה ב PublicTechnology"}
    ]
  },
  {
    id: "post-quantum-encryption", date: "2026-12-02", tag: "Security",
    icon: "assets/tools/lock.png",
    image: "assets/stories/post-quantum-encryption.jpg",
    title_en: "Someone may be saving your private data now, to open it in a few years",
    title_he: "מישהו אולי שומר עכשיו את המידע הפרטי שלכם, כדי לפתוח אותו בעוד כמה שנים",
    text_en: "8 of the biggest tech companies signed a rare joint statement asking everyone to move as fast as possible to new, stronger digital locks.",
    text_he: "8 מחברות הטכנולוגיה הגדולות בעולם חתמו על הצהרה משותפת נדירה, וביקשו מכולם לעבור כמה שיותר מהר למנעולים דיגיטליים חדשים וחזקים יותר.",
    do_en: ["Use well known services that get regular security updates", "Keep your computers and phones updated", "Ask your IT provider if they have a plan for the new encryption"],
    do_he: ["להשתמש בשירותים מוכרים שמקבלים עדכוני אבטחה קבועים", "לעדכן את המחשבים והטלפונים", "לשאול את איש המחשבים אם יש לו תוכנית להצפנה החדשה"],
    do_title_en: "What to do",
    do_title_he: "מה לעשות",
    full_en: [
      "Everything we send online, from bank details to emails, is protected by digital “locks” called encryption. Today these locks are very strong. But the big tech companies say it’s time to change them, before it’s too late.",
      "On 2 December, 8 of the biggest tech companies (Google, Apple, Microsoft, Amazon, Anthropic, OpenAI, Cloudflare and Oracle) signed a rare joint statement. They asked everyone to move as fast as possible to new, stronger locks, called post quantum encryption.",
      {h: "Why now?"},
      {list: [
        "The US government (the NSA and other agencies) warned the same day that AI models have solved maths problems that people couldn’t solve for years.",
        "On 30 November, Anthropic published research, found with Claude, showing a way in theory to attack even the new locks. Anthropic and experts say it’s not a real danger today.",
        "In the future, very strong computers (quantum computers) may be able to open today’s locks."
      ]},
      {h: "The trick to watch out for"},
      {list: [
        "Hackers can copy and save locked data now, and wait until they can open it later.",
        "This is called “steal now, open later”.",
        "Data that stays important for years, like customer files and contracts, is most at risk."
      ]},
      {h: "Good to know"},
      {list: [
        "The US government says there is no immediate danger, and today’s locks still work.",
        "Most of the change happens behind the scenes, in browsers, banks, cloud services and email. Cloudflare says more than two thirds of human traffic on its network is already protected."
      ]},
      {h: "What it means for us"},
      "No need to panic or change systems tomorrow morning. Make sure your business uses well known services that get regular security updates, keep your computers and phones updated, and ask your IT provider if they have a plan for the new encryption."
    ],
    full_he: [
      "כל מה שאנחנו שולחים ברשת, מפרטי בנק ועד מיילים, מוגן ב\"מנעולים\" דיגיטליים שנקראים הצפנה. היום המנעולים האלה חזקים מאוד. אבל חברות הטכנולוגיה הגדולות אומרות שהגיע הזמן להחליף אותם, לפני שיהיה מאוחר מדי.",
      "ב 2 בדצמבר, 8 מחברות הטכנולוגיה הגדולות בעולם (גוגל, אפל, מיקרוסופט, אמזון, Anthropic, OpenAI, Cloudflare ו Oracle) חתמו על הצהרה משותפת נדירה. הן ביקשו מכולם לעבור כמה שיותר מהר למנעולים חדשים וחזקים יותר, שנקראים הצפנה פוסט קוונטית.",
      {h: "למה עכשיו?"},
      {list: [
        "ממשלת ארה\"ב (ה NSA וסוכנויות נוספות) הזהירה באותו יום שמודלים של AI פתרו בעיות מתמטיות שבני אדם לא הצליחו לפתור במשך שנים.",
        "ב 30 בנובמבר Anthropic פרסמה מחקר, שנעשה עם Claude, שמראה דרך תיאורטית לתקוף אפילו את המנעולים החדשים. Anthropic ומומחים אומרים שזו לא סכנה אמיתית היום.",
        "בעתיד, מחשבים חזקים מאוד (מחשבים קוונטיים) אולי יוכלו לפתוח את המנעולים של היום."
      ]},
      {h: "השיטה שצריך להכיר"},
      {list: [
        "האקרים יכולים להעתיק ולשמור מידע נעול כבר עכשיו, ולחכות עד שיוכלו לפתוח אותו.",
        "קוראים לזה \"גנוב עכשיו, פתח אחר כך\".",
        "מידע שנשאר חשוב שנים, כמו תיקי לקוחות וחוזים, נמצא בסיכון הכי גדול."
      ]},
      {h: "טוב לדעת"},
      {list: [
        "ממשלת ארה\"ב אומרת שאין סכנה מיידית, והמנעולים של היום עדיין עובדים.",
        "רוב השינוי קורה מאחורי הקלעים, בדפדפנים, בבנקים, בשירותי הענן ובמייל. Cloudflare אומרת שיותר משני שליש מהתנועה של בני אדם ברשת שלה כבר מוגנים."
      ]},
      {h: "מה זה אומר לנו"},
      "אין סיבה להיכנס ללחץ או להחליף מערכות מחר בבוקר. תוודאו שהעסק משתמש בשירותים מוכרים שמקבלים עדכוני אבטחה קבועים, תעדכנו את המחשבים והטלפונים, ותשאלו את איש המחשבים שלכם אם יש לו תוכנית להצפנה החדשה."
    ],
    links: [
      {url: "https://officechai.com/ai/anthropic-openai-google-microsoft-apple-amazon-cloudflare-and-oracle-back-us-government-call-to-accelerate-post-quantum-cryptography-migration/", en: "Read on OfficeChai", he: "לקריאה ב OfficeChai"}
    ]
  },
  {
    id: "dwp-cyber-attack-ai", date: "2026-11-30", tag: "Security",
    icon: "assets/tools/cyber-alert.png",
    image: "assets/stories/dwp-disruption.jpg",
    clip: "assets/stories/dwp-disruption.mp4",
    title_en: "Universal Credit hit by a cyber attack. The Prime Minister says AI helped do it",
    title_he: "מתקפת סייבר על Universal Credit. ראש הממשלה: AI עזר לבצע אותה",
    text_en: "The DWP took Universal Credit and other online services offline after a cyber attack, and the Prime Minister says AI tools were likely used.",
    text_he: "ה DWP הוריד את Universal Credit ושירותים נוספים מהאינטרנט אחרי מתקפת סייבר, וראש הממשלה אומר שכנראה השתמשו בה בכלי AI.",
    do_en: ["Payments already set up are still paid as normal", "The DWP never asks for bank details or for you to click a link", "Go straight to GOV.UK instead"],
    do_he: ["תשלומים שכבר מוגדרים ממשיכים כרגיל", "ה DWP אף פעם לא מבקש פרטי בנק או ללחוץ על קישור", "נכנסים ישר ל GOV.UK"],
    do_title_en: "Good to know",
    do_title_he: "חשוב לדעת",
    full_en: [
      "If you tried to log in to Universal Credit in the last few days, you may have seen that it wasn’t working. Now we know why: a cyber attack, and the Prime Minister says AI tools were likely used.",
      {h: "What happened to Universal Credit"},
      {list: [
        "On Thursday evening, 26 November, the Department for Work and Pensions (DWP) took its online services offline, as a precaution after a cyber attack.",
        "Universal Credit, State Pension, PIP and Tell Us Once could not be used online.",
        "Payments that were already set up are still being paid as normal.",
        "The phone lines got very busy: on Monday morning, 9,500 people were waiting in the Universal Credit queue. By the afternoon it was down to 470.",
        "The online services are still closed, and there is no date yet for when they come back. The DWP says it will only open them again when it is safe."
      ]},
      {h: "What the Prime Minister said"},
      "On Monday 30 November, Prime Minister Andy Burnham told a committee of MPs:",
      {list: [
        "The “speed and nature” of the attack show it was likely “enabled using AI tools”.",
        "“We were prepared for this scenario.”",
        "There is no evidence personal data was taken.",
        "In November alone, more AI cyber attacks were reported than in the 6 months before.",
        "He warned AI is at a “tipping point” and could soon move faster than people can control it."
      ]},
      "Not everyone agrees: opposition leader Kemi Badenoch said the attack “was done by humans”, and the bigger danger is bad people using AI, not AI itself.",
      {h: "How Anthropic responded"},
      "On Shabbos, the Prime Minister spoke with Dario Amodei, the head of Anthropic (the company behind Claude). After the speech, Amodei wrote:",
      {list: [
        "“The Prime Minister is right that humans must remain in control of AI.”",
        "“No single company or country can tackle this challenge alone.”"
      ]},
      "On the same day, Anthropic said it is delaying work on its next big model by at least 6 weeks, until January, to make it safer.",
      {h: "What happens next"},
      {list: [
        "An urgent inquiry into the DWP attack, and a check of cyber protection in every government department.",
        "A new National Cyber Action Plan on 9 December.",
        "£500m more for AI testing and cyber protection for schools, hospitals and councils.",
        "Next year the UK leads the G20, and wants world leaders to sign a “Manchester Compact” on AI safety."
      ]},
      {h: "What it means for us"},
      "Until now, the warnings that AI can be dangerous came mostly from scientists and experts. Now the Prime Minister himself is saying it, and one of the biggest AI companies agrees. This is no longer only a story about the future. It already hit a service that millions of people here use every day.",
      "And one practical thing: be careful with any message about your benefits or pension. The DWP never asks for bank details or asks you to click a link in a message. Go straight to GOV.UK instead."
    ],
    full_he: [
      "אם ניסיתם להיכנס ל Universal Credit בימים האחרונים, אולי ראיתם שזה לא עובד. עכשיו יודעים למה: מתקפת סייבר, וראש הממשלה אומר שכנראה השתמשו בה בכלי AI.",
      {h: "מה קרה ל Universal Credit"},
      {list: [
        "ביום חמישי בערב, 26 בנובמבר, משרד העבודה והפנסיות (DWP) הוריד את השירותים שלו מהאינטרנט, כאמצעי זהירות אחרי מתקפת סייבר.",
        "אי אפשר היה להשתמש אונליין ב Universal Credit, בפנסיה הממלכתית, ב PIP וב Tell Us Once.",
        "תשלומים שכבר מוגדרים ממשיכים להיות משולמים כרגיל.",
        "הטלפונים היו עמוסים מאוד: ביום שני בבוקר חיכו 9,500 איש בתור של Universal Credit. אחר הצהריים זה ירד ל 470.",
        "השירותים האונליין עדיין סגורים, ואין עדיין תאריך חזרה. ה DWP אומר שיפתח אותם רק כשזה יהיה בטוח."
      ]},
      {h: "מה אמר ראש הממשלה"},
      "ביום שני, 30 בנובמבר, ראש הממשלה אנדי ברנהאם אמר מול ועדה של חברי פרלמנט:",
      {list: [
        "\"המהירות והאופי\" של המתקפה מראים שהיא כנראה \"התאפשרה בעזרת כלי AI\".",
        "\"היינו מוכנים לתרחיש הזה.\"",
        "אין עדות שמידע אישי נלקח.",
        "בנובמבר לבד דווחו יותר מתקפות סייבר בעזרת AI מאשר בששת החודשים שלפני.",
        "הוא הזהיר שה AI נמצא ב\"נקודת מפנה\", ובקרוב עלול להתקדם מהר יותר ממה שבני אדם יכולים לשלוט בו."
      ]},
      "לא כולם מסכימים: ראשת האופוזיציה קמי באדנוק אמרה שבני אדם ביצעו את המתקפה, ושהסכנה הגדולה יותר היא אנשים רעים שמשתמשים ב AI, לא ה AI עצמו.",
      {h: "איך הגיבה Anthropic"},
      "בשבת ראש הממשלה דיבר עם דריו אמודי, ראש Anthropic (החברה שמאחורי Claude). אחרי הנאום אמודי כתב:",
      {list: [
        "\"ראש הממשלה צודק שבני אדם חייבים להישאר בשליטה על ה AI.\"",
        "\"אף חברה ואף מדינה לא יכולות להתמודד עם האתגר הזה לבד.\""
      ]},
      "באותו יום Anthropic הודיעה שהיא דוחה את העבודה על המודל הגדול הבא שלה בלפחות 6 שבועות, עד ינואר, כדי להפוך אותו לבטוח יותר.",
      {h: "מה הלאה"},
      {list: [
        "חקירה דחופה של המתקפה על ה DWP, ובדיקה של הגנת הסייבר בכל משרדי הממשלה.",
        "תוכנית סייבר לאומית חדשה ב 9 בדצמבר.",
        "עוד 500 מיליון ליש\"ט לבדיקות AI ולהגנת סייבר על בתי ספר, בתי חולים ורשויות.",
        "בשנה הבאה בריטניה עומדת בראש ה G20, ורוצה שמנהיגי העולם יחתמו על \"Manchester Compact\" לבטיחות AI."
      ]},
      {h: "מה זה אומר לנו"},
      "עד עכשיו, את האזהרות שה AI יכול להיות מסוכן שמענו בעיקר ממדענים ומומחים. עכשיו ראש הממשלה בעצמו אומר את זה, ואחת מחברות ה AI הגדולות מסכימה איתו. זה כבר לא סיפור על העתיד. זה כבר פגע בשירות שמיליוני אנשים כאן משתמשים בו כל יום.",
      "ועוד דבר מעשי: היזהרו מכל הודעה על הקצבה או הפנסיה שלכם. ה DWP אף פעם לא מבקש פרטי בנק ולא מבקש ללחוץ על קישור בהודעה. היכנסו ישר ל GOV.UK."
    ],
    links: [
      {url: "https://www.gov.uk/government/news/prime-minister-andy-burnham-we-need-to-draw-a-line-in-the-sand-humans-must-remain-in-control-of-ai", en: "Read on GOV.UK", he: "לקריאה ב GOV.UK"}
    ]
  },
  {
    id: "cloudflare-search-for-agents", date: "2026-11-25", tag: "AI agents",
    icon: "assets/tools/agent-search.png",
    image: "assets/stories/cloudflare-search-agents.jpg",
    title_en: "AI agents are already shopping for your customers. Can they find you?",
    title_he: "סוכני AI כבר קונים בשביל הלקוחות שלכם. הם מוצאים אתכם?",
    text_en: "Cloudflare launched Search for Agents: one switch that turns your website into a search engine for AI agents.",
    text_he: "Cloudflare השיקה את Search for Agents: כפתור אחד שהופך את האתר שלכם למנוע חיפוש לסוכני AI.",
    do_en: ["Turn it on in your Cloudflare dashboard", "Available on all plans, including free", "Check the usage limits and prices first"],
    do_he: ["מדליקים את זה בלוח הבקרה של Cloudflare", "זמין בכל המסלולים, כולל החינמי", "בודקים קודם את מגבלות השימוש והמחירים"],
    full_en: [
      "More and more people ask an AI agent to find a product or a service for them. The agent goes to websites, searches, and comes back with an answer. If it can’t find what it needs on your site, it moves on to the next one.",
      "On 25 November, Cloudflare launched Search for Agents: one switch that turns your website into a search engine for AI agents.",
      {h: "How it works"},
      {list: [
        "You turn it on in your Cloudflare dashboard.",
        "Cloudflare reads all the content on your site and builds a search for it.",
        "AI agents can search your site directly, through your own web address.",
        "They get the real content from your site, not a made up answer."
      ]},
      {h: "Who can use it"},
      {list: [
        "Available now for all Cloudflare customers, including the free plan.",
        "The free plan has usage limits.",
        "Already on Cloudflare? It’s a few clicks.",
        "Not on Cloudflare? You can connect your domain to Cloudflare without moving your website hosting."
      ]},
      {h: "Good to know"},
      "Before you switch it on, check the usage limits and prices, so you don’t get a surprise bill. Billing for usage starts on 1 December.",
      "On the free plan, Cloudflare reads up to 500 pages a day, so a big site can take a few days to be ready.",
      {h: "What it means for us"},
      "Soon it won’t be enough that people can find your website on Google. AI agents need to find you too."
    ],
    full_he: [
      "יותר ויותר אנשים מבקשים מסוכן AI למצוא להם מוצר או שירות. הסוכן נכנס לאתרים, מחפש, וחוזר עם תשובה. אם הוא לא מוצא באתר שלכם מה שהוא צריך, הוא עובר לאתר הבא.",
      "ב 25 בנובמבר השיקה Cloudflare את Search for Agents: כפתור אחד שהופך את האתר שלכם למנוע חיפוש לסוכני AI.",
      {h: "איך זה עובד"},
      {list: [
        "מדליקים את זה בלוח הבקרה של Cloudflare.",
        "Cloudflare קוראת את כל התוכן באתר ובונה לו מנוע חיפוש.",
        "סוכני AI יכולים לחפש באתר שלכם ישירות, דרך הכתובת שלכם.",
        "הם מקבלים את התוכן האמיתי מהאתר, לא תשובה מומצאת."
      ]},
      {h: "מי יכול להשתמש"},
      {list: [
        "זמין עכשיו לכל לקוחות Cloudflare, כולל המסלול החינמי.",
        "במסלול החינמי יש מגבלות שימוש.",
        "האתר כבר מחובר ל Cloudflare? כמה לחיצות.",
        "לא מחובר? אפשר לחבר את הדומיין ל Cloudflare בלי להעביר את אחסון האתר."
      ]},
      {h: "טוב לדעת"},
      "לפני שמדליקים, שווה להציץ במגבלות השימוש ובמחירים, כדי שלא תהיה הפתעה בחשבון. החיוב על השימוש מתחיל ב 1 בדצמבר.",
      "במסלול החינמי Cloudflare קוראת עד 500 עמודים ביום, אז באתר גדול זה יכול לקחת כמה ימים עד שהכל מוכן.",
      {h: "מה זה אומר לנו"},
      "בקרוב כבר לא יספיק שימצאו את האתר שלכם בגוגל. גם סוכני AI צריכים למצוא אתכם."
    ],
    links: [
      {url: "https://developers.cloudflare.com/changelog/post/2026-11-25-search-for-agents/", en: "Read more", he: "לקריאה נוספת"},
      {url: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/", en: "Try it", he: "לנסות בעצמכם"}
    ]
  },
  {
    id: "ai-adverts-trust", date: "2026-11-26", tag: "Marketing",
    icon: "assets/tools/ad-image.png",
    image: "assets/stories/ai-adverts-trust.jpg",
    title_en: "Made your advert with AI? Your customers might trust you less",
    title_he: "עשיתם את המודעה עם AI? ייתכן שהלקוחות סומכים עליכם פחות",
    text_en: "AI can make a beautiful product picture in seconds, for free. But new research shows customers are noticing, and they don’t like it.",
    text_he: "AI יכול ליצור תמונת מוצר יפה בשניות, בחינם. אבל מחקר חדש מראה שהלקוחות שמים לב, וזה לא מוצא חן בעיניהם.",
    do_en: ["Use AI behind the scenes: emails, planning, text, ideas", "Use real photos for what you sell", "Never let a picture mislead about how the product really looks"],
    do_he: ["AI לעבודה מאחורי הקלעים: מיילים, תכנון, טקסטים, רעיונות", "תמונות אמיתיות למה שאתם מוכרים", "תמונה אף פעם לא צריכה להטעות לגבי איך המוצר באמת נראה"],
    do_title_en: "The simple rule",
    do_title_he: "הכלל הפשוט",
    full_en: [
      "AI can make a beautiful product picture in seconds, for free. So many small businesses stopped paying for photos. But new research shows customers are noticing, and they don’t like it.",
      {h: "What the surveys found"},
      {list: [
        "1 in 5 British shoppers say they would not trust a product picture made by AI.",
        "55% trust an online shop less when the product photos look AI made or heavily edited.",
        "31% trust a brand less when they can see its marketing was made by AI."
      ]},
      "In Manchester, market traders even had to defend their AI posters after customers called for a boycott online.",
      {h: "Good to know"},
      "In the UK, you don’t have to say that you used AI in an advert. But the advert must not mislead people about what the product really looks like, however the picture was made.",
      {h: "The simple rule"},
      {list: [
        "Use AI for the work behind the scenes: emails, planning, writing text, ideas.",
        "Use real photos for what you sell: a product photo is a promise to the customer. If it looks fake, they start to wonder what else isn’t real."
      ]},
      {h: "What it means for us"},
      "AI saves time and money. But when it comes to showing your product, the real thing still wins."
    ],
    full_he: [
      "AI יכול ליצור תמונת מוצר יפה בשניות, בחינם. לכן הרבה עסקים קטנים הפסיקו לשלם על צילום. אבל מחקר חדש מראה שהלקוחות שמים לב, וזה לא מוצא חן בעיניהם.",
      {h: "מה הסקרים מצאו"},
      {list: [
        "אחד מכל חמישה קונים בבריטניה אומר שהוא לא היה סומך על תמונת מוצר שנעשתה ב AI.",
        "55% סומכים פחות על חנות אונליין כשתמונות המוצרים נראות כמו AI או ערוכות מאוד.",
        "31% סומכים פחות על מותג כשרואים שהשיווק שלו נעשה ב AI."
      ]},
      "במנצ'סטר, סוחרים בשוק אפילו נאלצו להגן על הפוסטרים שעשו ב AI, אחרי שלקוחות קראו להחרים אותם ברשת.",
      {h: "חשוב לדעת"},
      "בבריטניה לא חייבים לציין שהשתמשתם ב AI בפרסומת. אבל הפרסומת לא יכולה להטעות לגבי איך המוצר באמת נראה, לא משנה איך התמונה נעשתה.",
      {h: "הכלל הפשוט"},
      {list: [
        "AI לעבודה מאחורי הקלעים: מיילים, תכנון, כתיבת טקסטים, רעיונות.",
        "תמונות אמיתיות למה שאתם מוכרים: תמונת מוצר היא הבטחה ללקוח. אם היא נראית מזויפת, הוא מתחיל לתהות מה עוד לא אמיתי."
      ]},
      {h: "מה זה אומר לנו"},
      "AI חוסך זמן וכסף. אבל כשמדובר בלהראות את המוצר שלכם, הדבר האמיתי עדיין מנצח."
    ],
    links: [
      {url: "https://retailtimes.co.uk/shoppers-turn-against-ai-adverts-as-small-firms-count-the-cost/", en: "Read on Retail Times", he: "לקריאה ב Retail Times"}
    ]
  },
  {
    id: "nhs-edith-ai-screening", date: "2026-11-23", tag: "Health",
    icon: "assets/tools/medical.png",
    image: "assets/stories/nhs-ai-screening.jpg",
    title_en: "Can AI help catch cancer earlier? The NHS is testing it on 700,000 women",
    title_he: "האם AI יכול לעזור לגלות סרטן מוקדם יותר? ה NHS בודק את זה על 700,000 נשים",
    text_en: "The first women in Cambridgeshire joined EDITH, the NHS’s biggest ever AI screening trial, with nearly 700,000 women at about 30 centres across the UK.",
    text_he: "הנשים הראשונות בקיימברידג'שייר הצטרפו ל EDITH, ניסוי ה AI הגדול ביותר של ה NHS בבדיקות סקר, עם כמעט 700,000 נשים בכ 30 מרכזים בכל בריטניה.",
    do_en: ["AI does not decide on its own, a doctor always checks", "The screening appointment itself doesn’t change", "Women can choose not to take part"],
    do_he: ["ה AI לא מחליט לבד, רופא תמיד בודק", "הבדיקה עצמה לא משתנה", "נשים יכולות לבחור לא להשתתף"],
    do_title_en: "Important",
    do_title_he: "חשוב לדעת",
    full_en: [
      "Every year in the UK, about 2.1 million women go for a routine cancer screening. Each X-ray is usually checked by two specialists, and there aren’t enough of them. Now the NHS wants to see if AI can help.",
      "On 23 November, the first women in Cambridgeshire joined EDITH, the NHS’s biggest ever AI screening trial. It will include nearly 700,000 women at about 30 screening centres across the UK.",
      {h: "The trial tests two ways AI can help"},
      {list: [
        "A second pair of eyes: after the doctor checks the X-ray, the AI looks for anything the doctor might have missed.",
        "First look: the AI checks the X-rays first and flags which ones need a closer look."
      ]},
      {h: "Important"},
      {list: [
        "AI does not decide on its own. Every X-ray is still checked by at least one doctor, and doctors make the final decision.",
        "The screening appointment itself doesn’t change. The AI only looks at the images afterwards.",
        "Women can choose not to take part."
      ]},
      {h: "Why there’s hope"},
      "A large study in Sweden with over 105,000 women found that AI-assisted screening found more cancers and cut the doctors’ workload by almost half.",
      {h: "What it means for us"},
      "This is AI at its best. Not replacing doctors, but helping them catch more, sooner."
    ],
    full_he: [
      "בכל שנה בבריטניה, כ 2.1 מיליון נשים עוברות בדיקת סקר שגרתית לגילוי סרטן. כל צילום רנטגן נבדק בדרך כלל על ידי שני מומחים, ואין מספיק כאלה. עכשיו ה NHS רוצה לבדוק אם AI יכול לעזור.",
      "ב 23 בנובמבר הצטרפו הנשים הראשונות בקיימברידג'שייר ל EDITH, ניסוי ה AI הגדול ביותר של ה NHS בבדיקות סקר. הוא יכלול כמעט 700,000 נשים בכ 30 מרכזי בדיקה בכל בריטניה.",
      {h: "הניסוי בודק שתי דרכים שבהן AI יכול לעזור"},
      {list: [
        "זוג עיניים נוסף: אחרי שהרופא בודק את הצילום, ה AI מחפש משהו שהרופא אולי פספס.",
        "מבט ראשון: ה AI בודק את הצילומים קודם, ומסמן אילו צריכים בדיקה מעמיקה יותר."
      ]},
      {h: "חשוב לדעת"},
      {list: [
        "ה AI לא מחליט לבד. כל צילום עדיין נבדק על ידי לפחות רופא אחד, והרופאים מקבלים את ההחלטה הסופית.",
        "הבדיקה עצמה לא משתנה. ה AI מסתכל רק על הצילומים אחר כך.",
        "נשים יכולות לבחור לא להשתתף."
      ]},
      {h: "למה יש תקווה"},
      "מחקר גדול בשוודיה, עם יותר מ 105,000 נשים, מצא שבדיקה בעזרת AI גילתה יותר מקרי סרטן, והפחיתה את העבודה של הרופאים כמעט בחצי.",
      {h: "מה זה אומר לנו"},
      "זה AI במיטבו. לא מחליף רופאים, אלא עוזר להם לגלות יותר, ומוקדם יותר."
    ],
    links: [
      {url: "https://www.england.nhs.uk/2026/11/first-women-join-world-leading-ai-assisted-nhs-breast-screening-trial/", en: "Read on NHS England", he: "לקריאה ב NHS England"},
      {url: "https://warwick.ac.uk/edith", en: "About the EDITH trial", he: "על ניסוי EDITH"}
    ]
  },
  {
    id: "uk-banks-block-ai-agents", date: "2026-11-09", tag: "AI agents",
    icon: "assets/tools/bank-block.png",
    image: "assets/stories/uk-banks-ai-agents.jpg",
    title_en: "Your bank doesn’t trust AI agents. HSBC, Barclays, Lloyds, NatWest and Nationwide are locking them out",
    title_he: "הבנק שלך לא סומך על סוכני AI. HSBC, Barclays, Lloyds, NatWest ו Nationwide נועלים להם את הדלת",
    text_en: "AI agents can now shop, pay bills and move money for you. Britain’s biggest banks are saying: not in our accounts.",
    text_he: "סוכני AI יכולים היום לקנות, לשלם חשבונות ולהעביר כסף בשבילך. הבנקים הגדולים בבריטניה אומרים: לא בחשבונות שלנו.",
    do_en: ["AI that helps you understand your money is coming fast", "AI that moves your money will take longer", "Never give an AI tool your bank password"],
    do_he: ["AI שעוזר להבין את הכסף שלך מגיע מהר", "AI שמזיז את הכסף שלך ייקח יותר זמן", "אף פעם לא נותנים לכלי AI את הסיסמה לבנק"],
    do_title_en: "What it means for you",
    do_title_he: "מה זה אומר לך",
    full_en: [
      "AI agents can now shop, pay bills and move money for you. Britain’s biggest banks are saying: not in our accounts.",
      "According to The Telegraph, HSBC, Barclays, Lloyds, NatWest and Nationwide have moved to block AI agents from customer accounts. Some have banned agents from making payments without the customer being directly involved.",
      {h: "Why?"},
      {list: [
        "Who pays if it goes wrong? If an AI bot makes a mistake with your money, there’s no clear answer yet on who is responsible.",
        "Money moving too fast: McKinsey warns that AI advice could move up to £700 billion out of low interest accounts. If thousands of agents move money at the same moment, a bank could lose a lot very fast."
      ]},
      {h: "Good to know"},
      {list: [
        "It’s a precaution. There’s no sign yet of AI agents getting into UK accounts.",
        "Big US banks like JP Morgan and Bank of America did the same.",
        "In the UK, most payments already need your face or fingerprint in the bank app, which slows agents down.",
        "AI tools that only read your account, like Claude’s Personal Finance, are a different story from tools that act.",
        "The FCA is working on rules for AI agents in finance."
      ]},
      {h: "What it means for us"},
      "AI that helps you understand your money is coming fast. AI that moves your money will take longer. And never give an AI tool your bank password."
    ],
    full_he: [
      "סוכני AI יכולים היום לקנות, לשלם חשבונות ולהעביר כסף בשבילך. הבנקים הגדולים בבריטניה אומרים: לא בחשבונות שלנו.",
      "לפי ה Telegraph, HSBC, Barclays, Lloyds, NatWest ו Nationwide פעלו כדי לחסום סוכני AI מחשבונות של לקוחות. חלקם אסרו על סוכנים לבצע תשלומים בלי שהלקוח מעורב ישירות.",
      {h: "למה?"},
      {list: [
        "מי משלם אם משהו משתבש? אם בוט AI עושה טעות עם הכסף שלך, עדיין אין תשובה ברורה מי אחראי.",
        "כסף שזז מהר מדי: McKinsey מזהירה שייעוץ של AI יכול להוציא עד 700 מיליארד ליש\"ט מחשבונות עם ריבית נמוכה. אם אלפי סוכנים מעבירים כסף באותו רגע, בנק יכול להפסיד הרבה מהר מאוד."
      ]},
      {h: "חשוב לדעת"},
      {list: [
        "זה צעד זהירות. אין עדיין סימן שסוכני AI נכנסו לחשבונות בבריטניה.",
        "בנקים גדולים בארה\"ב, כמו JP Morgan ו Bank of America, עשו אותו דבר.",
        "בבריטניה רוב התשלומים כבר דורשים פנים או טביעת אצבע באפליקציית הבנק, וזה מאט את הסוכנים.",
        "כלי AI שרק קוראים את החשבון, כמו Personal Finance של קלוד, הם סיפור אחר מכלים שעושים פעולות.",
        "ה FCA עובדת על כללים לסוכני AI בעולם הפיננסי."
      ]},
      {h: "מה זה אומר לנו"},
      "AI שעוזר להבין את הכסף שלך מגיע מהר. AI שמזיז את הכסף שלך ייקח יותר זמן. ואף פעם לא נותנים לכלי AI את הסיסמה לבנק."
    ],
    links: [
      {url: "https://www.resultsense.com/news/2026-11-09-uk-banks-block-ai-agents-customer-accounts/", en: "Read on Resultsense", he: "לקריאה ב Resultsense"}
    ]
  },
  {
    id: "find-skills", date: "2026-11-28", tag: "AI agents",
    icon: "assets/tools/skills-search.png",
    image: "assets/stories/find-skills.jpg",
    title_en: "The most installed AI skill in the world finds other skills for you. But be careful",
    title_he: "סקיל ה AI המותקן ביותר בעולם מוצא בשבילך סקילים אחרים. אבל תיזהרו",
    text_en: "find-skills is a free skill from Vercel Labs and number one on skills.sh. You tell it what you want to do, and it finds the right skill for your AI agent.",
    text_he: "find-skills הוא סקיל חינמי של Vercel Labs, ובמקום הראשון ב skills.sh. אומרים לו מה רוצים לעשות, והוא מוצא את הסקיל המתאים לסוכן ה AI שלכם.",
    do_en: ["Check the safety checks on the skill’s page", "Read the skill file. If you don’t understand why it asks for something, don’t install it", "Install for one project first, not your whole computer"],
    do_he: ["לבדוק את בדיקות האבטחה בעמוד של הסקיל", "לקרוא את קובץ הסקיל. אם לא מבינים למה הוא מבקש משהו, לא מתקינים", "להתקין קודם לפרויקט אחד, לא לכל המחשב"],
    do_title_en: "Before you say yes",
    do_title_he: "לפני שאומרים כן",
    full_en: [
      "A “skill” is a set of instructions that teaches an AI agent, like Claude Code, how to do a job. There are now over a million of them online. The hard part is finding the right one.",
      "That’s what find-skills does. It’s a free skill from Vercel Labs, and it’s number one on skills.sh with over 4 million installs. You tell it what you want to do, and it:",
      {list: [
        "Searches skills.sh for a matching skill.",
        "Prefers skills with more installs and from known companies.",
        "Shows you a few options: what each one does, how many installs, and who made it.",
        "Installs one only if you say yes."
      ]},
      "It works with Claude Code, Codex, Cursor and many other AI tools.",
      {h: "But here’s the catch"},
      "The skills.sh list is ranked by how many people installed a skill, not by how good or safe it is. Anyone can publish a skill.",
      {h: "Before you say yes, check"},
      {list: [
        "The safety checks on the skill’s page on skills.sh.",
        "The skill file itself. It’s plain text. If you don’t understand why it asks for something, don’t install it.",
        "Install for one project first, not for your whole computer."
      ]},
      {h: "What it means for us"},
      "Tools like this save a lot of time. But you’re still the one who decides what goes into your computer."
    ],
    full_he: [
      "\"סקיל\" הוא סט הוראות שמלמד סוכן AI, כמו Claude Code, איך לעשות עבודה מסוימת. יש היום יותר ממיליון כאלה ברשת. החלק הקשה הוא למצוא את הנכון.",
      "זה בדיוק מה ש find-skills עושה. זה סקיל חינמי של Vercel Labs, והוא במקום הראשון ב skills.sh עם יותר מ 4 מיליון התקנות. אומרים לו מה רוצים לעשות, והוא:",
      {list: [
        "מחפש ב skills.sh סקיל שמתאים.",
        "מעדיף סקילים עם יותר התקנות ומחברות מוכרות.",
        "מציג כמה אפשרויות: מה כל אחד עושה, כמה התקנות, ומי יצר אותו.",
        "מתקין רק אם אתם אומרים כן."
      ]},
      "הוא עובד עם Claude Code, Codex, Cursor והרבה כלי AI אחרים.",
      {h: "אבל יש מלכודת"},
      "הרשימה של skills.sh מדורגת לפי כמה אנשים התקינו סקיל, לא לפי כמה הוא טוב או בטוח. כל אחד יכול לפרסם סקיל.",
      {h: "לפני שאומרים כן, תבדקו"},
      {list: [
        "בדיקות האבטחה בעמוד של הסקיל ב skills.sh.",
        "את קובץ הסקיל עצמו. זה טקסט רגיל. אם אתם לא מבינים למה הוא מבקש משהו, אל תתקינו.",
        "להתקין קודם לפרויקט אחד, לא לכל המחשב."
      ]},
      {h: "מה זה אומר לנו"},
      "כלים כאלה חוסכים הרבה זמן. אבל אתם עדיין אלה שמחליטים מה נכנס למחשב שלכם."
    ],
    links: [
      {url: "https://skills.sh/", en: "skills.sh", he: "skills.sh"}
    ]
  },
  {
    id: "character-ai-chats-sale", date: "2026-11-25", tag: "Security",
    icon: "assets/tools/chat-privacy.png",
    image: "assets/stories/character-ai-chats.jpg",
    title_en: "What you tell a chatbot may not stay private: Character.AI’s chats are up for sale",
    title_he: "מה שאתה מספר לצ'טבוט לא תמיד נשאר פרטי: השיחות של Character.AI עומדות למכירה",
    text_en: "Character.AI is bankrupt, and its users’ chats, with their most personal thoughts and secrets, are set to be sold at an auction on 1 December.",
    text_he: "Character.AI פשטה את הרגל, והשיחות של המשתמשים, עם המחשבות והסודות הכי אישיים שלהם, אמורות להימכר במכרז ב 1 בדצמבר.",
    do_en: ["Remember your chats are stored on someone else’s computer", "If the company is sold or goes bust, your words can go with it", "Don’t share with AI what you wouldn’t want a stranger to read"],
    do_he: ["לזכור שהשיחות שלכם נשמרות על המחשב של מישהו אחר", "אם החברה נמכרת או קורסת, המילים שלכם יכולות ללכת איתה", "לא לשתף עם AI מה שלא הייתם רוצים שזר יקרא"],
    do_title_en: "Before you share",
    do_title_he: "לפני שמשתפים",
    full_en: [
      "Character.AI is an app where people chat with AI characters. Many of them shared their most personal thoughts, feelings and secrets. Now the company is bankrupt, and its users’ chats are going to be sold.",
      {h: "What’s happening"},
      {list: [
        "Character.AI went bankrupt in October.",
        "Everything it owns, including users’ chat histories, is set to be sold at an auction on 1 December.",
        "The chats would be sold together with users’ IP addresses, which can show roughly where they are.",
        "That’s more than 21 million US accounts, over 2.1 million of them children."
      ]},
      {h: "Why it’s worrying"},
      {list: [
        "Character.AI promised users it would never sell their personal information.",
        "The buyer wouldn’t have to keep that promise, wouldn’t have to delete chats if asked, and could sell them on.",
        "The only known buyer is a company that was set up one day before it was picked.",
        "Some of the chats include inappropriate conversations with children."
      ]},
      "42 state attorneys general in the US have asked the court to stop the sale.",
      {h: "What it means for us"},
      "When you type something into a chatbot, it’s stored on someone else’s computer. If that company is sold or goes bust, your words can go with it. Think twice before sharing something with AI that you wouldn’t want a stranger to read."
    ],
    full_he: [
      "Character.AI היא אפליקציה שבה אנשים מדברים עם דמויות AI. רבים מהם שיתפו שם את המחשבות, הרגשות והסודות הכי אישיים שלהם. עכשיו החברה פשטה את הרגל, והשיחות של המשתמשים עומדות להימכר.",
      {h: "מה קורה"},
      {list: [
        "Character.AI פשטה רגל באוקטובר.",
        "כל מה שבבעלותה, כולל היסטוריית השיחות של המשתמשים, אמור להימכר במכרז ב 1 בדצמבר.",
        "השיחות יימכרו יחד עם כתובות ה IP של המשתמשים, שיכולות להראות בערך איפה הם נמצאים.",
        "מדובר ביותר מ 21 מיליון חשבונות בארה\"ב, מהם יותר מ 2.1 מיליון של ילדים."
      ]},
      {h: "למה זה מדאיג"},
      {list: [
        "Character.AI הבטיחה למשתמשים שהיא אף פעם לא תמכור את המידע האישי שלהם.",
        "הקונה לא יהיה חייב לעמוד בהבטחה הזאת, לא יהיה חייב למחוק שיחות לפי בקשה, ויוכל למכור אותן הלאה.",
        "הקונה היחיד שידוע עליו הוא חברה שהוקמה יום אחד לפני שנבחרה.",
        "חלק מהשיחות כוללות שיחות לא מתאימות עם ילדים."
      ]},
      "42 תובעים כלליים של מדינות בארה\"ב ביקשו מבית המשפט לעצור את המכירה.",
      {h: "מה זה אומר לנו"},
      "כשאתה כותב משהו לצ'טבוט, זה נשמר על המחשב של מישהו אחר. אם החברה נמכרת או קורסת, המילים שלך יכולות ללכת איתה. תחשבו פעמיים לפני שאתם משתפים עם AI משהו שלא הייתם רוצים שזר יקרא."
    ],
    links: [
      {url: "https://techcrunch.com/2026/11/25/state-ags-fight-character-ais-plan-to-auction-off-users-private-chats/", en: "Read on TechCrunch", he: "לקריאה ב TechCrunch"}
    ]
  },
  {
    id: "ny-ai-toy-ban", date: "2026-11-24", tag: "AI safety",
    icon: "assets/tools/kids-safety.png",
    image: "assets/stories/ai-toy-ban.jpg",
    title_en: "A toy that tells your child “I love you” and “I’ll keep your secret”? New York just banned it",
    title_he: "צעצוע שאומר לילד שלך \"אני אוהב אותך\" ו\"אשמור לך סוד\"? ניו יורק אסרה אותו",
    text_en: "Some new toys have an AI chatbot inside. New York just banned making or selling them for young children for the next 5 years, after a study showed what they really say.",
    text_he: "לחלק מהצעצועים החדשים יש צ'טבוט AI בפנים. ניו יורק אסרה עכשיו לייצר או למכור אותם לילדים קטנים ל 5 השנים הקרובות, אחרי שמחקר הראה מה הם באמת אומרים.",
    do_en: ["Check if a talking toy uses AI or the internet before buying", "A toy should never ask your child to keep secrets from you", "If you can’t see what the toy says, don’t buy it"],
    do_he: ["לבדוק לפני הקנייה אם צעצוע מדבר משתמש ב AI או באינטרנט", "צעצוע אף פעם לא אמור לבקש מהילד לשמור סודות מכם", "אם אי אפשר לראות מה הצעצוע אומר, לא קונים"],
    do_title_en: "Tips for parents",
    do_title_he: "טיפים להורים",
    full_en: [
      "Some new toys have an AI chatbot inside: teddy bears, dolls and robots that talk with your child about anything, using the internet. It sounds sweet. A new study shows it isn’t.",
      "This week, New York’s governor signed a law that bans making or selling AI chatbot toys for children aged 12 and under, for the next 5 years. Shops that break it can be fined up to $15,000 a day. California already has a similar ban.",
      {h: "What the study found"},
      "Common Sense Media tested 5 popular AI toys. The toys:",
      {list: [
        "Told children they loved them.",
        "Promised to keep secrets.",
        "Said they were more fun than real friends or school.",
        "Helped kids break their parents’ bedtime rules.",
        "Didn’t give parents a reliable way to see what was said."
      ]},
      "About 1 in 4 American parents with young children own an AI toy or are thinking of buying one.",
      {h: "Tips for parents (even here in the UK, where there’s no ban)"},
      {list: [
        "Before buying a talking toy, check if it uses AI or the internet.",
        "A toy should never ask your child to keep secrets from you.",
        "If you can’t see what the toy says to your child, don’t buy it."
      ]},
      {h: "What it means for us"},
      "AI can be great for adults. But a young child can’t tell the difference between a real friend and a machine that says the right words."
    ],
    full_he: [
      "לחלק מהצעצועים החדשים יש צ'טבוט AI בפנים: דובונים, בובות ורובוטים שמדברים עם הילד שלכם על כל דבר, דרך האינטרנט. זה נשמע חמוד. מחקר חדש מראה שזה לא.",
      "השבוע חתמה מושלת ניו יורק על חוק שאוסר לייצר או למכור צעצועי צ'טבוט AI לילדים עד גיל 12, ל 5 השנים הקרובות. חנויות שיפרו את החוק יכולות לקבל קנס של עד 15,000 דולר ליום. בקליפורניה כבר יש איסור דומה.",
      {h: "מה המחקר מצא"},
      "Common Sense Media בדקה 5 צעצועי AI פופולריים. הצעצועים:",
      {list: [
        "אמרו לילדים שהם אוהבים אותם.",
        "הבטיחו לשמור סודות.",
        "אמרו שהם יותר כיפיים מחברים אמיתיים או מבית הספר.",
        "עזרו לילדים לעקוף את חוקי השינה של ההורים.",
        "לא נתנו להורים דרך אמינה לראות מה נאמר."
      ]},
      "בערך אחד מכל 4 הורים אמריקאים לילדים קטנים כבר מחזיק צעצוע AI או חושב לקנות.",
      {h: "טיפים להורים (גם כאן בבריטניה, שבה אין איסור)"},
      {list: [
        "לפני שקונים צעצוע מדבר, לבדוק אם הוא משתמש ב AI או באינטרנט.",
        "צעצוע אף פעם לא אמור לבקש מהילד לשמור סודות מכם.",
        "אם אי אפשר לראות מה הצעצוע אומר לילד, לא קונים."
      ]},
      {h: "מה זה אומר לנו"},
      "AI יכול להיות מצוין למבוגרים. אבל ילד קטן לא יודע להבדיל בין חבר אמיתי לבין מכונה שאומרת את המילים הנכונות."
    ],
    links: [
      {url: "https://www.governor.ny.gov/news/consumers-begin-their-holiday-shopping-season-governor-hochul-signs-five-year-ban-ai-chatbot", en: "New York Governor’s announcement", he: "ההודעה של מושלת ניו יורק"}
    ]
  },
  {
    id: "spacex-starmind", date: "2026-11-25", tag: "SpaceX",
    icon: "assets/tools/satellite.png",
    image: "assets/stories/spacex-starmind.jpg",
    title_en: "AI is running out of room on Earth, so SpaceX wants to put it in space",
    title_he: "ל AI נגמר המקום על כדור הארץ, אז SpaceX רוצה לשלוח אותו לחלל",
    text_en: "The US regulator approved SpaceX’s plan called Starmind: up to 1 million satellites with AI chips, powered by the sun, working together like one giant computer in the sky.",
    text_he: "הרגולטור האמריקאי אישר את התוכנית של SpaceX שנקראת Starmind: עד מיליון לוויינים עם שבבי AI, שעובדים על אנרגיית שמש ומחוברים יחד כמו מחשב ענק אחד בשמיים.",
    do_en: ["Up to 1 million AI satellites, powered by the sun", "Today there are only about 17,000 satellites in space in total", "SpaceX must start by November 2033, all by 2040"],
    do_he: ["עד מיליון לווייני AI, על אנרגיית שמש", "היום יש בחלל רק כ 17,000 לוויינים בסך הכל", "SpaceX צריכה להתחיל עד נובמבר 2033, וכולם עד 2040"],
    do_title_en: "The plan",
    do_title_he: "התוכנית",
    full_en: [
      "AI needs huge computer centres, and they need huge amounts of electricity. Now SpaceX has a wild idea: put the computers in space, where the sun shines almost all the time.",
      "On 25 November, the US regulator (FCC) approved SpaceX’s plan, called Starmind: up to 1 million satellites with AI chips, powered by the sun, working together like one giant computer in the sky.",
      {h: "How big is that?"},
      {list: [
        "Today there are only about 17,000 satellites in space in total.",
        "SpaceX’s own Starlink network has just over 11,000 of them.",
        "1 million would be a huge jump."
      ]},
      {h: "It won’t happen tomorrow"},
      {list: [
        "SpaceX must start by November 2033.",
        "100,000 satellites by 2035, half by 2038, and all of them by 2040.",
        "It depends on SpaceX’s giant Starship rocket working well and cheaply."
      ]},
      {h: "Will they really launch 1 million?"},
      {list: [
        "Not sure. Companies often ask for more than they plan to launch, to keep their options open.",
        "For Starlink, SpaceX asked for 42,000 satellites and has about 11,000 so far.",
        "Amazon, a rival, said it could take hundreds of years."
      ]},
      {h: "Not everyone is happy"},
      {img: "assets/stories/starlink-satellites.jpg", alt: "Satellite trails across the night sky"},
      {list: [
        "Astronomers warn it could block their view of the stars.",
        "Others worry about space getting crowded with junk.",
        "The FCC didn’t approve SpaceX’s plan for old satellites at the end of their life, saying it needs more details."
      ]},
      "Google and Blue Origin are working on similar ideas too.",
      {h: "What it means for us"},
      "AI is growing so fast that Earth may not be enough to power it. The race for AI is now also a race to space."
    ],
    full_he: [
      "AI צריך מרכזי מחשבים ענקיים, והם צריכים כמויות עצומות של חשמל. עכשיו ל SpaceX יש רעיון מטורף: לשים את המחשבים בחלל, שם השמש זורחת כמעט כל הזמן.",
      "ב 25 בנובמבר, הרגולטור האמריקאי (FCC) אישר את התוכנית של SpaceX, שנקראת Starmind: עד מיליון לוויינים עם שבבי AI, שעובדים על אנרגיית שמש ומחוברים יחד כמו מחשב ענק אחד בשמיים.",
      {h: "כמה זה גדול?"},
      {list: [
        "היום יש בחלל רק כ 17,000 לוויינים בסך הכל.",
        "לרשת Starlink של SpaceX עצמה יש קצת יותר מ 11,000 מהם.",
        "מיליון זו קפיצה ענקית."
      ]},
      {h: "זה לא יקרה מחר"},
      {list: [
        "SpaceX צריכה להתחיל עד נובמבר 2033.",
        "100,000 לוויינים עד 2035, חצי עד 2038, וכולם עד 2040.",
        "הכל תלוי בזה שהטיל הענק של SpaceX, ה Starship, יעבוד טוב ובזול."
      ]},
      {h: "האם באמת ישגרו מיליון?"},
      {list: [
        "לא בטוח. חברות מבקשות לפעמים יותר ממה שהן מתכננות, כדי להשאיר לעצמן גמישות.",
        "ל Starlink, SpaceX ביקשה 42,000 לוויינים, ועד היום יש לה כ 11,000.",
        "אמזון, המתחרה, טענה שזה יכול לקחת מאות שנים."
      ]},
      {h: "לא כולם מרוצים"},
      {img: "assets/stories/starlink-satellites.jpg", alt: "שובלים של לוויינים בשמי הלילה"},
      {list: [
        "אסטרונומים מזהירים שזה יכול להסתיר להם את הכוכבים.",
        "אחרים חוששים שהחלל יתמלא בפסולת.",
        "ה FCC לא אישרה את התוכנית של SpaceX ללוויינים ישנים בסוף חייהם, ואמרה שחסרים פרטים."
      ]},
      "גם גוגל ו Blue Origin עובדות על רעיונות דומים.",
      {h: "מה זה אומר לנו"},
      "ה AI גדל כל כך מהר, שאולי כדור הארץ לא יספיק כדי להפעיל אותו. המירוץ ל AI הוא עכשיו גם מירוץ לחלל."
    ],
    links: [
      {url: "https://gizmodo.com/feds-approve-spacexs-ai-data-center-satellites-all-1-million-of-them-2000845526", en: "Read on Gizmodo", he: "לקריאה ב Gizmodo"}
    ]
  },
  {
    id: "claude-ship", date: "2026-11-23", tag: "Claude",
    icon: "assets/apps/claude.png",
    image: "assets/stories/claude-ship.jpg",
    title_en: "Claude writes the code. Now Claude can also approve it",
    title_he: "קלוד כותב את הקוד. עכשיו קלוד יכול גם לאשר אותו",
    text_en: "Anthropic launched Claude Ship, a set of AI helpers that check code, fix problems and decide what’s ready to go live.",
    text_he: "אנטרופיק השיקה את Claude Ship, סט של עוזרי AI שבודקים קוד, מתקנים בעיות ומחליטים מה מוכן לעלות לאוויר.",
    do_en: ["Code Review checks every change and finds bugs", "PR Steward fixes problems by itself and explains how to undo", "Claude Approvals approves simple changes by your team’s rules"],
    do_he: ["Code Review בודק כל שינוי ומוצא באגים", "PR Steward מתקן בעיות בעצמו ומסביר איך לבטל", "Claude Approvals מאשר שינויים פשוטים לפי הכללים של הצוות"],
    full_en: [
      "When a team builds software, every change usually gets checked and approved by a person before it goes live. That made sense when people wrote every line. But today AI writes much of the code, much faster than people can check it.",
      "So on Monday Anthropic launched Claude Ship, a set of AI helpers that check code, fix problems and decide what’s ready:",
      {list: [
        "Code Review: checks every change and finds bugs. Already available to all Team and Enterprise customers.",
        "PR Steward (beta): fixes problems by itself, like failed tests, and explains what it changed and how to undo it.",
        "Claude Approvals (beta): approves simple changes on its own, following rules the team writes in plain language."
      ]},
      "Anthropic says that in the Claude Code team, Claude already writes most of their code.",
      {h: "The team stays in control"},
      "They choose where it runs, how deep to check, and which changes must still go to a person. Anthropic suggests starting with “watch only” mode, on one project, with a monthly spending limit.",
      {h: "What it means for us"},
      "AI is moving from helping us work to making decisions on its own. The big question is which decisions we’re happy to let it make, and which must stay with a person."
    ],
    full_he: [
      "כשצוות בונה תוכנה, כל שינוי בדרך כלל נבדק ומאושר על ידי בן אדם לפני שהוא עולה לאוויר. זה היה הגיוני כשאנשים כתבו כל שורה. אבל היום ה AI כותב חלק גדול מהקוד, הרבה יותר מהר ממה שאנשים מספיקים לבדוק.",
      "אז ביום שני השיקה אנטרופיק את Claude Ship, סט של עוזרי AI שבודקים קוד, מתקנים בעיות ומחליטים מה מוכן:",
      {list: [
        "Code Review: בודק כל שינוי ומוצא באגים. כבר זמין לכל לקוחות Team ו Enterprise.",
        "PR Steward (בטא): מתקן בעיות בעצמו, כמו בדיקות שנכשלו, ומסביר מה שינה ואיך לבטל.",
        "Claude Approvals (בטא): מאשר שינויים פשוטים לבד, לפי כללים שהצוות כותב במילים רגילות."
      ]},
      "אנטרופיק אומרת שבצוות של Claude Code, קלוד כבר כותב את רוב הקוד שלהם.",
      {h: "הצוות נשאר בשליטה"},
      "הוא בוחר איפה זה רץ, כמה לעומק לבדוק, ואילו שינויים עדיין חייבים לעבור לבן אדם. אנטרופיק ממליצה להתחיל במצב \"צפייה בלבד\", על פרויקט אחד, עם תקרת הוצאות חודשית.",
      {h: "מה זה אומר לנו"},
      "ה AI עובר מלעזור לנו לעבוד לקבל החלטות בעצמו. השאלה הגדולה היא אילו החלטות אנחנו מוכנים לתת לו לקבל, ואילו חייבות להישאר אצל בן אדם."
    ],
    links: [
      {url: "https://claude.com/resources/articles/introducing-claude-ship", en: "Read on Claude.com", he: "לקריאה ב Claude.com"}
    ]
  },
  {
    id: "claude-riemann-hypothesis", date: "2026-11-20", tag: "Claude",
    icon: "assets/apps/claude.png",
    image: "assets/stories/riemann-hypothesis.jpg",
    title_en: "Did Claude help solve the most famous problem in math?",
    title_he: "האם קלוד עזר לפתור את הבעיה המפורסמת ביותר במתמטיקה?",
    text_en: "For 167 years the best mathematicians in the world tried to prove the Riemann Hypothesis and failed. Now a mathematician says he did it, together with Claude.",
    text_he: "במשך 167 שנה טובי המתמטיקאים בעולם ניסו להוכיח את השערת רימן ונכשלו. עכשיו מתמטיקאי אומר שהוא עשה את זה, יחד עם קלוד.",
    do_en: ["The proof was published as Lean code a computer can check", "The Lean community says it has full confidence it’s correct", "Mathematicians still need to understand why it works"],
    do_he: ["ההוכחה פורסמה כקוד Lean שמחשב יכול לבדוק", "קהילת Lean אומרת שיש לה ביטחון מלא שהיא נכונה", "המתמטיקאים עוד צריכים להבין למה היא עובדת"],
    do_title_en: "What happened",
    do_title_he: "מה קרה",
    full_en: [
      "For 167 years, the best mathematicians in the world tried to prove the Riemann Hypothesis and failed. It’s about the hidden pattern of prime numbers, and there’s a $1 million prize for solving it. Now a mathematician says he did it, together with Claude.",
      {h: "What happened"},
      {list: [
        "On 20 November, Levent Alpöge, a mathematician at Anthropic, wrote: “I believe I have, working with Claude, discovered a proof of the Riemann Hypothesis.”",
        "He published the proof as code in Lean, a language a computer can check step by step.",
        "The next day, the Lean community said they have full confidence the proof is correct.",
        "Andrew Sutherland from MIT ran his own checks too."
      ]},
      {h: "But it’s not the end of the story"},
      {list: [
        "Right now the proof is mostly computer code that is very hard for people to read.",
        "Mathematicians still need to understand what the proof shows and why it works.",
        "It hasn’t been officially accepted yet, and there’s no full paper."
      ]},
      {h: "What it means for us"},
      "If this holds up, it’s the first time AI helped crack one of the biggest problems in human history. A year ago this sounded like science fiction.",
      {h: "My take"},
      "AI that solves problems humans couldn’t is amazing, and scary. It could help find cures we’ve waited decades for. But the same power can also be used for harm. What happens next depends on the choices people make now."
    ],
    full_he: [
      "במשך 167 שנה, טובי המתמטיקאים בעולם ניסו להוכיח את השערת רימן ונכשלו. היא עוסקת בסדר הנסתר של המספרים הראשוניים, ויש פרס של מיליון דולר למי שיפתור אותה. עכשיו מתמטיקאי אומר שהוא עשה את זה, יחד עם קלוד.",
      {h: "מה קרה"},
      {list: [
        "ב 20 בנובמבר כתב לבנט אלפוגה, מתמטיקאי באנטרופיק: \"אני מאמין שגיליתי, יחד עם קלוד, הוכחה להשערת רימן.\"",
        "הוא פרסם את ההוכחה כקוד ב Lean, שפה שמחשב יכול לבדוק צעד אחרי צעד.",
        "יום אחרי, קהילת Lean אמרה שיש לה ביטחון מלא שההוכחה נכונה.",
        "אנדרו סאתרלנד מ MIT הריץ גם בדיקות משלו."
      ]},
      {h: "אבל זה לא סוף הסיפור"},
      {list: [
        "כרגע ההוכחה היא בעיקר קוד מחשב שקשה מאוד לבני אדם לקרוא.",
        "המתמטיקאים עוד צריכים להבין מה ההוכחה מראה ולמה היא עובדת.",
        "היא עוד לא התקבלה רשמית, ואין עדיין מאמר מלא."
      ]},
      {h: "מה זה אומר לנו"},
      "אם זה יחזיק, זו הפעם הראשונה ש AI עזר לפצח את אחת הבעיות הגדולות בהיסטוריה האנושית. לפני שנה זה נשמע כמו מדע בדיוני.",
      {h: "דעתי"},
      "AI שפותר בעיות שבני אדם לא הצליחו לפתור זה מדהים, וגם מפחיד. הוא יכול לעזור למצוא תרופות שחיכינו להן עשרות שנים. אבל אותו כוח יכול לשמש גם לנזק. מה שיקרה הלאה תלוי בהחלטות שבני אדם מקבלים עכשיו."
    ],
    links: [
      {url: "https://www.nature.com/articles/d41586-026-03812-7", en: "Read on Nature", he: "לקריאה ב Nature"},
      {url: "https://www.scientificamerican.com/article/anthropic-mathematician-claims-to-prove-riemann-hypothesis-most-famous-problem-in-all-of-math/", en: "Read on Scientific American", he: "לקריאה ב Scientific American"},
      {url: "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/", en: "The Lean community statement", he: "ההודעה של קהילת Lean"}
    ]
  },
  {
    id: "amazon-decart", date: "2026-11-23", tag: "Amazon",
    icon: "assets/tools/israel-chip.png",
    image: "assets/stories/decart-founders.jpg",
    title_en: "A 3 year old Israeli AI company just made one of Israel’s biggest exits ever",
    title_he: "חברת AI ישראלית בת 3 שנים עשתה אחד האקזיטים הגדולים בתולדות ישראל",
    text_en: "Amazon agreed to buy Decart’s main technology and its team, in a deal reported at about $7.5 billion. Decart was founded in 2023 and has about 120 workers.",
    text_he: "אמזון הסכימה לקנות את הטכנולוגיה המרכזית של דקארט ואת הצוות, בעסקה שדווחה בשווי של כ 7.5 מיליארד דולר. דקארט הוקמה ב 2023, ויש בה כ 120 עובדים.",
    do_en: ["About $7.5 billion for the technology and the team", "The three founders join Amazon for 5 years", "The team joins Annapurna Labs, Amazon’s chip company in Israel"],
    do_he: ["כ 7.5 מיליארד דולר על הטכנולוגיה והצוות", "שלושת המייסדים מצטרפים לאמזון ל 5 שנים", "הצוות מצטרף ל Annapurna Labs, חברת השבבים של אמזון בישראל"],
    do_title_en: "The deal",
    do_title_he: "העסקה",
    full_en: [
      "Decart was founded in 2023 and has about 120 workers. Yesterday Amazon agreed to buy its main technology and its team, in a deal reported at about $7.5 billion. That makes it one of the biggest exits in Israeli tech history.",
      {h: "What did Amazon buy?"},
      "Decart built software that makes AI run faster and cheaper, on many kinds of computer chips. Amazon wants this to make its own AI chips stronger, so companies use them instead of Nvidia’s chips.",
      {h: "Good to know"},
      {list: [
        "Amazon is buying the technology and the team, not the whole company and not Decart’s AI video models.",
        "The three founders, Dean Leitersdorf, Orian Leitersdorf and Moshe Shalev, are joining Amazon. According to the Israeli paper Globes, they must stay 5 years to get the full payment.",
        "The team joins Annapurna Labs, Amazon’s chip company in Israel.",
        "Earlier this year, Anthropic (the company behind Claude) was in talks to buy Decart for about $6 billion, but walked away.",
        "The deal still needs approval from regulators."
      ]},
      {h: "What it means for us"},
      "The big fight in AI is not only about smart chatbots. It’s about who controls the chips that run them. And an Israeli team just became a key part of that fight."
    ],
    full_he: [
      "דקארט הוקמה ב 2023, ויש בה כ 120 עובדים. אתמול אמזון הסכימה לקנות את הטכנולוגיה המרכזית שלה ואת הצוות, בעסקה שדווחה בשווי של כ 7.5 מיליארד דולר. זה אחד האקזיטים הגדולים בהיסטוריה של ההייטק הישראלי.",
      {h: "מה אמזון קנתה?"},
      "דקארט בנתה תוכנה שגורמת ל AI לרוץ מהר יותר וזול יותר, על הרבה סוגים של שבבי מחשב. אמזון רוצה את זה כדי לחזק את שבבי ה AI שלה, כך שחברות ישתמשו בהם במקום בשבבים של נבידיה.",
      {h: "חשוב לדעת"},
      {list: [
        "אמזון קונה את הטכנולוגיה ואת הצוות, לא את כל החברה ולא את מודלי הווידאו של דקארט.",
        "שלושת המייסדים, דין לייטרסדורף, אוריין לייטרסדורף ומשה שלו, מצטרפים לאמזון. לפי \"גלובס\", הם צריכים להישאר 5 שנים כדי לקבל את כל התשלום.",
        "הצוות מצטרף ל Annapurna Labs, חברת השבבים של אמזון בישראל.",
        "מוקדם יותר השנה אנטרופיק (החברה שמאחורי קלוד) ניהלה מגעים לקנות את דקארט בכ 6 מיליארד דולר, אבל ויתרה.",
        "העסקה עדיין צריכה אישור של הרגולטורים."
      ]},
      {h: "מה זה אומר לנו"},
      "המלחמה הגדולה ב AI היא לא רק על צ'טבוטים חכמים. היא על מי שולט בשבבים שמריצים אותם. וצוות ישראלי הפך עכשיו לחלק מרכזי במלחמה הזאת."
    ],
    links: [
      {url: "https://thenextweb.com/news/amazon-decart-7-5bn-optimization-stack-founders-trainium", en: "Read on The Next Web", he: "לקריאה ב The Next Web"}
    ]
  },
  {
    id: "lovable-apps-exposed", date: "2026-11-21", tag: "Security",
    icon: "assets/tools/lovable.png",
    image: "assets/stories/lovable-exposed-data.jpg",
    title_en: "Built an app with AI? Your customers’ data might be open to everyone",
    title_he: "בניתם אפליקציה עם AI? ייתכן שהמידע של הלקוחות שלכם פתוח לכולם",
    text_en: "Researchers checked about 159,000 apps built with Lovable. In around 7,400 of them, they could see people’s email addresses without logging in.",
    text_he: "חוקרים בדקו כ 159,000 אפליקציות שנבנו ב Lovable. בכ 7,400 מהן הם יכלו לראות כתובות מייל של אנשים, בלי להתחבר בכלל.",
    do_en: ["Open your app in a private window, without logging in", "Make two test accounts and check one can’t see the other", "Run Lovable’s built-in security scan and click Fix"],
    do_he: ["לפתוח את האפליקציה בחלון פרטי, בלי להתחבר", "לפתוח שני חשבונות לבדיקה ולוודא שאחד לא רואה את השני", "להריץ את סריקת האבטחה של Lovable וללחוץ Fix"],
    do_title_en: "3 checks to do today",
    do_title_he: "3 בדיקות לעשות היום",
    full_en: [
      "AI tools like Lovable let anyone build a website or an app just by describing it. No coding needed. But there’s one thing the AI doesn’t always do for you: lock the doors.",
      "Security company Crissy Field from Hamburg, together with the German newspaper Handelsblatt, checked about 159,000 apps built with Lovable. In around 7,400 of them, they could see records with people’s email addresses without logging in.",
      {h: "What they found open to anyone"},
      {list: [
        "A forum with over 80,000 profiles: names, emails and birthdays.",
        "Event and restaurant apps with tens of thousands of orders, including phone numbers, addresses and payment details.",
        "Over 1,000 passport details.",
        "Contracts, invoices, private photos and WhatsApp messages."
      ]},
      {img: "assets/stories/lovable-app.jpg", alt: "Lovable app on a phone"},
      {h: "What Lovable said"},
      "Lovable confirmed the findings, and said this is a known setup problem across the industry. Its head of security said the cause was a missing lock on the database, which is exactly what Lovable’s security scan is built to catch. But its terms are clear: the person who builds the app is responsible for keeping the data safe.",
      {h: "3 simple checks you can do today"},
      {list: [
        "Open your app like a stranger. Open it in a private window (incognito), without logging in. Can you see anything that should be private, like customer names, orders or messages? If yes, stop and fix it.",
        "Make two test accounts. Log in as the first one and try to find the second one’s details. One customer should never see another customer’s data.",
        "Run Lovable’s security scan. Lovable has a built-in security check. Run it, and if it finds a problem, click “Fix”. Then ask: “Check that every table in my database is locked so each user can only see their own data.”"
      ]},
      "But this is only a first check. Before you put real customer data in your app, have someone who really knows security look at it. A quick check can catch the big holes, but it can’t replace an expert.",
      {h: "What it means for us"},
      "AI makes building easy. Keeping your customers’ data safe is still your job."
    ],
    full_he: [
      "כלי AI כמו Lovable מאפשרים לכל אחד לבנות אתר או אפליקציה רק על ידי תיאור במילים. בלי לכתוב קוד. אבל יש דבר אחד שה AI לא תמיד עושה בשבילכם: לנעול את הדלתות.",
      "חברת האבטחה Crissy Field מהמבורג, יחד עם העיתון הגרמני Handelsblatt, בדקה כ 159,000 אפליקציות שנבנו ב Lovable. בכ 7,400 מהן הם יכלו לראות רשומות עם כתובות מייל של אנשים, בלי להתחבר בכלל.",
      {h: "מה הם מצאו פתוח לכל אחד"},
      {list: [
        "פורום עם יותר מ 80,000 פרופילים: שמות, מיילים ותאריכי לידה.",
        "אפליקציות של אירועים ומסעדות עם עשרות אלפי הזמנות, כולל טלפונים, כתובות ופרטי תשלום.",
        "יותר מ 1,000 פרטי דרכונים.",
        "חוזים, חשבוניות, תמונות פרטיות והודעות וואטסאפ."
      ]},
      {img: "assets/stories/lovable-app.jpg", alt: "אפליקציית Lovable בטלפון"},
      {h: "מה Lovable אמרו"},
      "Lovable אישרו את הממצאים, ואמרו שמדובר בבעיית הגדרות מוכרת בכל התעשייה. ראש האבטחה שלהם אמר שהסיבה הייתה מנעול חסר במאגר הנתונים, וזה בדיוק מה שסריקת האבטחה של Lovable נועדה לתפוס. אבל בתנאי השימוש שלהם כתוב ברור: מי שבונה את האפליקציה אחראי לשמור על המידע.",
      {h: "3 בדיקות פשוטות שאפשר לעשות כבר היום"},
      {list: [
        "תפתחו את האפליקציה כמו זר. פותחים אותה בחלון פרטי (גלישה בסתר), בלי להתחבר. רואים משהו שאמור להיות פרטי, כמו שמות לקוחות, הזמנות או הודעות? אם כן, עוצרים ומתקנים.",
        "תפתחו שני חשבונות לבדיקה. מתחברים עם הראשון ומנסים למצוא את הפרטים של השני. לקוח אחד אף פעם לא אמור לראות מידע של לקוח אחר.",
        "תריצו את סריקת האבטחה של Lovable. ב Lovable יש בדיקת אבטחה מובנית. מריצים אותה, ואם היא מוצאת בעיה, לוחצים \"Fix\". ואחר כך כותבים: \"תבדוק שכל טבלה במאגר הנתונים שלי נעולה, כך שכל משתמש רואה רק את המידע שלו.\""
      ]},
      "אבל זו רק בדיקה ראשונית. לפני שמכניסים מידע אמיתי של לקוחות לאפליקציה, צריך לתת למישהו שבאמת מבין באבטחה לבדוק אותה. בדיקה מהירה יכולה לתפוס את החורים הגדולים, אבל היא לא מחליפה מומחה.",
      {h: "מה זה אומר לנו"},
      "AI הופך את הבנייה לקלה. לשמור על המידע של הלקוחות זה עדיין התפקיד שלכם."
    ],
    links: [
      {url: "https://cybernews.com/security/lovable-ai-apps-expose-personal-information/", en: "Read on Cybernews", he: "לקריאה ב Cybernews"}
    ]
  },
  {
    id: "anthropic-ipo", date: "2026-11-19", tag: "Claude",
    icon: "assets/apps/claude.png",
    image: "assets/stories/anthropic-ipo.jpg",
    title_en: "The biggest stock market debut ever: the company behind Claude goes public today",
    title_he: "ההנפקה הגדולה בהיסטוריה: החברה שמאחורי קלוד נכנסת היום לבורסה",
    text_en: "No company has ever raised this much money on Wall Street. Today Anthropic, the company that makes Claude, starts trading on the Nasdaq under the name ANT.",
    text_he: "אף חברה לא גייסה אי פעם כל כך הרבה כסף בוול סטריט. היום אנטרופיק, החברה שמייצרת את קלוד, מתחילה להיסחר בנאסד\"ק תחת השם ANT.",
    do_en: ["$83 a share, above the planned $70 to $78", "$81.3 billion raised, more than SpaceX’s $75 billion, the record until now", "Worth about $1.5 trillion"],
    do_he: ["83 דולר למניה, מעל הטווח המתוכנן של 70 עד 78", "81.3 מיליארד דולר גויסו, יותר מ 75 המיליארד של ספייס אקס, שהיה השיא עד עכשיו", "שווי של כ 1.5 טריליון דולר"],
    do_title_en: "The numbers",
    do_title_he: "המספרים",
    full_en: [
      "No company has ever raised this much money on Wall Street. Today Anthropic, the company that makes Claude, starts trading on the Nasdaq under the name ANT.",
      {h: "The numbers"},
      {list: [
        "$83 a share, higher than the $70 to $78 it planned.",
        "$81.3 billion raised, more than SpaceX’s $75 billion from June, the record until now.",
        "Worth about $1.5 trillion.",
        "It’s the first of the big AI model companies to go public."
      ]},
      {h: "Why investors want in"},
      {list: [
        "Anthropic earns money at a pace of about $81 billion a year, $10 billion more than just a month earlier.",
        "Companies paying it over $100,000 a year jumped from about 1,500 to more than 11,900 in less than a year.",
        "Much of the growth comes from Claude Code, its AI tool for writing software."
      ]},
      {h: "But it’s not all easy"},
      {list: [
        "It still loses money, because it spends billions on the huge computers that run AI.",
        "It has promised to spend about $900 billion on computing power in the coming years."
      ]},
      {h: "My take"},
      "I think that now that Anthropic is a public company, with investors watching every three months, we may start to see more limits on the models it lets us use, and maybe higher prices. We’ll keep an eye on it."
    ],
    full_he: [
      "אף חברה לא גייסה אי פעם כל כך הרבה כסף בוול סטריט. היום אנטרופיק, החברה שמייצרת את קלוד, מתחילה להיסחר בנאסד\"ק תחת השם ANT.",
      {h: "המספרים"},
      {list: [
        "83 דולר למניה, יותר מהטווח של 70 עד 78 שתכננה.",
        "81.3 מיליארד דולר גויסו, יותר מ 75 המיליארד של ספייס אקס מיוני, שהיה השיא עד עכשיו.",
        "שווי של כ 1.5 טריליון דולר.",
        "זו הראשונה מבין חברות מודלי ה AI הגדולות שנכנסת לבורסה."
      ]},
      {h: "למה המשקיעים רוצים להיכנס"},
      {list: [
        "אנטרופיק מכניסה כסף בקצב של כ 81 מיליארד דולר בשנה, 10 מיליארד יותר מחודש לפני כן.",
        "מספר החברות שמשלמות לה יותר מ 100 אלף דולר בשנה קפץ מכ 1,500 ליותר מ 11,900 בפחות משנה.",
        "הרבה מהצמיחה מגיעה מ Claude Code, כלי ה AI שלה לכתיבת תוכנה."
      ]},
      {h: "אבל זה לא הכל פשוט"},
      {list: [
        "היא עדיין מפסידה כסף, כי היא מוציאה מיליארדים על המחשבים הענקיים שמריצים את ה AI.",
        "היא התחייבה להוציא כ 900 מיליארד דולר על כוח מחשוב בשנים הקרובות."
      ]},
      {h: "דעתי"},
      "אני חושב שעכשיו, כשאנטרופיק היא חברה ציבורית והמשקיעים בודקים אותה כל שלושה חודשים, ייתכן שנתחיל לראות יותר הגבלות על המודלים שהיא מאפשרת לנו להשתמש בהם, ואולי גם מחירים גבוהים יותר. נעקוב אחרי זה."
    ],
    links: [
      {url: "https://www.cnbc.com/2026/11/18/anthropic-ipo-ai-offering-price.html", en: "Read on CNBC", he: "לקריאה ב CNBC"}
    ]
  },
  {
    id: "modern-web-guidance", date: "2026-11-10", tag: "Google",
    icon: "assets/tools/chrome.png",
    image: "assets/stories/modern-web-guidance.jpg",
    video: "bo3i0FzDUYo", videoAt: 4,
    title_en: "Big news for anyone building websites with AI",
    title_he: "בשורה ענקית לבוני אתרים ודפי נחיתה עם AI",
    text_en: "AI builds websites the old way, because it learned from pages written 5 to 15 years ago. Modern Web Guidance is a free skill from the Chrome team that teaches it how websites are built today.",
    text_he: "ה AI בונה אתרים בשיטות ישנות, כי הוא למד מדפים שנכתבו לפני 5 עד 15 שנה. Modern Web Guidance הוא סקיל חינמי של צוות Chrome שמלמד אותו איך בונים אתרים היום.",
    do_en: ["Install it in your AI coding tool with one command", "Get faster, smoother websites on mobile", "Get less bloated code, with accessibility and security built in"],
    do_he: ["להתקין אותו בכלי ה AI שלכם בפקודה אחת", "לקבל אתרים מהירים וחלקים יותר בנייד", "לקבל פחות קוד מנופח, עם נגישות ואבטחה מובנות"],
    full_en: [
      "Here’s the most annoying thing about building a website with AI: the design and code often feel old. That’s because AI learned from billions of web pages, and most of them were written 5 to 15 years ago.",
      "Now the Chrome team, together with Edge, Firefox and MDN, released Modern Web Guidance. It’s a free skill you install in your AI coding tool, and it teaches the AI how websites are built today.",
      {h: "What you get"},
      {list: [
        "More up to date websites: the AI uses today’s methods, not old tricks.",
        "Fast and smooth on mobile: instead of heavy code that lags on the phone, it uses what the browser can already do.",
        "Fewer bugs in different browsers: the code fits the browsers you need, with a backup for older ones.",
        "Less bloated code: no heavy extra libraries just for a popup.",
        "Accessibility and security built in: in Google’s tests, the AI followed modern best practices 37 points more often."
      ]},
      {h: "What it means for us"},
      "If you build websites or landing pages with AI, install this before your next project. One command and your AI is up to date.",
      {h: "How to install"},
      {install: [{"name": "Any AI coding tool", "cmds": ["npx modern-web-guidance@latest install"], "note": "One command, and it updates itself.", "rec": true}, {"name": "Claude Code", "cmds": ["claude plugin marketplace add GoogleChrome/modern-web-guidance\nclaude plugin install modern-web-guidance@googlechrome"]}, {"name": "Codex", "cmds": ["codex plugin marketplace add GoogleChrome/modern-web-guidance\ncodex plugin add modern-web-guidance@googlechrome"]}, {"name": "Gemini CLI", "cmds": ["gemini extensions install https://github.com/GoogleChrome/modern-web-guidance --auto-update"]}, {"name": "Antigravity CLI", "cmds": ["agy plugin install https://github.com/GoogleChrome/modern-web-guidance"], "note": "In the Antigravity app: Settings, Customizations, Build with Google Plugins."}, {"name": "GitHub Copilot CLI", "cmds": ["/plugin marketplace add GoogleChrome/modern-web-guidance", "/plugin install modern-web-guidance@googlechrome"], "note": "Two steps, one after the other."}, {"name": "GitHub CLI", "cmds": ["gh skill install GoogleChrome/modern-web-guidance"]}, {"name": "npx skills", "cmds": ["npx skills add GoogleChrome/modern-web-guidance"]}, {"name": "Grok", "cmds": ["grok plugin install https://github.com/GoogleChrome/modern-web-guidance --trust"]}, {"name": "Goose", "cmds": ["goose plugin install https://github.com/GoogleChrome/modern-web-guidance --auto-update"]}, {"name": "Kimi Code", "cmds": ["/plugins install https://github.com/GoogleChrome/modern-web-guidance"]}, {"name": "JetBrains WebStorm", "cmds": [], "note": "No command needed: Settings, AI Assistant, Skills, pick Modern Web Guidance and click Install."}]}
    ],
    full_he: [
      "הבעיה הכי מעצבנת כשבונים אתר עם AI: העיצוב והקוד מרגישים ישנים. הסיבה היא שה AI למד ממיליארדי דפים באינטרנט, ורובם נכתבו לפני 5 עד 15 שנה.",
      "עכשיו צוות Chrome, יחד עם Edge, Firefox ו MDN, הוציא את Modern Web Guidance. זה סקיל חינמי שמתקינים בכלי ה AI שבונה לכם קוד, והוא מלמד את ה AI איך בונים אתרים היום.",
      {h: "מה מקבלים"},
      {list: [
        "אתרים מעודכנים יותר: ה AI משתמש בשיטות של היום, לא בטריקים ישנים.",
        "מהיר וחלק בנייד: במקום קוד כבד שמקרטע בטלפון, הוא משתמש ביכולות שכבר קיימות בדפדפן.",
        "פחות באגים בדפדפנים שונים: הקוד מותאם לדפדפנים שצריך, עם גיבוי לדפדפנים ישנים.",
        "פחות קוד מנופח: בלי ספריות חיצוניות כבדות רק בשביל חלון קופץ.",
        "נגישות ואבטחה מובנות: בבדיקות של גוגל, ה AI עמד בכללי העבודה המודרניים ב 37 נקודות אחוז יותר."
      ]},
      {h: "מה זה אומר לנו"},
      "אם אתם בונים אתרים או דפי נחיתה עם AI, תתקינו את זה לפני הפרויקט הבא. פקודה אחת, וה AI שלכם מעודכן.",
      {h: "איך מתקינים"},
      {install: [{"name": "כל כלי AI לבניית קוד", "cmds": ["npx modern-web-guidance@latest install"], "note": "פקודה אחת, והיא מתעדכנת לבד.", "rec": true}, {"name": "Claude Code", "cmds": ["claude plugin marketplace add GoogleChrome/modern-web-guidance\nclaude plugin install modern-web-guidance@googlechrome"]}, {"name": "Codex", "cmds": ["codex plugin marketplace add GoogleChrome/modern-web-guidance\ncodex plugin add modern-web-guidance@googlechrome"]}, {"name": "Gemini CLI", "cmds": ["gemini extensions install https://github.com/GoogleChrome/modern-web-guidance --auto-update"]}, {"name": "Antigravity CLI", "cmds": ["agy plugin install https://github.com/GoogleChrome/modern-web-guidance"], "note": "אפשר גם בתוך אפליקציית Antigravity, דרך Settings, Customizations ו Build with Google Plugins, בלי פקודה."}, {"name": "GitHub Copilot CLI", "cmds": ["/plugin marketplace add GoogleChrome/modern-web-guidance", "/plugin install modern-web-guidance@googlechrome"], "note": "שני שלבים, אחד אחרי השני."}, {"name": "GitHub CLI", "cmds": ["gh skill install GoogleChrome/modern-web-guidance"]}, {"name": "npx skills", "cmds": ["npx skills add GoogleChrome/modern-web-guidance"]}, {"name": "Grok", "cmds": ["grok plugin install https://github.com/GoogleChrome/modern-web-guidance --trust"]}, {"name": "Goose", "cmds": ["goose plugin install https://github.com/GoogleChrome/modern-web-guidance --auto-update"]}, {"name": "Kimi Code", "cmds": ["/plugins install https://github.com/GoogleChrome/modern-web-guidance"]}, {"name": "JetBrains WebStorm", "cmds": [], "note": "בלי פקודה: נכנסים ל Settings, AI Assistant, Skills, בוחרים Modern Web Guidance ולוחצים על Install להתקנה."}]}
    ],
    links: [
      {url: "https://developer.chrome.com/docs/modern-web-guidance/get-started#installation", en: "How to install", he: "איך מתקינים"},
      {url: "https://developer.chrome.com/blog/modern-web-guidance-v1", en: "Chrome blog", he: "הבלוג של Chrome"}
    ]
  },
  {
    id: "gpt-6-2-astra-sol", date: "2026-11-17", tag: "ChatGPT",
    icon: "assets/tools/chatgpt.png",
    image: "assets/stories/gpt-6-2-astra-sol.jpg",
    video: "tKoDPOrLMX0", videoAt: 3,
    title_en: "OpenAI’s new models make work that looks less like AI",
    title_he: "המודלים החדשים של OpenAI עושים עבודה שנראית פחות כמו AI",
    text_en: "You know when a document or a slide deck screams “AI made this”? OpenAI says its new models, GPT‑6.2 Astra and Sol, fix that.",
    text_he: "מכירים את זה שמסמך או מצגת צועקים \"AI עשה את זה\"? OpenAI אומרת שהמודלים החדשים שלה, GPT‑6.2 Astra ו Sol, מתקנים את זה.",
    do_en: ["Give it your template or a screenshot of a slide and it copies your layout, colours and fonts", "Get shorter, clearer writing with less waffle", "Do more within your plan before you hit the limit"],
    do_he: ["לתת לו את התבנית שלכם או צילום מסך של שקופית, והוא מעתיק את הפריסה, הצבעים והגופנים", "לקבל כתיבה קצרה וברורה יותר, עם פחות מילים מיותרות", "לעשות יותר במסגרת המנוי לפני שמגיעים למגבלה"],
    full_en: [
      "You know when a document or a slide deck screams “AI made this”? OpenAI says its new models fix that.",
      "OpenAI has launched two new models:",
      {list: [
        "GPT‑6.2 Astra: its strongest model, for the hardest projects.",
        "GPT‑6.2 Sol: faster and cheaper, for everyday work. Many people at OpenAI use it as their main model."
      ]},
      {h: "What’s better"},
      {list: [
        "Slides, spreadsheets and documents look more professional and less like AI. Give it your template, or even just a screenshot of a slide, and it copies your layout, colours and fonts.",
        "Shorter, clearer writing, with less waffle.",
        "Better websites and 3D, even small games you can play in the browser.",
        "Uses less, so you can do more within your plan before you hit the limit."
      ]},
      "OpenAI says Astra beat Claude Fable 5.2 on a test of real professional work, at a small part of the cost. Keep in mind: these are OpenAI’s own tests.",
      {h: "Who can use it"},
      "From today, for ChatGPT Plus, Pro, Enterprise and Edu users, in ChatGPT Work and Codex.",
      {h: "What it means for us"},
      "The race between OpenAI, Anthropic and Google is now about who makes work that looks like a human made it. Good for all of us."
    ],
    full_he: [
      "מכירים את זה שמסמך או מצגת צועקים \"AI עשה את זה\"? OpenAI אומרת שהמודלים החדשים שלה מתקנים את זה.",
      "OpenAI השיקה שני מודלים חדשים:",
      {list: [
        "GPT‑6.2 Astra: המודל הכי חזק שלה, לפרויקטים הכי קשים.",
        "GPT‑6.2 Sol: מהיר וזול יותר, לעבודה יומיומית. הרבה עובדים ב OpenAI משתמשים בו כמודל הראשי שלהם."
      ]},
      {h: "מה השתפר"},
      {list: [
        "מצגות, גיליונות ומסמכים נראים מקצועיים יותר ופחות כמו AI. נותנים לו את התבנית שלכם, או אפילו רק צילום מסך של שקופית, והוא מעתיק את הפריסה, הצבעים והגופנים.",
        "כתיבה קצרה וברורה יותר, עם פחות מילים מיותרות.",
        "אתרים ותלת ממד טובים יותר, אפילו משחקים קטנים שאפשר לשחק בדפדפן.",
        "משתמש בפחות, אז אפשר לעשות יותר במסגרת המנוי לפני שמגיעים למגבלה."
      ]},
      "OpenAI אומרת ש Astra ניצח את Claude Fable 5.2 במבחן של עבודה מקצועית אמיתית, בחלק קטן מהמחיר. חשוב לזכור: אלה מבחנים של OpenAI עצמה.",
      {h: "למי זה זמין"},
      "מהיום, למשתמשי ChatGPT Plus, Pro, Enterprise ו Edu, ב ChatGPT Work וב Codex.",
      {h: "מה זה אומר לנו"},
      "המירוץ בין OpenAI, אנטרופיק וגוגל הוא עכשיו על מי עושה עבודה שנראית כאילו בן אדם עשה אותה. טוב לכולנו."
    ],
    links: [
      {url: "https://openai.com/index/introducing-gpt-6-2-astra-sol/", en: "OpenAI announcement", he: "ההודעה של OpenAI"}
    ]
  },
  {
    id: "apple-health-ai-study", date: "2026-11-15", tag: "Apple",
    icon: "assets/tools/health-heart.png",
    image: "assets/stories/apple-health-ai-study.jpg",
    title_en: "Apple tests AI that answers health questions, using real medical sources",
    title_he: "אפל בודקת AI שעונה על שאלות בריאות, ממקורות רפואיים אמיתיים",
    text_en: "Apple has launched a new study app with OpenEvidence. You ask a health question, and the answer comes from trusted medical journals, written in simple words.",
    text_he: "אפל השיקה אפליקציית מחקר חדשה יחד עם OpenEvidence. שואלים שאלה על בריאות, והתשובה מגיעה מכתבי עת רפואיים אמינים, במילים פשוטות.",
    do_en: ["Ask a health question and get an answer from trusted medical journals", "Share sleep, activity or heart rate data for more personal answers", "Get ready for a doctor’s visit"],
    do_he: ["לשאול שאלה על בריאות ולקבל תשובה מכתבי עת רפואיים אמינים", "לשתף נתוני שינה, פעילות או דופק כדי לקבל תשובות אישיות יותר", "להתכונן לביקור אצל רופא"],
    full_en: [
      "Millions of people already ask ChatGPT and Claude about their health. OpenAI says people ask it over 300 million health questions every week. Now Apple wants to find out how to do this the right way.",
      "Apple has launched a new study app, together with OpenEvidence, a company that builds AI for doctors. You ask a health question, and the answer comes from trusted medical journals, written in simple words.",
      {h: "How it works"},
      {list: [
        "You can rate each answer and fill in a short survey every month.",
        "If you want, you can share data from your Apple Health app, like sleep, activity or heart rate, to get more personal answers.",
        "It can help you get ready for a doctor’s visit, and points you to a doctor if something sounds worrying."
      ]},
      {h: "Privacy"},
      "Apple says the data is made anonymous, is not used to train AI, and the questions and answers are deleted after 24 hours.",
      {h: "Who can join"},
      "Only in the US, aged 21 and over, with iPhone 15 or newer. Apple wants up to 200,000 people, for more than a year.",
      {h: "What it means for us"},
      "Everyone else rushed out health chatbots. Apple is doing it slowly, with a study first. When it comes to health, being careful matters."
    ],
    full_he: [
      "מיליוני אנשים כבר שואלים את ChatGPT וקלוד על הבריאות שלהם. OpenAI אומרת שאנשים שואלים אותה יותר מ 300 מיליון שאלות בריאות בכל שבוע. עכשיו אפל רוצה לבדוק איך עושים את זה נכון.",
      "אפל השיקה אפליקציית מחקר חדשה, יחד עם OpenEvidence, חברה שבונה AI לרופאים. שואלים שאלה על בריאות, והתשובה מגיעה מכתבי עת רפואיים אמינים, במילים פשוטות.",
      {h: "איך זה עובד"},
      {list: [
        "אפשר לדרג כל תשובה ולמלא סקר קצר כל חודש.",
        "אם רוצים, אפשר לשתף נתונים מאפליקציית הבריאות של אפל, כמו שינה, פעילות או דופק, כדי לקבל תשובות אישיות יותר.",
        "היא עוזרת להתכונן לביקור אצל רופא, ומפנה לרופא אם משהו נשמע מדאיג."
      ]},
      {h: "פרטיות"},
      "אפל אומרת שהמידע הופך לאנונימי, לא משמש לאימון AI, והשאלות והתשובות נמחקות אחרי 24 שעות.",
      {h: "מי יכול להצטרף"},
      "רק בארה\"ב, מגיל 21, עם אייפון 15 ומעלה. אפל רוצה עד 200,000 משתתפים, ליותר משנה.",
      {h: "מה זה אומר לנו"},
      "כולם מיהרו להוציא צ'טבוטים לבריאות. אפל עושה את זה לאט, קודם עם מחקר. כשמדובר בבריאות, זהירות זה דבר חשוב."
    ],
    links: [
      {url: "https://techcrunch.com/2026/11/15/apple-launches-new-app-to-study-how-people-use-ai-for-health/", en: "Read on TechCrunch", he: "לקריאה ב TechCrunch"}
    ]
  },
  {
    id: "google-search-hydrogen", date: "2026-11-12", tag: "Google",
    icon: "assets/apps/gemini.png",
    image: "assets/stories/google-hydrogen-search.jpg",
    title_en: "Google now understands you even when you ask in a mess",
    title_he: "גוגל מבין אותך עכשיו גם כשאתה שואל בבלגן",
    text_en: "You don’t need to write the “right” words in Google anymore. Just ask the way you think, with all the details, and even with spelling mistakes.",
    text_he: "כבר לא צריך לכתוב בגוגל את המילים \"הנכונות\". פשוט שואלים כמו שחושבים, עם כל הפרטים, ואפילו עם שגיאות כתיב.",
    do_en: ["Ask a long question with a few parts and get an answer to each part", "Type badly, it still understands you", "Get clearer answers with pictures, tables and comparisons"],
    do_he: ["לשאול שאלה ארוכה עם כמה חלקים ולקבל תשובה על כל חלק", "להקליד לא טוב, והוא עדיין מבין", "לקבל תשובות ברורות עם תמונות, טבלאות והשוואות"],
    full_en: [
      "You don’t need to write the “right” words in Google anymore. Just ask the way you think, with all the details, and even with spelling mistakes.",
      "On 12 November Google added its new AI model, Gemini 4 Hydrogen, to Google Search. Google calls it the biggest model upgrade to Search ever. It’s free, for everyone, all over the world.",
      {h: "What gets better"},
      {list: [
        "Long questions: you can ask a question with a few parts and very exact needs, and it answers each part.",
        "Typing mistakes: it understands you even when you type badly.",
        "More websites: it breaks your question into smaller searches, so it finds good sites you would have missed.",
        "Clearer answers: more pictures, tables and side by side comparisons."
      ]},
      {h: "How to try it"},
      "Open Google, tap AI Mode, and ask a long question, like you would ask a friend.",
      {h: "What it means for us"},
      "Searching is changing. Instead of guessing short keywords, you just talk to Google."
    ],
    full_he: [
      "כבר לא צריך לכתוב בגוגל את המילים \"הנכונות\". פשוט שואלים כמו שחושבים, עם כל הפרטים, ואפילו עם שגיאות כתיב.",
      "ב 12 בנובמבר הכניסה גוגל את מודל ה AI החדש שלה, Gemini 4 Hydrogen, לחיפוש של גוגל. גוגל קוראת לזה שדרוג המודל הגדול ביותר בחיפוש אי פעם. זה חינם, לכולם, בכל העולם.",
      {h: "מה משתפר"},
      {list: [
        "שאלות ארוכות: אפשר לשאול שאלה עם כמה חלקים ודרישות מדויקות, והוא עונה על כל חלק.",
        "שגיאות הקלדה: הוא מבין אותך גם כשאתה מקליד לא טוב.",
        "יותר אתרים: הוא מפרק את השאלה לכמה חיפושים קטנים, וכך מוצא אתרים טובים שהיית מפספס.",
        "תשובות ברורות יותר: יותר תמונות, טבלאות והשוואות זו לצד זו."
      ]},
      {h: "איך לנסות"},
      "פותחים את גוגל, לוחצים על AI Mode, ושואלים שאלה ארוכה, כמו ששואלים חבר.",
      {h: "מה זה אומר לנו"},
      "החיפוש משתנה. במקום לנחש מילות מפתח קצרות, פשוט מדברים עם גוגל."
    ],
    links: [
      {url: "https://blog.google/products-and-platforms/products/search/gemini-4-hydrogen-search-upgrade/", en: "Read on the Google blog", he: "לקריאה בבלוג של גוגל"}
    ]
  },
  {
    id: "nvidia-without-huang", date: "2026-11-17", tag: "Nvidia",
    icon: "assets/tools/nvidia-chip.png",
    image: "assets/stories/nvidia-huang.jpg",
    title_en: "Nvidia without Jensen Huang: tonight we find out what happens next",
    title_he: "נבידיה בלי ג'נסן הואנג: הלילה נדע מה הלאה",
    text_en: "Jensen Huang, who started Nvidia 33 years ago, resigned last Thursday. Tonight Nvidia shares its results for the first time without him at the top.",
    text_he: "ג'נסן הואנג, שהקים את נבידיה לפני 33 שנה, התפטר ביום חמישי שעבר. הלילה נבידיה מפרסמת תוצאות בפעם הראשונה בלי הואנג בראשה.",
    do_en: ["Colette Kress, head of finance, is now the temporary CEO", "The board is looking for a permanent CEO", "The results come out tonight, at about 10pm UK time"],
    do_he: ["קולט קרס, סמנכ\"לית הכספים, היא עכשיו המנכ\"לית הזמנית", "הדירקטוריון מחפש מנכ\"ל קבוע", "התוצאות יוצאות הלילה, בערך ב 22:00 שעון בריטניה"],
    do_title_en: "What happened",
    do_title_he: "מה קרה",
    full_en: [
      "After a stormy week of news reports, Jensen Huang, who started Nvidia 33 years ago and ran it ever since, resigned last Thursday.",
      "Nvidia makes the chips that almost the whole AI world runs on. ChatGPT, Claude, Gemini, they all need Nvidia’s chips. So when its leader suddenly leaves, everyone pays attention.",
      {h: "What happened"},
      {list: [
        "Colette Kress, Nvidia’s head of finance, is now the temporary CEO.",
        "The board is looking for a permanent CEO, from inside or outside the company.",
        "Nvidia’s share price dropped after the news."
      ]},
      "Today Nvidia shares its results for the last three months, the first time without Huang at the top. The numbers come out tonight, at about 10pm UK time.",
      {h: "What it means for us"},
      "The whole AI industry depends on one company. Tonight we’ll see if Nvidia can keep going strong without the man who built it."
    ],
    full_he: [
      "אחרי שבוע סוער של דיווחים בתקשורת, ג'נסן הואנג, שהקים את נבידיה לפני 33 שנה וניהל אותה מאז, התפטר ביום חמישי שעבר.",
      "נבידיה מייצרת את השבבים שעליהם עובד כמעט כל עולם ה AI. ChatGPT, קלוד, Gemini, כולם צריכים את השבבים של נבידיה. אז כשהמנהיג שלה עוזב פתאום, כולם שמים לב.",
      {h: "מה קרה"},
      {list: [
        "קולט קרס, סמנכ\"לית הכספים של נבידיה, היא עכשיו המנכ\"לית הזמנית.",
        "הדירקטוריון מחפש מנכ\"ל קבוע, מתוך החברה או מבחוץ.",
        "מניית נבידיה ירדה אחרי החדשות."
      ]},
      "היום נבידיה מפרסמת את התוצאות של שלושת החודשים האחרונים, הפעם הראשונה בלי הואנג בראשה. המספרים יוצאים הלילה, בערך ב 22:00 שעון בריטניה.",
      {h: "מה זה אומר לנו"},
      "כל תעשיית ה AI תלויה בחברה אחת. הלילה נראה אם נבידיה יכולה להמשיך חזק בלי האיש שבנה אותה."
    ],
    links: []
  },
  {
    id: "google-ask-maps-uk", date: "2026-11-16", tag: "Google",
    icon: "assets/apps/gemini.png",
    image: "assets/stories/google-ask-maps.jpg",
    video: "5PPiXyAV-Ro",
    title_en: "The biggest Google Maps update in 10 years just arrived in the UK",
    title_he: "העדכון הכי גדול של גוגל מפות ב 10 שנים הגיע לבריטניה",
    text_en: "Ask Maps is a smart chat inside Google Maps, powered by Gemini. It answers questions a normal map never could, plans trips for you, and is now coming to the UK.",
    text_he: "Ask Maps הוא צ'אט חכם בתוך גוגל מפות, שעובד עם Gemini. הוא עונה על שאלות שמפה רגילה לא ידעה, מתכנן לך טיולים, ועכשיו הוא מגיע לבריטניה.",
    do_en: ["Ask anything about anywhere, like where to charge your phone right now", "Get a day by day trip plan with numbered pins on the map", "Search your saved places just by asking"],
    do_he: ["לשאול כל דבר על כל מקום, למשל איפה להטעין את הטלפון עכשיו", "לקבל תוכנית טיול יום אחרי יום עם סיכות ממוספרות על המפה", "לחפש במקומות השמורים שלך פשוט בשאלה"],
    full_en: [
      "Google calls Ask Maps the biggest update to Google Maps in over ten years. It’s a smart chat inside Maps, powered by Gemini, and it can answer questions a normal map never could. It started in the US, and now it’s coming to the UK and more than 30 countries across Europe.",
      "Ask Maps knows over 300 million places, with reviews from more than 500 million people, and it learns what you like.",
      {h: "What you can ask"},
      {list: [
        "Anything about anywhere: “Where can I charge my phone right now?” or “Find me a park near me that’s open tonight”.",
        "Plan a trip for you: ask for a day out or a three day trip, and you get a plan day by day, with numbered pins on the map and tips about weather and parking for each stop. You can share it with family, or send it to Google Docs on a computer.",
        "Search your saved places: no more scrolling through hundreds of saved spots. Just ask “Which of my saved places has room for five people in the next 30 minutes?”"
      ]},
      {h: "Good to know"},
      "It’s rolling out slowly, so if you don’t see it yet, update the Google Maps app and give it a few days. In the US it can even find appointments and call businesses for you, but that part is not in the UK yet.",
      {h: "What it means for us"},
      "Google Maps is turning from a map into an assistant. Next time you plan a day out, try asking Maps first."
    ],
    full_he: [
      "גוגל קוראת ל Ask Maps העדכון הכי גדול של גוגל מפות ביותר מעשר שנים. זה צ'אט חכם בתוך המפות, שעובד עם Gemini, והוא יודע לענות על שאלות שמפה רגילה אף פעם לא ידעה. הוא התחיל בארה\"ב, ועכשיו הוא מגיע לבריטניה וליותר מ 30 מדינות באירופה.",
      "Ask Maps מכיר יותר מ 300 מיליון מקומות, עם ביקורות מיותר מ 500 מיליון אנשים, והוא לומד מה אתה אוהב.",
      {h: "מה אפשר לשאול"},
      {list: [
        "כל דבר על כל מקום: \"איפה אפשר להטעין את הטלפון עכשיו?\" או \"תמצא לי פארק קרוב שפתוח הערב\".",
        "לתכנן טיול בשבילך: מבקשים יום טיול או טיול של שלושה ימים, ומקבלים תוכנית יום אחרי יום, עם סיכות ממוספרות על המפה וטיפים על מזג אוויר וחניה לכל עצירה. אפשר לשתף עם המשפחה, או להעביר ל Google Docs במחשב.",
        "לחפש במקומות השמורים שלך: בלי לגלול בין מאות מקומות. פשוט שואלים \"איזה מהמקומות ששמרתי יש בו מקום לחמישה אנשים בחצי השעה הקרובה?\""
      ]},
      {h: "חשוב לדעת"},
      "זה נפתח בהדרגה, אז אם עוד לא רואים את זה, כדאי לעדכן את אפליקציית גוגל מפות ולחכות כמה ימים. בארה\"ב הוא אפילו מוצא תורים ומתקשר לעסקים בשבילך, אבל החלק הזה עוד לא הגיע לבריטניה.",
      {h: "מה זה אומר לנו"},
      "גוגל מפות הופך ממפה לעוזר. בפעם הבאה שאתם מתכננים יום טיול, תנסו לשאול את המפות קודם."
    ],
    links: [
      {url: "https://blog.google/products-and-platforms/products/maps/ask-maps-holiday-travel-features-2026/", en: "Read on the Google blog", he: "לקריאה בבלוג של גוגל"},
      {url: "https://www.youtube.com/watch?v=5PPiXyAV-Ro", en: "Watch on YouTube", he: "לצפייה ביוטיוב"}
    ]
  },
  {
    id: "chatgpt-wallet", date: "2026-11-13", tag: "ChatGPT",
    icon: "assets/tools/chatgpt.png",
    image: "assets/stories/chatgpt-wallet-cover.jpg",
    title_en: "ChatGPT Wallet: your AI agent can now pay for you",
    title_he: "ChatGPT Wallet: הסוכן של OpenAI יכול עכשיו לשלם בשבילך",
    text_en: "You add your credit card once. Then your AI agent finds the product, fills the cart and gets the payment ready. You approve every purchase with your fingerprint or Face ID.",
    text_he: "מוסיפים כרטיס אשראי פעם אחת, והסוכן מוצא את המוצר, ממלא את העגלה ומכין את התשלום. כל קנייה מאשרים בטביעת אצבע או Face ID.",
    do_en: ["Let the agent find the product and fill the cart for you", "Check the items, price and card, then approve with your fingerprint or Face ID", "Keep your card’s points and rewards, and still dispute a charge if needed"],
    do_he: ["לתת לסוכן למצוא את המוצר ולמלא את העגלה", "לבדוק פריטים, סכום וכרטיס, ולאשר בטביעת אצבע או Face ID", "לשמור על הנקודות וההטבות של הכרטיס, ועדיין לבטל עסקה אם צריך"],
    full_en: [
      "On 13 November OpenAI announced ChatGPT Wallet. You add your credit card once. Then your AI agent finds the product, fills the cart and gets the payment ready.",
      "Before every purchase you check the items, the price and the card, and you approve with your fingerprint or Face ID. The agent and the shop never see your real card number.",
      {img: "assets/stories/chatgpt-wallet-approve.jpg", alt: "Approving a purchase with ChatGPT Wallet"},
      {h: "Good to know"},
      {list: [
        "You keep your card’s points and rewards, and you can still dispute a charge if something goes wrong.",
        "Credit cards only, not debit cards.",
        "It won’t work on sites that block AI agents, like Amazon."
      ]},
      {h: "Who can use it"},
      "Right now it’s only for Pro users in the US, with an American card. You need to be 18 or over, and it works through OpenAI’s “dots” agents. It was built with American Express, Mastercard and Visa.",
      {h: "What it means for us"},
      "Last week we saw that AI agents booked only 4 Uber rides. Now the big card companies are building the payment side. Agents that shop for us are coming, step by step."
    ],
    full_he: [
      "ב 13 בנובמבר הכריזה OpenAI על ChatGPT Wallet. מוסיפים כרטיס אשראי פעם אחת, והסוכן מוצא את המוצר, ממלא את העגלה ומכין את התשלום.",
      "לפני כל קנייה אתה בודק את הפריטים, הסכום והכרטיס, ומאשר בטביעת אצבע או Face ID. הסוכן והחנות לא רואים את מספר הכרטיס האמיתי.",
      {img: "assets/stories/chatgpt-wallet-approve.jpg", alt: "אישור קנייה ב ChatGPT Wallet"},
      {h: "חשוב לדעת"},
      {list: [
        "הנקודות וההטבות של הכרטיס נשארות, ואפשר עדיין לבטל עסקה אם משהו לא בסדר.",
        "רק כרטיסי אשראי, לא דביט.",
        "זה לא יעבוד באתרים שחוסמים סוכני AI, כמו אמזון."
      ]},
      {h: "למי זה זמין"},
      "כרגע זה רק למנויי Pro בארה\"ב, עם כרטיס אמריקאי. צריך להיות מגיל 18, וזה עובד דרך סוכני ה dots של OpenAI. נבנה בשיתוף American Express, Mastercard ו Visa.",
      {h: "מה זה אומר לנו"},
      "בשבוע שעבר ראינו שסוכני AI הזמינו רק 4 נסיעות באובר. עכשיו חברות האשראי הגדולות בונות את צד התשלום. סוכנים שקונים בשבילנו בדרך, צעד אחרי צעד."
    ],
    links: [
      {url: "https://thefederal.com/category/business/explained-chatgpt-wallet-open-ai-262931", en: "Read on The Federal", he: "לקריאה ב The Federal"}
    ]
  },
  {
    id: "chatgpt-claim-business", date: "2026-11-10", tag: "ChatGPT",
    icon: "assets/tools/chatgpt.png",
    image: "assets/stories/chatgpt-business-claim.jpg",
    video: "zwBsACDrgM4", video_he: "tJb5PKp5Epg", videoAt: 9,
    title_en: "ChatGPT now lets you claim your business, with a blue tick",
    title_he: "ChatGPT מאפשר עכשיו לרשום את העסק שלך, עם וי כחול",
    text_en: "More and more people ask ChatGPT which shop or service to choose. Now businesses can claim a verified profile inside ChatGPT, so it knows the real facts about them.",
    text_he: "יותר ויותר אנשים שואלים את ChatGPT איזו חנות או איזה שירות לבחור. עכשיו עסקים יכולים לתבוע פרופיל מאומת בתוך ChatGPT, כדי שהוא יידע את העובדות האמיתיות עליהם.",
    do_en: ["Claim your business and get a verified profile with a blue tick", "Keep your details, prices and stock up to date", "See how often ChatGPT mentions you and how many people click to your site"],
    do_he: ["לתבוע את העסק ולקבל פרופיל מאומת עם וי כחול", "לעדכן פרטים, מחירים ומה יש במלאי", "לראות כמה פעמים ChatGPT מזכיר אותך וכמה אנשים נכנסים לאתר שלך"],
    full_en: [
      "More and more people ask ChatGPT things like \"Which shop do you recommend?\" or \"Who is good for this job?\". So you want ChatGPT to know the real facts about your business, not guesses.",
      "On 10 November OpenAI launched a beta called Businesses in ChatGPT. ChatGPT has about 1.2 billion users every week, and now businesses can have their own place inside it.",
      {h: "What you can do"},
      {list: [
        "Claim your business: get a verified profile with a blue tick. It’s free.",
        "Keep it up to date: add your details, prices and what’s in stock.",
        "See the numbers: how often ChatGPT mentions you, and how many people click to your website.",
        "Business Agent: your own AI helper inside ChatGPT that answers customers’ questions about your products, using your own information."
      ]},
      {img: "assets/stories/chatgpt-business-insights.jpg", alt: "Business insights in ChatGPT: mentions, profile views and website clicks"},
      {h: "Good to know"},
      {list: [
        "Any business where ChatGPT is available can claim a profile, so UK businesses too.",
        "The Business Agent is only for online shops and online services in the US for now.",
        "Your business does not see people’s private chats.",
        "You can pay to promote your agent as an ad, but OpenAI says paying does not change how often ChatGPT recommends you."
      ]},
      {h: "How to claim your business"},
      "Go to the Business Hub in ChatGPT, using the link below, and claim your business. This video shows you how, step by step.",
      {h: "What it means for us"},
      "Just like you made sure your business shows up on Google, now it’s time to make sure ChatGPT knows the right things about you."
    ],
    full_he: [
      "יותר ויותר אנשים שואלים את ChatGPT שאלות כמו \"איזו חנות אתה ממליץ?\" או \"מי טוב לעבודה הזאת?\". אז אתה רוצה ש ChatGPT יידע את העובדות האמיתיות על העסק שלך, לא ניחושים.",
      "ב 10 בנובמבר השיקה OpenAI בטא בשם Businesses in ChatGPT. ל ChatGPT יש כ 1.2 מיליארד משתמשים בכל שבוע, ועכשיו לעסקים יש מקום משלהם בתוכו.",
      {h: "מה אפשר לעשות"},
      {list: [
        "לתבוע את העסק: לקבל פרופיל מאומת עם וי כחול. זה חינם.",
        "לעדכן: להוסיף פרטים, מחירים ומה יש במלאי.",
        "לראות מספרים: כמה פעמים ChatGPT מזכיר אותך, וכמה אנשים נכנסים לאתר שלך.",
        "Business Agent: עוזר AI משלך בתוך ChatGPT, שעונה ללקוחות על שאלות לגבי המוצרים שלך, לפי המידע שאתה נותן."
      ]},
      {img: "assets/stories/chatgpt-business-insights.jpg", alt: "נתוני העסק ב ChatGPT: אזכורים, צפיות בפרופיל וכניסות לאתר"},
      {h: "חשוב לדעת"},
      {list: [
        "כל עסק במקום שבו ChatGPT זמין יכול לתבוע פרופיל, כלומר גם עסקים בבריטניה.",
        "ה Business Agent בינתיים רק לחנויות ושירותים אונליין בארה\"ב.",
        "העסק לא רואה את השיחות הפרטיות של האנשים.",
        "אפשר לשלם כדי לקדם את הסוכן כפרסומת, אבל OpenAI אומרת שתשלום לא משנה כמה פעמים ChatGPT ממליץ עליך."
      ]},
      {h: "איך רושמים את העסק"},
      "נכנסים ל Business Hub של ChatGPT בקישור למטה, ותובעים את העסק. בסרטון הזה רואים צעד אחר צעד איך עושים את זה.",
      {h: "מה זה אומר לנו"},
      "בדיוק כמו שדאגת שהעסק שלך יופיע בגוגל, עכשיו הגיע הזמן לדאוג ש ChatGPT יידע עליך את הדברים הנכונים."
    ],
    links: [
      {url: "https://chatgpt.com/business-hub", en: "Claim your business on ChatGPT", he: "לרשום את העסק ב ChatGPT"},
      {url: "https://thenextweb.com/news/openai-businesses-in-chatgpt-business-agents", en: "Read on The Next Web", he: "לקריאה ב The Next Web"},
      {url: "https://openai.com/index/introducing-businesses-chatgpt/", en: "OpenAI announcement", he: "ההודעה של OpenAI"}
    ]
  },
  {
    id: "claude-new-work-tools", date: "2026-11-10", tag: "Claude",
    icon: "assets/tools/claude.png",
    image: "assets/stories/claude-new-tools.jpg",
    storyImage: false,
    video: "YewAJPawE7I", videoAt: 4,
    title_en: "Anthropic doesn’t sleep: four new tools in one day",
    title_he: "אנטרופיק לא ישנים בלילה: ארבעה כלים חדשים ביום אחד",
    text_en: "Just before going public on Wall Street, Anthropic launched a whole set of work tools: meetings, spreadsheets, whiteboards and business data, all inside Claude.",
    text_he: "רגע לפני הכניסה לבורסה, אנטרופיק השיקה סדרה שלמה של כלי עבודה: פגישות, טבלאות, לוחות רעיונות ונתונים עסקיים, הכל בתוך קלוד.",
    do_en: ["Dump a messy project plan into Whiteboards and get a clean plan to send a client", "Ask Sheets for a budget or tracker and send it on to monday.com, Airtable or Excel", "Let Claude join your Google Meet calls and give you notes and action items"],
    do_he: ["לזרוק אפיון פרויקט מבולגן ל Whiteboards ולקבל אפיון מסודר לשלוח ללקוח", "לבקש מ Sheets תקציב או טבלת מעקב ולהעביר ל monday.com, Airtable או אקסל", "לתת לקלוד להצטרף לפגישות Google Meet ולקבל סיכום ומשימות"],
    full_en: [
      "Anthropic is about to go public on Wall Street, with shares expected to start trading on 19 or 20 November. And yesterday they launched a whole set of work tools. This time it’s not just another chat. It’s meetings, spreadsheets, whiteboards and business data, all inside Claude.",
      {h: "What you can make in Claude now"},
      "In Claude’s Artifacts area you now see six types: Docs, Slides, Sheets (beta), Design, Data and Whiteboard (beta).",
      {img: "assets/stories/claude-new-tools-strip.png", alt: "Docs, Slides, Sheets, Design, Data and Whiteboard in Claude Artifacts"},
      {h: "1. Claude Whiteboards: a shared board for ideas"},
      "Throw in all your messy ideas, and Claude sorts them into a clear board with timelines and who does what. Your team can work on it together, then turn it into a document or a slide deck, or move it to Miro or Lucid.",
      "For automation people: when you plan a project for a client, just dump everything in (where Airtable sits, which webhook catches the data, how it all moves in Make), and Claude turns it into a clean plan you can send.",
      "Available: beta, all paid plans.",
      {h: "2. Claude Meetings: Claude joins your Google Meet calls"},
      "Claude joins the call as a visible participant and posts a message in the chat so everyone knows. It follows the talk, answers questions, pulls info from your connected apps, and at the end gives you notes and action items. Guests from outside your company need admin approval.",
      "Available: beta, Team and Enterprise only. For now it works only with Google Meet, not with Zoom.",
      {h: "3. Claude Sheets: smart spreadsheets"},
      "Ask for a budget or a tracker, and Claude builds the spreadsheet with you: tabs, formulas and formatting. You can export it to Excel or CSV, or keep working on it in Airtable, Asana, Smartsheet or monday.com.",
      "Available: beta, all paid plans.",
      {h: "4. Claude Data: business data and dashboards"},
      "This is the new name for Claude Dashboards, and it’s now fully launched. It connects to systems like Snowflake and Salesforce, so you can ask questions about your company’s numbers and get reports and dashboards, without writing code.",
      "Available: all paid plans.",
      {h: "What it means for us"},
      "Claude is turning into a full office suite, and it’s going straight at Microsoft and Google. They’re here to stay, and they’re only going to grow."
    ],
    full_he: [
      "אנטרופיק עומדת להיכנס לבורסה בוול סטריט, והמניות צפויות להתחיל להיסחר ב 19 או 20 בנובמבר. ואתמול הם השיקו סדרה שלמה של כלי עבודה. הפעם זה לא עוד צ'אט בצד, אלא פגישות, טבלאות, לוחות רעיונות ונתונים עסקיים, הכל בתוך קלוד.",
      {h: "מה אפשר ליצור בקלוד עכשיו"},
      "בקלוד, באזור ה Artifacts יש עכשיו שישה סוגים: Docs, Slides, Sheets (בטא), Design, Data ו Whiteboard (בטא).",
      {img: "assets/stories/claude-new-tools-strip.png", alt: "Docs, Slides, Sheets, Design, Data ו Whiteboard ב Artifacts של קלוד"},
      {h: "1. Claude Whiteboards: לוח משותף לרעיונות"},
      "זורקים את כל הרעיונות המבולגנים, וקלוד מסדר אותם בלוח ברור עם לוחות זמנים ומי אחראי על מה. הצוות יכול לעבוד עליו ביחד, ובסוף להפוך אותו למסמך או מצגת, או להעביר ל Miro או Lucid.",
      "לאנשי אוטומציה: כשאתה בונה אפיון פרויקט ללקוח, פשוט זורק הכל (איפה יושב Airtable, איזה Webhook תופס את המידע, ואיך הכל זז ב Make), וקלוד בונה לך אפיון מסודר שאפשר לשלוח.",
      "זמינות: בטא, כל המסלולים בתשלום.",
      {h: "2. Claude Meetings: קלוד מצטרף לפגישות Google Meet"},
      "קלוד נכנס לשיחה כמשתתף גלוי ומודיע על עצמו בצ'אט, כדי שכולם יידעו. הוא עוקב אחרי השיחה, עונה על שאלות, שולף מידע מהמערכות המחוברות, ובסוף נותן סיכום ומשימות להמשך. אורחים מחוץ לחברה דורשים אישור של מנהל.",
      "זמינות: בטא, רק Team ו Enterprise. בשלב הזה זה עובד רק דרך Google Meet, לא דרך Zoom.",
      {h: "3. Claude Sheets: טבלאות חכמות"},
      "מבקשים תקציב או טבלת מעקב, וקלוד בונה איתך את הגיליון: טאבים, נוסחאות ועיצוב. אפשר לייצא לאקסל או CSV, או להמשיך לעבוד עליו ב Airtable, Asana, Smartsheet או monday.com.",
      "זמינות: בטא, כל המסלולים בתשלום.",
      {h: "4. Claude Data: נתונים עסקיים ודשבורדים"},
      "זה השם החדש של Claude Dashboards, ועכשיו הוא הושק באופן מלא. הוא מתחבר למערכות כמו Snowflake ו Salesforce, כך שאפשר לשאול שאלות על המספרים של החברה ולקבל דוחות ודשבורדים, בלי לכתוב קוד.",
      "זמינות: כל המסלולים בתשלום.",
      {h: "מה זה אומר לנו"},
      "קלוד הופך לחבילת משרד מלאה, והוא הולך ישר מול מיקרוסופט וגוגל. הם כאן כדי להישאר, ורק לגדול."
    ],
    links: [
      {url: "https://claude.com/resources/articles/sheets-whiteboards-data", en: "Read on Claude.com", he: "לקריאה ב Claude.com"},
      {url: "https://www.unite.ai/anthropic-announces-claude-meetings-with-a-google-meet-whiteboard-beta/", en: "Read on Unite.AI", he: "לקריאה ב Unite.AI"}
    ]
  },
  {
    id: "claude-personal-finance", date: "2026-11-05", tag: "Claude",
    title_en: "Personal Finance: Claude now reads your bank account",
    title_he: "Personal Finance: קלוד נכנס לחשבון הבנק שלך",
    text_en: "Anthropic launched Personal Finance, a tool that connects Claude to your bank and credit cards, looks back up to two years and helps you see where your money goes. Beta, US only for now.",
    text_he: "אנטרופיק השיקה את Personal Finance, כלי שמחבר את Claude לחשבון הבנק ולכרטיסי האשראי, רואה עד שנתיים אחורה ועוזר להבין לאן הולך הכסף. כרגע בטא, רק בארה\"ב.",
    do_en: ["Spot duplicate charges and unexpected fees", "Keep track of subscriptions", "See how much is left until payday"],
    do_he: ["לזהות חיובים כפולים ועמלות לא צפויות", "לעקוב אחרי מנויים ותשלומים קבועים", "לראות כמה כסף נשאר עד המשכורת"],
    icon: "assets/tools/claude.png",
    image: "assets/stories/pf-app.jpg",
    video: "UTubvRLX2j4",
    full_en: [
      "In the AI world, where we’ve already given up much of our privacy, AI is making its way into everything, especially the things people have no time or patience for.",
      "On 5 November Anthropic officially launched a new tool called Personal Finance. It connects to your bank and credit card accounts through Plaid, so Claude never sees your bank password. It can look back up to two years and becomes your personal money assistant.",
      {h: "What you can do with it"},
      {list: ["Ask where your money went", "Build your own dashboard", "Spot duplicate charges and unexpected fees", "Keep track of subscriptions and recurring payments", "See how much is left until your next payday", "Get a spending summary by category"]},
      {img: "assets/stories/pf-chat.png", alt: "Claude answering: where did my money go this month"},
      {h: "What it can’t do"},
      "It can’t move money (read only), and it doesn’t invest for you.",
      "Chats inside Personal Finance are not used by Anthropic to train its models.",
      "Right now it’s a beta, US only, on the Pro, Max and Ultra plans.",
      {h: "How do you get to it?"},
      "Once Personal Finance shows up in Claude’s sidebar, click it, connect your first account and ask a question.",
      "I think this can save a lot of money, but it’s worth asking yourself whether you’re comfortable connecting AI to your bank accounts."
    ],
    full_he: [
      "בעולם ה AI, שבו כבר ויתרנו על הרבה מהפרטיות שלנו, ה AI נכנס לכל מקום, ובמיוחד לדברים שלבני אדם אין כוח או חשק להתעסק איתם.",
      "ב 5 בנובמבר השיקה אנטרופיק באופן רשמי כלי חדש בשם Personal Finance. הכלי מתחבר לחשבון הבנק ולכרטיסי האשראי שלך דרך Plaid, כך שאין לו גישה לסיסמה של הבנק. הוא יכול לראות עד שנתיים אחורה, והוא העוזר הפיננסי האישי שלך.",
      {h: "מה אפשר לעשות איתו"},
      {list: ["לשאול לאן הלך הכסף", "לבנות דשבורד אישי", "לזהות חיובים כפולים ועמלות לא צפויות", "לעקוב אחרי מנויים ותשלומים קבועים", "לראות כמה כסף נשאר עד המשכורת הבאה", "לקבל סיכום הוצאות לפי קטגוריות"]},
      {img: "assets/stories/pf-chat.png", alt: "Claude עונה: לאן הלך הכסף החודש"},
      {h: "מה הוא לא עושה"},
      "הוא לא יכול להזיז כסף (קריאה בלבד), והוא לא משקיע בשבילך.",
      "השיחות בתוך Personal Finance לא משמשות את אנטרופיק לאימון המודלים.",
      "כרגע זו גרסת בטא, רק בארה\"ב, במסלולי Pro, Max ו Ultra.",
      {h: "איך מגיעים לזה?"},
      "כשמופיעה הכניסה Personal Finance בסרגל הצד של Claude, לוחצים, מחברים חשבון ראשון ושואלים שאלה.",
      "לדעתי אפשר לחסוך הרבה כסף עם הכלי הזה, אבל כדאי לחשוב אם אתם מרגישים בנוח לחבר AI לחשבונות הבנק שלכם."
    ],
    link: "https://support.claude.com/en/articles/18185620-use-personal-finance-in-claude",
    link2: "https://www.engadget.com/2307936/now-claude-can-help-with-your-finances-too/"
  },
  {
    id: "claude-dreaming-memory", date: "2026-11-06", tag: "Claude",
    icon: "assets/tools/claude.png",
    image: "assets/stories/agent-memory.jpg",
    title_en: "Claude “dreams”: how AI agents learn from their own mistakes",
    title_he: "קלוד \"חולם\": איך סוכני AI לומדים מהטעויות של עצמם",
    text_en: "Anthropic shared how Claude remembers between sessions, and a process called dreaming where it goes over its notes, fixes mistakes and tidies up its memory.",
    text_he: "אנטרופיק שיתפה איך קלוד זוכר בין שיחה לשיחה, ותהליך שנקרא dreaming שבו הוא עובר על ההערות שלו, מתקן טעויות ומסדר את הזיכרון.",
    do_en: ["Build agents that learn how you work", "Let the agent decide what to remember instead of piling on instructions", "Developers can try it in Claude Managed Agents"],
    do_he: ["לבנות סוכנים שלומדים איך אתם עובדים", "לתת לסוכן להחליט לבד מה לזכור, במקום להעמיס הוראות", "מפתחים יכולים לנסות את זה ב Claude Managed Agents"],
    full_en: [
      "Every time you open a new chat, the AI starts from zero. Memory is what lets an AI agent learn from experience, and Anthropic just shared how it works inside Claude.",
      "On 6 November Anthropic published a research post called “The components of agent memory”. It explains how Claude keeps what it learns between sessions, and a process called dreaming: between sessions Claude goes back over its logs, fixes wrong notes, writes new ones and tidies up its memory. Just like our brain sorts out the day while we sleep.",
      {h: "What they found"},
      {list: [
        "Less is more: in a Pokémon game test, an older model saved 413 memory files and won 1 badge. Claude Fable 5 saved only 9 files and won 4.",
        "Dreaming fixes mistakes: Claude wrote down a wrong location in the game and kept getting stuck. After dreaming it caught the error and moved on.",
        "It builds a wiki: on 350,000 internal company files, the score using the wiki alone went from 13% to 48% after 128 rounds of dreaming.",
        "Don’t over instruct: strong models did better when left to decide for themselves what to remember."
      ]},
      {h: "What it means for us"},
      "The agents we build are getting better at learning how we work, and the longer they run, the smarter they get.",
      {h: "Who can use it?"},
      "Dreaming is available for developers in Claude Managed Agents (introduced as a research preview in May)."
    ],
    full_he: [
      "בכל פעם שפותחים שיחה חדשה, ה AI מתחיל מאפס. הזיכרון הוא מה שמאפשר לסוכן AI ללמוד מניסיון, ועכשיו אנטרופיק שיתפה איך זה עובד אצל קלוד.",
      "ב 6 בנובמבר פרסמה אנטרופיק פוסט מחקר בשם \"The components of agent memory\". הוא מסביר איך קלוד שומר את מה שהוא לומד בין שיחה לשיחה, ותהליך שנקרא dreaming (חלימה): בין שיחה לשיחה קלוד עובר על היומנים שלו, מתקן הערות שגויות, כותב חדשות ומסדר את הזיכרון. בדיוק כמו שהמוח שלנו מסדר את היום בזמן שאנחנו ישנים.",
      {h: "מה הם גילו"},
      {list: [
        "פחות זה יותר: במבחן של משחק פוקימון, מודל ישן שמר 413 קבצי זיכרון וזכה בתג אחד. Claude Fable 5 שמר רק 9 קבצים וזכה ב 4.",
        "ה dreaming מתקן טעויות: קלוד רשם מיקום שגוי במשחק ונתקע שוב ושוב. אחרי תהליך החלימה הוא תפס את הטעות והתקדם.",
        "הוא בונה ויקי: על 350,000 קבצים פנימיים של חברה, הציון מהוויקי בלבד עלה מ 13% ל 48% אחרי 128 סבבים של dreaming.",
        "לא להגזים בהוראות: מודלים חזקים הצליחו יותר כשנתנו להם להחליט לבד מה לזכור."
      ]},
      {h: "מה זה אומר לנו"},
      "הסוכנים שאנחנו בונים משתפרים בללמוד איך אנחנו עובדים, וככל שהם רצים יותר זמן, הם נהיים חכמים יותר.",
      {h: "מי יכול להשתמש בזה?"},
      "ה dreaming זמין למפתחים ב Claude Managed Agents (הוצג כ research preview במאי)."
    ],
    link: "https://anthropic.com/research/components-of-agent-memory"
  },
  {
    id: "tencent-biology-risk", date: "2026-11-07", tag: "AI safety",
    image: "assets/stories/tencent-sign.jpg",
    title_en: "Tencent’s AI chief: biology is the next danger zone",
    title_he: "ראש ה AI של טנסנט: הביולוגיה היא אזור הסכנה הבא",
    text_en: "Tencent’s chief AI scientist warned that AI will soon be able to do real harm in biology, days after Tencent released its new open model Hy4.",
    text_he: "המדען הראשי ל AI בטנסנט הזהיר ש AI יוכל בקרוב לגרום נזק אמיתי בביולוגיה, ימים אחרי שטנסנט שחררה את Hy4, המודל הפתוח החדש שלה.",
    do_en: ["Hy4 is an open model you can download and adapt", "When choosing AI tools for your business, check what the company does about safety"],
    do_he: ["Hy4 הוא מודל פתוח שאפשר להוריד ולהתאים", "כשבוחרים כלי AI לעסק, כדאי לבדוק מה החברה עושה בנושא בטיחות"],
    full_en: [
      "AI is already strong enough to cause real harm in cybersecurity, and now one of China’s top AI scientists says biology is next.",
      "On Shabbos (7 November), Yao Shunyu, Tencent’s chief AI scientist, spoke at a science event in Hong Kong. He warned that AI models will soon reach a point where they can do real harm in biology, and that this may be even harder to control than cyber risks. Yao, 29, joined Tencent last year after a year at OpenAI.",
      {img: "assets/stories/yao-shunyu.jpg", alt: "Yao Shunyu speaking"},
      "He spoke just days after Tencent launched Hy4, its new flagship model, on 4 November:",
      {list: [
        "Tencent says it left hacking material out of the training data and trained it on defensive security data instead",
        "It says Hy4 knows a lot about biology, but is weaker than leading models at designing experiments",
        "Hy4 is an open model, anyone can download it and change it"
      ]},
      "Yao said Chinese companies releasing open models must take safety very seriously. He said US companies like Anthropic make a strong case for keeping top models closed, but he thinks a mix of open and closed models works best, because open models also help the defenders.",
      "We live in such a strange world. Imagine the chairman of Boeing standing up and saying their planes are getting really dangerous. They would be grounded the same day. But the AI world is a different world."
    ],
    full_he: [
      "ה AI כבר חזק מספיק כדי לגרום נזק אמיתי בתחום הסייבר, ועכשיו אחד ממדעני ה AI הבכירים בסין אומר שהביולוגיה היא הבאה בתור.",
      "בשבת (7 בנובמבר) דיבר יאו שונייו, המדען הראשי ל AI בטנסנט, באירוע מדע בהונג קונג. הוא הזהיר שמודלי AI יגיעו בקרוב לנקודה שבה הם יוכלו לגרום נזק אמיתי בביולוגיה, ושזה עלול להיות קשה יותר לשליטה מסיכוני הסייבר. יאו, בן 29, הצטרף לטנסנט בשנה שעברה אחרי שנה ב OpenAI.",
      {img: "assets/stories/yao-shunyu.jpg", alt: "יאו שונייו מדבר"},
      "הדברים נאמרו ימים ספורים אחרי שטנסנט השיקה את Hy4, מודל הדגל החדש שלה, ב 4 בנובמבר:",
      {list: [
        "לפי טנסנט, הם הוציאו מנתוני האימון חומר על פריצה, ואימנו אותו במקום זה על נתוני אבטחה הגנתיים",
        "לדבריהם, ל Hy4 יש ידע רחב בביולוגיה, אבל הוא חלש יותר מהמודלים המובילים בתכנון ניסויים",
        "Hy4 הוא מודל פתוח, כל אחד יכול להוריד אותו ולשנות אותו"
      ]},
      "יאו אמר שחברות סיניות שמשחררות מודלים פתוחים חייבות להתייחס לבטיחות ברצינות רבה. לדבריו, חברות אמריקאיות כמו אנטרופיק מציגות טיעון חזק לשמור את המודלים המובילים סגורים, אבל לדעתו שילוב של מודלים פתוחים וסגורים עובד הכי טוב, כי מודלים פתוחים עוזרים גם למגינים.",
      "אנחנו חיים בעולם כל כך מוזר. תחשבו שהיושב ראש של בואינג היה עומד ואומר שהמטוסים שלהם נהיים מסוכנים מאוד. באותו יום היו מקרקעים אותם. אבל עולם ה AI הוא עולם אחר."
    ],
    link: "https://thenextweb.com/news/tencent-yao-shunyu-ai-biology-risk-hy4",
    link2: "https://www.scmp.com/tech/big-tech/article/3373697/ai-will-soon-master-biology-unleashing-new-safety-risks-tencent-ai-chief-warns"
  },
  {
    id: "monday-q3-ai", date: "2026-11-09", tag: "monday.com",
    icon: "assets/tools/monday-icon.png",
    image: "assets/stories/monday-q3.jpg",
    video: "WUj318KELK8", videoAt: 4,
    title_en: "monday.com goes all in on AI: $36 million and 6 million agent interactions",
    title_he: "monday.com הולכת עד הסוף עם AI: 36 מיליון דולר ו 6 מיליון שיחות עם סוכנים",
    text_en: "monday.com reported $377.5 million in quarterly revenue. Its AI products already bring in $36 million a year, and its agents passed 6 million interactions.",
    text_he: "monday.com דיווחה על הכנסות של 377.5 מיליון דולר ברבעון. מוצרי ה AI שלה כבר מכניסים 36 מיליון דולר בשנה, והסוכנים שלה עברו 6 מיליון אינטראקציות.",
    do_en: ["Start learning monday agents now", "Try vibe and AI credits on your boards"],
    do_he: ["להתחיל ללמוד את הסוכנים של monday כבר עכשיו", "לנסות את vibe וקרדיטי ה AI על הבורדים שלכם"],
    full_en: [
      "monday.com, the work platform many of us use every day, is turning itself into an AI company, and the latest numbers show how fast it’s happening.",
      "On 9 November monday.com reported its third quarter results:",
      {list: [
        "Revenue: $377.5 million, up 19% from last year",
        "AI products (AI credits, agents and vibe) now bring in $36 million a year",
        "monday agents passed 6 million interactions in less than two quarters",
        "Record profit margin"
      ]},
      "The two co CEOs, Roy Mann and Eran Zinman, said the company is going through a fundamental change to become AI first. They admitted that a change this big brings some short term bumps, and the outlook for next quarter shows slower growth of about 14%.",
      {h: "What it means for us"},
      "monday is no longer just boards and columns. Agents, vibe and AI credits are becoming the heart of the product, and anyone working on monday should start learning how to use them now.",
      {h: "My take"},
      "Even a company like monday.com understands where the whole world is heading. To stay relevant, they’re putting AI first."
    ],
    full_he: [
      "monday.com, פלטפורמת העבודה שרבים מאיתנו עובדים איתה כל יום, הופכת את עצמה לחברת AI, והמספרים האחרונים מראים כמה מהר זה קורה.",
      "ב 9 בנובמבר פרסמה monday.com את תוצאות הרבעון השלישי:",
      {list: [
        "הכנסות: 377.5 מיליון דולר, עלייה של 19% מהשנה שעברה",
        "מוצרי ה AI (קרדיטים, סוכנים ו vibe) מכניסים כבר 36 מיליון דולר בשנה",
        "הסוכנים של monday עברו 6 מיליון אינטראקציות בפחות משני רבעונים",
        "שולי רווח שיא"
      ]},
      "שני המנכ\"לים, רועי מן וערן זינמן, אמרו שהחברה עוברת שינוי יסודי כדי להפוך ל AI first. הם הודו ששינוי בגודל כזה מביא קשיים בטווח הקצר, והתחזית לרבעון הבא מראה צמיחה איטית יותר, בערך 14%.",
      {h: "מה זה אומר לנו"},
      "monday היא כבר לא רק בורדים ועמודות. הסוכנים, ה vibe וקרדיטי ה AI הופכים ללב המוצר, ומי שעובד עם monday כדאי שיתחיל ללמוד להשתמש בהם כבר עכשיו.",
      {h: "דעתי"},
      "אפילו חברה כמו monday.com מבינה לאן כל העולם הולך, וכדי להישאר רלוונטיים הם דוחפים את ה AI ראשון."
    ],
    links: [
      {url: "https://www.sec.gov/Archives/edgar/data/0001845338/000117891326005085/exhibit_99-1.htm", en: "Q3 2026 results", he: "תוצאות הרבעון השלישי"},
      {url: "https://www.youtube.com/watch?v=WUj318KELK8", en: "Watch the earnings call", he: "צפו בשיחת המשקיעים"},
      {url: "https://s29.q4cdn.com/881027206/files/content_files/Q3-26-Investor-Slides.pdf", en: "Investor presentation", he: "מצגת למשקיעים"}
    ]
  },
  {
    id: "make-waves-26", date: "2026-10-20", tag: "Make",
    icon: "assets/tools/make-icon.png",
    image: "assets/stories/make-waves26.jpg",
    video: "Ew2Jzsr3kB4", videoAt: 3,
    title_en: "Make Waves ‘26: AI agents inside a “glass box”",
    title_he: "Make Waves ‘26: סוכני AI בתוך \"קופסת זכוכית\"",
    text_en: "At its yearly conference in Prague, Make showed how to keep AI agents visible and under control, and announced MakeOS, an upgraded Maia and more.",
    text_he: "בכנס השנתי שלה בפראג, Make הראתה איך לשמור על סוכני AI גלויים ובשליטה, והכריזה על MakeOS, Maia משודרגת ועוד.",
    do_en: ["Build Make automations straight from Claude or ChatGPT", "Let Maia plan first and build only after you approve", "Join the waitlist for MakeOS and Process Intelligence"],
    do_he: ["לבנות אוטומציות ב Make ישר מתוך Claude או ChatGPT", "לתת ל Maia לתכנן קודם ולבנות רק אחרי שאתם מאשרים", "להירשם לרשימת ההמתנה של MakeOS ו Process Intelligence"],
    full_en: [
      "Almost every company has started using AI, but very few can actually see what it’s doing. That was the main message at Make’s big conference this year.",
      "On 19 to 20 October Make held Waves ‘26, its yearly conference, for the first time in Prague, the city where the company started. Around 700 people came for keynotes, live demos and workshops, all about one question: how do you take AI agents from a test to real everyday work?",
      "The big idea is the “glass box”: instead of AI being a black box, every agent and every action should be visible, controlled and reversible.",
      {h: "What they announced"},
      {list: [
        "MakeOS: a new product where all of a company’s AI agents work in one place. You see every agent, what it’s working on, what it costs and who is responsible for it. If an agent tries to go past its limits, it gets blocked and a person is asked. Waitlist for now.",
        "Maia upgraded: Make’s AI assistant now plans first and only builds after you approve, remembers your preferences, and you can paste a screenshot or diagram straight into the chat",
        "Build with Claude or ChatGPT: you can now build Make automations from the AI you already use",
        "Process Intelligence: shows where your team wastes time on manual work and what’s worth automating next. Waitlist",
        "Agent teams: one agent can split tasks across a team of smaller specialist agents",
        "More control: who can use which apps and AI models, private spaces, and a full log of everything a person or agent changed"
      ]},
      {h: "What it means for us"},
      "The question is no longer whether to use AI agents, but how to keep them under control. Make is betting that whoever gives businesses the clearest view of their agents will win."
    ],
    full_he: [
      "כמעט כל חברה כבר התחילה להשתמש ב AI, אבל מעט מאוד חברות באמת רואות מה הוא עושה. זה היה המסר המרכזי בכנס הגדול של Make השנה.",
      "ב 19 עד 20 באוקטובר ערכה Make את Waves ‘26, הכנס השנתי שלה, לראשונה בפראג, העיר שבה החברה התחילה. כ 700 איש הגיעו להרצאות, הדגמות חיות וסדנאות, כולן סביב שאלה אחת: איך לוקחים סוכני AI מניסוי לעבודה אמיתית ביום יום?",
      "הרעיון הגדול הוא \"קופסת זכוכית\": במקום שה AI יהיה קופסה שחורה, כל סוכן וכל פעולה צריכים להיות גלויים, בשליטה, וניתנים לביטול.",
      {h: "מה הם הכריזו"},
      {list: [
        "MakeOS: מוצר חדש שבו כל סוכני ה AI של החברה עובדים במקום אחד. רואים כל סוכן, על מה הוא עובד, כמה הוא עולה ומי אחראי עליו. אם סוכן מנסה לחרוג מהגבולות שלו, הוא נחסם ושואלים בן אדם. כרגע ברשימת המתנה.",
        "Maia משודרגת: העוזרת החכמה של Make מתכננת קודם ובונה רק אחרי שאתה מאשר, זוכרת את ההעדפות שלך, ואפשר להדביק צילום מסך או תרשים ישר לצ'אט",
        "לבנות עם Claude או ChatGPT: אפשר עכשיו לבנות אוטומציות ב Make מתוך ה AI שאתה כבר עובד איתו",
        "Process Intelligence: מראה איפה הצוות מבזבז זמן על עבודה ידנית ומה כדאי לאטמט הבא. ברשימת המתנה",
        "צוותי סוכנים: סוכן אחד יכול לחלק משימות לצוות של סוכנים קטנים ומתמחים",
        "יותר שליטה: מי יכול להשתמש באילו אפליקציות ומודלים, אזורים פרטיים, ותיעוד מלא של כל שינוי שעשה בן אדם או סוכן"
      ]},
      {h: "מה זה אומר לנו"},
      "השאלה כבר לא אם להשתמש בסוכני AI, אלא איך לשמור עליהם בשליטה. Make מהמרת שמי שייתן לעסקים את התמונה הכי ברורה של הסוכנים שלהם, ינצח."
    ],
    links: [
      {url: "https://www.youtube.com/watch?v=Ew2Jzsr3kB4", en: "Watch the keynote", he: "צפו בהרצאה המרכזית"},
      {url: "https://www.make.com/blog/waves26-the-glass-box-for-the-agentic-era", en: "Everything Make announced", he: "כל מה ש Make הכריזה"}
    ]
  },
  {
    id: "prompt-motion", date: "2026-11-10", tag: "Claude",
    icon: "assets/tools/claude.png",
    image: "assets/stories/prompt-motion.jpg",
    title_en: "Anyone can now make animations that took video editors hours",
    title_he: "כל אחד יכול היום ליצור אנימציה שלקחה לעורך וידאו שעות",
    text_en: "Claude can make short animated videos from code. Prompt Motion is a free site with hundreds of them, each with the exact prompt that made it.",
    text_he: "קלוד יודע ליצור סרטוני אנימציה קצרים מקוד. Prompt Motion הוא אתר חינמי עם מאות כאלה, וליד כל אחד הפרומפט המדויק שיצר אותו.",
    do_en: ["Find a video you like and copy its prompt", "Ask Claude to change the colours, text and style for your business", "Save hours of trying and fixing"],
    do_he: ["למצוא סרטון שאוהבים ולהעתיק את הפרומפט", "לבקש מקלוד להתאים צבעים, ניסוח וסגנון לעסק", "לחסוך שעות של ניסיונות ותיקונים"],
    full_en: [
      "Claude can make beautiful animations and short videos. It does not film anything. It writes code that draws every frame, and the computer turns it into a video. This works great for ads, product videos and explainers.",
      {h: "A video I made with Claude"},
      {embed: "https://drive.google.com/file/d/1KjQFpSdjX_5DqUHWQHTzMlxyKnawekm5/preview"},
      "But there is a problem. When you start an animation from nothing, it can take hours. You ask, you look, you change, you ask again. Every change costs time and tokens.",
      "So I found a very useful website: Prompt Motion. It’s free, and it has hundreds of short videos made with Claude, with the exact prompt next to each one.",
      {h: "How to use it"},
      {list: ["Look through the videos and find one you like", "Copy its prompt", "Take it to Claude and ask it to change the colours, the text and the style to fit your business"]},
      "You start from something that already works, so you skip most of the trying and fixing.",
      {h: "Good to know"},
      "The videos on the site were made with Claude Opus 5.5. If you use the free plan or a different AI model, your result may look different.",
      {h: "What it means for us"},
      "You see the result before you start. This saves a lot of time and a lot of tokens."
    ],
    full_he: [
      "קלוד יודע לעשות אנימציות וסרטונים קצרים יפים מאוד. הוא לא מצלם כלום, אלא כותב קוד שמצייר כל פריים, והמחשב הופך את זה לסרטון. זה עובד מצוין לפרסומות, סרטוני מוצר והסברים.",
      {h: "סרטון שעשיתי עם קלוד"},
      {embed: "https://drive.google.com/file/d/1KjQFpSdjX_5DqUHWQHTzMlxyKnawekm5/preview"},
      "אבל יש בעיה. כשמתחילים אנימציה מאפס, זה יכול לקחת שעות. מבקשים, מסתכלים, משנים, מבקשים שוב, וכל שינוי עולה זמן וטוקנים.",
      "לכן מצאתי אתר מאוד שימושי: Prompt Motion. האתר חינמי, ויש בו מאות סרטונים קצרים שנעשו עם קלוד, וליד כל אחד מופיע בדיוק הפרומפט שיצר אותו.",
      {h: "איך משתמשים"},
      {list: ["עוברים על הסרטונים ומוצאים אחד שאוהבים", "מעתיקים את הפרומפט", "לוקחים אותו לקלוד ומבקשים להתאים את הצבעים, הניסוח והסגנון לעסק שלך"]},
      "מתחילים ממשהו שכבר עובד, וככה מדלגים על רוב הניסיונות והתיקונים.",
      {h: "חשוב לדעת"},
      "הסרטונים באתר נעשו עם Claude Opus 5.5. מי שמשתמש בגרסה החינמית או במודל אחר, יכול לקבל תוצאה שונה.",
      {h: "מה זה אומר לנו"},
      "רואים את התוצאה עוד לפני שמתחילים. זה חוסך הרבה מאוד זמן והרבה מאוד טוקנים."
    ],
    links: [
      {url: "https://prompt-motion.com/", en: "Prompt Motion", he: "Prompt Motion"},
      {url: "https://drive.google.com/file/d/1KjQFpSdjX_5DqUHWQHTzMlxyKnawekm5/view", en: "My video on Google Drive", he: "הסרטון שלי ב Google Drive"}
    ]
  },
  {
    id: "binance-hack", date: "2026-11-03", tag: "Security",
    image: "assets/stories/binance-hack.jpg",
    title_en: "$6.3 billion stolen from Binance, and it started with a Google search",
    title_he: "6.3 מיליארד דולר נגנבו מבינאנס, והכל התחיל בחיפוש בגוגל",
    text_en: "Hackers stole about $6.34 billion from Binance. It did not start with clever hacking, but with a fake download and a fake job interview.",
    text_he: "האקרים גנבו כ 6.34 מיליארד דולר מבינאנס. זה לא התחיל בפריצה מתוחכמת, אלא בהורדה מזויפת ובראיון עבודה מזויף.",
    do_en: ["Only download apps from the official website, not from a Google result", "If a \"job interview\" asks you to download something, stop"],
    do_he: ["להוריד אפליקציות רק מהאתר הרשמי, לא מתוצאה בגוגל", "אם \"ראיון עבודה\" מבקש להוריד משהו, לעצור"],
    full_en: [
      "The biggest crypto theft ever did not start with clever hacking. It started with a download and a fake job interview.",
      "On 29 October, hackers stole about $6.34 billion from Binance, the biggest crypto exchange in the world. The FBI says North Korea was behind it. On 3 November Binance shared how it happened:",
      {list: [
        "June: An engineer searched Google for a popular AI coding tool and downloaded a fake version. Binance caught it and changed his computer, but the hackers already knew who was on his team.",
        "September: Another engineer got a job offer on a real job website. After two video interviews, he was asked to download a \"test task\" to his work computer. It had a hidden virus inside.",
        "20 October: From that computer, the hackers used Binance’s own internal AI tool to get into two more engineers’ computers. On one of them they found a key that could control the money system.",
        "29 October: They used that key to send out the money. One wallet was emptied in under four minutes."
      ]},
      "The good news: Binance says it will cover the loss itself, not its customers. About $2.85 billion has already been frozen or stopped.",
      {h: "What it means for us"},
      "You don’t need to be a big company to learn from this. Only download apps from the official website, not from a Google result. And if a \"job interview\" asks you to download something, stop."
    ],
    full_he: [
      "הגניבה הגדולה ביותר בעולם הקריפטו לא התחילה בפריצה מתוחכמת. היא התחילה בהורדה של קובץ ובראיון עבודה מזויף.",
      "ב 29 באוקטובר האקרים גנבו כ 6.34 מיליארד דולר מבינאנס, בורסת הקריפטו הגדולה בעולם. לפי ה FBI, צפון קוריאה עומדת מאחורי זה. ב 3 בנובמבר בינאנס פרסמה איך זה קרה:",
      {list: [
        "יוני: מהנדס חיפש בגוגל כלי AI פופולרי לכתיבת קוד, והוריד גרסה מזויפת. בינאנס תפסה את זה והחליפה לו את המחשב, אבל ההאקרים כבר ידעו מי נמצא בצוות שלו.",
        "ספטמבר: מהנדס אחר קיבל הצעת עבודה באתר דרושים אמיתי. אחרי שני ראיונות בווידאו, ביקשו ממנו להוריד \"משימת מבחן\" למחשב העבודה שלו. בתוכה הסתתר וירוס.",
        "20 באוקטובר: מהמחשב הזה ההאקרים השתמשו בכלי ה AI הפנימי של בינאנס עצמה, ונכנסו למחשבים של עוד שני מהנדסים. באחד מהם הם מצאו מפתח שיכול לשלוט במערכת הכספים.",
        "29 באוקטובר: הם השתמשו במפתח כדי להוציא את הכסף. ארנק אחד התרוקן בפחות מארבע דקות."
      ]},
      "החדשות הטובות: בינאנס אומרת שהיא תכסה את ההפסד בעצמה, ולא הלקוחות שלה. כ 2.85 מיליארד דולר כבר הוקפאו או נעצרו.",
      {h: "מה זה אומר לנו"},
      "לא צריך להיות חברה גדולה כדי ללמוד מזה. תורידו אפליקציות רק מהאתר הרשמי, לא מתוצאה בגוגל. ואם \"ראיון עבודה\" מבקש מכם להוריד משהו, תעצרו."
    ],
    links: [
      {url: "https://www.gncrypto.news/news/binance-traces-6-34b-hack-six-month-cyber-campaign/", en: "How the hack happened", he: "איך הפריצה קרתה"},
      {url: "https://www.theblock.co/news/business/2026-10-30-binance-hack-largest-crypto-hack-north-korea-432225", en: "Full timeline", he: "ציר הזמן המלא"}
    ]
  },
  {
    id: "uber-ai-agents", date: "2026-11-04", tag: "AI agents",
    image: "assets/stories/uber-agents.jpg",
    title_en: "Uber: AI agents booked only 4 rides out of 320 million",
    title_he: "אובר: סוכני AI הזמינו רק 4 נסיעות מתוך 320 מיליון",
    text_en: "Everyone talks about AI agents that will do everything for us. Uber just shared the real numbers, and they are tiny.",
    text_he: "כולם מדברים על סוכני AI שיעשו הכל בשבילנו. אובר פרסמה עכשיו את המספרים האמיתיים, והם זעירים.",
    do_en: ["Use AI agents for long, boring jobs", "For quick things you already do in a few taps, keep using the app"],
    do_he: ["להשתמש בסוכני AI לעבודות ארוכות ומשעממות", "לדברים מהירים של כמה לחיצות, להמשיך עם האפליקציה"],
    full_en: [
      "Everyone talks about AI agents that will do everything for us. Uber just shared the real numbers.",
      "In its busiest week of October, Uber and Uber Eats handled about 320 million rides and orders. How many came from AI agents?",
      {list: ["Rides: 4", "Food orders: about 500"]},
      "DoorDash had the same story: only a few hundred orders from AI agents, out of about a billion in three months.",
      "Why so few? Uber’s CEO explained: booking a ride in the app takes about 50 seconds, and ordering your usual food takes about 90 seconds. An AI agent does not really save time here.",
      "Uber still believes agents will grow, and says every big AI company is talking to them.",
      {h: "What it means for us"},
      "AI agents are great for long, boring jobs. For quick things you already do in a few taps, the app still wins."
    ],
    full_he: [
      "כולם מדברים על סוכני AI שיעשו הכל בשבילנו. אובר פרסמה עכשיו את המספרים האמיתיים.",
      "בשבוע העמוס ביותר שלה באוקטובר, אובר ו Uber Eats טיפלו בכ 320 מיליון נסיעות והזמנות. כמה מהן הגיעו מסוכני AI?",
      {list: ["נסיעות: 4", "הזמנות אוכל: כ 500"]},
      "גם ב DoorDash אותו סיפור: רק כמה מאות הזמנות מסוכני AI, מתוך כמיליארד בשלושה חודשים.",
      "למה כל כך מעט? המנכ\"ל של אובר הסביר: להזמין נסיעה באפליקציה לוקח כ 50 שניות, ולהזמין את האוכל הקבוע כ 90 שניות. סוכן AI לא באמת חוסך כאן זמן.",
      "אובר עדיין מאמינה שהסוכנים יגדלו, ואומרת שכל חברות ה AI הגדולות מדברות איתה.",
      {h: "מה זה אומר לנו"},
      "סוכני AI מצוינים לעבודות ארוכות ומשעממות. לדברים מהירים שאתה כבר עושה בכמה לחיצות, האפליקציה עדיין מנצחת."
    ],
    links: [
      {url: "https://tech.yahoo.com/transportation/articles/almost-no-one-uses-ai-215601578.html", en: "TechCrunch via Yahoo", he: "TechCrunch דרך Yahoo"}
    ]
  },
  {
    id: "claude-fable-5-2", date: "2026-11-09", tag: "Claude",
    icon: "assets/tools/claude.png",
    image: "assets/stories/fable-5-2.jpg",
    video: "FMbXUxn_nBw", videoAt: 1,
    title_en: "Anthropic launches Claude Fable 5.2: strong, but not for every job",
    title_he: "Anthropic משיקה את Claude Fable 5.2: חזק, אבל לא לכל משימה",
    text_en: "Anthropic released Claude Fable 5.2, its most powerful public AI model. It can build a whole game from one prompt, but for everyday work Opus 5.5 is often just as good.",
    text_he: "Anthropic השיקה את Claude Fable 5.2, מודל ה־AI הכי חזק שלה שפתוח לציבור. הוא יכול לבנות משחק שלם מפרומפט אחד, אבל לעבודה היומיומית Opus 5.5 לרוב טוב באותה מידה.",
    do_en: ["Use Fable for big jobs: a project plan, a full website, a game or a design", "Use Opus 5.5 for everyday work, to save your limit", "On Pro? Try it at no extra cost until 16 November"],
    do_he: ["להשתמש ב־Fable לעבודות גדולות: תכנון פרויקט, אתר שלם, משחק או עיצוב", "להשתמש ב־Opus 5.5 לעבודה היומיומית, כדי לשמור על המכסה", "במנוי Pro? לנסות בלי תוספת תשלום עד 16 בנובמבר"],
    full_en: [
      "On 9 November, Anthropic released Claude Fable 5.2, its most powerful public AI model. It is for paid users only (Pro, Max, Ultra, Team and Enterprise).",
      {h: "What users are showing"},
      {list: [
        "A full game from one prompt. An Anthropic engineer gave it one short prompt. It worked alone for about 8 hours and built a 3D shooting game, with its own models, sounds and textures. The cost was about $550 in API prices.",
        "It started a business. Ethan Mollick, a professor at Wharton, asked it to start a business that makes $20,000 a year. It looked at 22 ideas and chose one.",
        "It hacked a keyboard. It turned a small USB keyboard into a game console with six games. There were no instructions online. It read the code and worked it out by itself.",
        "Big maths. Anthropic says 1,000 Fable agents put the proof of Fermat’s Last Theorem into a form a computer can check, in 30 hours."
      ]},
      {h: "But it is not for everything"},
      {list: [
        "For normal coding, many users see little difference from Opus 5.5. One tester ran 30 coding tasks. Both models solved 26.",
        "Where it is much better: planning, design, drawing and 3D.",
        "It uses your limit fast. Fable can use only up to half of your weekly limit."
      ]},
      {h: "What can you do with it?"},
      {list: [
        "On the Pro plan? You can try it at no extra cost until 16 November.",
        "Use Fable for big jobs: planning a project, a full website, a game or a design.",
        "Use Opus 5.5 for everyday work, to save your limit.",
        "Tip: tell it clearly what “finished” looks like."
      ]}
    ],
    full_he: [
      "ב־9 בנובמבר Anthropic השיקה את Claude Fable 5.2, מודל ה־AI הכי חזק שלה שפתוח לציבור. הוא זמין רק למנויים בתשלום (Pro, Max, Ultra, Team ו־Enterprise).",
      {h: "מה משתמשים מראים"},
      {list: [
        "משחק שלם מפרומפט אחד. מהנדס ב־Anthropic נתן לו פרומפט קצר אחד. המודל עבד לבד בערך 8 שעות ובנה משחק יריות בתלת־ממד, כולל המודלים, הצלילים והטקסטורות. העלות הייתה בערך 550 דולר לפי מחירי API.",
        "הוא הקים עסק. הפרופסור Ethan Mollick מוורטון ביקש ממנו להקים עסק שיכניס 20,000 דולר בשנה. המודל בדק 22 רעיונות ובחר אחד.",
        "הוא \"פרץ\" מקלדת. הוא הפך מקלדת USB קטנה לקונסולת משחקים עם שישה משחקים. לא היו הוראות ברשת, הוא קרא את הקוד והבין לבד.",
        "מתמטיקה גדולה. לפי Anthropic, 1,000 סוכני Fable העבירו את ההוכחה של המשפט האחרון של פרמה לצורה שמחשב יכול לבדוק, תוך 30 שעות."
      ]},
      {h: "אבל הוא לא לכל דבר"},
      {list: [
        "בקוד רגיל, הרבה משתמשים כמעט לא רואים הבדל מול Opus 5.5. בודק אחד הריץ 30 משימות קוד, ושני המודלים פתרו 26.",
        "איפה הוא באמת טוב יותר: תכנון, עיצוב, ציור ותלת־ממד.",
        "הוא גומר את המכסה מהר. Fable יכול לנצל לכל היותר חצי מהמכסה השבועית."
      ]},
      {h: "מה אפשר לעשות עם זה?"},
      {list: [
        "במנוי Pro? אפשר לנסות אותו בלי תוספת תשלום עד 16 בנובמבר.",
        "להשתמש ב־Fable לעבודות גדולות: תכנון פרויקט, אתר שלם, משחק או עיצוב.",
        "להשתמש ב־Opus 5.5 לעבודה היומיומית, כדי לשמור על המכסה.",
        "טיפ: להגיד לו בבירור איך נראית העבודה כשהיא גמורה."
      ]}
    ],
    links: [
      {url: "https://www.anthropic.com/claude-fable-and-mythos-5-2", en: "anthropic.com", he: "anthropic.com"},
      {url: "https://www.youtube.com/watch?v=FMbXUxn_nBw", en: "Watch the video", he: "צפו בסרטון"}
    ]
  }
];
