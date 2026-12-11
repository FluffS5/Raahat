export type Language = "en" | "hi" | "mr";

const HI: Record<string, string> = {
  "Open the app":"ऐप खोलें","Civic issues, made visible":"नागरिक समस्याएँ, अब सबके सामने","Report it. Watch it move. Confirm it’s fixed.":"शिकायत दर्ज करें। प्रगति देखें। ठीक होने की पुष्टि करें।",
  "Every complaint gets a public trail, from the first report to the moment you say it is resolved.":"हर शिकायत की सार्वजनिक जानकारी उपलब्ध रहती है—पहली रिपोर्ट से लेकर आपके द्वारा समाधान की पुष्टि करने तक।",
  "Log in":"लॉग इन","Sign up":"साइन अप","Issues reported":"दर्ज समस्याएँ","Confirmed fixed":"ठीक होने की पुष्टि","Share confirmed fixed":"पुष्टि किए गए समाधान","Departments onboard":"जुड़े हुए विभाग",
  "Real fixes, with proof":"सबूत के साथ वास्तविक समाधान","The citizen’s photo on the left, the authority’s proof photo on the right.":"बाईं ओर नागरिक की तस्वीर और दाईं ओर विभाग द्वारा दिए गए समाधान का सबूत।",
  "Fixes confirmed by citizens will appear here.":"नागरिकों द्वारा पुष्टि किए गए समाधान यहाँ दिखाई देंगे।","The journey of a complaint":"शिकायत के समाधान का सफ़र","Who does what":"कौन क्या करता है",
  "You":"आप","File with photos":"तस्वीरों के साथ शिकायत दर्ज करें","Join similar complaints":"मिलती-जुलती शिकायतों से जुड़ें","Confirm or reopen":"समाधान की पुष्टि करें या फिर से खोलें",
  "Your neighbours":"आपके पड़ोसी","Support the same issue":"उसी समस्या का समर्थन करें","See progress in the feed":"फ़ीड में प्रगति देखें","Names stay hidden":"नाम गोपनीय रहते हैं",
  "The department":"विभाग","Reviews by priority":"प्राथमिकता के अनुसार समीक्षा","Posts updates":"अपडेट साझा करें","Uploads proof of the fix":"समाधान का सबूत अपलोड करें",
  "Dashboard":"डैशबोर्ड","Public feed":"सार्वजनिक फ़ीड","Feed":"फ़ीड","My complaints":"मेरी शिकायतें","File a complaint":"शिकायत दर्ज करें","Resolved & share":"हल हुई शिकायतें और साझा करें","Profile":"प्रोफ़ाइल",
  "Total":"कुल","New / unacknowledged":"नई / स्वीकार नहीं की गई","In progress":"काम जारी है","Awaiting citizen":"नागरिक की पुष्टि बाकी","Landmark to check":"लैंडमार्क की जाँच बाकी","Critical priority":"अत्यावश्यक प्राथमिकता",
  "Tickets by status":"स्थिति के अनुसार टिकट","Open issues by locality":"इलाके के अनुसार खुली समस्याएँ","All":"सभी","New":"नई","Active":"सक्रिय","Resolved":"हल हुई","Resolved / closed":"हल हुई / बंद",
  "Highest priority":"सबसे अधिक प्राथमिकता","Top priority":"सर्वोच्च प्राथमिकता","Newest":"सबसे नई","Oldest":"सबसे पुरानी","Most supporters":"सबसे अधिक समर्थक","Critical":"अत्यावश्यक","High":"उच्च","Normal":"सामान्य","All priorities":"सभी प्राथमिकताएँ","All localities":"सभी इलाके",
  "Search title, place or ticket ID":"शीर्षक, स्थान या टिकट आईडी खोजें","Search":"खोजें","Show":"दिखाएँ","Locality":"इलाका","Priority":"प्राथमिकता","Sort":"क्रमबद्ध करें","Apply":"लागू करें",
  "Nothing matches these filters.":"इन फ़िल्टर से कोई परिणाम नहीं मिला।","No complaints match.":"कोई शिकायत मेल नहीं खाती।","Community feed":"समुदाय फ़ीड","Latest":"नवीनतम",
  "Submitted":"दर्ज की गई","Acknowledged":"स्वीकार की गई","Resolved by authority":"विभाग द्वारा हल","Closed":"बंद","Landmark verified":"लैंडमार्क सत्यापित","Landmark mismatch":"लैंडमार्क मेल नहीं खाता","Landmark to check":"लैंडमार्क की जाँच करें",
  "I see this too":"मैंने भी यह समस्या देखी","Open ticket":"टिकट खोलें","Confirm it’s fixed":"समस्या हल होने की पुष्टि करें","Reopen":"फिर से खोलें","You filed this":"आपने यह शिकायत दर्ज की","You joined this":"आप इस शिकायत से जुड़े","affected":"प्रभावित",
  "File a complaint":"शिकायत दर्ज करें","What is the problem?":"समस्या क्या है?","Category":"श्रेणी","Nearest landmark (AI checks it against your photos)":"नज़दीकी लैंडमार्क (AI तस्वीरों से इसकी जाँच करेगा)","Severity":"गंभीरता","Photos (up to 4: the issue, plus one showing the landmark)":"तस्वीरें (अधिकतम 4: समस्या और लैंडमार्क दिखाने वाली तस्वीर)",
  "Low":"कम","Medium":"मध्यम","High":"ज़्यादा","Submit":"जमा करें","Working…":"काम हो रहा है…","Describe the problem in a few words.":"समस्या का संक्षेप में वर्णन करें।","Add a nearby landmark.":"पास का कोई लैंडमार्क जोड़ें।","Please add at least one photo.":"कृपया कम से कम एक तस्वीर जोड़ें।",
  "Similar complaints near you":"आपके पास की मिलती-जुलती शिकायतें","Others in this locality already reported this kind of issue. Is yours the same?":"इस इलाके में अन्य लोगों ने भी ऐसी समस्या दर्ज की है। क्या आपकी समस्या भी वही है?","Yes, same issue: add me":"हाँ, यही समस्या है: मुझे जोड़ें","No, file mine as a new complaint":"नहीं, मेरी नई शिकायत दर्ज करें",
  "My complaints":"मेरी शिकायतें","You haven’t filed or joined any complaints yet.":"आपने अभी तक कोई शिकायत दर्ज नहीं की है या किसी शिकायत से जुड़े नहीं हैं।","Track any ticket by its ID":"आईडी से कोई भी टिकट ट्रैक करें",
  "Enter a ticket ID like RAH-1002.":"RAH-1002 जैसी टिकट आईडी दर्ज करें।","Profile":"प्रोफ़ाइल","Citizen":"नागरिक","Officer":"अधिकारी","Name":"नाम","Username":"यूज़रनेम","Employee ID":"कर्मचारी आईडी","Email":"ईमेल","Phone":"फ़ोन","Department":"विभाग","Edit name":"नाम बदलें","Save":"सेव करें",
  "Changing your email or phone would need a fresh OTP check, which isn’t built yet. Department and employee ID are set by the admin.":"ईमेल या फ़ोन बदलने के लिए नए OTP सत्यापन की आवश्यकता होगी; यह सुविधा अभी उपलब्ध नहीं है। विभाग और कर्मचारी आईडी एडमिन द्वारा तय किए जाते हैं।",
  "Filed":"दर्ज की","Joined":"जुड़ी","Closed":"बंद","Awaiting you":"आपकी पुष्टि बाकी","Assigned":"आवंटित","Open":"खुली","Resolved":"हल हुई","Critical open":"अत्यावश्यक खुली शिकायतें","Sign out":"लॉग आउट",
  "Resolved and ready to share":"हल हुईं और साझा करने के लिए तैयार","Only complaints confirmed by a citizen appear here. Share the good news on your own social pages.":"यहाँ केवल नागरिक द्वारा पुष्टि की गई शिकायतें दिखाई देती हैं। इस अच्छी खबर को अपने सोशल मीडिया पर साझा करें।","Nothing confirmed yet.":"अभी तक किसी समाधान की पुष्टि नहीं हुई है।","Yours":"आपकी",
  "Your post (edit it as you like)":"आपकी पोस्ट (इसे अपनी पसंद से बदलें)","Style:":"शैली:","Thankful":"आभार","Short":"छोटी","Detailed":"विस्तृत","Post to:":"यहाँ साझा करें:","WhatsApp":"व्हाट्सऐप","Facebook":"फ़ेसबुक","LinkedIn":"लिंक्डइन","Copy text":"टेक्स्ट कॉपी करें","Copied":"कॉपी हो गया",
  "Links open each site’s own post screen. Photos can’t be attached automatically, so add them there if you like. LinkedIn only takes a link, so paste the text yourself.":"लिंक संबंधित साइट का पोस्ट पेज खोलते हैं। तस्वीरें अपने-आप नहीं जुड़तीं, इसलिए चाहें तो वहाँ जोड़ें। LinkedIn पर केवल लिंक जाता है; टेक्स्ट वहाँ खुद पेस्ट करें।",
  "Back to feed":"फ़ीड पर वापस जाएँ","Ticket":"टिकट","citizen":"नागरिक","citizens":"नागरिक","severity":"गंभीरता","supporters":"समर्थक","Landmark:":"लैंडमार्क:","Resolution photos from the authority":"विभाग द्वारा समाधान की तस्वीरें","This one is fixed.":"यह समस्या हल हो गई है।","This complaint belongs to":"यह शिकायत इस विभाग की है:","You can view it but not change it.":"आप इसे देख सकते हैं, लेकिन बदल नहीं सकते।",
  "Photo vs landmark:":"तस्वीर और लैंडमार्क का मिलान:","Matches":"मेल खाता है","Doesn’t match":"मेल नहीं खाता","Resolution photo (required)":"समाधान की तस्वीर (ज़रूरी)","attached":"जुड़ी हुई","Update or delay reason":"अपडेट या देरी का कारण","Post update":"अपडेट पोस्ट करें","Mark delayed":"देरी के रूप में चिह्नित करें","Move to":"आगे बढ़ाएँ",
  "Closed by the citizen.":"नागरिक ने शिकायत बंद की।","Waiting for the citizen to confirm or reopen.":"नागरिक की पुष्टि या दोबारा खोलने की प्रतीक्षा है।","Confirm it’s fixed":"ठीक होने की पुष्टि करें",
  "Welcome back":"वापसी पर स्वागत है","Create your account":"अपना अकाउंट बनाएँ","Enter your OTP":"अपना OTP दर्ज करें","Raahat civic services":"Raahat नागरिक सेवाएँ","Type your 6-digit OTP here":"अपना 6 अंकों का OTP यहाँ दर्ज करें",
  "Demo mode: no email is sent. Type":"डेमो मोड: ईमेल नहीं भेजा जाएगा। यह कोड दर्ज करें:","in the box below.":"नीचे दिए गए बॉक्स में।","Type the 6-digit code from your email in the box below.":"अपने ईमेल में मिला 6 अंकों का कोड नीचे दर्ज करें।",
  "Email, phone number or username":"ईमेल, फ़ोन नंबर या यूज़रनेम","The code is sent to the email on your account.":"कोड आपके अकाउंट के ईमेल पर भेजा जाएगा।","Full name":"पूरा नाम","Officer accounts are created by the department admin, not here.":"अधिकारी के अकाउंट विभाग के एडमिन बनाते हैं।","10 digits":"10 अंक",
  "Register to report and follow local civic issues. No password needed.":"स्थानीय नागरिक समस्याएँ दर्ज करने और उनकी प्रगति देखने के लिए रजिस्टर करें। पासवर्ड की ज़रूरत नहीं।","Log in with a one-time code. No password needed.":"एक बार इस्तेमाल होने वाले कोड से लॉग इन करें। पासवर्ड की ज़रूरत नहीं।",
  "Continue with OTP":"OTP के साथ आगे बढ़ें","Sending…":"भेजा जा रहा है…","Verify and register":"सत्यापित करें और रजिस्टर करें","Verify and log in":"सत्यापित करें और लॉग इन करें","Resend OTP":"OTP दोबारा भेजें","Back":"वापस","Already have an account?":"पहले से अकाउंट है?","Don’t have an account?":"अकाउंट नहीं है?","Something went wrong.":"कुछ गलत हो गया।","That code didn’t work.":"यह कोड सही नहीं है।",
  "Report":"शिकायत दर्ज करें","Describe the problem, add photos and a nearby landmark.":"समस्या बताएँ, तस्वीरें और पास का लैंडमार्क जोड़ें।","Match":"मिलान करें","Similar complaints nearby are grouped, so one issue is not scattered across many tickets.":"पास की मिलती-जुलती शिकायतों को एक साथ रखा जाता है, ताकि एक समस्या कई टिकटों में न बँटे।","Go public":"सार्वजनिक करें","Your complaint appears in the community feed with the right department tagged.":"आपकी शिकायत सही विभाग के नाम के साथ समुदाय फ़ीड में दिखाई देती है।","Official action":"विभागीय कार्रवाई","The department posts updates and uploads photo proof of the fix.":"विभाग अपडेट देता है और समाधान का फोटो सबूत अपलोड करता है।","You confirm":"आप पुष्टि करते हैं","Only you can close it, or reopen it if the problem is still there.":"केवल आप ही इसे बंद कर सकते हैं या समस्या बनी रहने पर दोबारा खोल सकते हैं।",
  "Before":"पहले","After":"बाद में","Fixed in":"इतने दिनों में हल","Confirmed by the citizen":"नागरिक द्वारा पुष्टि की गई","Previous slide":"पिछली स्लाइड","Next slide":"अगली स्लाइड",
  "Update:":"अपडेट:","Delay:":"देरी:","Raahat":"Raahat","Citizen:":"नागरिक:","Department dashboard":"विभागीय डैशबोर्ड","Reviews by priority":"प्राथमिकता के अनुसार समीक्षा",
  "Priority":"प्राथमिकता","Normal":"सामान्य","Landmark pending check":"लैंडमार्क की जाँच बाकी","Review & update":"समीक्षा करें और अपडेट दें",
  "Needs your confirmation":"आपकी पुष्टि ज़रूरी है","e.g. Broken drain cover on the lane":"जैसे, गली में नाली का टूटा ढक्कन","e.g. Opposite the bus stop":"जैसे, बस स्टॉप के सामने","attached":"जुड़ी हुई","waiting for your confirmation.":"आपकी पुष्टि की प्रतीक्षा में।","Confirm or reopen below.":"नीचे पुष्टि करें या दोबारा खोलें।",
  "Open the app":"ऐप खोलें","Your post":"आपकी पोस्ट","Search title, place or ticket ID":"शीर्षक, जगह या टिकट आईडी खोजें"
};

const MR: Record<string, string> = {
  "Open the app":"अॅप उघडा","Civic issues, made visible":"नागरी समस्या, आता सर्वांसमोर","Report it. Watch it move. Confirm it’s fixed.":"तक्रार नोंदवा. प्रगती पाहा. समस्या सुटल्याची पुष्टी करा.",
  "Every complaint gets a public trail, from the first report to the moment you say it is resolved.":"प्रत्येक तक्रारीची सार्वजनिक नोंद असते—पहिल्या तक्रारीपासून तुम्ही निराकरणाची पुष्टी करेपर्यंत.",
  "Log in":"लॉग इन","Sign up":"साइन अप","Issues reported":"नोंदवलेल्या समस्या","Confirmed fixed":"निराकरणाची पुष्टी","Share confirmed fixed":"पुष्टी केलेले निराकरण","Departments onboard":"सहभागी विभाग",
  "Real fixes, with proof":"पुराव्यासह प्रत्यक्ष निराकरण","The citizen’s photo on the left, the authority’s proof photo on the right.":"डावीकडे नागरिकाचा फोटो आणि उजवीकडे विभागाने दिलेला निराकरणाचा पुरावा.",
  "Fixes confirmed by citizens will appear here.":"नागरिकांनी पुष्टी केलेली निराकरणे येथे दिसतील.","The journey of a complaint":"तक्रारीचा प्रवास","Who does what":"कोण काय करते",
  "You":"तुम्ही","File with photos":"फोटोसह तक्रार नोंदवा","Join similar complaints":"समान तक्रारींमध्ये सहभागी व्हा","Confirm or reopen":"निराकरणाची पुष्टी करा किंवा पुन्हा उघडा",
  "Your neighbours":"तुमचे शेजारी","Support the same issue":"त्याच समस्येला पाठिंबा द्या","See progress in the feed":"फीडमध्ये प्रगती पाहा","Names stay hidden":"नावे गोपनीय राहतात",
  "The department":"विभाग","Reviews by priority":"प्राधान्यानुसार तपासणी","Posts updates":"अपडेट पोस्ट करतो","Uploads proof of the fix":"निराकरणाचा पुरावा अपलोड करतो",
  "Dashboard":"डॅशबोर्ड","Public feed":"सार्वजनिक फीड","Feed":"फीड","My complaints":"माझ्या तक्रारी","File a complaint":"तक्रार नोंदवा","Resolved & share":"निराकरण झालेल्या आणि शेअर करा","Profile":"प्रोफाइल",
  "Total":"एकूण","New / unacknowledged":"नवीन / स्वीकार बाकी","In progress":"काम सुरू आहे","Awaiting citizen":"नागरिकाच्या पुष्टीची प्रतीक्षा","Landmark to check":"लँडमार्क तपासायचा आहे","Critical priority":"अत्यंत महत्त्वाचे",
  "Tickets by status":"स्थितीनुसार तिकिटे","Open issues by locality":"परिसरानुसार प्रलंबित समस्या","All":"सर्व","New":"नवीन","Active":"सक्रिय","Resolved":"निराकरण झाले","Resolved / closed":"निराकरण / बंद",
  "Highest priority":"सर्वाधिक प्राधान्य","Top priority":"सर्वोच्च प्राधान्य","Newest":"नवीनतम","Oldest":"जुने","Most supporters":"सर्वाधिक समर्थक","Critical":"अत्यंत महत्त्वाचे","High":"उच्च","Normal":"सामान्य","All priorities":"सर्व प्राधान्ये","All localities":"सर्व परिसर",
  "Search title, place or ticket ID":"शीर्षक, ठिकाण किंवा तिकीट आयडी शोधा","Search":"शोधा","Show":"दाखवा","Locality":"परिसर","Priority":"प्राधान्य","Sort":"क्रमवारी","Apply":"लागू करा",
  "Nothing matches these filters.":"या फिल्टरशी काहीही जुळत नाही.","No complaints match.":"कोणतीही तक्रार जुळत नाही.","Community feed":"समुदाय फीड","Latest":"नवीनतम",
  "Submitted":"नोंदवले","Acknowledged":"स्वीकारले","Resolved by authority":"विभागाकडून निराकरण","Closed":"बंद","Landmark verified":"लँडमार्कची पडताळणी झाली","Landmark mismatch":"लँडमार्क जुळत नाही","Landmark to check":"लँडमार्क तपासायचा आहे",
  "I see this too":"मलाही ही समस्या दिसली","Open ticket":"तिकीट उघडा","Confirm it’s fixed":"समस्या सुटल्याची पुष्टी करा","Reopen":"पुन्हा उघडा","You filed this":"तुम्ही ही तक्रार नोंदवली","You joined this":"तुम्ही यात सहभागी झालात","affected":"प्रभावित",
  "What is the problem?":"समस्या काय आहे?","Category":"विभाग","Nearest landmark (AI checks it against your photos)":"जवळचा लँडमार्क (AI तुमच्या फोटोंशी पडताळेल)","Severity":"तीव्रता","Photos (up to 4: the issue, plus one showing the landmark)":"फोटो (जास्तीत जास्त 4: समस्या आणि लँडमार्क दाखवणारा फोटो)",
  "Low":"कमी","Medium":"मध्यम","Submit":"सबमिट करा","Working…":"काम सुरू आहे…","Describe the problem in a few words.":"समस्येचे थोडक्यात वर्णन करा.","Add a nearby landmark.":"जवळचा लँडमार्क नमूद करा.","Please add at least one photo.":"कृपया किमान एक फोटो जोडा.",
  "Similar complaints near you":"तुमच्या जवळच्या समान तक्रारी","Others in this locality already reported this kind of issue. Is yours the same?":"या परिसरात अशी समस्या आधीच नोंदवली आहे. तुमची समस्या तीच आहे का?","Yes, same issue: add me":"हो, तीच समस्या: मला सहभागी करा","No, file mine as a new complaint":"नाही, माझी नवीन तक्रार नोंदवा",
  "You haven’t filed or joined any complaints yet.":"तुम्ही अजून कोणतीही तक्रार नोंदवलेली किंवा त्यात सहभागी झालेला नाही.","Track any ticket by its ID":"आयडीद्वारे कोणतेही तिकीट ट्रॅक करा","Enter a ticket ID like RAH-1002.":"RAH-1002 सारखा तिकीट आयडी टाका.",
  "Name":"नाव","Username":"वापरकर्तानाव","Employee ID":"कर्मचारी आयडी","Email":"ईमेल","Phone":"फोन","Department":"विभाग","Edit name":"नाव बदला","Save":"जतन करा",
  "Changing your email or phone would need a fresh OTP check, which isn’t built yet. Department and employee ID are set by the admin.":"ईमेल किंवा फोन बदलण्यासाठी नव्याने OTP पडताळणी आवश्यक आहे; ही सुविधा अद्याप उपलब्ध नाही. विभाग आणि कर्मचारी आयडी अॅडमिन ठरवतो.",
  "Filed":"नोंदवलेल्या","Joined":"सहभागी","Awaiting you":"तुमच्या पुष्टीची प्रतीक्षा","Assigned":"नियुक्त","Open":"प्रलंबित","Critical open":"अत्यंत महत्त्वाच्या प्रलंबित तक्रारी","Sign out":"लॉग आउट",
  "Resolved and ready to share":"निराकरण झालेले आणि शेअर करण्यासाठी तयार","Only complaints confirmed by a citizen appear here. Share the good news on your own social pages.":"नागरिकांनी पुष्टी केलेल्या तक्रारीच येथे दिसतात. ही आनंदाची बातमी तुमच्या सोशल मीडियावर शेअर करा.","Nothing confirmed yet.":"अद्याप कोणत्याही निराकरणाची पुष्टी झालेली नाही.","Yours":"तुमची",
  "Your post (edit it as you like)":"तुमची पोस्ट (हवी तशी संपादित करा)","Style:":"शैली:","Thankful":"आभार","Short":"संक्षिप्त","Detailed":"तपशीलवार","Post to:":"येथे पोस्ट करा:","WhatsApp":"व्हॉट्सअॅप","Facebook":"फेसबुक","LinkedIn":"लिंक्डइन","Copy text":"मजकूर कॉपी करा","Copied":"कॉपी झाले",
  "Links open each site’s own post screen. Photos can’t be attached automatically, so add them there if you like. LinkedIn only takes a link, so paste the text yourself.":"लिंक संबंधित साइटचे पोस्ट पेज उघडतात. फोटो आपोआप जोडले जात नाहीत; हवे असल्यास तिथे जोडा. LinkedIn वर फक्त लिंक जाते, त्यामुळे मजकूर स्वतः पेस्ट करा.",
  "Back to feed":"फीडवर परत जा","Ticket":"तिकीट","Landmark:":"लँडमार्क:","Resolution photos from the authority":"विभागाकडून निराकरणाचे फोटो","This one is fixed.":"ही समस्या सुटली आहे.","You can view it but not change it.":"तुम्ही पाहू शकता, पण बदल करू शकत नाही.",
  "Photo vs landmark:":"फोटो आणि लँडमार्कची तुलना:","Matches":"जुळते","Doesn’t match":"जुळत नाही","Resolution photo (required)":"निराकरणाचा फोटो (आवश्यक)","attached":"जोडला आहे","Update or delay reason":"अपडेट किंवा विलंबाचे कारण","Post update":"अपडेट पोस्ट करा","Mark delayed":"विलंब नोंदवा","Move to":"पुढील स्थिती",
  "Closed by the citizen.":"नागरिकाने तक्रार बंद केली.","Waiting for the citizen to confirm or reopen.":"नागरिकाच्या पुष्टीची किंवा पुन्हा उघडण्याची प्रतीक्षा आहे.",
  "Welcome back":"पुन्हा स्वागत आहे","Create your account":"तुमचे खाते तयार करा","Enter your OTP":"तुमचा OTP टाका","Raahat civic services":"Raahat नागरी सेवा","Type your 6-digit OTP here":"तुमचा 6 अंकी OTP येथे टाका",
  "Demo mode: no email is sent. Type":"डेमो मोड: ईमेल पाठवला जाणार नाही. हा कोड टाका:","in the box below.":"खालील बॉक्समध्ये.","Type the 6-digit code from your email in the box below.":"तुमच्या ईमेलमधील 6 अंकी कोड खाली टाका.",
  "Email, phone number or username":"ईमेल, फोन नंबर किंवा वापरकर्तानाव","The code is sent to the email on your account.":"कोड तुमच्या खात्याच्या ईमेलवर पाठवला जाईल.","Full name":"पूर्ण नाव","Officer accounts are created by the department admin, not here.":"अधिकाऱ्यांची खाती विभागाचा अॅडमिन तयार करतो.","10 digits":"10 अंक",
  "Register to report and follow local civic issues. No password needed.":"स्थानिक नागरी समस्या नोंदवण्यासाठी आणि त्यांचा मागोवा घेण्यासाठी नोंदणी करा. पासवर्डची गरज नाही.","Log in with a one-time code. No password needed.":"एकदाच वापरायच्या कोडने लॉग इन करा. पासवर्डची गरज नाही.",
  "Continue with OTP":"OTP सह पुढे जा","Sending…":"पाठवत आहे…","Verify and register":"पडताळा आणि नोंदणी करा","Verify and log in":"पडताळा आणि लॉग इन करा","Resend OTP":"OTP पुन्हा पाठवा","Back":"मागे","Already have an account?":"आधीच खाते आहे?","Don’t have an account?":"खाते नाही?","Something went wrong.":"काहीतरी चुकले.","That code didn’t work.":"हा कोड योग्य नाही.",
  "Report":"तक्रार नोंदवा","Describe the problem, add photos and a nearby landmark.":"समस्या सांगा, फोटो आणि जवळचा लँडमार्क जोडा.","Match":"जुळवा","Similar complaints nearby are grouped, so one issue is not scattered across many tickets.":"जवळच्या समान तक्रारी एकत्र केल्या जातात, त्यामुळे एकच समस्या अनेक तिकिटांत विभागली जात नाही.","Go public":"सार्वजनिक करा","Your complaint appears in the community feed with the right department tagged.":"तुमची तक्रार योग्य विभागासह समुदाय फीडमध्ये दिसते.","Official action":"विभागाची कारवाई","The department posts updates and uploads photo proof of the fix.":"विभाग अपडेट पोस्ट करतो आणि निराकरणाचा फोटो पुरावा अपलोड करतो.","You confirm":"तुम्ही पुष्टी करता","Only you can close it, or reopen it if the problem is still there.":"तुम्हीच तक्रार बंद करू शकता किंवा समस्या कायम असल्यास पुन्हा उघडू शकता.",
  "Before":"आधी","After":"नंतर","Fixed in":"निराकरणासाठी लागले","Confirmed by the citizen":"नागरिकाने पुष्टी केली","Previous slide":"मागील स्लाइड","Next slide":"पुढील स्लाइड",
  "Update:":"अपडेट:","Delay:":"विलंब:","Citizen:":"नागरिक:","Review & update":"तपासा आणि अपडेट द्या","Needs your confirmation":"तुमची पुष्टी आवश्यक आहे","e.g. Broken drain cover on the lane":"उदा. रस्त्यावरील तुटलेले ड्रेनेज झाकण","e.g. Opposite the bus stop":"उदा. बस थांब्याच्या समोर","attached":"जोडले आहे",
  "Open the app":"अॅप उघडा"
};


const HI_EXTRA: Record<string, string> = {
  "Priority":"प्राथमिकता","Landmark verified":"लैंडमार्क सत्यापित","Landmark pending check":"लैंडमार्क की जाँच बाकी","Landmark mismatch":"लैंडमार्क मेल नहीं खाता",
  "No password needed.":"पासवर्ड की ज़रूरत नहीं।","Back":"वापस","Edit name":"नाम बदलें","Save":"सेव करें","Sign out":"लॉग आउट",
  "Photo":"तस्वीर","Remove photo":"तस्वीर हटाएँ","Update":"अपडेट","Delay":"देरी","Citizen":"नागरिक",
  "Update or delay reason":"अपडेट या देरी का कारण","Post update":"अपडेट पोस्ट करें","Mark delayed":"देरी के रूप में चिह्नित करें","Matches":"मेल खाता है","Doesn’t match":"मेल नहीं खाता",
  "This complaint belongs to":"यह शिकायत इस विभाग की है","Open ticket":"टिकट खोलें","Review & update":"समीक्षा करें और अपडेट दें",
  "Search title, place or ticket ID":"शीर्षक, स्थान या टिकट आईडी खोजें","Priority":"प्राथमिकता","All priorities":"सभी प्राथमिकताएँ",
  "A one-time password is used to verify your sign-in.":"आपके साइन-इन को सत्यापित करने के लिए एक बार इस्तेमाल होने वाला पासवर्ड उपयोग किया जाता है।",
  "Type the 6-digit code from your email in the box below.":"अपने ईमेल में मिला 6 अंकों का कोड नीचे दर्ज करें।",
  "Resend OTP":"OTP दोबारा भेजें","Resend in":"दोबारा भेजें","Waiting for the citizen to confirm or reopen.":"नागरिक की पुष्टि या दोबारा खोलने की प्रतीक्षा है।",
  "Resolution photos from the authority":"विभाग द्वारा समाधान की तस्वीरें","Your post (edit it as you like)":"आपकी पोस्ट (इसे अपनी पसंद से बदलें)",
  "The citizen’s photo on the left, the authority’s proof photo on the right.":"बाईं ओर नागरिक की तस्वीर और दाईं ओर विभाग द्वारा दिए गए समाधान का सबूत।",
  "Share the good news on your own social pages.":"इस अच्छी खबर को अपने सोशल मीडिया पर साझा करें।","Ticket ID":"टिकट आईडी",
  "Landmark pending check":"लैंडमार्क की जाँच बाकी","Landmark to check":"लैंडमार्क की जाँच बाकी","Nothing confirmed yet.":"अभी तक किसी समाधान की पुष्टि नहीं हुई है।",
  "You haven’t filed or joined any complaints yet.":"आपने अभी तक कोई शिकायत दर्ज नहीं की है या किसी शिकायत से जुड़े नहीं हैं।",
  "Open issues by locality":"इलाके के अनुसार खुली समस्याएँ","Tickets by status":"स्थिति के अनुसार टिकट",
  "The journey of a complaint":"शिकायत के समाधान का सफ़र","Who does what":"कौन क्या करता है",
  "Only complaints confirmed by a citizen appear here.":"यहाँ केवल नागरिक द्वारा पुष्टि की गई शिकायतें दिखाई देती हैं।",
  "Report it. Watch it move. Confirm it’s fixed.":"शिकायत दर्ज करें। प्रगति देखें। ठीक होने की पुष्टि करें।",
  "No complaints match.":"कोई शिकायत मेल नहीं खाती।","Nothing matches these filters.":"इन फ़िल्टर से कोई परिणाम नहीं मिला।"
};
const MR_EXTRA: Record<string, string> = {
  "Priority":"प्राधान्य","Landmark verified":"लँडमार्कची पडताळणी झाली","Landmark pending check":"लँडमार्क तपासायचा आहे","Landmark mismatch":"लँडमार्क जुळत नाही",
  "No password needed.":"पासवर्डची गरज नाही.","Back":"मागे","Edit name":"नाव बदला","Save":"जतन करा","Sign out":"लॉग आउट",
  "Photo":"फोटो","Remove photo":"फोटो काढा","Update":"अपडेट","Delay":"विलंब","Citizen":"नागरिक",
  "Update or delay reason":"अपडेट किंवा विलंबाचे कारण","Post update":"अपडेट पोस्ट करा","Mark delayed":"विलंब नोंदवा","Matches":"जुळते","Doesn’t match":"जुळत नाही",
  "This complaint belongs to":"ही तक्रार या विभागाची आहे","Open ticket":"तिकीट उघडा","Review & update":"तपासा आणि अपडेट द्या",
  "Search title, place or ticket ID":"शीर्षक, ठिकाण किंवा तिकीट आयडी शोधा","Priority":"प्राधान्य","All priorities":"सर्व प्राधान्ये",
  "A one-time password is used to verify your sign-in.":"तुमचा साइन-इन पडताळण्यासाठी एकदाच वापरायचा पासवर्ड वापरला जातो.",
  "Type the 6-digit code from your email in the box below.":"तुमच्या ईमेलमधील 6 अंकी कोड खाली टाका.",
  "Resend OTP":"OTP पुन्हा पाठवा","Waiting for the citizen to confirm or reopen.":"नागरिकाच्या पुष्टीची किंवा पुन्हा उघडण्याची प्रतीक्षा आहे.",
  "Resolution photos from the authority":"विभागाकडून निराकरणाचे फोटो","Your post (edit it as you like)":"तुमची पोस्ट (हवी तशी संपादित करा)",
  "The citizen’s photo on the left, the authority’s proof photo on the right.":"डावीकडे नागरिकाचा फोटो आणि उजवीकडे विभागाने दिलेला निराकरणाचा पुरावा.",
  "Share the good news on your own social pages.":"ही आनंदाची बातमी तुमच्या सोशल मीडियावर शेअर करा.","Ticket ID":"तिकीट आयडी",
  "Nothing confirmed yet.":"अद्याप कोणत्याही निराकरणाची पुष्टी झालेली नाही.",
  "You haven’t filed or joined any complaints yet.":"तुम्ही अजून कोणतीही तक्रार नोंदवलेली किंवा त्यात सहभागी झालेला नाही.",
  "Only complaints confirmed by a citizen appear here.":"नागरिकांनी पुष्टी केलेल्या तक्रारीच येथे दिसतात.",
  "Report it. Watch it move. Confirm it’s fixed.":"तक्रार नोंदवा. प्रगती पाहा. समस्या सुटल्याची पुष्टी करा.",
  "No complaints match.":"कोणतीही तक्रार जुळत नाही.","Confirm or reopen below.":"खाली पुष्टी करा किंवा पुन्हा उघडा.","Nothing matches these filters.":"या फिल्टरशी काहीही जुळत नाही."
};
export const TRANSLATIONS: Record<Exclude<Language, "en">, Record<string, string>> = {
  hi: { ...HI, ...HI_EXTRA },
  mr: { ...MR, ...MR_EXTRA },
};

const DYNAMIC: Array<[RegExp, (m: RegExpMatchArray, lang: Exclude<Language, "en">) => string]> = [
  [/^(\d+) complaint(s)? waiting for your confirmation\.$/, (m,l)=>l==="hi"?`${m[1]} शिकायत आपकी पुष्टि की प्रतीक्षा कर रही है।`:`${m[1]} तक्रार तुमच्या पुष्टीची प्रतीक्षा करत आहे.`],
  [/^(\d+) citizens? affected$/, (m,l)=>l==="hi"?`${m[1]} नागरिक प्रभावित`:`${m[1]} नागरिक प्रभावित`],
  [/^· (\d+) affected$/, (m,l)=>l==="hi"?`· ${m[1]} प्रभावित`:`· ${m[1]} प्रभावित`],
  [/^(.+) dashboard$/, (m,l)=>l==="hi"?`${m[1]} डैशबोर्ड`:`${m[1]} डॅशबोर्ड`],
  [/^Officer · (.+)$/, (m,l)=>l==="hi"?`अधिकारी · ${m[1]}`:`अधिकारी · ${m[1]}`],
  [/^Latest:$/, (m,l)=>l==="hi"?"नवीनतम:":"नवीनतम:"],
  [/^▲ I see this too \\((\\d+)\\)$/, (m,l)=>l==="hi"?`▲ मैंने भी यह देखा (${m[1]})`:`▲ मलाही हे दिसले (${m[1]})`],
  [/^Demo mode: no email is sent\\. Type (\\d{6}) in the box below\\.$/, (m,l)=>l==="hi"?`डेमो मोड: ईमेल नहीं भेजा जाएगा। नीचे बॉक्स में ${m[1]} दर्ज करें।`:`डेमो मोड: ईमेल पाठवला जाणार नाही. खालील बॉक्समध्ये ${m[1]} टाका.`],


  [/^(\d+) complaint(s)? waiting for your confirmation\. Confirm or reopen below\.$/, (m,l)=>l==="hi"?`${m[1]} शिकायत आपकी पुष्टि की प्रतीक्षा कर रही हैं। नीचे पुष्टि करें या दोबारा खोलें।`:`${m[1]} तक्रारी तुमच्या पुष्टीची प्रतीक्षा करत आहेत. खाली पुष्टी करा किंवा पुन्हा उघडा.`],
  [/^Priority (\d+) · (Critical|High|Normal)$/, (m,l)=>l==="hi"?`प्राथमिकता ${m[1]} · ${({Critical:"अत्यावश्यक",High:"उच्च",Normal:"सामान्य"} as any)[m[2]]}`:`प्राधान्य ${m[1]} · ${({Critical:"अत्यंत महत्त्वाचे",High:"उच्च",Normal:"सामान्य"} as any)[m[2]]}`],
  [/^(\d+) affected$/, (m,l)=>l==="hi"?`${m[1]} प्रभावित`:`${m[1]} प्रभावित`],
  [/^Supporters: (\d+)$/, (m,l)=>l==="hi"?`समर्थक: ${m[1]}`:`समर्थक: ${m[1]}`],
  [/^Fixed in (\d+) days?$/, (m,l)=>l==="hi"?`${m[1]} दिनों में हल`:`${m[1]} दिवसांत निराकरण`],
  [/^Resend in (\d+)s$/, (m,l)=>l==="hi"?`${m[1]} सेकंड में दोबारा भेजें`:`${m[1]} सेकंदांनी पुन्हा पाठवा`],
  [/^Move to “(.+)”$/, (m,l)=>l==="hi"?`“${m[1]}” पर भेजें`:`“${m[1]}” कडे हलवा`],
];

export function translateText(value: string, language: Language): string {
  if (language === "en" || !value) return value;
  const source = value.trim();
  const exact = TRANSLATIONS[language][source];
  if (exact) return value.replace(source, exact);
  for (const [pattern, render] of DYNAMIC) {
    const match = source.match(pattern);
    if (match) return value.replace(source, render(match, language));
  }
  return value;
}

export function languageLabel(language: Language) {
  return language === "hi" ? "हिन्दी" : language === "mr" ? "मराठी" : "English";
}
