/* The site in English, Hinglish and Hindi. One line per sentence: English | Hinglish | Hindi. "#" stands for a number.
   Anything inside [data-raw] is the client's or the user's own text and is never changed. */
(function (root) {
  'use strict';
  const T = `
Home|Home|होम
You can still change any line on the Check step.|Check step par aap ab bhi koi bhi line badal sakte hain.|जाँच वाले क़दम पर आप अब भी कोई भी लाइन बदल सकते हैं।
Previous question|Pichhla sawaal|पिछला सवाल
Back to top|Upar jaiye|ऊपर जाइए
Open the sample|Sample kholiye|सैंपल खोलिए
Show me how it works|Kaise chalta hai, dikhaiye|कैसे चलता है, दिखाइए
How it works|Kaise chalta hai|यह कैसे चलता है
Why it matters|Kyun zaroori hai|यह क्यों ज़रूरी है
Languages|Bhashayein|भाषाएँ
Questions|Sawaal|सवाल
Open BriefReady|BriefReady kholiye|BriefReady खोलिए
Your client said “simple website.” Now what?|Client ne bola “simple website.” Ab kya?|क्लाइंट ने कहा “simple website.” अब क्या?
Paste the message. BriefReady shows what the client really decided, what is still a guess, and what to ask next. Every line in the brief points back to the client’s own words.|Message paste kijiye. BriefReady dikhata hai ki client ne sach mein kya tay kiya, kya abhi andaza hai, aur aage kya poochna hai. Brief ki har line client ke apne shabdon se judi hai.|मैसेज पेस्ट कीजिए। BriefReady दिखाता है कि क्लाइंट ने सच में क्या तय किया, क्या अभी अंदाज़ा है, और आगे क्या पूछना है। ब्रीफ़ की हर लाइन क्लाइंट के अपने शब्दों से जुड़ी है।
Paste a message|Message paste kijiye|मैसेज पेस्ट कीजिए
See a real example|Ek example dekhiye|एक उदाहरण देखिए
Free. No sign-up.|Free hai. Sign-up nahi chahiye.|मुफ़्त है। साइन-अप की ज़रूरत नहीं।
Sharma Bakery brief|Sharma Bakery ka brief|शर्मा बेकरी का ब्रीफ़
Website|Website|वेबसाइट
Online orders|Online orders|ऑनलाइन ऑर्डर
Client sends them|Client bhejega|क्लाइंट भेजेगा
Photos|Photos|फ़ोटो
How many is “simple”?|“Simple” matlab kitne?|“simple” मतलब कितने?
Which date before Diwali?|Diwali se pehle kaunsi date?|दिवाली से पहले कौन-सी तारीख़?
Ask first about the guess that would hurt the most.|Pehle woh poochiye jiska galat andaza sabse mehenga padega.|पहले वह पूछिए जिसका ग़लत अंदाज़ा सबसे महँगा पड़ेगा।
Most tools give you a long list of questions. BriefReady puts them in order: how much work you would redo if you guessed wrong, and which jobs are stuck until you know.|Zyada tools sawaalon ki lambi list dete hain. BriefReady unhe order mein rakhta hai: galat andaze par kitna kaam dobara karna padega, aur kaunse kaam ruke hue hain.|ज़्यादातर टूल सवालों की लंबी सूची देते हैं। BriefReady उन्हें क्रम में रखता है: ग़लत अंदाज़े पर कितना काम दोबारा करना पड़ेगा, और कौन-से काम रुके हुए हैं।
These hours are our estimates for a small website. You can change every one of them.|Yeh ghante ek chhoti website ke liye hamara andaza hain. Aap har ek ko badal sakte hain.|ये घंटे एक छोटी वेबसाइट के लिए हमारा अंदाज़ा हैं। आप हर एक को बदल सकते हैं।
# hours|# ghante|# घंटे
From chat to brief in three steps|Chat se brief tak, teen steps mein|चैट से ब्रीफ़ तक, तीन क़दमों में
Paste|Paste|पेस्ट
Ask|Poochiye|पूछिए
Agree|Tay kijiye|तय कीजिए
A WhatsApp message or full chat, an email, a Word or PDF file. English, Hindi, Hinglish and more.|WhatsApp message ya poori chat, email, Word ya PDF file. English, Hindi, Hinglish aur bhi.|WhatsApp मैसेज या पूरी चैट, ईमेल, Word या PDF फ़ाइल। अंग्रेज़ी, हिन्दी, हिंग्लिश और भी।
One question at a time with ready answers. Answer it yourself, or send the client a link they can finish on their phone.|Ek baar mein ek sawaal, taiyaar answers ke saath. Khud answer dijiye, ya client ko link bhejiye jo woh phone par poora kar le.|एक बार में एक सवाल, तैयार जवाबों के साथ। ख़ुद जवाब दीजिए, या क्लाइंट को लिंक भेजिए जिसे वह फ़ोन पर पूरा कर ले।
Get a brief where every line shows who said it. Copy it, print it or open it in Word.|Aisa brief jisme har line batati hai ki kisne kaha. Copy, print ya Word mein kholiye.|ऐसा ब्रीफ़ जिसमें हर लाइन बताती है कि किसने कहा। कॉपी कीजिए, प्रिंट कीजिए या Word में खोलिए।
Clients don’t write in perfect English. That’s fine.|Client perfect English mein nahi likhte. Koi baat nahi.|क्लाइंट सही अंग्रेज़ी में नहीं लिखते। कोई बात नहीं।
BriefReady reads Hindi, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam, Punjabi, English and Hinglish. Your client can answer in English, Hinglish, Hindi, Marathi or Gujarati.|BriefReady Hindi, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam, Punjabi, English aur Hinglish padhta hai. Client English, Hinglish, Hindi, Marathi ya Gujarati mein answer de sakta hai.|BriefReady हिन्दी, मराठी, गुजराती, बंगाली, तमिल, तेलुगु, कन्नड़, मलयालम, पंजाबी, अंग्रेज़ी और हिंग्लिश पढ़ता है। क्लाइंट अंग्रेज़ी, हिंग्लिश, हिन्दी, मराठी या गुजराती में जवाब दे सकता है।
Questions people ask|Log kya poochte hain|लोग क्या पूछते हैं
Can it make things up?|Kya yeh apne mann se kuch likh deta hai?|क्या यह अपने मन से कुछ लिख देता है?
No. A line is marked confirmed only when the client’s exact words back it up, or when you or the client answered it. Everything else stays open.|Nahi. Line tabhi confirmed hoti hai jab client ke wahi shabd maujood hon, ya aapne ya client ne answer diya ho. Baaki sab khula rehta hai.|नहीं। लाइन तभी पक्की मानी जाती है जब क्लाइंट के वही शब्द मौजूद हों, या आपने या क्लाइंट ने जवाब दिया हो। बाक़ी सब खुला रहता है।
Do I need an account?|Kya account banana padega?|क्या अकाउंट बनाना पड़ेगा?
No. Nothing is saved: a refresh starts again, so copy or download your brief before you leave.|Nahi. Kuch save nahi hota: refresh karne par sab naya shuru hota hai, isliye jaane se pehle brief copy ya download kar lijiye.|नहीं। कुछ सेव नहीं होता: रिफ़्रेश करने पर सब नया शुरू होता है, इसलिए जाने से पहले ब्रीफ़ कॉपी या डाउनलोड कर लीजिए।
What does the client see?|Client ko kya dikhta hai?|क्लाइंट को क्या दिखता है?
Only the open questions, one at a time, with answers to tap. They don’t see your notes or your hours.|Sirf khule sawaal, ek ek karke, tap karne wale answers ke saath. Aapke notes ya ghante unhe nahi dikhte.|सिर्फ़ खुले सवाल, एक-एक करके, चुनने वाले जवाबों के साथ। आपके नोट या घंटे उन्हें नहीं दिखते।
Does it use AI?|Kya isme AI hai?|क्या इसमें AI है?
The main reader is a set of tested rules, so it works even when no AI is available. If an AI key is added, a second reader looks for missed points, and each one must match the client’s exact words before you see it.|Padhne ka kaam test kiye hue rules karte hain, isliye AI ke bina bhi chalta hai. AI key jodne par ek doosra reader chhooti baatein dhoondhta hai, aur har baat client ke wahi shabdon se milni chahiye.|पढ़ने का काम जाँचे हुए नियम करते हैं, इसलिए यह AI के बिना भी चलता है। AI key जोड़ने पर दूसरा रीडर छूटी बातें ढूँढता है, और हर बात क्लाइंट के उन्हीं शब्दों से मिलनी चाहिए।
Got a vague message in your chat right now?|Abhi aapki chat mein koi adhoora message pada hai?|अभी आपकी चैट में कोई अधूरा मैसेज पड़ा है?
Paste it here|Yahan paste kijiye|यहाँ पेस्ट कीजिए
BriefReady by Table For Two|BriefReady, team Table For Two|BriefReady, टीम Table For Two
Made in Mumbai by Aaradhya Jain and Aaditya Kore|Mumbai mein banaya, Aaradhya Jain aur Aaditya Kore ne|मुंबई में बनाया, आराध्या जैन और आदित्य कोरे ने
Message|Message|मैसेज
Check|Check|जाँच
Brief|Brief|ब्रीफ़
What did the client send you?|Client ne kya bheja hai?|क्लाइंट ने क्या भेजा है?
Paste it exactly as it came, spelling mistakes and all.|Jaisa aaya hai waisa hi paste kijiye, spelling mistakes ke saath.|जैसा आया है वैसा ही पेस्ट कीजिए, ग़लतियों के साथ।
Client message|Client ka message|क्लाइंट का मैसेज
Paste a WhatsApp message or full chat, an email, or notes from a call|WhatsApp message ya poori chat, email, ya call ke notes paste kijiye|WhatsApp मैसेज या पूरी चैट, ईमेल, या कॉल के नोट पेस्ट कीजिए
Read this message|Yeh message padhiye|यह मैसेज पढ़िए
Open a file|File kholiye|फ़ाइल खोलिए
Speak|Boliye|बोलिए
Stop|Rokiye|रोकिए
Or try one of these|Ya inme se ek try kijiye|या इनमें से एक आज़माइए
WhatsApp chat, in Hinglish|WhatsApp chat, Hinglish mein|WhatsApp चैट, हिंग्लिश में
Two people talking. Only the client is read|Do log baat kar rahe hain. Sirf client ko padha jata hai|दो लोग बात कर रहे हैं। सिर्फ़ क्लाइंट को पढ़ा जाता है
Bakery website, in Hinglish|Bakery ki website, Hinglish mein|बेकरी की वेबसाइट, हिंग्लिश में
Vague pages, loose date, payment later|Pages saaf nahi, date dheeli, payment baad mein|पेज साफ़ नहीं, तारीख़ ढीली, भुगतान बाद में
Clinic app, in Hindi|Clinic ka app, Hindi mein|क्लिनिक का ऐप, हिन्दी में
Clear budget, almost nothing else|Budget saaf, baaki lagbhag kuch nahi|बजट साफ़, बाक़ी लगभग कुछ नहीं
Travel company, in English|Travel company, English mein|ट्रैवल कंपनी, अंग्रेज़ी में
Two different budgets in one message|Ek hi message mein do alag budget|एक ही मैसेज में दो अलग बजट
Paste a message first.|Pehle message paste kijiye.|पहले मैसेज पेस्ट कीजिए।
That is too short to read. Paste the full message.|Yeh bahut chhota hai. Poora message paste kijiye.|यह बहुत छोटा है। पूरा मैसेज पेस्ट कीजिए।
This does not look like a request for a project. Paste the message where the client says what they want.|Yeh kisi project ki baat nahi lagti. Woh message paste kijiye jisme client batata hai ki use kya chahiye.|यह किसी प्रोजेक्ट की बात नहीं लगती। वह मैसेज पेस्ट कीजिए जिसमें क्लाइंट बताता है कि उसे क्या चाहिए।
That file is bigger than # MB. Paste the text instead.|Yeh file # MB se badi hai. Text paste kijiye.|यह फ़ाइल # MB से बड़ी है। टेक्स्ट पेस्ट कीजिए।
Could not find text in that file. If it is a scan or photo, paste the text instead.|Is file mein text nahi mila. Agar yeh scan ya photo hai, to text paste kijiye.|इस फ़ाइल में टेक्स्ट नहीं मिला। अगर यह स्कैन या फ़ोटो है, तो टेक्स्ट पेस्ट कीजिए।
File opened. Check the text, then read it.|File khul gayi. Text dekh lijiye, phir padhiye.|फ़ाइल खुल गई। टेक्स्ट देख लीजिए, फिर पढ़िए।
The microphone is blocked. Allow it in your browser, or type.|Mic band hai. Browser mein allow kijiye, ya type kijiye.|माइक बंद है। ब्राउज़र में चालू कीजिए, या टाइप कीजिए।
Could not hear you. Try again, or type.|Sunai nahi diya. Phir boliye, ya type kijiye.|सुनाई नहीं दिया। फिर बोलिए, या टाइप कीजिए।
That is a long one. Only the newest part was read.|Yeh bahut lamba tha. Sirf naya hissa padha gaya.|यह बहुत लंबा था। सिर्फ़ नया हिस्सा पढ़ा गया।
Who is the client?|Client kaun hai?|क्लाइंट कौन है?
This is a chat between # people. Only the client's messages will be read.|Yeh # logon ki chat hai. Sirf client ke messages padhe jayenge.|यह # लोगों की चैट है। सिर्फ़ क्लाइंट के मैसेज पढ़े जाएँगे।
Cancel|Cancel|रद्द कीजिए
# clear, # unclear, # missing|# saaf, # adhoore, # gayab|# साफ़, # अधूरे, # ग़ायब
Point at a line to see the client's words behind it.|Kisi line par jaaiye, uske peeche ke client ke shabd dikhenge.|किसी लाइन पर जाइए, उसके पीछे के क्लाइंट के शब्द दिखेंगे।
What the client wrote|Client ne kya likha|क्लाइंट ने क्या लिखा
Be careful. The client wrote|Dhyaan dijiye. Client ne likha|ध्यान दीजिए। क्लाइंट ने लिखा
Second reader noticed|Doosre reader ko mila|दूसरे रीडर को मिला
Use it|Le lijiye|ले लीजिए
Confirmed|Pakka|पक्का
Unclear|Saaf nahi|साफ़ नहीं
Never mentioned|Kaha hi nahi|कहा ही नहीं
Not mentioned|Nahi bataya|नहीं बताया
Change|Badliye|बदलिए
Settle it|Tay kijiye|तय कीजिए
Clear part|Saaf hissa|साफ़ हिस्सा
Two different answers|Do alag answers|दो अलग जवाब
Settle # open points|# khule points tay kijiye|# खुली बातें तय कीजिए
Settle # open point|# khula point tay kijiye|# खुली बात तय कीजिए
Send them to the client|Client ko bhejiye|क्लाइंट को भेजिए
See the brief|Brief dekhiye|ब्रीफ़ देखिए
Client answered on the link|Client ne link par answer diya|क्लाइंट ने लिंक पर जवाब दिया
You decided this|Yeh aapne tay kiya|यह आपने तय किया
What to build|Kya banana hai|क्या बनाना है
Pages|Pages|पेज
Features|Features|फ़ीचर
Deadline|Deadline|आख़िरी तारीख़
Who gives text and photos|Text aur photos kaun dega|टेक्स्ट और फ़ोटो कौन देगा
What counts as finished|Kaam kab poora maana jaye|काम कब पूरा माना जाए
Budget|Budget|बजट
Devices|Kahan chalega|कहाँ चलेगा
Look|Look|लुक
Domain and hosting|Domain aur hosting|डोमेन और होस्टिंग
Who will use it|Kaun use karega|कौन इस्तेमाल करेगा
Who approves|Final haan kaun bolega|आख़िरी हाँ कौन कहेगा
Rounds of changes|Kitni baar changes|कितनी बार बदलाव
Help after launch|Launch ke baad help|लॉन्च के बाद मदद
hint type|App ya website, yeh saaf nahi hai.|ऐप या वेबसाइट, यह साफ़ नहीं है।
hint scope|Pages ki pakki ginti nahi batayi.|पेजों की पक्की गिनती नहीं बताई।
hint features|Kaunsa feature chahiye, yeh pakka nahi hai.|कौन-सा फ़ीचर चाहिए, यह पक्का नहीं है।
hint deadline|Koi pakki date nahi di.|कोई पक्की तारीख़ नहीं दी।
hint content|Text, photos aur logo, teeno kaun dega yeh saaf nahi hai.|टेक्स्ट, फ़ोटो और लोगो, तीनों कौन देगा यह साफ़ नहीं है।
hint done|Isse pata nahi chalta ki kaam kab poora hoga.|इससे पता नहीं चलता कि काम कब पूरा होगा।
hint budget|Yeh moti rakam hai, pakki limit nahi.|यह मोटी रक़म है, पक्की सीमा नहीं।
hint platform|Phone, laptop ya app, yeh saaf nahi hai.|फ़ोन, लैपटॉप या ऐप, यह साफ़ नहीं है।
hint design|Iska matlab har kisi ke liye alag hota hai.|इसका मतलब हर किसी के लिए अलग होता है।
hint tech|Domain ya hosting ka pakka nahi bataya.|डोमेन या होस्टिंग का पक्का नहीं बताया।
hint audience|Kaun use karega, yeh saaf nahi hai.|कौन इस्तेमाल करेगा, यह साफ़ नहीं है।
hint approver|Final haan kiski hogi, yeh saaf nahi hai.|आख़िरी हाँ किसकी होगी, यह साफ़ नहीं है।
hint revisions|Changes ki ginti nahi batayi.|बदलावों की गिनती नहीं बताई।
hint support|Kitne time tak help chahiye, yeh saaf nahi hai.|कितने समय तक मदद चाहिए, यह साफ़ नहीं है।
ask type|Exactly kya banana hai?|ठीक-ठीक क्या बनाना है?
ask scope|Kitne pages chahiye?|कितने पेज चाहिए?
ask features|Pehle din se kya chalna chahiye?|पहले दिन से क्या चलना चाहिए?
ask deadline|Exact date kya hai?|ठीक तारीख़ क्या है?
ask content|Text aur photos kaun dega?|टेक्स्ट और फ़ोटो कौन देगा?
ask done|Kaam kab poora maana jayega?|काम कब पूरा माना जाएगा?
ask budget|Budget ki limit kya hai?|बजट की सीमा क्या है?
ask platform|Yeh kahan chalna chahiye?|यह कहाँ चलना चाहिए?
ask design|Client ke liye is look ka matlab kya hai?|क्लाइंट के लिए इस लुक का मतलब क्या है?
ask tech|Kya domain aur hosting hai?|क्या डोमेन और होस्टिंग है?
ask audience|Sabse zyada kaun use karega?|सबसे ज़्यादा कौन इस्तेमाल करेगा?
ask approver|Final haan kaun bolega?|आख़िरी हाँ कौन कहेगा?
ask revisions|Kitni baar changes shaamil hain?|कितनी बार बदलाव शामिल हैं?
ask support|Launch ke baad kab tak help karenge?|लॉन्च के बाद कब तक मदद करेंगे?
bad deadline|Pakki aur aane wali date likhiye, jaise 15 March 2027.|पक्की और आने वाली तारीख़ लिखिए, जैसे 15 March 2027।
bad budget|Rakam number mein likhiye, jaise ₹40,000.|रक़म नंबर में लिखिए, जैसे ₹40,000।
bad answer|Yeh answer abhi pakka nahi hai. Thoda saaf likhiye.|यह जवाब अभी पक्का नहीं है। थोड़ा साफ़ लिखिए।
A website, an app and an online shop are three very different jobs.|Website, app aur online store, teeno alag alag kaam hain.|वेबसाइट, ऐप और ऑनलाइन दुकान, तीनों अलग-अलग काम हैं।
You price and plan by the page. "Simple" can mean # pages to one person and # to another.|Price aur plan pages se banta hai. "Simple" kisi ke liye # pages hai, kisi ke liye #.|क़ीमत और प्लान पेजों से बनता है। "simple" किसी के लिए # पेज है, किसी के लिए #।
One extra feature, such as online orders, can take longer than the whole site.|Ek extra feature, jaise online orders, poori site se zyada time le sakta hai.|एक अतिरिक्त फ़ीचर, जैसे ऑनलाइन ऑर्डर, पूरी साइट से ज़्यादा समय ले सकता है।
A loose date turns into "why is it late?" even when you are on time.|Dheeli date baad mein "late kyun hua?" ban jati hai, chahe aap time par hon.|ढीली तारीख़ बाद में "देर क्यों हुई?" बन जाती है, चाहे आप समय पर हों।
Most sites are late because text and photos arrive late, not because of the code.|Site aksar code se nahi, text aur photos late aane se late hoti hai.|साइट अक्सर कोड से नहीं, टेक्स्ट और फ़ोटो देर से आने से लेट होती है।
Without this, the project never ends. There is always one more small change.|Iske bina project kabhi khatam nahi hota. Hamesha ek aur chhota change aata hai.|इसके बिना प्रोजेक्ट कभी ख़त्म नहीं होता। हमेशा एक और छोटा बदलाव आता है।
It decides what fits. Better to know now than after you design it.|Isse tay hota hai ki kya ho sakta hai. Design ke baad jaanne se achha hai abhi jaan lein.|इससे तय होता है कि क्या हो सकता है। डिज़ाइन के बाद जानने से अच्छा है अभी जान लें।
A phone app is a separate build from a website.|Phone app website se alag banta hai.|फ़ोन ऐप वेबसाइट से अलग बनता है।
"Modern" is a feeling. Two or three example sites make it something you can build.|"Modern" ek feeling hai. Do teen example sites se woh banane layak baat ban jati hai.|"modern" एक एहसास है। दो-तीन उदाहरण साइटों से वह बनाने लायक़ बात बन जाती है।
You cannot put the site live without a domain and a place to host it.|Domain aur hosting ke bina site live nahi ho sakti.|डोमेन और होस्टिंग के बिना साइट लाइव नहीं हो सकती।
The first screen should be made for the person who will really open it.|Pehli screen usi ke liye banni chahiye jo sach mein kholega.|पहली स्क्रीन उसी के लिए बननी चाहिए जो सच में खोलेगा।
If someone new joins at the end, you may have to redo approved work.|Aakhri mein koi naya aa gaya to pass hua kaam dobara karna pad sakta hai.|आख़िर में कोई नया आ गया तो पास हुआ काम दोबारा करना पड़ सकता है।
Agreeing on a number now is easier than refusing the sixth change later.|Abhi ginti tay karna, baad mein chhathe change ko mana karne se aasaan hai.|अभी गिनती तय करना, बाद में छठे बदलाव को मना करने से आसान है।
Clients expect help after launch. Say now what is included.|Client launch ke baad bhi help chahte hain. Abhi bata dijiye kya shaamil hai.|क्लाइंट लॉन्च के बाद भी मदद चाहते हैं। अभी बता दीजिए क्या शामिल है।
Client wrote|Client ne likha|क्लाइंट ने लिखा
Good default|Achha option|अच्छा विकल्प
Or write your own answer|Ya apna answer likhiye|या अपना जवाब लिखिए
Save answer|Answer save kijiye|जवाब सेव कीजिए
Skip for now|Abhi chhodiye|अभी छोड़िए
Let the client answer|Client ko answer dene dijiye|क्लाइंट को जवाब देने दीजिए
Hours of rework if this guess is wrong|Andaza galat hua to kitne ghante dobara kaam|अंदाज़ा ग़लत हुआ तो कितने घंटे दोबारा काम
of rework at risk if you start now|ka kaam dobara karna pad sakta hai, agar abhi shuru kiya|का काम दोबारा करना पड़ सकता है, अगर अभी शुरू किया
# open points. It started at # hours.|# points khule hain. Shuru mein # ghante the.|# बातें खुली हैं। शुरू में # घंटे थे।
# open point. It started at # hours.|# point khula hai. Shuru mein # ghante the.|# बात खुली है। शुरू में # घंटे थे।
What you can start|Kya shuru kar sakte hain|क्या शुरू कर सकते हैं
Give a price|Price dena|क़ीमत देना
Fix the dates|Dates tay karna|तारीख़ें तय करना
Design the first page|Pehla page design karna|पहला पेज डिज़ाइन करना
Build it|Banana|बनाना
Put it live|Live karna|लाइव करना
Close the job and get paid|Kaam khatam karke payment lena|काम ख़त्म करके भुगतान लेना
Ready|Taiyaar|तैयार
Needs # more|# baaki|# बाक़ी
Tap an answer or write your own.|Koi answer tap kijiye ya apna likhiye.|कोई जवाब चुनिए या अपना लिखिए।
Saved. # fewer hours at risk.|Save ho gaya. # ghante ka risk kam hua.|सेव हो गया। # घंटे का जोखिम कम हुआ।
You skipped # points|Aapne # points chhode|आपने # बातें छोड़ीं
You skipped # point|Aapne # point chhoda|आपने # बात छोड़ी
They will show as open in the brief.|Brief mein yeh khule dikhenge.|ब्रीफ़ में ये खुले दिखेंगे।
Go through them again|Phir se dekhiye|फिर से देखिए
Version #.|Version #.|वर्शन #।
Version #|Version #|वर्शन #
# points are still open.|# points abhi khule hain.|# बातें अभी खुली हैं।
# point is still open.|# point abhi khula hai.|# बात अभी खुली है।
Every point is settled.|Sab kuch tay ho gaya.|सब कुछ तय हो गया।
What is agreed|Kya tay hua|क्या तय हुआ
Still open|Abhi khula hai|अभी खुला है
Stops|Ruka hua kaam|रुका हुआ काम
Things to deliver|Kya dena hai|क्या देना है
Checked on|Kis par check hua|किस पर जाँचा
Design|Design|डिज़ाइन
Launch|Launch|लॉन्च
tested with a real entry|asli entry se test kiya hua|असली एंट्री से जाँचा हुआ
Logins and files handed to the client|Logins aur files client ko diye|लॉगिन और फ़ाइलें क्लाइंट को दीं
The client's message|Client ka message|क्लाइंट का मैसेज
Not ready to start yet|Abhi shuru mat kijiye|अभी शुरू मत कीजिए
Ready to start|Ab shuru kar sakte hain|अब शुरू कर सकते हैं
Copy the brief|Brief copy kijiye|ब्रीफ़ कॉपी कीजिए
Download for Word|Word file lijiye|Word फ़ाइल लीजिए
Print or save as PDF|Print ya PDF|प्रिंट या PDF
See all versions|Saare versions dekhiye|सारे वर्शन देखिए
Start a new brief|Naya brief shuru kijiye|नया ब्रीफ़ शुरू कीजिए
Brief copied|Brief copy ho gaya|ब्रीफ़ कॉपी हो गया
Message copied|Message copy ho gaya|मैसेज कॉपी हो गया
Word file downloaded|Word file aa gayi|Word फ़ाइल आ गई
All versions|Saare versions|सारे वर्शन
Read from the client's message|Client ke message se padha|क्लाइंट के मैसेज से पढ़ा
You changed it|Aapne badla|आपने बदला
answered on the link|ne link par answer diya|ने लिंक पर जवाब दिया
The client answered on the link|Client ne link par answer diya|क्लाइंट ने लिंक पर जवाब दिया
You went back to an older version|Aap purane version par gaye|आप पुराने वर्शन पर गए
Go back to this version|Is version par wapas jaiye|इस वर्शन पर वापस जाइए
Nothing has changed since then.|Tab se kuch nahi badla.|तब से कुछ नहीं बदला।
Done. You can undo this from the versions list.|Ho gaya. Versions ki list se wapas bhi ja sakte hain.|हो गया। वर्शन की सूची से वापस भी जा सकते हैं।
Close|Band kijiye|बंद कीजिए
Nothing is open. The brief is ready.|Kuch khula nahi hai. Brief taiyaar hai.|कुछ खुला नहीं है। ब्रीफ़ तैयार है।
Send # questions to the client|Client ko # sawaal bhejiye|क्लाइंट को # सवाल भेजिए
Send # question to the client|Client ko # sawaal bhejiye|क्लाइंट को # सवाल भेजिए
They tap answers on their phone. No sign-up, and they never see your hours or notes.|Woh phone par answers tap karte hain. Sign-up nahi, aur aapke ghante ya notes unhe nahi dikhte.|वे फ़ोन पर जवाब चुनते हैं। साइन-अप नहीं, और आपके घंटे या नोट उन्हें नहीं दिखते।
Project name|Project ka naam|प्रोजेक्ट का नाम
Your name, so they know who is asking|Aapka naam, taaki unhe pata ho kaun pooch raha hai|आपका नाम, ताकि उन्हें पता हो कौन पूछ रहा है
Language|Bhasha|भाषा
Make the link|Link banaiye|लिंक बनाइए
The link is ready|Link taiyaar hai|लिंक तैयार है
Answers will appear here by themselves.|Answers yahan apne aap aa jayenge.|जवाब यहाँ अपने आप आ जाएँगे।
When the client finishes, they send you back a link. Open it here and the answers fill in.|Client poora karke aapko ek link wapas bhejega. Use yahan kholiye, answers bhar jayenge.|क्लाइंट पूरा करके आपको एक लिंक वापस भेजेगा। उसे यहाँ खोलिए, जवाब भर जाएँगे।
Send on WhatsApp|WhatsApp par bhejiye|WhatsApp पर भेजिए
Copy message|Message copy kijiye|मैसेज कॉपी कीजिए
Open it as the client|Client ban kar kholiye|क्लाइंट बनकर खोलिए
The client|Client|क्लाइंट
answered # questions. The brief is updated.|ne # sawaalon ke answer diye. Brief update ho gaya.|ने # सवालों के जवाब दिए। ब्रीफ़ अपडेट हो गया।
answered # question. The brief is updated.|ne # sawaal ka answer diya. Brief update ho gaya.|ने # सवाल का जवाब दिया। ब्रीफ़ अपडेट हो गया।
Okay|Theek hai|ठीक है
Waiting for the client's answers.|Client ke answers ka intezaar hai.|क्लाइंट के जवाबों का इंतज़ार है।
Show the link|Link dikhaiye|लिंक दिखाइए
The client answered|Client ne answer diya|क्लाइंट ने जवाब दिया
What should the brief say?|Brief mein kya likha ho?|ब्रीफ़ में क्या लिखा हो?
Save|Save kijiye|सेव कीजिए
Remove this answer|Yeh answer hataiye|यह जवाब हटाइए
Start a new brief?|Naya brief shuru karein?|नया ब्रीफ़ शुरू करें?
This brief is not saved. Copy or download it first if you need it.|Yeh brief save nahi hai. Zaroorat ho to pehle copy ya download kar lijiye.|यह ब्रीफ़ सेव नहीं है। ज़रूरत हो तो पहले कॉपी या डाउनलोड कर लीजिए।
Start new|Naya shuru kijiye|नया शुरू कीजिए
Keep this one|Yahi rakhiye|यही रखिए
That answer link is broken. Ask the client to send it again.|Answer wala link toota hua hai. Client se phir bhejne ko kahiye.|जवाब वाला लिंक टूटा हुआ है। क्लाइंट से फिर भेजने को कहिए।
These answers are for another brief. Open the link in the browser where you made that brief.|Yeh answers kisi aur brief ke hain. Usi browser mein kholiye jisme woh brief banaya tha.|ये जवाब किसी और ब्रीफ़ के हैं। उसी ब्राउज़र में खोलिए जिसमें वह ब्रीफ़ बनाया था।
Not more than #k|#k se zyada nahi|#k से ज़्यादा नहीं
Not more than # lakh|# lakh se zyada nahi|# लाख से ज़्यादा नहीं
Online ordering|Online ordering|ऑनलाइन ऑर्डर
Booking / appointments|Booking / appointments|बुकिंग / अपॉइंटमेंट
Online payments|Online payment|ऑनलाइन भुगतान
Contact form|Contact form|संपर्क फ़ॉर्म
Photo gallery|Photo gallery|फ़ोटो गैलरी
E-commerce store|Online store|ऑनलाइन दुकान
Mobile app|Mobile app|मोबाइल ऐप
App (platform not stated)|App (kis phone ke liye, nahi bataya)|ऐप (किस फ़ोन के लिए, नहीं बताया)
Client sends photos|Photos client bhejega|फ़ोटो क्लाइंट भेजेगा
Opens on any phone, nothing to install|Har phone par khulta hai, install nahi karna|हर फ़ोन पर खुलती है, इंस्टॉल नहीं करना
Needs a domain and hosting|Domain aur hosting chahiye|डोमेन और होस्टिंग चाहिए
No app icon on the customer's phone.|Customer ke phone par app icon nahi hoga.|ग्राहक के फ़ोन पर ऐप आइकन नहीं होगा।
Adds products, stock, orders and payments|Products, stock, orders aur payment judte hain|प्रोडक्ट, स्टॉक, ऑर्डर और भुगतान जुड़ते हैं
Client must keep prices up to date|Client ko price update rakhne honge|क्लाइंट को दाम अपडेट रखने होंगे
Separate build from a website|Website se alag banana padega|वेबसाइट से अलग बनाना पड़ेगा
Needs app store accounts and review time|App store account aur review ka time chahiye|ऐप स्टोर अकाउंट और जाँच का समय चाहिए
Quickest to build|Sabse jaldi banega|सबसे जल्दी बनेगा
Little room to grow later|Baad mein badhane ki jagah kam|बाद में बढ़ाने की जगह कम
Fits most small businesses|Zyada chhote business ke liye kaafi|ज़्यादातर छोटे व्यवसायों के लिए काफ़ी
Any page after the #th is extra work|#th page ke baad har page extra kaam hai|#वें पेज के बाद हर पेज अतिरिक्त काम है
Less detail for each product or service.|Har product ya service ki jaankari kam hogi.|हर प्रोडक्ट या सर्विस की जानकारी कम होगी।
Needs about twice the text and photos|Lagbhag dugna text aur photos chahiye|लगभग दुगना टेक्स्ट और फ़ोटो चाहिए
Page list needed before design starts|Design se pehle pages ki list chahiye|डिज़ाइन से पहले पेजों की सूची चाहिए
No login and no payment set-up|Login aur payment set-up nahi|लॉगिन और भुगतान सेट-अप नहीं
Orders are handled by chat|Orders chat par lenge|ऑर्डर चैट पर लेंगे
Someone must reply to each message.|Har message ka reply kisi ko dena hoga.|हर मैसेज का जवाब किसी को देना होगा।
Adds an order list and alerts for the client|Client ke liye order list aur alert judta hai|क्लाइंट के लिए ऑर्डर सूची और अलर्ट जुड़ता है
Needs rules for cancelling and refunds|Cancel aur refund ke rules chahiye|रद्द करने और रिफ़ंड के नियम चाहिए
Client needs a payment account and bank papers|Client ko payment account aur bank papers chahiye|क्लाइंट को पेमेंट अकाउंट और बैंक के काग़ज़ चाहिए
Adds test payments before launch|Launch se pehle test payment karne honge|लॉन्च से पहले टेस्ट भुगतान करने होंगे
Set a date for sending them|Bhejne ki date tay kijiye|भेजने की तारीख़ तय कीजिए
Launch moves if they arrive late|Late aaye to launch bhi aage jayega|देर से आए तो लॉन्च भी आगे जाएगा
Your dates depend on the client.|Aapki dates client par tiki hain.|आपकी तारीख़ें क्लाइंट पर टिकी हैं।
Adds writing and photo work to the price|Price mein likhne aur photo ka kaam judega|क़ीमत में लिखने और फ़ोटो का काम जुड़ेगा
Client must check all facts|Client ko saari jaankari check karni hogi|क्लाइंट को सारी जानकारी जाँचनी होगी
Adds writing work to the price|Price mein likhne ka kaam judega|क़ीमत में लिखने का काम जुड़ेगा
One round to check the text|Text ek baar check hoga|टेक्स्ट एक बार जाँचा जाएगा
This brief becomes the checklist|Yahi brief checklist ban jata hai|यही ब्रीफ़ चेकलिस्ट बन जाता है
New ideas become a new, paid job|Naye ideas alag, paid kaam honge|नए विचार अलग, पैसे वाला काम होंगे
Both sides must keep the brief up to date.|Dono ko brief update rakhna hoga.|दोनों को ब्रीफ़ अपडेट रखना होगा।
Final payment waits a week|Aakhri payment ek hafta rukega|आख़िरी भुगतान एक हफ़्ता रुकेगा
You must be free to fix things that week|Us hafte theek karne ke liye free rehna hoga|उस हफ़्ते ठीक करने के लिए ख़ाली रहना होगा
No fixed end, so agree on rounds of changes|Pakka end nahi, isliye changes ki ginti tay kijiye|पक्का अंत नहीं, इसलिए बदलावों की गिनती तय कीजिए
Get the yes on message or email|Haan message ya email par lijiye|हाँ मैसेज या ईमेल पर लीजिए
Suits a small site with a contact form|Contact form wali chhoti site ke liye theek|संपर्क फ़ॉर्म वाली छोटी साइट के लिए ठीक
Extras go to a later phase|Extra cheezein baad mein|अतिरिक्त चीज़ें बाद में
Room for a few pages and one bigger feature|Kuch pages aur ek bada feature ho sakta hai|कुछ पेज और एक बड़ा फ़ीचर हो सकता है
Say what is left out|Bata dijiye kya shaamil nahi hai|बता दीजिए क्या शामिल नहीं है
Room for orders, payments or an app|Orders, payment ya app ki jagah hai|ऑर्डर, भुगतान या ऐप की जगह है
Split the payment into stages|Payment hisson mein lijiye|भुगतान हिस्सों में लीजिए
No work before the price is approved|Price pass hone se pehle kaam nahi|क़ीमत पास होने से पहले काम नहीं
You can offer a small and a full version|Chhota aur poora, do version de sakte hain|छोटा और पूरा, दो वर्शन दे सकते हैं
You spend time on a quote that may be refused.|Quote par time lagega, aur mana bhi ho sakta hai.|कोटेशन पर समय लगेगा, और मना भी हो सकता है।
One build for everyone|Sabke liye ek hi site|सबके लिए एक ही साइट
Test on a small phone first|Pehle chhote phone par test kijiye|पहले छोटे फ़ोन पर जाँचिए
No app icon or app store listing.|App icon ya app store par naam nahi hoga.|ऐप आइकन या ऐप स्टोर पर नाम नहीं होगा।
Needs a Play Store account|Play Store account chahiye|Play Store अकाउंट चाहिए
iPhone users cannot use it|iPhone wale use nahi kar payenge|iPhone वाले इस्तेमाल नहीं कर पाएँगे
Two store accounts and two reviews|Do store account aur do review|दो स्टोर अकाउंट और दो जाँच
More testing time|Testing mein zyada time|जाँच में ज़्यादा समय
Design starts after the links arrive|Links aane ke baad design shuru hoga|लिंक आने के बाद डिज़ाइन शुरू होगा
Ask what they like in each one|Poochiye har ek mein kya pasand hai|पूछिए हर एक में क्या पसंद है
You wait for the links.|Links ka intezaar karna hoga.|लिंक का इंतज़ार करना होगा।
Ask for the original logo file|Logo ki asli file maangiye|लोगो की असली फ़ाइल माँगिए
Fewer design choices to discuss|Design par kam behas|डिज़ाइन पर कम बहस
Two designs to make instead of one|Ek ki jagah do design banane honge|एक की जगह दो डिज़ाइन बनाने होंगे
Only one is taken forward|Aage sirf ek hi badhega|आगे सिर्फ़ एक ही बढ़ेगा
Buy it in the client's name|Client ke naam par khareediye|क्लाइंट के नाम पर ख़रीदिए
Yearly cost is separate from your fee|Saal ka kharcha aapki fee se alag hai|साल का ख़र्च आपकी फ़ीस से अलग है
You may be called at every renewal.|Har renewal par aapko phone aa sakta hai.|हर रिन्यूअल पर आपको फ़ोन आ सकता है।
Get the login before work starts|Kaam se pehle login lijiye|काम से पहले लॉगिन लीजिए
Check the old host can run the new site|Dekhiye purani hosting nayi site chala sakti hai|देखिए पुरानी होस्टिंग नई साइट चला सकती है
Needs a simple editing screen|Badalne ke liye aasaan screen chahiye|बदलने के लिए आसान स्क्रीन चाहिए
Add a short lesson at handover|Dete waqt thoda sikhana hoga|देते समय थोड़ा सिखाना होगा
Map, timings and call button go first|Map, timing aur call button sabse upar|मैप, समय और कॉल बटन सबसे ऊपर
Must load fast on mobile data|Mobile data par jaldi khulna chahiye|मोबाइल डेटा पर जल्दी खुलना चाहिए
Not made for customers in other cities.|Doosre sheher ke customers ke liye nahi.|दूसरे शहर के ग्राहकों के लिए नहीं।
Delivery areas and charges must be clear|Delivery kahan aur kitne ki, saaf likhna hoga|डिलीवरी कहाँ और कितने की, साफ़ लिखना होगा
May need more than one language|Ek se zyada bhasha lag sakti hai|एक से ज़्यादा भाषा लग सकती है
Past work and prices matter most|Purana kaam aur price sabse zaroori|पुराना काम और दाम सबसे ज़रूरी
Add an enquiry form with company name|Company ke naam wala enquiry form lagaiye|कंपनी के नाम वाला पूछताछ फ़ॉर्म लगाइए
One person, one yes|Ek insaan, ek haan|एक इंसान, एक हाँ
Changes from others go through them|Doosron ke changes unhi ke zariye aayenge|दूसरों के बदलाव उन्हीं के ज़रिए आएँगे
Work stops when this person is busy.|Yeh busy hue to kaam rukega.|ये व्यस्त हुए तो काम रुकेगा।
Show the first design to both|Pehla design dono ko dikhaiye|पहला डिज़ाइन दोनों को दिखाइए
Ask for one combined reply|Dono ka ek hi reply maangiye|दोनों का एक ही जवाब माँगिए
Get the name and number now|Naam aur number abhi lijiye|नाम और नंबर अभी लीजिए
Include them in the first call|Pehli call mein unhe bhi bulaiye|पहली कॉल में उन्हें भी बुलाइए
Client must send all changes together|Client saare changes ek saath bheje|क्लाइंट सारे बदलाव एक साथ भेजे
Lower price|Price kam|क़ीमत कम
One round for design, one before launch|Ek baar design par, ek baar launch se pehle|एक बार डिज़ाइन पर, एक बार लॉन्च से पहले
A third round is charged|Teesri baar ke paise lagenge|तीसरी बार के पैसे लगेंगे
You must say no, politely, to free extras.|Free extra kaam ko pyaar se mana karna hoga.|मुफ़्त अतिरिक्त काम को प्यार से मना करना होगा।
Add this time to the price|Yeh time price mein jodiye|यह समय क़ीमत में जोड़िए
Launch date needs more space|Launch date thodi aage rakhiye|लॉन्च की तारीख़ थोड़ी आगे रखिए
Covers mistakes, not new ideas|Galtiyan theek hongi, naye ideas nahi|ग़लतियाँ ठीक होंगी, नए विचार नहीं
After that, pay per job|Uske baad har kaam ke alag paise|उसके बाद हर काम के अलग पैसे
You keep some time free that month.|Us mahine thoda time khaali rakhna hoga.|उस महीने थोड़ा समय ख़ाली रखना होगा।
Agree on a yearly price|Saal ka price tay kijiye|साल का दाम तय कीजिए
Say how fast you will reply|Bataiye kitni jaldi reply denge|बताइए कितनी जल्दी जवाब देंगे
Hand over all logins and files|Saare logins aur files de dijiye|सारे लॉगिन और फ़ाइलें दे दीजिए
Any later work is a new job|Baad ka har kaam naya kaam hai|बाद का हर काम नया काम है
Only a small site fits|Sirf chhoti site ban payegi|सिर्फ़ छोटी साइट बन पाएगी
All text and photos needed this week|Saara text aur photos isi hafte chahiye|सारा टेक्स्ट और फ़ोटो इसी हफ़्ते चाहिए
Enough for about # pages|Lagbhag # pages ke liye kaafi|लगभग # पेजों के लिए काफ़ी
Client replies needed within a day or two|Client ka reply ek do din mein chahiye|क्लाइंट का जवाब एक-दो दिन में चाहिए
Bigger features may have to wait.|Bade features baad mein aa sakte hain.|बड़े फ़ीचर बाद में आ सकते हैं।
Room for orders or payments|Orders ya payment ki jagah hai|ऑर्डर या भुगतान की जगह है
Agree on a halfway check|Beech mein ek check tay kijiye|बीच में एक जाँच तय कीजिए
Ready before the festival rush|Tyohaar ki bheed se pehle taiyaar|त्योहार की भीड़ से पहले तैयार
Time to fix small problems|Chhoti dikkatein theek karne ka time|छोटी दिक़्क़तें ठीक करने का समय
Text and photos are needed earlier.|Text aur photos jaldi chahiye honge.|टेक्स्ट और फ़ोटो जल्दी चाहिए होंगे।
No spare days if something breaks|Kuch bigda to extra din nahi|कुछ बिगड़ा तो अतिरिक्त दिन नहीं
You may be working on the holiday|Chhutti ke din kaam karna pad sakta hai|छुट्टी के दिन काम करना पड़ सकता है
Plan the work to fit this amount|Kaam isi rakam mein plan kijiye|काम इसी रक़म में प्लान कीजिए
Anything extra needs a new price|Extra kaam ka alag price|अतिरिक्त काम की अलग क़ीमत
Some wishes may have to wait.|Kuch cheezein baad mein karni pad sakti hain.|कुछ चीज़ें बाद में करनी पड़ सकती हैं।
Ask before crossing ₹#|₹# se upar jaane se pehle poochiye|₹# से ऊपर जाने से पहले पूछिए
Gives room for one bigger feature|Ek bade feature ki jagah milti hai|एक बड़े फ़ीचर की जगह मिलती है
Any page after that is extra work|Uske baad har page extra kaam hai|उसके बाद हर पेज अतिरिक्त काम है
Get the page names before design|Design se pehle pages ke naam lijiye|डिज़ाइन से पहले पेजों के नाम लीजिए
New page ideas will cost extra.|Naye pages ke alag paise lagenge.|नए पेजों के अलग पैसे लगेंगे।`;
  const D = {}; T.trim().split('\n').forEach(l => { const [en, hl, hi] = l.split('|'); D[en] = { hl, hi }; });
  // Nothing is remembered: opening or refreshing the site starts again in English. Only moving between our pages, or changing the language, keeps the choice.
  let lang = 'en', kept = false; try { const ss = sessionStorage; kept = ss.getItem('briefready.keep') === '1'; ss.removeItem('briefready.keep'); localStorage.removeItem('briefready.lang'); localStorage.removeItem('briefready.1'); localStorage.removeItem('briefready.demo'); const n = performance.getEntriesByType('navigation')[0]; if (n && n.type === 'reload' && !kept) ss.removeItem('briefready.lang'); lang = ss.getItem('briefready.lang') || 'en'; } catch (e) { /* private window */ } if (!/^(en|hl|hi)$/.test(lang)) lang = 'en';
  const NUM = /\d[\d,]*/g, miss = new Set();
  function tr(s, to) { to = to || lang; if (to === 'en' || !s) return s; const k = String(s).replace(/\s+/g, ' ').trim(); if (!k) return s; let d = D[k], n; if (!d) { n = k.match(NUM) || []; d = D[k.replace(NUM, '#')]; } if (!d) { if (/[a-z]{3}/i.test(k)) miss.add(k); return s; } let o = d[to]; if (n) { let i = 0; o = o.replace(/#/g, () => n[i++]); } return String(s).replace(String(s).trim(), () => o); }
  function walk(e) { if (lang === 'en') return; if (e.nodeType === 3) { if (e.parentElement && !e.parentElement.closest('[data-raw],script,style,option,textarea')) { const v = tr(e.data); if (v !== e.data) e.data = v; } return; } if (e.nodeType !== 1 || e.closest('[data-raw]')) return; if (/^(SCRIPT|STYLE)$/.test(e.tagName)) return; for (const a of ['placeholder']) if (e.hasAttribute(a)) { const v = tr(e.getAttribute(a)); if (v !== e.getAttribute(a)) e.setAttribute(a, v); } [...e.childNodes].forEach(walk); }
  function start() { const sel = document.createElement('select'); sel.className = 'lang'; sel.setAttribute('aria-label', 'Language'); sel.dataset.raw = ''; sel.innerHTML = [['en', 'English'], ['hl', 'Hinglish'], ['hi', 'हिन्दी']].map(([k, v]) => `<option value="${k}"${k === lang ? ' selected' : ''}>${v}</option>`).join(''); sel.onchange = () => { try { sessionStorage.setItem('briefready.keep', '1'); sessionStorage.setItem('briefready.lang', sel.value); } catch (e) { /* fine */ } location.reload(); };
    const nav = document.querySelector('.top nav'), last = nav.querySelector('.btn'); last ? last.before(sel) : nav.after(sel); document.documentElement.lang = lang === 'hl' ? 'hi-Latn' : lang; if (lang === 'en') return; walk(document.body); new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => n.isConnected && walk(n)))).observe(document.body, { childList: true, subtree: true }); }
  const api = { tr, walk, start, lang, kept, D, miss }; if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.I18N = api; start(); }
})(typeof self !== 'undefined' ? self : this);
