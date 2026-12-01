/* EL / EN language switch. Greek is the source text inside index.html;
   English lives in the EN table below (key = the element's data-t number). */
(() => {
  'use strict';
  const EN = {
    301:'Artworks',302:'Book a free intro call here',303:'Find your best fit',
    310:'Package calculator',311:'Find out which package suits you best',
    312:'Enter your business details and see which of our packages fits our collaboration best.',
    313:'Number of rooms',314:'Occupancy',315:'(the average number of occupied nights during the year, e.g. 120 out of 360)',
    316:'ADR',317:'(average daily rate per night, in €)',318:'Calculate',
    320:'Option to enrich your space with handmade artworks (optional extra)',
    330:'* The free audit mentioned in the packages is a free on-site or online review of your business\'s current customer journey.',
    203:'Our packages',204:'Holistic consulting for the overall development of the business',
    2:'About',3:'Method',4:'Before &amp; After',5:'Results',6:'Packages',7:'Contact',
    9:'Beyond Design.<br><span class="gold">We create experiences that last.</span>',
    10:'See the packages',12:'Marianna &amp; Michail',13:'About us',
    14:'Partners in the hospitality of the future.',
    15:'We are Marianna and Michail, with an academic background — MSc in <b>Behavioural Economics</b> and <b>Data Science</b> — and a shared passion for experiences that spark strong emotions and stay unforgettable.',
    16:'Most tourism marketing companies focus on bookings and revenue growth. We focus on what comes before and after the booking: <span class="gold">the guest experience.</span>',
    17:'We are not just another agency. We design experiences that build emotional bonds, turn guests into loyal customers and memories into long-term value for the business.',
    18:'Success is not only about filling a room. It is about creating a reason that sparks a strong desire to come back.',
    19:'What luxury hoteliers really want',
    20:'How do I raise my price per overnight stay?',
    21:'Increase the average nightly rate (ADR) through signature experiences and premium positioning.',
    22:'How do I become top 10 on Booking?',
    23:'Optimised ranking and increased visibility.',
    24:'How do I get more repeat guests?',
    25:'Building loyalty and strengthening guest retention.',
    26:'Project goal',27:'Going beyond hospitality starts here.',
    28:'To turn a room or hotel from a place to stay into a <span class="gold">destination experience</span> — one that guests remember, photograph, share and choose again.',
    29:'<i>01</i>Higher perceived value',
    30:'<i>02</i>Better reviews &amp; social sharing',
    31:'<i>03</i>Stronger customer loyalty',
    32:'<i>04</i>Premium pricing <b class="gold"><span data-count="15">15</span>–<span data-count="25">25</span>%</b> <small>→ immediate revenue increase</small>',
    33:'<i>05</i>Stronger competitive differentiation',
    34:'Our methodology',
    35:'From a simple room to an unforgettable experience that makes guests want to return.',
    36:'We turn accommodation spaces into signature experiences that raise perceived value, strengthen emotional connection and set the hotel apart. Our analysis is based on the characteristics and needs of the audience you serve.',
    38:'We experience the room as guests do',
    39:'We analyse every touchpoint to find opportunities for improvement and differentiation, from arrival to departure.',
    40:'Lack of identity',41:'Limited emotional connection',42:'Untapped experience potential',43:'Little differentiation from competitors',
    44:'A beautiful room is not necessarily an unforgettable experience. Low emotional engagement → lukewarm reviews without enthusiasm → lower chance of repeat visits.',
    46:'We create the thematic identity',
    47:'We strategically design the experience we want the guest to live.',
    48:'Disconnects from tension',49:'Experiences the sunset differently',50:'Creates moments worth sharing',
    52:'<b>1 · Welcome</b>A thoughtful welcome with local flavours and a personal message.',
    53:'<b>2 · Sunset Moment</b>Moments of calm to enjoy the sunset.',
    54:'<b>3 · Wellness Touch</b>Natural scents, soft materials and details that help you truly relax.',
    55:'<b>4 · Gentle Close</b>Warm lighting, calm music and the ideal conditions to wind down.',
    57:'We design every moment of the stay',
    59:'First impression &amp; personal welcome',61:'The peak moment of the experience',
    63:'Moments that awaken the senses',65:'Conditions for a calm end to the day',
    66:'Every detail supports the experience and strengthens the emotional connection.',
    70:'Personal greeting',71:'Welcome drink with local identity',72:'Signature scent &amp; sound',
    73:'A small story, a big connection',74:'Smooth transition to the room',
    75:'Measurement &amp; Optimisation',
    76:'We measure what matters — and improve what can be better',
    77:'Baseline',78:'We agree on indicators and a comparable period before the intervention.',
    79:'Pilot',80:'We record the date, cost and areas of implementation.',
    81:'Evaluation',82:'We extract feedback and changes in available indicators.',
    83:'Improvement',84:'We prioritise corrections and next experiences.',
    85:'Before &amp; After',
    86:'One room. <em>Two completely different experiences.</em>',
    87:'BEFORE',88:'AFTER <small>Concept Room · Aegean Harmony</small>',
    89:'Neutral · Plain · No identity · Little light · No experience · No emotion',
    90:'Identity · Experience · Emotion · Warm light · Theme · Character · Unforgettable stay',
    91:'Drag the line or keep scrolling',
    92:'In-season interventions too? Of course!',
    95:'A first impression that lasts',97:'Almost zero cost',99:'Aesthetic improvements',103:'Social sharing',
    96:'Small Rituals',98:'Lighting &amp; Atmosphere',
    104:'Results:',105:'No renovation needed • Applied immediately • Brings reviews',
    108:'Creating experiences does not stop at one concept. We can develop an entire collection of themed rooms, designed around your guests\' preferences and motivations.',
    110:'Impact in practice',
    111:'Targeted benefits and indicative metrics. The impact is evaluated after implementation, using available comparable data.',
    113:'Better reviews<br>Stronger emotional connection',
    115:'More social sharing<br>Stronger brand awareness',
    117:'More repeat bookings<br>Long-term customer loyalty',
    119:'Premium experience vs. the competition<br>Higher ADR*, occupancy and RevPAR*',
    
    121:'Indicative scenarios: Revenue = customers × ADR (average daily rate) × nights per year.',
    122:'Today',123:'+10% on every factor',
    125:'Number of customers',127:'ADR · average daily rate',129:'Nights per year',131:'Revenue',
    132:'*ADR = Average Daily Rate · *RevPAR = Revenue Per Available Room',
    133:'Proposal',
    135:'We create experiences that turn a room into a reason to choose your hotel.',
    136:'<b>Experience Audit</b>A visit to your property (or online) and an assessment of the experience through the guest\'s eyes.',
    137:'<b>Concept Design</b>Design of a themed experience tailored to the hotel\'s identity and goals.',
    138:'<b>Guest Experience Flow</b>Shaping every touchpoint from arrival to departure.',
    139:'<b>Implementation Guide</b>Detailed reports, supplier suggestions and an implementation guide.',
    140:'<b>Market, Price &amp; Revenue Strategy</b>Recommendations based on perceived value, market trends and competitor analysis.',
    142:'4–6 weeks',143:'<small>From</small> €2,500 <small>+ VAT</small>',
    144:'Market &amp; competitor research',145:'Guest experience &amp; Customer Journey analysis',
    146:'Creation of Signature Experiences',147:'Detailed implementation plan',
    148:'1 free on-site or online audit (Experience Audit) of your current customer journey + free content',
    149:'★ Most popular',151:'6–8 weeks',152:'<small>From</small> €3,500 <small>+ VAT</small>',
    153:'Everything included in the previous package +',
    154:'Detailed market &amp; competitor report',155:'Review &amp; guest sentiment analysis',
    156:'Market position analysis',157:'Growth &amp; revenue opportunity analysis - website review &amp; strategic growth of direct bookings',
    159:'8–12 weeks',160:'<small>From</small> €5,000 <small>+ VAT</small>',161:'Everything included in the previous packages +',
    162:'Suitable supplier recommendations',163:'Support selecting materials &amp; equipment',
    164:'Extended implementation support',165:'Free 360° photography of the space',
    167:'6 or 12 months, extendable',168:'<small>From</small> €1,500<small>/month + VAT</small>',169:'Everything included in the previous packages +',
    170:'Continuous optimisation of the guest experience',171:'Coordination with management &amp; staff',
    172:'Collaboration with decorators / designers',173:'Ongoing adaptation &amp; development of new experiences',
    174:'2 free on-site or online audits (Experience Audits) of your current customer journey / year',
    175:'Final investment',
    176:'* Prices shown are starting prices. The final investment depends on the size and complexity of the property, the scope of the Customer Journey, the spaces and experience touchpoints included, and the scale of implementation. After a short discovery meeting and scope definition, a personalised financial proposal is provided.',
    177:'<b>Rollout &amp; Adaptation:</b> if a designed concept is extended to additional rooms, villas, buildings or spaces, a separate Rollout / Adaptation Fee may apply, depending on the scale of implementation and the degree of adaptation required.',
    
    180:'The experience does not stand still.',
    181:'If you prefer, we remain strategic partners with regular reviews, fresh ideas and continuous evolution of the concept, so it stays relevant, competitive and appealing to your guests.',
    182:'Let\'s create something unique together!',
    183:'Book our next meeting to discuss and walk through our packages.',
    184:'Marianna Spanidi',186:'Michail Kolettis',
    188:'Send us a message',189:'Full name',191:'Hotel / Property',192:'Interested in',
    193:'Not sure yet',201:'Our approach is built on an <b>in-depth analysis of your audience and your business data</b>, so that targeted actions raise perceived value and, in turn, profitability — <span class="gold">without requiring renovations or other expenses</span>. Our services are advisory in nature, in a field that differentiates your business in the market straight away and is not yet widely available in Greece. It is untapped value that gives an even greater advantage to whoever takes the initiative first — with results visible from the very first season the changes are applied.',198:'Message',199:'Send'
  };
  Object.assign(EN, {"9": "Increase profitability by growing direct bookings and charging strategically higher nightly rates.", "401": "Beyond design advice. <span class=\"gold\">we create memorable moments that set your property apart.</span>", "402": "For luxury properties, boutique hotels and villas that want to stand out for their experience, not just their price.", "303": "Find your best-fit package", "403": "Book a free intro call", "14": "Growth partners in the hospitality of the future.", "16": "We combine creativity, behavioural insights and data analysis to increase the value of the guest experience and the return on your investment.", "17": "We are neither an agency nor interior decorators. We work as <span class=\"gold\">strategic profitability and growth partners</span> for the hospitality businesses of tomorrow, alongside your existing teams.", "19": "The challenge of luxury hospitality", "404": "How can you raise your rate without diminishing the value guests perceive?", "405": "A beautiful space alone is not always enough to justify a higher rate. We design experiences that make guests feel the extra cost is more than worthwhile. When your experience stands out, price is no longer the sole deciding factor.", "20": "How can I raise ADR without compromising perceived value for money?", "21": "We build perceived value through distinctive experiences that support premium pricing.", "22": "How can I stand out on booking platforms?", "23": "We create reasons to book beyond price, location and amenities.", "27": "When the experience stands out, price is no longer the sole criterion.", "28": "We turn rooms, villas and hotels into <span class=\"gold\">distinctive stay experiences</span> guests remember, share and want to relive.", "32": "<i>04</i>Premium pricing <small>with a focus on perceived value for money</small>", "36": "We design the entire guest journey, from first contact to after departure, around your property identity, audience needs and business goals.", "201": "Our approach is based on <b>in-depth analysis of your audience and data</b>. We enhance existing spaces through targeted interventions, <span class=\"gold\">without necessarily requiring renovation</span>. Each proposal has a specific objective and is assessed against its cost and expected value.", "39": "We assess the current journey from discovery and booking to after departure, including reviews, strengths and opportunities to differentiate.", "44": "A beautiful room is not necessarily a memorable experience. We identify where extra value can be created without unnecessary investment.", "47": "We design your property’s unique experiential identity: from personalised surprise boxes and relaxation rituals to interactive moments that evoke emotion. We combine carefully chosen objects, local products, scents, lighting and stories rooted in the property and destination. We do not merely add objects — we create reasons for guests to interact with the space and remember it.", "410": "Creating desire and clear expectations", "411": "Anticipation and personalisation", "412": "First impression and personal welcome", "413": "Peak moments of the stay", "414": "Relaxation and sensory engagement", "415": "A memorable end to the stay", "416": "Recommendations, return visits and direct bookings", "66": "We draw on the Peak-End Rule: peak moments and the end of an experience strongly influence how it is remembered.", "89": "Quality space · Conventional stay · Limited experiential connection", "90": "Warm lighting · Personal surprise · Sensory experience · Emotional connection", "420": "Illustrative concept, not a documented client result.", "105": "Targeted interventions • No renovation necessarily required • In-season implementation possible", "120": "In the long term, we aim to influence more than ADR. See what a small increase in each driver could mean.", "121": "Illustrative scenario: room revenue = bookings × ADR × average length of stay. A 10% increase in each driver assumes sufficient capacity and demand.", "125": "Annual bookings", "129": "Average stay (nights)", "131": "Room revenue", "135": "We create experiences that become a reason to choose your property and support premium pricing.", "137": "<b>Concept Design</b>Signature experiences, thematic identity and interactive moments tailored to your property.", "138": "<b>Guest Experience Flow</b>Shaping every touchpoint from discovery to after departure.", "421": "Suitable for individual properties with long-term goals, multi-property portfolios and property management companies.", "422": "<a class=\"art-link\" href=\"https://mariann-span.github.io/Mariannas-Art/\" target=\"_blank\" rel=\"noopener\">Explore our handmade artworks</a> — an optional extra for every package.", "311": "Find the package that suits you best", "312": "Enter your details to estimate additional annual revenue with a 12% ADR uplift and see the corresponding package recommendation.", "318": "Calculate", "183": "Discover your property’s potential in a free, no-obligation introductory call.", "423": "<a class=\"btn\" href=\"https://calendar.app.google/Azsf4BG5uyMgbiCw7\" target=\"_blank\" rel=\"noopener\">Book a free intro call</a>", "424": "View packages"});
  Object.assign(EN, {"401": "Beyond strategy and aesthetic advice, <span class=\"gold\">we create moments that last.</span>", "402": "For luxury properties, boutique hotels and villas that want to stand out for their experience and stop competing on price.", "302": "Book a free online call", "403": "I want a free property assessment", "404": "How can you raise your prices while offering guests more value?", "25": "Building loyalty and strengthening guest retention through powerful memories that evoke emotions and a desire to relive them.", "27": "When the experience stands out, price is no longer the sole criterion for choosing your property.", "32": "<i>04</i>Premium pricing <b class=\"gold\">&gt;10%</b> <small>illustrative target, not a guarantee</small>", "33": "<i>05</i>Meaningful competitive differentiation", "16": "We combine creativity, behavioural insights and data analysis to increase the value of your business through experiences that enhance the feeling of luxury.", "423": "<a class=\"btn\" href=\"https://calendar.app.google/Azsf4BG5uyMgbiCw7\" rel=\"noopener\" target=\"_blank\">I want a free property assessment</a>", "183": "Discover your property’s potential in a free, no-obligation assessment.", "47": "We design your property’s unique experiential identity: from personalised surprise boxes and relaxation rituals to interactive moments that evoke emotion. We combine carefully chosen objects, local products, scents, lighting and stories rooted in the property and destination. We do not merely add materials; we create reasons for guests to interact with the space and remember it.", "450": "Frequently asked questions", "451": "My property is already luxurious and aesthetically complete. Do I need Experience Design?", "452": "Experience Design builds on your existing quality and identity, adding experiential elements and emotional value.", "453": "Do I need to renovate?", "454": "Not necessarily. Many interventions build on existing spaces, selected products, lighting and guest interaction.", "455": "Can changes be implemented during the season?", "456": "Yes, depending on the property and interventions, we can design solutions without interrupting operations.", "457": "We already have an interior designer, property manager or marketing agency. Can we work together?", "458": "Absolutely. We complement your existing team and strategy.", "459": "Can we work remotely?", "460": "Yes. Analysis, design and much of our guidance can take place online, with on-site visits where needed.", "461": "How will I know if my investment is paying off?", "462": "We agree on goals and metrics upfront, then review available data across comparable periods, accounting for market conditions.", "463": "How much does a collaboration cost?", "464": "Costs depend on the property size, needs and scope. The initial assessment is free."});
  const MSG = {
    el:{ sending:'Αποστολή…', ok:'Ευχαριστούμε! Λάβαμε το μήνυμά σας και θα επικοινωνήσουμε σύντομα.', invalid:'Συμπληρώστε ονοματεπώνυμο, έγκυρο email και μήνυμα.',
         fail:'Δεν ήταν δυνατή η αποστολή. Δοκιμάστε ξανά ή γράψτε μας στο ', title:'Luxury Guest Experience Design',
         desc:'Μετατρέπουμε δωμάτια και ξενοδοχεία σε signature εμπειρίες που αυξάνουν την αντιλαμβανόμενη αξία, την πιστότητα και τον τζίρο.',
         notes:['Βάση σύγκρισης: 60.000€','Νέα ενδεικτικά έσοδα 79.860€, δηλαδή +19.860€ επιπρόσθετα έσοδα (πριν από κόστη).'], baAria:'Σύγκριση πριν και μετά' },
    en:{ sending:'Sending…', ok:'Thank you! We have received your message and will be in touch shortly.', invalid:'Please enter your name, a valid email and a message.',
         fail:'We could not send your message. Please try again or email us at ', title:'Luxury Guest Experience Design',
         desc:'We turn rooms and hotels into signature experiences that raise perceived value, loyalty and revenue.',
         notes:['Baseline: €60,000','New indicative revenue €79,860, meaning €19,860 additional revenue (before costs).'], baAria:'Before and after comparison' }
  };
  const nodes = [...document.querySelectorAll('[data-t]')].map(el => ({ el, el_: el.innerHTML, en: EN[el.dataset.t] }));
  const desc = document.querySelector('meta[name="description"]');
  let lang = 'el';
  function apply(l) {
    lang = l === 'en' ? 'en' : 'el';
    document.documentElement.lang = lang;
    for (const n of nodes) n.el.innerHTML = (lang === 'en' && n.en != null) ? n.en : n.el_;
    document.title = MSG[lang].title; if (desc) desc.content = MSG[lang].desc;
    const h = document.querySelector('.ba-handle'); if (h) h.setAttribute('aria-label', MSG[lang].baAria);
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    try { localStorage.setItem('lang', lang); } catch (e) {}
    window.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }
  window.I18N = { get lang() { return lang; }, t: k => MSG[lang][k] };
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => apply(b.dataset.lang)));
  let saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
  const q = new URLSearchParams(location.search).get('lang');
  const start = q || saved || ((navigator.language || '').toLowerCase().startsWith('el') ? 'el' : 'en');
  if (start === 'en') apply('en'); else { lang = 'el'; window.dispatchEvent(new CustomEvent('langchange', { detail: 'el' })); }
})();
