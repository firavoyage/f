saas

saas is out of scope.

secure multi user setup on a single tenant means lots of irrelevant work that would not help improve ux, which is arguably the main purpose, or functionality, at all.

they are accidental complexity. some accidental complexity can be automated by llms. too often it could not, e.g. hardware, fintech.

simply put,

if you trust, essentially they will gain equivalent root access to the machine, at the end of the day. you could absolutely trust a few friends, like via user home folders and frontend filters.

if you do not trust, you have to spin up dockers for isolation (and make sure no zero day escapes). that's not the whole story. you have to prevent exploits. infinite ways of exploits. im not saying fundamental ones like ddos.

there is no middle ground. since you do not trust them, you impose limitations. and instinctively they wanna bypass limitations. you have finite resources. and every action consumes some. llm calls. hardware runtime. storage. so it's to some extent limited anyway. if you impose full limitations, i.e. you give no capability, then it's useless at all and they have to rather self host for each, which is just the case if you did not build all these stuff.

if you impose some limitations, like per user... then it's about reg, ip rate limit, captchas, and debit cards. it could work.

but what if they really play nice and just consume all the free usage? no one wants to be limited. if they byok, and, eventually they must bring their own machines because vps isnt free as well, that reduces to the self host case. if they pay, it implies a pricing model. that's how business works. but it's about doing business here. and really it would not be selling but rather reselling.

a secure demo page does not make a lot of sense. you could mock it. and you could rather take a simpler approach, like auto restart fresh the server (like in docker) and limit fundamental resources daily and per ip.
