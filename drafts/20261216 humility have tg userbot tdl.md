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
