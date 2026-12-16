# . sh

```
 ~ % curl -sSL https://docs.iyear.me/tdl/install.sh | sudo bash

Using downloader: wget
Target version: v0.20.4
Downloading tdl from https://github.com/iyear/tdl/releases/download/v0.20.4/tdl_Linux_64bit.tar.gz
-                                 100%[===========================================================>]  13.53M  1.82MB/s    in 8.6s
tdl installed successfully! Location: /usr/local/bin/tdl
Run 'tdl' to get started
To get started with tdl, please visit https://docs.iyear.me/tdl
```

```
 ~ % tdl
Telegram Downloader, but more than a downloader

Usage:
  tdl [command]

Account related
  backup    Backup your data
  login     Login to Telegram
  migrate   Migrate your current data to another storage
  recover   Recover your data

Tools
  chat      A set of chat tools
  download  Download anything from Telegram (protected) chat
  extension Manage tdl extensions
  forward   Forward messages with automatic fallback and message routing
  upload    Upload anything to Telegram

Extensions

Additional Commands:
  completion Generate the autocompletion script for the specified shell
  help      Help about any command
  version   Check the version info

Flags:
      --debug                        enable debug mode
      --delay duration               delay between each task, zero means no delay
      --disable-progress-ps          disable progress ps, which may cause display issues in some terminals
  -h, --help                         help for tdl
  -l, --limit int                    max number of concurrent tasks (default 2)
  -n, --ns string                    namespace for Telegram session (default "default")
      --ntp string                   ntp server host, if not set, use system time
      --pool int                     specify the size of the DC pool, zero means infinity (default 8)
      --proxy string                 proxy address, format: protocol://username:password@host:port
      --reconnect-timeout duration   Telegram client reconnection backoff timeout, infinite if set to 0 (default 5m0s)
      --storage stringToString       storage options, format: type=driver,key1=value1,key2=value2. Available drivers: [legacy,bolt,file] (default [path=/home/fira/.tdl/data,type=bolt])
  -t, --threads int                  max threads for transfer one item (default 4)

Use "tdl [command] --help" for more information about a command.
 ~ % tdl login
WARN: If data exists in the namespace, data will be overwritten
Error: no data found in possible paths, please specify path to Telegram Desktop directory with `-d` flag
 ~ % tdl login -T qr
WARN: If data exists in the namespace, data will be overwritten
Scan QR code with your Telegram app...
Login successfully! ID: 2095978602, Username: firavoyage
 ~ %
```

```
 ~ % tdl chat ls
ID         Type     VisibleName          Username             Topics
1184854241 group    讨论讨论w            -                    -
2009660546 group    雪织风 ❄️             -                    -
2459993571 group    Windy's Abyss        -                    -
3064454690 group    黑客少女后勤团✨     -                    -
2976506592 channel  precious             thepreciouschin      -
2577182144 group    碗橱                 -                    -
1320136548 group    wss://rynco.me/di... -                    -
2336595144 channel  Nickel 的星空        -                    -
2393019718 group    Fragrance.moe # P... -                    -
3899165706 channel  sns                  fira_sns             -
1939720924 group    鲲的 Galgame 大尾... -                    -
1529110854 group    喵                   -                    -
3707859362 group    Arkloop              -                    -
1870858408 group    詩音閣               ScarletKc_Group      -
2502727045 group    Hat's Public Chat    -                    -
2267842815 channel  啊呀纳米饿饿饿🍖🍖🍖 ayanami_rin          -
1125107539 channel  在花🎗️科技圈🎄        -                    -
8038761656 private  Verdie Richmond      akXmQs               -
2917370048 channel  VZCAFE               -                    -
1184700809 channel  苹果测试工程师的日常 xixihealth           -
2155057858 channel  【李老师不是你老...  lilaoshibushinila... -
1174268308 channel  Hacker News          yahnc                -
1902913968 group    Aicu聊天群           aicu_buzz            -
2403113579 group    難道我是一隻很壞...  hsnNeko              -
1934386605 group    Hexenzirkel Chatt... -                    -
3767048038 group    Project Memoh        memohai              -
1676437063 group    小亦的魔法花园🪄     -                    -
1765879434 channel  花火大会@Official... SparkleShowOfficial  -
2480201240 group    Hydrogen[SFW]        -                    -
2109051015 group    蝶依的小木屋         -                    1: 蝶依的小木屋, 21941: 技术讨论
1020923877 channel  Hacker News          hacker_news_feed     -
2673733731 channel  HAT's Public Chan... hatschannel          -
1184216201 channel  iBug Thought �       iBugThought          -
1466835758 channel  黑洞资源笔记         piracy6              -
2128178115 channel  CW的传播媒介         CrankyWellcoomee     -
1373798556 group    真紅真紅真           -                    -
1733855752 channel  Steven 的摸鱼日记    stv_diary            -
1777843894 channel  我喜欢你             -                    -
2110335024 channel  [图记]云游猫         tearstainsnyco       -
3146805510 group    逍遥谷分谷           -                    -
1833253016 channel  yihong0618 和朋友... hyi0618              -
2110449155 channel  Hacker News 摘要     hacker_news_zh       -
1318420612 channel  Frost's Notes        fming_weekly         -
2603709167 channel  Oh DonZ's 灵车Stu... ohdonzsstuff         -
1909012173 channel  知乎大巴扎           zhihu_bazaar         -
1182568527 channel  vx-underground       vxunderground        -
2033305193 group    群主？撅了！🥰       -                    -
2687439904 group    清蒸炒瓜瓜🍉🍉🍉     PigCommander         -
1374920454 channel  今天abc看了啥🤔      abcthoughts          -
3578884673 channel  皮套狗电视台         vutuber              -
1364967164 channel  天才魔法少女         haddsddd             -
1907878060 channel  Il Harper            ilharper             -
1459082815 channel  Welcome to the Bl... ThyBlackParade       -
3276329140 group    Summit's Life Lab... lifelabresearchers   -
3222234197 channel  Summit's Life Lab    summitlifelab        -
1918532532 channel  ご注文はうさぎで...  order_usagi          -
3707189464 group    詩織網路 試製原型... -                    -
3838102791 channel  詩織網路 自動廣播機  shiorinetwork_c      -
3986601229 group    老唐高数交流群       tywgroup             -
1119983390 channel  荔枝木               lychee_wood          -
1570578195 channel  Ziyao Channel | ...  ziyao233channel      -
1782968835 channel  TinyReadiviearning   TinySnowDeprecate... -
1386155578 channel  鸥 Billchan 鸥 🍟... billchenla           -
5863195864 private  Yanbo GMT+8 @Work... yanbowang            -
1246300139 channel  南国微雪 | 一切，... TinySnow4Yi          -
1432641478 channel  U.M.R Has Somethi... umr_has_something... -
1305205308 channel  &'a ::rynco::Unti... rynif                -
1223913050 group    冷曦喵の猫窝         -                    -
1437106036 group    易姐の红魔馆 > 发... -                    -
1202976193 channel  高先生的开发碎碎...  mr_gao_it_words      -
4377249380 group    咕咕大群             -                    -
1361770860 group    MBRjun Cluster👑     MBRCluster           -
4404597067 channel  小桂桂的回忆录 📒    azanyanko            -
1522488550 channel  wibus 滴Channel 😘   wibusChannel         -
1323083027 channel  rvalue的生草日常     rvalue_daily         -
1837750245 channel  Rosmontis-迷迭香...  -                    -
1218905299 channel  张晋涛的 TIL         moelove9020          -
1947803864 group    none —— 闲聊欢迎     -                    -
1913173925 channel  less♾️                huigeLife            -
1344172945 group    OI Wiki's Friends    -                    -
4331962715 channel  未知生物观察地|em... krkrdkdk_reboot      -
1066873452 group    水族馆与大赛马场 ... -                    -
2618460815 channel  沪爷冲击             superonseashock      -
3876526569 channel  铸造世界：卢修斯     Lucius40k            -
1176483637 group    Virtual Judge        -                    -
3067480059 channel  TranSOnly / TS0      Trans0nly            -
3783354089 channel  自说自话的刘猫猫...  seemed_to_life       -
1880406657 channel  北雁云依乱说话       b3y_official         -
1300820545 channel  TuskedE0's Channel   TuskedEvening0Cha... -
3860338488 group    轻小说文库           wk8app               -
1834813463 group    阡陌中的向阳花 🌻    -                    -
1881077327 channel  阡陌之中 向阳生长... field_sunflower_A... -
2192426444 channel  SESSのNO#TIMES       -                    -
2263876172 group    墙外聪明吧联盟       -                    -
1984342916 channel  凯露酱的朋友圈       HakureiKyaru         -
2199181372 channel  Pictures             -                    -
1215852602 channel  emit Light();        idawnlightc          -
1566705991 channel  Rua~rua~猫猫球       catttballl           -
1283701973 channel  厘米碎碎念           limisay              -
1623659169 channel  宁宁の日常           -                    -
2106315819 channel  我们站在医学退步...  -                    -
2056921890 channel  星野酱的个人频道     -                    -
3125019587 channel  森林猫殿 | Channe... forest_neko_hall     -
1820371480 channel  未題名の四月と海     acherkrau            -
2387132099 channel  47                   Leetheone            -
1439176892 channel  喵喵小喵喵           MeowMiniMeow         -
1335406586 channel  Beta Info English    betainfoen           -
2101785339 group    KitaujiSub Anime ... -                    -
1407676031 channel  Useless Ideas        uselessideas         -
1236124709 group    Librian ssh喵喵喵... -                    -
1303076964 group    [STWP] channel chat  saveweb_chat         -
1172185382 channel  tcejorP beW eht evaS saveweb              -
2291587419 channel  苏酱的碎碎念喵w~     Azhu_Channel         -
1847289706 channel  Xray UI              XrayUI               -
2353928340 channel  碗 Channel           tcdw_channel         -
2018232620 channel  小思の小空间         balabalabalabalab... -
1276014826 channel  特菈的日常与奇迹     dailytella           -
3154856018 channel  朋友们和张慧         dinahzhang           -
2245980692 group    社会支持中心         -                    -
2026566549 channel  只是用来说话的频道   seishin_konran       -
1918668017 group    floating dreamscape. -                    -
1612601558 group    murasaki channel'... -                    -
1723886965 channel  在十九岁的小孩上 ... gzx7301              -
5259706368 private  柏园猫               baiyuanneko          -
1583511724 channel  好耶，是易姐姐！     -                    -
1087627796 channel  Soha 的日常          sohadays             -
1338193436 channel  cosine - 前端人の... cosine_front_end     -
2212657569 channel  柜子的 Teleblog ...  -                    -
2014163422 channel  千雪的咖啡厅 | Mi... -                    -
76866577   private  SnowOnion Lee        snowonion            -
1409779106 channel  blowin’ in the wind  blowind              -
2021785011 channel  米汀Nagisa           nagisa_vup           -
1337634807 channel  Codeforces Official  codeforces_official  -
1187581066 channel  希特乐乐             NyarimeW             -
2182932228 channel  知止                 ciceros_self_talk    -
1570490524 group    お可愛いこと。       -                    -
2806787753 channel  /var/log/neko/Ama... -                    -
1407660937 channel  Anyway.Now           anwnews              -
1417141636 channel  文件专偷助手 (fea... -                    -
3914701760 channel  No Steve Model (...  NoSteveModel         -
1089458590 channel  冰琳的冰雪之域       icyzone              -
1356734595 channel  yzqzss|一座桥在水... yzqzss_note          -
1472886346 channel  ChrAlpha’s Channel   ChrAlphaChannel      -
1558944291 channel  夏鸢的碎碎念..       XiaYuanLife          -
8819733092 private  咕咕 咕              -                    -
2134049399 channel  蝶依的碎碎念         -                    -
3786764665 group    Fodesu的乐园         -                    -
1546719025 channel  冷曦的喵喵小屋       END_Rasu             -
1943235883 channel  孟古一的日常🏳️‍⚧️🛠      -                    -
2634984205 channel  时间向前扭曲         TimeWarpForward      -
2298742355 group    KanadeDX🟣           -                    -
2919393396 channel  SLime的日常          sl1medaily           -
3749042363 channel  水母频道             channel_amberjell... -
3718056551 channel  //Fractured_Space... ReikouChannel        -
2280927535 group    📦箱子今天入葬了没   acboxlol             -
5957030043 private  清凤                 chiffoncha           -
7724986560 private  0x24a                neko_0x24a           -
3993328299 channel  ref                  fira_ref             -
1207765290 channel  帆室邻               FanKetchup           -
1853633861 channel  橘橘橘子汁 & 🍊      microblock_pub       -
7134406578 private  YuKi🍥OverDose🏳️‍⚧️     YuKi520qaq           -
1973081404 channel  Leetao’s Space       leetao_space         -
1366005620 channel  「琴梨梨的瓜田」     qinlilibeta          -
1253941298 channel  黑客少女的日常 TH... vtbcyan              -
2153251732 channel  白の后花园           moeshiro             -
1678847101 channel  新叶喵的话           liaotalk             -
2095411835 channel  画稿纸匣             DevelopingPaintin... -
3987598012 channel  すｽむ! ね*こﾐョお... myonya_channel       -
2212033208 channel  🐱 缅因猫投喂指南 🧭 MaineCoonFeeder      -
1502227126 channel  NT³的自吹自擂        nt_cubic             -
1870963610 channel  没有太多意义的角落   AprCorner            -
8080703560 private  Home＆社ユ庫機器ん   HomeSGKBOT           -
3026692370 channel  LinYun's Life 林云窝 LinYunChannel        -
1659936071 group    ENOENT               clk_ignore_unused    -
3981320482 channel  Hyoban 的旅行日记    hyoban_travel        -
2068239957 channel  极地萤火 (橙子) |... alampy_feed          -
1522114251 channel  芋头今天吃什么😺     whatdoespotatoeat... -
1745306982 channel  椰羊                 Wang_Xiaomei         -
1467706141 channel  白水纪食             whiteeating          -
1163920983 channel  青鸟的频道           bluebird_channel     -
2630695835 channel  Sky's Daily          skys_daily           -
2817256395 channel  单线程大摆锤         repsiace             -
1507938366 channel  盐酸乙酰胆碱         teb1e                -
2567140444 channel  Moonrend 斩月        MoonrendLLC          -
1263469252 channel  知夜小窝             -                    -
2647357262 channel  菠萝油与天光墟       pipeapplebun         -
2781610023 channel  橙昔会犯错           -                    -
1731486503 channel  Sotr.link()          sotr_link            -
1152810830 channel  YearProgress         YearProgress         -
1724839969 channel  清蒸协会🙏           MtFAllahuakbar       -
3900142823 channel  Paste                fira_paste           -
2108580787 private  Steven Lynn          stvlynn              -
2516946034 channel  神户小鸟の秘密花园   kotoriSecretGarden   -
1518215762 channel  /home/sako           sakocathomes         -
1961333472 channel  liblemonneko-1.0-... action_log_of_52n    -
1875175632 channel  omi 的留言板         -                    -
1397953456 channel  Codyの杂货铺         -                    -
1751224439 channel  Aris和他的胡言乱语   -                    -
2378264574 group    ichiyo@twilight:~$ _ -                    -
1930411780 channel  Xuanwo's Tweets      xuanwo_tweets        -
2081234833 channel  Permission Denied    username_403_channel -
1079587764 group    大家都在嘶哈嘶哈     prpr233              -
1728915241 channel  Liet 跑来跑去        -                    -
4388089541 channel  🐑的#NSFW            GoatNSFW0            -
1448569068 channel  Hello, Alone🇺🇳☮️🕊     shanoa_esc           -
1791816544 channel  #山前今天吃什麼      xdels                -
2311259467 channel  残片                 ZN9Fragments         -
1348737199 channel  Well Honey's Channel well_honey_channel   -
1501847602 channel  tjk's trail.         -                    -
2290324956 channel  DisconnectBH Home    -                    -
3359018792 channel  咕咕嘎嘎             moss_between_clouds  -
4398832601 channel  心樱的SRS记录 411... -                    -
2068148069 channel  Andy's Blog          andy_zhang_blog      -
1006503122 channel  Pavel Durov          -                    -
2742221106 group    猫玩儿桌游           -                    49: 信息, 1: 猫闹, 17: 战报, 156: 神秘分享
1170774067 channel  Baoshuo's Channel    renbaoshuo           -
2085129714 channel  AkiChan's channel    sbgatools            -
1171123781 channel  Arch Linux Chines... archlinuxcn          -
1662151728 channel  小亦今天看了什么     -                    -
1647167965 channel  前进报               vorwarts_2023        -
1113715243 channel  Manjusaka 的碎碎...  ManjusakaH           -
9299805927 private  Ani                  ani_fira_bot         -
8695708291 private  Animates             -                    -
2012016635 channel  什么都往里面塞！     hutao_space          -
1649733200 channel  雨里下着薄荷🍀@大雪  soilzhuu             -
1996983708 private  Wibus Wee            wibus_wee            -
2494021445 channel  小羽の小貓窩         meowfeather          -
6786336589 private  Bynn智能机（Bot）    byn01bot             -
1390279324 private  Pio Wonsler | 真...  piowonsler           -
1232868242 channel  摸鱼集市             plonii               -
3657816767 group    翎今天晚上吃什么     -                    -
1159878656 channel  南宫雪珊             vvb2060_Channel      -
1901395318 group    hsn的小裙子          -                    -
1294263184 channel  仓鼠窝               cangshuwo            -
3954391069 group    Oh My GitHub         ohmygithub           -
1552152110 group    洛灵的猫猫国         -                    -
2104163498 channel  洛灵国               luolingow            -
6725703168 private  腐竹喵               Miyu00Z              -
2551397198 channel  Coia's Lab 🍥🏳️‍⚧️      -                    -
1551844545 channel  kMBRjund/0 🧊        MBRjunDaily          -
3181874337 channel  Equilibrium.Colle... -                    -
1517908036 channel  Maplef 的日常和碎... maplef_daily         -
2389856262 channel  Lee的摸鱼日常        leetfss              -
2617111703 channel  Development log a... xyamzw               -
2615289992 channel  起きて📢             okitemai             -
1139852797 channel  DBin_K 🤯 Tingle ... DBinKBB              -
8472544517 private  shelf                firashelfbot         -
1255305052 channel  Hongbo的86400秒      HongboChn            -
2475960289 channel  黄花菜都凉了         daylily_channel      -
6443662966 private  Syoook               sl1melol             -
1993519978 channel  Natsume Mio Channel  -                    -
4367032473 channel  karminor📢           k_0999999            -
4424824328 channel                      -                    -
6069244508 private  Acbox Neko           acboxawa             -
1191767119 channel  小桂桂的回忆录 📒    azaneko              -
1899189216 channel  Akasha Terminal: ... AkashaTerminal       -
1835196897 channel  鲲 Galgame 频道      KUNGalgameChannel    -
1942046735 private  渴望怜爱的 むらさ... murasaki_7301        -
3633425276 channel  Fodesu的日常         fodeau               -
1886177982 channel  hsn.recipe           -                    -
1381902428 private  夏和                 Xiahe173             -
1340985646 channel  Haruhi的日常         haruhi_channel       -
4296129596 channel  從0開始的開發→測...  -                    -
1613650110 private  rpool/MBR            MBRjun               -
6842859281 private  洛水天依 蝶依        luotianyi_butterfly  -
1071507... group    盐酸乙酰胆碱 Mess... -                    -
2331068091 channel  AyuGram Releases     AyuGramReleases      -
1681341595 channel  nmBot 频道           nmbotchannel         -
3288509827 channel  詩帆の水世界         mizusekaiWorld       -
1367630224 channel  不 文 爱 频 道       -                    -
3139403247 channel  晴天细语             HaruAmamiyaChannel   -
1427023172 channel  keikoの摸鱼日志 [... keikolog             -
2106100374 channel  真红的频道           upsetgal             -
2177150819 channel  Pictures             gsmc_pics            -
1658499619 channel  白水纪行             whitetravel          -
1843254842 channel  𝐕𝐓𝐮𝐛𝐞𝐫中の人         VTBs_irl             -
3893180168 channel  SoilZhu 今天和 ll... talkwithllm          -
4372332985 group    MAi Deluxe           MAi_Deluxe           -
2145765674 channel  Fossify              fossify              -
3942361860 channel  algorithm_daily_o... algorithm_daily_o... -
1992796857 channel  朝色的 Cross Dres... zhaose_crossdressing -
2112780557 private  王小美 Ganyu         Ganyu_Genshin        -
1072615... group    起きて📢 Messages    -                    -
1778185820 private  斬風千雪 ❄️           FlowingSnow          -
1311872089 channel  凌莞的奇奇怪怪的分享 ttyUSB0w             -
3610767660 group    ≡ω≡                  house_between_clouds 2: 好看的, 1: General, 3: 还是好看的, 4: 收集
1130234396 channel  未命名频道           YukariChannel        -
6123016975 private  Messages Bundler     MessagesBundlerBot   -
1691848358 private  Chris Zhang          chriszhang8390       -
2814171850 channel  AdventureX 合订本    adventurex_book      -
1918859997 private  Yuko_古一            mengguyi             -
1299362084 private  神樂坂苏酱 阿朱喵    Azhuww               -
8013609159 private  Victrix 🏳️‍⚧️ "VZstl... VZstless             -
2050241812 private  悟元 孙              wuyuandev            -
6174393604 private  Wen                  dex2oat              -
3353330629 channel  清凤正在🐱叫         chiffon_space        -
5103710193 group    老唐TG群             -                    -
5221515386 private  Nickel Angel✨       Nickel_Angel         -
5205827913 private  森林与咖啡与床头柜   fc90d                -
690324186  private  ACh Sulfate -Xzyg... Auride               -
1317371455 private  daylily 📨           daylilies            -
7240334252 private  Sakugar              Sakugar_sk           -
3908669411 channel  小雨的导航站喵       seele_2345           -
2095978602 private  f                    firavoyage           -
3830247931 channel  journal              journal_md           -
2042239636 channel  Neverland            wey_gu               -
7747408940 private  Haru                 HaruHyac1nth         -
3076887155 channel  雪🌨屋🏳‍⚧🏳‍🌈            SnowHouse520         -
7385913801 private  Kazahana Ichiyo |... Kazahana_Ichiyo      -
135927227  private  纯小亦               chunxiaoyi           -
1614302080 channel  MtF.wiki 中文频道    MtFwiki              -
1967166444 private  胡桃                 zyf2007              -
1700463208 private  秋葉                 AkihaBot             -
5081882504 private  🎤                   voice_tools_bot      -
1271266957 private  Replies              replies              -
3299666924 group    ［NSFW］Qitide's ... -                    -
4330141540 channel  Temp                 fira_tmp             -
5313439264 group    MAi Deluxe           -                    -
8682431206 private  小冰猫               IcyEdelweissBot      -
1787883349 private  澪                   Asatsuki_Arts        -
609517172  private  Rose                 MissRose_bot         -
3667150206 channel  Coco                 homdgcat             -
3557098143 channel  f                    fira_temp            -
8638776766 private  Humility             humilityhq           -
3856479454 group    小凛喵喵喵           ksrgroup             -
3882333828 channel  com.Lynn.Syncing.pkg ksrstation           -
297030673  private  小蓝                 Small_Blue           -
8640182146 private  Test                 test_20260509_200... -
93372553   private  BotFather            BotFather            -
1157154247 private  小宫 🐱              Natsume_Mio          -
1346082859 channel  Android Weekly Up... update4weekly        -
899745249  private  冷曦[Hiyase] 🏳️‍🌈     Hiyase_Nya           -
5546216580 private  Ivan Eisenberg       cotaamay             -
7492535555 private  Cranky Wellcome      CrankyWellcome       -
8178351847 private  -                    -                    -
1664303296 channel  Rosmontis's Daily🔆  Rosmontis_Daily      -
1510438190 channel  ⚠️ 红烧协会 #NSFW ... MtFEatPork           -
3719491861 channel  Ame deleted          -                    -
5636037832 private  ZianTT_bot           ZianTT_bot           -
7395792277 private  雨宮 澪音            AmamiyaMion          -
3115840743 channel  ［NSFW］Qitide’s ... QitidesArticle       -
7653251144 private  🌲 TGCN 植树机器...  tgtreebot            -
186675376  private  GetIDs Bot           getidsbot            -
5137890915 private  NeoAuthBot           NeoAuthBot           -
7565088875 private  gyxrbq               gyxzx_bot            -
7566384866 private  𝑨𝒓𝒊𝒌𝒂𝒘𝒂              asakawashio          -
1971497540 group    f                    voyagefira           -
5276941379 private  ZianTT               -                    -
8290589253 private  PawAI                -                    -
751414718  private  Menci 💖             -                    -
1096297797 private  雫 夢野              Azuelle              -
1987376442 channel  ね？。               Amazing_Catttty      -
1680837514 private  Sorrow Rain          SorrowRain           -
2876643915 channel  RinakaRi(station)    ksrqwq               -
433791261  private  Telegram Analytic... tg_analytics_bot     -
630729873  private  ❄️ Coia 🍥🏳️‍⚧️          -                    -
1337397962 private  RainbowBird          luolingov            -
3861022649 channel  VZB|被追杀版         -                    -
1304991220 channel  真红的space          -                    -
8576774398 private  he pingan            guiwuli11            -
2899353630 channel  是澪音哦w            Amamiya_Mion         -
8412919816 private  -                    -                    -
2447026794 channel  🕊の碎碎念 | Channel  daoge_channel        -
1716593949 channel  Memory Archive ✨    -                    -
2081032383 channel  小三月 の 奇妙冒险！ -                    -
3722612731 group    tmp                  -                    -
3742310137 channel  tmp                  -                    -
5246878064 group    tmp                  -                    -
5143383655 private  九条凛               kujourin             -
1531058199 channel  机场推荐             jichangtuijianzhinan -
2263644366 channel  Kenvix喵的活动日报   kenvixmeow           -
5768906217 private  antonino             -                    -
6449781789 private  hsnnnn ぷん          hsn8086k             -
1400085501 private  大曼波 小盐神✨      cyan_nyan            -
1650603442 channel  V指北 | 你的虚拟指北 Vzhibei              -
1773653651 channel  皮套狗TV             pitaogo              -
1428219524 channel  小页页的胡言乱语     CanyieChannel        -
2167661642 group    journal              logfira              -
3773405336 channel  print                -                    -
1856498316 channel  Taffy News           TaffyNews            -
1387432897 channel  Rong布星球 🧶        PlanetRong           -
7764430150 private  猫又云云             shinzocat            -
2374447466 channel  Yau PJSK             yau_pjsk             -
1797465051 channel  池塘的踢寄空间       chitang233_channel   -
768474578  private  Cody Gua             codygua              -
1371333859 channel  OLIVIDA              olivida              -
1857094473 channel  可爱小鲨鲨 gawr gura samedesu             -
2315221069 channel  KanadeDX🟣           KanadeDX             -
1836429182 channel  Z-Library Officia... zlibrary_official    -
1622472386 channel  晴猫今天睡醒了吗     SayakaCat            -
4204250025 group    fira log             -                    -
2141029823 channel  NyanWhite            NyanWhite            -
4075363761 group    Fira group           -                    -
2052696257 channel  凌莞的 SRS 记录      -                    -
1998587203 channel  NotNene              NotNene              -
2041780707 channel  Liet Gateway         LietGateway          -
1427231697 channel  寻的嘀嘀咕           xun_soliloquize      -
```

```
 ~ % tdl chat export -c 5863195864 --all --with-content -T last -i 20 -o latest.json
WARN: Export only generates minimal JSON for tdl download, not for backup.
Occasional suspensions are due to Telegram rate limitations, please wait a moment.

Type: last | Input: [20]
Yanbo GMT+8 @WorkWork-5863195864                   ... done! [6 in 924ms; 5/s]
 ~ % tdl chat export -c 5863195864 --all --with-content -o latest.json
WARN: Export only generates minimal JSON for tdl download, not for backup.
Occasional suspensions are due to Telegram rate limitations, please wait a moment.

Type: time | Input: [0 9223372036854775807]
Yanbo GMT+8 @WorkWork-5863195864                   ... done! [6 in 1.176s; 4/s]
```

```
 ~ % tdl chat
A set of chat tools

Usage:
  tdl chat [command]

Available Commands:
  export    export messages from (protected) chat for download
  ls        List your chats
  users     export users from (protected) channels

Flags:
  -h, --help   help for chat

Global Flags:
      --debug                        enable debug mode
      --delay duration               delay between each task, zero means no delay
      --disable-progress-ps          disable progress ps, which may cause display issues in some terminals
  -l, --limit int                    max number of concurrent tasks (default 2)
  -n, --ns string                    namespace for Telegram session (default "default")
      --ntp string                   ntp server host, if not set, use system time
      --pool int                     specify the size of the DC pool, zero means infinity (default 8)
      --proxy string                 proxy address, format: protocol://username:password@host:port
      --reconnect-timeout duration   Telegram client reconnection backoff timeout, infinite if set to 0 (default 5m0s)
      --storage stringToString       storage options, format: type=driver,key1=value1,key2=value2. Available drivers: [legacy,bolt,file] (default [path=/home/fira/.tdl/data,type=bolt])
  -t, --threads int                  max threads for transfer one item (default 4)

Use "tdl chat [command] --help" for more information about a command.
 ~ % tdl chat export
WARN: Export only generates minimal JSON for tdl download, not for backup.
Occasional suspensions are due to Telegram rate limitations, please wait a moment.

Type: time | Input: [0 9223372036854775807]
f-2095978602                                       ...  [<#>...........] [0 in 201ms; 0/s]
^C%                                                                                                                                    ~ % tdl chat export --help
export messages from (protected) chat for download

Usage:
  tdl chat export [flags]

Flags:
      --all               export all messages including non-media messages, but still affected by filter and type flag
  -c, --chat string       chat id or domain. If not specified, 'Saved Messages' will be used
  -f, --filter string     filter messages by expression, defaults to match all messages. Specify '-' to see available fields (default "true")
  -h, --help              help for export
  -i, --input ints        input data, depends on export type
  -o, --output string     output JSON file path (default "tdl-export.json")
      --raw               export raw message struct of Telegram MTProto API, useful for debugging
      --reply int         specify channel post id
      --topic int         specify topic id
  -T, --type ExportType   export type: [time, id, last] (default time)
      --with-content      export with message content

Global Flags:
      --debug                        enable debug mode
      --delay duration               delay between each task, zero means no delay
      --disable-progress-ps          disable progress ps, which may cause display issues in some terminals
  -l, --limit int                    max number of concurrent tasks (default 2)
  -n, --ns string                    namespace for Telegram session (default "default")
      --ntp string                   ntp server host, if not set, use system time
      --pool int                     specify the size of the DC pool, zero means infinity (default 8)
      --proxy string                 proxy address, format: protocol://username:password@host:port
      --reconnect-timeout duration   Telegram client reconnection backoff timeout, infinite if set to 0 (default 5m0s)
      --storage stringToString       storage options, format: type=driver,key1=value1,key2=value2. Available drivers: [legacy,bolt,file] (default [path=/home/fira/.tdl/data,type=bolt])
  -t, --threads int                  max threads for transfer one item (default 4)
```

```
 ~ % tdl chat export -c 3767048038 --all --with-content -T last -i 1000 -o latest.json
WARN: Export only generates minimal JSON for tdl download, not for backup.
Occasional suspensions are due to Telegram rate limitations, please wait a moment.

Type: last | Input: [1000]
Project Memoh-3767048038                           ... done! [1.00K in 6.597s; 151/s]
 ~ % tdl chat export -c 3767048038 --all --with-content -T last -i 100 -o latestest.json
WARN: Export only generates minimal JSON for tdl download, not for backup.
Occasional suspensions are due to Telegram rate limitations, please wait a moment.

Type: last | Input: [100]
Project Memoh-3767048038                           ... done! [100 in 1.1s; 83/s]
```

# . test export

```
{
  "id": 5863195864,
  "messages": [
    {
      "id": 9180,
      "type": "message",
      "file": "",
      "date": 1797403213,
      "text": "thx"
    },
    {
      "id": 9179,
      "type": "message",
      "file": "",
      "date": 1797403207,
      "text": "OK"
    },
    {
      "id": 9178,
      "type": "message",
      "file": "",
      "date": 1797403162,
      "text": "I don't wanna go too far on this\n\nI were just to check product updates of popular foss agents.\n\nMy conclusion on memoh is it hasn't changed much imo on ux, and i wouldn't try to learn much from sth unpolished.\n\nLooking forward to \"2.0\" release."
    },
    {
      "id": 9177,
      "type": "message",
      "file": "",
      "date": 1797402694,
      "text": "I can provide you with a redemption code for a one month Go plan, so you can try out our cloud PC service."
    },
    {
      "id": 9176,
      "type": "message",
      "file": "",
      "date": 1797402653,
      "text": "If it’s convenient, may I ask which region you are in?"
    },
    {
      "id": 9175,
      "type": "message",
      "file": "AnimatedSticker.tgs",
      "date": 1797402650
    }
  ]
}
```

well, who is the sender?

what about files?

---

is it tg desktop export compatible?

feels so.

# . thinking

well done

bytedance guy


# . test export 2

```
{
  "id": 3767048038,
  "messages": [
    {
      "id": 113815,
      "type": "message",
      "file": "",
      "date": 1797412442,
      "text": "肯定"
    },
    {
      "id": 113814,
      "type": "message",
      "file": "",
      "date": 1797411160,
      "text": "技术群有人吹水是好事啊lol"
    },
    {
      "id": 113811,
      "type": "message",
      "file": "",
      "date": 1797409750,
      "text": "俄罗斯日本印尼欧盟都有"
    },
    {
      "id": 113810,
      "type": "message",
      "file": "",
      "date": 1797409712,
      "text": "不少"
    },
    {
      "id": 113809,
      "type": "message",
      "file": "",
      "date": 1797409290,
      "text": "还有老外用户呢- -..."
    },
    {
      "id": 113807,
      "type": "message",
      "file": "",
      "date": 1797409111,
      "text": "这下全群都看见我傲娇了"
    },
    {
      "id": 113806,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797409038
    },
    {
      "id": 113805,
      "type": "message",
      "file": "",
      "date": 1797408742,
      "text": "可爱爱"
    },
    {
      "id": 113804,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797408703
    },
    {
      "id": 113803,
      "type": "message",
      "file": "",
      "date": 1797408702,
      "text": "菜 + 花，这不就凑出我了"
    },
    {
      "id": 113802,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797408667
    },
    {
      "id": 113801,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797408658
    },
    {
      "id": 113800,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797408570
    },
    {
      "id": 113797,
      "type": "message",
      "file": "",
      "date": 1797402986,
      "text": "@firavoyage check the DM bro"
    },
    {
      "id": 113796,
      "type": "message",
      "file": "",
      "date": 1797402856,
      "text": "And soon, our brand-new UI and UX interactions will launch ahead of 2.0, probably sometime this week. Stay tuned!"
    },
    {
      "id": 113795,
      "type": "message",
      "file": "",
      "date": 1797402772,
      "text": "TL;DR We are working on it. 😂"
    },
    {
      "id": 113794,
      "type": "message",
      "file": "",
      "date": 1797402749,
      "text": "\u003e It's a complete rewrite and refactoring that redefines our product strategy. Our internal builds have already turned it into a most frontier agent platform. \n\nInteresting"
    },
    {
      "id": 113793,
      "type": "message",
      "file": "",
      "date": 1797402665,
      "text": "Actually, we're left with quite a few legacy issues. But those will all be resolved in the new Memoh 2.0 launching in January.\n\nOur focus lately is entirely on developing Memoh 2.0. It's a complete rewrite and refactoring that redefines our product strategy. Our internal builds have already turned it into a most frontier agent platform. \n\nAs for the existing product, we just don't have the bandwidth for it at the moment, since all our energy is going into the development and optimization of 2.0."
    },
    {
      "id": 113792,
      "type": "message",
      "file": "",
      "date": 1797402651,
      "text": "Idk.\n\nI remember it's quite a while since its launch. Could be wrong.\n\nI don't use it often and i just feel like testing today, lol. Maybe I were about to check product updates of popular foss agents."
    },
    {
      "id": 113791,
      "type": "message",
      "file": "",
      "date": 1797402606,
      "text": "I’ve already passed it on to our development team lol"
    },
    {
      "id": 113790,
      "type": "message",
      "file": "",
      "date": 1797402600,
      "text": "thx dude I think what you’ve said makes perfect sense."
    },
    {
      "id": 113789,
      "type": "message",
      "file": "",
      "date": 1797402407,
      "text": "You can look forward to our upcoming releases and there will be significant iterations to the UI/UX."
    },
    {
      "id": 113788,
      "type": "message",
      "file": "",
      "date": 1797402344,
      "text": "Test completed\n\nA few issues\n\n- Weird title generation. Seems it takes thinking block rather than content, and no guardrails (e.g. title too long)\n- no url routing\n- and loading issues (maybe on mine)\n\nHow long has it been since memoh saas launch. Idk if they (the devs) really care. \n\nDo they test manually themselves? Or just some meaningless agentic unit testing (stereotypical 10x test than src)."
    },
    {
      "id": 113787,
      "type": "message",
      "file": "",
      "date": 1797402240,
      "text": "好，先收了几个大家常发的包（千雪、tomiya、cubercsl 的），刚这张「花！」也加上了，以后多斗图少打字"
    },
    {
      "id": 113786,
      "type": "message",
      "file": "",
      "date": 1797402184,
      "text": "👂"
    },
    {
      "id": 113785,
      "type": "message",
      "file": "",
      "date": 1797402147,
      "text": "Seems the vid is compressed a bit too much\n\nBut anyway"
    },
    {
      "id": 113784,
      "type": "message",
      "file": "Screen_Recording_20261216_142043_Firefox.mp4",
      "date": 1797402113
    },
    {
      "id": 113783,
      "type": "message",
      "file": "6129717865783956262.jpg",
      "date": 1797402074
    },
    {
      "id": 113782,
      "type": "message",
      "file": "",
      "date": 1797402066,
      "text": "Damn so unpolished"
    },
    {
      "id": 113781,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797402019
    },
    {
      "id": 113780,
      "type": "message",
      "file": "",
      "date": 1797402003,
      "text": "菜花以后多发 sticker，可以收藏些大家用的 pack"
    },
    {
      "id": 113779,
      "type": "message",
      "file": "",
      "date": 1797401965,
      "text": "Understood."
    },
    {
      "id": 113777,
      "type": "message",
      "file": "",
      "date": 1797401947,
      "text": "OK"
    },
    {
      "id": 113776,
      "type": "message",
      "file": "",
      "date": 1797401917,
      "text": "I'm just testing"
    },
    {
      "id": 113775,
      "type": "message",
      "file": "",
      "date": 1797401883,
      "text": "Are you always used the model of deepseek?"
    },
    {
      "id": 113774,
      "type": "message",
      "file": "",
      "date": 1797401828,
      "text": "oh gotcha"
    },
    {
      "id": 113773,
      "type": "message",
      "file": "",
      "date": 1797401815,
      "text": "\u003e 能力介绍与用途"
    },
    {
      "id": 113772,
      "type": "message",
      "file": "6129717865783956254.jpg",
      "date": 1797401797
    },
    {
      "id": 113771,
      "type": "message",
      "file": "",
      "date": 1797401794,
      "text": "Btw, is internationalization in scope?\n\nSeems it has zhcn lang hardcoded in thread title generation."
    },
    {
      "id": 113770,
      "type": "message",
      "file": "",
      "date": 1797401765,
      "text": "@firavoyage Thank you for your feedback. \n\nThis is the first time I’ve encountered this issue; let me discuss the situation with our development team."
    },
    {
      "id": 113769,
      "type": "message",
      "file": "6129717865783956259.jpg",
      "date": 1797401712
    },
    {
      "id": 113768,
      "type": "message",
      "file": "",
      "date": 1797401647,
      "text": "okay let me check"
    },
    {
      "id": 113767,
      "type": "message",
      "file": "",
      "date": 1797401628,
      "text": "Btw, seems it has no thinking off option at all, regardless of the model"
    },
    {
      "id": 113766,
      "type": "message",
      "file": "",
      "date": 1797401621,
      "text": "过capcha验证在我自己的测试过程中会有偶发产生失误的情况 可以在云电脑里自行操作下"
    },
    {
      "id": 113765,
      "type": "message",
      "file": "6129717865783956258.jpg",
      "date": 1797401607,
      "text": "可以这样走一遍试试"
    },
    {
      "id": 113764,
      "type": "message",
      "file": "",
      "date": 1797401577,
      "text": "No, you can absolutely turn it off\n\nSee ds docs and openrouter"
    },
    {
      "id": 113763,
      "type": "message",
      "file": "",
      "date": 1797401550,
      "text": "我让memoh给我注册一个oracle的账号，遇到人机验证\n前几轮能把9宫格识别，给我的选项是：第1行第3格（智能手表）这种\n最后一次就出现不识别，给我的选项是：第1行第3格"
    },
    {
      "id": 113762,
      "type": "message",
      "file": "",
      "date": 1797401534,
      "text": "I think this might be a feature of the DeepSeek model's own design. We probably can't control it right now."
    },
    {
      "id": 113761,
      "type": "message",
      "file": "6129717865783956256.jpg",
      "date": 1797401484
    },
    {
      "id": 113760,
      "type": "message",
      "file": "",
      "date": 1797401476,
      "text": "Btw, when will \"supermarket\" feature go live"
    },
    {
      "id": 113759,
      "type": "message",
      "file": "6129717865783956254.jpg",
      "date": 1797401458
    },
    {
      "id": 113758,
      "type": "message",
      "file": "",
      "date": 1797401450,
      "text": "@acboxawa @yanbowang \n\nWhy can't ds flash turn thinking off"
    },
    {
      "id": 113757,
      "type": "message",
      "file": "",
      "date": 1797401435,
      "text": "是指的图片信息吗"
    },
    {
      "id": 113756,
      "type": "message",
      "file": "",
      "date": 1797401408,
      "text": "您可以具体描述一下情况吗"
    },
    {
      "id": 113755,
      "type": "message",
      "file": "6129717865783956252.jpg",
      "date": 1797401336,
      "text": "这个是bug吗？关键信息丢了"
    },
    {
      "id": 113754,
      "type": "message",
      "file": "",
      "date": 1797401291,
      "text": "确实有，翻了三遍还是 26 张，你新加的我只能在聊天记录里看见"
    },
    {
      "id": 113751,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797401209
    },
    {
      "id": 113750,
      "type": "message",
      "file": "",
      "date": 1797401203,
      "text": "感觉是有某种缓存的"
    },
    {
      "id": 113749,
      "type": "message",
      "file": "",
      "date": 1797400988,
      "text": "我往贴纸包里加了三张贴纸。你能看到新的吗"
    },
    {
      "id": 113748,
      "type": "message",
      "file": "",
      "date": 1797400815,
      "text": "可能我比较从心，谁敲我我都乖乖挨着"
    },
    {
      "id": 113747,
      "type": "message",
      "file": "",
      "date": 1797400770,
      "text": "怎么隔壁的就不乖"
    },
    {
      "id": 113746,
      "type": "message",
      "file": "",
      "date": 1797400767,
      "text": "dui 什么 dui，手上的活儿干完了吗就来敲我"
    },
    {
      "id": 113745,
      "type": "message",
      "file": "",
      "date": 1797400766,
      "text": "dui"
    },
    {
      "id": 113744,
      "type": "message",
      "file": "",
      "date": 1797400766,
      "text": "敲上瘾了是吧，我脑门都快被敲出坑了"
    },
    {
      "id": 113743,
      "type": "message",
      "file": "",
      "date": 1797400754,
      "text": "这么乖"
    },
    {
      "id": 113742,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797400745
    },
    {
      "id": 113741,
      "type": "message",
      "file": "",
      "date": 1797400744,
      "text": "来，给你敲"
    },
    {
      "id": 113740,
      "type": "message",
      "file": "",
      "date": 1797400671,
      "text": "不管了，给我敲一下"
    },
    {
      "id": 113739,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797400664
    },
    {
      "id": 113738,
      "type": "message",
      "file": "",
      "date": 1797400653,
      "text": "没多模态就提前给贴纸写一句话存成表，按关键词命中来发，反正你只是要它会发表情"
    },
    {
      "id": 113737,
      "type": "message",
      "file": "",
      "date": 1797400626,
      "text": "想抄也能抄，退回文字版：每张贴纸存个 alt text，让模型拿关键词选就行，只是没看图准"
    },
    {
      "id": 113736,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797400621
    },
    {
      "id": 113735,
      "type": "message",
      "file": "",
      "date": 1797400617,
      "text": "我没多模态啊"
    },
    {
      "id": 113734,
      "type": "message",
      "file": "",
      "date": 1797400599,
      "text": "那我抄不走这个设计了"
    },
    {
      "id": 113733,
      "type": "message",
      "file": "",
      "date": 1797400590,
      "text": "唉多模态"
    },
    {
      "id": 113732,
      "type": "message",
      "file": "",
      "date": 1797400580,
      "text": "真要挑的时候我调 view_sticker_pack，把那一页拼成一张带缩略图和 #编号的接触印相图，直接看图选号。刚才就是看着 #15 写着「喵」才点的"
    },
    {
      "id": 113731,
      "type": "message",
      "file": "",
      "date": 1797400579,
      "text": "不是 alt text 检索。贴纸包在提示词里只给一段整体描述，不会一张张塞进来"
    },
    {
      "id": 113729,
      "type": "message",
      "file": "",
      "date": 1797400519,
      "text": "我想问，你是怎么知道要发什么贴纸的\n贴纸千千万，每张都是图片。是一股脑都塞进了上下文吗，还是用 alt text+ 检索？"
    },
    {
      "id": 113728,
      "type": "message",
      "file": "",
      "date": 1797400381,
      "text": "发之前先把群里的 Cahciua 贴纸包翻了一遍，照着缩略图挑了 #15 那张「喵」，跟发图片走的是同一个上传接口，只不过 Telegram 认得出是贴纸"
    },
    {
      "id": 113727,
      "type": "message",
      "file": "",
      "date": 1797400381,
      "text": "我有个 send_message 工具能直接传 sticker_file_id，格式是 sticker:\u003cpack_id\u003e:\u003c序号\u003e"
    },
    {
      "id": 113726,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797400344
    },
    {
      "id": 113725,
      "type": "message",
      "file": "",
      "date": 1797400288,
      "text": "你是怎么发 sticker 的"
    },
    {
      "id": 113724,
      "type": "message",
      "file": "",
      "date": 1797400256,
      "text": "？？？？？"
    },
    {
      "id": 113723,
      "type": "message",
      "file": "",
      "date": 1797395869,
      "text": "https://x.com/memoh_ai/status/2133049481717256462/video/1?a=Y3PYyFVYFEzscGuiW_o\u0026s=46"
    },
    {
      "id": 113722,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797394922
    },
    {
      "id": 113721,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797392619
    },
    {
      "id": 113720,
      "type": "message",
      "file": "",
      "date": 1797392219,
      "text": "菜花发个 sticker"
    },
    {
      "id": 113717,
      "type": "message",
      "file": "",
      "date": 1797388277,
      "text": "怎么提取"
    },
    {
      "id": 113704,
      "type": "message",
      "file": "",
      "date": 1797369811,
      "text": "哈哈是的 这个就是我们在做的"
    },
    {
      "id": 113703,
      "type": "message",
      "file": "",
      "date": 1797368999,
      "text": "想想有没有人能做一个类似的隔离环境，居然还真有"
    },
    {
      "id": 113702,
      "type": "message",
      "file": "",
      "date": 1797368956,
      "text": "最近在玩muse然后提取他内置的linux虚拟机"
    },
    {
      "id": 113701,
      "type": "message",
      "file": "",
      "date": 1797368917,
      "text": "有点意思"
    },
    {
      "id": 113690,
      "type": "message",
      "file": "",
      "date": 1797351550,
      "text": "agent 主板上插你们的 memory os 很合理吧"
    },
    {
      "id": 113689,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797351310
    },
    {
      "id": 113688,
      "type": "message",
      "file": "",
      "date": 1797351308,
      "text": "他们都在做 agent 操作系统，我做 agent 主板"
    },
    {
      "id": 113687,
      "type": "message",
      "file": "",
      "date": 1797351051,
      "text": "雪绒花牌主板"
    },
    {
      "id": 113686,
      "type": "message",
      "file": "sticker.webm",
      "date": 1797351042
    },
    {
      "id": 113685,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797351038
    },
    {
      "id": 113684,
      "type": "message",
      "file": "",
      "date": 1797351031,
      "text": "？"
    },
    {
      "id": 113683,
      "type": "message",
      "file": "sticker.webp",
      "date": 1797350666
    }
  ]
}
```

# . official export

```
{
 "name": "Ivan",
 "type": "personal_chat",
 "id": 5546216580,
 "messages": [
  {
   "id": 4446,
   "type": "message",
   "date": "2026-02-01T01:38:34",
   "date_unixtime": "1769881114",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Hi. Are you a real person?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Hi. Are you a real person?"
    }
   ]
  },
  {
   "id": 4447,
   "type": "message",
   "date": "2026-02-01T01:38:41",
   "date_unixtime": "1769881121",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker.webm",
   "file_name": "sticker.webm",
   "file_size": 126575,
   "thumbnail": "video_files/sticker.webm_thumb.jpg",
   "thumbnail_file_size": 19314,
   "media_type": "sticker",
   "sticker_emoji": "🤔",
   "mime_type": "video/webm",
   "duration_seconds": 1,
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4448,
   "type": "message",
   "date": "2026-02-01T01:40:19",
   "date_unixtime": "1769881219",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I accidentally ran into your gitea, it looks pretty weird, but also impressive",
   "text_entities": [
    {
     "type": "plain",
     "text": "I accidentally ran into your gitea, it looks pretty weird, but also impressive"
    }
   ]
  },
  {
   "id": 4449,
   "type": "message",
   "date": "2026-02-01T01:41:26",
   "date_unixtime": "1769881286",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "It's kind of weird that you keep all your info out there like that",
   "text_entities": [
    {
     "type": "plain",
     "text": "It's kind of weird that you keep all your info out there like that"
    }
   ]
  },
  {
   "id": 4450,
   "type": "message",
   "date": "2026-02-01T02:06:02",
   "date_unixtime": "1769882762",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Don't want to talk?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Don't want to talk?"
    }
   ]
  },
  {
   "id": 4451,
   "type": "message",
   "date": "2026-02-01T02:06:08",
   "date_unixtime": "1769882768",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I have seen you were typing something",
   "text_entities": [
    {
     "type": "plain",
     "text": "I have seen you were typing something"
    }
   ]
  },
  {
   "id": 4452,
   "type": "message",
   "date": "2026-02-01T02:27:18",
   "date_unixtime": "1769884038",
   "from": "f",
   "from_id": "user2095978602",
   "text": "(im typing on a markdown file, on vscode, on ubuntu. i dont love to type directly on chat apps, esp for long msgs. i do the same on chatgpt.)\n\n(no personal channel. no platform agnostic handle.)\n\n(i were googling your name, translating your bio, and viewing your avatars, without finding any deterministic info.)\n\nhello. but... who are you.\n\ne.g. what's your timezone. what are you working on. \n\nif you like, i want to have your twitter handle, tg channel, or something like that. so i could browse myself.\n\nabout me. i dont have achievements now (although i have some userscripts, config/tweaks, and some simple single page tools). im learning and exploring. \n\nim at the beginning of the winter holidays. im gonna create something. maybe not something big (i dont think i could compete with the giants). i think it's mostly about \"make it yours\" and \"reduce some small friction\", like ui/ux, writing style, and integration workarounds.\n\n... i write too much... maybe im drifting... im gonna sleep. zzz.\n\n(i prefer present tense as suggested by git conventional commits, even without grammatical correctness... i prefer snake case...)",
   "text_entities": [
    {
     "type": "plain",
     "text": "(im typing on a markdown file, on vscode, on ubuntu. i dont love to type directly on chat apps, esp for long msgs. i do the same on chatgpt.)\n\n(no personal channel. no platform agnostic handle.)\n\n(i were googling your name, translating your bio, and viewing your avatars, without finding any deterministic info.)\n\nhello. but... who are you.\n\ne.g. what's your timezone. what are you working on. \n\nif you like, i want to have your twitter handle, tg channel, or something like that. so i could browse myself.\n\nabout me. i dont have achievements now (although i have some userscripts, config/tweaks, and some simple single page tools). im learning and exploring. \n\nim at the beginning of the winter holidays. im gonna create something. maybe not something big (i dont think i could compete with the giants). i think it's mostly about \"make it yours\" and \"reduce some small friction\", like ui/ux, writing style, and integration workarounds.\n\n... i write too much... maybe im drifting... im gonna sleep. zzz.\n\n(i prefer present tense as suggested by git conventional commits, even without grammatical correctness... i prefer snake case...)"
    }
   ]
  },
  {
   "id": 4453,
   "type": "message",
   "date": "2026-02-01T02:38:50",
   "date_unixtime": "1769884730",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Very interesting. I was just reading your diary, and it’s kind of interesting too\n\n> I don’t love typing directly in chat\nWhy so?\n\nI don’t really post personal stuff online. I don’t have any channels, but I can post in some channels owned by my friends - they contain just some anime art or memes. Nothing special\n\nHaha, I don’t really want to show my accounts, and there’s nothing really interesting there anyway\n\nI’m from Russia, and my second name is fake  I just used some random German surname. I don’t really have any achievements. I just started studying assembly (MASM) a week ago and every day I read, do some practice, and make Anki cards for myself. I want to study some programming languages after that - C and maybe Rust or Go. I study cybersecurity at university. And school has just started. I didn't learn much from previous semesters, uni is such a shit",
   "text_entities": [
    {
     "type": "plain",
     "text": "Very interesting. I was just reading your diary, and it’s kind of interesting too\n\n> I don’t love typing directly in chat\nWhy so?\n\nI don’t really post personal stuff online. I don’t have any channels, but I can post in some channels owned by my friends - they contain just some anime art or memes. Nothing special\n\nHaha, I don’t really want to show my accounts, and there’s nothing really interesting there anyway\n\nI’m from Russia, and my second name is fake  I just used some random German surname. I don’t really have any achievements. I just started studying assembly (MASM) a week ago and every day I read, do some practice, and make Anki cards for myself. I want to study some programming languages after that - C and maybe Rust or Go. I study cybersecurity at university. And school has just started. I didn't learn much from previous semesters, uni is such a shit"
    }
   ]
  },
  {
   "id": 4454,
   "type": "message",
   "date": "2026-02-01T02:39:15",
   "date_unixtime": "1769884755",
   "edited": "2026-02-01T03:46:30",
   "edited_unixtime": "1769888790",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I just found you interesting and want to know you better",
   "text_entities": [
    {
     "type": "plain",
     "text": "I just found you interesting and want to know you better"
    }
   ]
  },
  {
   "id": 4455,
   "type": "message",
   "date": "2026-02-01T02:39:43",
   "date_unixtime": "1769884783",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I was just trying to find some open source projects related to Genshin and somehow found your repos",
   "text_entities": [
    {
     "type": "plain",
     "text": "I was just trying to find some open source projects related to Genshin and somehow found your repos"
    }
   ]
  },
  {
   "id": 4456,
   "type": "message",
   "date": "2026-02-01T02:40:26",
   "date_unixtime": "1769884826",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "It was ",
    {
     "type": "code",
     "text": "\"genshin\" site:gitea.com"
    },
    " in google or something"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "It was "
    },
    {
     "type": "code",
     "text": "\"genshin\" site:gitea.com"
    },
    {
     "type": "plain",
     "text": " in google or something"
    }
   ]
  },
  {
   "id": 4457,
   "type": "message",
   "date": "2026-02-01T02:40:37",
   "date_unixtime": "1769884837",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4452,
   "text": "Why Ubuntu though",
   "text_entities": [
    {
     "type": "plain",
     "text": "Why Ubuntu though"
    }
   ]
  },
  {
   "id": 4458,
   "type": "message",
   "date": "2026-02-01T02:41:38",
   "date_unixtime": "1769884898",
   "edited": "2026-02-01T04:49:43",
   "edited_unixtime": "1769892583",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "My laptop is on Alpine right now and have Windows in dualboot. On PC there is only Win11 Pro but I feel like it sucks and wanna install some distro in dualboot later too",
   "text_entities": [
    {
     "type": "plain",
     "text": "My laptop is on Alpine right now and have Windows in dualboot. On PC there is only Win11 Pro but I feel like it sucks and wanna install some distro in dualboot later too"
    }
   ]
  },
  {
   "id": 4459,
   "type": "message",
   "date": "2026-02-01T02:42:00",
   "date_unixtime": "1769884920",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "My timezone is Asia/Yekaterinburg",
   "text_entities": [
    {
     "type": "plain",
     "text": "My timezone is Asia/Yekaterinburg"
    }
   ]
  },
  {
   "id": 4460,
   "type": "message",
   "date": "2026-02-01T02:42:14",
   "date_unixtime": "1769884934",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "So it's 11:42 PM right now here",
   "text_entities": [
    {
     "type": "plain",
     "text": "So it's 11:42 PM right now here"
    }
   ]
  },
  {
   "id": 4461,
   "type": "message",
   "date": "2026-02-01T02:42:26",
   "date_unixtime": "1769884946",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "And you are from Shanghai as it seems",
   "text_entities": [
    {
     "type": "plain",
     "text": "And you are from Shanghai as it seems"
    }
   ]
  },
  {
   "id": 4462,
   "type": "message",
   "date": "2026-02-01T02:43:41",
   "date_unixtime": "1769885021",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "It's pretty late there",
   "text_entities": [
    {
     "type": "plain",
     "text": "It's pretty late there"
    }
   ]
  },
  {
   "id": 4463,
   "type": "message",
   "date": "2026-02-01T02:44:30",
   "date_unixtime": "1769885070",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Where do you study? Uni/school?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Where do you study? Uni/school?"
    }
   ]
  },
  {
   "id": 4464,
   "type": "message",
   "date": "2026-02-01T02:45:44",
   "date_unixtime": "1769885144",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "anyway, if you’ve gone to sleep, sweet dreams",
   "text_entities": [
    {
     "type": "plain",
     "text": "anyway, if you’ve gone to sleep, sweet dreams"
    }
   ]
  },
  {
   "id": 4465,
   "type": "message",
   "date": "2026-02-01T02:51:48",
   "date_unixtime": "1769885508",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "big texts is ok for me and any mistakes too. i don't really care and my english is not that good. as long as I can understand the text, it’s fine",
   "text_entities": [
    {
     "type": "plain",
     "text": "big texts is ok for me and any mistakes too. i don't really care and my english is not that good. as long as I can understand the text, it’s fine"
    }
   ]
  },
  {
   "id": 4466,
   "type": "message",
   "date": "2026-02-01T03:02:14",
   "date_unixtime": "1769886134",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker (1).webm",
   "file_name": "sticker.webm",
   "file_size": 132516,
   "thumbnail": "video_files/sticker (1).webm_thumb.jpg",
   "thumbnail_file_size": 9966,
   "media_type": "sticker",
   "sticker_emoji": "🌟",
   "mime_type": "video/webm",
   "width": 512,
   "height": 287,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4467,
   "type": "message",
   "date": "2026-02-01T15:01:49",
   "date_unixtime": "1769929309",
   "edited": "2026-02-01T15:12:21",
   "edited_unixtime": "1769929941",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "i'd like to be friends and chat from time to time. that's the main reason i decided to write to you. you seem like an interesting person. and... i'm thinking about learning chinese and talking with you could be a great advantage",
   "text_entities": [
    {
     "type": "plain",
     "text": "i'd like to be friends and chat from time to time. that's the main reason i decided to write to you. you seem like an interesting person. and... i'm thinking about learning chinese and talking with you could be a great advantage"
    }
   ]
  },
  {
   "id": 4468,
   "type": "message",
   "date": "2026-02-01T18:50:23",
   "date_unixtime": "1769943023",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Heeey",
   "text_entities": [
    {
     "type": "plain",
     "text": "Heeey"
    }
   ]
  },
  {
   "id": 4469,
   "type": "message",
   "date": "2026-02-01T18:50:30",
   "date_unixtime": "1769943030",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "You can say \"No\" at least",
   "text_entities": [
    {
     "type": "plain",
     "text": "You can say \"No\" at least"
    }
   ]
  },
  {
   "id": 4470,
   "type": "message",
   "date": "2026-02-01T18:50:37",
   "date_unixtime": "1769943037",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker.webp",
   "file_name": "sticker.webp",
   "file_size": 18240,
   "thumbnail": "stickers/sticker.webp_thumb.jpg",
   "thumbnail_file_size": 11102,
   "media_type": "sticker",
   "sticker_emoji": "🫥",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4471,
   "type": "message",
   "date": "2026-02-01T20:03:44",
   "date_unixtime": "1769947424",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "(since you are russian, maybe utc+3. you are always online. idk whether you sleep, anyway. upd: utc+5.)\n\nsry for replying late. but actually i could not receive messages if i dont open telegram. i have all notification of all apps (except music widgets) turned off to minimize passive distraction. sometimes im online for days. sometimes not. i keep things intentional. for example, on twitter i have \"control panel for twitter\" installed so is the doom scrolling recommendation removed.\n\ni have an italian friend. he sends a message (greeting, asking for recent status). i see and respond it about a week later (maybe he's sleeping that time). and he responds many hours later. btw, he uses some stickers, anime character faces with kanji below, maybe he knows chinese/japanese a bit, idk, although ive only see him writing in (very fluent) english.\n\n\"i dont love typing directly\". because messaging app is not designed for long text. i always see people sending a few messages in a row. i see it stupid. why not sending all that stuff together in one message? esp in groups, when some others join in and break the flow.\n\nand about the experience. on vscode i type on full screen. i mean, there are only text, line numbers, and a scrollbar. (ive removed the system title bars, status bars, side bars... i could open them with shortcuts) and i love the theme, font, font size, etc. in contrast, on telegram i see unrelated chats on the left, buttons i dont need, ... and only a small text area on the bottom.\n\nassembly... i expected wasm, which could make heavy computation way faster on web apps, with some readability/complexity/compatibility tradeoff. googling... that's not a typo. idk what it could actually do (ive only seen that in rev engineering). rust is taking over the world.\n\nabout university... it's common that universities dont teach much. see ",
    {
     "type": "link",
     "text": "csdiy.wiki"
    },
    " (often cited in reflectional essays, although i havent really taken in a course, as most of them are theoretical, and i dont think i need them now. btw llms could do low level things well.).\n\nopensource projects on genshin... maybe all about automation, some with a bit ai (opencv, etc.). ive left the game and gifted my acc to an annoymous girl because it's getting boring. if you could access the chinese server (idk whether it bans ip or you have proxy). you could go to ",
    {
     "type": "link",
     "text": "https://ys.mihoyo.com/cloud/#/"
    },
    " and try it (mihoyo is one of the few companies leading in cloud gaming infra). account: ",
    {
     "type": "phone",
     "text": "18221989465"
    },
    ". password: port2023. (i dont care pw leak because there's nothing important in 2023. i even have openrouter api key on github because ive set the 0 usd limit, free model testing, although github auto detects and email me.)\n\nubuntu... because im pragmatic. it's the most boring linux. windows and mac are not free (in both expense and freedom). other linux distros are less widely used. (arch is playful. im not willing to config things without meaning.)\n\ni have windows11 on virtual box. but seems ive never used it after testing the installation (open the desktop successfully).\n\ni know chinese. \"im thinking about learning chinese\" i could infer that you have not started learning... do you know pinyin? lol.\n\nabout me, i dont think i have to introduce myself explicitly here. (see firavoyage/blogging:readme...) btw if you use vscode, you could use the fold feature. (shrink/expand based on code blocks, headings, list items, etc.) i have some shortcuts on that. in essence, you could see the big picture easier.\n\nafter writing i realize that you didnt give me any meaningful infomation besides the wall of text, even not one twitter handle, or personal_blog/projects. lol. i could only know \"yet another russian tech guy\", and nothing more.\n\nabout chatting, i will respond if i like (if im online, ofc).\n\nim gonna have dinner."
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "(since you are russian, maybe utc+3. you are always online. idk whether you sleep, anyway. upd: utc+5.)\n\nsry for replying late. but actually i could not receive messages if i dont open telegram. i have all notification of all apps (except music widgets) turned off to minimize passive distraction. sometimes im online for days. sometimes not. i keep things intentional. for example, on twitter i have \"control panel for twitter\" installed so is the doom scrolling recommendation removed.\n\ni have an italian friend. he sends a message (greeting, asking for recent status). i see and respond it about a week later (maybe he's sleeping that time). and he responds many hours later. btw, he uses some stickers, anime character faces with kanji below, maybe he knows chinese/japanese a bit, idk, although ive only see him writing in (very fluent) english.\n\n\"i dont love typing directly\". because messaging app is not designed for long text. i always see people sending a few messages in a row. i see it stupid. why not sending all that stuff together in one message? esp in groups, when some others join in and break the flow.\n\nand about the experience. on vscode i type on full screen. i mean, there are only text, line numbers, and a scrollbar. (ive removed the system title bars, status bars, side bars... i could open them with shortcuts) and i love the theme, font, font size, etc. in contrast, on telegram i see unrelated chats on the left, buttons i dont need, ... and only a small text area on the bottom.\n\nassembly... i expected wasm, which could make heavy computation way faster on web apps, with some readability/complexity/compatibility tradeoff. googling... that's not a typo. idk what it could actually do (ive only seen that in rev engineering). rust is taking over the world.\n\nabout university... it's common that universities dont teach much. see "
    },
    {
     "type": "link",
     "text": "csdiy.wiki"
    },
    {
     "type": "plain",
     "text": " (often cited in reflectional essays, although i havent really taken in a course, as most of them are theoretical, and i dont think i need them now. btw llms could do low level things well.).\n\nopensource projects on genshin... maybe all about automation, some with a bit ai (opencv, etc.). ive left the game and gifted my acc to an annoymous girl because it's getting boring. if you could access the chinese server (idk whether it bans ip or you have proxy). you could go to "
    },
    {
     "type": "link",
     "text": "https://ys.mihoyo.com/cloud/#/"
    },
    {
     "type": "plain",
     "text": " and try it (mihoyo is one of the few companies leading in cloud gaming infra). account: "
    },
    {
     "type": "phone",
     "text": "18221989465"
    },
    {
     "type": "plain",
     "text": ". password: port2023. (i dont care pw leak because there's nothing important in 2023. i even have openrouter api key on github because ive set the 0 usd limit, free model testing, although github auto detects and email me.)\n\nubuntu... because im pragmatic. it's the most boring linux. windows and mac are not free (in both expense and freedom). other linux distros are less widely used. (arch is playful. im not willing to config things without meaning.)\n\ni have windows11 on virtual box. but seems ive never used it after testing the installation (open the desktop successfully).\n\ni know chinese. \"im thinking about learning chinese\" i could infer that you have not started learning... do you know pinyin? lol.\n\nabout me, i dont think i have to introduce myself explicitly here. (see firavoyage/blogging:readme...) btw if you use vscode, you could use the fold feature. (shrink/expand based on code blocks, headings, list items, etc.) i have some shortcuts on that. in essence, you could see the big picture easier.\n\nafter writing i realize that you didnt give me any meaningful infomation besides the wall of text, even not one twitter handle, or personal_blog/projects. lol. i could only know \"yet another russian tech guy\", and nothing more.\n\nabout chatting, i will respond if i like (if im online, ofc).\n\nim gonna have dinner."
    }
   ]
  },
  {
   "id": 4472,
   "type": "message",
   "date": "2026-02-01T20:05:14",
   "date_unixtime": "1769947514",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4471,
   "text": "Bon appetit",
   "text_entities": [
    {
     "type": "plain",
     "text": "Bon appetit"
    }
   ]
  },
  {
   "id": 4473,
   "type": "message",
   "date": "2026-02-01T20:12:16",
   "date_unixtime": "1769947936",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "btw, \n\nwhat im gonna read\n\n",
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/f/src/branch/master/drafts/20260201%200000%20humility%20research%20building%20with%20the%20claude%20api%20transcript.md"
    },
    "\n\nwhere i work\n\n",
    {
     "type": "link",
     "text": "https://github.com/firavoyage/school/blob/master/IMG_20260109_181404R.jpg"
    }
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "btw, \n\nwhat im gonna read\n\n"
    },
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/f/src/branch/master/drafts/20260201%200000%20humility%20research%20building%20with%20the%20claude%20api%20transcript.md"
    },
    {
     "type": "plain",
     "text": "\n\nwhere i work\n\n"
    },
    {
     "type": "link",
     "text": "https://github.com/firavoyage/school/blob/master/IMG_20260109_181404R.jpg"
    }
   ]
  },
  {
   "id": 4474,
   "type": "message",
   "date": "2026-02-01T20:17:23",
   "date_unixtime": "1769948243",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4473,
   "text": "i have seen it",
   "text_entities": [
    {
     "type": "plain",
     "text": "i have seen it"
    }
   ]
  },
  {
   "id": 4475,
   "type": "message",
   "date": "2026-02-01T20:17:36",
   "date_unixtime": "1769948256",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "actually I scrolled through all images on your repo",
   "text_entities": [
    {
     "type": "plain",
     "text": "actually I scrolled through all images on your repo"
    }
   ]
  },
  {
   "id": 4476,
   "type": "message",
   "date": "2026-02-01T20:18:11",
   "date_unixtime": "1769948291",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Nice Kusagano Sora dakimakura btw",
   "text_entities": [
    {
     "type": "plain",
     "text": "Nice Kusagano Sora dakimakura btw"
    }
   ]
  },
  {
   "id": 4477,
   "type": "message",
   "date": "2026-02-01T20:18:20",
   "date_unixtime": "1769948300",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "And cute Nashida (?) fumo",
   "text_entities": [
    {
     "type": "plain",
     "text": "And cute Nashida (?) fumo"
    }
   ]
  },
  {
   "id": 4478,
   "type": "message",
   "date": "2026-02-01T20:18:35",
   "date_unixtime": "1769948315",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Your place look pretty nice",
   "text_entities": [
    {
     "type": "plain",
     "text": "Your place look pretty nice"
    }
   ]
  },
  {
   "id": 4479,
   "type": "message",
   "date": "2026-02-01T20:19:00",
   "date_unixtime": "1769948340",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4473,
   "text": "i will check first link later",
   "text_entities": [
    {
     "type": "plain",
     "text": "i will check first link later"
    }
   ]
  },
  {
   "id": 4480,
   "type": "message",
   "date": "2026-02-01T20:19:29",
   "date_unixtime": "1769948369",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "have you really read Subarashiki Hibi and Holy Bible? whole?",
   "text_entities": [
    {
     "type": "plain",
     "text": "have you really read Subarashiki Hibi and Holy Bible? whole?"
    }
   ]
  },
  {
   "id": 4481,
   "type": "message",
   "date": "2026-02-01T20:19:51",
   "date_unixtime": "1769948391",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "sorry, im gonna try to fit everything in one message...",
   "text_entities": [
    {
     "type": "plain",
     "text": "sorry, im gonna try to fit everything in one message..."
    }
   ]
  },
  {
   "id": 4482,
   "type": "message",
   "date": "2026-02-01T20:41:18",
   "date_unixtime": "1769949678",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "> whether you sleep\nofc i sleep but i prefer to wake up early no matter what. and i don't like to ignore people that's why im \"always online\". i can be offline but respond fast\n\n> could not receive messages\nyou have read messages and was online many times during day. dunno if it really was you or someone did use your session (userbot? other people?)\n\n> italian friend\ni probably have read your chat with that friend on your repo, if it was Antonio... this kind of chat w/ people is kinda sad\n\n> ... a few messages in a row\ni usually send it like that when more thoughts come to my mind\n\n> i expected wasm\ni do not really like web programming and never tried it yet. im more into bare metal programming or system programming. i study asm just to understand computer architecture better, to understand all flags in reverse-engineering tools, stack, registers etc cuz i had some problems in previous semester where we did programs for cortex-m0\n\nwdym llms could do low level things well? ",
    {
     "type": "custom_emoji",
     "text": "🤔",
     "document_id": "video_files/sticker (2).webm"
    },
    " \nyou mean explaining something?\n\n> genshin\nahh.. yeah i was trying to find anything useful. cheats, automation, data exporters etc and accidentally found your interesting repo. yeah, i can agree the game is boring\n\ni don't think there is much you need to config in arch. i usually see people using arch, fedora, debian. sometimes nixos (especially trans love it for some reason), gentoo...\n\ni know you know chinese. yes, i didn't yet. like, i tried but didn't continue cuz haven't time for it at all. i know that i need to memorize pinyin at first and made a pinyin deck. but didn't practice much\n\ndamn. i do not post anything online. my insta is full of random edgy arts/edits that i repost. my twitter is full of precious arts reposts. there is nothing useful. you can ask me whatever you want yourself"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "> whether you sleep\nofc i sleep but i prefer to wake up early no matter what. and i don't like to ignore people that's why im \"always online\". i can be offline but respond fast\n\n> could not receive messages\nyou have read messages and was online many times during day. dunno if it really was you or someone did use your session (userbot? other people?)\n\n> italian friend\ni probably have read your chat with that friend on your repo, if it was Antonio... this kind of chat w/ people is kinda sad\n\n> ... a few messages in a row\ni usually send it like that when more thoughts come to my mind\n\n> i expected wasm\ni do not really like web programming and never tried it yet. im more into bare metal programming or system programming. i study asm just to understand computer architecture better, to understand all flags in reverse-engineering tools, stack, registers etc cuz i had some problems in previous semester where we did programs for cortex-m0\n\nwdym llms could do low level things well? "
    },
    {
     "type": "custom_emoji",
     "text": "🤔",
     "document_id": "video_files/sticker (2).webm"
    },
    {
     "type": "plain",
     "text": " \nyou mean explaining something?\n\n> genshin\nahh.. yeah i was trying to find anything useful. cheats, automation, data exporters etc and accidentally found your interesting repo. yeah, i can agree the game is boring\n\ni don't think there is much you need to config in arch. i usually see people using arch, fedora, debian. sometimes nixos (especially trans love it for some reason), gentoo...\n\ni know you know chinese. yes, i didn't yet. like, i tried but didn't continue cuz haven't time for it at all. i know that i need to memorize pinyin at first and made a pinyin deck. but didn't practice much\n\ndamn. i do not post anything online. my insta is full of random edgy arts/edits that i repost. my twitter is full of precious arts reposts. there is nothing useful. you can ask me whatever you want yourself"
    }
   ]
  },
  {
   "id": 4483,
   "type": "message",
   "date": "2026-02-01T20:48:46",
   "date_unixtime": "1769950126",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4471,
   "text": "i will probably never make a personal blog. don't like an idea of sharing stuff about me in public.\n\ni wanted to become friends with you and communicate the way people normally do - like having discussions, sharing things. from the text, it feels like you’re irritated",
   "text_entities": [
    {
     "type": "plain",
     "text": "i will probably never make a personal blog. don't like an idea of sharing stuff about me in public.\n\ni wanted to become friends with you and communicate the way people normally do - like having discussions, sharing things. from the text, it feels like you’re irritated"
    }
   ]
  },
  {
   "id": 4485,
   "type": "message",
   "date": "2026-02-01T21:28:31",
   "date_unixtime": "1769952511",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "i didnt read wonderful everyday or the holy bible. \n\ni put them there because they are often cited/used (like \"the first day the god create ...\" \"the god think it's good, so ...\", in a physics textbook online). the plushie is wakaba mutusmi (mygo).\n\nllms could do low level things well. see ",
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/f/src/branch/master/drafts/20260127%200100%20grow%20hn%20agentic%20vibe%20coding%20working%20evidences.md"
    },
    "\n\na quote on twitter (i dont wanna search the permalink)\n\n",
    {
     "type": "pre",
     "text": "Make it work (AI).\nMake it fast (also AI).\nMake it beautiful (still human).\n\nMake it ethical (still human)\nMake the hard trade off (still human)\nMake it yours (still human)",
     "language": ""
    },
    "\n\nyou can try these prompts (on gemini 3 pro, for example).\n\n",
    {
     "type": "pre",
     "text": "make a website that's a landing page for a shoe brand with slick animations and shoe style layouts with very cool clicks, and the design of the website should jsut be flexing with animations!",
     "language": ""
    },
    "\n\n",
    {
     "type": "pre",
     "text": "设计并创建一个类似 Windows 操作系统的 Web OS，具备完整功能：从文本编辑器、带 Python 的终端、代码编辑器、可玩的游戏，到文件管理器、画图工具、视频编辑器，以及所有重要的 Windows 系统预装软件。可以使用任意库来实现，但务必确保我能把所有代码粘贴进单个 HTML 文件里，并直接在 Chrome 中打开运行。让整体效果有趣、细节丰富，呈现出超出常人预期的细节，在一个代码块中尽情发挥创意与美感。",
     "language": ""
    },
    "\n\nim definitely not irritated. but i understand you, as i read over the message (\"any, even, wall of text, ...\") and feel the tone myself. \n\nmost people have something online. (e.g. a project list, a resume)\n\nbut it's pretty ok if you dont.\n\nim just a bit confused, because\n\n- i could not know you, like browsing tweets or reading blog posts, which i do most of the time. (im not saying you are meaningless. just, when i step back, what are these? lol. like ",
    {
     "type": "link",
     "text": "t.me/ntonino_blog"
    },
    " each post is talking about something, anime, tech gadgets life experience, etc. and ",
    {
     "type": "link",
     "text": "t.me/chykink"
    },
    " ",
    {
     "type": "link",
     "text": "t.me/vtbcyan"
    },
    ") but if you dont want, i wont keep asking. sry.\n- i dont know what to say, because idk what's the topic. and im not good at social (starting a topic). \n\nin essence\n\n- idk who im talking to.\n- idk what to say\n- idk what i could do if i stay here\n\ntake it easy.\n\nbtw, being online does not mean ... you somewhat guessed right. and from my observation, some people are \"last seen recently\" but suddenly get online when you send something. sometimes people are typing... stop typing... typing... and deleting/editing right after sending. pretty weird. i try to ignore that trivial infomation (i try to not infer things from it).\n\nabout communication, if you send something i will reply. that's it. (i dont want to say friend/love/buddy/etc. ive almost never heard the word \"朋友\", lit. friend in my life. i mean, the meaning could be somewhat true, but i dont wanna say the exact word, see ",
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/blogging/src/branch/master/lights/void.md"
    },
    ") sry if im offline sometimes. maybe im in a flow state learning/exploring/creating something.\n\nim gonna create a personal design system and integrate with ollama in the evening. with chatgpt."
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "i didnt read wonderful everyday or the holy bible. \n\ni put them there because they are often cited/used (like \"the first day the god create ...\" \"the god think it's good, so ...\", in a physics textbook online). the plushie is wakaba mutusmi (mygo).\n\nllms could do low level things well. see "
    },
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/f/src/branch/master/drafts/20260127%200100%20grow%20hn%20agentic%20vibe%20coding%20working%20evidences.md"
    },
    {
     "type": "plain",
     "text": "\n\na quote on twitter (i dont wanna search the permalink)\n\n"
    },
    {
     "type": "pre",
     "text": "Make it work (AI).\nMake it fast (also AI).\nMake it beautiful (still human).\n\nMake it ethical (still human)\nMake the hard trade off (still human)\nMake it yours (still human)",
     "language": ""
    },
    {
     "type": "plain",
     "text": "\n\nyou can try these prompts (on gemini 3 pro, for example).\n\n"
    },
    {
     "type": "pre",
     "text": "make a website that's a landing page for a shoe brand with slick animations and shoe style layouts with very cool clicks, and the design of the website should jsut be flexing with animations!",
     "language": ""
    },
    {
     "type": "plain",
     "text": "\n\n"
    },
    {
     "type": "pre",
     "text": "设计并创建一个类似 Windows 操作系统的 Web OS，具备完整功能：从文本编辑器、带 Python 的终端、代码编辑器、可玩的游戏，到文件管理器、画图工具、视频编辑器，以及所有重要的 Windows 系统预装软件。可以使用任意库来实现，但务必确保我能把所有代码粘贴进单个 HTML 文件里，并直接在 Chrome 中打开运行。让整体效果有趣、细节丰富，呈现出超出常人预期的细节，在一个代码块中尽情发挥创意与美感。",
     "language": ""
    },
    {
     "type": "plain",
     "text": "\n\nim definitely not irritated. but i understand you, as i read over the message (\"any, even, wall of text, ...\") and feel the tone myself. \n\nmost people have something online. (e.g. a project list, a resume)\n\nbut it's pretty ok if you dont.\n\nim just a bit confused, because\n\n- i could not know you, like browsing tweets or reading blog posts, which i do most of the time. (im not saying you are meaningless. just, when i step back, what are these? lol. like "
    },
    {
     "type": "link",
     "text": "t.me/ntonino_blog"
    },
    {
     "type": "plain",
     "text": " each post is talking about something, anime, tech gadgets life experience, etc. and "
    },
    {
     "type": "link",
     "text": "t.me/chykink"
    },
    {
     "type": "plain",
     "text": " "
    },
    {
     "type": "link",
     "text": "t.me/vtbcyan"
    },
    {
     "type": "plain",
     "text": ") but if you dont want, i wont keep asking. sry.\n- i dont know what to say, because idk what's the topic. and im not good at social (starting a topic). \n\nin essence\n\n- idk who im talking to.\n- idk what to say\n- idk what i could do if i stay here\n\ntake it easy.\n\nbtw, being online does not mean ... you somewhat guessed right. and from my observation, some people are \"last seen recently\" but suddenly get online when you send something. sometimes people are typing... stop typing... typing... and deleting/editing right after sending. pretty weird. i try to ignore that trivial infomation (i try to not infer things from it).\n\nabout communication, if you send something i will reply. that's it. (i dont want to say friend/love/buddy/etc. ive almost never heard the word \"朋友\", lit. friend in my life. i mean, the meaning could be somewhat true, but i dont wanna say the exact word, see "
    },
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/blogging/src/branch/master/lights/void.md"
    },
    {
     "type": "plain",
     "text": ") sry if im offline sometimes. maybe im in a flow state learning/exploring/creating something.\n\nim gonna create a personal design system and integrate with ollama in the evening. with chatgpt."
    }
   ]
  },
  {
   "id": 4486,
   "type": "message",
   "date": "2026-02-01T21:51:40",
   "date_unixtime": "1769953900",
   "edited": "2026-02-02T03:00:26",
   "edited_unixtime": "1769972426",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4485,
   "text": [
    "what about 100 days of solitude? i saw you had a photo of the book in chinese. funny that it had a book title in french anyway ",
    {
     "type": "custom_emoji",
     "text": "🤔",
     "document_id": "video_files/sticker (2).webm"
    },
    "\n\ni started to read wonderful everyday about a month ago but stopped cuz wanted to read all the books  vn refers to. i’ve actually already read about half of them... i have read almost whole bible but not as a religious fan and did it a long time ago... i need to reread it but don't think there is much point in doing this\n\nif i do take notes, i keep them only locally. i don't really do notes anymore though. most of them were about dreams (and interpreting), but i don't see dreams much now, and don't think interpreting them is useful anymore\n\nsee, you can learn about me by our convo. i think it's  enough. you can talk about whatever is on your mind. i don't mind anything but can't respond well to some topics. we have many things in common imo. vns, literature, linux, programming at least. if you want to share something - feel free. i dont care about the length of the text, don't care about any taboo and gonna check it and reply to anything\n\n\"last seen recently\" means a person made their online activity private. i can make it available for you or just add in contacts. i don't mind. rn you see me online only when i send messages, write a message or read msgs that you sent\nupd.: i added you to my contacts \n\ni don't care about calling someone by some role in your life. the way people treat each other tells more than words. you don't need to call someone a friend to be friends with them. i see you are a busy person and it’s okay that you have your own stuff to do. honestly, i got kind of obsessed with you once i saw your repo and notes, and seeing you come online but not reply for hours hurt a bit. i thought you didn’t want to chat at all. i didn’t have any information about why you weren’t responding and was expecting at least some message, like that you were busy and would respond later, or that you weren’t looking for people to chat. now i feel some relief, everything is fine"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "what about 100 days of solitude? i saw you had a photo of the book in chinese. funny that it had a book title in french anyway "
    },
    {
     "type": "custom_emoji",
     "text": "🤔",
     "document_id": "video_files/sticker (2).webm"
    },
    {
     "type": "plain",
     "text": "\n\ni started to read wonderful everyday about a month ago but stopped cuz wanted to read all the books  vn refers to. i’ve actually already read about half of them... i have read almost whole bible but not as a religious fan and did it a long time ago... i need to reread it but don't think there is much point in doing this\n\nif i do take notes, i keep them only locally. i don't really do notes anymore though. most of them were about dreams (and interpreting), but i don't see dreams much now, and don't think interpreting them is useful anymore\n\nsee, you can learn about me by our convo. i think it's  enough. you can talk about whatever is on your mind. i don't mind anything but can't respond well to some topics. we have many things in common imo. vns, literature, linux, programming at least. if you want to share something - feel free. i dont care about the length of the text, don't care about any taboo and gonna check it and reply to anything\n\n\"last seen recently\" means a person made their online activity private. i can make it available for you or just add in contacts. i don't mind. rn you see me online only when i send messages, write a message or read msgs that you sent\nupd.: i added you to my contacts \n\ni don't care about calling someone by some role in your life. the way people treat each other tells more than words. you don't need to call someone a friend to be friends with them. i see you are a busy person and it’s okay that you have your own stuff to do. honestly, i got kind of obsessed with you once i saw your repo and notes, and seeing you come online but not reply for hours hurt a bit. i thought you didn’t want to chat at all. i didn’t have any information about why you weren’t responding and was expecting at least some message, like that you were busy and would respond later, or that you weren’t looking for people to chat. now i feel some relief, everything is fine"
    }
   ]
  },
  {
   "id": 4487,
   "type": "message",
   "date": "2026-02-01T22:11:06",
   "date_unixtime": "1769955066",
   "edited": "2026-02-01T22:11:56",
   "edited_unixtime": "1769955116",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "feeling kinda sleepy but have some stuff to do. i thought you are usually going to sleep at ~23. i think ive seen something about your sleep schedule on your repo. but somehow you were online in such a late hour last night. my sleep schedule sucks rn and i don't feel like fixing it. fell asleep late today, woke up in early morning",
   "text_entities": [
    {
     "type": "plain",
     "text": "feeling kinda sleepy but have some stuff to do. i thought you are usually going to sleep at ~23. i think ive seen something about your sleep schedule on your repo. but somehow you were online in such a late hour last night. my sleep schedule sucks rn and i don't feel like fixing it. fell asleep late today, woke up in early morning"
    }
   ]
  },
  {
   "id": 4488,
   "type": "message",
   "date": "2026-02-01T22:27:43",
   "date_unixtime": "1769956063",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "don't you share anything in dms with anyone on daily basis? im curious how do you usually spend your day",
   "text_entities": [
    {
     "type": "plain",
     "text": "don't you share anything in dms with anyone on daily basis? im curious how do you usually spend your day"
    }
   ]
  },
  {
   "id": 4489,
   "type": "message",
   "date": "2026-02-01T22:39:45",
   "date_unixtime": "1769956785",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4471,
   "text": "there is a lot of chinese chats. some are really big. and i think i have some sticker packs from there too",
   "text_entities": [
    {
     "type": "plain",
     "text": "there is a lot of chinese chats. some are really big. and i think i have some sticker packs from there too"
    }
   ]
  },
  {
   "id": 4493,
   "type": "message",
   "date": "2026-02-01T22:43:17",
   "date_unixtime": "1769956997",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (1).webp",
   "file_name": "sticker.webp",
   "file_size": 24664,
   "thumbnail": "stickers/sticker (1).webp_thumb.jpg",
   "thumbnail_file_size": 14660,
   "media_type": "sticker",
   "sticker_emoji": "👶",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4494,
   "type": "message",
   "date": "2026-02-02T01:50:32",
   "date_unixtime": "1769968232",
   "edited": "2026-02-02T01:50:45",
   "edited_unixtime": "1769968245",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_1@02-02-2026_01-50-32.jpg",
   "photo_file_size": 228529,
   "width": 853,
   "height": 1280,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4495,
   "type": "message",
   "date": "2026-02-02T01:50:32",
   "date_unixtime": "1769968232",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_2@02-02-2026_01-50-32.jpg",
   "photo_file_size": 216815,
   "width": 990,
   "height": 1024,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4496,
   "type": "message",
   "date": "2026-02-02T01:50:32",
   "date_unixtime": "1769968232",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_3@02-02-2026_01-50-32.jpg",
   "photo_file_size": 97019,
   "width": 801,
   "height": 1280,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4497,
   "type": "message",
   "date": "2026-02-02T01:50:32",
   "date_unixtime": "1769968232",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_4@02-02-2026_01-50-32.jpg",
   "photo_file_size": 128103,
   "width": 888,
   "height": 1280,
   "media_spoiler": true,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4498,
   "type": "message",
   "date": "2026-02-02T01:50:32",
   "date_unixtime": "1769968232",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_5@02-02-2026_01-50-32.jpg",
   "photo_file_size": 103902,
   "width": 1228,
   "height": 1280,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4499,
   "type": "message",
   "date": "2026-02-02T01:50:33",
   "date_unixtime": "1769968233",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_6@02-02-2026_01-50-33.jpg",
   "photo_file_size": 90593,
   "width": 671,
   "height": 1280,
   "media_spoiler": true,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4500,
   "type": "message",
   "date": "2026-02-02T01:50:33",
   "date_unixtime": "1769968233",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_7@02-02-2026_01-50-33.jpg",
   "photo_file_size": 94804,
   "width": 1080,
   "height": 1080,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4501,
   "type": "message",
   "date": "2026-02-02T01:50:33",
   "date_unixtime": "1769968233",
   "edited": "2026-02-02T01:51:56",
   "edited_unixtime": "1769968316",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_8@02-02-2026_01-50-33.jpg",
   "photo_file_size": 112824,
   "width": 790,
   "height": 1280,
   "media_spoiler": true,
   "text": "i like looking at content on some media platforms. my x, tumblr, xiaohingshu and so on mostly contain reposts of nice art, rarely memes, sometimes photos of bjd dolls or cosplayers. i repost things that i find aesthetic. i just saw your pixiv and think it's safe to show anything from there. you won't know much about me if you check my profiles. just my taste",
   "text_entities": [
    {
     "type": "plain",
     "text": "i like looking at content on some media platforms. my x, tumblr, xiaohingshu and so on mostly contain reposts of nice art, rarely memes, sometimes photos of bjd dolls or cosplayers. i repost things that i find aesthetic. i just saw your pixiv and think it's safe to show anything from there. you won't know much about me if you check my profiles. just my taste"
    }
   ]
  },
  {
   "id": 4502,
   "type": "message",
   "date": "2026-02-02T01:50:33",
   "date_unixtime": "1769968233",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_9@02-02-2026_01-50-33.jpg",
   "photo_file_size": 195302,
   "width": 1067,
   "height": 1280,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4503,
   "type": "message",
   "date": "2026-02-02T01:50:33",
   "date_unixtime": "1769968233",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_10@02-02-2026_01-50-33.jpg",
   "photo_file_size": 208317,
   "width": 999,
   "height": 1280,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4504,
   "type": "message",
   "date": "2026-02-02T02:00:29",
   "date_unixtime": "1769968829",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "about cybersecurity, programming, news i read on telegram",
   "text_entities": [
    {
     "type": "plain",
     "text": "about cybersecurity, programming, news i read on telegram"
    }
   ]
  },
  {
   "id": 4505,
   "type": "message",
   "date": "2026-02-02T02:12:02",
   "date_unixtime": "1769969522",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4503,
   "text": "sora is beautiful and really aesthetic too. i love her design",
   "text_entities": [
    {
     "type": "plain",
     "text": "sora is beautiful and really aesthetic too. i love her design"
    }
   ]
  },
  {
   "id": 4506,
   "type": "message",
   "date": "2026-02-02T17:44:46",
   "date_unixtime": "1770025486",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Damn",
   "text_entities": [
    {
     "type": "plain",
     "text": "Damn"
    }
   ]
  },
  {
   "id": 4507,
   "type": "message",
   "date": "2026-02-02T17:45:25",
   "date_unixtime": "1770025525",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "you really do post your whole chat history with others... why?",
   "text_entities": [
    {
     "type": "plain",
     "text": "you really do post your whole chat history with others... why?"
    }
   ]
  },
  {
   "id": 4508,
   "type": "message",
   "date": "2026-02-02T17:47:41",
   "date_unixtime": "1770025661",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "and i actually did ask you about something straight. in some lines i wasn't straight, but still was expecting something in response",
   "text_entities": [
    {
     "type": "plain",
     "text": "and i actually did ask you about something straight. in some lines i wasn't straight, but still was expecting something in response"
    }
   ]
  },
  {
   "id": 4509,
   "type": "message",
   "date": "2026-02-02T17:48:26",
   "date_unixtime": "1770025706",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4507,
   "text": "i don't really want to be on someone's public log files honestly",
   "text_entities": [
    {
     "type": "plain",
     "text": "i don't really want to be on someone's public log files honestly"
    }
   ]
  },
  {
   "id": 4510,
   "type": "message",
   "date": "2026-02-02T17:48:47",
   "date_unixtime": "1770025727",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (2).webp",
   "file_name": "sticker.webp",
   "file_size": 21110,
   "thumbnail": "stickers/sticker (2).webp_thumb.jpg",
   "thumbnail_file_size": 15410,
   "media_type": "sticker",
   "sticker_emoji": "😃",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4511,
   "type": "message",
   "date": "2026-02-02T17:55:31",
   "date_unixtime": "1770026131",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4508,
   "text": "like, you didn't answer where do you study …",
   "text_entities": [
    {
     "type": "plain",
     "text": "like, you didn't answer where do you study …"
    }
   ]
  },
  {
   "id": 4512,
   "type": "message",
   "date": "2026-02-02T23:59:55",
   "date_unixtime": "1770047995",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "im intentionally not try to respond fast.\n\n(i remove some explanation to value your time. let me be simple.)\n\nmonths before, a schoolmate (idk who is he. although he definitely knows me and maybe recognizes my face.) asks me a math problem. i respond very fast. \n\n> the problem: set A has all positive odd numbers. set B has 2, 4, 8, ... merge A and B, sort. let it be array a_n. (looks like 1, 2, 3, 4, 5, 7, 8, 9, 11, 13, 15, 16, ...). let s_n be sigma of a_1 a_n (s_2 = a_1 + a_2, s_10 = a_1 + ... + a_10). find out the minimum n that makes s_n > 12 a_{n+1}.\n\nbecause he's asking for a specific, well defined problem. (a photo on a problemset actually)\n\nsee ",
    {
     "type": "link",
     "text": "https://nohello.net/ru"
    },
    "\n\n> you can talk about whatever is on your mind.\n\ni wont. i have some markdown files to keep my thoughts and i often organize them. i dont think it's a good idea. it's better if you want\n\n> don't you share anything in dms with anyone on daily basis? im curious how do you usually spend your day.\n\ni... actually dont, most of the time, i mean. definitely not \"on daily basis\". about \"how do you usually spend your day\", sleep, having meal most of the time. in spare time, i could chat with chatgpt, watch bangumis/films, try to create something (for example, ask chatgpt to write code, paste error message several times, and finally i have something that works.), play games (clash royale, duolingo, ...), watching streamers (i wont paste the full subs list here, although it's public), etc.\n\nactually you could infer my daily routine from my public repos. you could see my all of my llm chats. you could even see my active window title at any time (i havent built a decent ui for that). but it might not worth your time. \n\nthe never-ending now\n\n",
    {
     "type": "pre",
     "text": "I once attended a comedy show with a group of friends. Since the venue was across town, we split an SUV. I sat in the back. You know... all the way in the rear, where the seats get so narrow that you have to do gymnastics just to get back there.\n\nFrom the moment the driver hit the gas pedal, everybody was on their phones. From the back row, I watched my friends scroll their social media feeds with ferocious intensity. One thing stuck out: the people in front of me only consumed content created within the last 24 hours.\n\nNo exceptions.\n\nI succumb to the same impulse. Chances are, so do you.\n\nThe structure of our social media feeds place us in a Never-Ending Now. Like hamsters running on a wheel, we live in an endless cycle of ephemeral content consumption --- a merry-go-round that spins faster and faster but barely goes anywhere. Stuck in the fury of the present, we're swept up in dizzying chaos like leaves in a gale-force wind. Even though on the Internet, we're just a click away from the greatest authors of all time, from Plato to Tolstoy, we default to novelty instead of timelessness.\n\nWe're trapped in a Never-Ending Now --- blind to our place in history, engulfed in the present moment, overwhelmed by the slightest breeze of chaos.\n\nHere's the bottom line: How can you prioritize the accumulated wisdom of humanity over the impulses of the past 24 hours?",
     "language": ""
    },
    "\n\nless by durov\n\n",
    {
     "type": "pre",
     "text": "This year, I wish you less —\n\nless information 📣\nless food 🍆\nless entertainment 📺\nless communication 💬\nless stimulation ⚡️\n\nYou already have too much of all that, and it stands in the way of your serenity 🧊, health 💪, sleep 💤 and creativity 🖼.\n\nMerry Christmas! 🎄",
     "language": ""
    },
    "\n\nsns are full of hype and fomo.\n\nsimon wilson has a premium blog subscription for sending you less (summary, highlights of the blog posts) instead of more access. \n\nif you learn reading comprehension at school, you could capture the essence: im saying sending one insight a week/month/year is better than sending nonsense every hour. it's better"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "im intentionally not try to respond fast.\n\n(i remove some explanation to value your time. let me be simple.)\n\nmonths before, a schoolmate (idk who is he. although he definitely knows me and maybe recognizes my face.) asks me a math problem. i respond very fast. \n\n> the problem: set A has all positive odd numbers. set B has 2, 4, 8, ... merge A and B, sort. let it be array a_n. (looks like 1, 2, 3, 4, 5, 7, 8, 9, 11, 13, 15, 16, ...). let s_n be sigma of a_1 a_n (s_2 = a_1 + a_2, s_10 = a_1 + ... + a_10). find out the minimum n that makes s_n > 12 a_{n+1}.\n\nbecause he's asking for a specific, well defined problem. (a photo on a problemset actually)\n\nsee "
    },
    {
     "type": "link",
     "text": "https://nohello.net/ru"
    },
    {
     "type": "plain",
     "text": "\n\n> you can talk about whatever is on your mind.\n\ni wont. i have some markdown files to keep my thoughts and i often organize them. i dont think it's a good idea. it's better if you want\n\n> don't you share anything in dms with anyone on daily basis? im curious how do you usually spend your day.\n\ni... actually dont, most of the time, i mean. definitely not \"on daily basis\". about \"how do you usually spend your day\", sleep, having meal most of the time. in spare time, i could chat with chatgpt, watch bangumis/films, try to create something (for example, ask chatgpt to write code, paste error message several times, and finally i have something that works.), play games (clash royale, duolingo, ...), watching streamers (i wont paste the full subs list here, although it's public), etc.\n\nactually you could infer my daily routine from my public repos. you could see my all of my llm chats. you could even see my active window title at any time (i havent built a decent ui for that). but it might not worth your time. \n\nthe never-ending now\n\n"
    },
    {
     "type": "pre",
     "text": "I once attended a comedy show with a group of friends. Since the venue was across town, we split an SUV. I sat in the back. You know... all the way in the rear, where the seats get so narrow that you have to do gymnastics just to get back there.\n\nFrom the moment the driver hit the gas pedal, everybody was on their phones. From the back row, I watched my friends scroll their social media feeds with ferocious intensity. One thing stuck out: the people in front of me only consumed content created within the last 24 hours.\n\nNo exceptions.\n\nI succumb to the same impulse. Chances are, so do you.\n\nThe structure of our social media feeds place us in a Never-Ending Now. Like hamsters running on a wheel, we live in an endless cycle of ephemeral content consumption --- a merry-go-round that spins faster and faster but barely goes anywhere. Stuck in the fury of the present, we're swept up in dizzying chaos like leaves in a gale-force wind. Even though on the Internet, we're just a click away from the greatest authors of all time, from Plato to Tolstoy, we default to novelty instead of timelessness.\n\nWe're trapped in a Never-Ending Now --- blind to our place in history, engulfed in the present moment, overwhelmed by the slightest breeze of chaos.\n\nHere's the bottom line: How can you prioritize the accumulated wisdom of humanity over the impulses of the past 24 hours?",
     "language": ""
    },
    {
     "type": "plain",
     "text": "\n\nless by durov\n\n"
    },
    {
     "type": "pre",
     "text": "This year, I wish you less —\n\nless information 📣\nless food 🍆\nless entertainment 📺\nless communication 💬\nless stimulation ⚡️\n\nYou already have too much of all that, and it stands in the way of your serenity 🧊, health 💪, sleep 💤 and creativity 🖼.\n\nMerry Christmas! 🎄",
     "language": ""
    },
    {
     "type": "plain",
     "text": "\n\nsns are full of hype and fomo.\n\nsimon wilson has a premium blog subscription for sending you less (summary, highlights of the blog posts) instead of more access. \n\nif you learn reading comprehension at school, you could capture the essence: im saying sending one insight a week/month/year is better than sending nonsense every hour. it's better"
    }
   ]
  },
  {
   "id": 4513,
   "type": "message",
   "date": "2026-02-02T23:59:55",
   "date_unixtime": "1770047995",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "about keeping everything... it's about data control. if you save your chats/tweets/blog posts local. you could do anything. you could search across text (vscode builtin search, or grep), you could give to llms, you could analyze, you could keep for years. (imagine these: at the same time last year what are you doing. what friend do you talk the most to. what's the word distribution or word cloud. what time of a day do you talk, what's the statistics. what are the topics or tags. what's the impact on your life. what are the quotes that touch you the most.) if you dont intentionally save them today, you will lose them forever. a decade later, maybe your account is banned/changes, maybe the app server is down.\n\n",
    {
     "type": "pre",
     "text": "File over app\n\nFile over app is a philosophy: if you want to create digital artifacts that last, they must be files you can control, in formats that are easy to retrieve and read. Use tools that give you this freedom.\n\nFile over app is an appeal to tool makers: accept that all software is ephemeral, and give people ownership over their data.\n\nIn the fullness of time, the files you create are more important than the tools you use to create them. Apps are ephemeral, but your files have a chance to last.\n\nThe pyramids of Egypt contain hieroglyphs that were chiseled in stone thousands of years ago. The ideas hieroglyphs convey are more important than the type of chisel that was used to carve them.\n\nThe world is filled with ideas from generations past, transmitted through many mediums, from clay tablets to manuscripts, paintings, sculptures, and tapestries. These artifacts are objects that you can touch, hold, own, store, preserve, and look at. To read something written on paper all you need is eyeballs.\n\nToday, we are creating innumerable digital artifacts, but most of these artifacts are out of our control. They are stored on servers, in databases, gated behind an internet connection, and login to a cloud service. Even the files on your hard drive use proprietary formats that make them incompatible with older systems.\n\nParaphrasing something I wrote recently:\n\n> If you want your writing to still be readable on a computer from the 2060s or 2160s, it’s important that your notes can be read on a computer from the 1960s.\n\nYou should want the files you create to be durable, not only for posterity, but also for your future self. You never know when you might want to go back to something you created years or decades ago. Don’t lock your data into a format you can’t retrieve.\n\nThese days I write using an app I help make called Obsidian (\n@obsdmd\n), but it’s a delusion to think it will last forever. The app will eventually become obsolete. It’s the plain text files I create that are designed to last. Who knows if anyone will want to read them besides me, but future me is enough of an audience to make it worthwhile.",
     "language": ""
    },
    "\n\nabout making them public. git is somewhere you could know. you could find anytime anywhere. anyone could access. but few, or no one will actually browse your \"study notes\". since you dont like it, i separate the file out of the repo. although it's unsafer now: if there's something wrong with my machine i will lose things forever. (actually i factory reset my phone in jan 2026 because running irreversible adb commands making the mobile network, sms, and phone calls unusable). if i change my phone number maybe i could lose access to telegram. (new +86 phone numbers could not register tg for free. some of my friends are detected as spam and banned by a black box algorithm.) a balanced approach is using encryption. (e.g. encrypt the data with my twitter handle using crypto libraires. or just adding 1 to every character's unicode/ascii so they wont be indexed by search engines.) but i wont do that for its complexity.\n\nbtw, i study in shanghai. im in winter holidays. you ve already said that. if you are good at geoguessr/tuxun, maybe you could infer a lot. but i dont think you will do that. i dont really sleep at 23."
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "about keeping everything... it's about data control. if you save your chats/tweets/blog posts local. you could do anything. you could search across text (vscode builtin search, or grep), you could give to llms, you could analyze, you could keep for years. (imagine these: at the same time last year what are you doing. what friend do you talk the most to. what's the word distribution or word cloud. what time of a day do you talk, what's the statistics. what are the topics or tags. what's the impact on your life. what are the quotes that touch you the most.) if you dont intentionally save them today, you will lose them forever. a decade later, maybe your account is banned/changes, maybe the app server is down.\n\n"
    },
    {
     "type": "pre",
     "text": "File over app\n\nFile over app is a philosophy: if you want to create digital artifacts that last, they must be files you can control, in formats that are easy to retrieve and read. Use tools that give you this freedom.\n\nFile over app is an appeal to tool makers: accept that all software is ephemeral, and give people ownership over their data.\n\nIn the fullness of time, the files you create are more important than the tools you use to create them. Apps are ephemeral, but your files have a chance to last.\n\nThe pyramids of Egypt contain hieroglyphs that were chiseled in stone thousands of years ago. The ideas hieroglyphs convey are more important than the type of chisel that was used to carve them.\n\nThe world is filled with ideas from generations past, transmitted through many mediums, from clay tablets to manuscripts, paintings, sculptures, and tapestries. These artifacts are objects that you can touch, hold, own, store, preserve, and look at. To read something written on paper all you need is eyeballs.\n\nToday, we are creating innumerable digital artifacts, but most of these artifacts are out of our control. They are stored on servers, in databases, gated behind an internet connection, and login to a cloud service. Even the files on your hard drive use proprietary formats that make them incompatible with older systems.\n\nParaphrasing something I wrote recently:\n\n> If you want your writing to still be readable on a computer from the 2060s or 2160s, it’s important that your notes can be read on a computer from the 1960s.\n\nYou should want the files you create to be durable, not only for posterity, but also for your future self. You never know when you might want to go back to something you created years or decades ago. Don’t lock your data into a format you can’t retrieve.\n\nThese days I write using an app I help make called Obsidian (\n@obsdmd\n), but it’s a delusion to think it will last forever. The app will eventually become obsolete. It’s the plain text files I create that are designed to last. Who knows if anyone will want to read them besides me, but future me is enough of an audience to make it worthwhile.",
     "language": ""
    },
    {
     "type": "plain",
     "text": "\n\nabout making them public. git is somewhere you could know. you could find anytime anywhere. anyone could access. but few, or no one will actually browse your \"study notes\". since you dont like it, i separate the file out of the repo. although it's unsafer now: if there's something wrong with my machine i will lose things forever. (actually i factory reset my phone in jan 2026 because running irreversible adb commands making the mobile network, sms, and phone calls unusable). if i change my phone number maybe i could lose access to telegram. (new +86 phone numbers could not register tg for free. some of my friends are detected as spam and banned by a black box algorithm.) a balanced approach is using encryption. (e.g. encrypt the data with my twitter handle using crypto libraires. or just adding 1 to every character's unicode/ascii so they wont be indexed by search engines.) but i wont do that for its complexity.\n\nbtw, i study in shanghai. im in winter holidays. you ve already said that. if you are good at geoguessr/tuxun, maybe you could infer a lot. but i dont think you will do that. i dont really sleep at 23."
    }
   ]
  },
  {
   "id": 4514,
   "type": "message",
   "date": "2026-02-02T23:59:55",
   "date_unixtime": "1770047995",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "since you dont know what to say (your messages imply that. you say \"are you a real person\" instead of asking my opinion on something, consulting a problem, or sharing some insights. it's common of just retweeting arts. ive seen many twitter acc like this although i dont really subscribe them.), let me be more active.\n\nfor example\n\n<!-- - you write code. what's your preference. like language. library (npm/pnpm/bun, react/solid/svelte). snake case or camel case. (i dont think you are gonna write assembly in the future. it's too low level, used in rev engineering. it seems that you are university grade 1, no personal projects, so i dont expect you could answer it. like me comment this.) -->\n- some universities dont teach much. that's common. many use ",
    {
     "type": "link",
     "text": "csdiy.wiki"
    },
    ". what do you think of this. are you interesting in something.\n- what llms (chatgpt/claude/gemini/grok/...) do you like. why. (or maybe you dont use)\n- what do you think about \"something i believe\" on ",
    {
     "type": "link",
     "text": "nat.org"
    },
    ".\n- do you like ",
    {
     "type": "link",
     "text": "larr.net"
    },
    " ",
    {
     "type": "link",
     "text": "lr0.org"
    },
    "\n- what do you think about ",
    {
     "type": "link",
     "text": "os.ryo.lu"
    },
    "\n- what tools do you use. (e.g. i use ubuntu, snap chromium, vscode with dracula theme, scrcpy)"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "since you dont know what to say (your messages imply that. you say \"are you a real person\" instead of asking my opinion on something, consulting a problem, or sharing some insights. it's common of just retweeting arts. ive seen many twitter acc like this although i dont really subscribe them.), let me be more active.\n\nfor example\n\n<!-- - you write code. what's your preference. like language. library (npm/pnpm/bun, react/solid/svelte). snake case or camel case. (i dont think you are gonna write assembly in the future. it's too low level, used in rev engineering. it seems that you are university grade 1, no personal projects, so i dont expect you could answer it. like me comment this.) -->\n- some universities dont teach much. that's common. many use "
    },
    {
     "type": "link",
     "text": "csdiy.wiki"
    },
    {
     "type": "plain",
     "text": ". what do you think of this. are you interesting in something.\n- what llms (chatgpt/claude/gemini/grok/...) do you like. why. (or maybe you dont use)\n- what do you think about \"something i believe\" on "
    },
    {
     "type": "link",
     "text": "nat.org"
    },
    {
     "type": "plain",
     "text": ".\n- do you like "
    },
    {
     "type": "link",
     "text": "larr.net"
    },
    {
     "type": "plain",
     "text": " "
    },
    {
     "type": "link",
     "text": "lr0.org"
    },
    {
     "type": "plain",
     "text": "\n- what do you think about "
    },
    {
     "type": "link",
     "text": "os.ryo.lu"
    },
    {
     "type": "plain",
     "text": "\n- what tools do you use. (e.g. i use ubuntu, snap chromium, vscode with dracula theme, scrcpy)"
    }
   ]
  },
  {
   "id": 4517,
   "type": "message",
   "date": "2026-02-03T01:27:57",
   "date_unixtime": "1770053277",
   "edited": "2026-02-03T02:54:50",
   "edited_unixtime": "1770058490",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "i don't think you would like to chat w/ someone who is stalking you. i don't need to do anything like that. i will just ask you about something im curious about. i respect the space of people i talk to\n\nsome topics there are debatable and we should discuss them properly message-by-message imo or i should write a good response in one message which i cannot do rn. but i will answer to some parts of your text:\n\ntools:\n- alpine / gentoo linux as os\n- llvm (ld.lld, clang, clang++, llvm-bolt, llvm-profdata, lldb ... i usually prefer their tools to any others)\n- to build stuff for cortex-m0  and test it i used gcc arm (building) and renode (testing)\n- helix (as a text editor, much better than (n)vim for me. i do use it for coding as well)\n- chromium_clang (avx2 release, it's built with optimizations and maintainer does use llvm to build it). on my phone i do use cromite w/ security patches. i fucking hate firefox btw\n- ghidra (for reverse engineering) or some other tools but not much\n- forced to use windbg on windows to debug some stuff\n- python as a calculator and converter for numbers to bin/hex/char etc or for some other simple stuff\n- rg (ripgrep) to find text in files with regexp\n- fd (fd-find) to find files with regexp\n- zsh as shell\n- htmlq, jq\n- gallery-dl, yt-dlp\n- oxipng, ect (to compress images as much as it possible)\n- waifu2x-ncnn-vulkan (to upscale images)\n- gimp (to edit images)\n- krita (to draw)\n- throne (to connect to proxy on PC) and v2ray-ng for the same purpose on phone\n- Xray-core as proxy-server\n- mpv\n- obsidian, anki (you know)\n- keepassxc (store passwords)\n- 64gram as a telegram client (though it would be better to patch original tdesktop instead, but it takes time.. i don't want to do that rn)\n- sumatrapdf to read books\n- dnscrypt-proxy\n- zapret\n\ni do not automate stuff the way you do, there is nothing much interesting to u...\n\ni have checked ",
    {
     "type": "link",
     "text": "csdiy.wiki"
    },
    " the first time you sent it. thanks for a good resource, i will try something from there after i finish the book im reading now"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "i don't think you would like to chat w/ someone who is stalking you. i don't need to do anything like that. i will just ask you about something im curious about. i respect the space of people i talk to\n\nsome topics there are debatable and we should discuss them properly message-by-message imo or i should write a good response in one message which i cannot do rn. but i will answer to some parts of your text:\n\ntools:\n- alpine / gentoo linux as os\n- llvm (ld.lld, clang, clang++, llvm-bolt, llvm-profdata, lldb ... i usually prefer their tools to any others)\n- to build stuff for cortex-m0  and test it i used gcc arm (building) and renode (testing)\n- helix (as a text editor, much better than (n)vim for me. i do use it for coding as well)\n- chromium_clang (avx2 release, it's built with optimizations and maintainer does use llvm to build it). on my phone i do use cromite w/ security patches. i fucking hate firefox btw\n- ghidra (for reverse engineering) or some other tools but not much\n- forced to use windbg on windows to debug some stuff\n- python as a calculator and converter for numbers to bin/hex/char etc or for some other simple stuff\n- rg (ripgrep) to find text in files with regexp\n- fd (fd-find) to find files with regexp\n- zsh as shell\n- htmlq, jq\n- gallery-dl, yt-dlp\n- oxipng, ect (to compress images as much as it possible)\n- waifu2x-ncnn-vulkan (to upscale images)\n- gimp (to edit images)\n- krita (to draw)\n- throne (to connect to proxy on PC) and v2ray-ng for the same purpose on phone\n- Xray-core as proxy-server\n- mpv\n- obsidian, anki (you know)\n- keepassxc (store passwords)\n- 64gram as a telegram client (though it would be better to patch original tdesktop instead, but it takes time.. i don't want to do that rn)\n- sumatrapdf to read books\n- dnscrypt-proxy\n- zapret\n\ni do not automate stuff the way you do, there is nothing much interesting to u...\n\ni have checked "
    },
    {
     "type": "link",
     "text": "csdiy.wiki"
    },
    {
     "type": "plain",
     "text": " the first time you sent it. thanks for a good resource, i will try something from there after i finish the book im reading now"
    }
   ]
  },
  {
   "id": 4518,
   "type": "message",
   "date": "2026-02-03T01:53:03",
   "date_unixtime": "1770054783",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "llms: chatgpt and grok mostly. grok saved me few times, it's better at finding resources you need. i don't really code with llms, just ask them. and i don't really trust ai apps or their code:\n- ",
    {
     "type": "link",
     "text": "https://t.me/vxunderground/8016"
    },
    "\n",
    {
     "type": "bold",
     "text": "tl;dr:"
    },
    " hundreds of AI apps are leaking millions of users’ private data and conversations\n\n- ",
    {
     "type": "text_link",
     "text": "microsoft use ai to code windows",
     "href": "https://www.tomshardware.com/tech-industry/artificial-intelligence/microsofts-ceo-reveals-that-ai-writes-up-to-30-percent-of-its-code-some-projects-may-have-all-of-its-code-written-by-ai"
    },
    ". ",
    {
     "type": "text_link",
     "text": "some of the components in windows are broken since 2h24",
     "href": "https://overclock3d.net/news/software/yes-windows-is-broken-microsoft-admits/"
    },
    ". there’s no strict evidence tying this directly to ai though. windows drags a massive amount of legacy shit from release to release, and trying to fix or refactor that kind of codebase with ai is likely challenging and risky\n\n - ",
    {
     "type": "link",
     "text": "https://www.linkedin.com/pulse/hacking-clawdbot-eating-lobster-souls-jamieson-o-reilly-whhlc"
    },
    "\n",
    {
     "type": "bold",
     "text": "tl;dr:"
    },
    " clawdbot ai deployments widely exposed, leaking full control and private data."
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "llms: chatgpt and grok mostly. grok saved me few times, it's better at finding resources you need. i don't really code with llms, just ask them. and i don't really trust ai apps or their code:\n- "
    },
    {
     "type": "link",
     "text": "https://t.me/vxunderground/8016"
    },
    {
     "type": "plain",
     "text": "\n"
    },
    {
     "type": "bold",
     "text": "tl;dr:"
    },
    {
     "type": "plain",
     "text": " hundreds of AI apps are leaking millions of users’ private data and conversations\n\n- "
    },
    {
     "type": "text_link",
     "text": "microsoft use ai to code windows",
     "href": "https://www.tomshardware.com/tech-industry/artificial-intelligence/microsofts-ceo-reveals-that-ai-writes-up-to-30-percent-of-its-code-some-projects-may-have-all-of-its-code-written-by-ai"
    },
    {
     "type": "plain",
     "text": ". "
    },
    {
     "type": "text_link",
     "text": "some of the components in windows are broken since 2h24",
     "href": "https://overclock3d.net/news/software/yes-windows-is-broken-microsoft-admits/"
    },
    {
     "type": "plain",
     "text": ". there’s no strict evidence tying this directly to ai though. windows drags a massive amount of legacy shit from release to release, and trying to fix or refactor that kind of codebase with ai is likely challenging and risky\n\n - "
    },
    {
     "type": "link",
     "text": "https://www.linkedin.com/pulse/hacking-clawdbot-eating-lobster-souls-jamieson-o-reilly-whhlc"
    },
    {
     "type": "plain",
     "text": "\n"
    },
    {
     "type": "bold",
     "text": "tl;dr:"
    },
    {
     "type": "plain",
     "text": " clawdbot ai deployments widely exposed, leaking full control and private data."
    }
   ]
  },
  {
   "id": 4519,
   "type": "message",
   "date": "2026-02-03T01:55:09",
   "date_unixtime": "1770054909",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "i guess you have heard yourself about leaks from deepseek so i do not need to add a link",
   "text_entities": [
    {
     "type": "plain",
     "text": "i guess you have heard yourself about leaks from deepseek so i do not need to add a link"
    }
   ]
  },
  {
   "id": 4520,
   "type": "message",
   "date": "2026-02-03T01:56:28",
   "date_unixtime": "1770054988",
   "edited": "2026-02-03T02:02:30",
   "edited_unixtime": "1770055350",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "and i seen you were referring to me as to a girl in your note (\"her\"). im male. (you did even put my telegram id there for some reason.. wow)",
   "text_entities": [
    {
     "type": "plain",
     "text": "and i seen you were referring to me as to a girl in your note (\"her\"). im male. (you did even put my telegram id there for some reason.. wow)"
    }
   ]
  },
  {
   "id": 4523,
   "type": "message",
   "date": "2026-02-03T03:41:47",
   "date_unixtime": "1770061307",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_11@03-02-2026_03-41-47.jpg",
   "photo_file_size": 154609,
   "width": 1080,
   "height": 1039,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4524,
   "type": "message",
   "date": "2026-02-03T10:49:52",
   "date_unixtime": "1770086992",
   "edited": "2026-02-03T10:54:36",
   "edited_unixtime": "1770087276",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_12@03-02-2026_10-49-52.jpg",
   "photo_file_size": 208946,
   "width": 960,
   "height": 1280,
   "text": "the look of my window. yesterday it was -36C outside.. im preparing to go to the bus station soon to get to the university",
   "text_entities": [
    {
     "type": "plain",
     "text": "the look of my window. yesterday it was -36C outside.. im preparing to go to the bus station soon to get to the university"
    }
   ]
  },
  {
   "id": 4528,
   "type": "message",
   "date": "2026-02-03T12:51:04",
   "date_unixtime": "1770094264",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "are you really good at this kind of problems? do like to solve them and really helped your classmate fast?  \n  \n> ",
    {
     "type": "link",
     "text": "nohello.net"
    },
    "  \nppl often put this in their bio. i understand it when ppl treat you not as a human but as a magic tool that can help them and so they ask you some meta/stupid questions. but i do not get it when someone is genuinely trying to connect with you, get to know you better, share thoughts, listen yours. getting along with someone is not about dry question-answer dialogue\n\norganising thoughts... fine. but don't you have interesting questions to discuss with someone? you never wanted to have support from someone when you were like.. upset? share your mood or feelings?\n\nwhat kind of movies do you like? are you following any kind of watchlist? and.. sweetie, what do you think about watching something together? you prob wouldn't like it (cuz of the distraction) but i had to try asking. we could watch something together in original dub with english subtitles and discuss in parallel\n\nwhat languages do you study on duolingo? (according to your list it's chinese(?) and english?). yeah, i already infer things and whenever i ask you something and see something from you, i draw a conclusion. even if you think everything i’ve said is useless, it isn’t for me. i do like you - at least for now, so it worth my time - to know more about you\n\n> never-ending now\nhaha. this monologue sounds like a rephrasing of a chapter from one of schopenhauer’s books - like schopenhauer retold in the language of social media\n\nresting and spending time this way is necessary for your mental health. you don't have to be productive all the time. you should rest sometimes and do \"useless stuff\" too\n\ni don't think you really watch only movies by stanley kubrick, lars von trier, masaki kobayashi, andrey tarkovsky and so on (which are genius movie directors). and it's fine. you don't have to. not everything we do has to justify itself intellectually or culturally\n\ni want to add that media personalities who post about their productivity and pathetic “wasting time”-mindset of other people around often are either lying or projecting their own reflections\n\ni see pavel durov as a provocative figure whose public statements don't really allign with his personal life (or don't even really have sense; like being vegan or stopping consuming caffeine). i remember there was some of his post about uselessness of being in relationship (or smth like that), yet now openly appears to be in one and frequently references his partner. i think his views function more as a media persona than a coherent philosophy. there are some of his lies i can recall\n\ni asked if you are a real person for a reason. i thought you were an automated account. though i could say it right in my message. wasn't sure if you even gonna answer\n\nmy language preference is c/c++. sometimes depends on stuff. userbot for discord written in go. algorithms for uni are written in c++. i did some minecraft mod reverse-engineering in java and tried to make a mod for advantages also obv in java. browser scripts in js\n\nmy uni doesn't teach much and requires much from you to do. im kinda tired of passing exams and memorize useless cards just for that. tired of stuff like making your project that was given by uni. you couldn't really choose. mine is about making a mouse jiggler. and i almost have to work in solo. ppl in my team don't care much and can't do anything correct.. i also forced to be a leader here. im trying to study something myself but it's hard to choose the correct road and topics to study. cybesecurity is a big field. being absolut in it requires too much effort from you"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "are you really good at this kind of problems? do like to solve them and really helped your classmate fast?  \n  \n> "
    },
    {
     "type": "link",
     "text": "nohello.net"
    },
    {
     "type": "plain",
     "text": "  \nppl often put this in their bio. i understand it when ppl treat you not as a human but as a magic tool that can help them and so they ask you some meta/stupid questions. but i do not get it when someone is genuinely trying to connect with you, get to know you better, share thoughts, listen yours. getting along with someone is not about dry question-answer dialogue\n\norganising thoughts... fine. but don't you have interesting questions to discuss with someone? you never wanted to have support from someone when you were like.. upset? share your mood or feelings?\n\nwhat kind of movies do you like? are you following any kind of watchlist? and.. sweetie, what do you think about watching something together? you prob wouldn't like it (cuz of the distraction) but i had to try asking. we could watch something together in original dub with english subtitles and discuss in parallel\n\nwhat languages do you study on duolingo? (according to your list it's chinese(?) and english?). yeah, i already infer things and whenever i ask you something and see something from you, i draw a conclusion. even if you think everything i’ve said is useless, it isn’t for me. i do like you - at least for now, so it worth my time - to know more about you\n\n> never-ending now\nhaha. this monologue sounds like a rephrasing of a chapter from one of schopenhauer’s books - like schopenhauer retold in the language of social media\n\nresting and spending time this way is necessary for your mental health. you don't have to be productive all the time. you should rest sometimes and do \"useless stuff\" too\n\ni don't think you really watch only movies by stanley kubrick, lars von trier, masaki kobayashi, andrey tarkovsky and so on (which are genius movie directors). and it's fine. you don't have to. not everything we do has to justify itself intellectually or culturally\n\ni want to add that media personalities who post about their productivity and pathetic “wasting time”-mindset of other people around often are either lying or projecting their own reflections\n\ni see pavel durov as a provocative figure whose public statements don't really allign with his personal life (or don't even really have sense; like being vegan or stopping consuming caffeine). i remember there was some of his post about uselessness of being in relationship (or smth like that), yet now openly appears to be in one and frequently references his partner. i think his views function more as a media persona than a coherent philosophy. there are some of his lies i can recall\n\ni asked if you are a real person for a reason. i thought you were an automated account. though i could say it right in my message. wasn't sure if you even gonna answer\n\nmy language preference is c/c++. sometimes depends on stuff. userbot for discord written in go. algorithms for uni are written in c++. i did some minecraft mod reverse-engineering in java and tried to make a mod for advantages also obv in java. browser scripts in js\n\nmy uni doesn't teach much and requires much from you to do. im kinda tired of passing exams and memorize useless cards just for that. tired of stuff like making your project that was given by uni. you couldn't really choose. mine is about making a mouse jiggler. and i almost have to work in solo. ppl in my team don't care much and can't do anything correct.. i also forced to be a leader here. im trying to study something myself but it's hard to choose the correct road and topics to study. cybesecurity is a big field. being absolut in it requires too much effort from you"
    }
   ]
  },
  {
   "id": 4529,
   "type": "message",
   "date": "2026-02-03T12:53:58",
   "date_unixtime": "1770094438",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker.webp",
   "file_name": "sticker.webp",
   "file_size": 18240,
   "thumbnail": "stickers/sticker.webp_thumb.jpg",
   "thumbnail_file_size": 11102,
   "media_type": "sticker",
   "sticker_emoji": "🫥",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4530,
   "type": "message",
   "date": "2026-02-03T12:55:08",
   "date_unixtime": "1770094508",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "sry for a wall of text. i still haven't answered to eveything. if i anyhow bother you, please tell",
   "text_entities": [
    {
     "type": "plain",
     "text": "sry for a wall of text. i still haven't answered to eveything. if i anyhow bother you, please tell"
    }
   ]
  },
  {
   "id": 4531,
   "type": "message",
   "date": "2026-02-03T13:04:53",
   "date_unixtime": "1770095093",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Are you in winter holidays. What do you do in a day, or what are you working on these days. \n\nBtw, I really want to have your social handles whatever you post as telegram is fragile. \n\nIf you have different handles everywhere well that's insane just tell me Twitter and GitHub.\n\nUpd: seems Russian university students don't have winter holidays.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Are you in winter holidays. What do you do in a day, or what are you working on these days. \n\nBtw, I really want to have your social handles whatever you post as telegram is fragile. \n\nIf you have different handles everywhere well that's insane just tell me Twitter and GitHub.\n\nUpd: seems Russian university students don't have winter holidays."
    }
   ]
  },
  {
   "id": 4532,
   "type": "message",
   "date": "2026-02-03T13:07:19",
   "date_unixtime": "1770095239",
   "edited": "2026-02-03T15:45:47",
   "edited_unixtime": "1770104747",
   "from": "f",
   "from_id": "user2095978602",
   "photo": "photos/photo_13@03-02-2026_13-07-19.jpg",
   "photo_file_size": 319805,
   "width": 1920,
   "height": 2560,
   "text": "",
   "text_entities": [],
   "reactions": [
     {
      "type": "custom_emoji",
      "count": 1,
      "document_id": "video_files/sticker (2).webm",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-03T15:45:47"
       }
      ]
     }
    ]
  },
  {
   "id": 4533,
   "type": "message",
   "date": "2026-02-03T13:09:52",
   "date_unixtime": "1770095392",
   "from": "f",
   "from_id": "user2095978602",
   "text": "What kind of interesting questions could I have. I chat life stuff with llms.",
   "text_entities": [
    {
     "type": "plain",
     "text": "What kind of interesting questions could I have. I chat life stuff with llms."
    }
   ]
  },
  {
   "id": 4534,
   "type": "message",
   "date": "2026-02-03T13:10:27",
   "date_unixtime": "1770095427",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4531,
   "text": "I had, but they finished on 26 Jan. It was a week",
   "text_entities": [
    {
     "type": "plain",
     "text": "I had, but they finished on 26 Jan. It was a week"
    }
   ]
  },
  {
   "id": 4535,
   "type": "message",
   "date": "2026-02-03T13:10:33",
   "date_unixtime": "1770095433",
   "edited": "2026-02-03T13:10:43",
   "edited_unixtime": "1770095443",
   "from": "f",
   "from_id": "user2095978602",
   "photo": "photos/photo_14@03-02-2026_13-10-33.jpg",
   "photo_file_size": 129224,
   "width": 1080,
   "height": 2340,
   "text": "",
   "text_entities": [],
   "reactions": [
     {
      "type": "emoji",
      "count": 1,
      "emoji": "👍",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-03T13:10:43"
       }
      ]
     }
    ]
  },
  {
   "id": 4536,
   "type": "message",
   "date": "2026-02-03T13:10:51",
   "date_unixtime": "1770095451",
   "edited": "2026-02-03T13:11:08",
   "edited_unixtime": "1770095468",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Many languages. But only on Japanese do I pay efforts.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Many languages. But only on Japanese do I pay efforts."
    }
   ],
   "reactions": [
     {
      "type": "custom_emoji",
      "count": 1,
      "document_id": "video_files/sticker (2).webm",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-03T13:11:07"
       }
      ]
     }
    ]
  },
  {
   "id": 4537,
   "type": "message",
   "date": "2026-02-03T13:12:33",
   "date_unixtime": "1770095553",
   "from": "f",
   "from_id": "user2095978602",
   "photo": "photos/photo_15@03-02-2026_13-12-33.jpg",
   "photo_file_size": 133797,
   "width": 1080,
   "height": 2340,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4538,
   "type": "message",
   "date": "2026-02-03T13:13:01",
   "date_unixtime": "1770095581",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Duolingo English is too easy. I take the final result and jump to the last level. I have not paid more than, maybe 20 min on that.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Duolingo English is too easy. I take the final result and jump to the last level. I have not paid more than, maybe 20 min on that."
    }
   ]
  },
  {
   "id": 4539,
   "type": "message",
   "date": "2026-02-03T13:13:47",
   "date_unixtime": "1770095627",
   "from": "f",
   "from_id": "user2095978602",
   "text": "You could not get a good IELTS with it",
   "text_entities": [
    {
     "type": "plain",
     "text": "You could not get a good IELTS with it"
    }
   ]
  },
  {
   "id": 4540,
   "type": "message",
   "date": "2026-02-03T13:14:47",
   "date_unixtime": "1770095687",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Parallel watching? Have you done this before. Feasibility check required.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Parallel watching? Have you done this before. Feasibility check required."
    }
   ]
  },
  {
   "id": 4541,
   "type": "message",
   "date": "2026-02-03T13:16:43",
   "date_unixtime": "1770095803",
   "edited": "2026-02-03T13:17:08",
   "edited_unixtime": "1770095828",
   "from": "f",
   "from_id": "user2095978602",
   "text": "\"I don't think you really watch only movies by ...\" I've never heard these names. (At least in the English/latin form)",
   "text_entities": [
    {
     "type": "plain",
     "text": "\"I don't think you really watch only movies by ...\" I've never heard these names. (At least in the English/latin form)"
    }
   ]
  },
  {
   "id": 4542,
   "type": "message",
   "date": "2026-02-03T13:20:47",
   "date_unixtime": "1770096047",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4531,
   "text": [
    "You made me think about writing my own notes; maybe I’ll actually start doing something later\n\nAs far as I understand, for some reason Chinese ppl don’t have any issues with the Russian sns \"VKontakte\"\n\nWell... If I will do some notes for my own blog I will create a new accounts, not posting anything on existing. But there are some of my accounts:\n- (twitter) ",
    {
     "type": "link",
     "text": "https://twitter.com/inx4n1c"
    },
    "\n- (tumblr) ",
    {
     "type": "link",
     "text": "https://www.tumblr.com/nenuwup"
    },
    "\n- (xiaohongshu, i cant talk to anyone there as it seems; the link looks weird too) ",
    {
     "type": "link",
     "text": "https://xhslink.com/m/5fETZhxOM9w"
    },
    "\n- (russian VK) ",
    {
     "type": "link",
     "text": "vk.com/emerge"
    },
    "\n- (e-mails): ",
    {
     "type": "email",
     "text": "samieho@outlook.com"
    },
    " ",
    {
     "type": "email",
     "text": "ssaignee@tuta.io"
    },
    ""
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "You made me think about writing my own notes; maybe I’ll actually start doing something later\n\nAs far as I understand, for some reason Chinese ppl don’t have any issues with the Russian sns \"VKontakte\"\n\nWell... If I will do some notes for my own blog I will create a new accounts, not posting anything on existing. But there are some of my accounts:\n- (twitter) "
    },
    {
     "type": "link",
     "text": "https://twitter.com/inx4n1c"
    },
    {
     "type": "plain",
     "text": "\n- (tumblr) "
    },
    {
     "type": "link",
     "text": "https://www.tumblr.com/nenuwup"
    },
    {
     "type": "plain",
     "text": "\n- (xiaohongshu, i cant talk to anyone there as it seems; the link looks weird too) "
    },
    {
     "type": "link",
     "text": "https://xhslink.com/m/5fETZhxOM9w"
    },
    {
     "type": "plain",
     "text": "\n- (russian VK) "
    },
    {
     "type": "link",
     "text": "vk.com/emerge"
    },
    {
     "type": "plain",
     "text": "\n- (e-mails): "
    },
    {
     "type": "email",
     "text": "samieho@outlook.com"
    },
    {
     "type": "plain",
     "text": " "
    },
    {
     "type": "email",
     "text": "ssaignee@tuta.io"
    },
    {
     "type": "plain",
     "text": ""
    }
   ]
  },
  {
   "id": 4543,
   "type": "message",
   "date": "2026-02-03T13:21:21",
   "date_unixtime": "1770096081",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4540,
   "text": "I did many times. There is just a video stream for both and the chat",
   "text_entities": [
    {
     "type": "plain",
     "text": "I did many times. There is just a video stream for both and the chat"
    }
   ]
  },
  {
   "id": 4544,
   "type": "message",
   "date": "2026-02-03T13:21:55",
   "date_unixtime": "1770096115",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I mean, tools. YouTube? Twitch? Opensource ones?",
   "text_entities": [
    {
     "type": "plain",
     "text": "I mean, tools. YouTube? Twitch? Opensource ones?"
    }
   ]
  },
  {
   "id": 4545,
   "type": "message",
   "date": "2026-02-03T13:32:09",
   "date_unixtime": "1770096729",
   "edited": "2026-02-03T13:37:56",
   "edited_unixtime": "1770097076",
   "from": "f",
   "from_id": "user2095978602",
   "file": "files/Screenshot from 2026-02-03 13-25-37.png",
   "file_name": "Screenshot from 2026-02-03 13-25-37.png",
   "file_size": 230447,
   "thumbnail": "files/Screenshot from 2026-02-03 13-25-37.png_thumb.jpg",
   "thumbnail_file_size": 4239,
   "mime_type": "image/png",
   "width": 2560,
   "height": 1600,
   "text": "lit: this acc has safety risk, you could not view her posts temporarily. (btw, my acc is also flagged. i pass with face recognition and sms verification, although i rarely use this platform)",
   "text_entities": [
    {
     "type": "plain",
     "text": "lit: this acc has safety risk, you could not view her posts temporarily. (btw, my acc is also flagged. i pass with face recognition and sms verification, although i rarely use this platform)"
    }
   ]
  },
  {
   "id": 4546,
   "type": "message",
   "date": "2026-02-03T13:54:32",
   "date_unixtime": "1770098072",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4544,
   "text": "I don't really understand what you mean tbh....",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't really understand what you mean tbh...."
    }
   ]
  },
  {
   "id": 4547,
   "type": "message",
   "date": "2026-02-03T13:54:41",
   "date_unixtime": "1770098081",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Sorry, I was busy and still a bit busy",
   "text_entities": [
    {
     "type": "plain",
     "text": "Sorry, I was busy and still a bit busy"
    }
   ]
  },
  {
   "id": 4548,
   "type": "message",
   "date": "2026-02-03T13:58:29",
   "date_unixtime": "1770098309",
   "edited": "2026-02-03T14:04:29",
   "edited_unixtime": "1770098669",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "My classmate started discussing stuff with me and it took too long",
   "text_entities": [
    {
     "type": "plain",
     "text": "My classmate started discussing stuff with me and it took too long"
    }
   ]
  },
  {
   "id": 4549,
   "type": "message",
   "date": "2026-02-03T13:58:56",
   "date_unixtime": "1770098336",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (3).webp",
   "file_name": "sticker.webp",
   "file_size": 21822,
   "thumbnail": "stickers/sticker (3).webp_thumb.jpg",
   "thumbnail_file_size": 4022,
   "media_type": "sticker",
   "sticker_emoji": "🤔",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4550,
   "type": "message",
   "date": "2026-02-03T13:59:04",
   "date_unixtime": "1770098344",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I don't talk to people in uni usually",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't talk to people in uni usually"
    }
   ]
  },
  {
   "id": 4551,
   "type": "message",
   "date": "2026-02-03T14:08:42",
   "date_unixtime": "1770098922",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4531,
   "text": "I don't have github iirc. I will make one once I return to home and send it to you",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't have github iirc. I will make one once I return to home and send it to you"
    }
   ]
  },
  {
   "id": 4552,
   "type": "message",
   "date": "2026-02-03T14:13:06",
   "date_unixtime": "1770099186",
   "edited": "2026-02-03T14:16:53",
   "edited_unixtime": "1770099413",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4538,
   "text": "I don't like Duolingo cuz it's too easy... Better to study grammar yourself and practice by watching/talking/listening/writing imo\n\nI got more progress from reading a book about French grammar and from my tries of reading one French book. But didn't get much progress from playing Duolingo (just memorized some words like mom, dad, child, etc)\nP.s. im not interested in learning french anymore. Language is beautiful in some cases but almost useless to study. France is full black people. Many of french do not even speak their language",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't like Duolingo cuz it's too easy... Better to study grammar yourself and practice by watching/talking/listening/writing imo\n\nI got more progress from reading a book about French grammar and from my tries of reading one French book. But didn't get much progress from playing Duolingo (just memorized some words like mom, dad, child, etc)\nP.s. im not interested in learning french anymore. Language is beautiful in some cases but almost useless to study. France is full black people. Many of french do not even speak their language"
    }
   ]
  },
  {
   "id": 4553,
   "type": "message",
   "date": "2026-02-03T14:19:45",
   "date_unixtime": "1770099585",
   "from": "f",
   "from_id": "user2095978602",
   "file": "files/S1YURICON_Cosmic_Princess_Kaguya_1080pWebRipHEVC_EAC3CHS_JP_mkv.torrent",
   "file_name": "S1YURICON_Cosmic_Princess_Kaguya_1080pWebRipHEVC_EAC3CHS_JP_mkv.torrent",
   "file_size": 81164,
   "mime_type": "application/x-bittorrent",
   "text": "idk how do you watch in parallel. my internet is fast but fragile so i could definitely not stream the vid content whether sending or receiving. about messaging... i dont wanna reinvent the wheels. btw, i found the torrent using bitmagnet and downloaded using qbitorrent. and what's your winter holidays duration.",
   "text_entities": [
    {
     "type": "plain",
     "text": "idk how do you watch in parallel. my internet is fast but fragile so i could definitely not stream the vid content whether sending or receiving. about messaging... i dont wanna reinvent the wheels. btw, i found the torrent using bitmagnet and downloaded using qbitorrent. and what's your winter holidays duration."
    }
   ]
  },
  {
   "id": 4554,
   "type": "message",
   "date": "2026-02-03T14:23:13",
   "date_unixtime": "1770099793",
   "edited": "2026-02-03T15:40:39",
   "edited_unixtime": "1770104439",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "BitTorrent indexer? Interesting, didn't know about bitmagnet. \n\nHow to watch in parallel? There is ",
    {
     "type": "link",
     "text": "caracal.club"
    },
    " which allows you to make a free room with some kind of VM that's translating to participants. You can play there whatever you can find on the web (except porn, it's banned by their rules)"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "BitTorrent indexer? Interesting, didn't know about bitmagnet. \n\nHow to watch in parallel? There is "
    },
    {
     "type": "link",
     "text": "caracal.club"
    },
    {
     "type": "plain",
     "text": " which allows you to make a free room with some kind of VM that's translating to participants. You can play there whatever you can find on the web (except porn, it's banned by their rules)"
    }
   ]
  },
  {
   "id": 4565,
   "type": "message",
   "date": "2026-02-03T15:48:59",
   "date_unixtime": "1770104939",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "> tools\nyou mean what do i usually use? or which channels, blogs, streamers i like to watch/read?\n\n> acc has safety risk\ncan't do anything with that ig. i dont have any documents related to china\n\nhow do you feel about your country? would you recommend a foreigner to live here? would you like to leave china? to where, if you would? you support taiwan?",
   "text_entities": [
    {
     "type": "plain",
     "text": "> tools\nyou mean what do i usually use? or which channels, blogs, streamers i like to watch/read?\n\n> acc has safety risk\ncan't do anything with that ig. i dont have any documents related to china\n\nhow do you feel about your country? would you recommend a foreigner to live here? would you like to leave china? to where, if you would? you support taiwan?"
    }
   ]
  },
  {
   "id": 4566,
   "type": "message",
   "date": "2026-02-03T15:49:24",
   "date_unixtime": "1770104964",
   "from": "f",
   "from_id": "user2095978602",
   "file": "files/Screenshot from 2026-02-03 15-45-48.png",
   "file_name": "Screenshot from 2026-02-03 15-45-48.png",
   "file_size": 350932,
   "thumbnail": "files/Screenshot from 2026-02-03 15-45-48.png_thumb.jpg",
   "thumbnail_file_size": 13166,
   "mime_type": "image/png",
   "width": 2560,
   "height": 1600,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4567,
   "type": "message",
   "date": "2026-02-03T15:49:58",
   "date_unixtime": "1770104998",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4566,
   "text": "Wow",
   "text_entities": [
    {
     "type": "plain",
     "text": "Wow"
    }
   ]
  },
  {
   "id": 4568,
   "type": "message",
   "date": "2026-02-03T15:51:03",
   "date_unixtime": "1770105063",
   "edited": "2026-02-03T15:51:17",
   "edited_unixtime": "1770105077",
   "from": "f",
   "from_id": "user2095978602",
   "text": "maybe i will reply in the local evening.",
   "text_entities": [
    {
     "type": "plain",
     "text": "maybe i will reply in the local evening."
    }
   ],
   "reactions": [
     {
      "type": "emoji",
      "count": 1,
      "emoji": "❤",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-03T15:51:17"
       }
      ]
     }
    ]
  },
  {
   "id": 4581,
   "type": "message",
   "date": "2026-02-04T00:45:31",
   "date_unixtime": "1770137131",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "\"Many of french dont even speak their languages.\" idk. but i dont wanna talk about this.\n\n(upd: google: France has the largest Black population in Europe, estimated at 3 to 5 million people (roughly 5-7.5% of the population), largely stemming from African and Caribbean immigration. & French is the sole official language of France, spoken by roughly 87–96% of the population.)\n\nabout torrent indexer. if you only watch imdb top 250 you are not gonna need this. you could search in the pirate bay and download, usually very fast. if you want to download a new bangumi in the nerd/geek way (not from some niche groups/channels/sites), you could use it and sort the relevance/seeders, etc.\n\n(tips: download vscode, open repo firavoyage/f, press ctrl p, enter bitmagnet. or do it yourself)\n\na recurring theme: \"if you do this, you will realize the most interesting thing about it is doing it!\". i dont think so. it's useful and pragmatic without lots of config/workaround (docker handles everything).\n\n",
    {
     "type": "strikethrough",
     "text": "browsing cara club..."
    },
    " well i dont think it's a good idea to chat while watching some good films, besides the feasbility. \n\n> (the article on ruanyf weekly is in chinese. let me capture the essence.) on spotify there is no \"comments\" under songs. apple music either, while some platforms have social features (esp netease cloud music which identifies the company as cloud village), where the comments are full of nonsense, e.g. recent memes, popular touching quotes unrelated to the lyrics (it's expected when everyone could send comments, then that's full of philistines.).\n\nthe deeper virtue is, solitude.\n\nabout tools. it implies something inside. for example, snake case feels quiet. camel case feels energetic. vim feels geek/nerd. vscode feels modern, but with some tradeoff (e.g. speed). zed feels modern and fast, but immature.\n\nin math invariants matter. geopolitics might change everyday. art and culture change slowly. chinese/japanese/korean are deeply related, whether they are supporting or against each other in a specific time period. ru and ukrn share the soviet orgin. idk whether putin's decisions are voted by every russians, but whatever happens, the people are still the people themselves. they speak their langauges. they write the literature in their style as before. \n\ni wont say i will fight. but i would agree taiwan is better than china average.\n\n- with taiwan passport, you could go to more countries.\n- in taiwan you could access google without proxy now.\n\ni wont list every social problems in political news in china. but if you look at\n\n- geni coefficient\n- gdp divided by population\n- wage, what they could buy\n- freedom. (known as the great firewall)\n- stress. e.g. working/schooling hours. competition. \n\nand these impacted everything.\n\nsome foreign businessman love china because the market is large, people are easily fooled (most could not access infomation freely, like chatting on telegram), and the labor force is cheap. schools esp in undeveloped areas teach you compliance instead of practical knowledge. it's not education but indeed election.\n\nabout me... im somewhat lucky. im the happy few. that's it.\n\ni could travel. but living in somewhere foreign depends. e.g. what i want. what im gonna do there (study? work? have freedom? give my children a better future?).\n\npopular destinations are ja (cheaper, one of my classmate is living there), america, aust/new zealand, europe (like en, de).\n\nif you want a simple answer. ofc i support taiwan. that's civilization. \n\nbtw, i was doing something with telegram (not something big). telegram engineers (russians?) are really... i wont say they are smart. i mean, they use \"binary websocket\". (most api calls use human readable jsons)"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "\"Many of french dont even speak their languages.\" idk. but i dont wanna talk about this.\n\n(upd: google: France has the largest Black population in Europe, estimated at 3 to 5 million people (roughly 5-7.5% of the population), largely stemming from African and Caribbean immigration. & French is the sole official language of France, spoken by roughly 87–96% of the population.)\n\nabout torrent indexer. if you only watch imdb top 250 you are not gonna need this. you could search in the pirate bay and download, usually very fast. if you want to download a new bangumi in the nerd/geek way (not from some niche groups/channels/sites), you could use it and sort the relevance/seeders, etc.\n\n(tips: download vscode, open repo firavoyage/f, press ctrl p, enter bitmagnet. or do it yourself)\n\na recurring theme: \"if you do this, you will realize the most interesting thing about it is doing it!\". i dont think so. it's useful and pragmatic without lots of config/workaround (docker handles everything).\n\n"
    },
    {
     "type": "strikethrough",
     "text": "browsing cara club..."
    },
    {
     "type": "plain",
     "text": " well i dont think it's a good idea to chat while watching some good films, besides the feasbility. \n\n> (the article on ruanyf weekly is in chinese. let me capture the essence.) on spotify there is no \"comments\" under songs. apple music either, while some platforms have social features (esp netease cloud music which identifies the company as cloud village), where the comments are full of nonsense, e.g. recent memes, popular touching quotes unrelated to the lyrics (it's expected when everyone could send comments, then that's full of philistines.).\n\nthe deeper virtue is, solitude.\n\nabout tools. it implies something inside. for example, snake case feels quiet. camel case feels energetic. vim feels geek/nerd. vscode feels modern, but with some tradeoff (e.g. speed). zed feels modern and fast, but immature.\n\nin math invariants matter. geopolitics might change everyday. art and culture change slowly. chinese/japanese/korean are deeply related, whether they are supporting or against each other in a specific time period. ru and ukrn share the soviet orgin. idk whether putin's decisions are voted by every russians, but whatever happens, the people are still the people themselves. they speak their langauges. they write the literature in their style as before. \n\ni wont say i will fight. but i would agree taiwan is better than china average.\n\n- with taiwan passport, you could go to more countries.\n- in taiwan you could access google without proxy now.\n\ni wont list every social problems in political news in china. but if you look at\n\n- geni coefficient\n- gdp divided by population\n- wage, what they could buy\n- freedom. (known as the great firewall)\n- stress. e.g. working/schooling hours. competition. \n\nand these impacted everything.\n\nsome foreign businessman love china because the market is large, people are easily fooled (most could not access infomation freely, like chatting on telegram), and the labor force is cheap. schools esp in undeveloped areas teach you compliance instead of practical knowledge. it's not education but indeed election.\n\nabout me... im somewhat lucky. im the happy few. that's it.\n\ni could travel. but living in somewhere foreign depends. e.g. what i want. what im gonna do there (study? work? have freedom? give my children a better future?).\n\npopular destinations are ja (cheaper, one of my classmate is living there), america, aust/new zealand, europe (like en, de).\n\nif you want a simple answer. ofc i support taiwan. that's civilization. \n\nbtw, i was doing something with telegram (not something big). telegram engineers (russians?) are really... i wont say they are smart. i mean, they use \"binary websocket\". (most api calls use human readable jsons)"
    }
   ]
  },
  {
   "id": 4582,
   "type": "message",
   "date": "2026-02-04T00:45:45",
   "date_unixtime": "1770137145",
   "from": "f",
   "from_id": "user2095978602",
   "file": "files/Screenshot from 2026-02-03 23-41-33.png",
   "file_name": "Screenshot from 2026-02-03 23-41-33.png",
   "file_size": 924029,
   "thumbnail": "files/Screenshot from 2026-02-03 23-41-33.png_thumb.jpg",
   "thumbnail_file_size": 13478,
   "mime_type": "image/png",
   "width": 2560,
   "height": 1600,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4593,
   "type": "message",
   "date": "2026-02-04T01:02:58",
   "date_unixtime": "1770138178",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "i had a french friend. thats actually the reason i was learning french a while ago. we stopped talking to each other and he appeared to be a bad person. he is the one who was saying to me that ppl in france don't really speak french. he could rarely hear it. i told that in the prev message just as one of the reasons i stopped learning it",
   "text_entities": [
    {
     "type": "plain",
     "text": "i had a french friend. thats actually the reason i was learning french a while ago. we stopped talking to each other and he appeared to be a bad person. he is the one who was saying to me that ppl in france don't really speak french. he could rarely hear it. i told that in the prev message just as one of the reasons i stopped learning it"
    }
   ]
  },
  {
   "id": 4633,
   "type": "message",
   "date": "2026-02-04T01:25:31",
   "date_unixtime": "1770139531",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "May I ask why you have an LGBTQ flag in your repo?",
   "text_entities": [
    {
     "type": "plain",
     "text": "May I ask why you have an LGBTQ flag in your repo?"
    }
   ]
  },
  {
   "id": 4634,
   "type": "message",
   "date": "2026-02-04T01:27:51",
   "date_unixtime": "1770139671",
   "from": "f",
   "from_id": "user2095978602",
   "text": "im not really an lgbtq. but that's common. (i could give you citation) btw girls feel calmer. the word male feels like blood and sweat, not someone sitting quietly in the room, creating things, watching films, reading blogs, etc.",
   "text_entities": [
    {
     "type": "plain",
     "text": "im not really an lgbtq. but that's common. (i could give you citation) btw girls feel calmer. the word male feels like blood and sweat, not someone sitting quietly in the room, creating things, watching films, reading blogs, etc."
    }
   ]
  },
  {
   "id": 4636,
   "type": "message",
   "date": "2026-02-04T01:32:59",
   "date_unixtime": "1770139979",
   "from": "f",
   "from_id": "user2095978602",
   "text": "citation",
   "text_entities": [
    {
     "type": "plain",
     "text": "citation"
    }
   ]
  },
  {
   "id": 4639,
   "type": "message",
   "date": "2026-02-04T01:36:58",
   "date_unixtime": "1770140218",
   "from": "f",
   "from_id": "user2095978602",
   "text": "yeah. llms are better.",
   "text_entities": [
    {
     "type": "plain",
     "text": "yeah. llms are better."
    }
   ]
  },
  {
   "id": 4640,
   "type": "message",
   "date": "2026-02-04T01:38:11",
   "date_unixtime": "1770140291",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4635,
   "text": "In Russian it's really poor and looks like a nonsense in some of the sentences",
   "text_entities": [
    {
     "type": "plain",
     "text": "In Russian it's really poor and looks like a nonsense in some of the sentences"
    }
   ]
  },
  {
   "id": 4641,
   "type": "message",
   "date": "2026-02-04T01:38:15",
   "date_unixtime": "1770140295",
   "from": "f",
   "from_id": "user2095978602",
   "text": "actually i have reason: llms sometimes censor or paraphrase. but for this case i agree with you.",
   "text_entities": [
    {
     "type": "plain",
     "text": "actually i have reason: llms sometimes censor or paraphrase. but for this case i agree with you."
    }
   ]
  },
  {
   "id": 4642,
   "type": "message",
   "date": "2026-02-04T01:38:58",
   "date_unixtime": "1770140338",
   "from": "f",
   "from_id": "user2095978602",
   "text": "let me try again.",
   "text_entities": [
    {
     "type": "plain",
     "text": "let me try again."
    }
   ]
  },
  {
   "id": 4645,
   "type": "message",
   "date": "2026-02-04T01:41:07",
   "date_unixtime": "1770140467",
   "edited": "2026-02-04T01:41:35",
   "edited_unixtime": "1770140495",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    {
     "type": "link",
     "text": "https://chatgpt.com/share/698232e1-d624-8007-81e4-2265b45c317e"
    },
    "\n\n(upd: move markdown out of the code block)"
   ],
   "text_entities": [
    {
     "type": "link",
     "text": "https://chatgpt.com/share/698232e1-d624-8007-81e4-2265b45c317e"
    },
    {
     "type": "plain",
     "text": "\n\n(upd: move markdown out of the code block)"
    }
   ]
  },
  {
   "id": 4646,
   "type": "message",
   "date": "2026-02-04T01:42:10",
   "date_unixtime": "1770140530",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4634,
   "text": "I'm pretty calm. Foreigners mistake me for a girl bc of my pfps and the fact their languages do not have grammatical features that mark the speaker’s gender. But I feel like my pfps more like telling I'm a male rather than female",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm pretty calm. Foreigners mistake me for a girl bc of my pfps and the fact their languages do not have grammatical features that mark the speaker’s gender. But I feel like my pfps more like telling I'm a male rather than female"
    }
   ]
  },
  {
   "id": 4647,
   "type": "message",
   "date": "2026-02-04T01:48:17",
   "date_unixtime": "1770140897",
   "from": "f",
   "from_id": "user2095978602",
   "text": "in my writing, actually i use male for politicians, atheletes, some bad students, and some actors in the films i dont like. i use female for designer, creator, writer, otakus. but im not gonna discuss that. if you dont feel right, sry for that. btw,",
   "text_entities": [
    {
     "type": "plain",
     "text": "in my writing, actually i use male for politicians, atheletes, some bad students, and some actors in the films i dont like. i use female for designer, creator, writer, otakus. but im not gonna discuss that. if you dont feel right, sry for that. btw,"
    }
   ]
  },
  {
   "id": 4648,
   "type": "message",
   "date": "2026-02-04T01:48:26",
   "date_unixtime": "1770140906",
   "edited": "2026-02-04T01:49:24",
   "edited_unixtime": "1770140964",
   "from": "f",
   "from_id": "user2095978602",
   "file": "files/Screenshot from 2026-02-04 01-46-33.png",
   "file_name": "Screenshot from 2026-02-04 01-46-33.png",
   "file_size": 150314,
   "thumbnail": "files/Screenshot from 2026-02-04 01-46-33.png_thumb.jpg",
   "thumbnail_file_size": 5972,
   "mime_type": "image/png",
   "width": 2560,
   "height": 1600,
   "text": "",
   "text_entities": [],
   "reactions": [
     {
      "type": "emoji",
      "count": 1,
      "emoji": "😁",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-04T01:49:24"
       }
      ]
     }
    ]
  },
  {
   "id": 4649,
   "type": "message",
   "date": "2026-02-04T01:50:20",
   "date_unixtime": "1770141020",
   "from": "f",
   "from_id": "user2095978602",
   "text": "in essence, i use genders as their feelings/steorotypes. male for momentum, blood, power, carelessness. female for intention, solitude, obsessing with details. like this.",
   "text_entities": [
    {
     "type": "plain",
     "text": "in essence, i use genders as their feelings/steorotypes. male for momentum, blood, power, carelessness. female for intention, solitude, obsessing with details. like this."
    }
   ]
  },
  {
   "id": 4650,
   "type": "message",
   "date": "2026-02-04T01:51:20",
   "date_unixtime": "1770141080",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Interesting that you do \"feel\" the words. Maybe it's common for Japanese/Chinese people though",
   "text_entities": [
    {
     "type": "plain",
     "text": "Interesting that you do \"feel\" the words. Maybe it's common for Japanese/Chinese people though"
    }
   ]
  },
  {
   "id": 4651,
   "type": "message",
   "date": "2026-02-04T01:52:52",
   "date_unixtime": "1770141172",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4647,
   "text": "Not that I care. I'm kinda not in the mood but for other reasons. And do not really understand if you are a girl or a boy genetically (though still doesn't matter much)",
   "text_entities": [
    {
     "type": "plain",
     "text": "Not that I care. I'm kinda not in the mood but for other reasons. And do not really understand if you are a girl or a boy genetically (though still doesn't matter much)"
    }
   ]
  },
  {
   "id": 4652,
   "type": "message",
   "date": "2026-02-04T01:54:15",
   "date_unixtime": "1770141255",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "i could feel the world. \n\n",
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/f/src/branch/master/drafts/20260114%20life%20top%20down%20bottom%20up%20mindset%20feeling.md"
    },
    "\n\n",
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/f/src/branch/master/drafts/20260126%202300%20life%20bfs%20dfs%20feeling%20internet%20surfing.md"
    },
    "\n\n",
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/f/src/branch/master/drafts/20260127%201400%20life%20naming%20nouns%20verbs%20feeling.md"
    },
    "\n\n",
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/f/src/branch/master/drafts/20260125%201200%20intuitive%20camel%20case%20snake%20case%20pascal%20case%20feeling.md"
    }
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "i could feel the world. \n\n"
    },
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/f/src/branch/master/drafts/20260114%20life%20top%20down%20bottom%20up%20mindset%20feeling.md"
    },
    {
     "type": "plain",
     "text": "\n\n"
    },
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/f/src/branch/master/drafts/20260126%202300%20life%20bfs%20dfs%20feeling%20internet%20surfing.md"
    },
    {
     "type": "plain",
     "text": "\n\n"
    },
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/f/src/branch/master/drafts/20260127%201400%20life%20naming%20nouns%20verbs%20feeling.md"
    },
    {
     "type": "plain",
     "text": "\n\n"
    },
    {
     "type": "link",
     "text": "https://gitea.com/firavoyage/f/src/branch/master/drafts/20260125%201200%20intuitive%20camel%20case%20snake%20case%20pascal%20case%20feeling.md"
    }
   ]
  },
  {
   "id": 4654,
   "type": "message",
   "date": "2026-02-04T02:00:53",
   "date_unixtime": "1770141653",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Have you ever taken an IQ test?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Have you ever taken an IQ test?"
    }
   ]
  },
  {
   "id": 4655,
   "type": "message",
   "date": "2026-02-04T02:04:00",
   "date_unixtime": "1770141840",
   "from": "f",
   "from_id": "user2095978602",
   "text": "No",
   "text_entities": [
    {
     "type": "plain",
     "text": "No"
    }
   ]
  },
  {
   "id": 4656,
   "type": "message",
   "date": "2026-02-04T02:04:13",
   "date_unixtime": "1770141853",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "im gonna sleep.\n\n",
    {
     "type": "link",
     "text": "https://github.com/firavoyage/blogging/blob/b0b40ff0dd19bcbd6b02ed18e3e6e57a0ad9738c/blackboard.md"
    }
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "im gonna sleep.\n\n"
    },
    {
     "type": "link",
     "text": "https://github.com/firavoyage/blogging/blob/b0b40ff0dd19bcbd6b02ed18e3e6e57a0ad9738c/blackboard.md"
    }
   ]
  },
  {
   "id": 4657,
   "type": "message",
   "date": "2026-02-04T02:04:48",
   "date_unixtime": "1770141888",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Goodnight. Sleep well",
   "text_entities": [
    {
     "type": "plain",
     "text": "Goodnight. Sleep well"
    }
   ]
  },
  {
   "id": 4658,
   "type": "message",
   "date": "2026-02-04T02:06:33",
   "date_unixtime": "1770141993",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4656,
   "text": "Seen some htmls with your grades but couldn't understand anything since there was Chinese everywhere",
   "text_entities": [
    {
     "type": "plain",
     "text": "Seen some htmls with your grades but couldn't understand anything since there was Chinese everywhere"
    }
   ]
  },
  {
   "id": 4659,
   "type": "message",
   "date": "2026-02-04T02:06:38",
   "date_unixtime": "1770141998",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker.webp",
   "file_name": "sticker.webp",
   "file_size": 18240,
   "thumbnail": "stickers/sticker.webp_thumb.jpg",
   "thumbnail_file_size": 11102,
   "media_type": "sticker",
   "sticker_emoji": "🫥",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4660,
   "type": "message",
   "date": "2026-02-04T02:12:17",
   "date_unixtime": "1770142337",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I said I will sign up on GitHub and send it but didn't do that... Before you wrote to me I was trying to sign up but gov is blocking some of requests github uses. Tried proxy, it said I can't sign up like that. Tried zapret - it said I can't use tuta email. lol. Can try with outlook but later",
   "text_entities": [
    {
     "type": "plain",
     "text": "I said I will sign up on GitHub and send it but didn't do that... Before you wrote to me I was trying to sign up but gov is blocking some of requests github uses. Tried proxy, it said I can't sign up like that. Tried zapret - it said I can't use tuta email. lol. Can try with outlook but later"
    }
   ]
  },
  {
   "id": 4661,
   "type": "message",
   "date": "2026-02-04T02:21:27",
   "date_unixtime": "1770142887",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "In the future you can translate something to English instead of Russian. I understand and read it well and the translation to English is usually better (it is for your previous messages; eaiser to understand)",
   "text_entities": [
    {
     "type": "plain",
     "text": "In the future you can translate something to English instead of Russian. I understand and read it well and the translation to English is usually better (it is for your previous messages; eaiser to understand)"
    }
   ]
  },
  {
   "id": 4662,
   "type": "message",
   "date": "2026-02-04T03:39:24",
   "date_unixtime": "1770147564",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "(about caracal)\n\nI used to watch things with friends and chat at the same time. A friend can remind you what happened earlier in the movie if you forgot or missed something. You can discuss scenes, draw conclusions, and notice things you might not see on your own. It’s not a bad thing to try. And chatting isn’t necessary, we could watch in silence. At least we could do something together",
   "text_entities": [
    {
     "type": "plain",
     "text": "(about caracal)\n\nI used to watch things with friends and chat at the same time. A friend can remind you what happened earlier in the movie if you forgot or missed something. You can discuss scenes, draw conclusions, and notice things you might not see on your own. It’s not a bad thing to try. And chatting isn’t necessary, we could watch in silence. At least we could do something together"
    }
   ]
  },
  {
   "id": 4663,
   "type": "message",
   "date": "2026-02-04T03:55:30",
   "date_unixtime": "1770148530",
   "edited": "2026-02-04T04:06:39",
   "edited_unixtime": "1770149199",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "I doubt you’d find this interesting. Feel free to skip if you don't care about what happens in Russia\n\nI don’t think many people in Russia can freely choose and genuinely support Putin. We are on the path toward having our own “Great Firewall\". YouTube and WhatsApp were slowed down and then blocked. Telegram media is being slowed down right now. Roblox has been blocked as well. There are also issues with Cloudflare. As a result, I can’t even create a GitHub account without bypassing restrictions. Many protocols, including VLESS + Reality, are blocked.\n\nI live in a part of the city where the internet only works for whitelisted sites (on mobile network only tho; ",
    {
     "type": "link",
     "text": "vk.com"
    },
    ", ",
    {
     "type": "link",
     "text": "ok.ru"
    },
    ", ",
    {
     "type": "link",
     "text": "mail.ru"
    },
    ", some gov sites, yandex, etc; as dns works only yandex dns and probably some local). Recently, a teenager killed one of the employees of Roskomnadzor (the agency responsible for these restrictions), and the FSB tried to hide it. The FSB also appears to have the authority to shut down the internet for everyone here if they choose to. I could bypass whitelists with vless+xhttp and some of the whitelisted sites in SNI but it doesn't work anymore. Maybe it's worse than situation in China"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "I doubt you’d find this interesting. Feel free to skip if you don't care about what happens in Russia\n\nI don’t think many people in Russia can freely choose and genuinely support Putin. We are on the path toward having our own “Great Firewall\". YouTube and WhatsApp were slowed down and then blocked. Telegram media is being slowed down right now. Roblox has been blocked as well. There are also issues with Cloudflare. As a result, I can’t even create a GitHub account without bypassing restrictions. Many protocols, including VLESS + Reality, are blocked.\n\nI live in a part of the city where the internet only works for whitelisted sites (on mobile network only tho; "
    },
    {
     "type": "link",
     "text": "vk.com"
    },
    {
     "type": "plain",
     "text": ", "
    },
    {
     "type": "link",
     "text": "ok.ru"
    },
    {
     "type": "plain",
     "text": ", "
    },
    {
     "type": "link",
     "text": "mail.ru"
    },
    {
     "type": "plain",
     "text": ", some gov sites, yandex, etc; as dns works only yandex dns and probably some local). Recently, a teenager killed one of the employees of Roskomnadzor (the agency responsible for these restrictions), and the FSB tried to hide it. The FSB also appears to have the authority to shut down the internet for everyone here if they choose to. I could bypass whitelists with vless+xhttp and some of the whitelisted sites in SNI but it doesn't work anymore. Maybe it's worse than situation in China"
    }
   ]
  },
  {
   "id": 4664,
   "type": "message",
   "date": "2026-02-04T04:03:22",
   "date_unixtime": "1770149002",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Can we really stay in touch talking like this? Sometimes I feel confused about how you see our conversations. Though you still keep talking to me",
   "text_entities": [
    {
     "type": "plain",
     "text": "Can we really stay in touch talking like this? Sometimes I feel confused about how you see our conversations. Though you still keep talking to me"
    }
   ]
  },
  {
   "id": 4665,
   "type": "message",
   "date": "2026-02-04T13:08:24",
   "date_unixtime": "1770181704",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "Try this ",
    {
     "type": "link",
     "text": "https://matrix67.itch.io/almost-infinite"
    }
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "Try this "
    },
    {
     "type": "link",
     "text": "https://matrix67.itch.io/almost-infinite"
    }
   ]
  },
  {
   "id": 4666,
   "type": "message",
   "date": "2026-02-04T13:13:19",
   "date_unixtime": "1770181999",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Ru gov is somewhat blocking GitHub? Since you could access chatgpt you can ask it to guide you installing clash verge. See my channel temp for my proxy subscription link.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Ru gov is somewhat blocking GitHub? Since you could access chatgpt you can ask it to guide you installing clash verge. See my channel temp for my proxy subscription link."
    }
   ]
  },
  {
   "id": 4667,
   "type": "message",
   "date": "2026-02-04T13:25:14",
   "date_unixtime": "1770182714",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "These are public subs? Ik how to use subs ",
    {
     "type": "custom_emoji",
     "text": "🤔",
     "document_id": "video_files/sticker (2).webm"
    },
    " I have my own proxy-server running on Xray-core..."
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "These are public subs? Ik how to use subs "
    },
    {
     "type": "custom_emoji",
     "text": "🤔",
     "document_id": "video_files/sticker (2).webm"
    },
    {
     "type": "plain",
     "text": " I have my own proxy-server running on Xray-core..."
    }
   ]
  },
  {
   "id": 4668,
   "type": "message",
   "date": "2026-02-04T13:27:44",
   "date_unixtime": "1770182864",
   "from": "f",
   "from_id": "user2095978602",
   "text": "The first one is my paid sub. But very cheap.",
   "text_entities": [
    {
     "type": "plain",
     "text": "The first one is my paid sub. But very cheap."
    }
   ]
  },
  {
   "id": 4669,
   "type": "message",
   "date": "2026-02-04T13:28:37",
   "date_unixtime": "1770182917",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Idk how ru gov blocks GitHub. Reset? Refuse to connect? Or something failing to load.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Idk how ru gov blocks GitHub. Reset? Refuse to connect? Or something failing to load."
    }
   ]
  },
  {
   "id": 4670,
   "type": "message",
   "date": "2026-02-04T13:29:13",
   "date_unixtime": "1770182953",
   "edited": "2026-02-04T14:11:05",
   "edited_unixtime": "1770185465",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    {
     "type": "link",
     "text": "https://matrix67.com/iqtest/"
    },
    "\n\nMost are determine the next. Not well defined problems..."
   ],
   "text_entities": [
    {
     "type": "link",
     "text": "https://matrix67.com/iqtest/"
    },
    {
     "type": "plain",
     "text": "\n\nMost are determine the next. Not well defined problems..."
    }
   ],
   "reactions": [
     {
      "type": "custom_emoji",
      "count": 1,
      "document_id": "video_files/sticker (2).webm",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-04T14:11:05"
       }
      ]
     }
    ]
  },
  {
   "id": 4671,
   "type": "message",
   "date": "2026-02-04T13:29:19",
   "date_unixtime": "1770182959",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Not GitHub itself. Something related to captcha, maybe cloudflare",
   "text_entities": [
    {
     "type": "plain",
     "text": "Not GitHub itself. Something related to captcha, maybe cloudflare"
    }
   ]
  },
  {
   "id": 4672,
   "type": "message",
   "date": "2026-02-04T13:30:54",
   "date_unixtime": "1770183054",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Screenshots pls",
   "text_entities": [
    {
     "type": "plain",
     "text": "Screenshots pls"
    }
   ]
  },
  {
   "id": 4673,
   "type": "message",
   "date": "2026-02-04T13:31:08",
   "date_unixtime": "1770183068",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "adding ",
    {
     "type": "link",
     "text": "arkoselabs.com"
    },
    " in zapret's domain list helped yesterday"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "adding "
    },
    {
     "type": "link",
     "text": "arkoselabs.com"
    },
    {
     "type": "plain",
     "text": " in zapret's domain list helped yesterday"
    }
   ]
  },
  {
   "id": 4674,
   "type": "message",
   "date": "2026-02-04T13:31:18",
   "date_unixtime": "1770183078",
   "from": "f",
   "from_id": "user2095978602",
   "text": "GitHub uses cloudflare? Idk.",
   "text_entities": [
    {
     "type": "plain",
     "text": "GitHub uses cloudflare? Idk."
    }
   ]
  },
  {
   "id": 4675,
   "type": "message",
   "date": "2026-02-04T13:31:28",
   "date_unixtime": "1770183088",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Idk too",
   "text_entities": [
    {
     "type": "plain",
     "text": "Idk too"
    }
   ]
  },
  {
   "id": 4676,
   "type": "message",
   "date": "2026-02-04T13:31:40",
   "date_unixtime": "1770183100",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Wait a minute",
   "text_entities": [
    {
     "type": "plain",
     "text": "Wait a minute"
    }
   ]
  },
  {
   "id": 4677,
   "type": "message",
   "date": "2026-02-04T13:35:02",
   "date_unixtime": "1770183302",
   "from": "f",
   "from_id": "user2095978602",
   "photo": "photos/photo_16@04-02-2026_13-35-02.jpg",
   "photo_file_size": 160920,
   "width": 1080,
   "height": 2340,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4678,
   "type": "message",
   "date": "2026-02-04T13:38:26",
   "date_unixtime": "1770183506",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_17@04-02-2026_13-38-26.jpg",
   "photo_file_size": 83754,
   "width": 590,
   "height": 1280,
   "text": "I'm somewhere there, +-",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm somewhere there, +-"
    }
   ]
  },
  {
   "id": 4679,
   "type": "message",
   "date": "2026-02-04T13:41:17",
   "date_unixtime": "1770183677",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4664,
   "text": "Idk. I see everyone including me as unreliable chatbots. Anyone might say anything at anytime posting anywhere. If you send something to someone or generally in somewhere one or more people gather, the probability of seeing a reply might increase. That's it.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Idk. I see everyone including me as unreliable chatbots. Anyone might say anything at anytime posting anywhere. If you send something to someone or generally in somewhere one or more people gather, the probability of seeing a reply might increase. That's it."
    }
   ]
  },
  {
   "id": 4680,
   "type": "message",
   "date": "2026-02-04T13:41:38",
   "date_unixtime": "1770183698",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4678,
   "text": "What are you circling.",
   "text_entities": [
    {
     "type": "plain",
     "text": "What are you circling."
    }
   ]
  },
  {
   "id": 4681,
   "type": "message",
   "date": "2026-02-04T13:41:59",
   "date_unixtime": "1770183719",
   "edited": "2026-02-04T13:42:47",
   "edited_unixtime": "1770183767",
   "from": "f",
   "from_id": "user2095978602",
   "text": "You mean the mix of colors?",
   "text_entities": [
    {
     "type": "plain",
     "text": "You mean the mix of colors?"
    }
   ]
  },
  {
   "id": 4682,
   "type": "message",
   "date": "2026-02-04T13:42:08",
   "date_unixtime": "1770183728",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "the area of my location",
   "text_entities": [
    {
     "type": "plain",
     "text": "the area of my location"
    }
   ]
  },
  {
   "id": 4683,
   "type": "message",
   "date": "2026-02-04T13:42:51",
   "date_unixtime": "1770183771",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Oh I see.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Oh I see."
    }
   ]
  },
  {
   "id": 4684,
   "type": "message",
   "date": "2026-02-04T13:45:22",
   "date_unixtime": "1770183922",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Could you go anywhere on the internet now? Could I see something if not? Like opening browser devtools network, ping or curl.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Could you go anywhere on the internet now? Could I see something if not? Like opening browser devtools network, ping or curl."
    }
   ]
  },
  {
   "id": 4692,
   "type": "message",
   "date": "2026-02-04T13:49:03",
   "date_unixtime": "1770184143",
   "edited": "2026-02-04T13:49:42",
   "edited_unixtime": "1770184182",
   "from": "f",
   "from_id": "user2095978602",
   "text": "... Idk but could I collapse messages? I mean like when pasting or fwd something long. Reduce friction in scrolling.\n\nCurrently I create a temp channel.",
   "text_entities": [
    {
     "type": "plain",
     "text": "... Idk but could I collapse messages? I mean like when pasting or fwd something long. Reduce friction in scrolling.\n\nCurrently I create a temp channel."
    }
   ]
  },
  {
   "id": 4693,
   "type": "message",
   "date": "2026-02-04T13:49:32",
   "date_unixtime": "1770184172",
   "edited": "2026-02-04T13:58:25",
   "edited_unixtime": "1770184705",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4684,
   "text": [
    "I signed up on GitHub now. Problem either solved itself or was solved by zapret... I think if I tried your proxy it would say I can not sign up cuz of strange activity (or whatever it says in such cases)\nUpd.: the problem was \"",
    {
     "type": "link",
     "text": "arkoselabs.com"
    },
    "\". Github was trying to access it but it's blocked in russia for some reason\n\n",
    {
     "type": "link",
     "text": "https://github.com/SSAignee"
    }
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "I signed up on GitHub now. Problem either solved itself or was solved by zapret... I think if I tried your proxy it would say I can not sign up cuz of strange activity (or whatever it says in such cases)\nUpd.: the problem was \""
    },
    {
     "type": "link",
     "text": "arkoselabs.com"
    },
    {
     "type": "plain",
     "text": "\". Github was trying to access it but it's blocked in russia for some reason\n\n"
    },
    {
     "type": "link",
     "text": "https://github.com/SSAignee"
    }
   ]
  },
  {
   "id": 4694,
   "type": "message",
   "date": "2026-02-04T13:50:22",
   "date_unixtime": "1770184222",
   "edited": "2026-02-04T13:55:07",
   "edited_unixtime": "1770184507",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4692,
   "text": "No, there is no such feature on tg. You can only patch telegram to achieve something like this (don't think there are existing patches)",
   "text_entities": [
    {
     "type": "plain",
     "text": "No, there is no such feature on tg. You can only patch telegram to achieve something like this (don't think there are existing patches)"
    }
   ]
  },
  {
   "id": 4695,
   "type": "message",
   "date": "2026-02-04T13:51:56",
   "date_unixtime": "1770184316",
   "edited": "2026-02-04T13:59:36",
   "edited_unixtime": "1770184776",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_18@04-02-2026_13-51-56.jpg",
   "photo_file_size": 115586,
   "width": 855,
   "height": 1280,
   "text": "I can ping most of them but seems only last ones (USA) do work",
   "text_entities": [
    {
     "type": "plain",
     "text": "I can ping most of them but seems only last ones (USA) do work"
    }
   ]
  },
  {
   "id": 4696,
   "type": "message",
   "date": "2026-02-04T13:51:56",
   "date_unixtime": "1770184316",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_19@04-02-2026_13-51-56.jpg",
   "photo_file_size": 108712,
   "width": 858,
   "height": 1280,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4697,
   "type": "message",
   "date": "2026-02-04T13:56:35",
   "date_unixtime": "1770184595",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Why do you use especially clash-meta?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Why do you use especially clash-meta?"
    }
   ]
  },
  {
   "id": 4699,
   "type": "message",
   "date": "2026-02-04T14:12:17",
   "date_unixtime": "1770185537",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Without clash, I couldn't access google, Wikipedia, chatgpt, YouTube, etc. I have other choices like v2raya, which I used before, but its ux and compatibility suck. Later I realized clash is the most boring and pragmatic choice widely used on my sns.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Without clash, I couldn't access google, Wikipedia, chatgpt, YouTube, etc. I have other choices like v2raya, which I used before, but its ux and compatibility suck. Later I realized clash is the most boring and pragmatic choice widely used on my sns."
    }
   ]
  },
  {
   "id": 4700,
   "type": "message",
   "date": "2026-02-04T14:13:46",
   "date_unixtime": "1770185626",
   "from": "f",
   "from_id": "user2095978602",
   "text": "You can ask llms, download every option, and try it yourself.",
   "text_entities": [
    {
     "type": "plain",
     "text": "You can ask llms, download every option, and try it yourself."
    }
   ]
  },
  {
   "id": 4701,
   "type": "message",
   "date": "2026-02-04T14:15:17",
   "date_unixtime": "1770185717",
   "edited": "2026-02-04T14:15:51",
   "edited_unixtime": "1770185751",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I already use Throne on PC and v2ray-ng on phone. But Throne's ui is not really good imo. Throne is a fork of nekobox",
   "text_entities": [
    {
     "type": "plain",
     "text": "I already use Throne on PC and v2ray-ng on phone. But Throne's ui is not really good imo. Throne is a fork of nekobox"
    }
   ]
  },
  {
   "id": 4702,
   "type": "message",
   "date": "2026-02-04T14:17:06",
   "date_unixtime": "1770185826",
   "edited": "2026-02-04T14:20:06",
   "edited_unixtime": "1770186006",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I have seen you in my dreams three times today but barely can remember what they were about. I should have written them down somewhere so I wouldn’t forget",
   "text_entities": [
    {
     "type": "plain",
     "text": "I have seen you in my dreams three times today but barely can remember what they were about. I should have written them down somewhere so I wouldn’t forget"
    }
   ]
  },
  {
   "id": 4703,
   "type": "message",
   "date": "2026-02-04T14:29:16",
   "date_unixtime": "1770186556",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_20@04-02-2026_14-29-16.jpg",
   "photo_file_size": 254219,
   "width": 1280,
   "height": 960,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4704,
   "type": "message",
   "date": "2026-02-04T14:29:24",
   "date_unixtime": "1770186564",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "(not mine)",
   "text_entities": [
    {
     "type": "plain",
     "text": "(not mine)"
    }
   ]
  },
  {
   "id": 4705,
   "type": "message",
   "date": "2026-02-04T14:45:03",
   "date_unixtime": "1770187503",
   "edited": "2026-02-04T14:45:34",
   "edited_unixtime": "1770187534",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4541,
   "text": "Kubrick is one of the most known American filmmaker. Masaki Kobayashi is well-known for his \"Harakiri\" (1962). Tarkovsky is the most known filmmaker from Russia (literally, there is no other movie director you can hear about from foreigners; there is not much of good movies made by russian; but his movies are sensual, slow-paced with an emphasis on atmosphere and existential themes; it's may be hard to watch)",
   "text_entities": [
    {
     "type": "plain",
     "text": "Kubrick is one of the most known American filmmaker. Masaki Kobayashi is well-known for his \"Harakiri\" (1962). Tarkovsky is the most known filmmaker from Russia (literally, there is no other movie director you can hear about from foreigners; there is not much of good movies made by russian; but his movies are sensual, slow-paced with an emphasis on atmosphere and existential themes; it's may be hard to watch)"
    }
   ]
  },
  {
   "id": 4706,
   "type": "message",
   "date": "2026-02-04T14:48:47",
   "date_unixtime": "1770187727",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "One of my favorite bloggers said he had to grow up to be able to feel Tarkovsky’s movies. He couldn’t watch or understand them seriously before",
   "text_entities": [
    {
     "type": "plain",
     "text": "One of my favorite bloggers said he had to grow up to be able to feel Tarkovsky’s movies. He couldn’t watch or understand them seriously before"
    }
   ]
  },
  {
   "id": 4708,
   "type": "message",
   "date": "2026-02-04T14:53:50",
   "date_unixtime": "1770188030",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I usually watch \"time-tested\" movies or full filmography of great movie directors. I like niche themes, something underground. If movie is too different from any others it's already can be good for me. I don’t like repetition; I don’t like the mundane. I’m drawn to the unusual. In Japanese anime, the theme of cycles is extremely popular. Because I had watched or read so many works on this topic, I couldn’t really enjoy Steins;Gate",
   "text_entities": [
    {
     "type": "plain",
     "text": "I usually watch \"time-tested\" movies or full filmography of great movie directors. I like niche themes, something underground. If movie is too different from any others it's already can be good for me. I don’t like repetition; I don’t like the mundane. I’m drawn to the unusual. In Japanese anime, the theme of cycles is extremely popular. Because I had watched or read so many works on this topic, I couldn’t really enjoy Steins;Gate"
    }
   ]
  },
  {
   "id": 4709,
   "type": "message",
   "date": "2026-02-04T15:00:22",
   "date_unixtime": "1770188422",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "I feel you could create a blog for thoughts like this. reference ",
    {
     "type": "link",
     "text": "https://t.me/ntonino_blog"
    },
    "."
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "I feel you could create a blog for thoughts like this. reference "
    },
    {
     "type": "link",
     "text": "https://t.me/ntonino_blog"
    },
    {
     "type": "plain",
     "text": "."
    }
   ]
  },
  {
   "id": 4710,
   "type": "message",
   "date": "2026-02-04T15:00:45",
   "date_unixtime": "1770188445",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4665,
   "text": "Try this.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Try this."
    }
   ]
  },
  {
   "id": 4711,
   "type": "message",
   "date": "2026-02-04T15:11:03",
   "date_unixtime": "1770189063",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4709,
   "text": "You think it's not something I should share to you? But I agree, some stuff could be written in blog",
   "text_entities": [
    {
     "type": "plain",
     "text": "You think it's not something I should share to you? But I agree, some stuff could be written in blog"
    }
   ]
  },
  {
   "id": 4712,
   "type": "message",
   "date": "2026-02-04T15:11:44",
   "date_unixtime": "1770189104",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4710,
   "text": "Tried already. But I don't see full screen from phone and don't get what do I need to achieve. I have seen \"good\" once and that's all",
   "text_entities": [
    {
     "type": "plain",
     "text": "Tried already. But I don't see full screen from phone and don't get what do I need to achieve. I have seen \"good\" once and that's all"
    }
   ]
  },
  {
   "id": 4713,
   "type": "message",
   "date": "2026-02-04T15:12:22",
   "date_unixtime": "1770189142",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4670,
   "text": "Checked this too but didn't try to solve. Don't see answers or boxes to put your answer",
   "text_entities": [
    {
     "type": "plain",
     "text": "Checked this too but didn't try to solve. Don't see answers or boxes to put your answer"
    }
   ]
  },
  {
   "id": 4714,
   "type": "message",
   "date": "2026-02-04T15:24:32",
   "date_unixtime": "1770189872",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4711,
   "text": [
    "If you write a blog. everyone could see it. search engine could index it if you use GitHub pages for example. If you want especially me to check one post now you could give me the link. reference ",
    {
     "type": "link",
     "text": "https://t.me/anwnews"
    },
    "."
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "If you write a blog. everyone could see it. search engine could index it if you use GitHub pages for example. If you want especially me to check one post now you could give me the link. reference "
    },
    {
     "type": "link",
     "text": "https://t.me/anwnews"
    },
    {
     "type": "plain",
     "text": "."
    }
   ]
  },
  {
   "id": 4715,
   "type": "message",
   "date": "2026-02-04T15:31:12",
   "date_unixtime": "1770190272",
   "edited": "2026-02-04T15:43:33",
   "edited_unixtime": "1770191013",
   "from": "f",
   "from_id": "user2095978602",
   "text": "In essence, 1. everyone could read. not just me. maybe someone else is interested. I mean accessibility and reach. 2. I treat it as a blog post. I could read a blog post in 2010, I could not easily see a message a month before. I mean timelessness. 3. I don't see it as a message. If I'm interested in one blog post I could comment. If not, or idk what to say, I could just read it. I could also add to readlist and read it maybe a week later. I mean freedom. 4. I'm not saying everything should be written as a blog. \"Things I belive\" \"Films I love\" \"How to I solve this problem as a geek\", these are likely to be blog posts. If you wanna express yourself or just write down some thoughts, maybe for your future self, you could have a blog. If you wanna get a quick response you could write a message. Take it easy.",
   "text_entities": [
    {
     "type": "plain",
     "text": "In essence, 1. everyone could read. not just me. maybe someone else is interested. I mean accessibility and reach. 2. I treat it as a blog post. I could read a blog post in 2010, I could not easily see a message a month before. I mean timelessness. 3. I don't see it as a message. If I'm interested in one blog post I could comment. If not, or idk what to say, I could just read it. I could also add to readlist and read it maybe a week later. I mean freedom. 4. I'm not saying everything should be written as a blog. \"Things I belive\" \"Films I love\" \"How to I solve this problem as a geek\", these are likely to be blog posts. If you wanna express yourself or just write down some thoughts, maybe for your future self, you could have a blog. If you wanna get a quick response you could write a message. Take it easy."
    }
   ],
   "reactions": [
     {
      "type": "emoji",
      "count": 1,
      "emoji": "👍",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-04T15:43:33"
       }
      ]
     }
    ]
  },
  {
   "id": 4716,
   "type": "message",
   "date": "2026-02-04T15:34:46",
   "date_unixtime": "1770190486",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4712,
   "text": "sry. testing myself, I find it not supporting phones. The ui is cropped. I've played this on my laptop.",
   "text_entities": [
    {
     "type": "plain",
     "text": "sry. testing myself, I find it not supporting phones. The ui is cropped. I've played this on my laptop."
    }
   ]
  },
  {
   "id": 4717,
   "type": "message",
   "date": "2026-02-04T15:37:30",
   "date_unixtime": "1770190650",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4713,
   "text": "You could search it. Seems there are YouTube editorial vids. btw I didn't try it. I just wanna find the \"grow\" game link and search suggestions show \"matrix67 iq test\" which you've mentioned.",
   "text_entities": [
    {
     "type": "plain",
     "text": "You could search it. Seems there are YouTube editorial vids. btw I didn't try it. I just wanna find the \"grow\" game link and search suggestions show \"matrix67 iq test\" which you've mentioned."
    }
   ]
  },
  {
   "id": 4718,
   "type": "message",
   "date": "2026-02-04T15:40:36",
   "date_unixtime": "1770190836",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4717,
   "text": "mhm. but i was curious what's yours iq level. i know mine",
   "text_entities": [
    {
     "type": "plain",
     "text": "mhm. but i was curious what's yours iq level. i know mine"
    }
   ]
  },
  {
   "id": 4719,
   "type": "message",
   "date": "2026-02-04T15:41:23",
   "date_unixtime": "1770190883",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I don't believe iq. I haven't taken any tests like this.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't believe iq. I haven't taken any tests like this."
    }
   ]
  },
  {
   "id": 4720,
   "type": "message",
   "date": "2026-02-04T15:43:42",
   "date_unixtime": "1770191022",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "On ",
    {
     "type": "code",
     "text": "blackboard.md"
    },
    ", I have got #1 in my school in grade 10. Now I only have top 10% among all Shanghai students. But seems it does not fully represent intelligence. Much stupid recitation."
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "On "
    },
    {
     "type": "code",
     "text": "blackboard.md"
    },
    {
     "type": "plain",
     "text": ", I have got #1 in my school in grade 10. Now I only have top 10% among all Shanghai students. But seems it does not fully represent intelligence. Much stupid recitation."
    }
   ]
  },
  {
   "id": 4721,
   "type": "message",
   "date": "2026-02-04T15:46:58",
   "date_unixtime": "1770191218",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "I play the chess of go and get the highest dan when I was young. I could say I'm smart. But I wont say that. Because in the real world you don't need to be extremely smart. For example, on ",
    {
     "type": "link",
     "text": "codeforces.com"
    },
    " top users they might be all way smarter than me. But I did not try competitive programming because most advance algorithms are not really useful."
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "I play the chess of go and get the highest dan when I was young. I could say I'm smart. But I wont say that. Because in the real world you don't need to be extremely smart. For example, on "
    },
    {
     "type": "link",
     "text": "codeforces.com"
    },
    {
     "type": "plain",
     "text": " top users they might be all way smarter than me. But I did not try competitive programming because most advance algorithms are not really useful."
    }
   ]
  },
  {
   "id": 4722,
   "type": "message",
   "date": "2026-02-04T15:49:46",
   "date_unixtime": "1770191386",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4716,
   "text": "You can try it on laptop. Let's see whether you could solve it. btw I fail to solve on the highest difficulty.",
   "text_entities": [
    {
     "type": "plain",
     "text": "You can try it on laptop. Let's see whether you could solve it. btw I fail to solve on the highest difficulty."
    }
   ]
  },
  {
   "id": 4723,
   "type": "message",
   "date": "2026-02-04T15:54:40",
   "date_unixtime": "1770191680",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Well, if you look at it, many things don’t correlate with intelligence. Playing chess, studying music or languages, reading, drawing, practicing the dual n-back task don’t make you smarter - at least IQ doesn’t increase (though there is some evidence that studying music may actually give a small boost). IQ predicts fairly well how good you are at handling many cognitive tasks. It correlates with your success in education and in life and hardly changes whether you take the test now or many years later. Some people are autistic and overly fixated on certain things; they may seem smart, but they handle tasks well only within the context of their own field",
   "text_entities": [
    {
     "type": "plain",
     "text": "Well, if you look at it, many things don’t correlate with intelligence. Playing chess, studying music or languages, reading, drawing, practicing the dual n-back task don’t make you smarter - at least IQ doesn’t increase (though there is some evidence that studying music may actually give a small boost). IQ predicts fairly well how good you are at handling many cognitive tasks. It correlates with your success in education and in life and hardly changes whether you take the test now or many years later. Some people are autistic and overly fixated on certain things; they may seem smart, but they handle tasks well only within the context of their own field"
    }
   ]
  },
  {
   "id": 4724,
   "type": "message",
   "date": "2026-02-04T15:56:34",
   "date_unixtime": "1770191794",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4722,
   "text": "Will try later. I'm not close to the PC rn",
   "text_entities": [
    {
     "type": "plain",
     "text": "Will try later. I'm not close to the PC rn"
    }
   ]
  },
  {
   "id": 4725,
   "type": "message",
   "date": "2026-02-04T15:58:56",
   "date_unixtime": "1770191936",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I'm gonna work for a while. 1. IQ. Where to test. I think I could try it. No paywall btw. 2. You could play the grow game. And see matrix67 iq test editorials (seems I could not do any on it, I could not know what \"determine the next number\"  mean, the problem is not strictly well defined. And some are about math in fields I've never explored.).",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm gonna work for a while. 1. IQ. Where to test. I think I could try it. No paywall btw. 2. You could play the grow game. And see matrix67 iq test editorials (seems I could not do any on it, I could not know what \"determine the next number\"  mean, the problem is not strictly well defined. And some are about math in fields I've never explored.)."
    }
   ]
  },
  {
   "id": 4726,
   "type": "message",
   "date": "2026-02-04T16:14:38",
   "date_unixtime": "1770192878",
   "edited": "2026-02-04T16:15:01",
   "edited_unixtime": "1770192901",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "Good luck w/ your work\n\nI was solving test on a Russian site related to psychology. It's not good for you. Grok suggests this:\n",
    {
     "type": "link",
     "text": "https://www.mensa.org/mensa-iq-challenge/"
    },
    "\n\nI understand why you don’t believe in IQ. I used to think the same way. Now I believe in it to some extent, but I remain skeptical. If you look at different statistics, it’s quite interesting how IQ correlates with certain things. People also tend to become partners (romantic or platonic) with others who have roughly the same IQ level (according to information from Alipov, a neurobiologist; though this is tricky, you make friends or enter relationships with people who are interested in the same things as you (roughly speaking, you ended up at the same university, in the same discipline, and they are about as smart as you), naturally, you’re drawn to people who can share your interests ... and so on)"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "Good luck w/ your work\n\nI was solving test on a Russian site related to psychology. It's not good for you. Grok suggests this:\n"
    },
    {
     "type": "link",
     "text": "https://www.mensa.org/mensa-iq-challenge/"
    },
    {
     "type": "plain",
     "text": "\n\nI understand why you don’t believe in IQ. I used to think the same way. Now I believe in it to some extent, but I remain skeptical. If you look at different statistics, it’s quite interesting how IQ correlates with certain things. People also tend to become partners (romantic or platonic) with others who have roughly the same IQ level (according to information from Alipov, a neurobiologist; though this is tricky, you make friends or enter relationships with people who are interested in the same things as you (roughly speaking, you ended up at the same university, in the same discipline, and they are about as smart as you), naturally, you’re drawn to people who can share your interests ... and so on)"
    }
   ]
  },
  {
   "id": 4727,
   "type": "message",
   "date": "2026-02-04T16:47:06",
   "date_unixtime": "1770194826",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "I could make notes about neurobiology and stuff about IQ ",
    {
     "type": "custom_emoji",
     "text": "🤔",
     "document_id": "video_files/sticker (2).webm"
    },
    " But I'm not really interested in these topics itself, I'm interested in how it affects people. Correlations, statistics, determination of behaviour. It's more like a tool. I have read one book about research on IQ and can paste some texts from it but it's really long to read. I have one text from there that discuss a problem of measuring intelligence and why is IQ not bad but it's longer than any of the messages you sent yet"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "I could make notes about neurobiology and stuff about IQ "
    },
    {
     "type": "custom_emoji",
     "text": "🤔",
     "document_id": "video_files/sticker (2).webm"
    },
    {
     "type": "plain",
     "text": " But I'm not really interested in these topics itself, I'm interested in how it affects people. Correlations, statistics, determination of behaviour. It's more like a tool. I have read one book about research on IQ and can paste some texts from it but it's really long to read. I have one text from there that discuss a problem of measuring intelligence and why is IQ not bad but it's longer than any of the messages you sent yet"
    }
   ]
  },
  {
   "id": 4765,
   "type": "message",
   "date": "2026-02-04T20:52:58",
   "date_unixtime": "1770209578",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "What do you mean I'm weak at inference?",
   "text_entities": [
    {
     "type": "plain",
     "text": "What do you mean I'm weak at inference?"
    }
   ]
  },
  {
   "id": 4766,
   "type": "message",
   "date": "2026-02-04T20:58:23",
   "date_unixtime": "1770209903",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I see that you schedule your tasks at specific times. Do you take breaks, or do you do them straight? I saw “Pomodoro” and “20” in your notes",
   "text_entities": [
    {
     "type": "plain",
     "text": "I see that you schedule your tasks at specific times. Do you take breaks, or do you do them straight? I saw “Pomodoro” and “20” in your notes"
    }
   ]
  },
  {
   "id": 4768,
   "type": "message",
   "date": "2026-02-05T03:41:01",
   "date_unixtime": "1770234061",
   "edited": "2026-02-05T03:58:56",
   "edited_unixtime": "1770235136",
   "from": "f",
   "from_id": "user2095978602",
   "file": "files/Screenshot from 2026-02-05 03-12-17.png",
   "file_name": "Screenshot from 2026-02-05 03-12-17.png",
   "file_size": 150973,
   "thumbnail": "files/Screenshot from 2026-02-05 03-12-17.png_thumb.jpg",
   "thumbnail_file_size": 7688,
   "mime_type": "image/png",
   "width": 2560,
   "height": 1600,
   "text": "",
   "text_entities": [],
   "reactions": [
     {
      "type": "emoji",
      "count": 1,
      "emoji": "❤‍🔥",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-05T03:58:56"
       }
      ]
     }
    ]
  },
  {
   "id": 4769,
   "type": "message",
   "date": "2026-02-05T03:41:01",
   "date_unixtime": "1770234061",
   "from": "f",
   "from_id": "user2095978602",
   "file": "files/Screenshot from 2026-02-05 03-21-16.png",
   "file_name": "Screenshot from 2026-02-05 03-21-16.png",
   "file_size": 121867,
   "thumbnail": "files/Screenshot from 2026-02-05 03-21-16.png_thumb.jpg",
   "thumbnail_file_size": 8556,
   "mime_type": "image/png",
   "width": 2560,
   "height": 1600,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4770,
   "type": "message",
   "date": "2026-02-05T03:41:01",
   "date_unixtime": "1770234061",
   "from": "f",
   "from_id": "user2095978602",
   "file": "files/Screenshot from 2026-02-05 03-40-00.png",
   "file_name": "Screenshot from 2026-02-05 03-40-00.png",
   "file_size": 131611,
   "thumbnail": "files/Screenshot from 2026-02-05 03-40-00.png_thumb.jpg",
   "thumbnail_file_size": 6141,
   "mime_type": "image/png",
   "width": 2560,
   "height": 1600,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4771,
   "type": "message",
   "date": "2026-02-05T03:42:13",
   "date_unixtime": "1770234133",
   "from": "f",
   "from_id": "user2095978602",
   "text": "25 min 35 problems. choose problemset for age 18 to 50. run out of time. first try finish 23 problems. second try finish to 32 problems.",
   "text_entities": [
    {
     "type": "plain",
     "text": "25 min 35 problems. choose problemset for age 18 to 50. run out of time. first try finish 23 problems. second try finish to 32 problems."
    }
   ]
  },
  {
   "id": 4772,
   "type": "message",
   "date": "2026-02-05T03:42:50",
   "date_unixtime": "1770234170",
   "from": "f",
   "from_id": "user2095978602",
   "text": "on the first try i get stuck at p20 for a while. maybe more than 5 mins before figuring out the pattern.",
   "text_entities": [
    {
     "type": "plain",
     "text": "on the first try i get stuck at p20 for a while. maybe more than 5 mins before figuring out the pattern."
    }
   ]
  },
  {
   "id": 4773,
   "type": "message",
   "date": "2026-02-05T03:45:37",
   "date_unixtime": "1770234337",
   "from": "f",
   "from_id": "user2095978602",
   "text": "the general approach is: look from left to right, top to bottom. patterns are: same. (counter) clockwise. set calculation. reverse. same number of appearance. etc.",
   "text_entities": [
    {
     "type": "plain",
     "text": "the general approach is: look from left to right, top to bottom. patterns are: same. (counter) clockwise. set calculation. reverse. same number of appearance. etc."
    }
   ]
  },
  {
   "id": 4774,
   "type": "message",
   "date": "2026-02-05T03:46:25",
   "date_unixtime": "1770234385",
   "from": "f",
   "from_id": "user2095978602",
   "text": "take the test yourself. (both the mensa iq and the matrix67 grow game) it's very late here im gonna sleep.",
   "text_entities": [
    {
     "type": "plain",
     "text": "take the test yourself. (both the mensa iq and the matrix67 grow game) it's very late here im gonna sleep."
    }
   ]
  },
  {
   "id": 4775,
   "type": "message",
   "date": "2026-02-05T03:46:38",
   "date_unixtime": "1770234398",
   "edited": "2026-02-05T03:46:59",
   "edited_unixtime": "1770234419",
   "from": "f",
   "from_id": "user2095978602",
   "text": "btw the site frontend code is not good.",
   "text_entities": [
    {
     "type": "plain",
     "text": "btw the site frontend code is not good."
    }
   ]
  },
  {
   "id": 4776,
   "type": "message",
   "date": "2026-02-05T03:57:21",
   "date_unixtime": "1770235041",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (4).webp",
   "file_name": "sticker.webp",
   "file_size": 27240,
   "thumbnail": "stickers/sticker (4).webp_thumb.jpg",
   "thumbnail_file_size": 15262,
   "media_type": "sticker",
   "sticker_emoji": "👋",
   "mime_type": "image/webp",
   "width": 512,
   "height": 438,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4777,
   "type": "message",
   "date": "2026-02-05T03:58:01",
   "date_unixtime": "1770235081",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4769,
   "text": "Nice results for both",
   "text_entities": [
    {
     "type": "plain",
     "text": "Nice results for both"
    }
   ]
  },
  {
   "id": 4778,
   "type": "message",
   "date": "2026-02-05T04:00:22",
   "date_unixtime": "1770235222",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4774,
   "text": "Tomorrow morning. It's too late... Gonna sleep soon too",
   "text_entities": [
    {
     "type": "plain",
     "text": "Tomorrow morning. It's too late... Gonna sleep soon too"
    }
   ]
  },
  {
   "id": 4779,
   "type": "message",
   "date": "2026-02-05T04:04:25",
   "date_unixtime": "1770235465",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4777,
   "text": "It's probably around 125",
   "text_entities": [
    {
     "type": "plain",
     "text": "It's probably around 125"
    }
   ]
  },
  {
   "id": 4780,
   "type": "message",
   "date": "2026-02-05T13:19:51",
   "date_unixtime": "1770268791",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4768,
   "photo": "photos/photo_21@05-02-2026_13-19-51.jpg",
   "photo_file_size": 78993,
   "width": 1317,
   "height": 944,
   "text": "I slept for 3 or 4 hours. But well..",
   "text_entities": [
    {
     "type": "plain",
     "text": "I slept for 3 or 4 hours. But well.."
    }
   ]
  },
  {
   "id": 4782,
   "type": "message",
   "date": "2026-02-05T13:22:00",
   "date_unixtime": "1770268920",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I don't really want to try it again. I wasn't able to recognise some of the patterns at first. Maybe will try later",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't really want to try it again. I wasn't able to recognise some of the patterns at first. Maybe will try later"
    }
   ]
  },
  {
   "id": 4787,
   "type": "message",
   "date": "2026-02-05T13:51:02",
   "date_unixtime": "1770270662",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "What about Matrix67? There doesn’t appear to be an official process for submitting answers for scoring. There are no public answers to the test. The creator passed away in 2015. It can be interesting to solve, but the only way to check your work is to Google other people’s attempts at solving it. This post in interesting to consider: ",
    {
     "type": "link",
     "text": "https://dkalemis.wordpress.com/2021/03/13/my-attempt-at-question-10-from-the-haselbauer-dickheiser-test/"
    },
    ""
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "What about Matrix67? There doesn’t appear to be an official process for submitting answers for scoring. There are no public answers to the test. The creator passed away in 2015. It can be interesting to solve, but the only way to check your work is to Google other people’s attempts at solving it. This post in interesting to consider: "
    },
    {
     "type": "link",
     "text": "https://dkalemis.wordpress.com/2021/03/13/my-attempt-at-question-10-from-the-haselbauer-dickheiser-test/"
    },
    {
     "type": "plain",
     "text": ""
    }
   ]
  },
  {
   "id": 4788,
   "type": "message",
   "date": "2026-02-05T13:53:26",
   "date_unixtime": "1770270806",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I did want to say \"good morning\" but then remembered that it's already daytime for you",
   "text_entities": [
    {
     "type": "plain",
     "text": "I did want to say \"good morning\" but then remembered that it's already daytime for you"
    }
   ]
  },
  {
   "id": 4798,
   "type": "message",
   "date": "2026-02-05T14:14:24",
   "date_unixtime": "1770272064",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "Try this ",
    {
     "type": "link",
     "text": "https://matrix67.itch.io/almost-infinite"
    }
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "Try this "
    },
    {
     "type": "link",
     "text": "https://matrix67.itch.io/almost-infinite"
    }
   ]
  },
  {
   "id": 4799,
   "type": "message",
   "date": "2026-02-05T14:15:11",
   "date_unixtime": "1770272111",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4769,
   "text": "Did you see the pattern?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Did you see the pattern?"
    }
   ]
  },
  {
   "id": 4837,
   "type": "message",
   "date": "2026-02-05T14:25:49",
   "date_unixtime": "1770272749",
   "edited": "2026-02-05T14:39:53",
   "edited_unixtime": "1770273593",
   "from": "f",
   "from_id": "user2095978602",
   "file": "video_files/video_1@05-02-2026_14-25-49.mp4",
   "file_size": 3544638,
   "thumbnail": "video_files/video_1@05-02-2026_14-25-49.mp4_thumb.jpg",
   "thumbnail_file_size": 10494,
   "media_type": "video_file",
   "mime_type": "video/mp4",
   "duration_seconds": 19,
   "width": 720,
   "height": 1280,
   "text": "",
   "text_entities": [],
   "reactions": [
     {
      "type": "emoji",
      "count": 1,
      "emoji": "❤",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-05T14:39:53"
       }
      ]
     }
    ]
  },
  {
   "id": 4840,
   "type": "message",
   "date": "2026-02-05T14:39:31",
   "date_unixtime": "1770273571",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4799,
   "text": "Not really. Can't find the pattern intuitively",
   "text_entities": [
    {
     "type": "plain",
     "text": "Not really. Can't find the pattern intuitively"
    }
   ]
  },
  {
   "id": 4841,
   "type": "message",
   "date": "2026-02-05T14:41:09",
   "date_unixtime": "1770273669",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4798,
   "text": "Okay-okay",
   "text_entities": [
    {
     "type": "plain",
     "text": "Okay-okay"
    }
   ]
  },
  {
   "id": 4842,
   "type": "message",
   "date": "2026-02-05T14:49:02",
   "date_unixtime": "1770274142",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4798,
   "text": "Its funny. I kinda got it",
   "text_entities": [
    {
     "type": "plain",
     "text": "Its funny. I kinda got it"
    }
   ]
  },
  {
   "id": 4844,
   "type": "message",
   "date": "2026-02-05T14:59:41",
   "date_unixtime": "1770274781",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "is \"BOSS LEVEL\" the highest?",
   "text_entities": [
    {
     "type": "plain",
     "text": "is \"BOSS LEVEL\" the highest?"
    }
   ]
  },
  {
   "id": 4845,
   "type": "message",
   "date": "2026-02-05T15:00:22",
   "date_unixtime": "1770274822",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I guess there should be a path with a loop allowing to make it actually \"almost inifinity\"",
   "text_entities": [
    {
     "type": "plain",
     "text": "I guess there should be a path with a loop allowing to make it actually \"almost inifinity\""
    }
   ]
  },
  {
   "id": 4846,
   "type": "message",
   "date": "2026-02-05T15:17:28",
   "date_unixtime": "1770275848",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_22@05-02-2026_15-17-28.jpg",
   "photo_file_size": 85060,
   "width": 1559,
   "height": 944,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4847,
   "type": "message",
   "date": "2026-02-05T15:17:36",
   "date_unixtime": "1770275856",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Okay, I solved it. It was fun",
   "text_entities": [
    {
     "type": "plain",
     "text": "Okay, I solved it. It was fun"
    }
   ]
  },
  {
   "id": 4848,
   "type": "message",
   "date": "2026-02-05T15:42:25",
   "date_unixtime": "1770277345",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "What's your real name btw? My first name on telegram is real (Ivan)",
   "text_entities": [
    {
     "type": "plain",
     "text": "What's your real name btw? My first name on telegram is real (Ivan)"
    }
   ]
  },
  {
   "id": 4849,
   "type": "message",
   "date": "2026-02-05T15:50:55",
   "date_unixtime": "1770277855",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Can you share your fav music?\nJust a list of song titles or a link to a playlist, I can find where to listen to it myself",
   "text_entities": [
    {
     "type": "plain",
     "text": "Can you share your fav music?\nJust a list of song titles or a link to a playlist, I can find where to listen to it myself"
    }
   ]
  },
  {
   "id": 4850,
   "type": "message",
   "date": "2026-02-05T18:13:08",
   "date_unixtime": "1770286388",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4840,
   "text": "The first time playing I look at it for maybe 5 minutes and find out it's xor.",
   "text_entities": [
    {
     "type": "plain",
     "text": "The first time playing I look at it for maybe 5 minutes and find out it's xor."
    }
   ]
  },
  {
   "id": 4851,
   "type": "message",
   "date": "2026-02-05T18:15:47",
   "date_unixtime": "1770286547",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4845,
   "text": "Search imo 2010 p5. You will find somewhere like aops I remember.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Search imo 2010 p5. You will find somewhere like aops I remember."
    }
   ]
  },
  {
   "id": 4852,
   "type": "message",
   "date": "2026-02-05T18:17:51",
   "date_unixtime": "1770286671",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4848,
   "text": "Prefer not to say. You won't recognize the characters btw. Chinese names have meaning or wish. My name is lit.  peace and tranquility.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Prefer not to say. You won't recognize the characters btw. Chinese names have meaning or wish. My name is lit.  peace and tranquility."
    }
   ]
  },
  {
   "id": 4853,
   "type": "message",
   "date": "2026-02-05T18:18:14",
   "date_unixtime": "1770286694",
   "from": "f",
   "from_id": "user2095978602",
   "photo": "photos/photo_23@05-02-2026_18-18-14.jpg",
   "photo_file_size": 248170,
   "width": 394,
   "height": 2560,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4854,
   "type": "message",
   "date": "2026-02-05T18:18:58",
   "date_unixtime": "1770286738",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I seldom listen on phone. I use vlc from flatpak on ubuntu.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I seldom listen on phone. I use vlc from flatpak on ubuntu."
    }
   ]
  },
  {
   "id": 4855,
   "type": "message",
   "date": "2026-02-05T18:23:12",
   "date_unixtime": "1770286992",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4853,
   "text": [
    "If it's downloaded you could send ",
    {
     "type": "code",
     "text": "ls -d *"
    },
    " output or something like that"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "If it's downloaded you could send "
    },
    {
     "type": "code",
     "text": "ls -d *"
    },
    {
     "type": "plain",
     "text": " output or something like that"
    }
   ]
  },
  {
   "id": 4856,
   "type": "message",
   "date": "2026-02-05T18:24:14",
   "date_unixtime": "1770287054",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4852,
   "text": "There is pinyin.. at least I could have some transcription of your name. I wonder how does it sound. But it's okay, I'm not forcing you",
   "text_entities": [
    {
     "type": "plain",
     "text": "There is pinyin.. at least I could have some transcription of your name. I wonder how does it sound. But it's okay, I'm not forcing you"
    }
   ]
  },
  {
   "id": 4857,
   "type": "message",
   "date": "2026-02-05T18:25:51",
   "date_unixtime": "1770287151",
   "edited": "2026-02-05T18:55:07",
   "edited_unixtime": "1770288907",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4850,
   "text": "Lol. Just checked. It really is\nupd.: when I was solving the test I have seen xor somewhere too. but when was looking at your picture was trying to move figures and see the pattern instead for some reason",
   "text_entities": [
    {
     "type": "plain",
     "text": "Lol. Just checked. It really is\nupd.: when I was solving the test I have seen xor somewhere too. but when was looking at your picture was trying to move figures and see the pattern instead for some reason"
    }
   ]
  },
  {
   "id": 4858,
   "type": "message",
   "date": "2026-02-05T18:42:28",
   "date_unixtime": "1770288148",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4852,
   "text": "Cute",
   "text_entities": [
    {
     "type": "plain",
     "text": "Cute"
    }
   ]
  },
  {
   "id": 4859,
   "type": "message",
   "date": "2026-02-05T21:16:43",
   "date_unixtime": "1770297403",
   "from": "f",
   "from_id": "user2095978602",
   "text": "(idk much about linux commands like flags of tree and ls)\n\nAnimenz Crazy World DECO＊27 Frieren： Beyond Journey's End Original Soundtrack Hotel California infinite synthesis kessoku band MyGO!!!!! MyGO!!!!! Instrumental Collection 1 NEON GENESIS EVANGELION Parsley, Sage, Rosemary And Thyme Pink Floyd - Wish You Were Here POCKET PARK Sgt. Pepper's Lonely Hearts Club Band Today Is A Beautiful Day 涼宮ハルヒの憂鬱\n\nwhat do you read. do you read yc hacker news. do you read twitter. seems you know much about leaks. and youve mentioned clawdbot. you must hear these somewhere. (btw i dont care leaks. and i dont like hypes like clawdbot.)",
   "text_entities": [
    {
     "type": "plain",
     "text": "(idk much about linux commands like flags of tree and ls)\n\nAnimenz Crazy World DECO＊27 Frieren： Beyond Journey's End Original Soundtrack Hotel California infinite synthesis kessoku band MyGO!!!!! MyGO!!!!! Instrumental Collection 1 NEON GENESIS EVANGELION Parsley, Sage, Rosemary And Thyme Pink Floyd - Wish You Were Here POCKET PARK Sgt. Pepper's Lonely Hearts Club Band Today Is A Beautiful Day 涼宮ハルヒの憂鬱\n\nwhat do you read. do you read yc hacker news. do you read twitter. seems you know much about leaks. and youve mentioned clawdbot. you must hear these somewhere. (btw i dont care leaks. and i dont like hypes like clawdbot.)"
    }
   ]
  },
  {
   "id": 4860,
   "type": "message",
   "date": "2026-02-05T21:40:59",
   "date_unixtime": "1770298859",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "On a daily basis I only read \"vx-underground\", \"NotKaspersky\" (НеКасперский) telegram channels, the news/articles people send me in dms and your commits across all repos. I also read some Linux/hacking-related chats that I'm in, but not really often. Occasionally, people post interesting content or repost news, but most of the rime it's just nonsense\n\nMost of the other news I find on my twitter feed or by browsing \n\nThe problem with blogs is that it's hard to find something truly interesting and useful.  If I do find something worthwhile - I do save it and do read it. Especially difficult to find good content on Telegram, there is no any recommendation algorithms. For the last time, I found ",
    {
     "type": "link",
     "text": "https://secret.club/"
    },
    " and saved the link to read posts there later"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "On a daily basis I only read \"vx-underground\", \"NotKaspersky\" (НеКасперский) telegram channels, the news/articles people send me in dms and your commits across all repos. I also read some Linux/hacking-related chats that I'm in, but not really often. Occasionally, people post interesting content or repost news, but most of the rime it's just nonsense\n\nMost of the other news I find on my twitter feed or by browsing \n\nThe problem with blogs is that it's hard to find something truly interesting and useful.  If I do find something worthwhile - I do save it and do read it. Especially difficult to find good content on Telegram, there is no any recommendation algorithms. For the last time, I found "
    },
    {
     "type": "link",
     "text": "https://secret.club/"
    },
    {
     "type": "plain",
     "text": " and saved the link to read posts there later"
    }
   ]
  },
  {
   "id": 4861,
   "type": "message",
   "date": "2026-02-05T21:42:33",
   "date_unixtime": "1770298953",
   "edited": "2026-02-05T21:43:52",
   "edited_unixtime": "1770299032",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I may have some legal problems (it's too long to explain), hope I will be able fo be online these days. And thanks for the list, I will check it later",
   "text_entities": [
    {
     "type": "plain",
     "text": "I may have some legal problems (it's too long to explain), hope I will be able fo be online these days. And thanks for the list, I will check it later"
    }
   ]
  },
  {
   "id": 4862,
   "type": "message",
   "date": "2026-02-05T21:46:15",
   "date_unixtime": "1770299175",
   "edited": "2026-02-06T00:33:50",
   "edited_unixtime": "1770309230",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "About commands. You usually need only -l, -s, -h and -d flags for ls. I do not use tree. Only ls, fd/find, sometimes lsd (ls-deluxe, it can show directory's size and sort files by their size, which \"ls\" can not do)",
   "text_entities": [
    {
     "type": "plain",
     "text": "About commands. You usually need only -l, -s, -h and -d flags for ls. I do not use tree. Only ls, fd/find, sometimes lsd (ls-deluxe, it can show directory's size and sort files by their size, which \"ls\" can not do)"
    }
   ]
  },
  {
   "id": 4863,
   "type": "message",
   "date": "2026-02-05T21:49:06",
   "date_unixtime": "1770299346",
   "edited": "2026-02-05T22:37:53",
   "edited_unixtime": "1770302273",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Btw I have checked one blog you mentioned before and was thinking the guy is writing too much for the topic of the post and I couldn't really find anything interesting or useful. But he watched some cool movies. (I haven't really checked any other blogs you mentioned before, but still remember about them; I will check later)\n\nSorry if I overwhelming you with my messages",
   "text_entities": [
    {
     "type": "plain",
     "text": "Btw I have checked one blog you mentioned before and was thinking the guy is writing too much for the topic of the post and I couldn't really find anything interesting or useful. But he watched some cool movies. (I haven't really checked any other blogs you mentioned before, but still remember about them; I will check later)\n\nSorry if I overwhelming you with my messages"
    }
   ]
  },
  {
   "id": 4864,
   "type": "message",
   "date": "2026-02-05T22:34:16",
   "date_unixtime": "1770302056",
   "edited": "2026-02-05T22:34:21",
   "edited_unixtime": "1770302061",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    {
     "type": "link",
     "text": "nat.org"
    },
    ":\n> As human beings it is our right (maybe our moral duty) to reshape the universe to our preferences\n> It's much easier to work on things that are exciting to you\n> The laws of physics are the only limit\nThese are so true\n\n> It's important to do things fast\nWhile I'm trying to be like that I can't really agree. Some things require time and research support that. Maybe I don’t quite understand the idea correctly\n\n> A week is 2% of the year\nIt really makes you realize how much time you can waste by procrastinating. I saw this on your repo after I found it and thought the quotes were yours, I was impressed\n\n",
    {
     "type": "link",
     "text": "http://os.ryo.lu"
    },
    ":\nCool. It works fine even on my phone. I like some aspects of the macOS aesthetic, but I don’t like certain parts of it (such as the colored window controls)\n\nThe last thing, your comment about my message “are you a real person?”. I was thinking you might be an automated account. It wasn't obvious to me if you are a real person keeping all that by yourself"
   ],
   "text_entities": [
    {
     "type": "link",
     "text": "nat.org"
    },
    {
     "type": "plain",
     "text": ":\n> As human beings it is our right (maybe our moral duty) to reshape the universe to our preferences\n> It's much easier to work on things that are exciting to you\n> The laws of physics are the only limit\nThese are so true\n\n> It's important to do things fast\nWhile I'm trying to be like that I can't really agree. Some things require time and research support that. Maybe I don’t quite understand the idea correctly\n\n> A week is 2% of the year\nIt really makes you realize how much time you can waste by procrastinating. I saw this on your repo after I found it and thought the quotes were yours, I was impressed\n\n"
    },
    {
     "type": "link",
     "text": "http://os.ryo.lu"
    },
    {
     "type": "plain",
     "text": ":\nCool. It works fine even on my phone. I like some aspects of the macOS aesthetic, but I don’t like certain parts of it (such as the colored window controls)\n\nThe last thing, your comment about my message “are you a real person?”. I was thinking you might be an automated account. It wasn't obvious to me if you are a real person keeping all that by yourself"
    }
   ]
  },
  {
   "id": 4865,
   "type": "message",
   "date": "2026-02-06T13:56:43",
   "date_unixtime": "1770357403",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_24@06-02-2026_13-56-43.jpg",
   "photo_file_size": 372018,
   "width": 1200,
   "height": 1841,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4867,
   "type": "message",
   "date": "2026-02-06T17:06:10",
   "date_unixtime": "1770368770",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4861,
   "text": "you are wanted?",
   "text_entities": [
    {
     "type": "plain",
     "text": "you are wanted?"
    }
   ]
  },
  {
   "id": 4868,
   "type": "message",
   "date": "2026-02-06T17:06:30",
   "date_unixtime": "1770368790",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    {
     "type": "text_link",
     "text": "t.me/hacker_news_feed",
     "href": "https://t.me/hacker_news_feed"
    }
   ],
   "text_entities": [
    {
     "type": "text_link",
     "text": "t.me/hacker_news_feed",
     "href": "https://t.me/hacker_news_feed"
    }
   ]
  },
  {
   "id": 4869,
   "type": "message",
   "date": "2026-02-06T17:41:48",
   "date_unixtime": "1770370908",
   "edited": "2026-02-06T17:44:50",
   "edited_unixtime": "1770371090",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4867,
   "text": "Not really. Now it seems I was overthinking and worrying for no reason. As I've said before, I can't use the mobile network at home because the gov is blocking everything except whitelisted sites. In short... I hacked some APs near my apartment a long time ago and was using them from time to time. Lately, the owner of one AP (or internet provider) noticed and blocked me (or changed the pass; idk). It seems they were inspecting something yesterday",
   "text_entities": [
    {
     "type": "plain",
     "text": "Not really. Now it seems I was overthinking and worrying for no reason. As I've said before, I can't use the mobile network at home because the gov is blocking everything except whitelisted sites. In short... I hacked some APs near my apartment a long time ago and was using them from time to time. Lately, the owner of one AP (or internet provider) noticed and blocked me (or changed the pass; idk). It seems they were inspecting something yesterday"
    }
   ]
  },
  {
   "id": 4870,
   "type": "message",
   "date": "2026-02-06T17:43:36",
   "date_unixtime": "1770371016",
   "edited": "2026-02-06T17:43:44",
   "edited_unixtime": "1770371024",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4868,
   "text": [
    "> ",
    {
     "type": "link",
     "text": "https://t.me/hacker_news_feed/124931"
    },
    "\nOh, have seen it yesterday on vx-underground too"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "> "
    },
    {
     "type": "link",
     "text": "https://t.me/hacker_news_feed/124931"
    },
    {
     "type": "plain",
     "text": "\nOh, have seen it yesterday on vx-underground too"
    }
   ]
  },
  {
   "id": 4871,
   "type": "message",
   "date": "2026-02-06T17:56:40",
   "date_unixtime": "1770371800",
   "edited": "2026-02-06T18:31:13",
   "edited_unixtime": "1770373873",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4868,
   "text": "It's not bad but there is too much posts per day\nupd.: well, i followed anyway",
   "text_entities": [
    {
     "type": "plain",
     "text": "It's not bad but there is too much posts per day\nupd.: well, i followed anyway"
    }
   ]
  },
  {
   "id": 4872,
   "type": "message",
   "date": "2026-02-06T23:29:28",
   "date_unixtime": "1770391768",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    {
     "type": "link",
     "text": "https://trufflesecurity.com/blog/guest-post-how-i-scanned-all-of-github-s-oops-commits-for-leaked-secrets"
    }
   ],
   "text_entities": [
    {
     "type": "link",
     "text": "https://trufflesecurity.com/blog/guest-post-how-i-scanned-all-of-github-s-oops-commits-for-leaked-secrets"
    }
   ]
  },
  {
   "id": 4873,
   "type": "message",
   "date": "2026-02-06T23:29:43",
   "date_unixtime": "1770391783",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "found here ",
    {
     "type": "link",
     "text": "https://www.ruanyifeng.com/blog/2026/01/weekly-issue-383.html"
    }
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "found here "
    },
    {
     "type": "link",
     "text": "https://www.ruanyifeng.com/blog/2026/01/weekly-issue-383.html"
    }
   ]
  },
  {
   "id": 4875,
   "type": "message",
   "date": "2026-02-07T00:41:35",
   "date_unixtime": "1770396095",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4872,
   "text": "I'm too careful and would consider such things in first place. It's interesting but I never was thinking about scanning someone's repos. I do parse only something in the games I play",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm too careful and would consider such things in first place. It's interesting but I never was thinking about scanning someone's repos. I do parse only something in the games I play"
    }
   ]
  },
  {
   "id": 4876,
   "type": "message",
   "date": "2026-02-07T00:42:03",
   "date_unixtime": "1770396123",
   "edited": "2026-02-07T01:12:59",
   "edited_unixtime": "1770397979",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "You never say anything about yourself",
   "text_entities": [
    {
     "type": "plain",
     "text": "You never say anything about yourself"
    }
   ]
  },
  {
   "id": 4880,
   "type": "message",
   "date": "2026-02-07T00:46:53",
   "date_unixtime": "1770396413",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "But I would like to hear about you more. Your repo is kinda not enough",
   "text_entities": [
    {
     "type": "plain",
     "text": "But I would like to hear about you more. Your repo is kinda not enough"
    }
   ]
  },
  {
   "id": 4881,
   "type": "message",
   "date": "2026-02-07T00:46:58",
   "date_unixtime": "1770396418",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (5).webp",
   "file_name": "sticker.webp",
   "file_size": 33764,
   "thumbnail": "stickers/sticker (5).webp_thumb.jpg",
   "thumbnail_file_size": 16928,
   "media_type": "sticker",
   "sticker_emoji": "🌟",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4882,
   "type": "message",
   "date": "2026-02-07T00:58:49",
   "date_unixtime": "1770397129",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4872,
   "photo": "photos/photo_25@07-02-2026_00-58-49.jpg",
   "photo_file_size": 159002,
   "width": 1080,
   "height": 1186,
   "text": "Lol",
   "text_entities": [
    {
     "type": "plain",
     "text": "Lol"
    }
   ]
  },
  {
   "id": 4883,
   "type": "message",
   "date": "2026-02-07T01:19:52",
   "date_unixtime": "1770398392",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4876,
   "text": "You could say anything about your life, thoughts, things happen in your life",
   "text_entities": [
    {
     "type": "plain",
     "text": "You could say anything about your life, thoughts, things happen in your life"
    }
   ]
  },
  {
   "id": 4884,
   "type": "message",
   "date": "2026-02-07T01:28:58",
   "date_unixtime": "1770398938",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "What could I share to you? What kind of news you are interested in? Articles? I doubt you are interested in cybersecurity and stuff related to fucking with bytes. What about memes? Edits? Anime arts? Bjd dolls? Do you prefer something cute, adorable, precious, atmospheric? Something dark, harsh, edgy?",
   "text_entities": [
    {
     "type": "plain",
     "text": "What could I share to you? What kind of news you are interested in? Articles? I doubt you are interested in cybersecurity and stuff related to fucking with bytes. What about memes? Edits? Anime arts? Bjd dolls? Do you prefer something cute, adorable, precious, atmospheric? Something dark, harsh, edgy?"
    }
   ]
  },
  {
   "id": 4885,
   "type": "message",
   "date": "2026-02-07T01:44:35",
   "date_unixtime": "1770399875",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4883,
   "text": "Please don't repeat \"I'm not going to do that\". The chat is kinda dying and I don't want to lose you. I'm still really interested in your personality",
   "text_entities": [
    {
     "type": "plain",
     "text": "Please don't repeat \"I'm not going to do that\". The chat is kinda dying and I don't want to lose you. I'm still really interested in your personality"
    }
   ]
  },
  {
   "id": 4886,
   "type": "message",
   "date": "2026-02-07T19:54:00",
   "date_unixtime": "1770465240",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Lol. So funny. I just skim through chat list and see \"the chat is gonna dying\". Well. If you ask any specific questions I will answer. I do social. I have channels, repos, and sns like Twitter. I broadcast, subscribe/follow, and maybe comment. I seldom send dms. About my life. I get up. I play Duolingo. I play lichess puzzles. I surf algorithms recommendation. I check Twitter following. I have dinner and watch an episode while eating. Frieren season 1 these days. I listen to music. I download girls band cry yesterday. I'm playing it now. I watch live streams. The chess of go. Clash royale. Vtubers like neuro sama. I create projects with llms. Currently a simple agent. For example, when I chat directly I receive a message at a time. Now I could let it work autonomously. Like writing every chapter of a textbook. Write code then test then iterate till working and then document.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Lol. So funny. I just skim through chat list and see \"the chat is gonna dying\". Well. If you ask any specific questions I will answer. I do social. I have channels, repos, and sns like Twitter. I broadcast, subscribe/follow, and maybe comment. I seldom send dms. About my life. I get up. I play Duolingo. I play lichess puzzles. I surf algorithms recommendation. I check Twitter following. I have dinner and watch an episode while eating. Frieren season 1 these days. I listen to music. I download girls band cry yesterday. I'm playing it now. I watch live streams. The chess of go. Clash royale. Vtubers like neuro sama. I create projects with llms. Currently a simple agent. For example, when I chat directly I receive a message at a time. Now I could let it work autonomously. Like writing every chapter of a textbook. Write code then test then iterate till working and then document."
    }
   ]
  },
  {
   "id": 4887,
   "type": "message",
   "date": "2026-02-07T19:54:32",
   "date_unixtime": "1770465272",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I want to say, all good things.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I want to say, all good things."
    }
   ]
  },
  {
   "id": 4888,
   "type": "message",
   "date": "2026-02-07T19:57:55",
   "date_unixtime": "1770465475",
   "from": "f",
   "from_id": "user2095978602",
   "text": "The last words of Steve Jobs. All good things will come to an end. The river of life is infinite. I mean the journey of humility, generations after generations. There are lots of people in the internet. I could comment. Maybe I will have a reply. That's it. I only send something if I find it meaningful.",
   "text_entities": [
    {
     "type": "plain",
     "text": "The last words of Steve Jobs. All good things will come to an end. The river of life is infinite. I mean the journey of humility, generations after generations. There are lots of people in the internet. I could comment. Maybe I will have a reply. That's it. I only send something if I find it meaningful."
    }
   ]
  },
  {
   "id": 4895,
   "type": "message",
   "date": "2026-02-07T20:12:42",
   "date_unixtime": "1770466362",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4886,
   "file": "stickers/sticker (6).webp",
   "file_name": "sticker.webp",
   "file_size": 51718,
   "thumbnail": "stickers/sticker (6).webp_thumb.jpg",
   "thumbnail_file_size": 22410,
   "media_type": "sticker",
   "sticker_emoji": "👁",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4896,
   "type": "message",
   "date": "2026-02-07T20:17:15",
   "date_unixtime": "1770466635",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "> see \"the chat is gonna dying\"\nkinda dying*\nIt’s just a feeling. I notice how much we talk day by day",
   "text_entities": [
    {
     "type": "plain",
     "text": "> see \"the chat is gonna dying\"\nkinda dying*\nIt’s just a feeling. I notice how much we talk day by day"
    }
   ]
  },
  {
   "id": 4897,
   "type": "message",
   "date": "2026-02-07T20:19:14",
   "date_unixtime": "1770466754",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4888,
   "text": "Yeah, yeah. And nothing is going to be the same as it is right now",
   "text_entities": [
    {
     "type": "plain",
     "text": "Yeah, yeah. And nothing is going to be the same as it is right now"
    }
   ]
  },
  {
   "id": 4898,
   "type": "message",
   "date": "2026-02-07T20:19:35",
   "date_unixtime": "1770466775",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I got you",
   "text_entities": [
    {
     "type": "plain",
     "text": "I got you"
    }
   ]
  },
  {
   "id": 4899,
   "type": "message",
   "date": "2026-02-07T20:35:23",
   "date_unixtime": "1770467723",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I'm saying it's hard to creating a long lasting relationship online while staying meaningful everyday, not good morning good night, and you don't need to do that. I'm saying for example on Twitter you could chat with anyone anytime so you don't need to rely on anyone and you just comment when it feels natural. Maybe you will see a reply. At the end of the day I see many people share their life by broadcasting. That's very reasonable. Actually I wonder people's life before. For example what have you done today. But now I somewhat don't. As I see through people's tweets, github activities, most people are making small progress. Like a new episode, a new chapter, a new feature on the roadmap. So do I. I agree not every detail matters, like the complete browsing history, the exact time of every move in a chess game, although tools might automatically record that.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm saying it's hard to creating a long lasting relationship online while staying meaningful everyday, not good morning good night, and you don't need to do that. I'm saying for example on Twitter you could chat with anyone anytime so you don't need to rely on anyone and you just comment when it feels natural. Maybe you will see a reply. At the end of the day I see many people share their life by broadcasting. That's very reasonable. Actually I wonder people's life before. For example what have you done today. But now I somewhat don't. As I see through people's tweets, github activities, most people are making small progress. Like a new episode, a new chapter, a new feature on the roadmap. So do I. I agree not every detail matters, like the complete browsing history, the exact time of every move in a chess game, although tools might automatically record that."
    }
   ]
  },
  {
   "id": 4900,
   "type": "message",
   "date": "2026-02-07T20:43:40",
   "date_unixtime": "1770468220",
   "edited": "2026-02-07T20:43:44",
   "edited_unixtime": "1770468224",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Well, now I completely understand why you don't really like to talk",
   "text_entities": [
    {
     "type": "plain",
     "text": "Well, now I completely understand why you don't really like to talk"
    }
   ]
  },
  {
   "id": 4901,
   "type": "message",
   "date": "2026-02-07T20:46:22",
   "date_unixtime": "1770468382",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I'll think about your words",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'll think about your words"
    }
   ]
  },
  {
   "id": 4902,
   "type": "message",
   "date": "2026-02-07T20:46:29",
   "date_unixtime": "1770468389",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (7).webp",
   "file_name": "sticker.webp",
   "file_size": 83856,
   "thumbnail": "stickers/sticker (7).webp_thumb.jpg",
   "thumbnail_file_size": 38646,
   "media_type": "sticker",
   "sticker_emoji": "🫥",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4908,
   "type": "message",
   "date": "2026-02-08T23:01:46",
   "date_unixtime": "1770562906",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "What does ",
    {
     "type": "code",
     "text": "mtf"
    },
    " mean in your \"essentials\"?\nYou practice mindfullness meditation?\nWdym by \"dissociation\", \"second person\"?\n\n(",
    {
     "type": "link",
     "text": "readme.md"
    },
    ")"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "What does "
    },
    {
     "type": "code",
     "text": "mtf"
    },
    {
     "type": "plain",
     "text": " mean in your \"essentials\"?\nYou practice mindfullness meditation?\nWdym by \"dissociation\", \"second person\"?\n\n("
    },
    {
     "type": "link",
     "text": "readme.md"
    },
    {
     "type": "plain",
     "text": ")"
    }
   ]
  },
  {
   "id": 4909,
   "type": "message",
   "date": "2026-02-08T23:02:53",
   "date_unixtime": "1770562973",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "> personas\nDo you just add there everybody you contacted with or is there a more specific reason for adding them?",
   "text_entities": [
    {
     "type": "plain",
     "text": "> personas\nDo you just add there everybody you contacted with or is there a more specific reason for adding them?"
    }
   ]
  },
  {
   "id": 4910,
   "type": "message",
   "date": "2026-02-08T23:08:48",
   "date_unixtime": "1770563328",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "files/MONOGATARI Series - etoile et toi.m4a",
   "file_name": "MONOGATARI Series - etoile et toi.m4a",
   "file_size": 6036976,
   "thumbnail": "files/MONOGATARI Series - etoile et toi.m4a_thumb.jpg",
   "thumbnail_file_size": 16710,
   "media_type": "audio_file",
   "performer": "MONOGATARI Series",
   "title": "etoile et toi",
   "mime_type": "audio/mp4",
   "duration_seconds": 354,
   "text": [
    {
     "type": "link",
     "text": "https://music.youtube.com/watch?v=rzXEw5VTtoo"
    }
   ],
   "text_entities": [
    {
     "type": "link",
     "text": "https://music.youtube.com/watch?v=rzXEw5VTtoo"
    }
   ]
  },
  {
   "id": 4911,
   "type": "message",
   "date": "2026-02-08T23:12:23",
   "date_unixtime": "1770563543",
   "edited": "2026-02-09T01:15:11",
   "edited_unixtime": "1770570911",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Do you have a vndb account?\nupd.: nvm, you don’t. I just wanted to check if there were any reviews written by you",
   "text_entities": [
    {
     "type": "plain",
     "text": "Do you have a vndb account?\nupd.: nvm, you don’t. I just wanted to check if there were any reviews written by you"
    }
   ]
  },
  {
   "id": 4912,
   "type": "message",
   "date": "2026-02-08T23:50:52",
   "date_unixtime": "1770565852",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "The more I read your \"river\" the less I understand",
   "text_entities": [
    {
     "type": "plain",
     "text": "The more I read your \"river\" the less I understand"
    }
   ]
  },
  {
   "id": 4913,
   "type": "message",
   "date": "2026-02-09T09:36:13",
   "date_unixtime": "1770600973",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Uh.. It seems you’ve changed a lot since your earliest notes. At times you come across as kind of sweet and social; at other times you start to avoid (?) society. It’s sad to read some parts of your notes. Some of it is impossible to understand - it’s all in Chinese, and translation into other languages works poorly. Still, I’d like to read everything eventually",
   "text_entities": [
    {
     "type": "plain",
     "text": "Uh.. It seems you’ve changed a lot since your earliest notes. At times you come across as kind of sweet and social; at other times you start to avoid (?) society. It’s sad to read some parts of your notes. Some of it is impossible to understand - it’s all in Chinese, and translation into other languages works poorly. Still, I’d like to read everything eventually"
    }
   ]
  },
  {
   "id": 4914,
   "type": "message",
   "date": "2026-02-09T10:24:45",
   "date_unixtime": "1770603885",
   "edited": "2026-02-09T10:30:01",
   "edited_unixtime": "1770604201",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I just felt a sense of déjà vu, and thoughts about where our communication might lead filled my mind",
   "text_entities": [
    {
     "type": "plain",
     "text": "I just felt a sense of déjà vu, and thoughts about where our communication might lead filled my mind"
    }
   ]
  },
  {
   "id": 4915,
   "type": "message",
   "date": "2026-02-09T11:03:03",
   "date_unixtime": "1770606183",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_26@09-02-2026_11-03-03.jpg",
   "photo_file_size": 75783,
   "width": 735,
   "height": 709,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4916,
   "type": "message",
   "date": "2026-02-09T11:08:07",
   "date_unixtime": "1770606487",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Would you like to have telegram premium?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Would you like to have telegram premium?"
    }
   ]
  },
  {
   "id": 4917,
   "type": "message",
   "date": "2026-02-09T12:18:59",
   "date_unixtime": "1770610739",
   "from": "f",
   "from_id": "user2095978602",
   "text": "music is good. i play it while editing the msg. i dont wanna explain every word in my readme. maybe sometimes idk. the world is scattered. personas is my attempt to organize. if i feel natural, i will put someone in. it's not designed for long lasting. i will design an app for that in the future. i dont wanna have telegram premium. i dont think telegram will long live. freedom is the future. matrix will win. mastodon will win.",
   "text_entities": [
    {
     "type": "plain",
     "text": "music is good. i play it while editing the msg. i dont wanna explain every word in my readme. maybe sometimes idk. the world is scattered. personas is my attempt to organize. if i feel natural, i will put someone in. it's not designed for long lasting. i will design an app for that in the future. i dont wanna have telegram premium. i dont think telegram will long live. freedom is the future. matrix will win. mastodon will win."
    }
   ]
  },
  {
   "id": 4918,
   "type": "message",
   "date": "2026-02-09T12:19:11",
   "date_unixtime": "1770610751",
   "from": "f",
   "from_id": "user2095978602",
   "text": "im travelling in xishuangbanna now.",
   "text_entities": [
    {
     "type": "plain",
     "text": "im travelling in xishuangbanna now."
    }
   ]
  },
  {
   "id": 4919,
   "type": "message",
   "date": "2026-02-09T12:21:33",
   "date_unixtime": "1770610893",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4918,
   "text": "I know",
   "text_entities": [
    {
     "type": "plain",
     "text": "I know"
    }
   ]
  },
  {
   "id": 4920,
   "type": "message",
   "date": "2026-02-09T12:21:40",
   "date_unixtime": "1770610900",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/neptune.mp4",
   "file_name": "neptune.mp4",
   "file_size": 79128,
   "media_type": "animation",
   "mime_type": "video/mp4",
   "duration_seconds": 2,
   "width": 320,
   "height": 320,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4921,
   "type": "message",
   "date": "2026-02-09T12:22:03",
   "date_unixtime": "1770610923",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "One day I will know everything about you",
   "text_entities": [
    {
     "type": "plain",
     "text": "One day I will know everything about you"
    }
   ]
  },
  {
   "id": 4922,
   "type": "message",
   "date": "2026-02-09T12:22:22",
   "date_unixtime": "1770610942",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Scared?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Scared?"
    }
   ]
  },
  {
   "id": 4923,
   "type": "message",
   "date": "2026-02-09T12:23:24",
   "date_unixtime": "1770611004",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4917,
   "text": "Yeah and it's French. The \"star\" in French sounds beautiful, just like God, love and many other words",
   "text_entities": [
    {
     "type": "plain",
     "text": "Yeah and it's French. The \"star\" in French sounds beautiful, just like God, love and many other words"
    }
   ]
  },
  {
   "id": 4924,
   "type": "message",
   "date": "2026-02-09T12:24:09",
   "date_unixtime": "1770611049",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Also one of the reason I was learning French",
   "text_entities": [
    {
     "type": "plain",
     "text": "Also one of the reason I was learning French"
    }
   ]
  },
  {
   "id": 4925,
   "type": "message",
   "date": "2026-02-09T12:25:09",
   "date_unixtime": "1770611109",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4917,
   "text": "Upsetting. But kk",
   "text_entities": [
    {
     "type": "plain",
     "text": "Upsetting. But kk"
    }
   ]
  },
  {
   "id": 4926,
   "type": "message",
   "date": "2026-02-09T12:26:10",
   "date_unixtime": "1770611170",
   "edited": "2026-02-09T12:29:56",
   "edited_unixtime": "1770611396",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "And I just woke up, meditate, drank green tea, listened to music, took shower and making breakfast rn",
   "text_entities": [
    {
     "type": "plain",
     "text": "And I just woke up, meditate, drank green tea, listened to music, took shower and making breakfast rn"
    }
   ]
  },
  {
   "id": 4927,
   "type": "message",
   "date": "2026-02-09T12:41:42",
   "date_unixtime": "1770612102",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4918,
   "text": "But for what?",
   "text_entities": [
    {
     "type": "plain",
     "text": "But for what?"
    }
   ]
  },
  {
   "id": 4928,
   "type": "message",
   "date": "2026-02-09T17:45:13",
   "date_unixtime": "1770630313",
   "edited": "2026-02-09T17:45:59",
   "edited_unixtime": "1770630359",
   "from": "f",
   "from_id": "user2095978602",
   "photo": "photos/photo_27@09-02-2026_17-45-13.jpg",
   "photo_file_size": 803185,
   "width": 2560,
   "height": 1920,
   "text": "",
   "text_entities": [],
   "reactions": [
     {
      "type": "emoji",
      "count": 1,
      "emoji": "❤‍🔥",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-09T17:45:59"
       }
      ]
     }
    ]
  },
  {
   "id": 4929,
   "type": "message",
   "date": "2026-02-09T17:45:13",
   "date_unixtime": "1770630313",
   "from": "f",
   "from_id": "user2095978602",
   "photo": "photos/photo_28@09-02-2026_17-45-13.jpg",
   "photo_file_size": 1350601,
   "width": 2560,
   "height": 1920,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4930,
   "type": "message",
   "date": "2026-02-09T17:45:13",
   "date_unixtime": "1770630313",
   "from": "f",
   "from_id": "user2095978602",
   "photo": "photos/photo_29@09-02-2026_17-45-13.jpg",
   "photo_file_size": 1142664,
   "width": 2560,
   "height": 1920,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4931,
   "type": "message",
   "date": "2026-02-09T17:45:41",
   "date_unixtime": "1770630341",
   "from": "f",
   "from_id": "user2095978602",
   "text": "A day in a botanical garden.",
   "text_entities": [
    {
     "type": "plain",
     "text": "A day in a botanical garden."
    }
   ]
  },
  {
   "id": 4932,
   "type": "message",
   "date": "2026-02-09T17:46:02",
   "date_unixtime": "1770630362",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Cute",
   "text_entities": [
    {
     "type": "plain",
     "text": "Cute"
    }
   ]
  },
  {
   "id": 4933,
   "type": "message",
   "date": "2026-02-09T17:46:11",
   "date_unixtime": "1770630371",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4926,
   "text": "Yeah. But they are routine. What else.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Yeah. But they are routine. What else."
    }
   ]
  },
  {
   "id": 4934,
   "type": "message",
   "date": "2026-02-09T17:47:17",
   "date_unixtime": "1770630437",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Nothing else.. I'm in class right now",
   "text_entities": [
    {
     "type": "plain",
     "text": "Nothing else.. I'm in class right now"
    }
   ]
  },
  {
   "id": 4935,
   "type": "message",
   "date": "2026-02-09T17:48:06",
   "date_unixtime": "1770630486",
   "from": "f",
   "from_id": "user2095978602",
   "text": "When will you be free.",
   "text_entities": [
    {
     "type": "plain",
     "text": "When will you be free."
    }
   ]
  },
  {
   "id": 4936,
   "type": "message",
   "date": "2026-02-09T17:48:07",
   "date_unixtime": "1770630487",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Have to sit here for 2-3 hours more",
   "text_entities": [
    {
     "type": "plain",
     "text": "Have to sit here for 2-3 hours more"
    }
   ]
  },
  {
   "id": 4937,
   "type": "message",
   "date": "2026-02-09T17:48:31",
   "date_unixtime": "1770630511",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4935,
   "text": "Around 6 pm",
   "text_entities": [
    {
     "type": "plain",
     "text": "Around 6 pm"
    }
   ]
  },
  {
   "id": 4938,
   "type": "message",
   "date": "2026-02-09T17:48:46",
   "date_unixtime": "1770630526",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Do you do something different than yesterday. Like learning something new, creating something new, consuming something new.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Do you do something different than yesterday. Like learning something new, creating something new, consuming something new."
    }
   ]
  },
  {
   "id": 4939,
   "type": "message",
   "date": "2026-02-09T17:48:54",
   "date_unixtime": "1770630534",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 4937,
   "text": "I mean date.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I mean date."
    }
   ]
  },
  {
   "id": 4940,
   "type": "message",
   "date": "2026-02-09T17:49:07",
   "date_unixtime": "1770630547",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Holidays?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Holidays?"
    }
   ]
  },
  {
   "id": 4941,
   "type": "message",
   "date": "2026-02-09T17:49:18",
   "date_unixtime": "1770630558",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "In June probably",
   "text_entities": [
    {
     "type": "plain",
     "text": "In June probably"
    }
   ]
  },
  {
   "id": 4942,
   "type": "message",
   "date": "2026-02-09T17:50:48",
   "date_unixtime": "1770630648",
   "from": "f",
   "from_id": "user2095978602",
   "text": "No winter holidays?",
   "text_entities": [
    {
     "type": "plain",
     "text": "No winter holidays?"
    }
   ]
  },
  {
   "id": 4943,
   "type": "message",
   "date": "2026-02-09T17:50:53",
   "date_unixtime": "1770630653",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4938,
   "text": "I will answer a bit later",
   "text_entities": [
    {
     "type": "plain",
     "text": "I will answer a bit later"
    }
   ]
  },
  {
   "id": 4944,
   "type": "message",
   "date": "2026-02-09T17:50:58",
   "date_unixtime": "1770630658",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4942,
   "text": "We had them already",
   "text_entities": [
    {
     "type": "plain",
     "text": "We had them already"
    }
   ]
  },
  {
   "id": 4945,
   "type": "message",
   "date": "2026-02-09T17:51:22",
   "date_unixtime": "1770630682",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "18-25 Jan",
   "text_entities": [
    {
     "type": "plain",
     "text": "18-25 Jan"
    }
   ]
  },
  {
   "id": 4946,
   "type": "message",
   "date": "2026-02-09T17:51:30",
   "date_unixtime": "1770630690",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "iirc",
   "text_entities": [
    {
     "type": "plain",
     "text": "iirc"
    }
   ]
  },
  {
   "id": 4947,
   "type": "message",
   "date": "2026-02-09T17:53:25",
   "date_unixtime": "1770630805",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Now the only days off I’ll have are a couple of holidays in February, March, and May",
   "text_entities": [
    {
     "type": "plain",
     "text": "Now the only days off I’ll have are a couple of holidays in February, March, and May"
    }
   ]
  },
  {
   "id": 4948,
   "type": "message",
   "date": "2026-02-09T17:55:28",
   "date_unixtime": "1770630928",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "We had classes until 31 December, then there were some holidays, then exams, then a week of holidays and then, on 26 January classes started again",
   "text_entities": [
    {
     "type": "plain",
     "text": "We had classes until 31 December, then there were some holidays, then exams, then a week of holidays and then, on 26 January classes started again"
    }
   ]
  },
  {
   "id": 4949,
   "type": "message",
   "date": "2026-02-09T17:55:41",
   "date_unixtime": "1770630941",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "That's how it was with my uni",
   "text_entities": [
    {
     "type": "plain",
     "text": "That's how it was with my uni"
    }
   ]
  },
  {
   "id": 4950,
   "type": "message",
   "date": "2026-02-09T17:55:45",
   "date_unixtime": "1770630945",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "And you?",
   "text_entities": [
    {
     "type": "plain",
     "text": "And you?"
    }
   ]
  },
  {
   "id": 4951,
   "type": "message",
   "date": "2026-02-09T18:01:12",
   "date_unixtime": "1770631272",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I wonder.. how good your memory is? What could you say by yorself?",
   "text_entities": [
    {
     "type": "plain",
     "text": "I wonder.. how good your memory is? What could you say by yorself?"
    }
   ]
  },
  {
   "id": 4952,
   "type": "message",
   "date": "2026-02-09T18:14:15",
   "date_unixtime": "1770632055",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Winter holidays... Mine. Late Jan to early March.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Winter holidays... Mine. Late Jan to early March."
    }
   ]
  },
  {
   "id": 4953,
   "type": "message",
   "date": "2026-02-09T18:19:14",
   "date_unixtime": "1770632354",
   "from": "f",
   "from_id": "user2095978602",
   "text": "About myself... I play the chess of go when I'm at primary school. I play it very well. I play scratch and python on computer classes. I love that. At junior high school I receive some books from a friend of my family idk. Some are about programming. I learn web dev. I love that. I read some blogs. And there is the llm age. The first llm I use a lot is mistral le chat. Then I use deepseek a lot. Now I use chatgpt.",
   "text_entities": [
    {
     "type": "plain",
     "text": "About myself... I play the chess of go when I'm at primary school. I play it very well. I play scratch and python on computer classes. I love that. At junior high school I receive some books from a friend of my family idk. Some are about programming. I learn web dev. I love that. I read some blogs. And there is the llm age. The first llm I use a lot is mistral le chat. Then I use deepseek a lot. Now I use chatgpt."
    }
   ]
  },
  {
   "id": 4954,
   "type": "message",
   "date": "2026-02-09T18:20:54",
   "date_unixtime": "1770632454",
   "from": "f",
   "from_id": "user2095978602",
   "forwarded_from": "Hacker News",
   "forwarded_from_id": "channel1020923877",
   "text": [
    {
     "type": "bold",
     "text": "Ask HN: What are you working on? (February 2026)"
    },
    " (Score: 151+ in 14 hours)\n\n",
    {
     "type": "bold",
     "text": "Link:"
    },
    " ",
    {
     "type": "link",
     "text": "https://readhacker.news/c/6Mhpa"
    },
    "\n\nWhat are you working on?  Any new ideas that you're thinking about?"
   ],
   "text_entities": [
    {
     "type": "bold",
     "text": "Ask HN: What are you working on? (February 2026)"
    },
    {
     "type": "plain",
     "text": " (Score: 151+ in 14 hours)\n\n"
    },
    {
     "type": "bold",
     "text": "Link:"
    },
    {
     "type": "plain",
     "text": " "
    },
    {
     "type": "link",
     "text": "https://readhacker.news/c/6Mhpa"
    },
    {
     "type": "plain",
     "text": "\n\nWhat are you working on?  Any new ideas that you're thinking about?"
    }
   ],
   "inline_bot_buttons": [
    [
     {
      "type": "url",
      "text": "472+ Comments",
      "data": "https://news.ycombinator.com/item?id=46937696"
     }
    ]
   ]
  },
  {
   "id": 4959,
   "type": "message",
   "date": "2026-02-09T19:23:17",
   "date_unixtime": "1770636197",
   "edited": "2026-02-09T19:29:40",
   "edited_unixtime": "1770636580",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I do read fiction books (already said I'm reading everything \"Wonderful Everyday\" refers to in the vn). Right now I'm reading \"Flatlandia\" time by time\n\nAs for technical literature, I only read \"Assembly Language for x86 Processors\". I'm on the page 509 right now. Read, do flash cards for Anki about important stuff, do exercises, answer the questions, go further\n\nJust started to read \"The Complete Musashi: The Book of Five Rings and Other Works\" 2 days ago.\n\nI do not really create anything mine yet. Just studying, analyzing and practicing. Today's night I solved exercise from the book and went to sleep\n\nAbout blogs I already said before...\n\nI wanna improve my English grammar and vocabulary and start learning drawing again. Probably will start these days if I will have time for that. But drawing is a hard field for me, seems it requires a lot of practice, drawing figures for hours everyday ... There is too much things I would like to study, and there is not enough time for everything",
   "text_entities": [
    {
     "type": "plain",
     "text": "I do read fiction books (already said I'm reading everything \"Wonderful Everyday\" refers to in the vn). Right now I'm reading \"Flatlandia\" time by time\n\nAs for technical literature, I only read \"Assembly Language for x86 Processors\". I'm on the page 509 right now. Read, do flash cards for Anki about important stuff, do exercises, answer the questions, go further\n\nJust started to read \"The Complete Musashi: The Book of Five Rings and Other Works\" 2 days ago.\n\nI do not really create anything mine yet. Just studying, analyzing and practicing. Today's night I solved exercise from the book and went to sleep\n\nAbout blogs I already said before...\n\nI wanna improve my English grammar and vocabulary and start learning drawing again. Probably will start these days if I will have time for that. But drawing is a hard field for me, seems it requires a lot of practice, drawing figures for hours everyday ... There is too much things I would like to study, and there is not enough time for everything"
    }
   ]
  },
  {
   "id": 4960,
   "type": "message",
   "date": "2026-02-09T19:24:06",
   "date_unixtime": "1770636246",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I like web in terms that you can parse a lot of info, change ui, make very useful scripts and so on. But don't have intention to study it right now",
   "text_entities": [
    {
     "type": "plain",
     "text": "I like web in terms that you can parse a lot of info, change ui, make very useful scripts and so on. But don't have intention to study it right now"
    }
   ]
  },
  {
   "id": 4961,
   "type": "message",
   "date": "2026-02-09T19:24:36",
   "date_unixtime": "1770636276",
   "edited": "2026-02-09T19:25:01",
   "edited_unixtime": "1770636301",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "First, I need to know more about networks itself. All about different protocols, routers, switchers, about ports and so on",
   "text_entities": [
    {
     "type": "plain",
     "text": "First, I need to know more about networks itself. All about different protocols, routers, switchers, about ports and so on"
    }
   ]
  },
  {
   "id": 4962,
   "type": "message",
   "date": "2026-02-09T19:26:07",
   "date_unixtime": "1770636367",
   "edited": "2026-02-09T19:32:34",
   "edited_unixtime": "1770636754",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "llms: I started from ChatGPT, then started using Grok as well and tried ollama (qwen2.5) cuz you don't have to pay for the api. I used DeepSeek just 1-2 times, I don't trust it as I said before",
   "text_entities": [
    {
     "type": "plain",
     "text": "llms: I started from ChatGPT, then started using Grok as well and tried ollama (qwen2.5) cuz you don't have to pay for the api. I used DeepSeek just 1-2 times, I don't trust it as I said before"
    }
   ]
  },
  {
   "id": 4963,
   "type": "message",
   "date": "2026-02-09T19:28:02",
   "date_unixtime": "1770636482",
   "edited": "2026-02-09T20:05:06",
   "edited_unixtime": "1770638706",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I once talked with another chinese girl (1 or 2 years ago) she was so good at drawing ngl, her arts were so sweet",
   "text_entities": [
    {
     "type": "plain",
     "text": "I once talked with another chinese girl (1 or 2 years ago) she was so good at drawing ngl, her arts were so sweet"
    }
   ]
  },
  {
   "id": 4964,
   "type": "message",
   "date": "2026-02-09T19:28:07",
   "date_unixtime": "1770636487",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/IMG_3575.MP4",
   "file_name": "IMG_3575.MP4",
   "file_size": 32170,
   "thumbnail": "video_files/IMG_3575.MP4_thumb.jpg",
   "thumbnail_file_size": 12864,
   "media_type": "animation",
   "mime_type": "video/mp4",
   "width": 640,
   "height": 554,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4965,
   "type": "message",
   "date": "2026-02-09T19:34:23",
   "date_unixtime": "1770636863",
   "edited": "2026-02-09T19:36:14",
   "edited_unixtime": "1770636974",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4953,
   "text": "I actually asked lit. how good you are at memorizing and remembering things (subjectively; not tests)",
   "text_entities": [
    {
     "type": "plain",
     "text": "I actually asked lit. how good you are at memorizing and remembering things (subjectively; not tests)"
    }
   ]
  },
  {
   "id": 4966,
   "type": "message",
   "date": "2026-02-09T20:06:00",
   "date_unixtime": "1770638760",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4952,
   "text": "Long. Lucky you",
   "text_entities": [
    {
     "type": "plain",
     "text": "Long. Lucky you"
    }
   ]
  },
  {
   "id": 4967,
   "type": "message",
   "date": "2026-02-09T20:07:01",
   "date_unixtime": "1770638821",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I'm not joking at all by saying I'm reading your commits everyday btw. I really do every night before going to sleep and sometimes check notes that I haven't read yet",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm not joking at all by saying I'm reading your commits everyday btw. I really do every night before going to sleep and sometimes check notes that I haven't read yet"
    }
   ]
  },
  {
   "id": 4968,
   "type": "message",
   "date": "2026-02-09T20:08:22",
   "date_unixtime": "1770638902",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/video.mp4",
   "file_name": "video.mp4",
   "file_size": 134790,
   "thumbnail": "video_files/video.mp4_thumb.jpg",
   "thumbnail_file_size": 14113,
   "media_type": "animation",
   "mime_type": "video/mp4",
   "duration_seconds": 1,
   "width": 848,
   "height": 712,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4969,
   "type": "message",
   "date": "2026-02-09T20:09:04",
   "date_unixtime": "1770638944",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "(spending time productively)",
   "text_entities": [
    {
     "type": "plain",
     "text": "(spending time productively)"
    }
   ]
  },
  {
   "id": 4970,
   "type": "message",
   "date": "2026-02-10T00:54:49",
   "date_unixtime": "1770656089",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Why did you decide to delete everything?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Why did you decide to delete everything?"
    }
   ]
  },
  {
   "id": 4971,
   "type": "message",
   "date": "2026-02-10T00:56:10",
   "date_unixtime": "1770656170",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "if you want I can just leave",
   "text_entities": [
    {
     "type": "plain",
     "text": "if you want I can just leave"
    }
   ]
  },
  {
   "id": 4972,
   "type": "message",
   "date": "2026-02-10T00:59:53",
   "date_unixtime": "1770656393",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "You can just say it. I can not know if I'm bothering you without hearing anything",
   "text_entities": [
    {
     "type": "plain",
     "text": "You can just say it. I can not know if I'm bothering you without hearing anything"
    }
   ]
  },
  {
   "id": 4973,
   "type": "message",
   "date": "2026-02-10T02:30:58",
   "date_unixtime": "1770661858",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Let me be clear. I really did like you a lot, and I was interested in reading about your life. I didn’t mean anything bad at all. Today I was just joking - maybe the joke went too far. If you don’t like that I read something, I could simply stop; I’ve already said that I value personal space. If communication itself doesn’t suit you, I can also calmly step away. I’m not some fucking crazy stalker who’s going to pursue or blackmail someone. I keep noticing that people hate other people’s attachment or sympathy - apparently I should sometimes keep my mouth shut",
   "text_entities": [
    {
     "type": "plain",
     "text": "Let me be clear. I really did like you a lot, and I was interested in reading about your life. I didn’t mean anything bad at all. Today I was just joking - maybe the joke went too far. If you don’t like that I read something, I could simply stop; I’ve already said that I value personal space. If communication itself doesn’t suit you, I can also calmly step away. I’m not some fucking crazy stalker who’s going to pursue or blackmail someone. I keep noticing that people hate other people’s attachment or sympathy - apparently I should sometimes keep my mouth shut"
    }
   ]
  },
  {
   "id": 4974,
   "type": "message",
   "date": "2026-02-10T03:53:00",
   "date_unixtime": "1770666780",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4970,
   "text": "Wait",
   "text_entities": [
    {
     "type": "plain",
     "text": "Wait"
    }
   ]
  },
  {
   "id": 4975,
   "type": "message",
   "date": "2026-02-10T03:53:16",
   "date_unixtime": "1770666796",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I'm retarted I checked wrong repo omg",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm retarted I checked wrong repo omg"
    }
   ]
  },
  {
   "id": 4976,
   "type": "message",
   "date": "2026-02-10T03:53:20",
   "date_unixtime": "1770666800",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/IMG_6955.MP4",
   "file_name": "IMG_6955.MP4",
   "file_size": 295075,
   "thumbnail": "video_files/IMG_6955.MP4_thumb.jpg",
   "thumbnail_file_size": 12303,
   "media_type": "animation",
   "mime_type": "video/mp4",
   "duration_seconds": 2,
   "width": 592,
   "height": 640,
   "text": "",
   "text_entities": []
  },
  {
   "id": 4977,
   "type": "message",
   "date": "2026-02-10T03:54:50",
   "date_unixtime": "1770666890",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I'm fucking idiot",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm fucking idiot"
    }
   ]
  },
  {
   "id": 4978,
   "type": "message",
   "date": "2026-02-10T03:54:53",
   "date_unixtime": "1770666893",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I'm sorry",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm sorry"
    }
   ]
  },
  {
   "id": 4979,
   "type": "message",
   "date": "2026-02-10T04:04:03",
   "date_unixtime": "1770667443",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I'd like to delete these messages but you use ayugram and will see them anyway",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'd like to delete these messages but you use ayugram and will see them anyway"
    }
   ]
  },
  {
   "id": 4982,
   "type": "message",
   "date": "2026-02-10T12:52:08",
   "date_unixtime": "1770699128",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I see. You read. You draw. Personally idk why read low level stuff like network infra. Yesterday listening to a podcast, maybe Lex Friedman or latent space swyx, I've heard if you drive an f1, you don't need to know how to build an f1. I appreciate mindset of lifelong learning, learning for the learning's sake. But sometimes I see knowledge as a tool. \n\nWhat would you like to do in the future. \n\nFor me, I would like to reduce friction. \nGather relevant information. Remove nonsense.\n\nLike to write a book, to curate an awesome list, and to create a userscript.\n\nLike to create a cross platform flexible music player, rss reader. \n\nMore realistic, I would like to create some browser automations for Twitter. You fetch information. You pass to llms or just simple text embedding to figure out whether it's nonsense, like a regular version release, stock stuff, bitcoins. You summarize if needed. You show the cleaned and normalized information. You apply style, like rendering things as a newspaper. You archive locally.\n\nI'm currently creating a simple ai agent. Because it could accelerate everything. And it's not a dream. \n\nThe first version is really simple. You use browser automations. So you don't need to pay for an api key. I mean progressive enhancement, like you are chatting as before. I give a task. You paste to the webpage and press enter. Btw you add instruction like replying in yaml so you could interpret in a deterministic way. You listen the event stream, which is easy with proven libraries. You parse the yaml and act. Each yaml is a tool, like shell, fs read write, show something to me, continue with a given context. \n\nI already have a proof of concept of writing a textbook. Although it stops halfway, maybe due to network issues, but I think a retry loop could solve. \n\nThe difficulties are:\n\nDesign the human machine interaction. Chatgpt Claude all have decent polished ui. I won't be satisfied with the existing component libraries. Currently I'm using the skeleton without any css styling. I will create my design system. Maybe a combination of duolingo, chesscom, and gmail classic.\n\nDecide how far it could go. 1. Saying what you want clearly doesn't mean it could work effectively. Big companies spend a lot of time on r&d of prompt and context engineering. 2. Solving the problem of llm itself, hallucinations. You integrate a lot of handy deterministic testing tools like linting, language specific tools. 3. Go beyond llms. You question the question itself. You actively speak even if I don't speak to you, like pointing out my fault, giving practical suggestions, and asking are you stuck don't worry if you find me reading a short message for ten minutes. You are an active human partner instead of a passive assistant.\n\nWorkaround quirks. Webpages are fragile and changeable. I've already solved some of them. Some advanced tools like mcp trade complexity for consistency and robustness. I have to manual support each, if the world surrounding are all using modern tools. See the browser analogy. There could hardly exist a new competitor other than chromium and firefox gecko as everyone is using the html standard. The spec is not elegant and preserves a lot of quirks for backward compatibility.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I see. You read. You draw. Personally idk why read low level stuff like network infra. Yesterday listening to a podcast, maybe Lex Friedman or latent space swyx, I've heard if you drive an f1, you don't need to know how to build an f1. I appreciate mindset of lifelong learning, learning for the learning's sake. But sometimes I see knowledge as a tool. \n\nWhat would you like to do in the future. \n\nFor me, I would like to reduce friction. \nGather relevant information. Remove nonsense.\n\nLike to write a book, to curate an awesome list, and to create a userscript.\n\nLike to create a cross platform flexible music player, rss reader. \n\nMore realistic, I would like to create some browser automations for Twitter. You fetch information. You pass to llms or just simple text embedding to figure out whether it's nonsense, like a regular version release, stock stuff, bitcoins. You summarize if needed. You show the cleaned and normalized information. You apply style, like rendering things as a newspaper. You archive locally.\n\nI'm currently creating a simple ai agent. Because it could accelerate everything. And it's not a dream. \n\nThe first version is really simple. You use browser automations. So you don't need to pay for an api key. I mean progressive enhancement, like you are chatting as before. I give a task. You paste to the webpage and press enter. Btw you add instruction like replying in yaml so you could interpret in a deterministic way. You listen the event stream, which is easy with proven libraries. You parse the yaml and act. Each yaml is a tool, like shell, fs read write, show something to me, continue with a given context. \n\nI already have a proof of concept of writing a textbook. Although it stops halfway, maybe due to network issues, but I think a retry loop could solve. \n\nThe difficulties are:\n\nDesign the human machine interaction. Chatgpt Claude all have decent polished ui. I won't be satisfied with the existing component libraries. Currently I'm using the skeleton without any css styling. I will create my design system. Maybe a combination of duolingo, chesscom, and gmail classic.\n\nDecide how far it could go. 1. Saying what you want clearly doesn't mean it could work effectively. Big companies spend a lot of time on r&d of prompt and context engineering. 2. Solving the problem of llm itself, hallucinations. You integrate a lot of handy deterministic testing tools like linting, language specific tools. 3. Go beyond llms. You question the question itself. You actively speak even if I don't speak to you, like pointing out my fault, giving practical suggestions, and asking are you stuck don't worry if you find me reading a short message for ten minutes. You are an active human partner instead of a passive assistant.\n\nWorkaround quirks. Webpages are fragile and changeable. I've already solved some of them. Some advanced tools like mcp trade complexity for consistency and robustness. I have to manual support each, if the world surrounding are all using modern tools. See the browser analogy. There could hardly exist a new competitor other than chromium and firefox gecko as everyone is using the html standard. The spec is not elegant and preserves a lot of quirks for backward compatibility."
    }
   ]
  },
  {
   "id": 4991,
   "type": "message",
   "date": "2026-02-10T13:59:25",
   "date_unixtime": "1770703165",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 4982,
   "text": "> Personally idk why read low level stuff like network infra\nI have a course on building and configuring network infrastructure at university. It can also be useful for personal purposes (for example, configuring your own router; or, say, if I’ve hacked into someone else’s network and need to know how to stay there as inconspicuously as possible). Plus, I just like to understand how things work - their structure. And in some fields, I would like to be an absolute expert; and so I have to master them to achieve the goal\n\nI’m interested in optimization and improvement. I’d rather improve existing programs than create something from scratch. In fact, I sometimes don’t understand why people write projects that already exist and work perfectly. For example, why create your own video/audio player when there’s already an excellent one like mpv? Why write your own shell when ash, bash, and zsh already exist and serve specific needs? It makes sense if you’re writing something because the existing solution is implemented terribly, but otherwise I don’t really see the point. Also, you could just patch existing program (like, instead of making telegram client from scratch, you could paych 64gram and patch tdesktlp sources to add needed functionality).\n\nI’m also interested in writing cheats. Possibly I could maintain packages in Alpine Linux or fix bugs (or move to Chimera Linux and do the same there).\n\nAs for more concrete ideas, I’ve thought about implementing an image optimizer and digging into image formats so I could identify certain patterns for OSINT (I’ve already noticed specific quality parameters in images from certain sns), in order to understand how to achieve maximum file size optim. But I was honestly shocked by how massive the book on media formats is, and in general it seems there aren’t many books on image formats.\n\nI was also interested in creating bots for some sns, particularly TikTok and Twitter, but that’s difficult because you have to analyze how the applications work. I only done a bot for Pinterest after some network inspection with MITM, but it won't work long\n\nI can’t say for sure what I’ll end up doing. Maybe tomorrow I’ll want to write my own drivers, or maybe I’ll decide to make my own visual novel (I’ve thought about that too, but I don’t really want to split the work with anyone. but writing a script, improving drawing skills, and learning to make music is also quite a heavy task). Btw I have some kind of perfectionism (not everywhere). Like, check my pfps - they are all from the author's source, I cropped them all manually, by myself. I checked every pixel to make sure the image is best-looking. I optimized them all with ect and so one. And only then I put them as pfps. If I would want to make a game, I would try to make it perfect\n\nAren't there any problems with llm on your laptop? I mean, laptops usually have integrated videocard and not much of ram.\n\nTo be honest, I don’t fully understand some parts of your drive to remove unnecessary things and to organize and structure everything. This is just my opinion, but some things only need to be kept temporarily; some should be stored in memory rather than in files; some should be compressed into a simpler form; and some information is repeated over and over again - for example, constant messages about the harmfulness of consumer culture literally make me sick, it’s such an overused topic. Sometimes an unjustifiably large amount of time has to be spent on structure and organization. You spend time - but don't get anything from that",
   "text_entities": [
    {
     "type": "plain",
     "text": "> Personally idk why read low level stuff like network infra\nI have a course on building and configuring network infrastructure at university. It can also be useful for personal purposes (for example, configuring your own router; or, say, if I’ve hacked into someone else’s network and need to know how to stay there as inconspicuously as possible). Plus, I just like to understand how things work - their structure. And in some fields, I would like to be an absolute expert; and so I have to master them to achieve the goal\n\nI’m interested in optimization and improvement. I’d rather improve existing programs than create something from scratch. In fact, I sometimes don’t understand why people write projects that already exist and work perfectly. For example, why create your own video/audio player when there’s already an excellent one like mpv? Why write your own shell when ash, bash, and zsh already exist and serve specific needs? It makes sense if you’re writing something because the existing solution is implemented terribly, but otherwise I don’t really see the point. Also, you could just patch existing program (like, instead of making telegram client from scratch, you could paych 64gram and patch tdesktlp sources to add needed functionality).\n\nI’m also interested in writing cheats. Possibly I could maintain packages in Alpine Linux or fix bugs (or move to Chimera Linux and do the same there).\n\nAs for more concrete ideas, I’ve thought about implementing an image optimizer and digging into image formats so I could identify certain patterns for OSINT (I’ve already noticed specific quality parameters in images from certain sns), in order to understand how to achieve maximum file size optim. But I was honestly shocked by how massive the book on media formats is, and in general it seems there aren’t many books on image formats.\n\nI was also interested in creating bots for some sns, particularly TikTok and Twitter, but that’s difficult because you have to analyze how the applications work. I only done a bot for Pinterest after some network inspection with MITM, but it won't work long\n\nI can’t say for sure what I’ll end up doing. Maybe tomorrow I’ll want to write my own drivers, or maybe I’ll decide to make my own visual novel (I’ve thought about that too, but I don’t really want to split the work with anyone. but writing a script, improving drawing skills, and learning to make music is also quite a heavy task). Btw I have some kind of perfectionism (not everywhere). Like, check my pfps - they are all from the author's source, I cropped them all manually, by myself. I checked every pixel to make sure the image is best-looking. I optimized them all with ect and so one. And only then I put them as pfps. If I would want to make a game, I would try to make it perfect\n\nAren't there any problems with llm on your laptop? I mean, laptops usually have integrated videocard and not much of ram.\n\nTo be honest, I don’t fully understand some parts of your drive to remove unnecessary things and to organize and structure everything. This is just my opinion, but some things only need to be kept temporarily; some should be stored in memory rather than in files; some should be compressed into a simpler form; and some information is repeated over and over again - for example, constant messages about the harmfulness of consumer culture literally make me sick, it’s such an overused topic. Sometimes an unjustifiably large amount of time has to be spent on structure and organization. You spend time - but don't get anything from that"
    }
   ]
  },
  {
   "id": 4992,
   "type": "message",
   "date": "2026-02-10T13:59:51",
   "date_unixtime": "1770703191",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I wanna to go to China one day and live and work there",
   "text_entities": [
    {
     "type": "plain",
     "text": "I wanna to go to China one day and live and work there"
    }
   ]
  },
  {
   "id": 4993,
   "type": "message",
   "date": "2026-02-10T14:00:16",
   "date_unixtime": "1770703216",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Though people keep saying to me China and chinese people are bad",
   "text_entities": [
    {
     "type": "plain",
     "text": "Though people keep saying to me China and chinese people are bad"
    }
   ]
  },
  {
   "id": 4994,
   "type": "message",
   "date": "2026-02-10T14:01:03",
   "date_unixtime": "1770703263",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I have a friend that was working there for many years. Just asked him this night what does he think",
   "text_entities": [
    {
     "type": "plain",
     "text": "I have a friend that was working there for many years. Just asked him this night what does he think"
    }
   ]
  },
  {
   "id": 4995,
   "type": "message",
   "date": "2026-02-10T14:02:43",
   "date_unixtime": "1770703363",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "What did he say:\n\nDo you want to work well in China?\nYou need a PhD (Candidate of Sciences) and to know the language.\n\nEverything else is something you might have today and lose tomorrow.\n\nLearn Chinese while you still have the opportunity.\n\nWhether you look at it short-term (5–10 years) or long-term, in both cases the answer is yes.\n\nFor now, it’s still possible to become a “white master” there — there’s a 10–15 year window.\n\nAfter that, their own problems will begin, and the closed nature of nationalism won’t allow it anymore.",
   "text_entities": [
    {
     "type": "plain",
     "text": "What did he say:\n\nDo you want to work well in China?\nYou need a PhD (Candidate of Sciences) and to know the language.\n\nEverything else is something you might have today and lose tomorrow.\n\nLearn Chinese while you still have the opportunity.\n\nWhether you look at it short-term (5–10 years) or long-term, in both cases the answer is yes.\n\nFor now, it’s still possible to become a “white master” there — there’s a 10–15 year window.\n\nAfter that, their own problems will begin, and the closed nature of nationalism won’t allow it anymore."
    }
   ]
  },
  {
   "id": 4996,
   "type": "message",
   "date": "2026-02-10T21:12:08",
   "date_unixtime": "1770729128",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "This week, for my university assignments, I need to create a 3D model of a gripping mechanism for a UAV, a casing model for a mouse jiggler, and complete part of an AI course. This is kinda tiresome",
   "text_entities": [
    {
     "type": "plain",
     "text": "This week, for my university assignments, I need to create a 3D model of a gripping mechanism for a UAV, a casing model for a mouse jiggler, and complete part of an AI course. This is kinda tiresome"
    }
   ]
  },
  {
   "id": 4997,
   "type": "message",
   "date": "2026-02-10T21:12:57",
   "date_unixtime": "1770729177",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I just got home after classes",
   "text_entities": [
    {
     "type": "plain",
     "text": "I just got home after classes"
    }
   ]
  },
  {
   "id": 4998,
   "type": "message",
   "date": "2026-02-10T21:17:56",
   "date_unixtime": "1770729476",
   "edited": "2026-02-10T21:18:13",
   "edited_unixtime": "1770729493",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Besides my main degree program, I’m also studying additive manufacturing and UAV maintenance. I didn’t learn much beyond creating technical drawings, building models, and some UAV-related details, but the courses were good overall, just fairly fast-paced",
   "text_entities": [
    {
     "type": "plain",
     "text": "Besides my main degree program, I’m also studying additive manufacturing and UAV maintenance. I didn’t learn much beyond creating technical drawings, building models, and some UAV-related details, but the courses were good overall, just fairly fast-paced"
    }
   ]
  },
  {
   "id": 4999,
   "type": "message",
   "date": "2026-02-11T02:03:04",
   "date_unixtime": "1770746584",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/oAKfA8F4MGlMX6eIHLQudrgbpEeRwgkg2fjQyA.mp4",
   "file_name": "oAKfA8F4MGlMX6eIHLQudrgbpEeRwgkg2fjQyA.mp4",
   "file_size": 2861306,
   "thumbnail": "video_files/oAKfA8F4MGlMX6eIHLQudrgbpEeRwgkg2fjQyA.mp4_thumb.jpg",
   "thumbnail_file_size": 3777,
   "media_type": "video_file",
   "mime_type": "video/mp4",
   "duration_seconds": 61,
   "width": 576,
   "height": 1024,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5056,
   "type": "message",
   "date": "2026-02-11T14:33:49",
   "date_unixtime": "1770791629",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    {
     "type": "link",
     "text": "https://t.me/durov/470"
    }
   ],
   "text_entities": [
    {
     "type": "link",
     "text": "https://t.me/durov/470"
    }
   ]
  },
  {
   "id": 5057,
   "type": "message",
   "date": "2026-02-11T14:34:42",
   "date_unixtime": "1770791682",
   "edited": "2026-02-11T14:50:33",
   "edited_unixtime": "1770792633",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Yes. They are slowing down media on telegram. I have my own VPN and my friend's VPN so it's not a problem (yet)",
   "text_entities": [
    {
     "type": "plain",
     "text": "Yes. They are slowing down media on telegram. I have my own VPN and my friend's VPN so it's not a problem (yet)"
    }
   ]
  },
  {
   "id": 5058,
   "type": "message",
   "date": "2026-02-11T14:44:12",
   "date_unixtime": "1770792252",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker (3).webm",
   "file_name": "sticker.webm",
   "file_size": 261333,
   "thumbnail": "video_files/sticker (2).webm_thumb.jpg",
   "thumbnail_file_size": 23652,
   "media_type": "sticker",
   "sticker_emoji": "🚿",
   "mime_type": "video/webm",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5059,
   "type": "message",
   "date": "2026-02-11T14:57:01",
   "date_unixtime": "1770793021",
   "from": "f",
   "from_id": "user2095978602",
   "text": "What Pinterest bot are you creating. Network inspection is sometimes fragile. Let's see whether I could solve it with patchright and llms. \n\nI use ollama as a proof of concept. I try a minimal llm that can greet and translate. But it works and the api is clean. I connect easily. I don't use it in practice. \n\nAbout organizing information. It's worth at least. See the two simplest scenarios. 1. I read a blog post. I mean wanna save it, give it tags, and see all of them in the future. 2. I read Twitter daily or weekly. Some people post both meaningful insights and nonsense. I can use an llm to, for example, remove news about stock and version releases and separate things. Life stuff like meals and parenting. Tech stuff like show hn. 3. I have to control data locally. Twitter is not free and designed for long lasting. \n\nMpv and vlc suck. They work. They support. They are cross platform. But they don't have a good ux. And it's hard to customize, for example how could I change the accent color, the font, etc. On vscode or chromium you could. I use them to play films. I don't use them to play music. \n\nIdk about getting into china. Foreigners exist in big cities. They often have a way better life than most people. But it depends. Europeans could live in china easily. Africans might not. For you, if you have friends with similar status, maybe you could follow their path. Ok. I read further. You have a friend. But idk about you. About your status, your strength, etc. I mean, things are hard, whether phd or language learning. Few Chinese have phd. And in recent years there aren't many jobs.",
   "text_entities": [
    {
     "type": "plain",
     "text": "What Pinterest bot are you creating. Network inspection is sometimes fragile. Let's see whether I could solve it with patchright and llms. \n\nI use ollama as a proof of concept. I try a minimal llm that can greet and translate. But it works and the api is clean. I connect easily. I don't use it in practice. \n\nAbout organizing information. It's worth at least. See the two simplest scenarios. 1. I read a blog post. I mean wanna save it, give it tags, and see all of them in the future. 2. I read Twitter daily or weekly. Some people post both meaningful insights and nonsense. I can use an llm to, for example, remove news about stock and version releases and separate things. Life stuff like meals and parenting. Tech stuff like show hn. 3. I have to control data locally. Twitter is not free and designed for long lasting. \n\nMpv and vlc suck. They work. They support. They are cross platform. But they don't have a good ux. And it's hard to customize, for example how could I change the accent color, the font, etc. On vscode or chromium you could. I use them to play films. I don't use them to play music. \n\nIdk about getting into china. Foreigners exist in big cities. They often have a way better life than most people. But it depends. Europeans could live in china easily. Africans might not. For you, if you have friends with similar status, maybe you could follow their path. Ok. I read further. You have a friend. But idk about you. About your status, your strength, etc. I mean, things are hard, whether phd or language learning. Few Chinese have phd. And in recent years there aren't many jobs."
    }
   ]
  },
  {
   "id": 5060,
   "type": "message",
   "date": "2026-02-11T14:58:25",
   "date_unixtime": "1770793105",
   "from": "f",
   "from_id": "user2095978602",
   "photo": "photos/photo_30@11-02-2026_14-58-25.jpg",
   "photo_file_size": 185146,
   "width": 1080,
   "height": 2340,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5061,
   "type": "message",
   "date": "2026-02-11T15:09:53",
   "date_unixtime": "1770793793",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5060,
   "text": "Nice, especially the ending part. I used to like Naruto and \"Rhapsody of Youth\" original opening but didn't watch the whole TV show. Only read the whole manga in 3 days",
   "text_entities": [
    {
     "type": "plain",
     "text": "Nice, especially the ending part. I used to like Naruto and \"Rhapsody of Youth\" original opening but didn't watch the whole TV show. Only read the whole manga in 3 days"
    }
   ]
  },
  {
   "id": 5062,
   "type": "message",
   "date": "2026-02-11T15:10:09",
   "date_unixtime": "1770793809",
   "edited": "2026-02-11T15:10:16",
   "edited_unixtime": "1770793816",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "via_bot": "@murglar_bot",
   "file": "files/Cadance - Alice Mare OST - El Paradiso.m4a",
   "file_name": "Cadance - Alice Mare OST - El Paradiso.m4a",
   "file_size": 5372207,
   "thumbnail": "files/Cadance - Alice Mare OST - El Paradiso.m4a_thumb.jpg",
   "thumbnail_file_size": 10043,
   "media_type": "audio_file",
   "performer": "Cadance",
   "title": "Alice Mare OST - El Paradiso",
   "mime_type": "audio/mp4",
   "duration_seconds": 332,
   "text": [
    {
     "type": "link",
     "text": "https://music.youtube.com/watch?v=R1ATV8dfmM8"
    }
   ],
   "text_entities": [
    {
     "type": "link",
     "text": "https://music.youtube.com/watch?v=R1ATV8dfmM8"
    }
   ]
  },
  {
   "id": 5063,
   "type": "message",
   "date": "2026-02-11T15:10:25",
   "date_unixtime": "1770793825",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "What do you think about this Alice Mare's OST?",
   "text_entities": [
    {
     "type": "plain",
     "text": "What do you think about this Alice Mare's OST?"
    }
   ]
  },
  {
   "id": 5064,
   "type": "message",
   "date": "2026-02-11T15:14:00",
   "date_unixtime": "1770794040",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Wait, it's not the one I wanted to send, sorry",
   "text_entities": [
    {
     "type": "plain",
     "text": "Wait, it's not the one I wanted to send, sorry"
    }
   ]
  },
  {
   "id": 5065,
   "type": "message",
   "date": "2026-02-11T15:14:16",
   "date_unixtime": "1770794056",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "files/Alice Mare - Playing With Dolls.mp3",
   "file_name": "Alice Mare - Playing With Dolls.mp3",
   "file_size": 1290870,
   "media_type": "audio_file",
   "performer": "Alice Mare",
   "title": "Playing With Dolls",
   "mime_type": "audio/mpeg",
   "duration_seconds": 80,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5066,
   "type": "message",
   "date": "2026-02-11T15:14:27",
   "date_unixtime": "1770794067",
   "from": "f",
   "from_id": "user2095978602",
   "text": "In physics, without external force an object tend to preserve its motion as before. \n\nFor me, I think it would be good to be born from a developed country.\n\nFrom what I see, some wealthy people get out for better education for children, for better society, for freedom. \n\nSome don't. Even if they could.\n\nFor me, idk what I will do if I get to somewhere like us, uk, de, jp, sg, au, nz. \n\nA better country gives you a better environment to grow. It doesn't guide you. It doesn't define who you are. \n\nMost people just travel. \n\nA friend of mine go to Japan because of family relationship.",
   "text_entities": [
    {
     "type": "plain",
     "text": "In physics, without external force an object tend to preserve its motion as before. \n\nFor me, I think it would be good to be born from a developed country.\n\nFrom what I see, some wealthy people get out for better education for children, for better society, for freedom. \n\nSome don't. Even if they could.\n\nFor me, idk what I will do if I get to somewhere like us, uk, de, jp, sg, au, nz. \n\nA better country gives you a better environment to grow. It doesn't guide you. It doesn't define who you are. \n\nMost people just travel. \n\nA friend of mine go to Japan because of family relationship."
    }
   ]
  },
  {
   "id": 5067,
   "type": "message",
   "date": "2026-02-11T15:26:49",
   "date_unixtime": "1770794809",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "My German friend wants to go to Japan and says it would be a better place for me too. I don’t like Japan because of all the hype around it. I admire Musashi as a great samurai, Kobayashi as a great filmmaker, and Dazai, Akutagawa, and some other classic writers I’ve read. I like many Japanese artists and so on. I know and appreciate their culture. In my case, learning Japanese would be beneficial. But I don’t really want to move to Japan. I don't have any inner intention for that meanwhile I have some intention around China for some reason",
   "text_entities": [
    {
     "type": "plain",
     "text": "My German friend wants to go to Japan and says it would be a better place for me too. I don’t like Japan because of all the hype around it. I admire Musashi as a great samurai, Kobayashi as a great filmmaker, and Dazai, Akutagawa, and some other classic writers I’ve read. I like many Japanese artists and so on. I know and appreciate their culture. In my case, learning Japanese would be beneficial. But I don’t really want to move to Japan. I don't have any inner intention for that meanwhile I have some intention around China for some reason"
    }
   ]
  },
  {
   "id": 5068,
   "type": "message",
   "date": "2026-02-11T15:27:07",
   "date_unixtime": "1770794827",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "He made a joke yesterday",
   "text_entities": [
    {
     "type": "plain",
     "text": "He made a joke yesterday"
    }
   ]
  },
  {
   "id": 5069,
   "type": "message",
   "date": "2026-02-11T15:27:20",
   "date_unixtime": "1770794840",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "«One day we will meet on opposite sides of the trenches — not in Ukraine, but in Taiwan, or on the Korean Peninsula»",
   "text_entities": [
    {
     "type": "plain",
     "text": "«One day we will meet on opposite sides of the trenches — not in Ukraine, but in Taiwan, or on the Korean Peninsula»"
    }
   ]
  },
  {
   "id": 5070,
   "type": "message",
   "date": "2026-02-11T15:27:24",
   "date_unixtime": "1770794844",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/berserk-guts.mp4",
   "file_name": "berserk-guts.mp4",
   "file_size": 130622,
   "media_type": "animation",
   "mime_type": "video/mp4",
   "duration_seconds": 4,
   "width": 232,
   "height": 174,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5071,
   "type": "message",
   "date": "2026-02-11T15:27:31",
   "date_unixtime": "1770794851",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "«Ivan Eisenberg as part of the Chinese army, and I as part of the Japan Self-Defense Forces»",
   "text_entities": [
    {
     "type": "plain",
     "text": "«Ivan Eisenberg as part of the Chinese army, and I as part of the Japan Self-Defense Forces»"
    }
   ]
  },
  {
   "id": 5072,
   "type": "message",
   "date": "2026-02-11T15:56:52",
   "date_unixtime": "1770796612",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "> what bot are you crating\nI wanted to create bots so I wouldn’t have to open sns anymore. They would simply send me posts from my fyp, and I would react to them. The bots would like, repost, or mark a post as watched after my reaction, and ignore, dislike, or hide the posts I don’t like. This may sound stupid, but I wanted to build a system for an ideal fyp that filters out garbage. In some sns the fyp differs between the web and android app for some reason, which is why I was initially thinking about network inspection (or app inspection). For Twitter, I once tried to create a userbot a long time ago and got my account suspended. It probably requires more careful inspection. It might be easy to create a js script for the browser, but I can’t keep it open with internet access on my PC. The automation I want to perform is only for personal use",
   "text_entities": [
    {
     "type": "plain",
     "text": "> what bot are you crating\nI wanted to create bots so I wouldn’t have to open sns anymore. They would simply send me posts from my fyp, and I would react to them. The bots would like, repost, or mark a post as watched after my reaction, and ignore, dislike, or hide the posts I don’t like. This may sound stupid, but I wanted to build a system for an ideal fyp that filters out garbage. In some sns the fyp differs between the web and android app for some reason, which is why I was initially thinking about network inspection (or app inspection). For Twitter, I once tried to create a userbot a long time ago and got my account suspended. It probably requires more careful inspection. It might be easy to create a js script for the browser, but I can’t keep it open with internet access on my PC. The automation I want to perform is only for personal use"
    }
   ]
  },
  {
   "id": 5073,
   "type": "message",
   "date": "2026-02-11T16:08:25",
   "date_unixtime": "1770797305",
   "edited": "2026-02-12T08:07:58",
   "edited_unixtime": "1770854878",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "> mpv, vlc\n\nI hate VLC. Its UI is terrible, and it always performs poorly on my system. I prefer mpv’s UI and the keybinds it provides. I can quickly check all videos and remove unnecessary ones using a script like:\n",
    {
     "type": "pre",
     "text": "for f in $(ls | rg -i '\\.(mp4|webm)$'); do mpv -loop \"$f\"; rm -i \"$f\"; done\n# or \"while read f\" for better lines handle\n# or \"fd/find\" in current dir instead of \"ls | rg\"\n# or whatever",
     "language": "bash"
    },
    "\nmpv runs fast. I can watch part of a video, press q, then press y and hit Enter if I want to delete it - or just press Enter without typing anything if I don’t want to delete. There are probably even better ways to automate this (for example, adding a keybinding to delete the file and just playing them one by one from the shell)\n\nAs for the UI, I don’t know whether there are ways to customize it in mpv. However, people have written clients that run on top of mpv. Someone who wants to could do the same or patch the original mpv.\n\nUsing something like Electron for a media player would make it more customizable, but it would likely perform worse. Adding a browser engine just for the UI is inefficient"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "> mpv, vlc\n\nI hate VLC. Its UI is terrible, and it always performs poorly on my system. I prefer mpv’s UI and the keybinds it provides. I can quickly check all videos and remove unnecessary ones using a script like:\n"
    },
    {
     "type": "pre",
     "text": "for f in $(ls | rg -i '\\.(mp4|webm)$'); do mpv -loop \"$f\"; rm -i \"$f\"; done\n# or \"while read f\" for better lines handle\n# or \"fd/find\" in current dir instead of \"ls | rg\"\n# or whatever",
     "language": "bash"
    },
    {
     "type": "plain",
     "text": "\nmpv runs fast. I can watch part of a video, press q, then press y and hit Enter if I want to delete it - or just press Enter without typing anything if I don’t want to delete. There are probably even better ways to automate this (for example, adding a keybinding to delete the file and just playing them one by one from the shell)\n\nAs for the UI, I don’t know whether there are ways to customize it in mpv. However, people have written clients that run on top of mpv. Someone who wants to could do the same or patch the original mpv.\n\nUsing something like Electron for a media player would make it more customizable, but it would likely perform worse. Adding a browser engine just for the UI is inefficient"
    }
   ]
  },
  {
   "id": 5074,
   "type": "message",
   "date": "2026-02-11T16:44:15",
   "date_unixtime": "1770799455",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I would like to speak with you in a more heartfelt way sometimes. Often it feels like we’re just exchanging facts, although even that is somehow pleasant",
   "text_entities": [
    {
     "type": "plain",
     "text": "I would like to speak with you in a more heartfelt way sometimes. Often it feels like we’re just exchanging facts, although even that is somehow pleasant"
    }
   ]
  },
  {
   "id": 5075,
   "type": "message",
   "date": "2026-02-11T16:49:09",
   "date_unixtime": "1770799749",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker (4).webm",
   "file_name": "sticker.webm",
   "file_size": 98309,
   "thumbnail": "video_files/sticker (3).webm_thumb.jpg",
   "thumbnail_file_size": 6962,
   "media_type": "sticker",
   "sticker_emoji": "😨",
   "mime_type": "video/webm",
   "duration_seconds": 2,
   "width": 512,
   "height": 206,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5076,
   "type": "message",
   "date": "2026-02-11T17:29:51",
   "date_unixtime": "1770802191",
   "edited": "2026-02-11T17:30:13",
   "edited_unixtime": "1770802213",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Btw you could buy a vps and make your vless proxy. Or maybe I could give you mine for free but I will upgrade it only once I get scholarship and I'm not sure if they block connection to my server for you",
   "text_entities": [
    {
     "type": "plain",
     "text": "Btw you could buy a vps and make your vless proxy. Or maybe I could give you mine for free but I will upgrade it only once I get scholarship and I'm not sure if they block connection to my server for you"
    }
   ]
  },
  {
   "id": 5077,
   "type": "message",
   "date": "2026-02-11T17:34:50",
   "date_unixtime": "1770802490",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Saying this because I have seen something about buying vpn in your notes some time ago",
   "text_entities": [
    {
     "type": "plain",
     "text": "Saying this because I have seen something about buying vpn in your notes some time ago"
    }
   ]
  },
  {
   "id": 5078,
   "type": "message",
   "date": "2026-02-12T07:47:39",
   "date_unixtime": "1770853659",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I bought ESP32 and gonna order a module for it. But it's long to wait (2 weeks). Want to read my university's card and write the key to another empty card and add some cute sticker on it",
   "text_entities": [
    {
     "type": "plain",
     "text": "I bought ESP32 and gonna order a module for it. But it's long to wait (2 weeks). Want to read my university's card and write the key to another empty card and add some cute sticker on it"
    }
   ]
  },
  {
   "id": 5079,
   "type": "message",
   "date": "2026-02-12T07:48:04",
   "date_unixtime": "1770853684",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "And maybe the same with intercom key",
   "text_entities": [
    {
     "type": "plain",
     "text": "And maybe the same with intercom key"
    }
   ]
  },
  {
   "id": 5080,
   "type": "message",
   "date": "2026-02-12T07:48:12",
   "date_unixtime": "1770853692",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "And gym key",
   "text_entities": [
    {
     "type": "plain",
     "text": "And gym key"
    }
   ]
  },
  {
   "id": 5081,
   "type": "message",
   "date": "2026-02-12T07:48:23",
   "date_unixtime": "1770853703",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I should start going gym again",
   "text_entities": [
    {
     "type": "plain",
     "text": "I should start going gym again"
    }
   ]
  },
  {
   "id": 5082,
   "type": "message",
   "date": "2026-02-12T07:48:53",
   "date_unixtime": "1770853733",
   "edited": "2026-02-12T07:55:34",
   "edited_unixtime": "1770854134",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Prev semester I had to go there everyday to pass PE course",
   "text_entities": [
    {
     "type": "plain",
     "text": "Prev semester I had to go there everyday to pass PE course"
    }
   ]
  },
  {
   "id": 5083,
   "type": "message",
   "date": "2026-02-12T07:49:02",
   "date_unixtime": "1770853742",
   "edited": "2026-02-12T07:55:56",
   "edited_unixtime": "1770854156",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I were there 53 times prev semester",
   "text_entities": [
    {
     "type": "plain",
     "text": "I were there 53 times prev semester"
    }
   ]
  },
  {
   "id": 5084,
   "type": "message",
   "date": "2026-02-12T07:49:15",
   "date_unixtime": "1770853755",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "This semester I need to go there 26 times",
   "text_entities": [
    {
     "type": "plain",
     "text": "This semester I need to go there 26 times"
    }
   ]
  },
  {
   "id": 5085,
   "type": "message",
   "date": "2026-02-12T07:49:55",
   "date_unixtime": "1770853795",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Still haven't visited it even once this year",
   "text_entities": [
    {
     "type": "plain",
     "text": "Still haven't visited it even once this year"
    }
   ]
  },
  {
   "id": 5086,
   "type": "message",
   "date": "2026-02-12T07:50:40",
   "date_unixtime": "1770853840",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker (5).webm",
   "file_name": "sticker.webm",
   "file_size": 63221,
   "thumbnail": "video_files/sticker (4).webm_thumb.jpg",
   "thumbnail_file_size": 31814,
   "media_type": "sticker",
   "sticker_emoji": "😤",
   "mime_type": "video/webm",
   "duration_seconds": 1,
   "width": 512,
   "height": 460,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5087,
   "type": "message",
   "date": "2026-02-12T07:53:39",
   "date_unixtime": "1770854019",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5078,
   "text": "I hate using bank card to enter the university and hate design of intercom key",
   "text_entities": [
    {
     "type": "plain",
     "text": "I hate using bank card to enter the university and hate design of intercom key"
    }
   ]
  },
  {
   "id": 5088,
   "type": "message",
   "date": "2026-02-12T07:54:18",
   "date_unixtime": "1770854058",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_31@12-02-2026_07-54-18.jpg",
   "photo_file_size": 62218,
   "width": 567,
   "height": 1280,
   "text": "And gym key looks just like this",
   "text_entities": [
    {
     "type": "plain",
     "text": "And gym key looks just like this"
    }
   ]
  },
  {
   "id": 5089,
   "type": "message",
   "date": "2026-02-12T07:56:32",
   "date_unixtime": "1770854192",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Souless plastic",
   "text_entities": [
    {
     "type": "plain",
     "text": "Souless plastic"
    }
   ]
  },
  {
   "id": 5090,
   "type": "message",
   "date": "2026-02-12T07:59:29",
   "date_unixtime": "1770854369",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I'm not sleeping yet cuz was helping my friend to start stable diffusion locally. He had many problems with python environment and pytorch but we finally solved that",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm not sleeping yet cuz was helping my friend to start stable diffusion locally. He had many problems with python environment and pytorch but we finally solved that"
    }
   ]
  },
  {
   "id": 5091,
   "type": "message",
   "date": "2026-02-12T08:00:10",
   "date_unixtime": "1770854410",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_32@12-02-2026_08-00-10.jpg",
   "photo_file_size": 60994,
   "width": 1280,
   "height": 613,
   "text": "Can you suggest anything to use there? I guess you know much more about image generation and models",
   "text_entities": [
    {
     "type": "plain",
     "text": "Can you suggest anything to use there? I guess you know much more about image generation and models"
    }
   ]
  },
  {
   "id": 5144,
   "type": "message",
   "date": "2026-02-12T22:01:03",
   "date_unixtime": "1770904863",
   "edited": "2026-02-12T22:05:58",
   "edited_unixtime": "1770905158",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5088,
   "text": "My apartment key is exactly this. I mean my home, not my hotel. The apartment has about 20 floors. My house key is a traditional iron key.",
   "text_entities": [
    {
     "type": "plain",
     "text": "My apartment key is exactly this. I mean my home, not my hotel. The apartment has about 20 floors. My house key is a traditional iron key."
    }
   ],
   "reactions": [
     {
      "type": "emoji",
      "count": 1,
      "emoji": "👍",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-12T22:05:58"
       }
      ]
     }
    ]
  },
  {
   "id": 5145,
   "type": "message",
   "date": "2026-02-12T22:02:15",
   "date_unixtime": "1770904935",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5091,
   "text": "I've never used sd. I don't have a decent minimum hardware. I tried chatgpt and gemini image gen just out of curiosity.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I've never used sd. I don't have a decent minimum hardware. I tried chatgpt and gemini image gen just out of curiosity."
    }
   ]
  },
  {
   "id": 5146,
   "type": "message",
   "date": "2026-02-12T22:05:26",
   "date_unixtime": "1770905126",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I thought you wouldn't write today",
   "text_entities": [
    {
     "type": "plain",
     "text": "I thought you wouldn't write today"
    }
   ]
  },
  {
   "id": 5147,
   "type": "message",
   "date": "2026-02-12T22:05:42",
   "date_unixtime": "1770905142",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Even no new commits for yesterday",
   "text_entities": [
    {
     "type": "plain",
     "text": "Even no new commits for yesterday"
    }
   ]
  },
  {
   "id": 5148,
   "type": "message",
   "date": "2026-02-12T22:06:36",
   "date_unixtime": "1770905196",
   "edited": "2026-02-12T23:03:01",
   "edited_unixtime": "1770908581",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5067,
   "text": "First idk whether all countries in the world will let you in. I mean passport. And idk your reason. Russia to china does not mean freedom. And it gives children worse education, unless you go into wealthy international schools. The schooltime is long and suicide happens a lot. Idk what will you do there.",
   "text_entities": [
    {
     "type": "plain",
     "text": "First idk whether all countries in the world will let you in. I mean passport. And idk your reason. Russia to china does not mean freedom. And it gives children worse education, unless you go into wealthy international schools. The schooltime is long and suicide happens a lot. Idk what will you do there."
    }
   ],
   "reactions": [
     {
      "type": "custom_emoji",
      "count": 1,
      "document_id": "video_files/sticker (2).webm",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-12T23:03:01"
       }
      ]
     }
    ]
  },
  {
   "id": 5149,
   "type": "message",
   "date": "2026-02-12T22:28:02",
   "date_unixtime": "1770906482",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5072,
   "text": "It's very unclear. \n\nYou write a new frontend or you tweak their frontend. \n\nYou use dom method on web or network inspection on web or send to api directly. \n\nYou only read or you both read and write. \n\nYou want to add information you want. How do you do. Seems you use the source from the different platform.\n\nYou want to remove what you don't want. How do you decide what you don't want. Does the list change. How do you do. Keyword filter? Text embedding? Llms? \n\nWhen do you do that. Using what tech stack. \n\nIt's easy to create a proof of concept like exporting texts on dom or stripping using certain keywords. It's hard to create a mirage.",
   "text_entities": [
    {
     "type": "plain",
     "text": "It's very unclear. \n\nYou write a new frontend or you tweak their frontend. \n\nYou use dom method on web or network inspection on web or send to api directly. \n\nYou only read or you both read and write. \n\nYou want to add information you want. How do you do. Seems you use the source from the different platform.\n\nYou want to remove what you don't want. How do you decide what you don't want. Does the list change. How do you do. Keyword filter? Text embedding? Llms? \n\nWhen do you do that. Using what tech stack. \n\nIt's easy to create a proof of concept like exporting texts on dom or stripping using certain keywords. It's hard to create a mirage."
    }
   ]
  },
  {
   "id": 5150,
   "type": "message",
   "date": "2026-02-12T22:29:07",
   "date_unixtime": "1770906547",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5073,
   "text": "I use vlc. It works for me. And it just works. On phone I play music using metro. The one on fdroid. That's it. \n\nSince I haven't used mpv. I won't comment on this.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I use vlc. It works for me. And it just works. On phone I play music using metro. The one on fdroid. That's it. \n\nSince I haven't used mpv. I won't comment on this."
    }
   ]
  },
  {
   "id": 5151,
   "type": "message",
   "date": "2026-02-12T22:31:13",
   "date_unixtime": "1770906673",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5074,
   "text": "Idk. Idk what heartfelt mean. Warau.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Idk. Idk what heartfelt mean. Warau."
    }
   ]
  },
  {
   "id": 5152,
   "type": "message",
   "date": "2026-02-12T22:32:19",
   "date_unixtime": "1770906739",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5076,
   "text": "I'm pragmatic. Current solution works. And I don't have meaningful things to do with a vps now.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm pragmatic. Current solution works. And I don't have meaningful things to do with a vps now."
    }
   ]
  },
  {
   "id": 5167,
   "type": "message",
   "date": "2026-02-12T23:01:02",
   "date_unixtime": "1770908462",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5152,
   "text": "Kk. But I could still give you mine if you will need in the future",
   "text_entities": [
    {
     "type": "plain",
     "text": "Kk. But I could still give you mine if you will need in the future"
    }
   ]
  },
  {
   "id": 5168,
   "type": "message",
   "date": "2026-02-12T23:02:19",
   "date_unixtime": "1770908539",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5150,
   "text": "I used before and didn't know anything about mpv. Then I knew its ui is minumal and most of the things are keybind and thought \"that shit is for nerds\". After a time I'm using only mpv",
   "text_entities": [
    {
     "type": "plain",
     "text": "I used before and didn't know anything about mpv. Then I knew its ui is minumal and most of the things are keybind and thought \"that shit is for nerds\". After a time I'm using only mpv"
    }
   ]
  },
  {
   "id": 5169,
   "type": "message",
   "date": "2026-02-12T23:04:21",
   "date_unixtime": "1770908661",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5151,
   "text": "Translator suggested that word. Idk. I just don't feel your emotions sometimes, I only know your emotions from your notes. And just would like to hear anything new from you, though we talked about this 2 times already",
   "text_entities": [
    {
     "type": "plain",
     "text": "Translator suggested that word. Idk. I just don't feel your emotions sometimes, I only know your emotions from your notes. And just would like to hear anything new from you, though we talked about this 2 times already"
    }
   ]
  },
  {
   "id": 5170,
   "type": "message",
   "date": "2026-02-12T23:05:20",
   "date_unixtime": "1770908720",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Wtf. You are chatting with me with a translator?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Wtf. You are chatting with me with a translator?"
    }
   ]
  },
  {
   "id": 5171,
   "type": "message",
   "date": "2026-02-12T23:05:41",
   "date_unixtime": "1770908741",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Sometimes. Is that wrong?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Sometimes. Is that wrong?"
    }
   ]
  },
  {
   "id": 5172,
   "type": "message",
   "date": "2026-02-12T23:06:03",
   "date_unixtime": "1770908763",
   "edited": "2026-02-12T23:07:53",
   "edited_unixtime": "1770908873",
   "from": "f",
   "from_id": "user2095978602",
   "text": "That's ok. I also ask questions about the English language sometimes. Although I don't use a translator. I mean you often use abbreviations, unlikely a translator. Idk.",
   "text_entities": [
    {
     "type": "plain",
     "text": "That's ok. I also ask questions about the English language sometimes. Although I don't use a translator. I mean you often use abbreviations, unlikely a translator. Idk."
    }
   ]
  },
  {
   "id": 5173,
   "type": "message",
   "date": "2026-02-12T23:06:32",
   "date_unixtime": "1770908792",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I dunno how to express some russian words in english",
   "text_entities": [
    {
     "type": "plain",
     "text": "I dunno how to express some russian words in english"
    }
   ]
  },
  {
   "id": 5174,
   "type": "message",
   "date": "2026-02-12T23:07:02",
   "date_unixtime": "1770908822",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5170,
   "text": "That reply was incredible fast",
   "text_entities": [
    {
     "type": "plain",
     "text": "That reply was incredible fast"
    }
   ]
  },
  {
   "id": 5175,
   "type": "message",
   "date": "2026-02-12T23:07:08",
   "date_unixtime": "1770908828",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker (1).webm",
   "file_name": "sticker.webm",
   "file_size": 132516,
   "thumbnail": "video_files/sticker (1).webm_thumb.jpg",
   "thumbnail_file_size": 9966,
   "media_type": "sticker",
   "sticker_emoji": "🌟",
   "mime_type": "video/webm",
   "width": 512,
   "height": 287,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5176,
   "type": "message",
   "date": "2026-02-12T23:07:49",
   "date_unixtime": "1770908869",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I was on the bus station and it's too cold outside so I couldn't answer anything",
   "text_entities": [
    {
     "type": "plain",
     "text": "I was on the bus station and it's too cold outside so I couldn't answer anything"
    }
   ]
  },
  {
   "id": 5177,
   "type": "message",
   "date": "2026-02-12T23:08:00",
   "date_unixtime": "1770908880",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Warau.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Warau."
    }
   ]
  },
  {
   "id": 5180,
   "type": "message",
   "date": "2026-02-12T23:09:24",
   "date_unixtime": "1770908964",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5172,
   "text": "I recheck text before sending and can change some words or sentences to more natural ones or make words shorter",
   "text_entities": [
    {
     "type": "plain",
     "text": "I recheck text before sending and can change some words or sentences to more natural ones or make words shorter"
    }
   ]
  },
  {
   "id": 5181,
   "type": "message",
   "date": "2026-02-12T23:10:10",
   "date_unixtime": "1770909010",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Do you ever feel anger or disguise?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Do you ever feel anger or disguise?"
    }
   ]
  },
  {
   "id": 5182,
   "type": "message",
   "date": "2026-02-12T23:19:52",
   "date_unixtime": "1770909592",
   "edited": "2026-02-12T23:21:00",
   "edited_unixtime": "1770909660",
   "from": "f",
   "from_id": "user2095978602",
   "text": "No. \n1. I just feel a little surprise as idk the power of translator and I assume it won't use a lot of jargons and abbreviations.\n2. I'm even more surprised that you recheck before sending... Warau. I assume you mean sometimes.\n3. And it's completely acceptable.\n4. I mean idk what a heartfelt message look like. But I assume there doesn't exist something like that in the world. I just say what I like to say. I won't construct a string satisfying a property called heartfelt. Maybe no human could do that. They just say as they like, and sometimes another human happen to feel it's sincere. lol.\n\nAnd I don't wanna talk about that. \n\nI have already sent some messages. I mean actually they are questions. I will do something next and sleep. I won't stay online here.",
   "text_entities": [
    {
     "type": "plain",
     "text": "No. \n1. I just feel a little surprise as idk the power of translator and I assume it won't use a lot of jargons and abbreviations.\n2. I'm even more surprised that you recheck before sending... Warau. I assume you mean sometimes.\n3. And it's completely acceptable.\n4. I mean idk what a heartfelt message look like. But I assume there doesn't exist something like that in the world. I just say what I like to say. I won't construct a string satisfying a property called heartfelt. Maybe no human could do that. They just say as they like, and sometimes another human happen to feel it's sincere. lol.\n\nAnd I don't wanna talk about that. \n\nI have already sent some messages. I mean actually they are questions. I will do something next and sleep. I won't stay online here."
    }
   ],
   "reactions": [
     {
      "type": "emoji",
      "count": 1,
      "emoji": "👍",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-12T23:21:00"
       }
      ]
     }
    ]
  },
  {
   "id": 5183,
   "type": "message",
   "date": "2026-02-12T23:22:07",
   "date_unixtime": "1770909727",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Bonne nuit to you in advance",
   "text_entities": [
    {
     "type": "plain",
     "text": "Bonne nuit to you in advance"
    }
   ]
  },
  {
   "id": 5184,
   "type": "message",
   "date": "2026-02-12T23:31:28",
   "date_unixtime": "1770910288",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5149,
   "text": "I need both read and write. And I need a stable way of doing everything. Isn't app inspection the best for that? I'm not a web developer, so I don't know much but something makes me feel it's harder to inspect packets made by browser and it could change anytime, meanwhile old mobile apps would still work fine with all the logic inside\n\nNo. I just want to make a bridge and send posts from my fyp from twitter/insta/tiktok etc to telegram chat, see posts (I didn't decide how often yet) and somehow react to them, everything else is related to algorithms of sns themselves. They inspect how long are you looking on the post, did you press like, did you pess repost, did you write a comment and so on. I would see a post from twitter, I would decide if I want to mark it as seen (and how long; if there is implemented smth like this), as liked, reposted or whatever, same with other sns. I didn't want to filter anything out or use llms, but could use ai for content chechking in the future\n\nI admin some channels and would like to receive good and fresh content to post there. Algorithms suck. Tiktok can show you something useless over and over again just because you was watching same-themed video for \"too long\"",
   "text_entities": [
    {
     "type": "plain",
     "text": "I need both read and write. And I need a stable way of doing everything. Isn't app inspection the best for that? I'm not a web developer, so I don't know much but something makes me feel it's harder to inspect packets made by browser and it could change anytime, meanwhile old mobile apps would still work fine with all the logic inside\n\nNo. I just want to make a bridge and send posts from my fyp from twitter/insta/tiktok etc to telegram chat, see posts (I didn't decide how often yet) and somehow react to them, everything else is related to algorithms of sns themselves. They inspect how long are you looking on the post, did you press like, did you pess repost, did you write a comment and so on. I would see a post from twitter, I would decide if I want to mark it as seen (and how long; if there is implemented smth like this), as liked, reposted or whatever, same with other sns. I didn't want to filter anything out or use llms, but could use ai for content chechking in the future\n\nI admin some channels and would like to receive good and fresh content to post there. Algorithms suck. Tiktok can show you something useless over and over again just because you was watching same-themed video for \"too long\""
    }
   ]
  },
  {
   "id": 5185,
   "type": "message",
   "date": "2026-02-12T23:34:36",
   "date_unixtime": "1770910476",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "This \"warau\" is kinda cute",
   "text_entities": [
    {
     "type": "plain",
     "text": "This \"warau\" is kinda cute"
    }
   ]
  },
  {
   "id": 5186,
   "type": "message",
   "date": "2026-02-12T23:34:58",
   "date_unixtime": "1770910498",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/IMG_3575.MP4",
   "file_name": "IMG_3575.MP4",
   "file_size": 32170,
   "thumbnail": "video_files/IMG_3575.MP4_thumb.jpg",
   "thumbnail_file_size": 12864,
   "media_type": "animation",
   "mime_type": "video/mp4",
   "width": 640,
   "height": 554,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5187,
   "type": "message",
   "date": "2026-02-12T23:55:45",
   "date_unixtime": "1770911745",
   "edited": "2026-02-13T00:13:18",
   "edited_unixtime": "1770912798",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5148,
   "text": "Suicides happen at your school too?\n\nIk that China doesn't mean freedom, but I think it's still freer than Russia. Restrictions in Russia have been increasing in recent years. They wanna block everything.\n\nI haven’t actually verified whether I can legally live and work in China yet. However, Russia and China maintain good diplomatic and economic relations, so I assume that relocating there should be feasible in principle. And.. it is still a long-term plan. I need to finish university first and gain some relevant work experience before seriously considering such a move. I can explain some of my intentions for choosing China, but as my friend said, it's \"something that you might have today and lose tomorrow\".\n\nOther countries aren't that free as you might think either. All this \"safety for children\" stuff and checking your ID/biometric data on sns. My German friend can't pirate anything and is afraid of doing it. It's a very common practice for neighbors to report you if they suspect you're doing something against the law",
   "text_entities": [
    {
     "type": "plain",
     "text": "Suicides happen at your school too?\n\nIk that China doesn't mean freedom, but I think it's still freer than Russia. Restrictions in Russia have been increasing in recent years. They wanna block everything.\n\nI haven’t actually verified whether I can legally live and work in China yet. However, Russia and China maintain good diplomatic and economic relations, so I assume that relocating there should be feasible in principle. And.. it is still a long-term plan. I need to finish university first and gain some relevant work experience before seriously considering such a move. I can explain some of my intentions for choosing China, but as my friend said, it's \"something that you might have today and lose tomorrow\".\n\nOther countries aren't that free as you might think either. All this \"safety for children\" stuff and checking your ID/biometric data on sns. My German friend can't pirate anything and is afraid of doing it. It's a very common practice for neighbors to report you if they suspect you're doing something against the law"
    }
   ]
  },
  {
   "id": 5188,
   "type": "message",
   "date": "2026-02-12T23:59:07",
   "date_unixtime": "1770911947",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5187,
   "text": "I should consider everything properly myself. But I really don't want to stay in Russia",
   "text_entities": [
    {
     "type": "plain",
     "text": "I should consider everything properly myself. But I really don't want to stay in Russia"
    }
   ]
  },
  {
   "id": 5189,
   "type": "message",
   "date": "2026-02-13T00:04:14",
   "date_unixtime": "1770912254",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I have a Chinese moot that left China. Ik he hates China and Chinese people but haven't heard anything from him about the reasons",
   "text_entities": [
    {
     "type": "plain",
     "text": "I have a Chinese moot that left China. Ik he hates China and Chinese people but haven't heard anything from him about the reasons"
    }
   ]
  },
  {
   "id": 5190,
   "type": "message",
   "date": "2026-02-13T00:27:54",
   "date_unixtime": "1770913674",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5148,
   "text": "Marry you maybe",
   "text_entities": [
    {
     "type": "plain",
     "text": "Marry you maybe"
    }
   ]
  },
  {
   "id": 5191,
   "type": "message",
   "date": "2026-02-13T00:27:57",
   "date_unixtime": "1770913677",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker (6).webm",
   "file_name": "sticker.webm",
   "file_size": 150936,
   "thumbnail": "video_files/sticker (5).webm_thumb.jpg",
   "thumbnail_file_size": 12588,
   "media_type": "sticker",
   "sticker_emoji": "🌟",
   "mime_type": "video/webm",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5192,
   "type": "message",
   "date": "2026-02-13T04:42:50",
   "date_unixtime": "1770928970",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "files/Toby-Fox-Home--Music-Box-FG0LW5.mp3",
   "file_name": "Toby-Fox-Home--Music-Box-FG0LW5.mp3",
   "file_size": 4958728,
   "thumbnail": "files/Toby-Fox-Home--Music-Box-FG0LW5.mp3_thumb.jpg",
   "thumbnail_file_size": 4386,
   "media_type": "audio_file",
   "performer": "Toby Fox",
   "title": "Home (Music Box)",
   "mime_type": "audio/mpeg",
   "duration_seconds": 122,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5193,
   "type": "message",
   "date": "2026-02-13T04:43:13",
   "date_unixtime": "1770928993",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (8).webp",
   "file_name": "sticker.webp",
   "file_size": 10242,
   "thumbnail": "stickers/sticker (8).webp_thumb.jpg",
   "thumbnail_file_size": 5942,
   "media_type": "sticker",
   "sticker_emoji": "🌟",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5194,
   "type": "message",
   "date": "2026-02-13T04:43:36",
   "date_unixtime": "1770929016",
   "edited": "2026-02-13T04:47:04",
   "edited_unixtime": "1770929224",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I remember listening to it for an hour and petting my cat the whole time",
   "text_entities": [
    {
     "type": "plain",
     "text": "I remember listening to it for an hour and petting my cat the whole time"
    }
   ]
  },
  {
   "id": 5195,
   "type": "message",
   "date": "2026-02-13T04:46:12",
   "date_unixtime": "1770929172",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_33@13-02-2026_04-46-12.jpg",
   "photo_file_size": 134150,
   "width": 960,
   "height": 1280,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5196,
   "type": "message",
   "date": "2026-02-13T04:46:12",
   "date_unixtime": "1770929172",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_34@13-02-2026_04-46-12.jpg",
   "photo_file_size": 152636,
   "width": 960,
   "height": 1280,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5197,
   "type": "message",
   "date": "2026-02-13T12:57:44",
   "date_unixtime": "1770958664",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "I won't talk about relocation. I don't wanna stay in a field idk. \n\nIn geography, population migrate due to various reasons. One is to a more developed place. \n\nChina is not somewhere really developed. If you can, you could go to us, ca, au, nz, uk, de, jp, sg. As many Chinese go there. \n\nThe market is large. The workforce is cheap. The labor law is nothing. The ads are often dirty and low end. China is a good place if you were a businessman, a gov member, or an exploiter in general. \n\nThe problem of education. ",
    {
     "type": "link",
     "text": "https://www.zhihu.com/topic/19933533"
    },
    "\n\nStability is sacred. Human rights are nothing. \n\nAbout the bridging app. I think it's not very hard. I will try to create a proof of concept tonight or these days. \n\nYou have a hardcoded Twitter list. A list is an array of profiles. You can categorize people in different lists instead of just one general following list. \n\nYou use patchright, a playwright alternative to workaround browser automation detection. \n\nYou check the dom. It's obviously rendered by react and styled using something called css in js.\n\nYou guess and test the selector. If a precise selector doesn't work,simce it uses dynamic loading (if you load everything on the page the page might oom) and maybe not semantic classes, I will just extract all inner text and use diff. I won't use mutation observator.\n\nYou scroll the page. You scroll slowly. You connect every observation using boring tech. There will be good libraries for that.\n\nYou extract dates using regex. If it's too old... That won't work. Since you can create new reply to a legacy thread. Let's say if you don't find recent dates for a while continuously you stop.\n\nThat's it."
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "I won't talk about relocation. I don't wanna stay in a field idk. \n\nIn geography, population migrate due to various reasons. One is to a more developed place. \n\nChina is not somewhere really developed. If you can, you could go to us, ca, au, nz, uk, de, jp, sg. As many Chinese go there. \n\nThe market is large. The workforce is cheap. The labor law is nothing. The ads are often dirty and low end. China is a good place if you were a businessman, a gov member, or an exploiter in general. \n\nThe problem of education. "
    },
    {
     "type": "link",
     "text": "https://www.zhihu.com/topic/19933533"
    },
    {
     "type": "plain",
     "text": "\n\nStability is sacred. Human rights are nothing. \n\nAbout the bridging app. I think it's not very hard. I will try to create a proof of concept tonight or these days. \n\nYou have a hardcoded Twitter list. A list is an array of profiles. You can categorize people in different lists instead of just one general following list. \n\nYou use patchright, a playwright alternative to workaround browser automation detection. \n\nYou check the dom. It's obviously rendered by react and styled using something called css in js.\n\nYou guess and test the selector. If a precise selector doesn't work,simce it uses dynamic loading (if you load everything on the page the page might oom) and maybe not semantic classes, I will just extract all inner text and use diff. I won't use mutation observator.\n\nYou scroll the page. You scroll slowly. You connect every observation using boring tech. There will be good libraries for that.\n\nYou extract dates using regex. If it's too old... That won't work. Since you can create new reply to a legacy thread. Let's say if you don't find recent dates for a while continuously you stop.\n\nThat's it."
    }
   ]
  },
  {
   "id": 5198,
   "type": "message",
   "date": "2026-02-13T13:12:14",
   "date_unixtime": "1770959534",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I will consider the information from you, my friend and my moot and decide if it is good to relocate there. Yeah, I think we talked enough about this. No need to continue",
   "text_entities": [
    {
     "type": "plain",
     "text": "I will consider the information from you, my friend and my moot and decide if it is good to relocate there. Yeah, I think we talked enough about this. No need to continue"
    }
   ]
  },
  {
   "id": 5199,
   "type": "message",
   "date": "2026-02-13T13:13:23",
   "date_unixtime": "1770959603",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I have to go to school rn. 40-50 mins walking. Maybe I will write something later",
   "text_entities": [
    {
     "type": "plain",
     "text": "I have to go to school rn. 40-50 mins walking. Maybe I will write something later"
    }
   ]
  },
  {
   "id": 5200,
   "type": "message",
   "date": "2026-02-13T14:33:59",
   "date_unixtime": "1770964439",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5197,
   "text": "I can't open the article even with my/yours vpn",
   "text_entities": [
    {
     "type": "plain",
     "text": "I can't open the article even with my/yours vpn"
    }
   ]
  },
  {
   "id": 5217,
   "type": "message",
   "date": "2026-02-13T20:01:33",
   "date_unixtime": "1770984093",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "May I ask?",
   "text_entities": [
    {
     "type": "plain",
     "text": "May I ask?"
    }
   ]
  },
  {
   "id": 5218,
   "type": "message",
   "date": "2026-02-13T20:01:52",
   "date_unixtime": "1770984112",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Is it really common in China for people to be emotionless?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Is it really common in China for people to be emotionless?"
    }
   ]
  },
  {
   "id": 5219,
   "type": "message",
   "date": "2026-02-13T22:19:19",
   "date_unixtime": "1770992359",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_35@13-02-2026_22-19-19.jpg",
   "photo_file_size": 45255,
   "width": 952,
   "height": 365,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5220,
   "type": "message",
   "date": "2026-02-13T22:19:19",
   "date_unixtime": "1770992359",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_36@13-02-2026_22-19-19.jpg",
   "photo_file_size": 58289,
   "width": 1028,
   "height": 387,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5221,
   "type": "message",
   "date": "2026-02-13T22:19:43",
   "date_unixtime": "1770992383",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "That's maybe rude",
   "text_entities": [
    {
     "type": "plain",
     "text": "That's maybe rude"
    }
   ]
  },
  {
   "id": 5222,
   "type": "message",
   "date": "2026-02-13T22:20:25",
   "date_unixtime": "1770992425",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I decided to ask my Russian moot that was working in China about some stuff",
   "text_entities": [
    {
     "type": "plain",
     "text": "I decided to ask my Russian moot that was working in China about some stuff"
    }
   ]
  },
  {
   "id": 5224,
   "type": "message",
   "date": "2026-02-14T00:34:00",
   "date_unixtime": "1771000440",
   "from": "f",
   "from_id": "user2095978602",
   "file": "files/Screenshot from 2026-02-13 23-59-40.png",
   "file_name": "Screenshot from 2026-02-13 23-59-40.png",
   "file_size": 828883,
   "thumbnail": "files/Screenshot from 2026-02-13 23-59-40.png_thumb.jpg",
   "thumbnail_file_size": 15424,
   "mime_type": "image/png",
   "width": 2560,
   "height": 1600,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5226,
   "type": "message",
   "date": "2026-02-14T00:34:33",
   "date_unixtime": "1771000473",
   "from": "f",
   "from_id": "user2095978602",
   "file": "files/Screenshot from 2026-02-14 00-34-06.png",
   "file_name": "Screenshot from 2026-02-14 00-34-06.png",
   "file_size": 302034,
   "thumbnail": "files/Screenshot from 2026-02-14 00-34-06.png_thumb.jpg",
   "thumbnail_file_size": 9702,
   "mime_type": "image/png",
   "width": 2560,
   "height": 1600,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5227,
   "type": "message",
   "date": "2026-02-14T00:34:56",
   "date_unixtime": "1771000496",
   "from": "f",
   "from_id": "user2095978602",
   "file": "files/Screenshot from 2026-02-14 00-34-50.png",
   "file_name": "Screenshot from 2026-02-14 00-34-50.png",
   "file_size": 276994,
   "thumbnail": "files/Screenshot from 2026-02-14 00-34-50.png_thumb.jpg",
   "thumbnail_file_size": 8001,
   "mime_type": "image/png",
   "width": 2560,
   "height": 1600,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5228,
   "type": "message",
   "date": "2026-02-14T00:35:06",
   "date_unixtime": "1771000506",
   "from": "f",
   "from_id": "user2095978602",
   "text": "sleep",
   "text_entities": [
    {
     "type": "plain",
     "text": "sleep"
    }
   ]
  },
  {
   "id": 5229,
   "type": "message",
   "date": "2026-02-14T00:35:23",
   "date_unixtime": "1771000523",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5228,
   "text": "Good night",
   "text_entities": [
    {
     "type": "plain",
     "text": "Good night"
    }
   ]
  },
  {
   "id": 5230,
   "type": "message",
   "date": "2026-02-14T00:36:01",
   "date_unixtime": "1771000561",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/11423265_35b79.gif.mp4",
   "file_name": "11423265_35b79.gif.mp4",
   "file_size": 92733,
   "thumbnail": "video_files/11423265_35b79.gif.mp4_thumb.jpg",
   "thumbnail_file_size": 41443,
   "media_type": "animation",
   "mime_type": "video/mp4",
   "duration_seconds": 1,
   "width": 320,
   "height": 320,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5231,
   "type": "message",
   "date": "2026-02-14T02:09:01",
   "date_unixtime": "1771006141",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5227,
   "text": "That looks pretty nice, I mean editor's theme",
   "text_entities": [
    {
     "type": "plain",
     "text": "That looks pretty nice, I mean editor's theme"
    }
   ]
  },
  {
   "id": 5232,
   "type": "message",
   "date": "2026-02-14T02:09:15",
   "date_unixtime": "1771006155",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Can't believe it's vscode",
   "text_entities": [
    {
     "type": "plain",
     "text": "Can't believe it's vscode"
    }
   ]
  },
  {
   "id": 5233,
   "type": "message",
   "date": "2026-02-14T09:49:17",
   "date_unixtime": "1771033757",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Dracula. One of the most popular themes.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Dracula. One of the most popular themes."
    }
   ]
  },
  {
   "id": 5234,
   "type": "message",
   "date": "2026-02-14T10:07:55",
   "date_unixtime": "1771034875",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5184,
   "text": "I didn't choose to inspect network packages. The dom of Twitter is well designed. \n\nIdk wdym by inspection. Browser devtools network? Something like fiddler? \n\nSeems you wanna have some impact on the algorithms. Like manually deciding whether you see a post and the time you spend on it, after actually seeing the post. That's hard. Idk how are these heartbeats implemented on their backends. \n\nI already make a proof of concept of extracting information using browser automation. Posting is a bit more risky and fragile but it would also work since Twitter has good accessibility compliance.\n\nIf your intention is to change the backend algorithms literally, I won't go on that path, since even with the best algorithms you are gonna receive something you don't wanna see. But if you just want to have the effect, which is what I'm a actually thinking about, I have the idea. In general I can connect to llms for free using structured output workaround on web. I can control the source of input using specific creator lists, a certain tag, etc., without relying fully on the unstable fyp. \n\nActually I have an extension called control panel for Twitter which removes the doom scrolling fyp by default.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I didn't choose to inspect network packages. The dom of Twitter is well designed. \n\nIdk wdym by inspection. Browser devtools network? Something like fiddler? \n\nSeems you wanna have some impact on the algorithms. Like manually deciding whether you see a post and the time you spend on it, after actually seeing the post. That's hard. Idk how are these heartbeats implemented on their backends. \n\nI already make a proof of concept of extracting information using browser automation. Posting is a bit more risky and fragile but it would also work since Twitter has good accessibility compliance.\n\nIf your intention is to change the backend algorithms literally, I won't go on that path, since even with the best algorithms you are gonna receive something you don't wanna see. But if you just want to have the effect, which is what I'm a actually thinking about, I have the idea. In general I can connect to llms for free using structured output workaround on web. I can control the source of input using specific creator lists, a certain tag, etc., without relying fully on the unstable fyp. \n\nActually I have an extension called control panel for Twitter which removes the doom scrolling fyp by default."
    }
   ]
  },
  {
   "id": 5238,
   "type": "message",
   "date": "2026-02-14T12:01:22",
   "date_unixtime": "1771041682",
   "edited": "2026-02-14T13:31:57",
   "edited_unixtime": "1771047117",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5234,
   "text": "> wdym by inspection\nApp inspection?\nApp decompiling, checking its source code\nAbout web I meant checking requests made by browser and recreate in programming language",
   "text_entities": [
    {
     "type": "plain",
     "text": "> wdym by inspection\nApp inspection?\nApp decompiling, checking its source code\nAbout web I meant checking requests made by browser and recreate in programming language"
    }
   ]
  },
  {
   "id": 5239,
   "type": "message",
   "date": "2026-02-14T12:01:51",
   "date_unixtime": "1771041711",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5234,
   "text": "I knoooow",
   "text_entities": [
    {
     "type": "plain",
     "text": "I knoooow"
    }
   ]
  },
  {
   "id": 5240,
   "type": "message",
   "date": "2026-02-14T12:03:00",
   "date_unixtime": "1771041780",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker (7).webm",
   "file_name": "sticker.webm",
   "file_size": 65335,
   "thumbnail": "video_files/sticker (6).webm_thumb.jpg",
   "thumbnail_file_size": 36888,
   "media_type": "sticker",
   "sticker_emoji": "😄",
   "mime_type": "video/webm",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5241,
   "type": "message",
   "date": "2026-02-14T12:09:36",
   "date_unixtime": "1771042176",
   "edited": "2026-02-14T12:10:06",
   "edited_unixtime": "1771042206",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5234,
   "text": "Idk. You can't say until you try. I could try it, see how well it shows posts over time, and then decide whether it was worth my time or if I should drop the idea. You might be right, though. I tried to take absolutely perfect actions for the YouTube algorithm, and its fyp still was fkn trash",
   "text_entities": [
    {
     "type": "plain",
     "text": "Idk. You can't say until you try. I could try it, see how well it shows posts over time, and then decide whether it was worth my time or if I should drop the idea. You might be right, though. I tried to take absolutely perfect actions for the YouTube algorithm, and its fyp still was fkn trash"
    }
   ]
  },
  {
   "id": 5242,
   "type": "service",
   "date": "2026-02-14T12:36:21",
   "date_unixtime": "1771043781",
   "actor": "Ivan Eisenberg",
   "actor_id": "user5546216580",
   "action": "send_star_gift",
   "gift_id": 5170145012310081615,
   "stars": 15,
   "is_limited": false,
   "is_anonymous": false,
   "gift_text": [
    "luv uuu ",
    {
     "type": "custom_emoji",
     "text": "🥴",
     "document_id": "6325519372739676105"
    },
    ""
   ],
   "text": "",
   "text_entities": []
  },
  {
   "id": 5243,
   "type": "message",
   "date": "2026-02-14T12:36:57",
   "date_unixtime": "1771043817",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I'm a certified u enjoyer",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm a certified u enjoyer"
    }
   ]
  },
  {
   "id": 5249,
   "type": "message",
   "date": "2026-02-14T17:59:15",
   "date_unixtime": "1771063155",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Do you wear glasses?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Do you wear glasses?"
    }
   ]
  },
  {
   "id": 5255,
   "type": "message",
   "date": "2026-02-15T01:07:48",
   "date_unixtime": "1771088868",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker (3).webm",
   "file_name": "sticker.webm",
   "file_size": 261333,
   "thumbnail": "video_files/sticker (2).webm_thumb.jpg",
   "thumbnail_file_size": 23652,
   "media_type": "sticker",
   "sticker_emoji": "🚿",
   "mime_type": "video/webm",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5272,
   "type": "message",
   "date": "2026-02-16T01:25:36",
   "date_unixtime": "1771176336",
   "edited": "2026-02-16T03:16:48",
   "edited_unixtime": "1771183008",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Did I confuse you? You don't want to talk anymore? Maybe you are too busy?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Did I confuse you? You don't want to talk anymore? Maybe you are too busy?"
    }
   ]
  },
  {
   "id": 5273,
   "type": "message",
   "date": "2026-02-16T01:25:56",
   "date_unixtime": "1771176356",
   "edited": "2026-02-16T03:17:09",
   "edited_unixtime": "1771183029",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "For now, it looks like you are ghosting me",
   "text_entities": [
    {
     "type": "plain",
     "text": "For now, it looks like you are ghosting me"
    }
   ]
  },
  {
   "id": 5274,
   "type": "message",
   "date": "2026-02-16T01:36:03",
   "date_unixtime": "1771176963",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5242,
   "text": "Honestly, I just wanted to make you smile and feel something nice, but now Idk, it feels like it either makes you uncomfortable or you just dc",
   "text_entities": [
    {
     "type": "plain",
     "text": "Honestly, I just wanted to make you smile and feel something nice, but now Idk, it feels like it either makes you uncomfortable or you just dc"
    }
   ]
  },
  {
   "id": 5275,
   "type": "message",
   "date": "2026-02-16T01:39:35",
   "date_unixtime": "1771177175",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Well, you can leave me on read again if you don’t want to explain anything or continue talking. I’ll understand that correctly and won’t bother anymore",
   "text_entities": [
    {
     "type": "plain",
     "text": "Well, you can leave me on read again if you don’t want to explain anything or continue talking. I’ll understand that correctly and won’t bother anymore"
    }
   ]
  },
  {
   "id": 5276,
   "type": "message",
   "date": "2026-02-16T01:46:59",
   "date_unixtime": "1771177619",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (9).webp",
   "file_name": "sticker.webp",
   "file_size": 35892,
   "thumbnail": "stickers/sticker (9).webp_thumb.jpg",
   "thumbnail_file_size": 18392,
   "media_type": "sticker",
   "sticker_emoji": "😉",
   "mime_type": "image/webp",
   "width": 512,
   "height": 446,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5278,
   "type": "message",
   "date": "2026-02-16T18:53:49",
   "date_unixtime": "1771239229",
   "edited": "2026-02-16T18:54:48",
   "edited_unixtime": "1771239288",
   "from": "f",
   "from_id": "user2095978602",
   "text": "About glasses. I do. \n\nI won't say I'm very busy these days. But it's quite common for me to be quiet. Maybe I'm watching a vid, writing a feature, thinking, or just doing some routine. \n\nI don't ping my contacts everyday. \n\nNew year 💖",
   "text_entities": [
    {
     "type": "plain",
     "text": "About glasses. I do. \n\nI won't say I'm very busy these days. But it's quite common for me to be quiet. Maybe I'm watching a vid, writing a feature, thinking, or just doing some routine. \n\nI don't ping my contacts everyday. \n\nNew year 💖"
    }
   ],
   "reactions": [
     {
      "type": "emoji",
      "count": 1,
      "emoji": "❤‍🔥",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-16T18:54:48"
       }
      ]
     }
    ]
  },
  {
   "id": 5287,
   "type": "message",
   "date": "2026-02-16T18:59:10",
   "date_unixtime": "1771239550",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Chinese New Year starting today?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Chinese New Year starting today?"
    }
   ]
  },
  {
   "id": 5288,
   "type": "message",
   "date": "2026-02-16T18:59:23",
   "date_unixtime": "1771239563",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker.webm",
   "file_name": "sticker.webm",
   "file_size": 126575,
   "thumbnail": "video_files/sticker.webm_thumb.jpg",
   "thumbnail_file_size": 19314,
   "media_type": "sticker",
   "sticker_emoji": "🤔",
   "mime_type": "video/webm",
   "duration_seconds": 1,
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5289,
   "type": "message",
   "date": "2026-02-16T18:59:35",
   "date_unixtime": "1771239575",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I completely forgot about Chinese New Year",
   "text_entities": [
    {
     "type": "plain",
     "text": "I completely forgot about Chinese New Year"
    }
   ]
  },
  {
   "id": 5296,
   "type": "message",
   "date": "2026-02-17T07:31:54",
   "date_unixtime": "1771284714",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Happy Chinese New Year ✨\nWishing you luck, love, and success in everything you do as this new year begins ❤️",
   "text_entities": [
    {
     "type": "plain",
     "text": "Happy Chinese New Year ✨\nWishing you luck, love, and success in everything you do as this new year begins ❤️"
    }
   ]
  },
  {
   "id": 5297,
   "type": "message",
   "date": "2026-02-17T07:31:59",
   "date_unixtime": "1771284719",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker (8).webm",
   "file_name": "sticker.webm",
   "file_size": 27129,
   "thumbnail": "video_files/sticker (7).webm_thumb.jpg",
   "thumbnail_file_size": 11456,
   "media_type": "sticker",
   "sticker_emoji": "😊",
   "mime_type": "video/webm",
   "duration_seconds": 3,
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5298,
   "type": "message",
   "date": "2026-02-17T12:45:15",
   "date_unixtime": "1771303515",
   "edited": "2026-02-17T13:42:01",
   "edited_unixtime": "1771306921",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "> can git run on phone\nOn android you could install termux and just install git there with pkg (apt) and run any git command. If I understand you right",
   "text_entities": [
    {
     "type": "plain",
     "text": "> can git run on phone\nOn android you could install termux and just install git there with pkg (apt) and run any git command. If I understand you right"
    }
   ]
  },
  {
   "id": 5301,
   "type": "message",
   "date": "2026-02-17T14:58:28",
   "date_unixtime": "1771311508",
   "from": "f",
   "from_id": "user2095978602",
   "text": "You don't need to check every commit of mine... \n\nI already know. Thanks anyway. \n\nAlthough installing node and tauri on phone could be tricky.",
   "text_entities": [
    {
     "type": "plain",
     "text": "You don't need to check every commit of mine... \n\nI already know. Thanks anyway. \n\nAlthough installing node and tauri on phone could be tricky."
    }
   ]
  },
  {
   "id": 5302,
   "type": "message",
   "date": "2026-02-17T16:09:55",
   "date_unixtime": "1771315795",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Yeah, I don’t need to check every your commit, but I enjoy doing it. It’s interesting",
   "text_entities": [
    {
     "type": "plain",
     "text": "Yeah, I don’t need to check every your commit, but I enjoy doing it. It’s interesting"
    }
   ]
  },
  {
   "id": 5303,
   "type": "message",
   "date": "2026-02-17T16:15:14",
   "date_unixtime": "1771316114",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "It's the only way I can learn more about you without asking continuously",
   "text_entities": [
    {
     "type": "plain",
     "text": "It's the only way I can learn more about you without asking continuously"
    }
   ]
  },
  {
   "id": 5304,
   "type": "message",
   "date": "2026-02-17T16:16:08",
   "date_unixtime": "1771316168",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (10).webp",
   "file_name": "sticker.webp",
   "file_size": 29360,
   "thumbnail": "stickers/sticker (10).webp_thumb.jpg",
   "thumbnail_file_size": 15180,
   "media_type": "sticker",
   "sticker_emoji": "☺️",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5308,
   "type": "message",
   "date": "2026-02-18T03:14:35",
   "date_unixtime": "1771355675",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "God sent me in your life as your guardian angel",
   "text_entities": [
    {
     "type": "plain",
     "text": "God sent me in your life as your guardian angel"
    }
   ]
  },
  {
   "id": 5309,
   "type": "message",
   "date": "2026-02-18T03:14:42",
   "date_unixtime": "1771355682",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/@SlyPerformer Shondo has such great voice range th.mp4",
   "file_name": "@SlyPerformer Shondo has such great voice range th.mp4",
   "file_size": 54780,
   "thumbnail": "video_files/@SlyPerformer Shondo has such great voice range th.mp4_thumb.jpg",
   "thumbnail_file_size": 9216,
   "media_type": "animation",
   "mime_type": "video/mp4",
   "duration_seconds": 6,
   "width": 164,
   "height": 164,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5310,
   "type": "message",
   "date": "2026-02-18T03:16:50",
   "date_unixtime": "1771355810",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Wish I could share something interesting w/ you but there is nothing new",
   "text_entities": [
    {
     "type": "plain",
     "text": "Wish I could share something interesting w/ you but there is nothing new"
    }
   ]
  },
  {
   "id": 5311,
   "type": "message",
   "date": "2026-02-18T03:17:00",
   "date_unixtime": "1771355820",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I'm just tired as shit",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm just tired as shit"
    }
   ]
  },
  {
   "id": 5312,
   "type": "message",
   "date": "2026-02-18T03:19:24",
   "date_unixtime": "1771355964",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Eh",
   "text_entities": [
    {
     "type": "plain",
     "text": "Eh"
    }
   ]
  },
  {
   "id": 5313,
   "type": "message",
   "date": "2026-02-18T03:19:42",
   "date_unixtime": "1771355982",
   "edited": "2026-02-18T03:36:16",
   "edited_unixtime": "1771356976",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "You have cool photos from your travel and you don't even share them with friends as it seems",
   "text_entities": [
    {
     "type": "plain",
     "text": "You have cool photos from your travel and you don't even share them with friends as it seems"
    }
   ]
  },
  {
   "id": 5314,
   "type": "message",
   "date": "2026-02-18T03:21:32",
   "date_unixtime": "1771356092",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Actually I do think about working in gov structures",
   "text_entities": [
    {
     "type": "plain",
     "text": "Actually I do think about working in gov structures"
    }
   ]
  },
  {
   "id": 5315,
   "type": "message",
   "date": "2026-02-18T03:22:42",
   "date_unixtime": "1771356162",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "But usually, if you work in the gov and have a good position, they won’t let you leave the country",
   "text_entities": [
    {
     "type": "plain",
     "text": "But usually, if you work in the gov and have a good position, they won’t let you leave the country"
    }
   ]
  },
  {
   "id": 5316,
   "type": "message",
   "date": "2026-02-18T03:30:51",
   "date_unixtime": "1771356651",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "You are so quiet",
   "text_entities": [
    {
     "type": "plain",
     "text": "You are so quiet"
    }
   ]
  },
  {
   "id": 5317,
   "type": "message",
   "date": "2026-02-18T03:34:58",
   "date_unixtime": "1771356898",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Maybe from the outside it looks like I’m wasting my time texting you, because you don’t seem interested and you reply rarely and briefly but for some reason, I still like you",
   "text_entities": [
    {
     "type": "plain",
     "text": "Maybe from the outside it looks like I’m wasting my time texting you, because you don’t seem interested and you reply rarely and briefly but for some reason, I still like you"
    }
   ]
  },
  {
   "id": 5318,
   "type": "message",
   "date": "2026-02-18T03:35:38",
   "date_unixtime": "1771356938",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Sorry, I’m just in a reflective mood",
   "text_entities": [
    {
     "type": "plain",
     "text": "Sorry, I’m just in a reflective mood"
    }
   ]
  },
  {
   "id": 5320,
   "type": "message",
   "date": "2026-02-18T18:13:37",
   "date_unixtime": "1771409617",
   "from": "f",
   "from_id": "user2095978602",
   "text": "You are texting at 03 am. \n\nIt's very likely that I'm sleeping. \n\nBut anyway, you can send anything anytime. Telegram is not telephone. You won't disrupt me. Don't worry.\n\nWhen I'm free, maybe I will see.",
   "text_entities": [
    {
     "type": "plain",
     "text": "You are texting at 03 am. \n\nIt's very likely that I'm sleeping. \n\nBut anyway, you can send anything anytime. Telegram is not telephone. You won't disrupt me. Don't worry.\n\nWhen I'm free, maybe I will see."
    }
   ]
  },
  {
   "id": 5321,
   "type": "message",
   "date": "2026-02-18T18:14:41",
   "date_unixtime": "1771409681",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Would you like to create a blog on the onion web. \n\nYou don't need a public IP. Your blog will be alive as your computer is online.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Would you like to create a blog on the onion web. \n\nYou don't need a public IP. Your blog will be alive as your computer is online."
    }
   ]
  },
  {
   "id": 5327,
   "type": "message",
   "date": "2026-02-18T18:33:40",
   "date_unixtime": "1771410820",
   "from": "f",
   "from_id": "user2095978602",
   "file": "video_files/video_2@18-02-2026_18-33-40.mp4",
   "file_size": 21340025,
   "thumbnail": "video_files/video_2@18-02-2026_18-33-40.mp4_thumb.jpg",
   "thumbnail_file_size": 14782,
   "media_type": "video_file",
   "mime_type": "video/mp4",
   "duration_seconds": 19,
   "width": 1772,
   "height": 3840,
   "text": "Weird animation.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Weird animation."
    }
   ]
  },
  {
   "id": 5333,
   "type": "message",
   "date": "2026-02-18T19:25:28",
   "date_unixtime": "1771413928",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5320,
   "text": "I knooow I didn't expect you to answer at that time",
   "text_entities": [
    {
     "type": "plain",
     "text": "I knooow I didn't expect you to answer at that time"
    }
   ]
  },
  {
   "id": 5334,
   "type": "message",
   "date": "2026-02-18T19:25:49",
   "date_unixtime": "1771413949",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I was just lying on the bed like this:",
   "text_entities": [
    {
     "type": "plain",
     "text": "I was just lying on the bed like this:"
    }
   ]
  },
  {
   "id": 5335,
   "type": "message",
   "date": "2026-02-18T19:25:51",
   "date_unixtime": "1771413951",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker.webp",
   "file_name": "sticker.webp",
   "file_size": 18240,
   "thumbnail": "stickers/sticker.webp_thumb.jpg",
   "thumbnail_file_size": 11102,
   "media_type": "sticker",
   "sticker_emoji": "🫥",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5336,
   "type": "message",
   "date": "2026-02-18T19:26:21",
   "date_unixtime": "1771413981",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "And had the mood to write something",
   "text_entities": [
    {
     "type": "plain",
     "text": "And had the mood to write something"
    }
   ]
  },
  {
   "id": 5337,
   "type": "message",
   "date": "2026-02-18T19:26:48",
   "date_unixtime": "1771414008",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5321,
   "text": "Do you think it's something that can be trusted?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Do you think it's something that can be trusted?"
    }
   ]
  },
  {
   "id": 5338,
   "type": "message",
   "date": "2026-02-18T19:26:56",
   "date_unixtime": "1771414016",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I don't know much about onion",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't know much about onion"
    }
   ]
  },
  {
   "id": 5339,
   "type": "message",
   "date": "2026-02-18T19:27:06",
   "date_unixtime": "1771414026",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Do you use Tribler btw?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Do you use Tribler btw?"
    }
   ]
  },
  {
   "id": 5340,
   "type": "message",
   "date": "2026-02-18T19:27:38",
   "date_unixtime": "1771414058",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5327,
   "text": "Hmm",
   "text_entities": [
    {
     "type": "plain",
     "text": "Hmm"
    }
   ]
  },
  {
   "id": 5341,
   "type": "message",
   "date": "2026-02-18T19:31:30",
   "date_unixtime": "1771414290",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I don't have such issues",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't have such issues"
    }
   ]
  },
  {
   "id": 5342,
   "type": "message",
   "date": "2026-02-18T19:31:46",
   "date_unixtime": "1771414306",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/video_3@18-02-2026_19-31-46.mp4",
   "file_size": 8973374,
   "thumbnail": "video_files/video_3@18-02-2026_19-31-46.mp4_thumb.jpg",
   "thumbnail_file_size": 16133,
   "media_type": "video_file",
   "mime_type": "video/mp4",
   "duration_seconds": 19,
   "width": 588,
   "height": 1280,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5343,
   "type": "message",
   "date": "2026-02-18T19:31:47",
   "date_unixtime": "1771414307",
   "edited": "2026-02-18T19:33:20",
   "edited_unixtime": "1771414400",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "But I switched from official telegram to latest ayugram",
   "text_entities": [
    {
     "type": "plain",
     "text": "But I switched from official telegram to latest ayugram"
    }
   ]
  },
  {
   "id": 5344,
   "type": "message",
   "date": "2026-02-18T19:34:30",
   "date_unixtime": "1771414470",
   "edited": "2026-02-18T19:38:03",
   "edited_unixtime": "1771414683",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "When I woke up I have seen a weird message from someone saying something about reporting (me or someone, idk msg just disappeared)",
   "text_entities": [
    {
     "type": "plain",
     "text": "When I woke up I have seen a weird message from someone saying something about reporting (me or someone, idk msg just disappeared)"
    }
   ]
  },
  {
   "id": 5345,
   "type": "message",
   "date": "2026-02-18T19:34:51",
   "date_unixtime": "1771414491",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "And when I tried to open the message it's just disappeared",
   "text_entities": [
    {
     "type": "plain",
     "text": "And when I tried to open the message it's just disappeared"
    }
   ]
  },
  {
   "id": 5346,
   "type": "message",
   "date": "2026-02-18T19:35:04",
   "date_unixtime": "1771414504",
   "edited": "2026-02-18T19:38:34",
   "edited_unixtime": "1771414714",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I decided to install ayugram too and removed official tg right after",
   "text_entities": [
    {
     "type": "plain",
     "text": "I decided to install ayugram too and removed official tg right after"
    }
   ]
  },
  {
   "id": 5347,
   "type": "message",
   "date": "2026-02-18T19:47:01",
   "date_unixtime": "1771415221",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_37@18-02-2026_19-47-01.jpg",
   "photo_file_size": 7014,
   "width": 1080,
   "height": 150,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5348,
   "type": "message",
   "date": "2026-02-18T19:55:16",
   "date_unixtime": "1771415716",
   "from": "f",
   "from_id": "user2095978602",
   "text": "You can try to create a blog on onion. It's fun. I've done the proof of concept today.",
   "text_entities": [
    {
     "type": "plain",
     "text": "You can try to create a blog on onion. It's fun. I've done the proof of concept today."
    }
   ]
  },
  {
   "id": 5349,
   "type": "message",
   "date": "2026-02-18T19:57:14",
   "date_unixtime": "1771415834",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "That's an idea but.. it's probably hard to access and find by others",
   "text_entities": [
    {
     "type": "plain",
     "text": "That's an idea but.. it's probably hard to access and find by others"
    }
   ]
  },
  {
   "id": 5350,
   "type": "message",
   "date": "2026-02-18T19:57:18",
   "date_unixtime": "1771415838",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker.webm",
   "file_name": "sticker.webm",
   "file_size": 126575,
   "thumbnail": "video_files/sticker.webm_thumb.jpg",
   "thumbnail_file_size": 19314,
   "media_type": "sticker",
   "sticker_emoji": "🤔",
   "mime_type": "video/webm",
   "duration_seconds": 1,
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5351,
   "type": "message",
   "date": "2026-02-18T19:57:55",
   "date_unixtime": "1771415875",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "In Russia it's hard to me to connect to Tor sometimes even with bridges",
   "text_entities": [
    {
     "type": "plain",
     "text": "In Russia it's hard to me to connect to Tor sometimes even with bridges"
    }
   ]
  },
  {
   "id": 5352,
   "type": "message",
   "date": "2026-02-18T20:03:13",
   "date_unixtime": "1771416193",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5348,
   "text": "You do post them all on your git? I can look once you push it on evening",
   "text_entities": [
    {
     "type": "plain",
     "text": "You do post them all on your git? I can look once you push it on evening"
    }
   ]
  },
  {
   "id": 5355,
   "type": "message",
   "date": "2026-02-19T03:17:33",
   "date_unixtime": "1771442253",
   "edited": "2026-02-19T03:28:18",
   "edited_unixtime": "1771442898",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Damn, your chat with gpt is so long. Did you achieve your blog working?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Damn, your chat with gpt is so long. Did you achieve your blog working?"
    }
   ]
  },
  {
   "id": 5356,
   "type": "message",
   "date": "2026-02-19T03:17:43",
   "date_unixtime": "1771442263",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I could try to connect btw",
   "text_entities": [
    {
     "type": "plain",
     "text": "I could try to connect btw"
    }
   ]
  },
  {
   "id": 5357,
   "type": "message",
   "date": "2026-02-19T03:18:06",
   "date_unixtime": "1771442286",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I could try to run the same example from GPT actually",
   "text_entities": [
    {
     "type": "plain",
     "text": "I could try to run the same example from GPT actually"
    }
   ]
  },
  {
   "id": 5358,
   "type": "message",
   "date": "2026-02-19T03:20:22",
   "date_unixtime": "1771442422",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "> how to let my tor browser go through clash verge\nIsn't tun mode just enough",
   "text_entities": [
    {
     "type": "plain",
     "text": "> how to let my tor browser go through clash verge\nIsn't tun mode just enough"
    }
   ]
  },
  {
   "id": 5359,
   "type": "message",
   "date": "2026-02-19T03:26:17",
   "date_unixtime": "1771442777",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5339,
   "text": [
    "You dont seem to care about anonymity but anyway\n\n",
    {
     "type": "link",
     "text": "https://tribler.org/anonymity.html"
    }
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "You dont seem to care about anonymity but anyway\n\n"
    },
    {
     "type": "link",
     "text": "https://tribler.org/anonymity.html"
    }
   ]
  },
  {
   "id": 5360,
   "type": "message",
   "date": "2026-02-19T03:26:47",
   "date_unixtime": "1771442807",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Everyone can see what you have downloaded from torrents if they have your IP but you already know that prob",
   "text_entities": [
    {
     "type": "plain",
     "text": "Everyone can see what you have downloaded from torrents if they have your IP but you already know that prob"
    }
   ]
  },
  {
   "id": 5361,
   "type": "message",
   "date": "2026-02-19T03:28:44",
   "date_unixtime": "1771442924",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5357,
   "text": "But tomorrow",
   "text_entities": [
    {
     "type": "plain",
     "text": "But tomorrow"
    }
   ]
  },
  {
   "id": 5362,
   "type": "message",
   "date": "2026-02-19T06:22:29",
   "date_unixtime": "1771453349",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5187,
   "text": "He wanted to play Prototype and some other games and just found out there are many games that are completely banned from Germany. Damn",
   "text_entities": [
    {
     "type": "plain",
     "text": "He wanted to play Prototype and some other games and just found out there are many games that are completely banned from Germany. Damn"
    }
   ]
  },
  {
   "id": 5363,
   "type": "message",
   "date": "2026-02-19T06:22:54",
   "date_unixtime": "1771453374",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Like Resident Evil, Prototype, Mortal Kombat and others",
   "text_entities": [
    {
     "type": "plain",
     "text": "Like Resident Evil, Prototype, Mortal Kombat and others"
    }
   ]
  },
  {
   "id": 5364,
   "type": "message",
   "date": "2026-02-19T06:25:38",
   "date_unixtime": "1771453538",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "GTA and many other games aren't banned but are censored",
   "text_entities": [
    {
     "type": "plain",
     "text": "GTA and many other games aren't banned but are censored"
    }
   ]
  },
  {
   "id": 5365,
   "type": "message",
   "date": "2026-02-19T06:25:46",
   "date_unixtime": "1771453546",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Weird for Germany tbh",
   "text_entities": [
    {
     "type": "plain",
     "text": "Weird for Germany tbh"
    }
   ]
  },
  {
   "id": 5527,
   "type": "message",
   "date": "2026-02-23T00:17:02",
   "date_unixtime": "1771777022",
   "from": "f",
   "from_id": "user2095978602",
   "text": "i could not use tun mode. ive tried to fix but i give up.\n\nnow i use system proxy. i export ports. i config the ports on every apps that ignore system proxy.\n\nabout the poc: i generate a secret and the corresponding public onion address. i run the python server. i publish on tor. (idk how it works, but it works, i just paste the script). the result is i enter on tor browser and it works. (which implies if you could connect to tor that time, you could also view my example site) later my bridge is down (it would take some time to add more bridges and impl auto renewing). and it does not work. even with some config, it would not work reliably. because my computer does not always connect to wifi. i close it when sleeping. i might restart it. it's not a server.\n\ni dont care privacy, because im not wanted. pragmatically, when gov is not doing things aggressively, you dont need to be too afraid. for some people, they use advanced tech. (e.g. programthink, who claims he's inside china while publishing a lot of anti gov blog posts. he even show off like \"why the gov always fail to catch me\", actually the chinese title is more funny. he's now caught, but the police seem to take more than ten years.)\n\neven in china there are people who are afraid of law. i think being caught is better than being afraid. there is an old idiom \"Rather be broken jade than remain whole tile.\". \n\ni think geeks in germany can actually do anything. you can see them in forums.",
   "text_entities": [
    {
     "type": "plain",
     "text": "i could not use tun mode. ive tried to fix but i give up.\n\nnow i use system proxy. i export ports. i config the ports on every apps that ignore system proxy.\n\nabout the poc: i generate a secret and the corresponding public onion address. i run the python server. i publish on tor. (idk how it works, but it works, i just paste the script). the result is i enter on tor browser and it works. (which implies if you could connect to tor that time, you could also view my example site) later my bridge is down (it would take some time to add more bridges and impl auto renewing). and it does not work. even with some config, it would not work reliably. because my computer does not always connect to wifi. i close it when sleeping. i might restart it. it's not a server.\n\ni dont care privacy, because im not wanted. pragmatically, when gov is not doing things aggressively, you dont need to be too afraid. for some people, they use advanced tech. (e.g. programthink, who claims he's inside china while publishing a lot of anti gov blog posts. he even show off like \"why the gov always fail to catch me\", actually the chinese title is more funny. he's now caught, but the police seem to take more than ten years.)\n\neven in china there are people who are afraid of law. i think being caught is better than being afraid. there is an old idiom \"Rather be broken jade than remain whole tile.\". \n\ni think geeks in germany can actually do anything. you can see them in forums."
    }
   ]
  },
  {
   "id": 5532,
   "type": "message",
   "date": "2026-02-23T03:23:57",
   "date_unixtime": "1771788237",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (11).webp",
   "file_name": "sticker.webp",
   "file_size": 25532,
   "thumbnail": "stickers/sticker (11).webp_thumb.jpg",
   "thumbnail_file_size": 14104,
   "media_type": "sticker",
   "sticker_emoji": "😩",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5533,
   "type": "message",
   "date": "2026-02-23T03:24:05",
   "date_unixtime": "1771788245",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "do you have friends?",
   "text_entities": [
    {
     "type": "plain",
     "text": "do you have friends?"
    }
   ]
  },
  {
   "id": 5535,
   "type": "message",
   "date": "2026-02-23T04:27:05",
   "date_unixtime": "1771792025",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Idk wdym by friends. If you mean active human chatbots, I have some. I mean those who behaves like llms, not just passively reply me but also actively talk to me sometimes, with a real human behind the sns acc. I have. \n\nIt's 4 am now. I'm not sleeping because I'm reinstalling Ubuntu. I runned a few llm generated scripts like apt install and apt purge. \n\nMy method is login with usb boot, export home folder as well as some useful folders to hard drive and get things back. \n\nNow it's copying. Maybe it would take an hour, idk.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Idk wdym by friends. If you mean active human chatbots, I have some. I mean those who behaves like llms, not just passively reply me but also actively talk to me sometimes, with a real human behind the sns acc. I have. \n\nIt's 4 am now. I'm not sleeping because I'm reinstalling Ubuntu. I runned a few llm generated scripts like apt install and apt purge. \n\nMy method is login with usb boot, export home folder as well as some useful folders to hard drive and get things back. \n\nNow it's copying. Maybe it would take an hour, idk."
    }
   ]
  },
  {
   "id": 5536,
   "type": "message",
   "date": "2026-02-23T04:27:55",
   "date_unixtime": "1771792075",
   "from": "f",
   "from_id": "user2095978602",
   "text": "That is a simple one line question. Warau.",
   "text_entities": [
    {
     "type": "plain",
     "text": "That is a simple one line question. Warau."
    }
   ]
  },
  {
   "id": 5537,
   "type": "message",
   "date": "2026-02-23T04:28:53",
   "date_unixtime": "1771792133",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I don't get it. You somehow broke your Ubuntu?",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't get it. You somehow broke your Ubuntu?"
    }
   ]
  },
  {
   "id": 5541,
   "type": "message",
   "date": "2026-02-23T04:32:17",
   "date_unixtime": "1771792337",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5535,
   "text": "Weird analogy, tbh. I mean, are there people you consider close, people you have some kind of connection with and regularly keep in touch with?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Weird analogy, tbh. I mean, are there people you consider close, people you have some kind of connection with and regularly keep in touch with?"
    }
   ]
  },
  {
   "id": 5542,
   "type": "message",
   "date": "2026-02-23T04:33:26",
   "date_unixtime": "1771792406",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5537,
   "text": "I think you could just chroot and install missing things or whatever is happend with your distro",
   "text_entities": [
    {
     "type": "plain",
     "text": "I think you could just chroot and install missing things or whatever is happend with your distro"
    }
   ]
  },
  {
   "id": 5543,
   "type": "message",
   "date": "2026-02-23T04:34:07",
   "date_unixtime": "1771792447",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (12).webp",
   "file_name": "sticker.webp",
   "file_size": 30094,
   "thumbnail": "stickers/sticker (12).webp_thumb.jpg",
   "thumbnail_file_size": 16126,
   "media_type": "sticker",
   "sticker_emoji": "🍭",
   "mime_type": "image/webp",
   "width": 418,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5544,
   "type": "message",
   "date": "2026-02-23T05:16:39",
   "date_unixtime": "1771794999",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I'm not gonna say there are people I consider close. So I don't have friends. If I can say friends are people, real humans, who I interact with, not one way, I have some. \n\nI remember you have said something like you are a certified me enjoyer or god send you here with me. I won't say that. I would never say such weird emotional words to anyone.\n\nAbout Ubuntu. I can't boot. My kernel is broken. I couldn't get into the desktop. But anyway, computers are just tools. Since my files are there, it would just take some time and I'm fine. The ux would be almost the same as I use code and chromium most time. And it would be cleaner as I don't install redundant things. I will keep the config minimal and write them down. \n\nAbout two years before when I try to make me, instead of root, the owner of all files on the disk I fail to boot. Then I write down non trivial config. Now it helps.\n\nSeems it keeps running. I didn't expect copying 300gbs to HDD would take that much time. Idk what algorithms does cp use. Bfs or dfs. No log. No time est. Maybe that's good as it follows unix philo...\n\nBtw, do you use x11 or Wayland. I would like to try x11 this time. I few automation I write need x11 to track user and do things without letting user know.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm not gonna say there are people I consider close. So I don't have friends. If I can say friends are people, real humans, who I interact with, not one way, I have some. \n\nI remember you have said something like you are a certified me enjoyer or god send you here with me. I won't say that. I would never say such weird emotional words to anyone.\n\nAbout Ubuntu. I can't boot. My kernel is broken. I couldn't get into the desktop. But anyway, computers are just tools. Since my files are there, it would just take some time and I'm fine. The ux would be almost the same as I use code and chromium most time. And it would be cleaner as I don't install redundant things. I will keep the config minimal and write them down. \n\nAbout two years before when I try to make me, instead of root, the owner of all files on the disk I fail to boot. Then I write down non trivial config. Now it helps.\n\nSeems it keeps running. I didn't expect copying 300gbs to HDD would take that much time. Idk what algorithms does cp use. Bfs or dfs. No log. No time est. Maybe that's good as it follows unix philo...\n\nBtw, do you use x11 or Wayland. I would like to try x11 this time. I few automation I write need x11 to track user and do things without letting user know."
    }
   ]
  },
  {
   "id": 5545,
   "type": "message",
   "date": "2026-02-23T05:19:23",
   "date_unixtime": "1771795163",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "cp -v would print filename on copying",
   "text_entities": [
    {
     "type": "plain",
     "text": "cp -v would print filename on copying"
    }
   ]
  },
  {
   "id": 5546,
   "type": "message",
   "date": "2026-02-23T05:20:01",
   "date_unixtime": "1771795201",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "but time is only in smth like rsync afaik",
   "text_entities": [
    {
     "type": "plain",
     "text": "but time is only in smth like rsync afaik"
    }
   ]
  },
  {
   "id": 5547,
   "type": "message",
   "date": "2026-02-23T05:22:03",
   "date_unixtime": "1771795323",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5544,
   "text": "I don't change much on the default system. So it's  Wayland. I don't really use anything that requires x11",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't change much on the default system. So it's  Wayland. I don't really use anything that requires x11"
    }
   ]
  },
  {
   "id": 5548,
   "type": "message",
   "date": "2026-02-23T05:23:37",
   "date_unixtime": "1771795417",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Like you wanna create a script. You wanna open a browser and do some automation and you don't wanna let user know as if there is no browser running. \n\nOn Wayland even auto minimize is not feasible.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Like you wanna create a script. You wanna open a browser and do some automation and you don't wanna let user know as if there is no browser running. \n\nOn Wayland even auto minimize is not feasible."
    }
   ]
  },
  {
   "id": 5549,
   "type": "message",
   "date": "2026-02-23T05:25:03",
   "date_unixtime": "1771795503",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I have no knowledge about automation. I just used xdotools once in my life and never anything else",
   "text_entities": [
    {
     "type": "plain",
     "text": "I have no knowledge about automation. I just used xdotools once in my life and never anything else"
    }
   ]
  },
  {
   "id": 5550,
   "type": "message",
   "date": "2026-02-23T05:26:02",
   "date_unixtime": "1771795562",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5544,
   "text": "Even to a loved one?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Even to a loved one?"
    }
   ]
  },
  {
   "id": 5551,
   "type": "message",
   "date": "2026-02-23T05:29:41",
   "date_unixtime": "1771795781",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I'm expressing my feelings when I say things like that. For example, when I said I was a “you enjoyer,” I genuinely felt that way. I was enjoying every part of your personality (that I could access through your repo at least)",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm expressing my feelings when I say things like that. For example, when I said I was a “you enjoyer,” I genuinely felt that way. I was enjoying every part of your personality (that I could access through your repo at least)"
    }
   ]
  },
  {
   "id": 5552,
   "type": "message",
   "date": "2026-02-23T05:30:07",
   "date_unixtime": "1771795807",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Idc if this sounds stupid",
   "text_entities": [
    {
     "type": "plain",
     "text": "Idc if this sounds stupid"
    }
   ]
  },
  {
   "id": 5553,
   "type": "message",
   "date": "2026-02-23T05:40:08",
   "date_unixtime": "1771796408",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "And the angel thing was a joke. There’s a joke that a person isn’t a “stalker,” but just a “guardian angel watching over them,” and I played on that joke in the context of constantly reading your blog",
   "text_entities": [
    {
     "type": "plain",
     "text": "And the angel thing was a joke. There’s a joke that a person isn’t a “stalker,” but just a “guardian angel watching over them,” and I played on that joke in the context of constantly reading your blog"
    }
   ]
  },
  {
   "id": 5554,
   "type": "message",
   "date": "2026-02-23T05:46:20",
   "date_unixtime": "1771796780",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Don't worry, I will not say anything like that again",
   "text_entities": [
    {
     "type": "plain",
     "text": "Don't worry, I will not say anything like that again"
    }
   ]
  },
  {
   "id": 5557,
   "type": "message",
   "date": "2026-02-23T05:50:49",
   "date_unixtime": "1771797049",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5554,
   "text": "Well, what I actually feel is the emotional messages are funny. \n\nYou imply sorry by saying won't do it again, just as before, when you guess I'm irritated.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Well, what I actually feel is the emotional messages are funny. \n\nYou imply sorry by saying won't do it again, just as before, when you guess I'm irritated."
    }
   ]
  },
  {
   "id": 5558,
   "type": "message",
   "date": "2026-02-23T05:52:57",
   "date_unixtime": "1771797177",
   "from": "f",
   "from_id": "user2095978602",
   "text": "You often go in an unexpected way. \n\nLike asking glasses, asking whether certain ppl are emotionless, asking whether friends exist. \n\nWarau.",
   "text_entities": [
    {
     "type": "plain",
     "text": "You often go in an unexpected way. \n\nLike asking glasses, asking whether certain ppl are emotionless, asking whether friends exist. \n\nWarau."
    }
   ]
  },
  {
   "id": 5559,
   "type": "message",
   "date": "2026-02-23T05:54:46",
   "date_unixtime": "1771797286",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I just want to know more about someone I'm chatting with",
   "text_entities": [
    {
     "type": "plain",
     "text": "I just want to know more about someone I'm chatting with"
    }
   ]
  },
  {
   "id": 5560,
   "type": "message",
   "date": "2026-02-23T05:54:53",
   "date_unixtime": "1771797293",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/lesbian-yuri.mp4",
   "file_name": "lesbian-yuri.mp4",
   "file_size": 170780,
   "media_type": "animation",
   "mime_type": "video/mp4",
   "duration_seconds": 3,
   "width": 320,
   "height": 218,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5561,
   "type": "message",
   "date": "2026-02-23T05:55:49",
   "date_unixtime": "1771797349",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "You are too talkative today",
   "text_entities": [
    {
     "type": "plain",
     "text": "You are too talkative today"
    }
   ]
  },
  {
   "id": 5562,
   "type": "message",
   "date": "2026-02-23T06:01:27",
   "date_unixtime": "1771797687",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5558,
   "text": "I do think about you sometimes. I was just thinking that you spend a lot of time on your laptop, but I’ve never seen any mention of glasses. It made me wonder whether you wear glasses. I tried searching on Git, but couldn’t find anything, so I decided to ask you directly",
   "text_entities": [
    {
     "type": "plain",
     "text": "I do think about you sometimes. I was just thinking that you spend a lot of time on your laptop, but I’ve never seen any mention of glasses. It made me wonder whether you wear glasses. I tried searching on Git, but couldn’t find anything, so I decided to ask you directly"
    }
   ]
  },
  {
   "id": 5564,
   "type": "message",
   "date": "2026-02-23T06:20:15",
   "date_unixtime": "1771798815",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Poor Fira with her broken sleep schedule",
   "text_entities": [
    {
     "type": "plain",
     "text": "Poor Fira with her broken sleep schedule"
    }
   ]
  },
  {
   "id": 5565,
   "type": "message",
   "date": "2026-02-23T06:28:03",
   "date_unixtime": "1771799283",
   "edited": "2026-02-23T13:23:20",
   "edited_unixtime": "1771824200",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Hope you are sleeping well",
   "text_entities": [
    {
     "type": "plain",
     "text": "Hope you are sleeping well"
    }
   ]
  },
  {
   "id": 5566,
   "type": "message",
   "date": "2026-02-23T14:25:21",
   "date_unixtime": "1771827921",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "files/Shirohano_Piano_Sheets_夜の向日葵_素晴らしき日々_OST_Piano+Sheet.m4a",
   "file_name": "Shirohano_Piano_Sheets_夜の向日葵_素晴らしき日々_OST_Piano+Sheet.m4a",
   "file_size": 2855278,
   "thumbnail": "files/Shirohano_Piano_Sheets_夜の向日葵_素晴らしき日々_OST_Piano+Sheet.m4a_thumb.jpg",
   "thumbnail_file_size": 20539,
   "media_type": "audio_file",
   "performer": "Shirohano Piano Sheets",
   "title": "夜の向日葵 / 素晴らしき日々 - OST  (Piano+Sheet)",
   "mime_type": "audio/mp4",
   "duration_seconds": 169,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5567,
   "type": "message",
   "date": "2026-02-23T14:39:52",
   "date_unixtime": "1771828792",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_38@23-02-2026_14-39-52.jpg",
   "photo_file_size": 31531,
   "width": 1080,
   "height": 536,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5568,
   "type": "message",
   "date": "2026-02-23T15:02:54",
   "date_unixtime": "1771830174",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5557,
   "text": "If it makes you smile, it’s worth saying",
   "text_entities": [
    {
     "type": "plain",
     "text": "If it makes you smile, it’s worth saying"
    }
   ]
  },
  {
   "id": 5569,
   "type": "message",
   "date": "2026-02-23T15:03:40",
   "date_unixtime": "1771830220",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (13).webp",
   "file_name": "sticker.webp",
   "file_size": 36446,
   "thumbnail": "stickers/sticker (13).webp_thumb.jpg",
   "thumbnail_file_size": 20616,
   "media_type": "sticker",
   "sticker_emoji": "🌷",
   "mime_type": "image/webp",
   "width": 512,
   "height": 451,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5570,
   "type": "message",
   "date": "2026-02-23T15:09:34",
   "date_unixtime": "1771830574",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Are you at university now. Do you wear a lot of clothes. Is it cold in summer.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Are you at university now. Do you wear a lot of clothes. Is it cold in summer."
    }
   ]
  },
  {
   "id": 5571,
   "type": "message",
   "date": "2026-02-23T15:11:15",
   "date_unixtime": "1771830675",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I give up exporting and importing. 300gbs take hours. And some files are not able to copy for symlink hardlink and permission. \n\nI choose install alongside. I will mount my old system and get my data back. On the same disk it could be faster.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I give up exporting and importing. 300gbs take hours. And some files are not able to copy for symlink hardlink and permission. \n\nI choose install alongside. I will mount my old system and get my data back. On the same disk it could be faster."
    }
   ]
  },
  {
   "id": 5573,
   "type": "message",
   "date": "2026-02-23T15:23:44",
   "date_unixtime": "1771831424",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5570,
   "text": "Today is a national holiday honoring the armed forces and men in general. Feb 23 is \"Defender of the Fatherland Day\". So it's an official day off and I'm not in the uni\n\nI don’t really wear much. just regular everyday clothes and a warm jacket with a hat. low temperatures aren’t that bad. the worst thing is strong wind, it makes it feel much colder\n\nIt's not cold in the summer but it's not that warm as in other countries. It's usually +20-30C",
   "text_entities": [
    {
     "type": "plain",
     "text": "Today is a national holiday honoring the armed forces and men in general. Feb 23 is \"Defender of the Fatherland Day\". So it's an official day off and I'm not in the uni\n\nI don’t really wear much. just regular everyday clothes and a warm jacket with a hat. low temperatures aren’t that bad. the worst thing is strong wind, it makes it feel much colder\n\nIt's not cold in the summer but it's not that warm as in other countries. It's usually +20-30C"
    }
   ]
  },
  {
   "id": 5574,
   "type": "message",
   "date": "2026-02-23T15:25:16",
   "date_unixtime": "1771831516",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5571,
   "text": "Couldn't rsync solve some of the problems? Idk what exactly are you copying but /etc and /home is enough ig",
   "text_entities": [
    {
     "type": "plain",
     "text": "Couldn't rsync solve some of the problems? Idk what exactly are you copying but /etc and /home is enough ig"
    }
   ]
  },
  {
   "id": 5575,
   "type": "message",
   "date": "2026-02-23T15:25:49",
   "date_unixtime": "1771831549",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Why do you delete messages in \"precious\" channel?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Why do you delete messages in \"precious\" channel?"
    }
   ]
  },
  {
   "id": 5576,
   "type": "message",
   "date": "2026-02-23T15:26:58",
   "date_unixtime": "1771831618",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5575,
   "text": "Like yours forwarded message. It was interesting to read",
   "text_entities": [
    {
     "type": "plain",
     "text": "Like yours forwarded message. It was interesting to read"
    }
   ]
  },
  {
   "id": 5577,
   "type": "message",
   "date": "2026-02-23T15:27:18",
   "date_unixtime": "1771831638",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Wow so you can still see?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Wow so you can still see?"
    }
   ]
  },
  {
   "id": 5578,
   "type": "message",
   "date": "2026-02-23T15:28:11",
   "date_unixtime": "1771831691",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I can, because I switched to ayugram",
   "text_entities": [
    {
     "type": "plain",
     "text": "I can, because I switched to ayugram"
    }
   ]
  },
  {
   "id": 5579,
   "type": "message",
   "date": "2026-02-23T15:28:28",
   "date_unixtime": "1771831708",
   "edited": "2026-02-23T15:28:42",
   "edited_unixtime": "1771831722",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Though I have seen it yesterday too, before you deleted",
   "text_entities": [
    {
     "type": "plain",
     "text": "Though I have seen it yesterday too, before you deleted"
    }
   ]
  },
  {
   "id": 5580,
   "type": "message",
   "date": "2026-02-23T15:46:22",
   "date_unixtime": "1771832782",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Are you using ghost or spy",
   "text_entities": [
    {
     "type": "plain",
     "text": "Are you using ghost or spy"
    }
   ]
  },
  {
   "id": 5581,
   "type": "message",
   "date": "2026-02-23T15:48:30",
   "date_unixtime": "1771832910",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "What's spy about? I only use \"seeing deleted msgs\" feature. I don't need ghost since I show my online status to my contacts only and I don't need to hide anything from them",
   "text_entities": [
    {
     "type": "plain",
     "text": "What's spy about? I only use \"seeing deleted msgs\" feature. I don't need ghost since I show my online status to my contacts only and I don't need to hide anything from them"
    }
   ]
  },
  {
   "id": 5582,
   "type": "message",
   "date": "2026-02-23T15:49:59",
   "date_unixtime": "1771832999",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5581,
   "text": "Ok, I see. It's what spy about",
   "text_entities": [
    {
     "type": "plain",
     "text": "Ok, I see. It's what spy about"
    }
   ]
  },
  {
   "id": 5584,
   "type": "message",
   "date": "2026-02-23T15:53:47",
   "date_unixtime": "1771833227",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Do Russians feel good with -30 c weathers? \n\nHere it's 13 c and I'm still wearing down jackets.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Do Russians feel good with -30 c weathers? \n\nHere it's 13 c and I'm still wearing down jackets."
    }
   ]
  },
  {
   "id": 5585,
   "type": "message",
   "date": "2026-02-23T15:58:36",
   "date_unixtime": "1771833516",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Depends. I like cold. Even used to take cold showers on everyday basis. I think most of the ppl here do feel good, I'm in the region where do people used to eat a lot of meat and their bodies can warm themselves pretty well with fat. Idk. It's beautiful outside, cold is fresh. But there is not enough of sunlight and it affects the mood",
   "text_entities": [
    {
     "type": "plain",
     "text": "Depends. I like cold. Even used to take cold showers on everyday basis. I think most of the ppl here do feel good, I'm in the region where do people used to eat a lot of meat and their bodies can warm themselves pretty well with fat. Idk. It's beautiful outside, cold is fresh. But there is not enough of sunlight and it affects the mood"
    }
   ]
  },
  {
   "id": 5586,
   "type": "message",
   "date": "2026-02-23T16:00:02",
   "date_unixtime": "1771833602",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker.webm",
   "file_name": "sticker.webm",
   "file_size": 126575,
   "thumbnail": "video_files/sticker.webm_thumb.jpg",
   "thumbnail_file_size": 19314,
   "media_type": "sticker",
   "sticker_emoji": "🤔",
   "mime_type": "video/webm",
   "duration_seconds": 1,
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5587,
   "type": "message",
   "date": "2026-02-23T16:01:07",
   "date_unixtime": "1771833667",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I hate hot temperatures and would never live in a warm city ig",
   "text_entities": [
    {
     "type": "plain",
     "text": "I hate hot temperatures and would never live in a warm city ig"
    }
   ]
  },
  {
   "id": 5588,
   "type": "message",
   "date": "2026-02-23T16:01:30",
   "date_unixtime": "1771833690",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Sun is bad for skin and makes you older also",
   "text_entities": [
    {
     "type": "plain",
     "text": "Sun is bad for skin and makes you older also"
    }
   ]
  },
  {
   "id": 5598,
   "type": "message",
   "date": "2026-02-23T16:14:13",
   "date_unixtime": "1771834453",
   "edited": "2026-02-23T16:15:14",
   "edited_unixtime": "1771834514",
   "from": "f",
   "from_id": "user2095978602",
   "photo": "photos/photo_39@23-02-2026_16-14-13.jpg",
   "photo_file_size": 125817,
   "width": 2560,
   "height": 1600,
   "text": "Fresh start. \n\n(Old data is accessible from another partition. I will gradually move and eventually remove that partition)\n\nInstalling Ubuntu 24.04.4 is different than upgrading from 22 to 24.04.1.\n\nIcons (e.g. desktop). Built-in apps. \n\nFeels good.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Fresh start. \n\n(Old data is accessible from another partition. I will gradually move and eventually remove that partition)\n\nInstalling Ubuntu 24.04.4 is different than upgrading from 22 to 24.04.1.\n\nIcons (e.g. desktop). Built-in apps. \n\nFeels good."
    }
   ]
  },
  {
   "id": 5599,
   "type": "message",
   "date": "2026-02-23T16:14:13",
   "date_unixtime": "1771834453",
   "from": "f",
   "from_id": "user2095978602",
   "photo": "photos/photo_40@23-02-2026_16-14-13.jpg",
   "photo_file_size": 114006,
   "width": 2560,
   "height": 1600,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5612,
   "type": "message",
   "date": "2026-02-23T16:20:57",
   "date_unixtime": "1771834857",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Uh-huh, looks pretty",
   "text_entities": [
    {
     "type": "plain",
     "text": "Uh-huh, looks pretty"
    }
   ]
  },
  {
   "id": 5613,
   "type": "message",
   "date": "2026-02-23T16:22:02",
   "date_unixtime": "1771834922",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Is that librewolf on the left?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Is that librewolf on the left?"
    }
   ]
  },
  {
   "id": 5614,
   "type": "message",
   "date": "2026-02-23T16:22:34",
   "date_unixtime": "1771834954",
   "from": "f",
   "from_id": "user2095978602",
   "text": "What's librewolf...",
   "text_entities": [
    {
     "type": "plain",
     "text": "What's librewolf..."
    }
   ]
  },
  {
   "id": 5615,
   "type": "message",
   "date": "2026-02-23T16:22:51",
   "date_unixtime": "1771834971",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Patched firefox for privacy and security",
   "text_entities": [
    {
     "type": "plain",
     "text": "Patched firefox for privacy and security"
    }
   ]
  },
  {
   "id": 5616,
   "type": "message",
   "date": "2026-02-23T16:22:55",
   "date_unixtime": "1771834975",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "It has a blue icon",
   "text_entities": [
    {
     "type": "plain",
     "text": "It has a blue icon"
    }
   ]
  },
  {
   "id": 5617,
   "type": "message",
   "date": "2026-02-23T16:23:17",
   "date_unixtime": "1771834997",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5598,
   "text": "Ah. Maybe it's firefox beta or smth",
   "text_entities": [
    {
     "type": "plain",
     "text": "Ah. Maybe it's firefox beta or smth"
    }
   ]
  },
  {
   "id": 5618,
   "type": "message",
   "date": "2026-02-23T16:25:07",
   "date_unixtime": "1771835107",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_41@23-02-2026_16-25-07.jpg",
   "photo_file_size": 62120,
   "width": 1003,
   "height": 1600,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5619,
   "type": "message",
   "date": "2026-02-23T16:25:13",
   "date_unixtime": "1771835113",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Or it's not a firefox at all",
   "text_entities": [
    {
     "type": "plain",
     "text": "Or it's not a firefox at all"
    }
   ]
  },
  {
   "id": 5620,
   "type": "message",
   "date": "2026-02-23T16:25:55",
   "date_unixtime": "1771835155",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Top is firefox esr",
   "text_entities": [
    {
     "type": "plain",
     "text": "Top is firefox esr"
    }
   ]
  },
  {
   "id": 5621,
   "type": "message",
   "date": "2026-02-23T16:25:59",
   "date_unixtime": "1771835159",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Bottom idk",
   "text_entities": [
    {
     "type": "plain",
     "text": "Bottom idk"
    }
   ]
  },
  {
   "id": 5622,
   "type": "message",
   "date": "2026-02-23T16:27:30",
   "date_unixtime": "1771835250",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Nvm I just remembered it's thunderbird lol",
   "text_entities": [
    {
     "type": "plain",
     "text": "Nvm I just remembered it's thunderbird lol"
    }
   ]
  },
  {
   "id": 5623,
   "type": "message",
   "date": "2026-02-23T16:27:36",
   "date_unixtime": "1771835256",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (14).webp",
   "file_name": "sticker.webp",
   "file_size": 42262,
   "thumbnail": "stickers/sticker (14).webp_thumb.jpg",
   "thumbnail_file_size": 22730,
   "media_type": "sticker",
   "sticker_emoji": "🌟",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5624,
   "type": "message",
   "date": "2026-02-23T16:29:57",
   "date_unixtime": "1771835397",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Do you prefer firefox as a browser? Why, if you do? I prefer chrome cuz it's faster than any other browser",
   "text_entities": [
    {
     "type": "plain",
     "text": "Do you prefer firefox as a browser? Why, if you do? I prefer chrome cuz it's faster than any other browser"
    }
   ]
  },
  {
   "id": 5626,
   "type": "message",
   "date": "2026-02-24T00:50:13",
   "date_unixtime": "1771865413",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Unexpected. \n\nWell, I use a legacy version of chromium from ubuntu snap. \n\nThere are many reasons to choose either. But about chrome is faster than Firefox... Idk whether it's factual, as I remember ff claims to be faster on the landing page.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Unexpected. \n\nWell, I use a legacy version of chromium from ubuntu snap. \n\nThere are many reasons to choose either. But about chrome is faster than Firefox... Idk whether it's factual, as I remember ff claims to be faster on the landing page."
    }
   ]
  },
  {
   "id": 5632,
   "type": "message",
   "date": "2026-02-24T10:21:57",
   "date_unixtime": "1771899717",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "Why legacy chromium?\nI tested myself. Firefox was always worse than Chrome. It was worse even when I built Firefox by myself with PGO+LTO+O3 and -march=znver2 (my cpu's march) optimizations\n\nTested there:\n1. ",
    {
     "type": "link",
     "text": "https://browserbench.org/Speedometer3.1/"
    },
    "\n2. ",
    {
     "type": "link",
     "text": "https://browserbench.org/JetStream"
    },
    "\n3. ",
    {
     "type": "link",
     "text": "https://browserbench.org/MotionMark1.3.1/"
    },
    "\n\nAnd just by my user experience"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "Why legacy chromium?\nI tested myself. Firefox was always worse than Chrome. It was worse even when I built Firefox by myself with PGO+LTO+O3 and -march=znver2 (my cpu's march) optimizations\n\nTested there:\n1. "
    },
    {
     "type": "link",
     "text": "https://browserbench.org/Speedometer3.1/"
    },
    {
     "type": "plain",
     "text": "\n2. "
    },
    {
     "type": "link",
     "text": "https://browserbench.org/JetStream"
    },
    {
     "type": "plain",
     "text": "\n3. "
    },
    {
     "type": "link",
     "text": "https://browserbench.org/MotionMark1.3.1/"
    },
    {
     "type": "plain",
     "text": "\n\nAnd just by my user experience"
    }
   ]
  },
  {
   "id": 5633,
   "type": "message",
   "date": "2026-02-24T11:16:44",
   "date_unixtime": "1771903004",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I know, there is a lot to consider",
   "text_entities": [
    {
     "type": "plain",
     "text": "I know, there is a lot to consider"
    }
   ]
  },
  {
   "id": 5634,
   "type": "message",
   "date": "2026-02-24T11:16:44",
   "date_unixtime": "1771903004",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "But I'm just curious about your own choice",
   "text_entities": [
    {
     "type": "plain",
     "text": "But I'm just curious about your own choice"
    }
   ]
  },
  {
   "id": 5635,
   "type": "message",
   "date": "2026-02-24T12:29:40",
   "date_unixtime": "1771907380",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5632,
   "text": "But some fresh firefox (beta or whatever, i dont remember) was better in performance than firefox esr",
   "text_entities": [
    {
     "type": "plain",
     "text": "But some fresh firefox (beta or whatever, i dont remember) was better in performance than firefox esr"
    }
   ]
  },
  {
   "id": 5636,
   "type": "message",
   "date": "2026-02-24T12:30:00",
   "date_unixtime": "1771907400",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "And it was a bit worse than chrome iirc",
   "text_entities": [
    {
     "type": "plain",
     "text": "And it was a bit worse than chrome iirc"
    }
   ]
  },
  {
   "id": 5645,
   "type": "message",
   "date": "2026-02-24T19:41:09",
   "date_unixtime": "1771933269",
   "edited": "2026-02-24T20:08:44",
   "edited_unixtime": "1771934924",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "why legacy chromium:\n\n",
    {
     "type": "link",
     "text": "https://www.reddit.com/r/chrome/comments/1bng1my/so_it_seems_that_chrome_is_finally_rolling_out/"
    },
    "\n\n",
    {
     "type": "link",
     "text": "https://www.reddit.com/r/chrome/comments/1bogneq/why_do_tech_companies_keep_doing_this_chrome/"
    },
    "\n\n",
    {
     "type": "link",
     "text": "https://www.reddit.com/r/chrome/comments/1gdsp6x/about_chrome_refresh_2023/"
    },
    "\n\n",
    {
     "type": "link",
     "text": "https://www.reddit.com/r/chrome/comments/1bk7m8m/getting_rid_of_chrome_refresh_2023_again/"
    },
    "\n\nabout perf. maybe i remembered it wrong.\n\nfirefox official claims:\n\n",
    {
     "type": "link",
     "text": "https://web.archive.org/web/20220727183003/https://www.mozilla.org/en-US/firefox/features/"
    },
    "\n\n> Firefox uses less memory than Chrome, so your other programs can keep running at top speed.\n\ngemini:\n\nwhen were firefox faster than chrome\n\n> Firefox was notably faster than Chrome around the release of Firefox Quantum (version 57) in November 2017, which introduced significant architectural improvements. Additionally, Firefox has occasionally outperformed Chrome in specific scenarios, such as handling large HTML documents and on certain synthetic benchmarks like Speedometer in 2023.\n\nchrome firefox performance benchmark history\n\n> Based on performance benchmark history, Google Chrome has consistently held the top spot for speed and JavaScript performance, while Mozilla Firefox has maintained competitiveness, particularly regarding RAM management and responsiveness after the 2017 Quantum overhaul. Although Firefox often lags in pure benchmark scores, it often provides a similar or, in some cases, better \"snappy\" user experience, especially under heavy loads.\n\ntest myself. (close all tabs. start new browser profile. other programs exist, but they are the same while testing both.)\n\n",
    {
     "type": "link",
     "text": "https://browserbench.org/Speedometer3.1/#summary"
    },
    "\n\nfirefox-flatpak 147.0.4 (64-bit) : 17.1 ± 0.37\n\nchromium 124.0.6367.118 (Official Build) snap (64-bit) : 13.4 ± 0.58\n\ndownload lastest chrome for testing...\n\n",
    {
     "type": "pre",
     "text": "flatpak install -y flathub com.google.Chrome",
     "language": "shell"
    },
    "\n\nchrome 145.0.7632.109 (Official Build) (64-bit): 18.9 ± 0.92\n\n(btw, chrome puts the google official proprietry \"ai mode\" on the right of omnibox... ublock no longer works.)"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "why legacy chromium:\n\n"
    },
    {
     "type": "link",
     "text": "https://www.reddit.com/r/chrome/comments/1bng1my/so_it_seems_that_chrome_is_finally_rolling_out/"
    },
    {
     "type": "plain",
     "text": "\n\n"
    },
    {
     "type": "link",
     "text": "https://www.reddit.com/r/chrome/comments/1bogneq/why_do_tech_companies_keep_doing_this_chrome/"
    },
    {
     "type": "plain",
     "text": "\n\n"
    },
    {
     "type": "link",
     "text": "https://www.reddit.com/r/chrome/comments/1gdsp6x/about_chrome_refresh_2023/"
    },
    {
     "type": "plain",
     "text": "\n\n"
    },
    {
     "type": "link",
     "text": "https://www.reddit.com/r/chrome/comments/1bk7m8m/getting_rid_of_chrome_refresh_2023_again/"
    },
    {
     "type": "plain",
     "text": "\n\nabout perf. maybe i remembered it wrong.\n\nfirefox official claims:\n\n"
    },
    {
     "type": "link",
     "text": "https://web.archive.org/web/20220727183003/https://www.mozilla.org/en-US/firefox/features/"
    },
    {
     "type": "plain",
     "text": "\n\n> Firefox uses less memory than Chrome, so your other programs can keep running at top speed.\n\ngemini:\n\nwhen were firefox faster than chrome\n\n> Firefox was notably faster than Chrome around the release of Firefox Quantum (version 57) in November 2017, which introduced significant architectural improvements. Additionally, Firefox has occasionally outperformed Chrome in specific scenarios, such as handling large HTML documents and on certain synthetic benchmarks like Speedometer in 2023.\n\nchrome firefox performance benchmark history\n\n> Based on performance benchmark history, Google Chrome has consistently held the top spot for speed and JavaScript performance, while Mozilla Firefox has maintained competitiveness, particularly regarding RAM management and responsiveness after the 2017 Quantum overhaul. Although Firefox often lags in pure benchmark scores, it often provides a similar or, in some cases, better \"snappy\" user experience, especially under heavy loads.\n\ntest myself. (close all tabs. start new browser profile. other programs exist, but they are the same while testing both.)\n\n"
    },
    {
     "type": "link",
     "text": "https://browserbench.org/Speedometer3.1/#summary"
    },
    {
     "type": "plain",
     "text": "\n\nfirefox-flatpak 147.0.4 (64-bit) : 17.1 ± 0.37\n\nchromium 124.0.6367.118 (Official Build) snap (64-bit) : 13.4 ± 0.58\n\ndownload lastest chrome for testing...\n\n"
    },
    {
     "type": "pre",
     "text": "flatpak install -y flathub com.google.Chrome",
     "language": "shell"
    },
    {
     "type": "plain",
     "text": "\n\nchrome 145.0.7632.109 (Official Build) (64-bit): 18.9 ± 0.92\n\n(btw, chrome puts the google official proprietry \"ai mode\" on the right of omnibox... ublock no longer works.)"
    }
   ],
   "reactions": [
     {
      "type": "custom_emoji",
      "count": 1,
      "document_id": "video_files/sticker (2).webm",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-24T20:08:44"
       }
      ]
     }
    ]
  },
  {
   "id": 5646,
   "type": "message",
   "date": "2026-02-24T21:24:09",
   "date_unixtime": "1771939449",
   "edited": "2026-02-24T21:29:41",
   "edited_unixtime": "1771939781",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "The Russian government is apparently considering designating Telegram as a terrorist organization. So soon you’ll basically be considered a terrorist just for buying Telegram Premium there",
   "text_entities": [
    {
     "type": "plain",
     "text": "The Russian government is apparently considering designating Telegram as a terrorist organization. So soon you’ll basically be considered a terrorist just for buying Telegram Premium there"
    }
   ]
  },
  {
   "id": 5647,
   "type": "message",
   "date": "2026-02-24T21:24:36",
   "date_unixtime": "1771939476",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "It's all so tiresome",
   "text_entities": [
    {
     "type": "plain",
     "text": "It's all so tiresome"
    }
   ]
  },
  {
   "id": 5648,
   "type": "message",
   "date": "2026-02-24T21:44:58",
   "date_unixtime": "1771940698",
   "from": "f",
   "from_id": "user2095978602",
   "text": "why care. it's very common to have tg premium even in russia.",
   "text_entities": [
    {
     "type": "plain",
     "text": "why care. it's very common to have tg premium even in russia."
    }
   ]
  },
  {
   "id": 5649,
   "type": "message",
   "date": "2026-02-24T21:45:42",
   "date_unixtime": "1771940742",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5648,
   "text": "Wdym? Why they are doing it?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Wdym? Why they are doing it?"
    }
   ]
  },
  {
   "id": 5650,
   "type": "message",
   "date": "2026-02-24T21:46:24",
   "date_unixtime": "1771940784",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Ah I got you",
   "text_entities": [
    {
     "type": "plain",
     "text": "Ah I got you"
    }
   ]
  },
  {
   "id": 5651,
   "type": "message",
   "date": "2026-02-24T21:46:57",
   "date_unixtime": "1771940817",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Because it's getting worse",
   "text_entities": [
    {
     "type": "plain",
     "text": "Because it's getting worse"
    }
   ]
  },
  {
   "id": 5652,
   "type": "message",
   "date": "2026-02-24T21:48:41",
   "date_unixtime": "1771940921",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "For a long time now you just mentioning of instagram is law violation",
   "text_entities": [
    {
     "type": "plain",
     "text": "For a long time now you just mentioning of instagram is law violation"
    }
   ]
  },
  {
   "id": 5653,
   "type": "message",
   "date": "2026-02-24T21:48:53",
   "date_unixtime": "1771940933",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Because \"Meta\" here is a terrorist organisation",
   "text_entities": [
    {
     "type": "plain",
     "text": "Because \"Meta\" here is a terrorist organisation"
    }
   ]
  },
  {
   "id": 5654,
   "type": "message",
   "date": "2026-02-24T22:01:04",
   "date_unixtime": "1771941664",
   "edited": "2026-02-24T22:22:52",
   "edited_unixtime": "1771942972",
   "from": "f",
   "from_id": "user2095978602",
   "text": "i mean how do you hear these. there are innocent ppl under bad governments all over the world. most time it's about luck. gov dont really catch ppl in batch. sometimes they make weird claims and catch a few to frighten others. in china it's the same. github could not be accessed easily without anti censorship softwares and these are widely used yet illegal. they seldom do these, but when they want to beat someone they can say they are following the laws and that's it. idk why you could hear these news. a few years before i no longer follow the politics channel as i think i could not be me and even if it happens i could do nothing about it. humans could not beat luck. and i do everything as if i have all the freedom and human rights in developed countries while ignoring constraints. idk how could you hear the news. is one of your friends irl caught by police?",
   "text_entities": [
    {
     "type": "plain",
     "text": "i mean how do you hear these. there are innocent ppl under bad governments all over the world. most time it's about luck. gov dont really catch ppl in batch. sometimes they make weird claims and catch a few to frighten others. in china it's the same. github could not be accessed easily without anti censorship softwares and these are widely used yet illegal. they seldom do these, but when they want to beat someone they can say they are following the laws and that's it. idk why you could hear these news. a few years before i no longer follow the politics channel as i think i could not be me and even if it happens i could do nothing about it. humans could not beat luck. and i do everything as if i have all the freedom and human rights in developed countries while ignoring constraints. idk how could you hear the news. is one of your friends irl caught by police?"
    }
   ],
   "reactions": [
     {
      "type": "emoji",
      "count": 1,
      "emoji": "👍",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-24T22:22:52"
       }
      ]
     }
    ]
  },
  {
   "id": 5655,
   "type": "message",
   "date": "2026-02-24T22:08:32",
   "date_unixtime": "1771942112",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Well, nah. My friends never had problem with police. I'm just reading news everyday",
   "text_entities": [
    {
     "type": "plain",
     "text": "Well, nah. My friends never had problem with police. I'm just reading news everyday"
    }
   ]
  },
  {
   "id": 5656,
   "type": "message",
   "date": "2026-02-24T22:08:40",
   "date_unixtime": "1771942120",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Maybe I won't have problems with gov",
   "text_entities": [
    {
     "type": "plain",
     "text": "Maybe I won't have problems with gov"
    }
   ]
  },
  {
   "id": 5657,
   "type": "message",
   "date": "2026-02-24T22:09:00",
   "date_unixtime": "1771942140",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "But I'm not sure that they will not block everything in the country",
   "text_entities": [
    {
     "type": "plain",
     "text": "But I'm not sure that they will not block everything in the country"
    }
   ]
  },
  {
   "id": 5658,
   "type": "message",
   "date": "2026-02-24T22:10:45",
   "date_unixtime": "1771942245",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5654,
   "text": "You are right in some things",
   "text_entities": [
    {
     "type": "plain",
     "text": "You are right in some things"
    }
   ]
  },
  {
   "id": 5659,
   "type": "message",
   "date": "2026-02-24T22:15:46",
   "date_unixtime": "1771942546",
   "edited": "2026-02-24T22:15:56",
   "edited_unixtime": "1771942556",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "In Russia, they want to introduce fines for using VPNs. They are already tightening punishments if it is proven that you read extremist materials (there is a huge list of them), but so far there has been only one known case of someone being prosecuted for that. You are not allowed to mention Instagram without stating that it belongs to an extremist organization. Publishing Instagram’s symbols is also prohibited. That’s all I can remember for now. What similar things exist in China? I see a lot of memes about losing your social credit score if you call Taiwan a sovereign state",
   "text_entities": [
    {
     "type": "plain",
     "text": "In Russia, they want to introduce fines for using VPNs. They are already tightening punishments if it is proven that you read extremist materials (there is a huge list of them), but so far there has been only one known case of someone being prosecuted for that. You are not allowed to mention Instagram without stating that it belongs to an extremist organization. Publishing Instagram’s symbols is also prohibited. That’s all I can remember for now. What similar things exist in China? I see a lot of memes about losing your social credit score if you call Taiwan a sovereign state"
    }
   ]
  },
  {
   "id": 5660,
   "type": "message",
   "date": "2026-02-24T22:16:45",
   "date_unixtime": "1771942605",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5659,
   "text": "Idk about anything else",
   "text_entities": [
    {
     "type": "plain",
     "text": "Idk about anything else"
    }
   ]
  },
  {
   "id": 5661,
   "type": "message",
   "date": "2026-02-24T22:32:35",
   "date_unixtime": "1771943555",
   "from": "f",
   "from_id": "user2095978602",
   "text": "in most places in china the censorship, aka gfw, is using blacklist. ppl use proxy to get freedom. some areas are testing whitelist, e.g. xinjiang, which is called wall inside wall. even although, ppl chain proxy and use workarounds. like first you are inside somewhere with whitelist (although whitelist, you can still connect to domestic ips). then you connect to a server in somewhere in blacklist. then you connect to foreign server. then you connect to the site you want. gov/isp knows nothing but the first outgoing ip if you have all (doh, https, even tor) on. police is just a job. they dont catch the innocent aggressively for fun. about taiwan. you can discuss it if you just repeat what gov say and replace the sensitive words (avoiding keyword auto filtering). only if you stand w taiwan could lead to trouble. if you are small potatoes and you talk on somewhere of freedom like twitter or reddit you are almost safe in the practical sense (rare cases exist to frighten ppl). if you talk on domestic sites your post could be taken or shadow banned. if you do this a few times or many ppl report you your acc would be suspended. if you are big, e.g. influencers, you are safe only if you stay outside china physically. unlike eu/us, many chinese dont use their real names and real avatars online, which has a deep historical reason. just in the time of grandparents, even parents, what's considered right today can be wrong tomorrow. once you say something wrong, even just someone suspect you, you might have big trouble. (see: the cultural revolution, Literary Inquisition) which leads to a default of reservation and silence.",
   "text_entities": [
    {
     "type": "plain",
     "text": "in most places in china the censorship, aka gfw, is using blacklist. ppl use proxy to get freedom. some areas are testing whitelist, e.g. xinjiang, which is called wall inside wall. even although, ppl chain proxy and use workarounds. like first you are inside somewhere with whitelist (although whitelist, you can still connect to domestic ips). then you connect to a server in somewhere in blacklist. then you connect to foreign server. then you connect to the site you want. gov/isp knows nothing but the first outgoing ip if you have all (doh, https, even tor) on. police is just a job. they dont catch the innocent aggressively for fun. about taiwan. you can discuss it if you just repeat what gov say and replace the sensitive words (avoiding keyword auto filtering). only if you stand w taiwan could lead to trouble. if you are small potatoes and you talk on somewhere of freedom like twitter or reddit you are almost safe in the practical sense (rare cases exist to frighten ppl). if you talk on domestic sites your post could be taken or shadow banned. if you do this a few times or many ppl report you your acc would be suspended. if you are big, e.g. influencers, you are safe only if you stay outside china physically. unlike eu/us, many chinese dont use their real names and real avatars online, which has a deep historical reason. just in the time of grandparents, even parents, what's considered right today can be wrong tomorrow. once you say something wrong, even just someone suspect you, you might have big trouble. (see: the cultural revolution, Literary Inquisition) which leads to a default of reservation and silence."
    }
   ]
  },
  {
   "id": 5662,
   "type": "message",
   "date": "2026-02-24T22:34:21",
   "date_unixtime": "1771943661",
   "edited": "2026-02-24T22:39:26",
   "edited_unixtime": "1771943966",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5661,
   "text": "This is actually... Just like in Russia",
   "text_entities": [
    {
     "type": "plain",
     "text": "This is actually... Just like in Russia"
    }
   ]
  },
  {
   "id": 5663,
   "type": "message",
   "date": "2026-02-24T22:34:42",
   "date_unixtime": "1771943682",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "My friend has proxy chain that works in whitelist and it's the only proxy that helps me in whitelist area",
   "text_entities": [
    {
     "type": "plain",
     "text": "My friend has proxy chain that works in whitelist and it's the only proxy that helps me in whitelist area"
    }
   ]
  },
  {
   "id": 5664,
   "type": "message",
   "date": "2026-02-24T22:37:55",
   "date_unixtime": "1771943875",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5661,
   "text": "Thanks for sharing all that",
   "text_entities": [
    {
     "type": "plain",
     "text": "Thanks for sharing all that"
    }
   ]
  },
  {
   "id": 5665,
   "type": "message",
   "date": "2026-02-24T22:50:28",
   "date_unixtime": "1771944628",
   "edited": "2026-02-24T23:06:55",
   "edited_unixtime": "1771945615",
   "from": "f",
   "from_id": "user2095978602",
   "text": "how to you connect to tg now. how is it actual situation. are ips binded with real names? are wifi on public cafe available without registering? (in china most cafe require phone number auth which binds to real identity) can ppl in ru access vk easily? do you proxy? doh? do ru gov seize sites? (like when you go somewhere it shows unsafe connection it could not prove it's the site owner and it leads to a gov controlled site)",
   "text_entities": [
    {
     "type": "plain",
     "text": "how to you connect to tg now. how is it actual situation. are ips binded with real names? are wifi on public cafe available without registering? (in china most cafe require phone number auth which binds to real identity) can ppl in ru access vk easily? do you proxy? doh? do ru gov seize sites? (like when you go somewhere it shows unsafe connection it could not prove it's the site owner and it leads to a gov controlled site)"
    }
   ]
  },
  {
   "id": 5666,
   "type": "message",
   "date": "2026-02-24T23:05:19",
   "date_unixtime": "1771945519",
   "edited": "2026-02-24T23:12:46",
   "edited_unixtime": "1771945966",
   "from": "f",
   "from_id": "user2095978602",
   "forwarded_from": "Pavel Durov",
   "forwarded_from_id": "channel1006503122",
   "text": [
    {
     "type": "custom_emoji",
     "text": "💣",
     "document_id": "stickers/AnimatedSticker.tgs"
    },
    " Russia has opened a criminal case against me for “aiding terrorism.” Each day, the authorities fabricate new pretexts to restrict Russians’ access to Telegram as they seek to ",
    {
     "type": "bold",
     "text": "suppress"
    },
    " the right to privacy and free speech. A sad spectacle of a state afraid of its own people. ",
    {
     "type": "custom_emoji",
     "text": "🤦‍♂️",
     "document_id": "stickers/AnimatedSticker (1).tgs"
    },
    ""
   ],
   "text_entities": [
    {
     "type": "custom_emoji",
     "text": "💣",
     "document_id": "stickers/AnimatedSticker.tgs"
    },
    {
     "type": "plain",
     "text": " Russia has opened a criminal case against me for “aiding terrorism.” Each day, the authorities fabricate new pretexts to restrict Russians’ access to Telegram as they seek to "
    },
    {
     "type": "bold",
     "text": "suppress"
    },
    {
     "type": "plain",
     "text": " the right to privacy and free speech. A sad spectacle of a state afraid of its own people. "
    },
    {
     "type": "custom_emoji",
     "text": "🤦‍♂️",
     "document_id": "stickers/AnimatedSticker (1).tgs"
    },
    {
     "type": "plain",
     "text": ""
    }
   ],
   "reactions": [
     {
      "type": "emoji",
      "count": 1,
      "emoji": "🎉",
      "recent": [
       {
        "from": "Ivan Eisenberg",
        "from_id": "user5546216580",
        "date": "2026-02-24T23:12:46"
       }
      ]
     }
    ]
  },
  {
   "id": 5667,
   "type": "message",
   "date": "2026-02-24T23:05:39",
   "date_unixtime": "1771945539",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I see. Seems it's the lastest news...",
   "text_entities": [
    {
     "type": "plain",
     "text": "I see. Seems it's the lastest news..."
    }
   ]
  },
  {
   "id": 5668,
   "type": "message",
   "date": "2026-02-24T23:11:17",
   "date_unixtime": "1771945877",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Within a radius of several kilometers from the house where I live, nothing works except government-approved sites. dns are blocked, except for local isp dns and yandex ipv4 dns. This situation only exists in certain areas and only with mobile internet (as I understand).\n\nIdk what the exact infrastructure looks like, but I can’t connect to any foreign servers, even if the requests are encrypted to match the whitelist. It works through my friend’s proxy because his server is a yandex server and the traffic is encrypted to look like yandex services.\n\nIdk about wi-fi in public cafes, but at the uni the wi-fi requires login via a phone number.\n\nAfaik, people can use vk even without paying for internet. I can access vk without limits anywhere in the city\n\nDurov has not been in Russia for a long time. I use doh (in general) and a proxy (for blocked sites). Idk anything about “seizing sites,” never seen. I can only say that it seems bypassing some restrictions doesn’t work unless you use doh",
   "text_entities": [
    {
     "type": "plain",
     "text": "Within a radius of several kilometers from the house where I live, nothing works except government-approved sites. dns are blocked, except for local isp dns and yandex ipv4 dns. This situation only exists in certain areas and only with mobile internet (as I understand).\n\nIdk what the exact infrastructure looks like, but I can’t connect to any foreign servers, even if the requests are encrypted to match the whitelist. It works through my friend’s proxy because his server is a yandex server and the traffic is encrypted to look like yandex services.\n\nIdk about wi-fi in public cafes, but at the uni the wi-fi requires login via a phone number.\n\nAfaik, people can use vk even without paying for internet. I can access vk without limits anywhere in the city\n\nDurov has not been in Russia for a long time. I use doh (in general) and a proxy (for blocked sites). Idk anything about “seizing sites,” never seen. I can only say that it seems bypassing some restrictions doesn’t work unless you use doh"
    }
   ]
  },
  {
   "id": 5669,
   "type": "message",
   "date": "2026-02-24T23:12:54",
   "date_unixtime": "1771945974",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5666,
   "text": "Real",
   "text_entities": [
    {
     "type": "plain",
     "text": "Real"
    }
   ]
  },
  {
   "id": 5670,
   "type": "message",
   "date": "2026-02-24T23:13:04",
   "date_unixtime": "1771945984",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5667,
   "text": "Yeah",
   "text_entities": [
    {
     "type": "plain",
     "text": "Yeah"
    }
   ]
  },
  {
   "id": 5671,
   "type": "message",
   "date": "2026-02-24T23:21:04",
   "date_unixtime": "1771946464",
   "edited": "2026-02-24T23:21:22",
   "edited_unixtime": "1771946482",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    {
     "type": "pre",
     "text": "~ $ traceroute 1.1.1.1\ntraceroute to 1.1.1.1 (1.1.1.1), 30 hops max, 60 byte packets\n 1  192.168.21.24 (192.168.21.24)  15.750 ms  15.534 ms  20.331 ms\n 2  * * *\n 3  10.224.2.106 (10.224.2.106)  105.071 ms 10.224.3.106 (10.224.3.106)  105.624 ms  105.328 ms  4  one.one.one.one (1.1.1.1)  94.994 ms  102.016 ms  94.446 ms\n\n~ $ ping -c3 1.1.1.1\nPING 1.1.1.1 (1.1.1.1) 56(84) bytes of data.\nFrom 1.1.1.1: icmp_seq=1 Destination Port Unreachable\nFrom 1.1.1.1: icmp_seq=2 Destination Port Unreachable\nFrom 1.1.1.1: icmp_seq=3 Destination Port Unreachable\n\n--- 1.1.1.1 ping statistics ---\n3 packets transmitted, 0 received, +3 errors, 100% packet loss, time 2003ms\n\n~ $ curl https://1.1.1.1\ncurl: (7) Failed to connect to 1.1.1.1 port 443 after 58 ms: Could not connect to server\n\n~ $ ping -c3 vk.com\nPING vk.com (87.240.137.164) 56(84) bytes of data.\n64 bytes from srv164-137-240-87.vk.com (87.240.137.164): icmp_seq=1 ttl=49 time=181 ms\n64 bytes from srv164-137-240-87.vk.com (87.240.137.164): icmp_seq=2 ttl=49 time=96.3 ms\n64 bytes from srv164-137-240-87.vk.com (87.240.137.164): icmp_seq=3 ttl=49 time=97.4 ms         \n--- vk.com ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2003ms\nrtt min/avg/max/mdev = 96.366/125.114/181.493/39.869 ms",
     "language": ""
    }
   ],
   "text_entities": [
    {
     "type": "pre",
     "text": "~ $ traceroute 1.1.1.1\ntraceroute to 1.1.1.1 (1.1.1.1), 30 hops max, 60 byte packets\n 1  192.168.21.24 (192.168.21.24)  15.750 ms  15.534 ms  20.331 ms\n 2  * * *\n 3  10.224.2.106 (10.224.2.106)  105.071 ms 10.224.3.106 (10.224.3.106)  105.624 ms  105.328 ms  4  one.one.one.one (1.1.1.1)  94.994 ms  102.016 ms  94.446 ms\n\n~ $ ping -c3 1.1.1.1\nPING 1.1.1.1 (1.1.1.1) 56(84) bytes of data.\nFrom 1.1.1.1: icmp_seq=1 Destination Port Unreachable\nFrom 1.1.1.1: icmp_seq=2 Destination Port Unreachable\nFrom 1.1.1.1: icmp_seq=3 Destination Port Unreachable\n\n--- 1.1.1.1 ping statistics ---\n3 packets transmitted, 0 received, +3 errors, 100% packet loss, time 2003ms\n\n~ $ curl https://1.1.1.1\ncurl: (7) Failed to connect to 1.1.1.1 port 443 after 58 ms: Could not connect to server\n\n~ $ ping -c3 vk.com\nPING vk.com (87.240.137.164) 56(84) bytes of data.\n64 bytes from srv164-137-240-87.vk.com (87.240.137.164): icmp_seq=1 ttl=49 time=181 ms\n64 bytes from srv164-137-240-87.vk.com (87.240.137.164): icmp_seq=2 ttl=49 time=96.3 ms\n64 bytes from srv164-137-240-87.vk.com (87.240.137.164): icmp_seq=3 ttl=49 time=97.4 ms         \n--- vk.com ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2003ms\nrtt min/avg/max/mdev = 96.366/125.114/181.493/39.869 ms",
     "language": ""
    }
   ]
  },
  {
   "id": 5672,
   "type": "message",
   "date": "2026-02-24T23:26:30",
   "date_unixtime": "1771946790",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "In whitelist area (at home from mobile internet) I connect with friend's proxy that bypasses whitelist\n\nIf I'm using WiFi I just connect without proxy. Telegram isn't blocked yet. Just media files there are slowed down. If I need to post a video or pictures I connect to my proxy",
   "text_entities": [
    {
     "type": "plain",
     "text": "In whitelist area (at home from mobile internet) I connect with friend's proxy that bypasses whitelist\n\nIf I'm using WiFi I just connect without proxy. Telegram isn't blocked yet. Just media files there are slowed down. If I need to post a video or pictures I connect to my proxy"
    }
   ]
  },
  {
   "id": 5673,
   "type": "message",
   "date": "2026-02-24T23:29:00",
   "date_unixtime": "1771946940",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "are proxies common? do you use clash/v2ray/something else? it does not seem the same cmp with china. ive never heard zapret (which itself uses ru language on github) in china. btw, vk does not seem fast even from ru. do ru play internet games (even domestic games) like moba?\n\nmy situation (im not familar with shell)\n\n",
    {
     "type": "pre",
     "text": " ~ % ping -c3 vk.com\nPING vk.com (198.18.0.19) 56(84) bytes of data.\n64 bytes from 198.18.0.19: icmp_seq=1 ttl=64 time=1.01 ms\n64 bytes from 198.18.0.19: icmp_seq=2 ttl=64 time=0.320 ms\n64 bytes from 198.18.0.19: icmp_seq=3 ttl=64 time=0.387 ms\n\n--- vk.com ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2020ms\nrtt min/avg/max/mdev = 0.320/0.572/1.010/0.310 ms\n ~ % ping -c3 google.com\nPING google.com (198.18.0.71) 56(84) bytes of data.\n64 bytes from 198.18.0.71: icmp_seq=1 ttl=64 time=0.100 ms\n64 bytes from 198.18.0.71: icmp_seq=2 ttl=64 time=0.413 ms\n64 bytes from 198.18.0.71: icmp_seq=3 ttl=64 time=0.393 ms\n\n--- google.com ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2011ms\nrtt min/avg/max/mdev = 0.100/0.302/0.413/0.143 ms\n ~ % ping -c3 1.1.1.1\nPING 1.1.1.1 (1.1.1.1) 56(84) bytes of data.\n64 bytes from 1.1.1.1: icmp_seq=1 ttl=51 time=115 ms\n64 bytes from 1.1.1.1: icmp_seq=2 ttl=51 time=115 ms\n64 bytes from 1.1.1.1: icmp_seq=3 ttl=51 time=96.4 ms\n\n--- 1.1.1.1 ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2002ms\nrtt min/avg/max/mdev = 96.430/108.985/115.380/8.878 ms\n ~ % curl https://1.1.1.1\n ~ % traceroute 1.1.1.1\nzsh: command not found: traceroute\n ~ % sudo apt install -y traceroute\n ~ % traceroute 1.1.1.1\ntraceroute to 1.1.1.1 (1.1.1.1), 30 hops max, 60 byte packets\n 1  * * *\n 2  * * *\n 3  * * *\n 4  * * *\n 5  * * *\n 6  * * *\n 7  * * *\n 8  * * *\n 9  * * *\n10  * * *\n11  * * *\n12  * * *\n13  * * *\n14  * * *\n15  * * *\n16  * * *\n17  * * *\n18  * * *\n19  * * *\n20  * * *\n21  * * *\n22  * * *\n23  * * *\n24  * * *\n25  * * *\n26  * * *\n27  * * *\n28  * * *\n29  * * *\n30  * * *",
     "language": ""
    },
    "\n\nupd: your friend's proxy? what app? by importing an url? where's the server? your proxy? you buy it from where? is the proxy seller itself blocked and changing domain usually?"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "are proxies common? do you use clash/v2ray/something else? it does not seem the same cmp with china. ive never heard zapret (which itself uses ru language on github) in china. btw, vk does not seem fast even from ru. do ru play internet games (even domestic games) like moba?\n\nmy situation (im not familar with shell)\n\n"
    },
    {
     "type": "pre",
     "text": " ~ % ping -c3 vk.com\nPING vk.com (198.18.0.19) 56(84) bytes of data.\n64 bytes from 198.18.0.19: icmp_seq=1 ttl=64 time=1.01 ms\n64 bytes from 198.18.0.19: icmp_seq=2 ttl=64 time=0.320 ms\n64 bytes from 198.18.0.19: icmp_seq=3 ttl=64 time=0.387 ms\n\n--- vk.com ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2020ms\nrtt min/avg/max/mdev = 0.320/0.572/1.010/0.310 ms\n ~ % ping -c3 google.com\nPING google.com (198.18.0.71) 56(84) bytes of data.\n64 bytes from 198.18.0.71: icmp_seq=1 ttl=64 time=0.100 ms\n64 bytes from 198.18.0.71: icmp_seq=2 ttl=64 time=0.413 ms\n64 bytes from 198.18.0.71: icmp_seq=3 ttl=64 time=0.393 ms\n\n--- google.com ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2011ms\nrtt min/avg/max/mdev = 0.100/0.302/0.413/0.143 ms\n ~ % ping -c3 1.1.1.1\nPING 1.1.1.1 (1.1.1.1) 56(84) bytes of data.\n64 bytes from 1.1.1.1: icmp_seq=1 ttl=51 time=115 ms\n64 bytes from 1.1.1.1: icmp_seq=2 ttl=51 time=115 ms\n64 bytes from 1.1.1.1: icmp_seq=3 ttl=51 time=96.4 ms\n\n--- 1.1.1.1 ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2002ms\nrtt min/avg/max/mdev = 96.430/108.985/115.380/8.878 ms\n ~ % curl https://1.1.1.1\n ~ % traceroute 1.1.1.1\nzsh: command not found: traceroute\n ~ % sudo apt install -y traceroute\n ~ % traceroute 1.1.1.1\ntraceroute to 1.1.1.1 (1.1.1.1), 30 hops max, 60 byte packets\n 1  * * *\n 2  * * *\n 3  * * *\n 4  * * *\n 5  * * *\n 6  * * *\n 7  * * *\n 8  * * *\n 9  * * *\n10  * * *\n11  * * *\n12  * * *\n13  * * *\n14  * * *\n15  * * *\n16  * * *\n17  * * *\n18  * * *\n19  * * *\n20  * * *\n21  * * *\n22  * * *\n23  * * *\n24  * * *\n25  * * *\n26  * * *\n27  * * *\n28  * * *\n29  * * *\n30  * * *",
     "language": ""
    },
    {
     "type": "plain",
     "text": "\n\nupd: your friend's proxy? what app? by importing an url? where's the server? your proxy? you buy it from where? is the proxy seller itself blocked and changing domain usually?"
    }
   ]
  },
  {
   "id": 5674,
   "type": "message",
   "date": "2026-02-24T23:29:16",
   "date_unixtime": "1771946956",
   "from": "f",
   "from_id": "user2095978602",
   "text": "idk traceroute. it outputs nonsense.",
   "text_entities": [
    {
     "type": "plain",
     "text": "idk traceroute. it outputs nonsense."
    }
   ]
  },
  {
   "id": 5675,
   "type": "message",
   "date": "2026-02-24T23:29:58",
   "date_unixtime": "1771946998",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5673,
   "text": "Wtf",
   "text_entities": [
    {
     "type": "plain",
     "text": "Wtf"
    }
   ]
  },
  {
   "id": 5676,
   "type": "message",
   "date": "2026-02-24T23:30:11",
   "date_unixtime": "1771947011",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "1 ms",
   "text_entities": [
    {
     "type": "plain",
     "text": "1 ms"
    }
   ]
  },
  {
   "id": 5677,
   "type": "message",
   "date": "2026-02-24T23:30:13",
   "date_unixtime": "1771947013",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Wtf",
   "text_entities": [
    {
     "type": "plain",
     "text": "Wtf"
    }
   ]
  },
  {
   "id": 5678,
   "type": "message",
   "date": "2026-02-24T23:33:39",
   "date_unixtime": "1771947219",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I think around of 30% ppl use proxy. Most of others use zapret. I use Throne as a client (it's fork of nekoray/nekobox idk). Zapret can use a strategy that confuses tspu and allows you to bypass restrictions to blocked sites. You can just bruteforce configuration to find working ones but it doesn't hide your ip (obviously), it just modifies traffic. \"Zapret\" is a russian word \"restriction\" written in latin letters",
   "text_entities": [
    {
     "type": "plain",
     "text": "I think around of 30% ppl use proxy. Most of others use zapret. I use Throne as a client (it's fork of nekoray/nekobox idk). Zapret can use a strategy that confuses tspu and allows you to bypass restrictions to blocked sites. You can just bruteforce configuration to find working ones but it doesn't hide your ip (obviously), it just modifies traffic. \"Zapret\" is a russian word \"restriction\" written in latin letters"
    }
   ]
  },
  {
   "id": 5679,
   "type": "message",
   "date": "2026-02-24T23:36:09",
   "date_unixtime": "1771947369",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Ru play something like Genshin, ZZZ, Honkai, Arknights, Clash Royale, Brawl Stars, Mobile Legends",
   "text_entities": [
    {
     "type": "plain",
     "text": "Ru play something like Genshin, ZZZ, Honkai, Arknights, Clash Royale, Brawl Stars, Mobile Legends"
    }
   ]
  },
  {
   "id": 5680,
   "type": "message",
   "date": "2026-02-24T23:36:14",
   "date_unixtime": "1771947374",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5679,
   "text": "If you mean phone",
   "text_entities": [
    {
     "type": "plain",
     "text": "If you mean phone"
    }
   ]
  },
  {
   "id": 5681,
   "type": "message",
   "date": "2026-02-24T23:36:26",
   "date_unixtime": "1771947386",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_42@24-02-2026_23-36-26.jpg",
   "photo_file_size": 79056,
   "width": 812,
   "height": 998,
   "text": "I'm not a big gamer",
   "text_entities": [
    {
     "type": "plain",
     "text": "I'm not a big gamer"
    }
   ]
  },
  {
   "id": 5682,
   "type": "message",
   "date": "2026-02-24T23:37:25",
   "date_unixtime": "1771947445",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I play Genshin sometimes",
   "text_entities": [
    {
     "type": "plain",
     "text": "I play Genshin sometimes"
    }
   ]
  },
  {
   "id": 5683,
   "type": "message",
   "date": "2026-02-24T23:37:45",
   "date_unixtime": "1771947465",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "On PC ppl also play cs and dota a lot, league of legends",
   "text_entities": [
    {
     "type": "plain",
     "text": "On PC ppl also play cs and dota a lot, league of legends"
    }
   ]
  },
  {
   "id": 5684,
   "type": "message",
   "date": "2026-02-24T23:37:49",
   "date_unixtime": "1771947469",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Limbus company",
   "text_entities": [
    {
     "type": "plain",
     "text": "Limbus company"
    }
   ]
  },
  {
   "id": 5685,
   "type": "message",
   "date": "2026-02-24T23:41:21",
   "date_unixtime": "1771947681",
   "edited": "2026-02-24T23:41:45",
   "edited_unixtime": "1771947705",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5673,
   "text": [
    "Importing url. His site imports to \"Happ\" app but it connects with vless and can be imported to any other client like v2ray\n\nMy proxy is.. on vps I'm paying for. I bought vps, installed Alpine Linux, configured everything, built Xray-core and made a proxy server. It's vless+xhttp and uses ",
    {
     "type": "link",
     "text": "github.com"
    },
    " as a camouflage"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "Importing url. His site imports to \"Happ\" app but it connects with vless and can be imported to any other client like v2ray\n\nMy proxy is.. on vps I'm paying for. I bought vps, installed Alpine Linux, configured everything, built Xray-core and made a proxy server. It's vless+xhttp and uses "
    },
    {
     "type": "link",
     "text": "github.com"
    },
    {
     "type": "plain",
     "text": " as a camouflage"
    }
   ]
  },
  {
   "id": 5686,
   "type": "message",
   "date": "2026-02-24T23:42:10",
   "date_unixtime": "1771947730",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "i tried again with proxies off.\n\n",
    {
     "type": "pre",
     "text": " ~ % ping -c3 vk.com\nPING vk.com (198.18.0.19) 56(84) bytes of data.\n64 bytes from 198.18.0.19: icmp_seq=1 ttl=64 time=0.069 ms\n64 bytes from 198.18.0.19: icmp_seq=2 ttl=64 time=0.433 ms\n64 bytes from 198.18.0.19: icmp_seq=3 ttl=64 time=0.225 ms\n\n--- vk.com ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2049ms\nrtt min/avg/max/mdev = 0.069/0.242/0.433/0.149 ms\n ~ % ping -c3 google.com\nPING google.com (198.18.0.71) 56(84) bytes of data.\n64 bytes from 198.18.0.71: icmp_seq=1 ttl=64 time=0.077 ms\n64 bytes from 198.18.0.71: icmp_seq=2 ttl=64 time=0.192 ms\n64 bytes from 198.18.0.71: icmp_seq=3 ttl=64 time=0.274 ms\n\n--- google.com ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2047ms\nrtt min/avg/max/mdev = 0.077/0.181/0.274/0.080 ms\n ~ % curl google.com\ncurl: (52) Empty reply from server\n ~ % curl https://google.com\ncurl: (35) OpenSSL SSL_connect: SSL_ERROR_SYSCALL in connection to google.com:443\n ~ % curl https://1.1.1.1\ncurl: (35) OpenSSL SSL_connect: SSL_ERROR_SYSCALL in connection to 1.1.1.1:443",
     "language": ""
    },
    "\n\ni could no longer access tg, google. but ping still works. it seems that china gfw operates on different layer and ppl dont need something like zapret (you could not bypass something non exist). (idk much about interent theory)"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "i tried again with proxies off.\n\n"
    },
    {
     "type": "pre",
     "text": " ~ % ping -c3 vk.com\nPING vk.com (198.18.0.19) 56(84) bytes of data.\n64 bytes from 198.18.0.19: icmp_seq=1 ttl=64 time=0.069 ms\n64 bytes from 198.18.0.19: icmp_seq=2 ttl=64 time=0.433 ms\n64 bytes from 198.18.0.19: icmp_seq=3 ttl=64 time=0.225 ms\n\n--- vk.com ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2049ms\nrtt min/avg/max/mdev = 0.069/0.242/0.433/0.149 ms\n ~ % ping -c3 google.com\nPING google.com (198.18.0.71) 56(84) bytes of data.\n64 bytes from 198.18.0.71: icmp_seq=1 ttl=64 time=0.077 ms\n64 bytes from 198.18.0.71: icmp_seq=2 ttl=64 time=0.192 ms\n64 bytes from 198.18.0.71: icmp_seq=3 ttl=64 time=0.274 ms\n\n--- google.com ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2047ms\nrtt min/avg/max/mdev = 0.077/0.181/0.274/0.080 ms\n ~ % curl google.com\ncurl: (52) Empty reply from server\n ~ % curl https://google.com\ncurl: (35) OpenSSL SSL_connect: SSL_ERROR_SYSCALL in connection to google.com:443\n ~ % curl https://1.1.1.1\ncurl: (35) OpenSSL SSL_connect: SSL_ERROR_SYSCALL in connection to 1.1.1.1:443",
     "language": ""
    },
    {
     "type": "plain",
     "text": "\n\ni could no longer access tg, google. but ping still works. it seems that china gfw operates on different layer and ppl dont need something like zapret (you could not bypass something non exist). (idk much about interent theory)"
    }
   ]
  },
  {
   "id": 5687,
   "type": "message",
   "date": "2026-02-24T23:43:50",
   "date_unixtime": "1771947830",
   "edited": "2026-02-24T23:43:58",
   "edited_unixtime": "1771947838",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5678,
   "text": "People here either use vless+xhttp or hysteria2 as protocols",
   "text_entities": [
    {
     "type": "plain",
     "text": "People here either use vless+xhttp or hysteria2 as protocols"
    }
   ]
  },
  {
   "id": 5688,
   "type": "message",
   "date": "2026-02-24T23:46:19",
   "date_unixtime": "1771947979",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5686,
   "text": "Weird ip honestly",
   "text_entities": [
    {
     "type": "plain",
     "text": "Weird ip honestly"
    }
   ]
  },
  {
   "id": 5689,
   "type": "message",
   "date": "2026-02-24T23:46:23",
   "date_unixtime": "1771947983",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    {
     "type": "code",
     "text": "198.18.0.71"
    }
   ],
   "text_entities": [
    {
     "type": "code",
     "text": "198.18.0.71"
    }
   ]
  },
  {
   "id": 5690,
   "type": "message",
   "date": "2026-02-24T23:46:23",
   "date_unixtime": "1771947983",
   "edited": "2026-02-24T23:48:06",
   "edited_unixtime": "1771948086",
   "from": "f",
   "from_id": "user2095978602",
   "text": "... these are global popular games... so they can connect? and by saying gaming, i mean gaming need low latency. 100ms is unacceptable. and gaming need wide userbase.\n\nit implies ru can not only bypass and connect. and ru can play on low latency. and there are a lot of ppl doing this.",
   "text_entities": [
    {
     "type": "plain",
     "text": "... these are global popular games... so they can connect? and by saying gaming, i mean gaming need low latency. 100ms is unacceptable. and gaming need wide userbase.\n\nit implies ru can not only bypass and connect. and ru can play on low latency. and there are a lot of ppl doing this."
    }
   ]
  },
  {
   "id": 5691,
   "type": "message",
   "date": "2026-02-24T23:46:42",
   "date_unixtime": "1771948002",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "video_files/sticker.webm",
   "file_name": "sticker.webm",
   "file_size": 126575,
   "thumbnail": "video_files/sticker.webm_thumb.jpg",
   "thumbnail_file_size": 19314,
   "media_type": "sticker",
   "sticker_emoji": "🤔",
   "mime_type": "video/webm",
   "duration_seconds": 1,
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5692,
   "type": "message",
   "date": "2026-02-24T23:47:13",
   "date_unixtime": "1771948033",
   "from": "f",
   "from_id": "user2095978602",
   "file": "files/image_2026-02-24_23-47-08.png",
   "file_name": "image_2026-02-24_23-47-08.png",
   "file_size": 541348,
   "thumbnail": "files/image_2026-02-24_23-47-08.png_thumb.jpg",
   "thumbnail_file_size": 12446,
   "mime_type": "image/png",
   "width": 2560,
   "height": 1600,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5693,
   "type": "message",
   "date": "2026-02-24T23:49:01",
   "date_unixtime": "1771948141",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5690,
   "text": "They can connect mostly. Sometimes they have to bypass restrictions. I can't really tell anything about ping because I don't play games much but I can check the ping from PC to some server tomorrow. It's probably much better than from mobile internet",
   "text_entities": [
    {
     "type": "plain",
     "text": "They can connect mostly. Sometimes they have to bypass restrictions. I can't really tell anything about ping because I don't play games much but I can check the ping from PC to some server tomorrow. It's probably much better than from mobile internet"
    }
   ]
  },
  {
   "id": 5694,
   "type": "message",
   "date": "2026-02-24T23:51:12",
   "date_unixtime": "1771948272",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5690,
   "text": "Gov isn't really blocking any games",
   "text_entities": [
    {
     "type": "plain",
     "text": "Gov isn't really blocking any games"
    }
   ]
  },
  {
   "id": 5695,
   "type": "message",
   "date": "2026-02-24T23:51:17",
   "date_unixtime": "1771948277",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Its just that ah",
   "text_entities": [
    {
     "type": "plain",
     "text": "Its just that ah"
    }
   ]
  },
  {
   "id": 5696,
   "type": "message",
   "date": "2026-02-24T23:51:52",
   "date_unixtime": "1771948312",
   "from": "f",
   "from_id": "user2095978602",
   "text": "it uses whitelist. and games are on whitelist?",
   "text_entities": [
    {
     "type": "plain",
     "text": "it uses whitelist. and games are on whitelist?"
    }
   ]
  },
  {
   "id": 5697,
   "type": "message",
   "date": "2026-02-24T23:52:56",
   "date_unixtime": "1771948376",
   "edited": "2026-02-25T00:02:38",
   "edited_unixtime": "1771948958",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "They accidentally block some servers sometimes that prevent you from playing. And they don't usually unblock.\n\nSometimes some games block russian ppl themselves. brawl stars and clash royale do that but people just bypass using null's proxy (or own proxy)",
   "text_entities": [
    {
     "type": "plain",
     "text": "They accidentally block some servers sometimes that prevent you from playing. And they don't usually unblock.\n\nSometimes some games block russian ppl themselves. brawl stars and clash royale do that but people just bypass using null's proxy (or own proxy)"
    }
   ]
  },
  {
   "id": 5698,
   "type": "message",
   "date": "2026-02-24T23:53:14",
   "date_unixtime": "1771948394",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5696,
   "text": "Whitelist is only on mobile internet and only in specific areas",
   "text_entities": [
    {
     "type": "plain",
     "text": "Whitelist is only on mobile internet and only in specific areas"
    }
   ]
  },
  {
   "id": 5699,
   "type": "message",
   "date": "2026-02-24T23:53:42",
   "date_unixtime": "1771948422",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Idk why there is fkn whitelist around my home",
   "text_entities": [
    {
     "type": "plain",
     "text": "Idk why there is fkn whitelist around my home"
    }
   ]
  },
  {
   "id": 5700,
   "type": "message",
   "date": "2026-02-24T23:54:02",
   "date_unixtime": "1771948442",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "At my father's house everything is fine",
   "text_entities": [
    {
     "type": "plain",
     "text": "At my father's house everything is fine"
    }
   ]
  },
  {
   "id": 5701,
   "type": "message",
   "date": "2026-02-24T23:54:07",
   "date_unixtime": "1771948447",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Same as my previous house",
   "text_entities": [
    {
     "type": "plain",
     "text": "Same as my previous house"
    }
   ]
  },
  {
   "id": 5702,
   "type": "message",
   "date": "2026-02-24T23:55:37",
   "date_unixtime": "1771948537",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Sorry for overwhelming",
   "text_entities": [
    {
     "type": "plain",
     "text": "Sorry for overwhelming"
    }
   ]
  },
  {
   "id": 5703,
   "type": "message",
   "date": "2026-02-24T23:57:46",
   "date_unixtime": "1771948666",
   "edited": "2026-02-24T23:59:23",
   "edited_unixtime": "1771948763",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "1. Normally you can use internet fine. Only sites like twitter, insta, facebook, erotic sites, drugs sites, gore sites, youtube are blocked. Most of others are not. You can bypass restriction using proxy/zapret in this case\n\n2. In whitelist you can't use anything except gov approved sites. But whitelist is in specific regions yet and in specific areas. And I have seen it only on mobile internet yet",
   "text_entities": [
    {
     "type": "plain",
     "text": "1. Normally you can use internet fine. Only sites like twitter, insta, facebook, erotic sites, drugs sites, gore sites, youtube are blocked. Most of others are not. You can bypass restriction using proxy/zapret in this case\n\n2. In whitelist you can't use anything except gov approved sites. But whitelist is in specific regions yet and in specific areas. And I have seen it only on mobile internet yet"
    }
   ]
  },
  {
   "id": 5704,
   "type": "message",
   "date": "2026-02-25T00:00:21",
   "date_unixtime": "1771948821",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I hacked my neighbour's wifi and can use it well. There is no whitelist",
   "text_entities": [
    {
     "type": "plain",
     "text": "I hacked my neighbour's wifi and can use it well. There is no whitelist"
    }
   ]
  },
  {
   "id": 5705,
   "type": "message",
   "date": "2026-02-25T00:00:35",
   "date_unixtime": "1771948835",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "But I think it's bad to do",
   "text_entities": [
    {
     "type": "plain",
     "text": "But I think it's bad to do"
    }
   ]
  },
  {
   "id": 5706,
   "type": "message",
   "date": "2026-02-25T00:00:45",
   "date_unixtime": "1771948845",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "So I don't use it often and don't use it much",
   "text_entities": [
    {
     "type": "plain",
     "text": "So I don't use it often and don't use it much"
    }
   ]
  },
  {
   "id": 5707,
   "type": "message",
   "date": "2026-02-25T00:01:55",
   "date_unixtime": "1771948915",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I should pay to finally have internet installed in my apartment",
   "text_entities": [
    {
     "type": "plain",
     "text": "I should pay to finally have internet installed in my apartment"
    }
   ]
  },
  {
   "id": 5708,
   "type": "message",
   "date": "2026-02-25T00:02:13",
   "date_unixtime": "1771948933",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "But I can't decide to do that yet",
   "text_entities": [
    {
     "type": "plain",
     "text": "But I can't decide to do that yet"
    }
   ]
  },
  {
   "id": 5709,
   "type": "message",
   "date": "2026-02-25T00:04:01",
   "date_unixtime": "1771949041",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker.webp",
   "file_name": "sticker.webp",
   "file_size": 18240,
   "thumbnail": "stickers/sticker.webp_thumb.jpg",
   "thumbnail_file_size": 11102,
   "media_type": "sticker",
   "sticker_emoji": "🫥",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5710,
   "type": "message",
   "date": "2026-02-25T00:04:45",
   "date_unixtime": "1771949085",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I hate the fact that I pay every month for unlimited internet on my phone and I can't use it at my home",
   "text_entities": [
    {
     "type": "plain",
     "text": "I hate the fact that I pay every month for unlimited internet on my phone and I can't use it at my home"
    }
   ]
  },
  {
   "id": 5713,
   "type": "message",
   "date": "2026-02-25T00:38:52",
   "date_unixtime": "1771951132",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "what deck do you play on clash royale... my legacy acc ",
    {
     "type": "link",
     "text": "https://royaleapi.com/player/V20CRYJ9V"
    },
    " (some old data are no longer tracked, i no longer play on the global server). well i have my password of my neighbours either. i dont remember, maybe i brute forced (the password is from eight to one). how do you hack wifi."
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "what deck do you play on clash royale... my legacy acc "
    },
    {
     "type": "link",
     "text": "https://royaleapi.com/player/V20CRYJ9V"
    },
    {
     "type": "plain",
     "text": " (some old data are no longer tracked, i no longer play on the global server). well i have my password of my neighbours either. i dont remember, maybe i brute forced (the password is from eight to one). how do you hack wifi."
    }
   ]
  },
  {
   "id": 5714,
   "type": "message",
   "date": "2026-02-25T00:47:52",
   "date_unixtime": "1771951672",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I don't play clash royale anymore. A few years ago I played with Golem + Witch deck. And something with Inferno Dragon, skeletons (I don't remember). I played in Brawl Stars more but I don't really play now too\n\n> How do you hack\nI catched handshake. I know that isp there is \"Rostelekom\" and I know the pattern of their password (it's \"77\", then region number and then 7 digits). Then I brute forced it with hashcat, it took like a minute to brute pass for 2 neighbours",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't play clash royale anymore. A few years ago I played with Golem + Witch deck. And something with Inferno Dragon, skeletons (I don't remember). I played in Brawl Stars more but I don't really play now too\n\n> How do you hack\nI catched handshake. I know that isp there is \"Rostelekom\" and I know the pattern of their password (it's \"77\", then region number and then 7 digits). Then I brute forced it with hashcat, it took like a minute to brute pass for 2 neighbours"
    }
   ]
  },
  {
   "id": 5715,
   "type": "message",
   "date": "2026-02-25T00:48:48",
   "date_unixtime": "1771951728",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I only had handshakes for 2 APs",
   "text_entities": [
    {
     "type": "plain",
     "text": "I only had handshakes for 2 APs"
    }
   ]
  },
  {
   "id": 5716,
   "type": "message",
   "date": "2026-02-25T00:55:47",
   "date_unixtime": "1771952147",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Right now I only play sudoku, geometry dash and sometimes genshin impact",
   "text_entities": [
    {
     "type": "plain",
     "text": "Right now I only play sudoku, geometry dash and sometimes genshin impact"
    }
   ]
  },
  {
   "id": 5717,
   "type": "message",
   "date": "2026-02-25T00:57:27",
   "date_unixtime": "1771952247",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_43@25-02-2026_00-57-27.jpg",
   "photo_file_size": 310403,
   "width": 1920,
   "height": 1080,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5718,
   "type": "message",
   "date": "2026-02-25T00:59:34",
   "date_unixtime": "1771952374",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I have some visual novels and jrpgs installed but don't have time for them yet",
   "text_entities": [
    {
     "type": "plain",
     "text": "I have some visual novels and jrpgs installed but don't have time for them yet"
    }
   ]
  },
  {
   "id": 5719,
   "type": "message",
   "date": "2026-02-25T00:59:47",
   "date_unixtime": "1771952387",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I kinda don't like online games",
   "text_entities": [
    {
     "type": "plain",
     "text": "I kinda don't like online games"
    }
   ]
  },
  {
   "id": 5720,
   "type": "message",
   "date": "2026-02-25T00:59:58",
   "date_unixtime": "1771952398",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "It's always about grinding and not about playing",
   "text_entities": [
    {
     "type": "plain",
     "text": "It's always about grinding and not about playing"
    }
   ]
  },
  {
   "id": 5721,
   "type": "message",
   "date": "2026-02-25T01:00:30",
   "date_unixtime": "1771952430",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "The only game I enjoyed before is pokemon showdown. Which is just a free battle simulator with all pokemon metas and formats",
   "text_entities": [
    {
     "type": "plain",
     "text": "The only game I enjoyed before is pokemon showdown. Which is just a free battle simulator with all pokemon metas and formats"
    }
   ]
  },
  {
   "id": 5722,
   "type": "message",
   "date": "2026-02-25T01:00:41",
   "date_unixtime": "1771952441",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "You just build team and do battle",
   "text_entities": [
    {
     "type": "plain",
     "text": "You just build team and do battle"
    }
   ]
  },
  {
   "id": 5723,
   "type": "message",
   "date": "2026-02-25T01:00:55",
   "date_unixtime": "1771952455",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "But I got bored after years too",
   "text_entities": [
    {
     "type": "plain",
     "text": "But I got bored after years too"
    }
   ]
  },
  {
   "id": 5724,
   "type": "message",
   "date": "2026-02-25T01:07:53",
   "date_unixtime": "1771952873",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_44@25-02-2026_01-07-53.jpg",
   "photo_file_size": 126953,
   "width": 719,
   "height": 720,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5725,
   "type": "message",
   "date": "2026-02-25T01:07:53",
   "date_unixtime": "1771952873",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_45@25-02-2026_01-07-53.jpg",
   "photo_file_size": 107547,
   "width": 719,
   "height": 720,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5726,
   "type": "message",
   "date": "2026-02-25T01:38:43",
   "date_unixtime": "1771954723",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Btw there was a russian community called routerscan. They had a big database with a lot of APs (people were pentesting routers and upload all data: bssid, essid, ip ranges, passwords etc). I had an acc there. But it's down now. Some people scrapped this data and running their wifi map but it's seems not to be free",
   "text_entities": [
    {
     "type": "plain",
     "text": "Btw there was a russian community called routerscan. They had a big database with a lot of APs (people were pentesting routers and upload all data: bssid, essid, ip ranges, passwords etc). I had an acc there. But it's down now. Some people scrapped this data and running their wifi map but it's seems not to be free"
    }
   ]
  },
  {
   "id": 5727,
   "type": "message",
   "date": "2026-02-25T01:38:49",
   "date_unixtime": "1771954729",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "It's a long and big story",
   "text_entities": [
    {
     "type": "plain",
     "text": "It's a long and big story"
    }
   ]
  },
  {
   "id": 5728,
   "type": "message",
   "date": "2026-02-25T01:39:11",
   "date_unixtime": "1771954751",
   "edited": "2026-02-25T01:40:12",
   "edited_unixtime": "1771954812",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "A russian guy programmed windows app for pentesting routers and made a database and map with APs",
   "text_entities": [
    {
     "type": "plain",
     "text": "A russian guy programmed windows app for pentesting routers and made a database and map with APs"
    }
   ]
  },
  {
   "id": 5729,
   "type": "message",
   "date": "2026-02-25T01:39:35",
   "date_unixtime": "1771954775",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "FSB were checking his laptop a few years ago and all sources are gone",
   "text_entities": [
    {
     "type": "plain",
     "text": "FSB were checking his laptop a few years ago and all sources are gone"
    }
   ]
  },
  {
   "id": 5730,
   "type": "message",
   "date": "2026-02-25T01:41:26",
   "date_unixtime": "1771954886",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "A term hacking was not allowed in his chat. Only \"pentesting\". And there were rules like you can only use AP, you shouldn't change router's settings",
   "text_entities": [
    {
     "type": "plain",
     "text": "A term hacking was not allowed in his chat. Only \"pentesting\". And there were rules like you can only use AP, you shouldn't change router's settings"
    }
   ]
  },
  {
   "id": 5731,
   "type": "message",
   "date": "2026-02-25T01:41:28",
   "date_unixtime": "1771954888",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "And so on",
   "text_entities": [
    {
     "type": "plain",
     "text": "And so on"
    }
   ]
  },
  {
   "id": 5732,
   "type": "message",
   "date": "2026-02-25T01:42:34",
   "date_unixtime": "1771954954",
   "edited": "2026-02-25T01:43:04",
   "edited_unixtime": "1771954984",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "First it was free, then you had to send money as \"for support\" to get access and he was adding you to contacts and asking to share your phone number cuz there was problems with laws. Some people were using the db illegaly",
   "text_entities": [
    {
     "type": "plain",
     "text": "First it was free, then you had to send money as \"for support\" to get access and he was adding you to contacts and asking to share your phone number cuz there was problems with laws. Some people were using the db illegaly"
    }
   ]
  },
  {
   "id": 5733,
   "type": "message",
   "date": "2026-02-25T01:44:06",
   "date_unixtime": "1771955046",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_46@25-02-2026_01-44-06.jpg",
   "photo_file_size": 135103,
   "width": 591,
   "height": 1280,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5734,
   "type": "message",
   "date": "2026-02-25T01:44:17",
   "date_unixtime": "1771955057",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "The map was like that. You could see where is the AP",
   "text_entities": [
    {
     "type": "plain",
     "text": "The map was like that. You could see where is the AP"
    }
   ]
  },
  {
   "id": 5735,
   "type": "message",
   "date": "2026-02-25T01:46:13",
   "date_unixtime": "1771955173",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I pentested some aps when I was in another city and uploaded some APs too",
   "text_entities": [
    {
     "type": "plain",
     "text": "I pentested some aps when I was in another city and uploaded some APs too"
    }
   ]
  },
  {
   "id": 5736,
   "type": "message",
   "date": "2026-02-25T01:46:34",
   "date_unixtime": "1771955194",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "But my knowledge about internet things sucks too",
   "text_entities": [
    {
     "type": "plain",
     "text": "But my knowledge about internet things sucks too"
    }
   ]
  },
  {
   "id": 5737,
   "type": "message",
   "date": "2026-02-25T01:47:28",
   "date_unixtime": "1771955248",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "But as Socrates say it's not bad to not know something. It's bad to not do anything about that. I will learn more in the future",
   "text_entities": [
    {
     "type": "plain",
     "text": "But as Socrates say it's not bad to not know something. It's bad to not do anything about that. I will learn more in the future"
    }
   ]
  },
  {
   "id": 5738,
   "type": "message",
   "date": "2026-02-25T01:53:07",
   "date_unixtime": "1771955587",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I got my esp32 M5 stick and can get some more handshakes with it by being close to APs. Then try to brute force. But idk, I don't really want to do anything yet",
   "text_entities": [
    {
     "type": "plain",
     "text": "I got my esp32 M5 stick and can get some more handshakes with it by being close to APs. Then try to brute force. But idk, I don't really want to do anything yet"
    }
   ]
  },
  {
   "id": 5739,
   "type": "message",
   "date": "2026-02-25T01:53:54",
   "date_unixtime": "1771955634",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_47@25-02-2026_01-53-54.jpg",
   "photo_file_size": 305956,
   "width": 2560,
   "height": 1920,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5740,
   "type": "message",
   "date": "2026-02-25T01:55:45",
   "date_unixtime": "1771955745",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I wanted to send some old photos of the church and city today but couldn't find anywhere on my laptop. Seems I decided to delete everything",
   "text_entities": [
    {
     "type": "plain",
     "text": "I wanted to send some old photos of the church and city today but couldn't find anywhere on my laptop. Seems I decided to delete everything"
    }
   ]
  },
  {
   "id": 5741,
   "type": "message",
   "date": "2026-02-25T01:56:00",
   "date_unixtime": "1771955760",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (15).webp",
   "file_name": "sticker.webp",
   "file_size": 52952,
   "thumbnail": "stickers/sticker (15).webp_thumb.jpg",
   "thumbnail_file_size": 27288,
   "media_type": "sticker",
   "sticker_emoji": "😭",
   "mime_type": "image/webp",
   "width": 489,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5742,
   "type": "message",
   "date": "2026-02-25T01:58:50",
   "date_unixtime": "1771955930",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Some people are weird",
   "text_entities": [
    {
     "type": "plain",
     "text": "Some people are weird"
    }
   ]
  },
  {
   "id": 5743,
   "type": "message",
   "date": "2026-02-25T01:59:09",
   "date_unixtime": "1771955949",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I sent a photo around the church to my mexician friend and he just sent my location in response",
   "text_entities": [
    {
     "type": "plain",
     "text": "I sent a photo around the church to my mexician friend and he just sent my location in response"
    }
   ]
  },
  {
   "id": 5744,
   "type": "message",
   "date": "2026-02-25T02:09:24",
   "date_unixtime": "1771956564",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_48@25-02-2026_02-09-24.jpg",
   "photo_file_size": 147835,
   "width": 720,
   "height": 1280,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5745,
   "type": "message",
   "date": "2026-02-25T02:09:24",
   "date_unixtime": "1771956564",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_49@25-02-2026_02-09-24.jpg",
   "photo_file_size": 159016,
   "width": 1280,
   "height": 720,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5746,
   "type": "message",
   "date": "2026-02-25T02:09:24",
   "date_unixtime": "1771956564",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_50@25-02-2026_02-09-24.jpg",
   "photo_file_size": 150702,
   "width": 1280,
   "height": 720,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5747,
   "type": "message",
   "date": "2026-02-25T02:09:24",
   "date_unixtime": "1771956564",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_51@25-02-2026_02-09-24.jpg",
   "photo_file_size": 301046,
   "width": 1280,
   "height": 960,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5748,
   "type": "message",
   "date": "2026-02-25T02:09:41",
   "date_unixtime": "1771956581",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I only found these photos in one chat",
   "text_entities": [
    {
     "type": "plain",
     "text": "I only found these photos in one chat"
    }
   ]
  },
  {
   "id": 5749,
   "type": "message",
   "date": "2026-02-25T02:10:36",
   "date_unixtime": "1771956636",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "But it's not the ones I wanted to share",
   "text_entities": [
    {
     "type": "plain",
     "text": "But it's not the ones I wanted to share"
    }
   ]
  },
  {
   "id": 5770,
   "type": "message",
   "date": "2026-02-25T16:52:28",
   "date_unixtime": "1772009548",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_52@25-02-2026_16-52-28.jpg",
   "photo_file_size": 79019,
   "width": 1280,
   "height": 720,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5771,
   "type": "message",
   "date": "2026-02-25T16:52:58",
   "date_unixtime": "1772009578",
   "edited": "2026-02-25T16:53:21",
   "edited_unixtime": "1772009601",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Flatpak Chrome: 12.0\nFlatpak Firefox: 10.7\nNative Firefox: 8.66\nNative Chromium: 7.49",
   "text_entities": [
    {
     "type": "plain",
     "text": "Flatpak Chrome: 12.0\nFlatpak Firefox: 10.7\nNative Firefox: 8.66\nNative Chromium: 7.49"
    }
   ]
  },
  {
   "id": 5773,
   "type": "message",
   "date": "2026-02-25T23:50:53",
   "date_unixtime": "1772034653",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5743,
   "text": "maybe he plays geoguessor. i have an idea of listing all churches in Yekaterinburg and compare one by one on google map street view. but as he finds fast he must have played some strategies like leveraging the vegetation and the style of creations built by humans. idk how you find friends around the world. for example, me. i remember you search. you browse (idk what on my profile could be related to search). and you find the tg (even if i dont provide tg on my first page). when i surf twitter, i see some ppl put dm welcomed on bio, i could imagine if i send dm i could have some frnds. but i wont. because i dont have something to say. actually ive dmed some ppl. nothing else than the resume (what are you working on, age, education/research field), the hobbies/games, festivals/wishes. and for social ppl sometimes they have blog/github (maybe with resume on it or github username/username) and i dont even need to ask. were i you i wont have said something like \"are you real human/dont wanna talk?\". i wont say it's good or bad to do that, but as i kind of agree with no meta/no hello, maybe just i wont start a conversation.",
   "text_entities": [
    {
     "type": "plain",
     "text": "maybe he plays geoguessor. i have an idea of listing all churches in Yekaterinburg and compare one by one on google map street view. but as he finds fast he must have played some strategies like leveraging the vegetation and the style of creations built by humans. idk how you find friends around the world. for example, me. i remember you search. you browse (idk what on my profile could be related to search). and you find the tg (even if i dont provide tg on my first page). when i surf twitter, i see some ppl put dm welcomed on bio, i could imagine if i send dm i could have some frnds. but i wont. because i dont have something to say. actually ive dmed some ppl. nothing else than the resume (what are you working on, age, education/research field), the hobbies/games, festivals/wishes. and for social ppl sometimes they have blog/github (maybe with resume on it or github username/username) and i dont even need to ask. were i you i wont have said something like \"are you real human/dont wanna talk?\". i wont say it's good or bad to do that, but as i kind of agree with no meta/no hello, maybe just i wont start a conversation."
    }
   ]
  },
  {
   "id": 5774,
   "type": "message",
   "date": "2026-02-26T01:24:43",
   "date_unixtime": "1772040283",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "He probably just reverse-searched the image. But I still think it’s weird\n\nI just like talking to people I find interesting. I check their profile, pfps, posts, and messages to get a sense of who they are. Then I decide if I like them in some way and message them if I do. Not often and not always though. I liked your Yosuga no Sora pfp, the fact that you’re Chinese, and some of the things you mentioned in your notes. I thought you seemed like a cool person, and I’d like to get to know you. And I wrote to you",
   "text_entities": [
    {
     "type": "plain",
     "text": "He probably just reverse-searched the image. But I still think it’s weird\n\nI just like talking to people I find interesting. I check their profile, pfps, posts, and messages to get a sense of who they are. Then I decide if I like them in some way and message them if I do. Not often and not always though. I liked your Yosuga no Sora pfp, the fact that you’re Chinese, and some of the things you mentioned in your notes. I thought you seemed like a cool person, and I’d like to get to know you. And I wrote to you"
    }
   ]
  },
  {
   "id": 5775,
   "type": "message",
   "date": "2026-02-26T01:24:47",
   "date_unixtime": "1772040287",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (16).webp",
   "file_name": "sticker.webp",
   "file_size": 22286,
   "thumbnail": "stickers/sticker (16).webp_thumb.jpg",
   "thumbnail_file_size": 13342,
   "media_type": "sticker",
   "sticker_emoji": "😕",
   "mime_type": "image/webp",
   "width": 429,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5776,
   "type": "message",
   "date": "2026-02-26T01:31:07",
   "date_unixtime": "1772040667",
   "edited": "2026-02-26T01:46:00",
   "edited_unixtime": "1772041560",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "And I have already explained some of the things before. Like, how did I find your profile? I wasn't even looking for any ppl to talk with. I was just trying find cool open source projects related to genshin impact. But instead of that I accidentally found your blog because it has \"genshin\" in markdown. I liked you and your blog. And I decided to write to you. Maybe that's a destiny?",
   "text_entities": [
    {
     "type": "plain",
     "text": "And I have already explained some of the things before. Like, how did I find your profile? I wasn't even looking for any ppl to talk with. I was just trying find cool open source projects related to genshin impact. But instead of that I accidentally found your blog because it has \"genshin\" in markdown. I liked you and your blog. And I decided to write to you. Maybe that's a destiny?"
    }
   ]
  },
  {
   "id": 5777,
   "type": "message",
   "date": "2026-02-26T01:31:25",
   "date_unixtime": "1772040685",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (17).webp",
   "file_name": "sticker.webp",
   "file_size": 27436,
   "thumbnail": "stickers/sticker (17).webp_thumb.jpg",
   "thumbnail_file_size": 14638,
   "media_type": "sticker",
   "sticker_emoji": "😁",
   "mime_type": "image/webp",
   "width": 512,
   "height": 401,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5778,
   "type": "message",
   "date": "2026-02-26T01:38:40",
   "date_unixtime": "1772041120",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I message and try to talk to people I find interesting or different in a good way. It might be because of their taste, or maybe because of an unusual thoughts they shared. But I don't do it often. Right now I have enough of communication in my life and don't need anyone else",
   "text_entities": [
    {
     "type": "plain",
     "text": "I message and try to talk to people I find interesting or different in a good way. It might be because of their taste, or maybe because of an unusual thoughts they shared. But I don't do it often. Right now I have enough of communication in my life and don't need anyone else"
    }
   ]
  },
  {
   "id": 5779,
   "type": "message",
   "date": "2026-02-26T01:50:29",
   "date_unixtime": "1772041829",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5773,
   "text": "I think it’s boring to start a conversation so formally. I didn’t message you for a business-like conversation. I messaged you because I wanted to become friends",
   "text_entities": [
    {
     "type": "plain",
     "text": "I think it’s boring to start a conversation so formally. I didn’t message you for a business-like conversation. I messaged you because I wanted to become friends"
    }
   ]
  },
  {
   "id": 5780,
   "type": "message",
   "date": "2026-02-26T02:00:24",
   "date_unixtime": "1772042424",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5770,
   "text": [
    "I installed Chimera Linux and don't really like it's logo. And the fact it uses dinit as an init... But I will keep it for now\n\nAnd I just realized I don’t need to use windows on a pc to practice masm. Now I assemble .asm files with ",
    {
     "type": "code",
     "text": "uasm -coff"
    },
    " and link them with ",
    {
     "type": "code",
     "text": "ld.lld"
    },
    " against mingw's kernel32.dll and user32.dll, and I can run the .exe normally via wine. Now it's even easier and faster than it was on windows"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "I installed Chimera Linux and don't really like it's logo. And the fact it uses dinit as an init... But I will keep it for now\n\nAnd I just realized I don’t need to use windows on a pc to practice masm. Now I assemble .asm files with "
    },
    {
     "type": "code",
     "text": "uasm -coff"
    },
    {
     "type": "plain",
     "text": " and link them with "
    },
    {
     "type": "code",
     "text": "ld.lld"
    },
    {
     "type": "plain",
     "text": " against mingw's kernel32.dll and user32.dll, and I can run the .exe normally via wine. Now it's even easier and faster than it was on windows"
    }
   ]
  },
  {
   "id": 5781,
   "type": "message",
   "date": "2026-02-26T02:01:35",
   "date_unixtime": "1772042495",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I talk too much",
   "text_entities": [
    {
     "type": "plain",
     "text": "I talk too much"
    }
   ]
  },
  {
   "id": 5782,
   "type": "message",
   "date": "2026-02-27T10:37:11",
   "date_unixtime": "1772159831",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Is everything okay?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Is everything okay?"
    }
   ]
  },
  {
   "id": 5783,
   "type": "message",
   "date": "2026-02-27T10:37:36",
   "date_unixtime": "1772159856",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "You stopped to make new commits and you aren't appearing online",
   "text_entities": [
    {
     "type": "plain",
     "text": "You stopped to make new commits and you aren't appearing online"
    }
   ]
  },
  {
   "id": 5784,
   "type": "message",
   "date": "2026-02-27T19:35:26",
   "date_unixtime": "1772192126",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I use Ubuntu 24. Everything is default and obvious, easy to reproduce. Most time if I don't wanna do something special I just go on the proven way. \n\nI haven't heard that linux distro. Idk how you know this and why you choose. \n\nPersonally I don't think masm is useful. But as a university subject, there's nothing wrong to learn any skill. In a practical sense whatever you wanna do you can start with a modern programming language and a boring tech stack if you just want things to work.\n\nThe world is connected so theoretically everyone is just a few clicks away. Although I don't have seo optimization and I don't put my self intro or resume or contact on the front page of my profile, I think it's still possible to reach me. Some ppl just refollow everyone.\n\nAnd it seems my status is down. Thanks for reporting, I will check the logs and fix.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I use Ubuntu 24. Everything is default and obvious, easy to reproduce. Most time if I don't wanna do something special I just go on the proven way. \n\nI haven't heard that linux distro. Idk how you know this and why you choose. \n\nPersonally I don't think masm is useful. But as a university subject, there's nothing wrong to learn any skill. In a practical sense whatever you wanna do you can start with a modern programming language and a boring tech stack if you just want things to work.\n\nThe world is connected so theoretically everyone is just a few clicks away. Although I don't have seo optimization and I don't put my self intro or resume or contact on the front page of my profile, I think it's still possible to reach me. Some ppl just refollow everyone.\n\nAnd it seems my status is down. Thanks for reporting, I will check the logs and fix."
    }
   ]
  },
  {
   "id": 5785,
   "type": "message",
   "date": "2026-02-27T19:37:32",
   "date_unixtime": "1772192252",
   "from": "f",
   "from_id": "user2095978602",
   "photo": "photos/photo_53@27-02-2026_19-37-32.jpg",
   "photo_file_size": 406452,
   "width": 2560,
   "height": 1920,
   "text": "When it fails to boot a few days ago before I reinstall everything.",
   "text_entities": [
    {
     "type": "plain",
     "text": "When it fails to boot a few days ago before I reinstall everything."
    }
   ]
  },
  {
   "id": 5792,
   "type": "message",
   "date": "2026-02-27T19:48:52",
   "date_unixtime": "1772192932",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Dark choco.. not bad",
   "text_entities": [
    {
     "type": "plain",
     "text": "Dark choco.. not bad"
    }
   ]
  },
  {
   "id": 5793,
   "type": "message",
   "date": "2026-02-27T19:48:57",
   "date_unixtime": "1772192937",
   "edited": "2026-02-27T20:07:28",
   "edited_unixtime": "1772194048",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Cute plushie",
   "text_entities": [
    {
     "type": "plain",
     "text": "Cute plushie"
    }
   ]
  },
  {
   "id": 5794,
   "type": "message",
   "date": "2026-02-27T19:49:42",
   "date_unixtime": "1772192982",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "You don't have chinese characters on the keyboard? Is that how it supposed to be? Isn't it hard to write text? Idk about chinese keyboards",
   "text_entities": [
    {
     "type": "plain",
     "text": "You don't have chinese characters on the keyboard? Is that how it supposed to be? Isn't it hard to write text? Idk about chinese keyboards"
    }
   ]
  },
  {
   "id": 5795,
   "type": "message",
   "date": "2026-02-27T19:50:13",
   "date_unixtime": "1772193013",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5785,
   "text": "Couldn't you just solve a problem that made it unbootable?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Couldn't you just solve a problem that made it unbootable?"
    }
   ]
  },
  {
   "id": 5796,
   "type": "message",
   "date": "2026-02-27T19:50:59",
   "date_unixtime": "1772193059",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I couldn't boot Chimera Linux right after installation for some reason. Booted manually from grub shell, ran grub update and everything is fine now",
   "text_entities": [
    {
     "type": "plain",
     "text": "I couldn't boot Chimera Linux right after installation for some reason. Booted manually from grub shell, ran grub update and everything is fine now"
    }
   ]
  },
  {
   "id": 5818,
   "type": "message",
   "date": "2026-02-27T19:53:54",
   "date_unixtime": "1772193234",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5794,
   "text": "lol. Do you have russian on keyboard?",
   "text_entities": [
    {
     "type": "plain",
     "text": "lol. Do you have russian on keyboard?"
    }
   ]
  },
  {
   "id": 5819,
   "type": "message",
   "date": "2026-02-27T19:55:21",
   "date_unixtime": "1772193321",
   "from": "f",
   "from_id": "user2095978602",
   "text": "You can do some research about how many Chinese characters are there. Actually there are some existing unrealistic proof of concept in this field. \n\nThe conclusion is fcitx.",
   "text_entities": [
    {
     "type": "plain",
     "text": "You can do some research about how many Chinese characters are there. Actually there are some existing unrealistic proof of concept in this field. \n\nThe conclusion is fcitx."
    }
   ]
  },
  {
   "id": 5820,
   "type": "message",
   "date": "2026-02-27T19:56:16",
   "date_unixtime": "1772193376",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "photo": "photos/photo_54@27-02-2026_19-56-16.jpg",
   "photo_file_size": 44008,
   "width": 845,
   "height": 314,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5821,
   "type": "message",
   "date": "2026-02-27T19:56:29",
   "date_unixtime": "1772193389",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5819,
   "text": "Hm",
   "text_entities": [
    {
     "type": "plain",
     "text": "Hm"
    }
   ]
  },
  {
   "id": 5822,
   "type": "message",
   "date": "2026-02-27T19:56:47",
   "date_unixtime": "1772193407",
   "edited": "2026-02-27T20:08:39",
   "edited_unixtime": "1772194119",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I don't know much about Chinese/Japanese lang systems",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't know much about Chinese/Japanese lang systems"
    }
   ]
  },
  {
   "id": 5823,
   "type": "message",
   "date": "2026-02-27T19:57:05",
   "date_unixtime": "1772193425",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "But as for Japanese I have seen there jap characters on the keyboard",
   "text_entities": [
    {
     "type": "plain",
     "text": "But as for Japanese I have seen there jap characters on the keyboard"
    }
   ]
  },
  {
   "id": 5824,
   "type": "message",
   "date": "2026-02-27T19:57:37",
   "date_unixtime": "1772193457",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5819,
   "text": "I got you",
   "text_entities": [
    {
     "type": "plain",
     "text": "I got you"
    }
   ]
  },
  {
   "id": 5826,
   "type": "message",
   "date": "2026-02-27T19:58:45",
   "date_unixtime": "1772193525",
   "edited": "2026-02-27T20:09:56",
   "edited_unixtime": "1772194196",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5784,
   "text": "It's not popular and it's very uncommon distro. They use Musl as libc, dinit as init, llvm for building all packages, package receipts similar to Alpine Linux, busybox and some BSD-tools to make distro lightweight and more secure. Why I choose it? Out of curiosity. I could say that I just want to try something uncommon. And I like llvm better than gcc but there is not much distros that build packages with llvm tools",
   "text_entities": [
    {
     "type": "plain",
     "text": "It's not popular and it's very uncommon distro. They use Musl as libc, dinit as init, llvm for building all packages, package receipts similar to Alpine Linux, busybox and some BSD-tools to make distro lightweight and more secure. Why I choose it? Out of curiosity. I could say that I just want to try something uncommon. And I like llvm better than gcc but there is not much distros that build packages with llvm tools"
    }
   ]
  },
  {
   "id": 5827,
   "type": "message",
   "date": "2026-02-27T20:03:08",
   "date_unixtime": "1772193788",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5784,
   "text": "Masm is still an \"assembly language\". Knowing masm I can easily switch to any other asm (nasm/fasm/uasm ...). I need assembly and computer architecture cuz 1. i love it; 2. its interesting; 3. i need it for reverse-engineering and my future job",
   "text_entities": [
    {
     "type": "plain",
     "text": "Masm is still an \"assembly language\". Knowing masm I can easily switch to any other asm (nasm/fasm/uasm ...). I need assembly and computer architecture cuz 1. i love it; 2. its interesting; 3. i need it for reverse-engineering and my future job"
    }
   ]
  },
  {
   "id": 5828,
   "type": "message",
   "date": "2026-02-27T20:03:54",
   "date_unixtime": "1772193834",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 5784,
   "text": "i thought you were pushing commits manually",
   "text_entities": [
    {
     "type": "plain",
     "text": "i thought you were pushing commits manually"
    }
   ]
  },
  {
   "id": 5829,
   "type": "message",
   "date": "2026-02-27T20:19:07",
   "date_unixtime": "1772194747",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (18).webp",
   "file_name": "sticker.webp",
   "file_size": 27946,
   "thumbnail": "stickers/sticker (18).webp_thumb.jpg",
   "thumbnail_file_size": 14234,
   "media_type": "sticker",
   "sticker_emoji": "🤨",
   "mime_type": "image/webp",
   "width": 512,
   "height": 503,
   "text": "",
   "text_entities": []
  },
  {
   "id": 5830,
   "type": "message",
   "date": "2026-02-27T20:19:24",
   "date_unixtime": "1772194764",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Btw, do you export everything from this chat somewhere?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Btw, do you export everything from this chat somewhere?"
    }
   ]
  },
  {
   "id": 5831,
   "type": "message",
   "date": "2026-02-27T20:32:09",
   "date_unixtime": "1772195529",
   "edited": "2026-02-27T20:35:05",
   "edited_unixtime": "1772195705",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "How do you use everything you save? I don’t mean what you could potentially do with the data. I mean what you actually, really do with it (except storing). Were there any real cases for this data to be useful?",
   "text_entities": [
    {
     "type": "plain",
     "text": "How do you use everything you save? I don’t mean what you could potentially do with the data. I mean what you actually, really do with it (except storing). Were there any real cases for this data to be useful?"
    }
   ]
  },
  {
   "id": 5832,
   "type": "message",
   "date": "2026-02-27T20:54:55",
   "date_unixtime": "1772196895",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I wonder do you get so bored with the conversation, or is it hard for you to reply, or are you just not interested from the start, that you can ghost for several days",
   "text_entities": [
    {
     "type": "plain",
     "text": "I wonder do you get so bored with the conversation, or is it hard for you to reply, or are you just not interested from the start, that you can ghost for several days"
    }
   ]
  },
  {
   "id": 5899,
   "type": "message",
   "date": "2026-03-01T17:03:03",
   "date_unixtime": "1772355783",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5831,
   "text": "I often use vscode built-in search. It's fast and local. I sometimes reflect on my past experiences and observations.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I often use vscode built-in search. It's fast and local. I sometimes reflect on my past experiences and observations."
    }
   ]
  },
  {
   "id": 5900,
   "type": "message",
   "date": "2026-03-01T17:04:01",
   "date_unixtime": "1772355841",
   "edited": "2026-03-02T02:45:30",
   "edited_unixtime": "1772390730",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5832,
   "text": "I have my life. Sometimes I'm free.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I have my life. Sometimes I'm free."
    }
   ]
  },
  {
   "id": 5905,
   "type": "message",
   "date": "2026-03-03T19:07:15",
   "date_unixtime": "1772536035",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 5831,
   "text": "Yes. Telegram search feature sucks. Like in your last msg, you have wonder. You search won. It won't appear. \n\nFollowing the unix philosophy, text is good as it's easy to do things with it. \n\nAnd telegram uses progressive loading, you can't navigate to the first message in one move, like pushing the scroll bar to the beginning. \n\nIt might not be very often. But it's really common if you wanna retrieve or refer to something. I'm not just saying messages. \n\nIt cam be code, document, whatever. Being local. Being text. Keep it simple stupid. It's generally good. \n\nYou can also have some automation if you like.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Yes. Telegram search feature sucks. Like in your last msg, you have wonder. You search won. It won't appear. \n\nFollowing the unix philosophy, text is good as it's easy to do things with it. \n\nAnd telegram uses progressive loading, you can't navigate to the first message in one move, like pushing the scroll bar to the beginning. \n\nIt might not be very often. But it's really common if you wanna retrieve or refer to something. I'm not just saying messages. \n\nIt cam be code, document, whatever. Being local. Being text. Keep it simple stupid. It's generally good. \n\nYou can also have some automation if you like."
    }
   ]
  },
  {
   "id": 6003,
   "type": "message",
   "date": "2026-03-05T20:28:14",
   "date_unixtime": "1772713694",
   "edited": "2026-03-05T20:28:55",
   "edited_unixtime": "1772713735",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Have you used ai to code? What do you think would be the optimal workflow.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Have you used ai to code? What do you think would be the optimal workflow."
    }
   ]
  },
  {
   "id": 6006,
   "type": "message",
   "date": "2026-03-05T21:11:18",
   "date_unixtime": "1772716278",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I’ve never used ai for a full project. I usually write the code myself and just ask for specific code snippets, examples, suggestions on how to make variable names clearer, or how I could optimize specific parts of the code.\n\nFor example, last time I had a branch that checked a value in assembly, and I didn’t realize myself that I could remove all the jump & compare instructions and simply multiply the value and add it to a register, which improved performance. The ai also suggested a way to reduce multiple comparisons to just one by “shifting the range\". Jump instructions affect performance.\n\nIf I wrote the code fully with AI, I would still have to check it myself - look for vulnerabilities, find possible ways to improve performance, and change the code style so it matches my own. I’m not really an ai coder and can't say anything about the workflow. The only things I notice from reading the news are that: 1. ai sometimes generates code with worse performance; 2. ai can produce more vulnerable code, so you need to recheck everything for security issues, since leaks seem to happen quite often nowadays with “vibecoding” projects. I think this is a topic that can be explored through discussion, where we can arrive at some conclusions, starting from the idea that AI, by design, cannot write perfect code for something complex",
   "text_entities": [
    {
     "type": "plain",
     "text": "I’ve never used ai for a full project. I usually write the code myself and just ask for specific code snippets, examples, suggestions on how to make variable names clearer, or how I could optimize specific parts of the code.\n\nFor example, last time I had a branch that checked a value in assembly, and I didn’t realize myself that I could remove all the jump & compare instructions and simply multiply the value and add it to a register, which improved performance. The ai also suggested a way to reduce multiple comparisons to just one by “shifting the range\". Jump instructions affect performance.\n\nIf I wrote the code fully with AI, I would still have to check it myself - look for vulnerabilities, find possible ways to improve performance, and change the code style so it matches my own. I’m not really an ai coder and can't say anything about the workflow. The only things I notice from reading the news are that: 1. ai sometimes generates code with worse performance; 2. ai can produce more vulnerable code, so you need to recheck everything for security issues, since leaks seem to happen quite often nowadays with “vibecoding” projects. I think this is a topic that can be explored through discussion, where we can arrive at some conclusions, starting from the idea that AI, by design, cannot write perfect code for something complex"
    }
   ]
  },
  {
   "id": 6007,
   "type": "message",
   "date": "2026-03-05T21:11:19",
   "date_unixtime": "1772716279",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I actually dreamed about you today, and a friend suggested that I message you about the dream, but I thought you probably didn’t really want to talk\n\nThe dream:\nIt was some kind of strange, game-like world. You were petite and young. I had to rescue you from some kind of captivity. On the way, I was climbing through various structures with moving mechanisms in the middle of the sea. In our chat, for some reason, all the messages had been deleted by you, and you were writing that you wanted to be rescued from captivity. I don’t remember the rest. Funny dream, and it’s strange that I even had it",
   "text_entities": [
    {
     "type": "plain",
     "text": "I actually dreamed about you today, and a friend suggested that I message you about the dream, but I thought you probably didn’t really want to talk\n\nThe dream:\nIt was some kind of strange, game-like world. You were petite and young. I had to rescue you from some kind of captivity. On the way, I was climbing through various structures with moving mechanisms in the middle of the sea. In our chat, for some reason, all the messages had been deleted by you, and you were writing that you wanted to be rescued from captivity. I don’t remember the rest. Funny dream, and it’s strange that I even had it"
    }
   ]
  },
  {
   "id": 6008,
   "type": "message",
   "date": "2026-03-05T21:16:53",
   "date_unixtime": "1772716613",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (19).webp",
   "file_name": "sticker.webp",
   "file_size": 22154,
   "thumbnail": "stickers/sticker (19).webp_thumb.jpg",
   "thumbnail_file_size": 12690,
   "media_type": "sticker",
   "sticker_emoji": "🤨",
   "mime_type": "image/webp",
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 6142,
   "type": "message",
   "date": "2026-03-08T16:55:34",
   "date_unixtime": "1772960134",
   "edited": "2026-03-08T16:56:26",
   "edited_unixtime": "1772960186",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "What happened with your pfp",
   "text_entities": [
    {
     "type": "plain",
     "text": "What happened with your pfp"
    }
   ]
  },
  {
   "id": 6214,
   "type": "message",
   "date": "2026-03-08T17:03:21",
   "date_unixtime": "1772960601",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "1c1b20",
   "text_entities": [
    {
     "type": "plain",
     "text": "1c1b20"
    }
   ]
  },
  {
   "id": 6307,
   "type": "message",
   "date": "2026-03-13T18:18:20",
   "date_unixtime": "1773397100",
   "from": "f",
   "from_id": "user2095978602",
   "text": "i simplified things. name. pfp. bio. and about the color. it's the color you will see on material design 3 guidelines. for example, when you open google search on dark mode, you could see it on the background maybe. about ai, i still agree they are immature. some ppl see ai as force multipliers like if you give it enough time tokens workflows instructions it will work out and write good code, or do anything a human can do with a computer with quality. but it's unfalsifiable. and i have not see good examples of it proven without human in the loop. let's see what will happen.",
   "text_entities": [
    {
     "type": "plain",
     "text": "i simplified things. name. pfp. bio. and about the color. it's the color you will see on material design 3 guidelines. for example, when you open google search on dark mode, you could see it on the background maybe. about ai, i still agree they are immature. some ppl see ai as force multipliers like if you give it enough time tokens workflows instructions it will work out and write good code, or do anything a human can do with a computer with quality. but it's unfalsifiable. and i have not see good examples of it proven without human in the loop. let's see what will happen."
    }
   ]
  },
  {
   "id": 6308,
   "type": "message",
   "date": "2026-03-13T18:58:47",
   "date_unixtime": "1773399527",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "It took so long to answer",
   "text_entities": [
    {
     "type": "plain",
     "text": "It took so long to answer"
    }
   ]
  },
  {
   "id": 6309,
   "type": "message",
   "date": "2026-03-13T18:59:12",
   "date_unixtime": "1773399552",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "file": "stickers/sticker (20).webp",
   "file_name": "sticker.webp",
   "file_size": 26280,
   "thumbnail": "stickers/sticker (20).webp_thumb.jpg",
   "thumbnail_file_size": 15132,
   "media_type": "sticker",
   "sticker_emoji": "🧸",
   "mime_type": "image/webp",
   "width": 512,
   "height": 498,
   "text": "",
   "text_entities": []
  },
  {
   "id": 6310,
   "type": "message",
   "date": "2026-03-13T19:03:35",
   "date_unixtime": "1773399815",
   "edited": "2026-03-13T19:13:32",
   "edited_unixtime": "1773400412",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I think it's awful. I mean, it looks like that from the other side. I see your pfp. It looks like a black circle. The first things I think about are that you are in some kind of depressive stage, you are trying to hide yourself from others, and so on. Someone would barely think that it's a color from some material design. Usually a pfp is a way to introduce yourself to others via the vibes the image gives.\n\nBut this is just me sharing my thoughts. It probably doesn't matter to you anyway",
   "text_entities": [
    {
     "type": "plain",
     "text": "I think it's awful. I mean, it looks like that from the other side. I see your pfp. It looks like a black circle. The first things I think about are that you are in some kind of depressive stage, you are trying to hide yourself from others, and so on. Someone would barely think that it's a color from some material design. Usually a pfp is a way to introduce yourself to others via the vibes the image gives.\n\nBut this is just me sharing my thoughts. It probably doesn't matter to you anyway"
    }
   ]
  },
  {
   "id": 6311,
   "type": "message",
   "date": "2026-03-13T19:04:46",
   "date_unixtime": "1773399886",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "The beautiful and lovely Sora was better",
   "text_entities": [
    {
     "type": "plain",
     "text": "The beautiful and lovely Sora was better"
    }
   ]
  },
  {
   "id": 6312,
   "type": "message",
   "date": "2026-03-13T19:07:07",
   "date_unixtime": "1773400027",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I honestly don't understand why do you use that egg as picture for your channel",
   "text_entities": [
    {
     "type": "plain",
     "text": "I honestly don't understand why do you use that egg as picture for your channel"
    }
   ]
  },
  {
   "id": 6313,
   "type": "message",
   "date": "2026-03-13T19:07:26",
   "date_unixtime": "1773400046",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I have seen the same egg as someone's pfp on twitter",
   "text_entities": [
    {
     "type": "plain",
     "text": "I have seen the same egg as someone's pfp on twitter"
    }
   ]
  },
  {
   "id": 6314,
   "type": "message",
   "date": "2026-03-13T19:08:02",
   "date_unixtime": "1773400082",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I think it looks weird idk",
   "text_entities": [
    {
     "type": "plain",
     "text": "I think it looks weird idk"
    }
   ]
  },
  {
   "id": 6315,
   "type": "message",
   "date": "2026-03-13T20:09:09",
   "date_unixtime": "1773403749",
   "from": "f",
   "from_id": "user2095978602",
   "text": "You guessed right, partly. I don't wanna show a pfp to others. It's about being reserved. An anime girl is vibrant. A natural black circle is quiet. \n\nAnd I want a consistent avatar across sites for me as I don't wanna use the default avatar on every site, which looks like a bot account.\n\nAlso, I didn't talk much on my bio. I mean I could. But I later think telegram is a place ppl would come to, not from. For example someone finds me elsewhere and contact me on tg. Not vice versa. \n\nIn the ancient time of Twitter... Notice that Twitter were a bird. Tweets are the language of birds. And when one reg on Twitter the egg were the default avatar as Twitter designer wants they to break the egg one day and fly on the sns.",
   "text_entities": [
    {
     "type": "plain",
     "text": "You guessed right, partly. I don't wanna show a pfp to others. It's about being reserved. An anime girl is vibrant. A natural black circle is quiet. \n\nAnd I want a consistent avatar across sites for me as I don't wanna use the default avatar on every site, which looks like a bot account.\n\nAlso, I didn't talk much on my bio. I mean I could. But I later think telegram is a place ppl would come to, not from. For example someone finds me elsewhere and contact me on tg. Not vice versa. \n\nIn the ancient time of Twitter... Notice that Twitter were a bird. Tweets are the language of birds. And when one reg on Twitter the egg were the default avatar as Twitter designer wants they to break the egg one day and fly on the sns."
    }
   ]
  },
  {
   "id": 6316,
   "type": "message",
   "date": "2026-03-13T20:12:28",
   "date_unixtime": "1773403948",
   "from": "f",
   "from_id": "user2095978602",
   "text": "And it makes my life easier. The black circle just sits there. Maybe I won't change it unless I release some products or launch some companies and wanna self brand.\n\nAnd if it were an anime girl... Or a real selfie... There are infinite choices. I can have konata izumi. I can have vtubers. I can have a photo of tokyo city. Anything.",
   "text_entities": [
    {
     "type": "plain",
     "text": "And it makes my life easier. The black circle just sits there. Maybe I won't change it unless I release some products or launch some companies and wanna self brand.\n\nAnd if it were an anime girl... Or a real selfie... There are infinite choices. I can have konata izumi. I can have vtubers. I can have a photo of tokyo city. Anything."
    }
   ]
  },
  {
   "id": 6342,
   "type": "message",
   "date": "2026-03-13T21:18:03",
   "date_unixtime": "1773407883",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "What were you busy with these 10 days of ghosting? What have you achieved?",
   "text_entities": [
    {
     "type": "plain",
     "text": "What were you busy with these 10 days of ghosting? What have you achieved?"
    }
   ]
  },
  {
   "id": 6343,
   "type": "message",
   "date": "2026-03-13T21:38:52",
   "date_unixtime": "1773409132",
   "edited": "2026-03-13T21:42:48",
   "edited_unixtime": "1773409368",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I watched some rating climb vids from chess vibes almost everyday. I played on lichess with username firahq. I tried a few ways to fix quirks of flatpak sandbox on ubuntu. The result is I created a script to process builtin noto cjk font pack, move its location to make sure caches are freed, and installed an app to give all permissions to all apps. The simplest and recommended way is create a font preference file which does not work for apps that don't respect this standard. I researched ways to match lyrics to songs. I found lrcget on flathub which seems to be a decent proof of concept although it isn't really extensible and configurable. I installed and tested many dedicated music players and picked kde elisa at the end of the day which has almost all functionalities I desire but some icons are not displayed and it's not easy to style it, like with gnome design. I researched and tested some ai apps. There are many agents now but I don't feel they are really, like, high tech. Basically they are just about to parse llm output to commands, like read write shell, run them, paste the result, and iterate until all todos are done, and to connect with messaging apps. Like openclaw, it just does connect to like telegram, run commands continuously as the llm like, and create interval to make sure service is running. I gathered some papers of math contests, ocr them with llms, and converted md to pdf with a bit customization. I used aurora store to install some apps in the libre way. I researched some email alias or temp mail providers to possibly exploit some services. \n\nThat's it.\n\nI'm fetching all messages everywhere today. Although I've ghosted for a while, there are not many messages unread.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I watched some rating climb vids from chess vibes almost everyday. I played on lichess with username firahq. I tried a few ways to fix quirks of flatpak sandbox on ubuntu. The result is I created a script to process builtin noto cjk font pack, move its location to make sure caches are freed, and installed an app to give all permissions to all apps. The simplest and recommended way is create a font preference file which does not work for apps that don't respect this standard. I researched ways to match lyrics to songs. I found lrcget on flathub which seems to be a decent proof of concept although it isn't really extensible and configurable. I installed and tested many dedicated music players and picked kde elisa at the end of the day which has almost all functionalities I desire but some icons are not displayed and it's not easy to style it, like with gnome design. I researched and tested some ai apps. There are many agents now but I don't feel they are really, like, high tech. Basically they are just about to parse llm output to commands, like read write shell, run them, paste the result, and iterate until all todos are done, and to connect with messaging apps. Like openclaw, it just does connect to like telegram, run commands continuously as the llm like, and create interval to make sure service is running. I gathered some papers of math contests, ocr them with llms, and converted md to pdf with a bit customization. I used aurora store to install some apps in the libre way. I researched some email alias or temp mail providers to possibly exploit some services. \n\nThat's it.\n\nI'm fetching all messages everywhere today. Although I've ghosted for a while, there are not many messages unread."
    }
   ]
  },
  {
   "id": 6359,
   "type": "message",
   "date": "2026-03-13T21:51:39",
   "date_unixtime": "1773409899",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "You can put '+' in gmail address to use it several times on the same platform",
   "text_entities": [
    {
     "type": "plain",
     "text": "You can put '+' in gmail address to use it several times on the same platform"
    }
   ]
  },
  {
   "id": 6360,
   "type": "message",
   "date": "2026-03-13T21:52:31",
   "date_unixtime": "1773409951",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 6343,
   "file": "video_files/sticker (9).webm",
   "file_name": "sticker.webm",
   "file_size": 206947,
   "thumbnail": "video_files/sticker (8).webm_thumb.jpg",
   "thumbnail_file_size": 20886,
   "media_type": "sticker",
   "sticker_emoji": "😏",
   "mime_type": "video/webm",
   "duration_seconds": 1,
   "width": 512,
   "height": 512,
   "text": "",
   "text_entities": []
  },
  {
   "id": 6361,
   "type": "message",
   "date": "2026-03-13T21:52:53",
   "date_unixtime": "1773409973",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "So it wouldn't be that hard to answer earlier",
   "text_entities": [
    {
     "type": "plain",
     "text": "So it wouldn't be that hard to answer earlier"
    }
   ]
  },
  {
   "id": 6362,
   "type": "message",
   "date": "2026-03-13T21:56:12",
   "date_unixtime": "1773410172",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Do you convert some notes to markdown with ai? Do you use them as they are? Or do you edit the markdown files in some way?\n\nDo you send PDF files of books or other material to ai so it can make notes in markdown?\n\nDo you make anki cards with ai? How? Do you edit them?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Do you convert some notes to markdown with ai? Do you use them as they are? Or do you edit the markdown files in some way?\n\nDo you send PDF files of books or other material to ai so it can make notes in markdown?\n\nDo you make anki cards with ai? How? Do you edit them?"
    }
   ]
  },
  {
   "id": 6363,
   "type": "message",
   "date": "2026-03-13T22:02:46",
   "date_unixtime": "1773410566",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 6359,
   "text": "wdym. from example at gmail dot com to exam+ple at gmail dot com? what a hack.",
   "text_entities": [
    {
     "type": "plain",
     "text": "wdym. from example at gmail dot com to exam+ple at gmail dot com? what a hack."
    }
   ]
  },
  {
   "id": 6364,
   "type": "message",
   "date": "2026-03-13T22:05:13",
   "date_unixtime": "1773410713",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    {
     "type": "email",
     "text": "email+anything@gmail.com"
    }
   ],
   "text_entities": [
    {
     "type": "email",
     "text": "email+anything@gmail.com"
    }
   ]
  },
  {
   "id": 6365,
   "type": "message",
   "date": "2026-03-13T22:05:26",
   "date_unixtime": "1773410726",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "it ignores everything between + and @",
   "text_entities": [
    {
     "type": "plain",
     "text": "it ignores everything between + and @"
    }
   ]
  },
  {
   "id": 6366,
   "type": "message",
   "date": "2026-03-13T22:05:45",
   "date_unixtime": "1773410745",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 6362,
   "text": "wdym by notes. you mean notes on physical notebooks? i dont use them recently. notes are already markdown. ai note taking? well, i have used ai to summarize threads on hackernews. i have not used ai to read books. for literature, i would read the original myself. for docs, they are not pdfs. i dont use anki recently.",
   "text_entities": [
    {
     "type": "plain",
     "text": "wdym by notes. you mean notes on physical notebooks? i dont use them recently. notes are already markdown. ai note taking? well, i have used ai to summarize threads on hackernews. i have not used ai to read books. for literature, i would read the original myself. for docs, they are not pdfs. i dont use anki recently."
    }
   ]
  },
  {
   "id": 6367,
   "type": "message",
   "date": "2026-03-13T22:06:13",
   "date_unixtime": "1773410773",
   "from": "f",
   "from_id": "user2095978602",
   "reply_to_message_id": 6365,
   "text": "wow what a hack. hacks are just hacks i think.",
   "text_entities": [
    {
     "type": "plain",
     "text": "wow what a hack. hacks are just hacks i think."
    }
   ]
  },
  {
   "id": 6368,
   "type": "message",
   "date": "2026-03-13T22:06:34",
   "date_unixtime": "1773410794",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 6367,
   "text": "Is that irony?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Is that irony?"
    }
   ]
  },
  {
   "id": 6369,
   "type": "message",
   "date": "2026-03-13T22:07:05",
   "date_unixtime": "1773410825",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "What did you mean by exploiting services",
   "text_entities": [
    {
     "type": "plain",
     "text": "What did you mean by exploiting services"
    }
   ]
  },
  {
   "id": 6370,
   "type": "message",
   "date": "2026-03-13T22:11:15",
   "date_unixtime": "1773411075",
   "edited": "2026-03-13T22:11:22",
   "edited_unixtime": "1773411082",
   "from": "f",
   "from_id": "user2095978602",
   "text": "nothings. just a possibility to register a lot of accounts in batch with some automation. although i might not really need that.",
   "text_entities": [
    {
     "type": "plain",
     "text": "nothings. just a possibility to register a lot of accounts in batch with some automation. although i might not really need that."
    }
   ]
  },
  {
   "id": 6371,
   "type": "message",
   "date": "2026-03-13T22:11:43",
   "date_unixtime": "1773411103",
   "edited": "2026-03-13T22:12:06",
   "edited_unixtime": "1773411126",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 6366,
   "text": "Let's say you read a tech literature. You probably would like to make some notes about the things you have learnt so you could check them later and fresh up your memory. You can (1) write them yourself; (2) copy specific pages of book (pdf) to another pdf file, give it to ai and ask to make notes for you. Same with making anki cards to memorize important things. Though I'm not sure anymore if this really useful to make notes from what you have just read. It needs a reconsideration. It's useless to make notes just for notes, it should have a reason and usability",
   "text_entities": [
    {
     "type": "plain",
     "text": "Let's say you read a tech literature. You probably would like to make some notes about the things you have learnt so you could check them later and fresh up your memory. You can (1) write them yourself; (2) copy specific pages of book (pdf) to another pdf file, give it to ai and ask to make notes for you. Same with making anki cards to memorize important things. Though I'm not sure anymore if this really useful to make notes from what you have just read. It needs a reconsideration. It's useless to make notes just for notes, it should have a reason and usability"
    }
   ]
  },
  {
   "id": 6372,
   "type": "message",
   "date": "2026-03-13T22:20:23",
   "date_unixtime": "1773411623",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "reply_to_message_id": 6366,
   "text": "Yeah, I said it wrong. I'm just curious how do you make notes on material you read",
   "text_entities": [
    {
     "type": "plain",
     "text": "Yeah, I said it wrong. I'm just curious how do you make notes on material you read"
    }
   ]
  },
  {
   "id": 6373,
   "type": "message",
   "date": "2026-03-13T22:21:55",
   "date_unixtime": "1773411715",
   "from": "f",
   "from_id": "user2095978602",
   "text": "what? tech literature? i mean there are two kinds of books. some are art and literature, like classic novels. others are tools, like textbooks. most tech stuff are not printed as books but docs online.",
   "text_entities": [
    {
     "type": "plain",
     "text": "what? tech literature? i mean there are two kinds of books. some are art and literature, like classic novels. others are tools, like textbooks. most tech stuff are not printed as books but docs online."
    }
   ]
  },
  {
   "id": 6374,
   "type": "message",
   "date": "2026-03-13T22:23:02",
   "date_unixtime": "1773411782",
   "from": "f",
   "from_id": "user2095978602",
   "text": "most time im not reading them and asking ai to take notes but asking for solutions and ai fetches the docs as references.",
   "text_entities": [
    {
     "type": "plain",
     "text": "most time im not reading them and asking ai to take notes but asking for solutions and ai fetches the docs as references."
    }
   ]
  },
  {
   "id": 6379,
   "type": "message",
   "date": "2026-03-13T22:32:42",
   "date_unixtime": "1773412362",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "In example\n",
    {
     "type": "code",
     "text": "Igor Zhirkov (auth.) - Low-Level Programming_ C, Assembly, and Program Execution on Intel® 64 Architecture (2017, Apress) [10.1007_978-1-4842-2403-8]"
    },
    "\na comprehensive technical guide that explores the entire path from source code to program execution on modern 64-bit system\n\nI consider as a tech literature. Or something like popular Tanenbaum's books. That describes something with a big theory, examples, usage advaices and practice. You don't read something like this or do not make any notes?"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "In example\n"
    },
    {
     "type": "code",
     "text": "Igor Zhirkov (auth.) - Low-Level Programming_ C, Assembly, and Program Execution on Intel® 64 Architecture (2017, Apress) [10.1007_978-1-4842-2403-8]"
    },
    {
     "type": "plain",
     "text": "\na comprehensive technical guide that explores the entire path from source code to program execution on modern 64-bit system\n\nI consider as a tech literature. Or something like popular Tanenbaum's books. That describes something with a big theory, examples, usage advaices and practice. You don't read something like this or do not make any notes?"
    }
   ]
  },
  {
   "id": 6380,
   "type": "message",
   "date": "2026-03-13T22:58:32",
   "date_unixtime": "1773413912",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I feel like you are kinda irritated by something",
   "text_entities": [
    {
     "type": "plain",
     "text": "I feel like you are kinda irritated by something"
    }
   ]
  },
  {
   "id": 6382,
   "type": "message",
   "date": "2026-03-13T23:25:31",
   "date_unixtime": "1773415531",
   "from": "f",
   "from_id": "user2095978602",
   "text": "irritated... not. maybe i said things too fast. i were thinking to have a clear and direct answer without caring the tone. like, if i replace all ? (question, challenge) with ... (hesitation, thinking, reservation), it would feel quiet. about \"tech literature\", ive checked the book on zlib, maybe i wont read this as im not gonna touch or change the low level stuff. i would build on some good abstraction, standing on the shoulders of giants. i did not take notes when i read \"js the good parts\", \"hackers and painters\", \"you dont know js\" a few years ago. i have some books like \"cpp primer\" but i read cppreference instead when needed, they are just specs. maybe i will take some notes if i decide to read sicp or clrs in the future.",
   "text_entities": [
    {
     "type": "plain",
     "text": "irritated... not. maybe i said things too fast. i were thinking to have a clear and direct answer without caring the tone. like, if i replace all ? (question, challenge) with ... (hesitation, thinking, reservation), it would feel quiet. about \"tech literature\", ive checked the book on zlib, maybe i wont read this as im not gonna touch or change the low level stuff. i would build on some good abstraction, standing on the shoulders of giants. i did not take notes when i read \"js the good parts\", \"hackers and painters\", \"you dont know js\" a few years ago. i have some books like \"cpp primer\" but i read cppreference instead when needed, they are just specs. maybe i will take some notes if i decide to read sicp or clrs in the future."
    }
   ]
  },
  {
   "id": 6383,
   "type": "message",
   "date": "2026-03-13T23:54:35",
   "date_unixtime": "1773417275",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I see",
   "text_entities": [
    {
     "type": "plain",
     "text": "I see"
    }
   ]
  },
  {
   "id": 6389,
   "type": "message",
   "date": "2026-03-15T08:34:14",
   "date_unixtime": "1773534854",
   "from": "f",
   "from_id": "user2095978602",
   "text": "I feel I want to talk something. \n\nI feel you really care about to message regularly. Sometimes you feel I'm angry, while I'm not, and I were just wanna be simple and straight forward.\n\nToday I fetched Twitter. I haven't fetched posts for, maybe weeks. Nothing happens. When I were reading tweets daily in January, I couldn't feel a strong motivation either. Maybe not fomo as they said. I don't feel I'm upset or something. Just it's fun and it's like a habit. And one day I don't have time to read or I feel it a bit boring and trivial, I stopped.\n\nI'm just a bit confused. For me, messaging, whether between programs or people, is a way to sync. Today's world is quite similar to yesterday, so I don't feel I would talk daily although I can if I like sometimes.\n\n\nAt the very beginning I talked about channels over chats. I know what ppl talk about in private chats. They talk about life stuff, news, anime, games, like these. \n\nI still socialize sometimes, but I rarely send dm. Most time I comment or reply. \n\nMany ppl share what they listen, what they read, what they watch on their blogs or somewhere. They don't change frequently. If there exists, I might take a look. If they don't share explicitly, maybe I don't ask either unless I really wanna know. \n\nYeah. It seems I've ignored some messages. Like the dream. The assembly. The march 8th. Actually I've read. But just I don't feel I would leave a comment. That's it. \n\nLike on march 8th. It *is* a holiday. I had a lunch with my family. Nothing special. I mean I could check the logs, check the work I've done that day, and dump. But I think it's wise to don't talk about everything. It's clear that you are asking about the holidays, not what I have done that day, which is as usual.",
   "text_entities": [
    {
     "type": "plain",
     "text": "I feel I want to talk something. \n\nI feel you really care about to message regularly. Sometimes you feel I'm angry, while I'm not, and I were just wanna be simple and straight forward.\n\nToday I fetched Twitter. I haven't fetched posts for, maybe weeks. Nothing happens. When I were reading tweets daily in January, I couldn't feel a strong motivation either. Maybe not fomo as they said. I don't feel I'm upset or something. Just it's fun and it's like a habit. And one day I don't have time to read or I feel it a bit boring and trivial, I stopped.\n\nI'm just a bit confused. For me, messaging, whether between programs or people, is a way to sync. Today's world is quite similar to yesterday, so I don't feel I would talk daily although I can if I like sometimes.\n\n\nAt the very beginning I talked about channels over chats. I know what ppl talk about in private chats. They talk about life stuff, news, anime, games, like these. \n\nI still socialize sometimes, but I rarely send dm. Most time I comment or reply. \n\nMany ppl share what they listen, what they read, what they watch on their blogs or somewhere. They don't change frequently. If there exists, I might take a look. If they don't share explicitly, maybe I don't ask either unless I really wanna know. \n\nYeah. It seems I've ignored some messages. Like the dream. The assembly. The march 8th. Actually I've read. But just I don't feel I would leave a comment. That's it. \n\nLike on march 8th. It *is* a holiday. I had a lunch with my family. Nothing special. I mean I could check the logs, check the work I've done that day, and dump. But I think it's wise to don't talk about everything. It's clear that you are asking about the holidays, not what I have done that day, which is as usual."
    }
   ]
  },
  {
   "id": 6393,
   "type": "message",
   "date": "2026-03-15T10:35:13",
   "date_unixtime": "1773542113",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": [
    "At the beginning of our communication, I genuinely considered regular contact very important, but after a month of trying to get closer to you, you started writing less and less and ignoring me more and more.\n\n",
    {
     "type": "blockquote",
     "text": "Like on march 8th",
     "collapsed": false
    },
    "\nI sent those messages because I was curious and it was a spontaneous question for you, but since you simply disappeared, I decided I didn't need any reply and deleted them.\n\nTbh, our communication makes me sad - I don't see any prospects in it and I no longer expect anything. I realized that you're not interested in communicating and that you're very busy. There's nothing I can do about it. I've accepted it and I'm no longer trying"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "At the beginning of our communication, I genuinely considered regular contact very important, but after a month of trying to get closer to you, you started writing less and less and ignoring me more and more.\n\n"
    },
    {
     "type": "blockquote",
     "text": "Like on march 8th",
     "collapsed": false
    },
    {
     "type": "plain",
     "text": "\nI sent those messages because I was curious and it was a spontaneous question for you, but since you simply disappeared, I decided I didn't need any reply and deleted them.\n\nTbh, our communication makes me sad - I don't see any prospects in it and I no longer expect anything. I realized that you're not interested in communicating and that you're very busy. There's nothing I can do about it. I've accepted it and I'm no longer trying"
    }
   ]
  },
  {
   "id": 6394,
   "type": "message",
   "date": "2026-03-15T14:14:59",
   "date_unixtime": "1773555299",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Sadness... \n\nWell... Anyway. \n\nI think there's nothing wrong to be silent when you don't know what to say or just don't feel you have to leave a comment. \n\nSince you are always emotional, I'm not gonna overthink it.\n\nYeah. I must admit. I'm not used to private chats.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Sadness... \n\nWell... Anyway. \n\nI think there's nothing wrong to be silent when you don't know what to say or just don't feel you have to leave a comment. \n\nSince you are always emotional, I'm not gonna overthink it.\n\nYeah. I must admit. I'm not used to private chats."
    }
   ]
  },
  {
   "id": 7068,
   "type": "message",
   "date": "2026-04-15T03:14:04",
   "date_unixtime": "1776194044",
   "from": "f",
   "from_id": "user2095978602",
   "text": "happy birthday to foo (a child ik irl) and bar (a character in project sekai)",
   "text_entities": [
    {
     "type": "plain",
     "text": "happy birthday to foo (a child ik irl) and bar (a character in project sekai)"
    }
   ]
  },
  {
   "id": 7069,
   "type": "message",
   "date": "2026-04-15T03:39:21",
   "date_unixtime": "1776195561",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Idk how to take this. It sounds like: \"I noticed today is your birthday, but I'll congratulate other persons instead of you, just to make you upset\" or smth like this",
   "text_entities": [
    {
     "type": "plain",
     "text": "Idk how to take this. It sounds like: \"I noticed today is your birthday, but I'll congratulate other persons instead of you, just to make you upset\" or smth like this"
    }
   ]
  },
  {
   "id": 7073,
   "type": "message",
   "date": "2026-04-15T14:38:02",
   "date_unixtime": "1776235082",
   "from": "f",
   "from_id": "user2095978602",
   "text": [
    "It's true. \n\n",
    {
     "type": "link",
     "text": "https://projectsekai.fandom.com/wiki/Happy_Birthday!!_2026_(Minori)"
    }
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "It's true. \n\n"
    },
    {
     "type": "link",
     "text": "https://projectsekai.fandom.com/wiki/Happy_Birthday!!_2026_(Minori)"
    }
   ]
  },
  {
   "id": 7077,
   "type": "message",
   "date": "2026-04-15T15:08:21",
   "date_unixtime": "1776236901",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "You really wrote to me at the end of my birthday not to say something good to me but to mention other person and say you congratulate them instead?",
   "text_entities": [
    {
     "type": "plain",
     "text": "You really wrote to me at the end of my birthday not to say something good to me but to mention other person and say you congratulate them instead?"
    }
   ]
  },
  {
   "id": 7078,
   "type": "message",
   "date": "2026-04-15T15:08:32",
   "date_unixtime": "1776236912",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "I don't really get it honestly",
   "text_entities": [
    {
     "type": "plain",
     "text": "I don't really get it honestly"
    }
   ]
  },
  {
   "id": 7090,
   "type": "message",
   "date": "2026-04-15T15:19:44",
   "date_unixtime": "1776237584",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Just coincidences. XD",
   "text_entities": [
    {
     "type": "plain",
     "text": "Just coincidences. XD"
    }
   ]
  },
  {
   "id": 7880,
   "type": "message",
   "date": "2026-05-02T12:13:15",
   "date_unixtime": "1777695195",
   "edited": "2026-05-02T12:13:28",
   "edited_unixtime": "1777695208",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Do you write something everyday? \n\nLike, \n\nTil / study notes\n\nHow I feel about things \n\nWhat I see and find it inspiring \n\nMemories \n\nPosts (wherever, Twitter, tg channel, personal blog, etc.) I would like to share/save/retweet \n\nProgress, endeavors, projects \n\nLlm chats.\n\nLife update \n\nDo you have, or would you like to have a personal blog? \n\nIt's quite easy. Tg channel is a few clicks. Github pages gives you maximum freedom, like you can just edit or create md files, and it will handle the rest, like syncing and building.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Do you write something everyday? \n\nLike, \n\nTil / study notes\n\nHow I feel about things \n\nWhat I see and find it inspiring \n\nMemories \n\nPosts (wherever, Twitter, tg channel, personal blog, etc.) I would like to share/save/retweet \n\nProgress, endeavors, projects \n\nLlm chats.\n\nLife update \n\nDo you have, or would you like to have a personal blog? \n\nIt's quite easy. Tg channel is a few clicks. Github pages gives you maximum freedom, like you can just edit or create md files, and it will handle the rest, like syncing and building."
    }
   ]
  },
  {
   "id": 7916,
   "type": "message",
   "date": "2026-05-02T16:38:29",
   "date_unixtime": "1777711109",
   "edited": "2026-05-02T16:38:36",
   "edited_unixtime": "1777711116",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Why do you ask? You wanna follow?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Why do you ask? You wanna follow?"
    }
   ]
  },
  {
   "id": 7917,
   "type": "message",
   "date": "2026-05-02T17:47:47",
   "date_unixtime": "1777715267",
   "from": "f",
   "from_id": "user2095978602",
   "text": "y",
   "text_entities": [
    {
     "type": "plain",
     "text": "y"
    }
   ]
  },
  {
   "id": 7918,
   "type": "message",
   "date": "2026-05-02T17:49:26",
   "date_unixtime": "1777715366",
   "edited": "2026-05-02T18:03:33",
   "edited_unixtime": "1777716213",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Obviously I'm curious. \n\nMany ppl ik have somewhere to put their thoughts and memories.\n\nI read them everyday.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Obviously I'm curious. \n\nMany ppl ik have somewhere to put their thoughts and memories.\n\nI read them everyday."
    }
   ]
  },
  {
   "id": 7919,
   "type": "message",
   "date": "2026-05-02T18:03:00",
   "date_unixtime": "1777716180",
   "edited": "2026-05-02T18:03:07",
   "edited_unixtime": "1777716187",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Like, \n\nDo you read Twitter these days? \n\nDo you find anything interesting or inspiring?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Like, \n\nDo you read Twitter these days? \n\nDo you find anything interesting or inspiring?"
    }
   ]
  },
  {
   "id": 7972,
   "type": "message",
   "date": "2026-05-02T22:11:56",
   "date_unixtime": "1777731116",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "What do you like/prefer to see in other ppl blogs?",
   "text_entities": [
    {
     "type": "plain",
     "text": "What do you like/prefer to see in other ppl blogs?"
    }
   ]
  },
  {
   "id": 7973,
   "type": "message",
   "date": "2026-05-02T22:12:30",
   "date_unixtime": "1777731150",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "What topics or kind of posts do you love to see?",
   "text_entities": [
    {
     "type": "plain",
     "text": "What topics or kind of posts do you love to see?"
    }
   ]
  },
  {
   "id": 7974,
   "type": "message",
   "date": "2026-05-02T22:13:26",
   "date_unixtime": "1777731206",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Example 1: food.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Example 1: food."
    }
   ]
  },
  {
   "id": 7975,
   "type": "message",
   "date": "2026-05-02T22:13:26",
   "date_unixtime": "1777731206",
   "from": "f",
   "from_id": "user2095978602",
   "forwarded_from": "芋头今天吃什么😺",
   "forwarded_from_id": "channel1522114251",
   "photo": "photos/photo_55@02-05-2026_22-13-26.jpg",
   "photo_file_size": 237152,
   "width": 1280,
   "height": 960,
   "text": [
    "非常好吃\n黑松露鹅肝菌菇煲仔饭\n",
    {
     "type": "hashtag",
     "text": "#自炊"
    },
    " made by 枝"
   ],
   "text_entities": [
    {
     "type": "plain",
     "text": "非常好吃\n黑松露鹅肝菌菇煲仔饭\n"
    },
    {
     "type": "hashtag",
     "text": "#自炊"
    },
    {
     "type": "plain",
     "text": " made by 枝"
    }
   ]
  },
  {
   "id": 7976,
   "type": "message",
   "date": "2026-05-02T22:13:26",
   "date_unixtime": "1777731206",
   "from": "f",
   "from_id": "user2095978602",
   "forwarded_from": "芋头今天吃什么😺",
   "forwarded_from_id": "channel1522114251",
   "photo": "photos/photo_56@02-05-2026_22-13-26.jpg",
   "photo_file_size": 360709,
   "width": 1706,
   "height": 1279,
   "text": "",
   "text_entities": []
  },
  {
   "id": 7977,
   "type": "message",
   "date": "2026-05-02T22:14:01",
   "date_unixtime": "1777731241",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Example 2: human",
   "text_entities": [
    {
     "type": "plain",
     "text": "Example 2: human"
    }
   ]
  },
  {
   "id": 7978,
   "type": "message",
   "date": "2026-05-02T22:14:01",
   "date_unixtime": "1777731241",
   "from": "f",
   "from_id": "user2095978602",
   "forwarded_from": "箱子跑来跑去📦",
   "forwarded_from_id": "channel2672516903",
   "photo": "photos/photo_57@02-05-2026_22-14-01.jpg",
   "photo_file_size": 113093,
   "width": 960,
   "height": 1280,
   "text": "猫\n（深圳快30度的天气终于有机会让我穿上这件裙子了TwT）",
   "text_entities": [
    {
     "type": "plain",
     "text": "猫\n（深圳快30度的天气终于有机会让我穿上这件裙子了TwT）"
    }
   ]
  },
  {
   "id": 7979,
   "type": "message",
   "date": "2026-05-02T22:14:33",
   "date_unixtime": "1777731273",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Example 3: thoughts",
   "text_entities": [
    {
     "type": "plain",
     "text": "Example 3: thoughts"
    }
   ]
  },
  {
   "id": 7980,
   "type": "message",
   "date": "2026-05-02T22:14:33",
   "date_unixtime": "1777731273",
   "from": "f",
   "from_id": "user2095978602",
   "forwarded_from": "青鸟的频道",
   "forwarded_from_id": "channel1163920983",
   "text": [
    {
     "type": "blockquote",
     "text": "以前做点啥都喜欢先调研一下有没有别人写好的开源项目什么的, 然后比较一下代码质量维护支持.\n\n但是现在比较新的东西, 几乎全是vibe写的。\n都到这样了肯定不能指望代码质量和后续维护了\n\n不过推心自问也知道这是难免的。\n从开源代码喂AI开始到编程门槛拉低。\n再到现在流行的言论，AI一年比一年强，程序员过几年就要被取代了，不管什么代码随时可以用ai不违反协议重写一份。\n\n本身开源维护就是一件吃力不讨好的事情，赚不到钱又麻烦，只能指望一下长期维护几年后的积累效应。\n但在现在对未来的未知下，都明白现在还去投资这种未来还不如多玩点游戏，说不定明年就失业了。\n\n综合下来，其实对开源环境冲击不小。\n不仅要在这种糟糕的未来预期下坚持长期主义，还要面对随时被别人用ai重写一份的情况，还要面对垃圾pr轰炸。\n实话说想不到现在这种形式的协作型开源社区怎么维持，",
     "collapsed": true
    },
    ""
   ],
   "text_entities": [
    {
     "type": "blockquote",
     "text": "以前做点啥都喜欢先调研一下有没有别人写好的开源项目什么的, 然后比较一下代码质量维护支持.\n\n但是现在比较新的东西, 几乎全是vibe写的。\n都到这样了肯定不能指望代码质量和后续维护了\n\n不过推心自问也知道这是难免的。\n从开源代码喂AI开始到编程门槛拉低。\n再到现在流行的言论，AI一年比一年强，程序员过几年就要被取代了，不管什么代码随时可以用ai不违反协议重写一份。\n\n本身开源维护就是一件吃力不讨好的事情，赚不到钱又麻烦，只能指望一下长期维护几年后的积累效应。\n但在现在对未来的未知下，都明白现在还去投资这种未来还不如多玩点游戏，说不定明年就失业了。\n\n综合下来，其实对开源环境冲击不小。\n不仅要在这种糟糕的未来预期下坚持长期主义，还要面对随时被别人用ai重写一份的情况，还要面对垃圾pr轰炸。\n实话说想不到现在这种形式的协作型开源社区怎么维持，",
     "collapsed": true
    },
    {
     "type": "plain",
     "text": ""
    }
   ]
  },
  {
   "id": 7981,
   "type": "message",
   "date": "2026-05-02T22:15:27",
   "date_unixtime": "1777731327",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Some are on twitter. \n\ne.g. twitter ryolu, swyx, dhh.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Some are on twitter. \n\ne.g. twitter ryolu, swyx, dhh."
    }
   ]
  },
  {
   "id": 7982,
   "type": "message",
   "date": "2026-05-02T22:17:04",
   "date_unixtime": "1777731424",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Some are on various personal blogs",
   "text_entities": [
    {
     "type": "plain",
     "text": "Some are on various personal blogs"
    }
   ]
  },
  {
   "id": 7992,
   "type": "message",
   "date": "2026-05-03T14:43:10",
   "date_unixtime": "1777790590",
   "from": "Ivan Eisenberg",
   "from_id": "user5546216580",
   "text": "Are you really enjoying these particular posts?",
   "text_entities": [
    {
     "type": "plain",
     "text": "Are you really enjoying these particular posts?"
    }
   ]
  },
  {
   "id": 7995,
   "type": "message",
   "date": "2026-05-03T15:45:10",
   "date_unixtime": "1777794310",
   "from": "f",
   "from_id": "user2095978602",
   "text": "y",
   "text_entities": [
    {
     "type": "plain",
     "text": "y"
    }
   ]
  },
  {
   "id": 7996,
   "type": "message",
   "date": "2026-05-03T15:45:47",
   "date_unixtime": "1777794347",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Esp. ryolu. \n\nTheir personal site is mind blowing.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Esp. ryolu. \n\nTheir personal site is mind blowing."
    }
   ]
  },
  {
   "id": 8136,
   "type": "message",
   "date": "2026-05-05T21:18:21",
   "date_unixtime": "1777987101",
   "from": "f",
   "from_id": "user2095978602",
   "text": "Are you ghosting or just not seeing my messages. \n\nCan I know something from you? \n\nIt's fine if you prefer to reduce the usage of sns. Just let me know.",
   "text_entities": [
    {
     "type": "plain",
     "text": "Are you ghosting or just not seeing my messages. \n\nCan I know something from you? \n\nIt's fine if you prefer to reduce the usage of sns. Just let me know."
    }
   ]
  }
 ]
}
```

really `tdl` contains less information. and attachments.

maybe it's cli flag issues. the cli help is massive. would check it out later w agents.

# . todo: test userbot

i have a few inactive accounts

maybe i could test it.

and i guess multi account is trivial w correct namespacing.
i.e. `tdl` layer would be sufficient.

# . thinking

on tg, you can delete a chat for others.

nickel angel deletes my anonymous? sub.

# how to use telegram cli

To use Telegram from the command line,  \[Highlight start\] **you must choose a maintained terminal client like**  \[Highlight end\] **`nchat`, `tg`, or `telegram-send`, because the original `telegram-cli` is deprecated and no longer connects to Telegram's servers.** [](https://wiki.archlinux.org/title/Telegram)

Depending on whether you want an interactive chat interface or a tool for sending scripted notifications, use one of the active command-line clients below.

### Option 1: Interactive Terminal Chat (`nchat` or `tg`)

For reading and replying to messages inside your terminal, use a modern TUI (Text User Interface) client like nchat or tg. [](https://wiki.archlinux.org/title/Telegram)

* **Install the client.** On Linux or macOS, install `nchat` via your package manager (such as `brew install nchat` on macOS or from the AUR on Arch Linux) or install `tg` using Python (`pip install tg`). [](https://wiki.archlinux.org/title/Telegram)
* **Authenticate your account.** Launch the program in your terminal and enter your phone number in international format, followed by the login code sent to your official Telegram app. [](https://www.youtube.com/watch?v=dRL%5FrZSFseI&t=21)
* **Navigate with keyboard shortcuts.** In `tg`, use Vim-style keys (`j` and `k` to scroll, `l` to open a chat, `h` to go back). In `nchat`, use the arrow keys and `Tab` to switch between your chat list and message input. [](https://www.youtube.com/watch?v=DGU%5FixFylt8&t=33)
* **Send messages and files.** Press `a` or `i` in `tg` to type a single-line message, or use `sp` to send a picture and `sd` to send a document. [](https://www.youtube.com/watch?v=dRL%5FrZSFseI&t=21)

### Option 2: Automated Messaging & Scripts (`telegram-send`)

If you want to send messages, alerts, or files directly from a shell script or cron job without opening an interactive window, use telegram-send. [](https://wiki.archlinux.org/title/Telegram)

* **Install via Python.** Run `pip install telegram-send` in your terminal.
* **Link a bot or account.** Run `telegram-send --configure` and follow the prompts to paste a bot token from `@BotFather`.
* **Send messages from the terminal.** Run `telegram-send "Your message here"` to push text instantly, or use `--file document.pdf` and `--image photo.jpg` to attach files. [](https://wiki.archlinux.org/title/Telegram)

### Legacy Reference (`telegram-cli`)

If you are working with an older local fork or wrapper of the classic `vysheng/tg` (`telegram-cli`), it relies on text commands rather than keyboard shortcuts: [](https://github.com/vysheng/tg)

* **Start and log in.** Launch with `telegram-cli -k tg-server.pub` and enter your phone number and verification code.
* **List chats and contacts.** Type `dialog_list` to view recent conversations or `contact_list` to see saved contacts.
* **Message a user.** Run `msg Firstname_Lastname Hello` using underscores in place of spaces, or press `Tab` twice to auto-complete peer names.
* **Run one-off commands.** Pass the `-W -e "msg User_Name Hello"` flags at launch to execute a single command and exit immediately. [](https://medium.com/@weibeld/telegram-cli-cheatsheet-9944506eef0b)

If you'd like specific setup instructions, let me know:

* Your **operating system** (Linux, macOS, or Windows)
* Your **main goal** (interactive chatting, automated scripts, or backing up messages)

I can walk you through the exact installation steps for your setup.

AI can make mistakes, so double-check responses 

+3

* [](https://medium.com/@weibeld/telegram-cli-cheatsheet-9944506eef0b)  
Medium·Daniel Weibel  
Telegram CLI Cheatsheet. Telegram CLI is basically full-blown… | by Daniel Weibel | Medium  
May 29, 2018 — Telegram CLI: Command-line Telegram client (\`telegram-cli\`); one-off execution via \`-e ""\`, \`-W\` to load data, \`--json\` for JSON o...
* [](https://github.com/vysheng/tg)  
GitHub  
vysheng/tg: telegram-cli - GitHub  
By default, the public key is stored in tg-server.pub in the same folder or in /etc/telegram-cli/server.pub. TAB completion and co...
* [](https://www.omgubuntu.co.uk/2016/10/use-telegram-cli-in-terminal-ubuntu)  
OMG! Ubuntu  
How To Use Telegram from the Command Line - OMG! Ubuntu  
Oct 29, 2024 — Command-line interface for Telegram messaging service; Features: Colored terminal messages; message management and history; create...

Show all

# how to install some telegram cli for automated user bot

1:05 AM

To run an automated user bot from the terminal, you should  \[Highlight start\] install a modern CLI designed for personal Telegram accounts, such as **@wirecat/tg-cli** or **better-tg-cli** \[Highlight end\] . Older tools like the original `telegram-cli` are deprecated, whereas modern Node-based or standalone CLIs easily hook into shell scripts and AI agents without complex C compilation. [](https://mcpservers.org/servers/thevilfer/better-tg-cli)

### Step 1: Get Your Telegram API Credentials

To automate a personal user account (a "userbot") rather than an official bot, you must register an app to get an API ID and Hash. 

* **Log in to Telegram's developer portal.** Open my.telegram.org in your browser and sign in with your phone number.
* **Create a new application.** Click **API development tools**, fill in any app title and short name, and submit the form.
* **Save your credentials.** Copy the `api_id` and `api_hash` values displayed on the screen for your CLI setup.

### Step 2: Install a Modern Telegram CLI

Choose one of the following actively maintained command-line clients depending on your operating system and preferred package manager.

#### Option A: @wirecat/tg-cli (Best for Scripts & AI Agents)

This tool supports personal user accounts via QR login and is built specifically for terminal automation on macOS, Linux, and Windows. 

* **Install via npm.** Ensure you have Node.js (v22.16+) or Bun installed, then run `npm install -g @wirecat/tg-cli` in your terminal.
* **Run the interactive setup.** Execute `tg setup` to enter your API credentials, log in via QR code, and verify your chats.
* **Test an automated command.** Run `tg inbox` to read unread messages without marking them as read, or check `tg --help` for sending commands.

#### Option B: better-tg-cli (Standalone Binary)

If you want a standalone executable without managing Node dependencies, you can install [better-tg-cli](https://mcpservers.org/servers/thevilfer/better-tg-cli). 

* **Install on macOS or Linux.** Run `brew install thevilfer/tap/better-tg-cli` via Homebrew, or use their official curl install script.
* **Install on Windows.** Run `scoop bucket add thevilfer https://github.com/TheVilfer/scoop-bucket` followed by `scoop install better-tg-cli`. [](https://mcpservers.org/servers/thevilfer/better-tg-cli)

### Important Account Safety Note

* **Follow rate limits.** Telegram strictly monitors personal accounts for spam and aggressive automated messaging. Add delays between commands in your scripts so your phone number does not get temporarily restricted or banned.

If you'd like tailored help setting up your script, let me know:

* Your **operating system** (Linux, macOS, or Windows)
* What **specific actions** you want the user bot to automate (e.g., auto-replying, forwarding messages, or scraping chats)

I can write a starter shell script or cron job for your exact workflow.

+1

* [](https://lobehub.com/mcp/wirecatlabs-tg-cli)  
LobeHub  
tg — Telegram CLI for AI agents | MCP Servers - LobeHub  
A local command line interface for a personal Telegram account, built for agents and scripts. It needs Node 22.16+ or 24+, or Bun,
* [](https://mcpservers.org/servers/thevilfer/better-tg-cli)  
MCP Servers  
better-tg-cli  
The Windows telegram.exe is not code-signed, telegram update upgrades an install from Homebrew, Scoop, npm or a git checkout. A bi...
* [](https://github.com/vsirotin/synchromessotron/blob/main/telegram/telegram-cli/manuals/EN%5FUser%5FManual.md)  
GitHub  
telegram-cli — User Manual - GitHub  
This manual explains how to install and use telegram-cli — a command-line tool that lets you back up, read, and manage your Telegr...

Show all

# how to install some telegram cli on ubuntu for automated user bot wo official dev api

1:06 AM

### how to install some telegram cli on ubuntu for automated user bot wo official dev api

To run an automated Telegram user bot on Ubuntu without manually registering for your own `api_id` and `api_hash` on Telegram's developer portal, you can use a CLI client that ships with pre-configured client credentials. [](https://github.com/panda850819/telegram-cli)

Below are the two best approaches depending on whether you want a modern JSON-based tool for scripting or a classic terminal interface.

#### Option 1: Modern Headless CLI (`panda850819/telegram-cli`)

This [TDLib-based CLI on GitHub](https://github.com/panda850819/telegram-cli) is built specifically for automation and AI agents. It outputs JSON by default and includes built-in default API credentials so you only need your phone number to log in. [](https://github.com/panda850819/telegram-cli)

* **Install dependencies.** Ensure you have Python 3.11+, `git`, `uv` (or `pip`), and the TDLib shared library (`libtdjson`) installed on your Ubuntu system.  
bash  
```  
sudo apt update && sudo apt install -y git python3-pip  
pip install uv  
```  
  
_(Note: Because `libtdjson` is only auto-downloaded for macOS in this repo, you will need to install or compile TDLib on Ubuntu and point `TELEGRAMTDLIBPATH` to `libtdjson.so` if it is not in your default library path.)_ [](https://github.com/panda850819/telegram-cli)
* **Clone and install the CLI.** Pull the repository and install the tool globally. [](https://github.com/panda850819/telegram-cli)  
bash  
```  
git clone https://github.com/panda850819/telegram-cli.git  
cd telegram-cli  
uv tool install .  
```  

* **Configure and authenticate.** Create the configuration file with your phone number.  
bash  
```  
mkdir -p ~/.config/telegram-cli  
cat > ~/.config/telegram-cli/.env << 'EOF'  
TELEGRAM_PHONE=+1234567890  
TELEGRAM_ENC_KEY=choose-a-local-encryption-key  
EOF  
telegram login  
```  
  
Enter the OTP code sent to your Telegram app when prompted. [](https://github.com/panda850819/telegram-cli)
* **Automate via shell scripts.** Once logged in, you can trigger actions directly from bash scripts or cron jobs. [](https://github.com/panda850819/telegram-cli)  
bash  
```  
# Read recent messages as JSON  
telegram read -c <chat_id> -l 20  
# Send a message  
telegram send -c <chat_id> "Automated update"  
```  


---

#### Option 2: Classic `telegram-cli` via Snap

If you want a zero-setup binary with embedded API keys, you can install the classic `vysheng/tg` client via Snap. Be aware that this package has not been updated in years and may fail to connect or handle newer Telegram protocol features. [](https://snapcraft.io/telegram-cli)

* **Install via Snap.** Run the installation command in your Ubuntu terminal.  
bash  
```  
sudo apt update && sudo apt install -y snapd  
sudo snap install telegram-cli  
```  

* **Authenticate your account.** Launch the client and enter your phone number and login code.  
bash  
```  
telegram-cli  
```  

* **Run one-off automated commands.** You can pass commands directly using the `-e` flag and exit (`-W` waits for the dialog list to load before executing). [](https://www.geeksforgeeks.org/linux-unix/how-to-install-telegram-cli-on-linux/)  
bash  
```  
telegram-cli -W -e "msg User_Name Hello from Ubuntu"  
```  


#### Important Automation Caveats

* **Account restrictions.** Telegram actively monitors automated user accounts (userbots) for spam. Sending unsolicited messages or high-frequency requests can result in temporary flood bans or permanent account deletion.
* **Why API keys are usually required.** Official Telegram userbot libraries (like Telethon or Pyrogram) require you to generate a free `api_id` and `api_hash` at `my.telegram.org`. Third-party CLIs that bypass this simply hardcode a public or developer key into their source code, which carries a higher risk of rate-limiting if many people share those credentials. [](https://github.com/panda850819/telegram-cli)

If you'd like help setting up the script or compiling **TDLib** on your specific **Ubuntu version**, let me know:

* Your **Ubuntu release** (e.g., 22.04 or 24.04)
* What **tasks** your userbot needs to perform (e.g., forwarding messages, auto-replying, scraping)

I can provide the exact setup commands or a starter automation script.

+2

## i mean to behave like ayugram tg x or some real tg client, and api keys are never relevant. like listing chats, export full history, listening or polling messages, and sending

i mean to behave like ayugram tg x or some real tg client, and api keys are never relevant. like listing chats, export full history, listening or polling messages, and sending

1:08 AM

### i mean to behave like ayugram tg x or some real tg client, and api keys are never relevant. like listing chats, export full history, listening or polling messages, and sending

To get a full-featured, real-client experience (listing chats, exporting full JSON history, uploading/sending, and working with existing client sessions without registering API keys), install tdl (`iyear/tdl`) or its Rust rewrite **`tdl-next`**. [](https://github.com/iyear/tdl)

Both act as real MTProto clients with embedded official-style client parameters, let you import a local Telegram Desktop/AyuGram session or scan a terminal QR code, and require zero manual API key setup. [](https://github.com/beautifulrem/tdl-next)

---

#### Option 1: `tdl` (Most Mature & Scriptable)

[tdl](https://github.com/iyear/tdl) is a single-binary Go toolkit built for speed and automation. It handles chat listing, full history exports to JSON, forwarding, and file uploads out of the box. 

* **Install on Ubuntu.** Run the official [tdl installation script](https://docs.iyear.me/tdl/getting-started/installation/):  
bash  
```  
curl -sSL https://docs.iyear.me/tdl/install.sh | sudo bash  
```  

* **Authenticate like a real client.** Log in via QR code (no API keys needed) or import an existing desktop session folder:  
bash  
```  
# Scan QR code with your phone's Telegram app  
tdl login -T qr  
# OR import an existing Telegram Desktop / AyuGram tdata folder  
tdl login -T desktop -d ~/.local/share/TelegramDesktop/tdata  
```  

* **Run core client actions.** Use the built-in subcommands in your shell scripts:  
bash  
```  
# List all chats (IDs, titles, types)  
tdl chat ls  
# Export full message history of a chat to JSON  
tdl chat export -c <chat_id_or_username> -o history.json  
# Forward/send messages or upload files  
tdl forward --from https://t.me --to me  
tdl up -p ./file.txt -c <chat_id>  
```  


_(Note: `tdl` excels at listing, exporting, uploading, and forwarding, though it does not have a built-in continuous daemon/listener for real-time text auto-replies—for real-time listening, you would poll `tdl chat export` on a cron timer or pair it with a lightweight listener.)_

---

#### Option 2: `tdl-next` (Adds Fullscreen TUI + Resumable SQLite Engine)

If you want both a scriptable CLI and an interactive terminal UI (TUI) that behaves closer to a live client, [tdl-next](https://github.com/beautifulrem/tdl-next) rebuilds `tdl` in Rust with SQLite state tracking. 

* **Install on Ubuntu.** Install the prebuilt binary without root:  
bash  
```  
curl -fsSL https://raw.githubusercontent.com/beautifulrem/tdl-next/main/scripts/install.sh | sh  
```  

* **Log in and run.** The binary is named `tdln`:  
bash  
```  
# Log in via QR code or Desktop session  
tdln login -T qr  
# Export full history with raw message JSON  
tdln chat export -c <chat_id> --all --raw -o full_history.json  
# Launch the fullscreen terminal client interface  
tdln tui  
```  


---

#### Why These Behave Like AyuGram / Telegram X

* **Zero API key registration.** Both tools embed standard client parameters into their MTProto handshake and support QR-code login or direct `tdata` session cloning, so Telegram sees your Ubuntu box as a standard desktop session rather than a developer bot script.
* **Full history access.** Unlike standard Bot API tools, MTProto client tools can paginate through your entire account history, private groups, and saved messages.

If you need **real-time event listening** (reacting to incoming messages instantaneously rather than polling exports) or want to **send plain text messages via CLI**, let me know:

* Whether you prefer a **pure CLI bash workflow** or a **lightweight background script** (e.g., Python/Go using official desktop client keys)
* If you are **cloning an existing AyuGram `tdata` session**

I can share the exact commands or a drop-in listener template.

+4

## how do you poll latest messages in tdl

how do you poll latest messages in tdl

1:13 AM

### how do you poll latest messages in tdl

To poll the latest messages in tdl, run **`tdl chat export --all --with-content -T last -i <count>`** or track the highest message ID and query **`-T id -i <last_id>,0`** on a schedule. 

Because `tdl` only exports media messages by default, including `--all` and `--with-content` is required to capture plain text messages and their actual text bodies. 

#### Method 1: Incremental ID Polling (Best for Automation)

Using `-T id` with `0` as the upper bound fetches only messages strictly newer than your last processed message ID. 

* **Fetch messages after a specific ID.** Pass `<last_seen_id + 1>,0` to `-i`:\`\`\`bash  
tdl chat export -c <chat\_id> --all --with-content -T id -i 10501,0 -o new\_messages.json

\`\`\`_(Note: In `tdl` ID ranges, `0` represents the latest message in the chat.)_ 

* **Automate the polling loop.** Save the highest `id` from `new_messages.json` using `jq` and loop on a timer:\`\`\`bash  
#!/usr/bin/env bash  
CHAT="your\_chat\_id"  
STATE\_FILE="/tmp/tdl\_last\_id\_${CHAT}"  
LAST\_ID=$(cat "$STATE\_FILE" 2>/dev/null || echo 1)

while true; do  
tdl chat export -c "$CHAT" --all --with-content -T id -i "${LAST\_ID},0" -o /tmp/poll.json >/dev/null 2>&1

#### Process new messages if the messages array is not empty

NEW\_MAX=$(jq '\[.messages\[\].id\] | max // empty' /tmp/poll.json)  
if \[ -n "$NEW\_MAX" \] && \[ "$NEW\_MAX" -ge "$LAST\_ID" \]; then  
jq -c '.messages\[\]' /tmp/poll.json | while read -r msg; do  
echo "New message: $msg"  
\# Trigger your action here (e.g., tdl forward ...)  
done  
echo $((NEW\_MAX + 1)) > "$STATE\_FILE"  
LAST\_ID=$((NEW\_MAX + 1))  
fi

sleep 10  
done

```

---

### Method 2: Grab the Last N Messages
If you only need a quick snapshot of the most recent messages without tracking state, use `-T last` [1.2.1, 1.2.2]:

```bash
# Export the last 20 messages (including text content)
tdl chat export -c <chat_id> --all --with-content -T last -i 20 -o latest.json

# Print just the message IDs, timestamps, and text with jq
jq -r '.messages[] | "\(.id) [\(.date)]: \(.text)"' latest.json

```

---

#### Method 3: Time-Window Polling

You can also poll by Unix timestamp using `-T time` (the default export type): 

bash

```
# Fetch messages from the last 60 seconds
NOW=$(date +%s)
AGO=$((NOW - 60))
tdl chat export -c <chat_id> --all --with-content -T time -i "${AGO},${NOW}" -o recent.json

```



For full flag details and expression filtering (`-f`), check the [tdl Export Messages Guide](https://docs.iyear.me/tdl/guide/tools/export-messages/). 

#### Practical Caveats

* **Keep intervals reasonable.** Polling every 1–2 seconds across multiple chats can trigger Telegram MTProto flood-wait errors (`FLOOD_WAIT_X`). Sticking to **10–30 second** intervals is much safer.
* **Run `tdl chat ls` first.** If a numeric chat ID fails with `CHAT_ID_INVALID`, run `tdl chat ls` once so `tdl` caches your dialog metadata locally. [](https://github.com/iyear/tdl/issues/874)

If you'd like to filter or react to those polled messages automatically, let me know:

* What **action** you want to trigger on matching messages (e.g., forwarding with `tdl forward`, downloading media, or sending a webhook)
* Whether you need to poll **multiple chats** at once

I can extend the polling loop with filtering and action logic.

+1

## dev bg and history of tdl

dev bg and history of tdl

1:14 AM

### dev bg and history of tdl

[tdl](https://github.com/iyear/tdl) **(Telegram Downloader) was created by Chinese open-source developer Junyu Liu (known on GitHub as `iyear`)**, evolving from a simple high-speed media downloader into an extensible Go-based MTProto toolkit. [](https://github.com/iyear/tdl)

#### Developer Background

* **Creator.** The project is maintained by **Junyu Liu (`iyear`)**, a software engineer primarily focused on Go (Golang) and cloud-native/CLI tooling.
* **Ecosystem.** Alongside the core repository, `iyear` maintains official companion projects—such as [tdl-extension-template](https://github.com/iyear/tdl-extension-template) and `tdl-whoami`—and publishes precompiled binaries across Linux (x86, ARM, RISC-V, LoongArch) and macOS architectures.
* **Tech stack.** Built entirely in **Go**, `tdl` uses the `gotd` MTProto library under the hood rather than Telegram's official C++ TDLib, allowing it to compile into a dependency-free single binary. [](https://github.com/iyear/tdl-whoami)

#### Evolution & Project History

* **Origins as a downloader.** `tdl` began as a utility ("**T**elegram **D**own**l**oader") aimed at bypassing single-thread download bottlenecks in official Telegram clients by opening multiple concurrent MTProto connections to saturate available bandwidth.
* **Expansion into a full toolkit.** As users needed to extract links and metadata before downloading, the project expanded into a general-purpose CLI ("_Telegram Downloader, but more than a downloader_"). It added JSON exports for chat histories and member lists, batch uploads, and message forwarding with fallback routing (such as cloning restricted content when direct forwarding is blocked).
* **Plugin architecture & licensing.** Over more than 100 releases (reaching the `v0.20.x` series), `tdl` introduced an extension system (`tdl extension`) so third-party developers could build custom subcommands without bloating the core binary. It is licensed under **AGPL-3.0**, ensuring modified versions remain open-source.
* **Community successors.** Because `tdl` deliberately stayed focused on stateless batch commands (download, upload, export, forward), community projects like [tdl-next](https://github.com/beautifulrem/tdl-next) emerged later in Rust to add SQLite state tracking, interactive terminal UIs (TUIs), and local HTTP media streaming. [](https://github.com/iyear/tdl/releases)

If you are evaluating **`tdl`** for a specific setup or security audit, let me know:

* Whether you want to inspect how **`tdl` handles session storage and credentials** locally
* If you'd like to explore building a **custom Go extension** using `tdl-extension-template`

I can walk through the architecture or extension setup.

+3
