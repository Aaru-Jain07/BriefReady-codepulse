/* BriefReady flow: everything between "message read" and "brief ready".
   Pure functions, no screen and no network, so the browser, the server and the tests all use the same rules. */
(function (root) {
  'use strict';
  const LANGS = { en: 'English', hl: 'Hinglish', hi: 'हिन्दी', mr: 'मराठी', gu: 'ગુજરાતી' };
  const L = (en, hl, hi, mr, gu) => ({ en, hl, hi, mr, gu });

  // Hours usually redone when this point is guessed wrong. Our own planning estimates: shown as estimates, and the user can change each one.
  const REDO = { type: 24, scope: 12, features: 14, deadline: 6, content: 8, done: 8, budget: 6, platform: 10, design: 10, tech: 5, audience: 4, approver: 6, revisions: 6, support: 3 };
  const SHORT = { type: 'What to build', scope: 'Pages', features: 'Features', deadline: 'Deadline', content: 'Who gives text and photos', done: 'What counts as finished', budget: 'Budget', platform: 'Devices', design: 'Look', tech: 'Domain and hosting', audience: 'Who will use it', approver: 'Who approves', revisions: 'Rounds of changes', support: 'Help after launch' };
  const WHY = {
    type: 'A website, an app and an online shop are three very different jobs.',
    scope: 'You price and plan by the page. "Simple" can mean 3 pages to one person and 15 to another.',
    features: 'One extra feature, such as online orders, can take longer than the whole site.',
    deadline: 'A loose date turns into "why is it late?" even when you are on time.',
    content: 'Most sites are late because text and photos arrive late, not because of the code.',
    done: 'Without this, the project never ends. There is always one more small change.',
    budget: 'It decides what fits. Better to know now than after you design it.',
    platform: 'A phone app is a separate build from a website.',
    design: '"Modern" is a feeling. Two or three example sites make it something you can build.',
    tech: 'You cannot put the site live without a domain and a place to host it.',
    audience: 'The first screen should be made for the person who will really open it.',
    approver: 'If someone new joins at the end, you may have to redo approved work.',
    revisions: 'Agreeing on a number now is easier than refusing the sixth change later.',
    support: 'Clients expect help after launch. Say now what is included.'
  };
  // Tap-to-answer choices. set = the line that goes in the brief · then = what this choice changes · best = our suggestion · cost = its trade-off
  const OPT = {
    type: [
      { id: 'site', best: 1, t: L('A website', 'Website', 'वेबसाइट', 'वेबसाइट', 'વેબસાઇટ'), set: 'Website', then: ['Opens on any phone, nothing to install', 'Needs a domain and hosting'], cost: 'No app icon on the customer\'s phone.' },
      { id: 'shop', t: L('An online shop', 'Online store', 'ऑनलाइन दुकान', 'ऑनलाइन दुकान', 'ઓનલાઇન દુકાન'), set: 'Online shop', then: ['Adds products, stock, orders and payments', 'Client must keep prices up to date'] },
      { id: 'app', t: L('A phone app', 'Mobile app', 'मोबाइल ऐप', 'मोबाइल ॲप', 'મોબાઇલ એપ'), set: 'Mobile app', then: ['Separate build from a website', 'Needs app store accounts and review time'] }],
    scope: [
      { id: 'one', t: L('1 page', '1 page', '1 पेज', '1 पान', '1 પેજ'), set: '1 page, all sections on it', then: ['Quickest to build', 'Little room to grow later'] },
      { id: 'five', best: 1, t: L('3 to 5 pages', '3 se 5 pages', '3 से 5 पेज', '3 ते 5 पाने', '3 થી 5 પેજ'), set: '5 pages at most: Home, About, Products or services, Gallery, Contact', then: ['Fits most small businesses', 'Any page after the 5th is extra work'], cost: 'Less detail for each product or service.' },
      { id: 'ten', t: L('6 to 10 pages', '6 se 10 pages', '6 से 10 पेज', '6 ते 10 पाने', '6 થી 10 પેજ'), set: '10 pages at most, list to be attached', then: ['Needs about twice the text and photos', 'Page list needed before design starts'] }],
    features: [
      { id: 'basic', best: 1, t: L('Contact form and WhatsApp button', 'Contact form aur WhatsApp button', 'संपर्क फ़ॉर्म और WhatsApp बटन', 'संपर्क फॉर्म आणि WhatsApp बटण', 'સંપર્ક ફોર્મ અને WhatsApp બટન'), set: 'Contact form and WhatsApp button', then: ['No login and no payment set-up', 'Orders are handled by chat'], cost: 'Someone must reply to each message.' },
      { id: 'order', t: L('Online orders or booking', 'Online order ya booking', 'ऑनलाइन ऑर्डर या बुकिंग', 'ऑनलाइन ऑर्डर किंवा बुकिंग', 'ઓનલાઇન ઓર્ડર અથવા બુકિંગ'), set: 'Online orders or booking', then: ['Adds an order list and alerts for the client', 'Needs rules for cancelling and refunds'] },
      { id: 'pay', t: L('Orders with online payment', 'Order aur online payment', 'ऑर्डर और ऑनलाइन भुगतान', 'ऑर्डर आणि ऑनलाइन पेमेंट', 'ઓર્ડર અને ઓનલાઇન ચુકવણી'), set: 'Online orders with online payment', then: ['Client needs a payment account and bank papers', 'Adds test payments before launch'] }],
    content: [
      { id: 'client', best: 1, t: L('We will send text, photos and logo', 'Text, photos aur logo hum denge', 'टेक्स्ट, फ़ोटो और लोगो हम देंगे', 'मजकूर, फोटो आणि लोगो आम्ही देऊ', 'લખાણ, ફોટા અને લોગો અમે આપીશું'), set: 'Client sends text, photos and logo', then: ['Set a date for sending them', 'Launch moves if they arrive late'], cost: 'Your dates depend on the client.' },
      { id: 'team', t: L('You make everything', 'Sab aap banao', 'सब आप बनाएँ', 'सर्व तुम्ही तयार करा', 'બધું તમે બનાવો'), set: 'Freelancer writes text and arranges photos', then: ['Adds writing and photo work to the price', 'Client must check all facts'] },
      { id: 'mix', t: L('We send photos, you write text', 'Photos hum denge, text aap likho', 'फ़ोटो हम देंगे, टेक्स्ट आप लिखें', 'फोटो आम्ही देऊ, मजकूर तुम्ही लिहा', 'ફોટા અમે આપીશું, લખાણ તમે લખો'), set: 'Client sends photos and logo, freelancer writes the text', then: ['Adds writing work to the price', 'One round to check the text'] }],
    done: [
      { id: 'list', best: 1, t: L('When every item on the brief is live and checked', 'Jab brief ki har cheez live ho aur check ho jaye', 'जब ब्रीफ़ की हर चीज़ लाइव हो और जाँची जाए', 'ब्रीफमधील प्रत्येक गोष्ट लाइव्ह आणि तपासून झाल्यावर', 'જ્યારે બ્રીફની દરેક વસ્તુ લાઇવ થાય અને ચકાસાય'), set: 'Finished when every item in this brief is live and the client has checked it', then: ['This brief becomes the checklist', 'New ideas become a new, paid job'], cost: 'Both sides must keep the brief up to date.' },
      { id: 'days', t: L('7 days after launch with no problems', 'Launch ke 7 din baad, agar koi problem na ho', 'लॉन्च के 7 दिन बाद, अगर कोई दिक़्क़त न हो', 'लाँचनंतर 7 दिवस अडचण न आल्यास', 'લોન્ચ પછી 7 દિવસ, જો કોઈ તકલીફ ન આવે'), set: 'Finished 7 days after launch if no problem is reported', then: ['Final payment waits a week', 'You must be free to fix things that week'] },
      { id: 'say', t: L('When we say it is okay', 'Jab hum okay bolein', 'जब हम ठीक कहें', 'आम्ही ठीक म्हटल्यावर', 'જ્યારે અમે બરાબર કહીએ'), set: 'Finished when the client says so in writing', then: ['No fixed end, so agree on rounds of changes', 'Get the yes on message or email'] }],
    budget: [
      { id: 'b1', t: L('Up to ₹25,000', '₹25,000 tak', '₹25,000 तक', '₹25,000 पर्यंत', '₹25,000 સુધી'), set: 'Up to ₹25,000', then: ['Suits a small site with a contact form', 'Extras go to a later phase'] },
      { id: 'b2', t: L('₹25,000 to ₹60,000', '₹25,000 se ₹60,000', '₹25,000 से ₹60,000', '₹25,000 ते ₹60,000', '₹25,000 થી ₹60,000'), set: '₹25,000 to ₹60,000, not more', then: ['Room for a few pages and one bigger feature', 'Say what is left out'] },
      { id: 'b3', t: L('More than ₹60,000', '₹60,000 se zyada', '₹60,000 से ज़्यादा', '₹60,000 पेक्षा जास्त', '₹60,000 થી વધુ'), set: 'More than ₹60,000, exact limit to be written in the quote', then: ['Room for orders, payments or an app', 'Split the payment into stages'] },
      { id: 'b0', best: 1, t: L('Send me a price first', 'Pehle aap price batao', 'पहले आप क़ीमत बताएँ', 'आधी तुम्ही किंमत सांगा', 'પહેલા તમે ભાવ કહો'), set: 'Freelancer sends a price for this brief, client approves before work starts', then: ['No work before the price is approved', 'You can offer a small and a full version'], cost: 'You spend time on a quote that may be refused.' }],
    platform: [
      { id: 'web', best: 1, t: L('Website that works on phone and laptop', 'Website jo phone aur laptop dono par chale', 'वेबसाइट जो फ़ोन और लैपटॉप दोनों पर चले', 'फोन आणि लॅपटॉप दोन्हीवर चालणारी वेबसाइट', 'ફોન અને લેપટોપ બંને પર ચાલતી વેબસાઇટ'), set: 'Website for phones and laptops, no app', then: ['One build for everyone', 'Test on a small phone first'], cost: 'No app icon or app store listing.' },
      { id: 'android', t: L('Android app', 'Android app', 'Android ऐप', 'Android ॲप', 'Android એપ'), set: 'Android app', then: ['Needs a Play Store account', 'iPhone users cannot use it'] },
      { id: 'both', t: L('Android and iPhone apps', 'Android aur iPhone dono app', 'Android और iPhone दोनों ऐप', 'Android आणि iPhone दोन्ही ॲप', 'Android અને iPhone બંને એપ'), set: 'Android and iPhone apps', then: ['Two store accounts and two reviews', 'More testing time'] }],
    design: [
      { id: 'refs', best: 1, t: L('I will send 2 or 3 sites I like', 'Main 2-3 pasand ki sites bhejunga', 'मैं अपनी पसंद की 2-3 साइट भेजूँगा', 'मी आवडत्या 2-3 साइट पाठवतो', 'હું ગમતી 2-3 સાઇટ મોકલીશ'), set: 'Follow the 2 or 3 example sites the client sends', then: ['Design starts after the links arrive', 'Ask what they like in each one'], cost: 'You wait for the links.' },
      { id: 'brand', t: L('Follow our logo and colours', 'Hamare logo aur colours ke hisaab se', 'हमारे लोगो और रंगों के हिसाब से', 'आमच्या लोगो आणि रंगांप्रमाणे', 'અમારા લોગો અને રંગો પ્રમાણે'), set: 'Follow the client\'s logo and colours', then: ['Ask for the original logo file', 'Fewer design choices to discuss'] },
      { id: 'free', t: L('You choose, we will pick from 2 designs', 'Aap banao, hum 2 mein se chunenge', 'आप बनाएँ, हम 2 में से चुनेंगे', 'तुम्ही बनवा, आम्ही 2 मधून निवडू', 'તમે બનાવો, અમે 2 માંથી પસંદ કરીશું'), set: 'Freelancer makes 2 first-page designs, client picks one', then: ['Two designs to make instead of one', 'Only one is taken forward'] }],
    tech: [
      { id: 'none', best: 1, t: L('We have nothing yet, please set it up', 'Abhi kuch nahi hai, aap kara do', 'अभी कुछ नहीं है, आप करा दें', 'अजून काही नाही, तुम्ही करून द्या', 'હજી કંઈ નથી, તમે કરી આપો'), set: 'Freelancer sets up domain and hosting, in the client\'s name, client pays the yearly cost', then: ['Buy it in the client\'s name', 'Yearly cost is separate from your fee'], cost: 'You may be called at every renewal.' },
      { id: 'have', t: L('We already have a domain and hosting', 'Domain aur hosting hai', 'डोमेन और होस्टिंग है', 'डोमेन आणि होस्टिंग आहे', 'ડોમેન અને હોસ્ટિંગ છે'), set: 'Client gives access to the current domain and hosting', then: ['Get the login before work starts', 'Check the old host can run the new site'] },
      { id: 'edit', t: L('We must be able to edit it ourselves', 'Hum khud change kar sakein', 'हम ख़ुद बदलाव कर सकें', 'आम्हाला स्वतः बदल करता यावेत', 'અમે જાતે ફેરફાર કરી શકીએ'), set: 'Client can change text and photos without help', then: ['Needs a simple editing screen', 'Add a short lesson at handover'] }],
    audience: [
      { id: 'local', best: 1, t: L('People near our shop', 'Hamare aas-paas ke log', 'हमारे आस-पास के लोग', 'आमच्या जवळचे लोक', 'અમારી આસપાસના લોકો'), set: 'People nearby, mostly on phones', then: ['Map, timings and call button go first', 'Must load fast on mobile data'], cost: 'Not made for customers in other cities.' },
      { id: 'india', t: L('Customers across India', 'Poore India ke customers', 'पूरे भारत के ग्राहक', 'संपूर्ण भारतातील ग्राहक', 'સમગ્ર ભારતના ગ્રાહકો'), set: 'Customers across India', then: ['Delivery areas and charges must be clear', 'May need more than one language'] },
      { id: 'biz', t: L('Other businesses', 'Doosre business', 'दूसरे व्यवसाय', 'इतर व्यवसाय', 'અન્ય વ્યવસાયો'), set: 'Other businesses', then: ['Past work and prices matter most', 'Add an enquiry form with company name'] }],
    approver: [
      { id: 'me', best: 1, t: L('Only me', 'Sirf main', 'सिर्फ़ मैं', 'फक्त मी', 'ફક્ત હું'), set: 'The client who sent the message', then: ['One person, one yes', 'Changes from others go through them'], cost: 'Work stops when this person is busy.' },
      { id: 'two', t: L('Me and my partner or family', 'Main aur mere partner ya family', 'मैं और मेरे पार्टनर या परिवार', 'मी आणि माझे भागीदार किंवा कुटुंब', 'હું અને મારા ભાગીદાર અથવા પરિવાર'), set: 'The client and a partner, together', then: ['Show the first design to both', 'Ask for one combined reply'] },
      { id: 'boss', t: L('Someone else', 'Koi aur', 'कोई और', 'दुसरे कोणीतरी', 'બીજું કોઈ'), set: 'Someone other than the client, name needed before design', then: ['Get the name and number now', 'Include them in the first call'] }],
    revisions: [
      { id: 'r1', t: L('1 round', '1 baar', '1 बार', '1 वेळा', '1 વાર'), set: '1 round of changes included', then: ['Client must send all changes together', 'Lower price'] },
      { id: 'r2', best: 1, t: L('2 rounds', '2 baar', '2 बार', '2 वेळा', '2 વાર'), set: '2 rounds of changes included, more are paid', then: ['One round for design, one before launch', 'A third round is charged'], cost: 'You must say no, politely, to free extras.' },
      { id: 'r4', t: L('4 rounds', '4 baar', '4 बार', '4 वेळा', '4 વાર'), set: '4 rounds of changes included, more are paid', then: ['Add this time to the price', 'Launch date needs more space'] }],
    support: [
      { id: 's1', best: 1, t: L('1 month', '1 mahina', '1 महीना', '1 महिना', '1 મહિનો'), set: '1 month of free fixes after launch, new work is paid', then: ['Covers mistakes, not new ideas', 'After that, pay per job'], cost: 'You keep some time free that month.' },
      { id: 's12', t: L('1 year', '1 saal', '1 साल', '1 वर्ष', '1 વર્ષ'), set: '1 year of support, paid yearly', then: ['Agree on a yearly price', 'Say how fast you will reply'] },
      { id: 's0', t: L('Not needed', 'Zaroorat nahi', 'ज़रूरत नहीं', 'गरज नाही', 'જરૂર નથી'), set: 'No support after handover', then: ['Hand over all logins and files', 'Any later work is a new job'] }]
  };
  // Which open points stop which piece of work
  const WORK = [
    { id: 'price', name: 'Give a price', needs: ['type', 'scope', 'features', 'budget'] },
    { id: 'plan', name: 'Fix the dates', needs: ['deadline', 'scope', 'content'] },
    { id: 'design', name: 'Design the first page', needs: ['design', 'audience', 'content'] },
    { id: 'build', name: 'Build it', needs: ['scope', 'features', 'platform', 'design'] },
    { id: 'live', name: 'Put it live', needs: ['tech', 'approver'] },
    { id: 'close', name: 'Close the job and get paid', needs: ['done', 'approver', 'revisions', 'support'] }];

  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const nice = d => d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear();
  const FEST = [['Diwali', /diwali|deepavali|दिवाली|दीवाली|दिवाळी|દિવાળી/i, [[2026, 10, 8], [2027, 9, 29]]], ['Holi', /\bholi\b|होली|होळी|હોળી/i, [[2027, 2, 22]]], ['Ganesh Chaturthi', /ganesh|ganpati|गणेश|गणपती/i, [[2027, 8, 4]]], ['Christmas', /christmas|xmas/i, [[2026, 11, 25], [2027, 11, 25]]]];
  function dateOptions(quote, now) {
    const plus = n => new Date(now.getFullYear(), now.getMonth(), now.getDate() + n), mk = (id, d, en, hl, hi, mr, gu, then, best, cost) => ({ id, best, t: L(en, hl, hi, mr, gu), set: 'Live by ' + nice(d) + ', fixed date', then, cost });
    const f = FEST.find(x => x[1].test(quote || '')), day = f && f[2].map(a => new Date(...a)).find(d => d - now > 14 * 864e5);
    if (day) { const w = new Date(day.getFullYear(), day.getMonth(), day.getDate() - 14), n = f[0], a = nice(w), b = nice(day);
      return [mk('early', w, `2 weeks before ${n} (${a})`, `${n} se 2 hafte pehle (${a})`, `${n} से 2 हफ़्ते पहले (${a})`, `${n}च्या 2 आठवडे आधी (${a})`, `${n}ના 2 અઠવાડિયા પહેલા (${a})`, ['Ready before the festival rush', 'Time to fix small problems'], 1, 'Text and photos are needed earlier.'),
        mk('onday', day, `By ${n} itself (${b})`, `${n} tak (${b})`, `${n} तक (${b})`, `${n}पर्यंत (${b})`, `${n} સુધી (${b})`, ['No spare days if something breaks', 'You may be working on the holiday'])]; }
    const o = [[14, '2 weeks', '2 hafte', '2 हफ़्ते', '2 आठवडे', '2 અઠવાડિયા', ['Only a small site fits', 'All text and photos needed this week']], [30, '1 month', '1 mahina', '1 महीना', '1 महिना', '1 મહિનો', ['Enough for about 5 pages', 'Client replies needed within a day or two'], 1, 'Bigger features may have to wait.'], [60, '2 months', '2 mahine', '2 महीने', '2 महिने', '2 મહિના', ['Room for orders or payments', 'Agree on a halfway check']]];
    return o.map(([n, en, hl, hi, mr, gu, then, best, cost]) => { const d = plus(n), s = ' (' + nice(d) + ')'; return mk('d' + n, d, en + s, hl + s, hi + s, mr + s, gu + s, then, best, cost); });
  }
  const rs = n => '₹' + Math.round(n).toLocaleString('en-IN');
  // If the client already wrote an amount, ask about that amount instead of offering random ranges.
  function budgetOptions(quote) {
    const E = root.SpecEngine || require('./engine.js'), got = []; for (const m of E.normDigits(String(quote || '')).matchAll(/\d[\d,.]*\s*(?:k\b|lakhs?|lacs?|l\b|हज़ार|हजार|लाख|હજાર|લાખ)?/gi)) { const u = m[0], n = parseFloat(u.replace(/,/g, '')) * (/k|हज़ार|हजार|હજાર/i.test(u) ? 1e3 : /l|लाख|લાખ/i.test(u) ? 1e5 : 1); if (n >= 1000 && n < 1e8 && !got.includes(n)) got.push(n); }
    if (!got.length) return OPT.budget; const list = got.slice(0, 3).sort((a, b) => a - b), top = list[list.length - 1], ask = OPT.budget[3];
    const o = list.map((n, i) => ({ id: 'x' + n, best: i === 0 ? 1 : 0, t: L(rs(n) + ' is the limit', rs(n) + ' se zyada nahi', rs(n) + ' से ज़्यादा नहीं', rs(n) + ' पेक्षा जास्त नाही', rs(n) + ' થી વધુ નહીં'), set: rs(n) + ' is the limit', then: ['Plan the work to fit this amount', 'Anything extra needs a new price'], cost: i === 0 ? 'Some wishes may have to wait.' : '' }));
    if (list.length === 1) o.push({ id: 'more', t: L('Can go up to ' + rs(top * 1.25) + ' if needed', 'Zaroorat ho to ' + rs(top * 1.25) + ' tak', 'ज़रूरत हो तो ' + rs(top * 1.25) + ' तक', 'गरज असल्यास ' + rs(top * 1.25) + ' पर्यंत', 'જરૂર પડે તો ' + rs(top * 1.25) + ' સુધી'), set: 'About ' + rs(top) + ', up to ' + rs(top * 1.25) + ' with approval', then: ['Ask before crossing ' + rs(top), 'Gives room for one bigger feature'] });
    return [...o, { ...ask, best: 0, cost: '' }];
  }
  function pageOptions(quote) { if (/product|item|sku|प्रोडक्ट|उत्पाद|सामान/i.test(quote || '')) return OPT.scope;   // 60 products are not 60 pages
    const m = /(\d{1,3})\s*(?:-|to|se|से)?\s*(\d{1,3})?/.exec((root.SpecEngine || require('./engine.js')).normDigits(String(quote || ''))), n = m && +(m[2] || m[1]); if (!n || n > 200) return OPT.scope; const p = n === 1 ? ['1 page', '1 पेज', '1 पान', '1 પેજ'] : [n + ' pages', n + ' पेज', n + ' पाने', n + ' પેજ'];
    return [{ id: 'n' + n, best: 1, t: L(p[0] + ', not more', p[0] + ', isse zyada nahi', p[1] + ', इससे ज़्यादा नहीं', p[2] + ', यापेक्षा जास्त नाही', p[3] + ', આનાથી વધુ નહીં'), set: p[0] + ' at most, names to be listed', then: ['Any page after that is extra work', 'Get the page names before design'], cost: 'New page ideas will cost extra.' }, ...OPT.scope.filter(o => o.id !== 'five' || n > 5 || n < 3).map(o => ({ ...o, best: 0, cost: '' }))]; }
  const optionsFor = (slot, quote, now) => slot === 'deadline' ? dateOptions(quote, now || new Date()) : slot === 'budget' ? budgetOptions(quote) : slot === 'scope' ? pageOptions(quote) : OPT[slot] || [];

  /* Reads the message, then takes back anything that only looks settled: "about 6 pages" and "40k ke aas paas" are guesses, not limits. */
  const NEAR = /(?:\b(?:about|around|approx\.?|approximately|roughly|almost|nearly|lagbhag|kareeb|karib)|लगभग|करीब|क़रीब|साधारण|અંદાજે|લગભગ)\s*(?:₹|rs\.?|inr)?\s*$/i, NEAR2 = /^\s*(?:pages?\s*)?(?:ke? (?:aas|ass|as)[\s-]*(?:paas|pass|pas)\b|के आस[\s-]*पास|च्या आसपास|or so\b|approx|tak ho sakta)/i;
  function read(text, now) {
    const E = root.SpecEngine || require('./engine.js'), r = E.analyze(text, { now: now || new Date() }), t = r.original;
    r.items = r.items.filter(i => !(i.slot === 'content' && i.quote && /^you make it\b/i.test(i.quote.text)));
    for (const i of r.items) { if (i.status !== 'confirmed' || !i.quote) continue;
      if (/^(budget|scope)$/.test(i.slot) && (NEAR.test(t.slice(Math.max(0, i.quote.start - 18), i.quote.start)) || NEAR2.test(t.slice(i.quote.end, i.quote.end + 24)))) { i.status = 'unclear'; i.reason = 'This is a rough number, not a limit.'; }
      const d = i.slot === 'deadline' && /^(\d{4})-(\d\d)-(\d\d)/.exec(i.value); if (d) i.value = nice(new Date(+d[1], d[2] - 1, +d[3]));
      if (i.slot === 'content') { const h = /^Client provides: (.+)$/.exec(i.value); if (h) { const has = w => w.test(h[1]), miss = [[/text|content|copy/i, 'text'], [/photo|image|picture/i, 'photos'], [/logo/i, 'logo']].filter(x => !has(x[0])).map(x => x[1]); i.value = 'Client sends ' + h[1]; if (miss.length && miss.length < 3 && miss.includes('text')) { i.status = 'unclear'; i.reason = 'Only the ' + h[1] + ' are settled. Who gives the ' + miss.join(' and ') + '?'; } } }
      if (i.value) i.value = i.value[0].toUpperCase() + i.value.slice(1); }
    r.items.forEach(i => { if (i.reason) i.reason = i.reason.replace(/\s+[—–]\s+/g, '. ').replace(/\. ([a-z])/g, (m, c) => '. ' + c.toUpperCase()); });
    // "45k se zyada nahi" is a budget even when nobody says the word budget
    const cap = !r.items.some(i => i.slot === 'budget' && i.status !== 'missing') && /(?:₹|rs\.?\s*)?\d[\d,.]*\s*(?:k|hazaa?r|lakhs?|हज़ार|हजार|लाख)\s*(?:rupaye|rupees|रुपये)?\s*(?:se|से)\s*(?:zyada|jyada|jyaada|upar|ज़्यादा|ज्यादा|ऊपर)\s*(?:nahi|nahin|nhi|mat|नहीं)/i.exec(t);
    if (cap) { const m = r.items.findIndex(i => i.slot === 'budget'), it = { id: 'cap', slot: 'budget', label: 'Budget', value: 'Not more than ' + /^.*?(?:k|hazaa?r|lakhs?|हज़ार|हजार|लाख)/i.exec(cap[0])[0], status: 'confirmed', quote: { start: cap.index, end: cap.index + cap[0].length, text: cap[0] }, reason: '', source: 'rules' }; if (m >= 0) r.items[m] = it; else r.items.push(it); r.questions = r.questions.filter(q => q.slot !== 'budget'); }
    r.warnings = E.redFlags(text).map(f => ({ title: f.title, quote: f.quote }));
    const late = /(?:payments?|paise|paisa)\s+(?:baad\s*me(?:in)?|later|phir)|पैसे\s*बाद|पेमेंट\s*बाद/i.exec(text); if (late && !r.warnings.some(w => /pay|money/i.test(w.title))) r.warnings.unshift({ title: 'Payment comes later. Agree on part payment before you start.', quote: late[0] });
    return r;
  }
  /* A pasted or exported WhatsApp chat: works out who said what, so the freelancer's own words are never read as the client's. */
  const HEADS = [/^\u200e?\[(\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}),?\s+\d{1,2}[:.]\d{2}(?:[:.]\d{2})?\s*(?:[ap]\.?m\.?)?\]\s*(?:([^:]{1,60}?):\s)?/i, /^\u200e?\[\d{1,2}[:.]\d{2}(?:[:.]\d{2})?\s*(?:[ap]\.?m\.?)?,?\s+(\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4})\]\s*(?:([^:]{1,60}?):\s)?/i, /^\u200e?(\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}),?\s+\d{1,2}[:.]\d{2}(?:[:.]\d{2})?\s*(?:[ap]\.?m\.?)?\s*[-–]\s*(?:([^:]{1,60}?):\s)?/i];
  function chat(text) {
    const msgs = []; let cur = null; for (const line of String(text).replace(/[\u202f\u00a0]/g, ' ').split(/\r?\n/)) { let m = null; for (const h of HEADS) if ((m = h.exec(line))) break;
      if (m) { cur = m[2] ? { who: m[2].replace(/^[~\s\u200e]+/, '').trim(), text: line.slice(m[0].length).trim() } : null; if (cur) msgs.push(cur); } else if (cur) cur.text += '\n' + line; }
    const good = msgs.map(m => ({ who: m.who, text: m.text.replace(/\u200e/g, '').replace(/<(?:media omitted|attached:[^>]*|this message was edited)>/gi, '').replace(/^(?:image|video|audio|sticker|gif|document|contact card) omitted$/i, '').replace(/^(?:this message was deleted|you deleted this message)\.?$/i, '').trim() })).filter(m => m.text);
    if (good.length < 2) return null; const people = []; for (const m of good) { let p = people.find(x => x.name === m.who); if (!p) people.push(p = { name: m.who, n: 0, first: m.text.slice(0, 90) }); p.n++; }
    return { msgs: good, people };
  }
  const from = (c, who) => c.msgs.filter(m => m.who === who).map(m => m.text).join('\n');

  /* History: changes by the same person within half an hour are one version. */
  function record(vers, who, name, before, after, answers, now) {
    const ch = []; after.forEach((l, i) => { const b = before[i]; if (b.value !== l.value || b.status !== l.status) ch.push({ slot: l.slot, from: b.status === 'missing' ? '' : b.value, to: l.status === 'missing' ? '' : l.value, o: l.o }); }); if (!ch.length) return vers;
    const v = vers.slice(), last = v[v.length - 1], copy = JSON.parse(JSON.stringify(answers));
    if (last && last.who === who && who !== 'back' && now - last.at < 18e5) { const all = last.changes.map(c => ({ ...c })); ch.forEach(c => { const o = all.find(x => x.slot === c.slot); if (o) { o.to = c.to; o.o = c.o; } else all.push(c); }); v[v.length - 1] = { ...last, at: now, name: name || last.name, changes: all.filter(c => c.from !== c.to), answers: copy }; if (!v[v.length - 1].changes.length) v.pop(); }
    else v.push({ at: now, who, name: name || '', changes: ch, answers: copy }); return v.slice(-40);
  }
  /* One line per decision: what we know, who said it, and the words that prove it. */
  function lines(r, answers) {
    answers = answers || {}; const E = root.SpecEngine || (typeof require === 'function' ? require('./engine.js') : null), out = [];
    E.SLOTS.forEach((s, k) => {
      const its = r.items.filter(i => i.slot === s.id), sure = its.filter(i => i.status === 'confirmed'), hazy = its.filter(i => i.status === 'unclear'), a = answers[s.id], q = r.questions.find(x => x.slot === s.id);
      const clash = (r.conflicts || []).find(c => c.slot === s.id), need = clash || hazy.length || !sure.length, base = { id: 'B' + String(k + 1).padStart(2, '0'), slot: s.id, name: SHORT[s.id], quotes: its.filter(i => i.quote && i.quote.text).map(i => i.quote), q, ask: q ? q.q : s.q };
      const said = sure.map(i => i.value).filter((v, i, z) => z.indexOf(v) === i).join(', ').replace(/, Named pages: /, ', including ');
      if (a) out.push({ ...base, status: 'confirmed', by: a.by, value: a.keep && said ? said + '. ' + a.text : a.text, answered: true, o: a.o, known: a.keep ? said : '' });
      else if (!need) out.push({ ...base, status: 'confirmed', by: 'message', value: said });
      else if (clash) out.push({ ...base, status: 'unclear', clash: clash.mentions.map(m => m.quote ? m.quote.text : m.value), value: 'Two different answers: ' + clash.mentions.map(m => '"' + (m.quote ? m.quote.text : m.value) + '"').join(' and '), known: said });
      else if (hazy.length) out.push({ ...base, status: 'unclear', value: hazy.map(i => i.quote && i.quote.text ? '"' + i.quote.text + '"' : i.value).join(', '), why: hazy[0].reason, known: said });
      else out.push({ ...base, status: 'missing', value: 'Not mentioned' });
    });
    return out;
  }
  const weight = l => l.status === 'confirmed' ? 0 : l.status === 'unclear' && !l.clash ? .6 : 1;
  function risk(ls, redo) { const h = l => Math.round(((redo || {})[l.slot] || REDO[l.slot]) * weight(l)); return { hours: ls.reduce((n, l) => n + h(l), 0), of: h }; }
  // The next question is the one that costs the most if guessed, counting how much work it is holding up.
  function queue(ls, redo) { const R = risk(ls, redo); return ls.filter(l => l.status !== 'confirmed').map(l => ({ ...l, hours: R.of(l), blocks: WORK.filter(w => w.needs.includes(l.slot)) })).sort((a, b) => b.hours + b.blocks.length * 2 - a.hours - a.blocks.length * 2); }
  function work(ls) { const open = new Set(ls.filter(l => l.status !== 'confirmed').map(l => l.slot)); return WORK.map(w => ({ ...w, waiting: w.needs.filter(n => open.has(n)), ready: !w.needs.some(n => open.has(n)) })); }
  function checklist(ls, r) {
    const v = s => ls.find(x => x.slot === s && x.status === 'confirmed'), out = [], add = (k, head, line, value, tail) => out.push({ k, head, line, value, tail: tail || '', text: (head ? head + ': ' : '') + (value || line.value) + (tail ? ', ' + tail : '') }), TEST = 'tested with a real entry';
    if (v('scope')) add('scope', 'Pages', v('scope')); r.items.filter(i => i.slot === 'features' && i.status === 'confirmed').forEach(i => add('f' + i.value, '', null, i.value[0].toUpperCase() + i.value.slice(1), TEST)); if (v('features') && v('features').answered) add('features', '', v('features'), null, TEST);
    if (v('content')) add('content', '', v('content')); if (v('design')) add('design', 'Design', v('design')); if (v('platform')) add('platform', 'Checked on', v('platform')); if (v('tech')) add('tech', '', v('tech')); if (v('deadline')) add('deadline', 'Launch', v('deadline')); add('hand', '', null, 'Logins and files handed to the client'); return out;
  }
  const cleanAnswer = t => String(t || '').replace(/\s+/g, ' ').trim().slice(0, 300);
  /* A typed answer must really settle the point. "Soon" is not a date. */
  function checkTyped(slot, text, now) {
    const E = root.SpecEngine || require('./engine.js'), S = E.SLOTS.find(s => s.id === slot), t = cleanAnswer(text); if (t.length < 2) return { ok: false, why: 'Type an answer first.' };
    const o = E.checkAnswers(S.label + ': ' + t, { now: now || new Date() })[0]; return o && !o.ok ? { ok: false, why: o.why, ask: o.ask } : { ok: true, text: slot === 'deadline' && o && o.value ? 'Live by ' + nice(new Date(o.value + 'T00:00:00')) : t };
  }
  const B64 = { enc: s => { const b = typeof Buffer !== 'undefined' ? Buffer.from(s, 'utf8').toString('base64') : btoa(String.fromCharCode(...new TextEncoder().encode(s))); return b.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, dec: s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); return typeof Buffer !== 'undefined' ? Buffer.from(s, 'base64').toString('utf8') : new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0))); } };
  const pack = o => B64.enc(JSON.stringify(o)), unpack = s => { try { return JSON.parse(B64.dec(s)); } catch (e) { return null; } };
  const api = { read, chat, from, record, LANGS, REDO, SHORT, WHY, OPT, WORK, optionsFor, lines, risk, queue, work, checklist, checkTyped, cleanAnswer, pack, unpack, nice };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Flow = api;
})(typeof self !== 'undefined' ? self : this);
