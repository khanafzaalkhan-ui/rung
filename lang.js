/* English or Urdu for the whole app. The pages are written in English; when Urdu is chosen, every text that appears is looked up here and swapped before it is drawn.
   One line each: English|Urdu. {n} a player, {d} a number, {s} a suit, {t} a team, {g} a game, {r} cards such as "Two kings", {k} one kind of card, {c} a card, {x} anything.
   A new English text needs a new line here; window.LMISS (a Set, used by the tests) collects what is missing. */
const LANG=(()=>{
const TEXT=`
Online Baithak|آن لائن بیٹھک
New version ready. Tap to refresh.|نیا ورژن تیار ہے۔ تازہ کرنے کے لیے دبائیں۔
Change|بدلیں
Sign up to play|کھیلنے کے لیے اکاؤنٹ بنائیں
Your player|آپ کا کھلاڑی
Sign up|اکاؤنٹ بنائیں
Sign in|سائن اِن کریں
Name|نام
Your name|آپ کا نام
Add a photo|تصویر لگائیں
Change photo|تصویر بدلیں
Remove photo|تصویر ہٹائیں
Mobile number or email|موبائل نمبر یا ای میل
Password|پاس ورڈ
Show password|پاس ورڈ دکھائیں
Save|محفوظ کریں
I already have an account|میرا اکاؤنٹ پہلے سے ہے
I am new here: sign up|میں نیا ہوں: اکاؤنٹ بنائیں
Sign out on this phone|اس فون سے سائن آؤٹ کریں
Other players see your name, photo and who sits on your chair, never your number or email.|دوسرے کھلاڑی آپ کا نام، تصویر اور کرسی پر بیٹھا شخص دیکھتے ہیں، نمبر یا ای میل کبھی نہیں۔
One account for each number or email. Choose a new password only for this game and remember it. Other players see only your name, photo and who sits on your chair. The owner of Online Baithak can also see your number or email, but never your password.|ہر نمبر یا ای میل کا ایک ہی اکاؤنٹ ہے۔ صرف اس گیم کے لیے نیا پاس ورڈ رکھیں اور اسے یاد رکھیں۔ دوسرے کھلاڑی صرف آپ کا نام، تصویر اور کرسی پر بیٹھا شخص دیکھتے ہیں۔ آن لائن بیٹھک کا مالک آپ کا نمبر یا ای میل بھی دیکھ سکتا ہے، مگر پاس ورڈ کبھی نہیں۔
OK|ٹھیک ہے
A small change|ایک چھوٹی سی تبدیلی
The owner of Online Baithak can now see the mobile number or email you signed up with, to contact you if needed. Other players never see it, and nobody can see your password.|آن لائن بیٹھک کا مالک اب وہ موبائل نمبر یا ای میل دیکھ سکتا ہے جس سے آپ نے اکاؤنٹ بنایا، تاکہ ضرورت پڑنے پر آپ سے رابطہ کر سکے۔ دوسرے کھلاڑی اسے کبھی نہیں دیکھتے، اور آپ کا پاس ورڈ کوئی نہیں دیکھ سکتا۔
The owner can see my number or email|مالک میرا نمبر یا ای میل دیکھ سکتا ہے
Use the same details in the app and on every phone, and you are the same player everywhere.|ایپ میں اور ہر فون پر یہی نمبر یا ای میل اور پاس ورڈ استعمال کریں، تو آپ ہر جگہ وہی کھلاڑی رہیں گے۔
Signed in with {x}|سائن اِن: {x}
That picture could not be used. Try another one.|یہ تصویر نہیں لگ سکی۔ کوئی اور آزمائیں۔
Type your name first.|پہلے اپنا نام لکھیں۔
Type a full mobile number, like 0300 1234567, or an email address.|پورا موبائل نمبر لکھیں، جیسے 0300 1234567، یا ای میل لکھیں۔
Type your password.|اپنا پاس ورڈ لکھیں۔
Use a password of at least 6 letters or numbers.|پاس ورڈ میں کم از کم 6 حروف یا ہندسے رکھیں۔
That password is too easy to guess. Choose another one.|یہ پاس ورڈ بہت آسان ہے۔ کوئی اور رکھیں۔
Making your account|آپ کا اکاؤنٹ بن رہا ہے
Signing in|سائن اِن ہو رہا ہے
This number or email already has an account. Sign in with its password.|اس نمبر یا ای میل کا اکاؤنٹ پہلے سے ہے۔ اس کے پاس ورڈ سے سائن اِن کریں۔
That password is not right for this number or email.|اس نمبر یا ای میل کے لیے یہ پاس ورڈ درست نہیں۔
There is no account with this number or email yet. Tap "I am new here" to sign up.|اس نمبر یا ای میل کا ابھی کوئی اکاؤنٹ نہیں۔ بنانے کے لیے "میں نیا ہوں" دبائیں۔
Your account is here, but your name needs to be typed again.|آپ کا اکاؤنٹ موجود ہے، بس اپنا نام دوبارہ لکھیں۔
Welcome back, {n}!|دوبارہ خوش آمدید، {n}!
Welcome, {n}!|خوش آمدید، {n}!
That did not go through. Check your internet connection and try again.|بات نہیں بنی۔ اپنا انٹرنیٹ دیکھ کر دوبارہ کوشش کریں۔
Type your name and save it to go on.|آگے بڑھنے کے لیے اپنا نام لکھ کر محفوظ کریں۔
Sign up or sign in first. It takes a minute.|پہلے اکاؤنٹ بنائیں یا سائن اِن کریں۔ ایک منٹ لگتا ہے۔
Sign up or sign in first, then your table opens.|پہلے اکاؤنٹ بنائیں یا سائن اِن کریں، پھر آپ کی میز کھلے گی۔
Your account was reset by the owner. Please sign up again.|مالک نے آپ کا اکاؤنٹ ری سیٹ کر دیا ہے۔ دوبارہ اکاؤنٹ بنائیں۔
That table was closed by the owner.|مالک نے وہ میز بند کر دی۔
The owner removed you from that table.|مالک نے آپ کو اس میز سے ہٹا دیا۔
That table was closed because nobody used it for 30 minutes.|وہ میز بند ہو گئی کیونکہ 30 منٹ تک کسی نے استعمال نہیں کی۔
Open tables|کھلی میزیں
Looking for open tables|کھلی میزیں ڈھونڈ رہے ہیں
No open tables right now. Start one and your friends will see it here.|ابھی کوئی میز کھلی نہیں۔ ایک شروع کریں، آپ کے دوستوں کو یہاں نظر آئے گی۔
The table list could not start in this browser.|اس براؤزر میں میزوں کی فہرست نہیں کھل سکی۔
Back to your tables|آپ کی میزیں
Start a new table|نئی میز شروع کریں
Players|کھلاڑی
{d} players|{d} کھلاڑی
Anyone can join|کوئی بھی آ سکتا ہے
Private Table|پرائیویٹ ٹیبل
The table shows in the list above. Anyone who opens Online Baithak can see the players' names, sit, watch and join its voice chat.|یہ میز اوپر فہرست میں نظر آئے گی۔ جو بھی آن لائن بیٹھک کھولے وہ کھلاڑیوں کے نام دیکھ سکتا ہے، بیٹھ سکتا ہے، کھیل دیکھ سکتا ہے اور وائس چیٹ میں آ سکتا ہے۔
The table stays off the main page. Only people with your link or code, and the owner of Online Baithak, can see it.|یہ میز مین پیج پر نہیں آئے گی۔ اسے صرف وہی دیکھ سکتے ہیں جن کے پاس آپ کا لنک ہے، اور آن لائن بیٹھک کا مالک۔
Start {g}|{g} شروع کریں
Start|شروع کریں
Paste invite link|دعوت کا لنک پیسٹ کریں
Copy the invite link first, then tap here|پہلے دعوت کا لنک کاپی کریں، پھر یہاں دبائیں
Copy the invite link from WhatsApp first, then tap here.|پہلے واٹس ایپ سے دعوت کا لنک کاپی کریں، پھر یہاں دبائیں۔
You are already at that table.|آپ پہلے سے اسی میز پر ہیں۔
Language, زبان|زبان
Cards|تاش
Board|بورڈ
Start {g} again|{g} پھر سے شروع کریں
🎈 Kids Corner|🎈 بچوں کا کونا
Easy games for children. Tables here open only with your link, so strangers do not come in.|بچوں کی آسان گیمز۔ یہاں کی میزیں صرف آپ کے لنک سے کھلتی ہیں، تاکہ اجنبی نہ آئیں۔
The rung lies face down until someone calls for it|رنگ الٹا رکھا ہوتا ہے، جب تک کوئی نہ مانگے
Your closed rung: {c}|آپ کا بند رنگ: {c}
The rung is closed|رنگ بند ہے
13th card|13واں پتا
Can't decide? Take the 13th card.|فیصلہ نہیں ہو رہا؟ 13واں پتا لیں۔
The 13th card is the rung!|13واں پتا ہی رنگ ہے!
{n} chose the 13th card.|{n} نے 13واں پتا چنا۔
Everyone sees this card.|یہ پتا سب دیکھ رہے ہیں۔
Then it comes to your hand.|پھر یہ آپ کے ہاتھ میں آ جائے گا۔
The 13th card is in your hand now.|13واں پتا اب آپ کے ہاتھ میں ہے۔
The rung is open!|رنگ کھل گیا!
Choose a card for the closed rung|بند رنگ کے لیے ایک پتا چنیں
Tap one of your first five cards.|اپنے پہلے پانچ پتوں میں سے ایک پر ٹیپ کریں۔
It lies face down, and only you know it.|یہ الٹا رہے گا، اور صرف آپ کو معلوم ہوگا۔
The rung is open: {s}.|رنگ کھل گیا: {s}۔
{n} called for the rung: {s}!|{n} نے رنگ کھلوا دیا: {s}!
You have no {s}.|آپ کے پاس {s} نہیں۔
Everyone sees your rung card.|سب آپ کا رنگ والا پتا دیکھ رہے ہیں۔
Then it comes back to your hand.|پھر یہ آپ کے ہاتھ میں واپس آ جائے گا۔
Your rung card is back in your hand.|رنگ والا پتا آپ کے ہاتھ میں واپس آ گیا۔
You can play it now.|اب آپ اسے کھیل سکتے ہیں۔
Your card goes face down.|آپ کا پتا الٹا رکھا جائے گا۔
{n}: a card face down|{n}: الٹا پتا
Call for the rung, or play any card.|رنگ کھلوائیں، یا کوئی بھی پتا چلیں۔
If you call, you must play a rung card in this sar.|رنگ کھلوائیں گے تو اسی سر میں رنگ کا پتا کھیلنا ہوگا۔
You called for it, so play a rung card.|آپ نے کھلوایا ہے، اس لیے رنگ کا پتا کھیلیں۔
You have no rung card, so play any card.|آپ کے پاس رنگ کا پتا نہیں، کوئی بھی پتا چلیں۔
Thap|تھپ
Khaal|خال
Thap!|تھپ!
Khaal!|خال!
Now tap a card: it is thrown with a thap.|اب پتے پر ٹیپ کریں، وہ تھپ کے ساتھ جائے گا۔
Now tap your last card of a suit.|اب اپنا اس قسم کا آخری پتا چلیں۔
Show the rung!|رنگ دکھاؤ!
The rung is {s}.|رنگ {s} ہے۔
Play any card.|کوئی بھی پتا چلیں۔
Your rung is closed.|آپ کا رنگ بند ہے۔
Only you can see it.|صرف آپ اسے دیکھ سکتے ہیں۔
The rung is closed.|رنگ بند ہے۔
Nobody can pick up sars yet.|ابھی کوئی سر نہیں اٹھا سکتا۔
Beginner|نیا کھلاڑی
Skilled|ہنرمند
Expert|ماہر
Master|استاد
Champion|چیمپئن
Legend|لیجنڈ
New badge: Beginner!|نیا بیج: نیا کھلاڑی!
New badge: Skilled!|نیا بیج: ہنرمند!
New badge: Expert!|نیا بیج: ماہر!
New badge: Master!|نیا بیج: استاد!
New badge: Champion!|نیا بیج: چیمپئن!
New badge: Legend!|نیا بیج: لیجنڈ!
Badges|بیج
No badge yet|ابھی کوئی بیج نہیں
Win a game at an online table|آن لائن میز پر ایک گیم جیتیں
{d} wins, {d2} more to Skilled|{d} جیت، ہنرمند کے لیے {d2} اور
{d} win, {d2} more to Skilled|{d} جیت، ہنرمند کے لیے {d2} اور
{d} wins, {d2} more to Expert|{d} جیت، ماہر کے لیے {d2} اور
{d} wins, {d2} more to Master|{d} جیت، استاد کے لیے {d2} اور
{d} wins, {d2} more to Champion|{d} جیت، چیمپئن کے لیے {d2} اور
{d} wins, {d2} more to Legend|{d} جیت، لیجنڈ کے لیے {d2} اور
{d} wins|{d} جیت
{d} win|{d} جیت
Every game you win at an online table counts, in all games together.|آن لائن میز پر جیتی ہوئی ہر گیم گنی جاتی ہے، سب گیمز ملا کر۔
Games you play alone against bots do not count.|بوٹس کے ساتھ اکیلے کھیلی گئی گیمز نہیں گنی جاتیں۔
Emojis and phrases|ایموجی اور جملے
Heeeee!|ہییییی!
Messages and emojis|پیغامات اور ایموجی
Messages|پیغامات
Write a message|پیغام لکھیں
Send|بھیجیں
Close messages|پیغامات بند کریں
Messages show here. Everyone at this table sees them, also people watching.|پیغامات یہاں نظر آئیں گے۔ اس میز پر موجود سب لوگ انہیں دیکھتے ہیں، کھیل دیکھنے والے بھی۔
On Kids Corner tables only the ready messages can be sent.|کڈز کارنر کی میزوں پر صرف تیار پیغامات بھیجے جا سکتے ہیں۔
Hide this player|اس کھلاڑی کو چھپائیں
Show hidden players|چھپائے ہوئے کھلاڑی دکھائیں
Wait a moment, then send again.|ایک لمحہ رکیں، پھر دوبارہ بھیجیں۔
No internet. Your message was not sent.|انٹرنیٹ نہیں ہے۔ آپ کا پیغام نہیں گیا۔
Game code|گیم کوڈ
Copy code|کوڈ کاپی کریں
Code copied|کوڈ کاپی ہو گیا
Have a game code?|گیم کوڈ ہے؟
Join|شامل ہوں
A game code has 6 letters and numbers, like K7M2PQ.|گیم کوڈ میں 6 حروف اور نمبر ہوتے ہیں، جیسے K7M2PQ۔
Looking for the table|میز ڈھونڈ رہے ہیں
Table found.|میز مل گئی۔
Opening it.|کھول رہے ہیں۔
No connection. Try again.|انٹرنیٹ نہیں ہے۔ دوبارہ کوشش کریں۔
No connection.|انٹرنیٹ نہیں ہے۔
Check your internet and try again.|انٹرنیٹ دیکھ کر دوبارہ کوشش کریں۔
No table has this code.|اس کوڈ کی کوئی میز نہیں۔
Check the code, or ask your friend for the link.|کوڈ دیکھ لیں، یا دوست سے لنک مانگیں۔
Assalam o Alaikum!|السلام علیکم!
Shabash!|شاباش!
Wah wah!|واہ واہ!
Jaldi karo!|جلدی کرو!
Sorry yaar!|سوری یار!
Main jeetunga!|میں جیتوں گا!
Yeh kya khela?|یہ کیا کھیلا؟
Sambhal ke!|سنبھل کے!
Kismat hai!|قسمت ہے!
Chai lao!|چائے لاؤ!
Ek aur game!|ایک اور گیم!
Khuda hafiz!|خدا حافظ!
Pick folded slips and hope for a Heera|بند پرچی اٹھائیں، شاید ہیرا نکلے
Folded slip {d}|بند پرچی {d}
Heera|ہیرا
Sona|سونا
Moti|موتی
Chandi|چاندی
Slips|پرچیاں
{n} got Heera, {d} points.|{n} کو ہیرا ملا، {d} پوائنٹ۔
{n} got Sona, {d} points.|{n} کو سونا ملا، {d} پوائنٹ۔
{n} got Moti, {d} points.|{n} کو موتی ملا، {d} پوائنٹ۔
{n} got Chandi, {d} points.|{n} کو چاندی ملی، {d} پوائنٹ۔
Pick a slip.|ایک پرچی اٹھائیں۔
Level in this round, with {d} points each.|اس راؤنڈ میں برابر، {d} پوائنٹ ہر ایک کے۔
{n} win this round with {d} points.|{n} نے {d} پوائنٹ کے ساتھ یہ راؤنڈ جیتا۔
{n} wins this round with {d} points.|{n} نے {d} پوائنٹ کے ساتھ یہ راؤنڈ جیتا۔
Qismat kharab!|قسمت خراب!
Match cards, and steal from the other players|پتے ملائیں، اور دوسروں کے چرائیں
Pile of {n}: {d} cards|{n} کی ڈھیری: {d} پتے
Cards taken|پتے
{n} added to their own pile.|{n} نے اپنی ڈھیری میں پتا ڈالا۔
{n} stole from your pile!|{n} نے آپ کی ڈھیری سے چوری کر لی!
{n} stole from {n2}!|{n} نے {n2} کے پتے چرا لیے!
You took the {c} from the deck.|گڈی سے آپ کو {c} ملا۔
The deck is finished. Play the cards you have left.|گڈی ختم۔ اپنے بچے ہوئے پتے کھیلیں۔
The deck is finished.|گڈی ختم۔
Play the cards you have left.|اپنے بچے ہوئے پتے کھیلیں۔
Pick up with a marked card.|نشان والے پتے سے اٹھائیں۔
{n} goes on.|{n} کی باری جاری ہے۔
Go on!|جاری رکھیں!
Pick up again with a marked card.|نشان والے پتے سے پھر اٹھائیں۔
Nothing more matches.|اب کچھ نہیں ملتا۔
Nothing matches.|کچھ نہیں ملتا۔
Put one card on the table.|ایک پتا میز پر رکھیں۔
Strike the pieces into the pockets|گوٹیاں پاکٹ میں ڈالیں
Carrom board|کیرم بورڈ
White, {d} left|سفید، {d} باقی
Black, {d} left|کالا، {d} باقی
Striker|اسٹرائیکر
Power|زور
Strike!|اسٹرائیک!
There it goes!|یہ گیا!
{n} strikes|{n} کھیل رہے ہیں
Aim and strike.|نشانہ لیں اور اسٹرائیک کریں۔
Cover the queen now.|اب رانی کو کور کریں۔
{n} pocketed {d} piece.|{n} نے {d} گوٹی ڈالی۔
{n} pocketed {d} pieces.|{n} نے {d} گوٹیاں ڈالیں۔
{n} pocketed a piece of the other side.|{n} نے دوسرے کی گوٹی ڈال دی۔
Foul!|فاؤل!
The striker went in.|اسٹرائیکر پاکٹ میں چلا گیا۔
The queen is in!|رانی چلی گئی!
She must be covered with the next strike.|اگلی اسٹرائیک میں اسے کور کرنا ہے۔
The queen is covered!|رانی کور ہو گئی!
The queen was not covered, so she comes back.|رانی کور نہیں ہوئی، اس لیے واپس آ گئی۔
The queen must be covered before the last piece.|آخری گوٹی سے پہلے رانی کور کرنا ضروری ہے۔
Points: white {d}, black {d2}.|پوائنٹ: سفید {d}، کالا {d2}۔
{d} wins the game.|{d} پر گیم جیت۔
{n} and {n2} win this board: {d} points.|{n} اور {n2} نے یہ بورڈ جیتا: {d} پوائنٹ۔
{n} and {n2} win this board: {d} point.|{n} اور {n2} نے یہ بورڈ جیتا: {d} پوائنٹ۔
{n} win this board: {d} points.|{n} نے یہ بورڈ جیتا: {d} پوائنٹ۔
{n} wins this board: {d} points.|{n} نے یہ بورڈ جیتا: {d} پوائنٹ۔
{n} win this board: {d} point.|{n} نے یہ بورڈ جیتا: {d} پوائنٹ۔
{n} wins this board: {d} point.|{n} نے یہ بورڈ جیتا: {d} پوائنٹ۔
{n} and {n2} win the game with {d} points!|{n} اور {n2} {d} پوائنٹ کے ساتھ گیم جیت گئے!
Party game|محفل کی گیم
Say how many sars you will win|بتائیں کتنے سر جیتیں گے
Two teams fight for the four tens|چار دہلوں کے لیے دو ٹیموں کی لڑائی
Pick up cards, build houses, clear the floor|پتے اٹھائیں، گھر بنائیں، فرش صاف کریں
Build each suit up and down from the seven|ستّے سے اوپر اور نیچے پتے لگائیں
Match all your cards in groups|اپنے سارے پتوں کے سیٹ بنائیں
Find the Chor among your friends|دوستوں میں چور ڈھونڈیں
Climb the ladders, watch out for the snakes|سیڑھیاں چڑھیں، سانپوں سے بچیں
Drop your pieces, make a line of four|گوٹیاں گرائیں، چار کی لائن بنائیں
Jump over the other pieces and take them|دوسرے کی گوٹیاں کود کر ماریں
The village game: 12 pieces each on the lines|گاؤں کا کھیل: لکیروں پر 12، 12 گوٹیاں
Next round|اگلا راؤنڈ
How many sars will you win?|آپ کتنے سر جیتیں گے؟
{n} is choosing how many sars|{n} سوچ رہے ہیں کتنے سر جیتیں گے
Round {d} of 5.|راؤنڈ {d}، کل 5۔
Round {d} of 5 is over.|پانچ میں سے راؤنڈ {d} ختم۔
Round {d} of 10|راؤنڈ {d}، کل 10
Spades is always the rung.|حکم ہمیشہ رنگ ہے۔
Said {d}|بولے {d}
Said|بولے
Won|جیتے
Points|پوائنٹ
Total|کل
Seeps|سیپ
Follow {s} with a higher card.|{s} کا بڑا پتا دیں۔
You have no {s}, so play a spade.|آپ کے پاس {s} نہیں، حکم لگائیں۔
You have no {s}.|آپ کے پاس {s} نہیں۔
Your card makes the rung.|آپ کا پتا رنگ بنائے گا۔
Level. Nobody wins this game.|برابر۔ یہ گیم کوئی نہیں جیتا۔
{n} wins the game with {z} points!|{n} {z} پوائنٹ کے ساتھ گیم جیت گئے!
{n} win the game with {z} points!|{n} {z} پوائنٹ کے ساتھ گیم جیت گئے!
{z} points|{z} پوائنٹ
Win three tens, or two tens and more sars.|تین دہلے جیتیں، یا دو دہلے اور زیادہ سر۔
No rung yet. The first player who cannot follow makes it.|ابھی کوئی رنگ نہیں۔ جس کے پاس پہلے نشان نہ ہو وہی رنگ بنائے گا۔
Whitewash!|وائٹ واش!
Mendikot!|مینڈی کوٹ!
Whitewash! Team {t} took all 13 sars|وائٹ واش! {t} ٹیم نے پورے 13 سر لیے
Mendikot! Team {t} took all four tens|مینڈی کوٹ! {t} ٹیم نے چاروں دہلے لیے
Team {t} wins with three tens|{t} ٹیم تین دہلوں سے جیتی
Two tens each. Team {t} wins with {d} sars|دو دو دہلے۔ {t} ٹیم {d} سر سے جیتی
Start with the 7 of hearts.|پان کے ستّے سے شروع کریں۔
Play a card that fits.|جو پتا لگ سکے وہ چلیں۔
You have to pass.|پاس کرنا ہوگا۔
{d} this round|اس راؤنڈ میں {d}
The floor is shown after the first house is chosen|پہلا گھر چننے کے بعد فرش نظر آئے گا
The floor is empty|فرش خالی ہے
House of {d}|{d} کا گھر
Choose the house you will start with.|شروع کے لیے اپنا گھر چنیں۔
{n} is choosing a house|{n} گھر چن رہے ہیں
A is 1, J is 11, Q is 12, K is 13.|A ایک ہے، J گیارہ، Q بارہ اور K تیرہ۔
Your first move must use the {d}.|آپ کی پہلی چال {d} کی ہونی چاہیے۔
Choose a card.|ایک پتا چنیں۔
What do you do with this card?|اس پتے کا کیا کریں گے؟
Pick up {d} cards|{d} پتے اٹھائیں
Pick up {d} card|{d} پتا اٹھائیں
Make a house of {d}|{d} کا گھر بنائیں
Add to the house of {d}|{d} کے گھر میں ملائیں
Raise {d} to {d2}|{d} کو {d2} کا گھر بنائیں
Put it down|فرش پر رکھیں
Seep!|سیپ!
{n} cleared the floor.|{n} نے فرش صاف کر دیا۔
{n} picked up {d} cards.|{n} نے {d} پتے اٹھائے۔
{n} picked up {d} card.|{n} نے {d} پتا اٹھایا۔
{n} made a house of {d}.|{n} نے {d} کا گھر بنایا۔
{n} added to the house of {d}.|{n} نے {d} کے گھر میں ملایا۔
{n} raised a house to {d}.|{n} نے گھر بڑھا کر {d} کا کر دیا۔
{n} put down a card.|{n} نے پتا فرش پر رکھا۔
Both sides are level.|دونوں برابر ہیں۔
{y} leads by {d}.|{y} {d} پوائنٹ آگے۔
{y} lead by {d}.|{y} {d} پوائنٹ آگے۔
100 ahead wins the game.|100 آگے ہونے پر جیت۔
{y} got less than nine points.|{y} نو سے کم پوائنٹ لے سکے۔
{y} wins the game!|{y} گیم جیت گئے!
{y} win the game!|{y} گیم جیت گئے!
{y} wins the game, {d} points ahead!|{y} {d} پوائنٹ آگے رہ کر گیم جیت گئے!
{y} win the game, {d} points ahead!|{y} {d} پوائنٹ آگے رہ کر گیم جیت گئے!
{d} points ahead|{d} پوائنٹ آگے
From the deck|گڈی سے
Take the {c}|{c} اٹھائیں
{n} took a card from the deck.|{n} نے گڈی سے پتا اٹھایا۔
{n} took the {c}.|{n} نے {c} اٹھایا۔
Lines mark cards that already match.|لکیر والے پتے سیٹ میں لگ چکے ہیں۔
Not matched yet: {d}.|ابھی باقی: {d}۔
All your cards match!|آپ کے سارے پتے لگ گئے!
Throw the marked card to win.|جیتنے کے لیے نشان والا پتا پھینکیں۔
Throw one card.|ایک پتا پھینکیں۔
All cards match|سارے پتے لگ گئے
Badshah|بادشاہ
Wazeer|وزیر
Sipahi|سپاہی
Chor|چور
Closed slip|بند پرچی
You are giving out the slips|آپ پرچیاں بانٹ رہے ہیں
{n} is giving out the slips|{n} پرچیاں بانٹ رہے ہیں
You are the Badshah!|آپ بادشاہ ہیں!
{n} is the Badshah|{n} بادشاہ ہیں
Who is my Wazeer?|میرا وزیر کون؟
You are the Wazeer.|آپ وزیر ہیں۔
Who is the Chor?|چور کون ہے؟
{n} is the Wazeer and must find the Chor|{n} وزیر ہیں، انہیں چور پکڑنا ہے
You are the Chor.|آپ چور ہیں۔
Keep a straight face!|چہرے سے پتا نہ چلنے دیں!
You are the Sipahi.|آپ سپاہی ہیں۔
Do not give it away!|راز نہ کھولیں!
Caught!|پکڑا گیا!
Escaped!|بچ نکلا!
The Chor is caught!|چور پکڑا گیا!
It was {n}.|چور تھے {n}۔
Wrong!|غلط!
The Chor was {n}.|چور تھے {n}۔
On {d}|خانہ {d}
You climb a ladder to {d}!|سیڑھی! آپ {d} پر پہنچ گئے!
{n} climbs a ladder to {d}!|سیڑھی! {n} {d} پر پہنچ گئے!
A snake!|سانپ!
You slide down to {d}.|آپ پھسل کر {d} پر آ گئے۔
{n} slides down to {d}.|{n} پھسل کر {d} پر آ گئے۔
{n} rolled {d}, but only {d2} steps are left.|{n} کا {d} آیا، مگر صرف {d2} قدم باقی ہیں۔
{n} rolled {d}, but only 1 step is left.|{n} کا {d} آیا، مگر صرف 1 قدم باقی ہے۔
{n} rolled {d}.|{n} کا {d} آیا۔
{n} reach 100 and win!|{n} 100 پر پہنچ کر جیت گئے!
{n} reaches 100 and wins!|{n} 100 پر پہنچ کر جیت گئے!
Snakes and ladders board|سانپ سیڑھی کا بورڈ
Four in a Row board|چار کی لائن کا بورڈ
Draughts board|ڈرافٹ کا بورڈ
Barah Goti board|بارہ گوٹی کا بورڈ
Column {d}|قطار {d}
Move here|یہاں چلیں
Tap a column.|کوئی قطار دبائیں۔
Red|لال
Yellow|پیلا
Four in a row!|چار کی لائن بن گئی!
{d} left|{d} باقی
{n} made a Badshah!|{n} نے بادشاہ بنا لیا!
{n} took a piece.|{n} نے ایک گوٹی ماری۔
Take one more!|ایک اور ماریں!
You can take one more.|آپ ایک اور مار سکتے ہیں۔
You must take a piece.|گوٹی مارنا ضروری ہے۔
Tap a piece.|کوئی گوٹی دبائیں۔
Stop here|یہیں رکیں
Nobody could take more pieces.|کوئی اور گوٹی نہیں مار سکا۔
All pieces taken!|ساری گوٹیاں ختم!
You have no move left.|آپ کی کوئی چال باقی نہیں۔
{n} has no move left.|{n} کی کوئی چال باقی نہیں۔
No piece taken for a long time.|بہت دیر سے کوئی گوٹی نہیں مری۔
Ek dehla bhi nahin!|ایک دہلا بھی نہیں!
Comments and suggestions|رائے اور مشورے
Privacy|پرائیویسی
Owner|مالک
Card games|تاش کی گیمز
Board games|بورڈ گیمز
Two teams of three, with challenges and bital|تین تین کی دو ٹیمیں، چیلنج اور بیتال کے ساتھ
Two teams of two, 13 cards each|دو دو کی دو ٹیمیں، ہر ایک کے 13 پتے
Everyone for themselves, 17 cards each|ہر کوئی اکیلا، ہر ایک کے 17 پتے
Get rid of your cards, the last one loses|اپنے پتے ختم کریں، آخری والا ہارتا ہے
Lie about your cards, or catch a liar|پتوں پر جھوٹ بولیں، یا جھوٹا پکڑیں
Match suit or number, finish your cards first|نشان یا نمبر ملائیں، سب سے پہلے پتے ختم کریں
One dice or two, alone or in pairs|ایک دانہ یا دو، اکیلے یا جوڑیوں میں
Three in a row wins|لائن میں تین، اور جیت
The full game, with all the usual rules|پورا کھیل، سارے اصولوں کے ساتھ
{d} players, {d2} empty seats|{d} کھلاڑی، {d2} سیٹیں خالی
{d} players, 1 empty seat|{d} کھلاڑی، 1 سیٹ خالی
1 player, {d} empty seats|1 کھلاڑی، {d} سیٹیں خالی
1 player, 1 empty seat|1 کھلاڑی، 1 سیٹ خالی
{d} players, table full, you can watch|{d} کھلاڑی، میز بھر گئی، آپ دیکھ سکتے ہیں
Nobody sitting, {d} empty seats|کوئی نہیں بیٹھا، {d} سیٹیں خالی
Playing|کھیل جاری
Waiting|انتظار میں
Quiet for {d} minutes|{d} منٹ سے خاموش
Quiet for over 30 minutes|30 منٹ سے زیادہ خاموش
You sit here|آپ یہاں بیٹھے ہیں
You sit here, hidden|آپ یہاں بیٹھے ہیں، چھپی میز
Hidden|چھپی ہوئی
Show this table to everyone|یہ میز سب کو دکھائیں
Showing it|دکھا رہے ہیں
Try again|دوبارہ کوشش کریں
Leave this table|یہ میز چھوڑیں
Leave it and sit here|وہ چھوڑ کر یہاں بیٹھیں
Go back to that table|اسی میز پر واپس جائیں
Cancel|رہنے دیں
Leaving that table|وہ میز چھوڑ رہے ہیں
You are already sitting at a {g} table.|آپ پہلے سے {g} کی ایک میز پر بیٹھے ہیں۔
You can sit at one table at a time.|ایک وقت میں ایک ہی میز پر بیٹھ سکتے ہیں۔
Rules of {g}|{g} کے اصول
Main menu|مین مینو
Menu|مینو
Close|بند کریں
Back|واپس
Voice check|وائس چیک
How to play|کھیلنے کا طریقہ
How this table plays|اس میز کے اصول
Reset scores and bitals|اسکور اور بیتال صفر کریں
Game sounds: on|گیم کی آوازیں: آن
Game sounds: off|گیم کی آوازیں: بند
Bot voices: Urdu|بوٹ کی آواز: اردو
Bot voices: English|بوٹ کی آواز: انگریزی
Bot voices: off|بوٹ کی آواز: بند
Bot voices|بوٹ کی آوازیں
Bots|بوٹ
On the main page: yes|مین پیج پر: ہاں
On the main page: no|مین پیج پر: نہیں
Play alone|اکیلے کھیلیں
Go to the online table|آن لائن میز پر جائیں
{n} is waiting to play {g}.|{n} {g} کی میز پر انتظار کر رہے ہیں۔
{n} is playing {g}.|{n} {g} کھیل رہے ہیں۔
1 seat is free.|ایک سیٹ خالی ہے۔
{d} seats are free.|{d} سیٹیں خالی ہیں۔
Not now|ابھی نہیں
Tell me when players are waiting at a table|جب کھلاڑی میز پر انتظار کر رہے ہوں تو مجھے بتائیں
{n} offers you the last card.|{n} آپ کو آخری پتا دے رہے ہیں۔
If you take it, {n} is safe.|آپ لے لیں تو {n} بچ گئے۔
You see the card only after taking it.|پتا لینے کے بعد ہی نظر آئے گا۔
Take the card|پتا لے لیں
No, refuse|نہیں، منع کریں
You offered your last card to {n}.|آپ نے اپنا آخری پتا {n} کو پیش کیا۔
{n} offers the last card to {n2}.|{n} اپنا آخری پتا {n2} کو دے رہے ہیں۔
Offer my last card to {n}|اپنا آخری پتا {n} کو دیں
{n} took the last card of {n2}.|{n} نے {n2} کا آخری پتا لے لیا۔
{n} refused the last card of {n2}.|{n} نے {n2} کا آخری پتا لینے سے منع کیا۔
{n} took your last card.|{n} نے آپ کا آخری پتا لے لیا۔
{n} refused your last card.|{n} نے آپ کا آخری پتا لینے سے منع کیا۔
Together on this phone|اسی فون پر مل کر
Change table design|میز کا ڈیزائن بدلیں
I am|میں ہوں
Man|مرد
Woman|عورت
Rather not say|بتانا نہیں چاہتے
Choose Man, Woman or Rather not say.|مرد، عورت یا بتانا نہیں چاہتے میں سے ایک چنیں۔
Who sits on your chair?|آپ کی کرسی پر کون بیٹھے؟
Players now sit on royal chairs around the table. Choose who the others see on yours. You can change it later under Change.|اب کھلاڑی میز کے گرد شاہی کرسیوں پر بیٹھتے ہیں۔ چنیں کہ دوسروں کو آپ کی کرسی پر کون نظر آئے۔ بعد میں "بدلیں" پر ٹیپ کر کے اسے تبدیل کر سکتے ہیں۔
Change table and card design|میز اور پتوں کا ڈیزائن بدلیں
Card design|پتوں کا ڈیزائن
Classic|سادہ
Golden|سنہری
Garden|پھولوں والے
Blue tile|نیلی ٹائل
Old paper|پرانا کاغذ
Table design|میز کا ڈیزائن
Tap a design.|کسی ڈیزائن پر ٹیپ کریں۔
Tap a design. It changes for everyone at the table.|کسی ڈیزائن پر ٹیپ کریں۔ یہ میز پر سب کے لیے بدل جائے گا۔
Brown wood|بھوری لکڑی
Green felt|سبز کپڑا
Royal blue|شاہی نیلا
White marble|سفید سنگ مرمر
Truck art|ٹرک آرٹ
Ajrak|اجرک
Multani tiles|ملتانی ٹائلیں
Red carpet|سرخ قالین
Play together on this phone|اسی فون پر مل کر کھیلیں
Everyone plays on this one phone and passes it around.|سب اسی ایک فون پر کھیلتے ہیں اور باری باری فون لیتے ہیں۔
In card games each player sees only their own cards.|تاش کی گیمز میں ہر کھلاڑی صرف اپنے پتے دیکھتا ہے۔
Type the name of each player.|ہر کھلاڑی کا نام لکھیں۔
An empty seat is played by a bot.|خالی سیٹ پر بوٹ کھیلتا ہے۔
Type at least two names.|کم از کم دو نام لکھیں۔
Two players have the same name.|دو کھلاڑیوں کا نام ایک جیسا ہے۔
Change one.|ایک بدل لیں۔
Name for seat {d}|سیٹ {d} کا نام
Seat {d}, team {t}|سیٹ {d}، ٹیم {t}
Bot|بوٹ
Give the phone to {n}|فون {n} کو دیں
{n}, tap to see your cards|{n}، اپنے پتے دیکھنے کے لیے ٹیپ کریں
Say Last card, or give the phone on.|آخری پتا بولیں، یا فون آگے دیں۔
Play alone against bots|بوٹس کے ساتھ اکیلے کھیلیں
Play alone against the computer|بوٹس کے ساتھ اکیلے کھیلیں
Show on main page|مین پیج پر دکھائیں
Invite on WhatsApp|واٹس ایپ پر بلائیں
Copy link|لنک کاپی کریں
Link copied|لنک کاپی ہو گیا
Copy invite link|دعوت کا لنک کاپی کریں
Setting up the table|میز لگ رہی ہے
The table is not connected|میز سے رابطہ نہیں ہے
Not connected yet.|ابھی رابطہ نہیں ہوا۔
Leave seat|سیٹ چھوڑیں
Give seat to a bot|سیٹ بوٹ کو دیں
Leave table|میز چھوڑیں
Leaving the table|میز چھوڑ رہے ہیں
Play again|دوبارہ کھیلیں
Seat {d}|سیٹ {d}
Sit here|یہاں بیٹھیں
Empty|خالی
Ready|تیار
Bot playing|بوٹ کھیل رہا ہے
{d}. {n}, team {t}|{d}۔ {n}، {t} ٹیم
{d}. {n}|{d}۔ {n}
Team {t}|{t} ٹیم
Deals next|اگلی بانٹ
Starts next|اگلی گیم شروع
Safe|بچ گئے
Dealer|بانٹنے والے
Passed|پاس
Chose rung|رنگ بولا
Caller, {d}|رنگ والے، {d}
Caller, {d} cards|رنگ والے، {d} پتے
Caller, {d} sars|رنگ والے، {d} سر
Caller, {d} sar|رنگ والے، {d} سر
{d} cards|{d} پتے
{d} card|{d} پتا
{d} sars|{d} سر
{d} sar|{d} سر
{d}/4 home|{d}/4 گھر میں
Cross|کراس
Circle|گول
White|سفید
Black|کالا
No cards!|پتے ختم!
Picks up|پتے اٹھائے
Double!|ڈبل!
7 sars!|7 سر!
6 sars!|6 سر!
You raise!|آپ کا چیلنج!
{n} raises!|{n} کا چیلنج!
Challenge: {d} sars for {d2} points|چیلنج: {d} سر، {d2} پوائنٹ
Tap again: {d} sars for {d2} points|دوبارہ دبائیں: {d} سر، {d2} پوائنٹ
{n} raised: {d} sars to win, the others need {d2}, for {d3} points.|{n} نے چیلنج دیا: جیت کے لیے {d} سر، دوسروں کو {d2}، راؤنڈ {d3} پوائنٹ کا۔
Bital {d}|بیتال {d}
Gold|گولڈ
Blue|بلیو
{d} losing points|ہار کے {d} پوائنٹ
{d} of {d2} sars|{d2} میں سے {d} سر
{d} rounds won|{d} راؤنڈ جیتے
Rung is {s}|رنگ {s} ہے
Suit is now {s}|اب نشان {s} ہے
Team {t} has {d} sars|{t} ٹیم کے {d} سر
{d} sars in the middle|بیچ میں {d} سر
{d} sars collected|{d} سر اٹھائے
{d} cards thrown away|{d} پتے پھینکے گئے
{d} cards in the deck|گڈی میں {d} پتے
{d} cards in the pile|ڈھیری میں {d} پتے
Ugly bital mask|بیتال کا بدصورت ماسک
Type your name first, then choose a seat.|پہلے اپنا نام لکھیں، پھر سیٹ چنیں۔
Someone just took that seat. Choose another.|وہ سیٹ ابھی کسی نے لے لی۔ دوسری چنیں۔
That did not go through. Check your connection and try again.|بات نہیں بنی۔ اپنا انٹرنیٹ دیکھ کر دوبارہ کوشش کریں۔
Connection lost. Trying to reconnect.|رابطہ ٹوٹ گیا۔ دوبارہ جوڑ رہے ہیں۔
The online table can't be reached yet. Check your internet. It will keep trying, and you can play alone meanwhile.|آن لائن میز تک ابھی رابطہ نہیں ہوا۔ اپنا انٹرنیٹ دیکھیں۔ کوشش جاری رہے گی، تب تک آپ اکیلے کھیل سکتے ہیں۔
Online play needs a web address that starts with https. You can still play alone.|آن لائن کھیلنے کے لیے https والا پتہ چاہیے۔ آپ اکیلے کھیل سکتے ہیں۔
The online table could not start in this browser. You can still play alone.|اس براؤزر میں آن لائن میز نہیں کھل سکی۔ آپ اکیلے کھیل سکتے ہیں۔
Tap the screen once to hear the others.|دوسروں کی آواز سننے کے لیے سکرین کو ایک بار چھوئیں۔
Voice can't reach {n} on this network.|اس نیٹ ورک پر {n} تک آواز نہیں پہنچ رہی۔
Voice can't reach one player on this network.|اس نیٹ ورک پر ایک کھلاڑی تک آواز نہیں پہنچ رہی۔
Try Wi-Fi, or a different network.|وائی فائی یا کوئی اور نیٹ ورک آزمائیں۔
Hidden table: only people with the link or code, and the owner of Online Baithak, can see it.|چھپی میز: اسے صرف لنک یا کوڈ والے لوگ اور آن لائن بیٹھک کا مالک دیکھ سکتے ہیں۔
Empty seats are played by bots.|خالی سیٹوں پر بوٹ کھیلتے ہیں۔
All six seats are taken|چھ کی چھ سیٹیں بھر گئی ہیں
All seats are taken|ساری سیٹیں بھر گئی ہیں
Choose a seat|سیٹ چنیں
You are in. Deal when everyone has sat down.|آپ بیٹھ گئے۔ سب بیٹھ جائیں تو پتے بانٹیں۔
You are in. Start when everyone has sat down.|آپ بیٹھ گئے۔ سب بیٹھ جائیں تو شروع کریں۔
Deal the cards|پتے بانٹیں
Start the game|گیم شروع کریں
Deal the next round|اگلا راؤنڈ بانٹیں
You are watching. Type your name and tap a bot's seat to join in.|آپ دیکھ رہے ہیں۔ کھیلنے کے لیے اپنا نام لکھیں اور کسی بوٹ کی سیٹ دبائیں۔
All seats are taken. You can watch, and tap Voice to talk.|ساری سیٹیں بھر گئی ہیں۔ آپ دیکھ سکتے ہیں، اور بات کرنے کے لیے "وائس" دبائیں۔
All six seats are taken. You can watch, and tap Voice to talk.|چھ کی چھ سیٹیں بھر گئی ہیں۔ آپ دیکھ سکتے ہیں، اور بات کرنے کے لیے "وائس" دبائیں۔
The bot is playing for you. Tap anywhere to take over again.|آپ کی جگہ بوٹ کھیل رہا ہے۔ خود کھیلنے کے لیے کہیں بھی دبائیں۔
Voice|وائس
Mic on|مائیک آن
Muted|مائیک بند
No mic|مائیک نہیں
Your microphone: taken by a call or another app. It comes back by itself when it is free.|آپ کا مائیک: کسی کال یا دوسری ایپ کے پاس ہے۔ خالی ہوتے ہی خود واپس آ جائے گا۔
The microphone is not allowed. In your phone settings open Apps, Online Baithak, Permissions, allow Microphone, then tap Voice again.|مائیک کی اجازت نہیں ہے۔ فون کی سیٹنگ میں Apps، پھر Online Baithak، پھر Permissions کھولیں، Microphone کی اجازت دیں، پھر "وائس" دوبارہ دبائیں۔
Leave?|چھوڑیں؟
Leave|چھوڑیں
Voice moved to your other screen, where you joined last.|آپ کی وائس دوسری سکرین پر چلی گئی، جہاں آپ بعد میں آئے۔
Leave voice chat|وائس چیٹ چھوڑیں
Join voice chat|وائس چیٹ میں آئیں
Mute your microphone|اپنا مائیک بند کریں
Unmute your microphone|اپنا مائیک کھولیں
In voice chat|وائس چیٹ میں
Connecting to voice|وائس جڑ رہی ہے
Watching, in voice: {x}|دیکھ رہے ہیں اور وائس میں ہیں: {x}
Your browser blocked the microphone. Allow it for this page in your browser settings, then tap Voice again.|آپ کے براؤزر نے مائیک روک دیا ہے۔ براؤزر کی سیٹنگ میں اس پیج کو اجازت دیں، پھر "وائس" دوبارہ دبائیں۔
Voice does not work in this browser. Open the link in Chrome or Safari.|اس براؤزر میں وائس نہیں چلتی۔ لنک کو Chrome یا Safari میں کھولیں۔
The microphone could not be started. Another app may be using it.|مائیک شروع نہیں ہو سکا۔ شاید کوئی اور ایپ اسے استعمال کر رہی ہے۔
Join the online table first.|پہلے آن لائن میز پر آئیں۔
You are not in voice. Close this menu and tap Voice.|آپ وائس میں نہیں ہیں۔ یہ مینو بند کر کے "وائس" دبائیں۔
Your microphone: muted|آپ کا مائیک: بند
Your microphone: on, waiting for someone to join|آپ کا مائیک: آن، کسی کے آنے کا انتظار ہے
Your microphone: working, it hears you|آپ کا مائیک: ٹھیک ہے، آپ کی آواز آ رہی ہے
Your microphone: on, but silent. Say something.|آپ کا مائیک: آن ہے مگر آواز نہیں آ رہی۔ کچھ بولیں۔
No one else is in voice yet. Each player must tap Voice.|ابھی وائس میں کوئی اور نہیں۔ ہر کھلاڑی کو "وائس" دبانا ہوگا۔
Your turn.|آپ کی باری۔
Your turn|آپ کی باری
Waiting for {n}|{n} کا انتظار ہے
You are dealing the cards|آپ پتے بانٹ رہے ہیں
{n} is dealing the cards|{n} پتے بانٹ رہے ہیں
The first Jack will deal|جسے پہلا غلام ملے گا وہ بانٹے گا
You have the first Jack and deal!|پہلا غلام آپ کو ملا، آپ بانٹیں گے!
{n} has the first Jack and deals!|پہلا غلام {n} کو ملا، وہی بانٹیں گے!
{n} got the first Jack and dealt.|پہلا غلام {n} کو ملا، پتے انہوں نے بانٹے۔
Choose from your first five cards.|اپنے پہلے پانچ پتوں میں سے چنیں۔
Choose the rung|رنگ بولیں
Choose the rung, or pass|رنگ بولیں، یا پاس کریں
Everyone passed.|سب نے پاس کر دیا۔
You must choose the rung.|آپ کو رنگ بولنا ہی ہے۔
{n} is choosing the rung|{n} رنگ سوچ رہے ہیں
You see your first five cards. The rest come after you choose.|یہ آپ کے پہلے پانچ پتے ہیں۔ باقی رنگ بولنے کے بعد ملیں گے۔
The two of {s} is out this round.|اس راؤنڈ میں {s} کی دُکّی باہر ہے۔
{n} chose {s}. Challenge with 7 sars?|{n} نے {s} بولا۔ 7 سر کا چیلنج دیں گے؟
{n} can challenge with 7 sars|{n} 7 سر کا چیلنج دے سکتے ہیں
To challenge, tap your own rung.|چیلنج کے لیے اپنا رنگ دبائیں۔
You need 7 sars, they need 2, for 7 points.|آپ کو 7 سر چاہئیں، ان کو 2، اور راؤنڈ 7 پوائنٹ کا ہے۔
{n} chose {s} for 6 sars.|{n} نے 6 سر کے لیے {s} بولا۔
Last to choose: 5 sars to win, others need 4, for 10 points.|آپ آخری ہیں: جیت کے لیے 5 سر، دوسروں کو 4، راؤنڈ 10 پوائنٹ کا۔
Pass|پاس
Yes, 7 sars|ہاں، 7 سر
No, go back|نہیں، واپس
Challenge with 7 sars?|7 سر کا چیلنج دیں گے؟
Your rung: {s}.|آپ کا رنگ: {s}۔
Your team must win 7 of the 9 sars.|آپ کی ٹیم کو 9 میں سے 7 سر جیتنے ہوں گے۔
Are you sure?|کیا آپ کو یقین ہے؟
7 sars, {s}|7 سر، {s}
You won the sar.|سر آپ نے جیتا۔
Follow {s}.|{s} کا پتا دیں۔
You have no {s}, so play any card.|آپ کے پاس {s} نہیں، کوئی بھی پتا دیں۔
Lead any card.|کوئی بھی پتا چلیں۔
Lead any card except rung.|رنگ کے سوا کوئی بھی پتا چلیں۔
You only have rung, so lead one.|آپ کے پاس صرف رنگ ہے، وہی چلیں۔
{n} won the sar and leads next|{n} نے سر جیتا، اگلا پتا وہی چلیں گے
{n} won the sar|{n} نے سر جیتا
You collect {d} sars.|آپ نے {d} سر اٹھائے۔
You collect {d} sar.|آپ نے {d} سر اٹھایا۔
{n} collects {d} sars|{n} نے {d} سر اٹھائے
{n} collects {d} sar|{n} نے {d} سر اٹھایا
You collect {d} sars|آپ نے {d} سر اٹھائے
You collect {d} sar|آپ نے {d} سر اٹھایا
Last sar: the winner collects {d}.|آخری سر: جیتنے والا {d} سر اٹھائے گا۔
Win two sars in a row to collect, from sar {d}.|سر نمبر {d} سے، لگاتار دو سر جیت کر اٹھا سکتے ہیں۔
Win two sars in a row to collect.|لگاتار دو سر جیتیں تو سر اٹھا سکتے ہیں۔
Win this sar too, without an Ace or a rung card, and you collect {d}.|یہ سر بھی اِکّے یا رنگ کے بغیر جیتیں تو {d} سر آپ کے۔
If {n} wins this sar too, without an Ace or a rung card, they collect {d}.|اگر {n} یہ سر بھی اِکّے یا رنگ کے بغیر جیت گئے تو {d} سر ان کے۔
Like Rung, but a rung card cannot pick up the sars|رنگ جیسا، مگر رنگ کے پتے سے سر نہیں اٹھتے
Win this sar too, without an Ace, and you collect {d}.|یہ سر بھی اِکّے کے بغیر جیتیں تو {d} سر آپ کے۔
If {n} wins this sar too, without an Ace, they collect {d}.|اگر {n} یہ سر بھی اِکّے کے بغیر جیت گئے تو {d} سر ان کے۔
Your Ace counts as a two now.|اب آپ کا اِکّا دُکّی کے برابر ہے۔
Challenge for double points|ڈبل پوائنٹ کا چیلنج دیں
Tap again to challenge for {d}|{d} پوائنٹ کے چیلنج کے لیے دوبارہ دبائیں
{n} challenged you for double. Do you accept?|{n} نے آپ کو ڈبل کا چیلنج دیا ہے۔ منظور ہے؟
{n} challenged for double.|{n} نے ڈبل کا چیلنج دیا ہے۔
{n} must accept or reject.|{n} کو منظور یا انکار کرنا ہے۔
Accept: the round is worth {d}. Reject: team {t} wins the round, worth {d2}.|منظور: راؤنڈ {d} پوائنٹ کا۔ انکار: {t} ٹیم {d2} پوائنٹ کا راؤنڈ جیت جائے گی۔
Accept|منظور ہے
Reject|انکار
Challenge accepted: this round is worth {d} points.|چیلنج منظور: یہ راؤنڈ {d} پوائنٹ کا ہے۔
You challenge!|آپ کا چیلنج!
{n} challenges!|{n} کا چیلنج!
{n} deals next, and the score starts again from 0.|اگلی بار {n} بانٹیں گے، اور اسکور پھر 0 سے شروع ہوگا۔
You deal next, and the score starts again from 0.|اگلی بار آپ بانٹیں گے، اور اسکور پھر 0 سے شروع ہوگا۔
Bital for team {t}!|{t} ٹیم پر بیتال!
They reached {d}.|ان کے {d} پوائنٹ ہو گئے۔
Team {t} wins the round, worth {d}|{t} ٹیم نے {d} پوائنٹ کا راؤنڈ جیتا
You want {d} sars for {d2} points.|آپ {d} سر، {d2} پوائنٹ کا چیلنج دے رہے ہیں۔
{n} wants {d} sars for {d2} points.|{n} کا چیلنج: {d} سر، {d2} پوائنٹ۔
Do you accept?|منظور ہے؟
Team {t} must accept or reject.|{t} ٹیم کو منظور یا انکار کرنا ہے۔
Accept: team {t} needs {d} sars to stop it. Reject: team {t2} wins the round, worth {d2}.|منظور: روکنے کے لیے {t} ٹیم کو {d} سر چاہییں۔ انکار: {t2} ٹیم {d2} پوائنٹ کا راؤنڈ جیت جائے گی۔
Accepted.|منظور۔
{d} points: {d2} taken off {t}, {d3} added to {t2}.|{d} پوائنٹ: {t} سے {d2} کم، {t2} میں {d3} جمع۔
{d} points added to {t}.|{t} میں {d} پوائنٹ جمع۔
{n} rejected the challenge.|{n} نے چیلنج سے انکار کر دیا۔
Losing points: Gold {d}, Blue {d2}.|ہار کے پوائنٹ: گولڈ {d}، بلیو {d2}۔
You deal next.|اگلی بار آپ بانٹیں گے۔
{n} deals next.|اگلی بار {n} بانٹیں گے۔
You start the next game.|اگلی گیم آپ شروع کریں گے۔
{n} starts the next game.|اگلی گیم {n} شروع کریں گے۔
You got the bital!|بیتال آپ پر!
{n} got the bital!|{n} پر بیتال!
You, caller, {d}|آپ، رنگ والے، {d}
You, caller, {d} cards|آپ، رنگ والے، {d} پتے
You, caller, {d} sars|آپ، رنگ والے، {d} سر
You, caller, {d} sar|آپ، رنگ والے، {d} سر
You, {n}, {n2}|آپ، {n}، {n2}
{n}, You, {n2}|{n}، آپ، {n2}
{n}, {n2}, You|{n}، {n2}، آپ
Your team wins!|آپ کی ٹیم جیت گئی!
Team {t} wins!|{t} ٹیم جیت گئی!
The deal moves!|بانٹنے کی باری بدل گئی!
You deal next|اگلی بار آپ بانٹیں گے
{n} of team {t} deals next|اگلی بار {t} ٹیم کے {n} بانٹیں گے
GC to Team {t}!|{t} ٹیم پر جی سی!
Team {t} took all 13 sars|{t} ٹیم نے پورے 13 سر لیے
Team {t} wins the round, {x}|{t} ٹیم نے راؤنڈ جیتا، {x}
Level. Nobody wins this round.|برابر۔ یہ راؤنڈ کوئی نہیں جیتا۔
Level!|برابر!
A draw!|برابر!
Nobody wins this game|یہ گیم کوئی نہیں جیتا
Nobody wins this round|یہ راؤنڈ کوئی نہیں جیتا
Your pair wins!|آپ کی جوڑی جیت گئی!
{n} and {n2} win!|{n} اور {n2} جیت گئے!
You win!|آپ جیت گئے!
{n} wins!|{n} جیت گئے!
You win.|آپ جیت گئے۔
{n} wins.|{n} جیت گئے۔
You win the round|آپ نے راؤنڈ جیتا
{n} wins the round|{n} نے راؤنڈ جیتا
Checkmate|شہ مات
On time|وقت پر
By resignation|ہار مان لی گئی
A big win!|بڑی جیت!
Well played|خوب کھیلے
All cards gone|سارے پتے ختم
Everyone is safe!|سب بچ گئے!
You are the last one holding cards|آخر میں پتے آپ کے ہاتھ میں رہ گئے
{n} is the last one holding cards|آخر میں پتے {n} کے ہاتھ میں رہ گئے
You lost!|آپ ہار گئے!
{n} lost!|{n} ہار گئے!
You picked up the cards.|پتے آپ نے اٹھائے۔
No {s}: throw a thulla!|{s} نہیں ہے: ٹھلا ماریں!
Start with the Ace of spades.|حکم کے اِکّے سے شروع کریں۔
{n} threw a thulla.|{n} نے ٹھلا مارا۔
You pick up.|پتے آپ اٹھائیں گے۔
{n} picks up.|پتے {n} اٹھائیں گے۔
You are safe. Watch who is left with the cards.|آپ بچ گئے۔ دیکھیں پتے کس کے ہاتھ میں رہ جاتے ہیں۔
What do you say they are?|یہ کیا پتے ہیں؟ آپ کیا بولیں گے؟
You start.|آپ شروع کریں۔
Tap your last card.|اپنا آخری پتا دبائیں۔
Choose at least one more card.|کم از کم ایک پتا اور چنیں۔
Choose two to four cards.|دو سے چار پتے چنیں۔
Say {r}|بولیں: {r}
Say {k}, or pass.|{k} بولیں، یا پاس کریں۔
{n} has no cards left! Call, or they win.|{n} کے پتے ختم! بلف پکڑیں، ورنہ وہ جیت جائیں گے۔
Choose one more|ایک اور چنیں
Choose cards|پتے چنیں
Call bluff!|بلف پکڑیں!
It can be the truth or a lie.|سچ بھی ہو سکتا ہے، جھوٹ بھی۔
It was true!|سچ تھا!
It was a bluff!|بلف تھا!
{n} called {n2} on {r}|{n} نے {n2} کے {r} پر بلف پکڑا
You pick up {d} cards|آپ {d} پتے اٹھائیں گے
{n} picks up {d} cards|{n} {d} پتے اٹھائیں گے
You pick up {d} card|آپ {d} پتا اٹھائیں گے
{n} picks up {d} card|{n} {d} پتا اٹھائیں گے
You say|آپ نے کہا
{n} says|{n} نے کہا
New pile|نئی ڈھیری
Last card!|لاسٹ کارڈ!
{n} forgot to say Last card, {d} cards more!|{n} لاسٹ کارڈ کہنا بھول گئے، {d} پتے اور!
{n} forgot to say Last card, {d} card more!|{n} لاسٹ کارڈ کہنا بھول گئے، {d} پتا اور!
{n} picked up {d}.|{n} نے {d} پتے اٹھائے۔
{n} took a card.|{n} نے ایک پتا اٹھایا۔
{n} chose {s}.|{n} نے {s} چنا۔
{n} passed.|{n} نے پاس کیا۔
{n} said Last card!|{n} نے کہا: لاسٹ کارڈ!
Which suit do you choose?|کون سا نشان چنیں گے؟
Play a two, or pick up {d}.|دُکّی چلیں، یا {d} پتے اٹھائیں۔
Pick up {d} cards.|{d} پتے اٹھائیں۔
Pick up {d}|{d} پتے اٹھائیں
Pick up|اٹھانے ہیں
Play a card that fits, or pass.|جو پتا لگ سکے وہ چلیں، یا پاس کریں۔
An eight! Play again.|اَٹھا! دوبارہ چلیں۔
Play {s} or a {k}.|{s} یا {k} چلیں۔
Play {s}.|{s} چلیں۔
Nothing fits.|کوئی پتا نہیں لگتا۔
Take a card.|ایک پتا اٹھائیں۔
Take a card|پتا اٹھائیں
You took {d} cards.|آپ نے {d} پتے اٹھائے۔
You took {d} card.|آپ نے {d} پتا اٹھایا۔
Your turn. Tap an empty square.|آپ کی باری۔ کوئی خالی خانہ دبائیں۔
Square {d}, empty|خانہ {d}، خالی
Square {d}, cross|خانہ {d}، کراس
Square {d}, circle|خانہ {d}، گول
Choose your colour|اپنا رنگ چنیں
One dice|ایک دانہ
Two dice|دو دانے
Everyone alone|سب اکیلے
In pairs, across|جوڑیاں، آمنے سامنے
Dice|دانہ
Dice shows {d}|دانے پر {d}
Use {d}|{d} چلیں
Teams|ٹیمیں
Timer|ٹائمر
Ludo board|لڈو کا بورڈ
Move piece {d}|گوٹی {d} چلیں
KILLER|کِلر
HELPING|مددگار
HAND|​
You missed a kill, so your piece goes back.|آپ نے مارنے کا موقع چھوڑا، اس لیے آپ کی گوٹی واپس جاتی ہے۔
{n} missed a kill, so that piece goes back.|{n} نے مارنے کا موقع چھوڑا، اس لیے وہ گوٹی واپس جاتی ہے۔
Three sixes!|تین چھکے!
You lose the turn.|آپ کی باری گئی۔
{n} loses the turn.|{n} کی باری گئی۔
A six!|چھکا!
You are now the helping hand for {n}.|اب آپ {n} کے مددگار ہیں۔
{n} is now the helping hand for {n2}.|اب {n} {n2} کے مددگار ہیں۔
{n} rolled {m}, no move.|{n} کے {m} آئے، کوئی چال نہیں۔
{n} rolled {d}, no move.|{n} کا {d} آیا، کوئی چال نہیں۔
{n} rolled {m}|{n} کے {m} آئے
{n} rolled {m}.|{n} کے {m} آئے۔
{n} rolled {m}, but only {d} steps are left.|{n} کے {m} آئے، مگر صرف {d} قدم باقی ہیں۔
{n} rolled {m}, but only 1 step is left.|{n} کے {m} آئے، مگر صرف 1 قدم باقی ہے۔
No move.|کوئی چال نہیں۔
Two sixes!|دو چھکے!
Four sixes!|چار چھکے!
Six sixes!|چھ چھکے!
Eight sixes!|آٹھ چھکے!
{d} sixes!|{d} چھکے!
Roll again, then use all the numbers.|دوبارہ پھینکیں، پھر سارے نمبر چلیں۔
Tap another dice to use it first.|کوئی اور دانہ پہلے چلنا ہو تو اسے دبائیں۔
{n} rolled {d}|{n} کا {d} آیا
Kill a piece to open your lane.|اپنی لائن کھولنے کے لیے ایک گوٹی ماریں۔
You sent one back!|آپ نے ایک گوٹی واپس بھیج دی!
You sent {d} back!|آپ نے {d} گوٹیاں واپس بھیج دیں!
Roll again.|دوبارہ پھینکیں۔
Roll again!|دوبارہ پھینکیں!
Roll a six to help {n}.|{n} کی مدد کے لیے چھکا لائیں۔
All in your home line: roll one dice.|سب گوٹیاں گھر والی لائن میں ہیں: ایک دانہ پھینکیں۔
Roll the dice.|دانہ پھینکیں۔
Roll|پھینکیں
Tap a piece to move {d}.|{d} چلنے کے لیے گوٹی دبائیں۔
Tap one of {n}'s pieces to move {d}.|{d} چلنے کے لیے {n} کی کوئی گوٹی دبائیں۔
Tap the other dice to use it first.|دوسرا دانہ پہلے چلنا ہو تو اسے دبائیں۔
Nobody killed and nobody can move.|کسی نے نہیں مارا اور کوئی چل نہیں سکتا۔
You have all four pieces home!|آپ کی چاروں گوٹیاں گھر پہنچ گئیں!
{n} has all four pieces home!|{n} کی چاروں گوٹیاں گھر پہنچ گئیں!
Big loss for {l}: not one kill!|{l} کی بڑی ہار: ایک گوٹی بھی نہیں ماری!
No timer|ٹائمر نہیں
10 minute game|10 منٹ کی گیم
Choose what the pawn becomes|پیادہ کیا بنے گا؟
{n} offers a draw|{n} برابری کی پیشکش کر رہے ہیں
Accept draw|برابری منظور
Play on|کھیل جاری رکھیں
Offer draw|برابری کی پیشکش
Draw offered|برابری کی پیشکش کر دی
Resign|ہار مان لیں
Tap again to resign|ہار ماننے کے لیے دوبارہ دبائیں
Check!|شہ!
Games|گیم
Player|کھلاڑی
You|آپ
Last sar|پچھلا سر
Baithak score|بیٹھک کا اسکور
Wins in all the games you played together, at every table.|آپ نے ہر میز پر جتنے گیم ساتھ کھیلے، ان سب کی جیتیں۔
It starts again after 5 hours without a game.|5 گھنٹے کوئی گیم نہ ہو تو اسکور نئے سرے سے شروع ہوتا ہے۔
No games yet.|ابھی کوئی گیم نہیں ہوا۔
When two or more people finish a game together, their wins are added up here, whatever the game.|جب دو یا زیادہ لوگ مل کر کوئی بھی گیم ختم کریں، تو ان کی جیتیں یہاں جمع ہوتی ہیں۔
Start from zero|صفر سے شروع کریں
Tap again to start from zero|صفر سے شروع کرنے کے لیے دوبارہ دبائیں
Use a marked piece.|نشان والا مہرہ چلیں۔
Save your king.|اپنا بادشاہ بچائیں۔
Tap where it goes|جہاں جانا ہے وہ خانہ دبائیں
Checkmate!|شہ مات!
{n} ran out of time.|{n} کا وقت ختم ہو گیا۔
{n} resigned.|{n} نے ہار مان لی۔
Stalemate.|کوئی چال باقی نہیں۔
A draw.|برابر۔
Not enough pieces left.|جیتنے کے لیے مہرے کافی نہیں۔
Time is up, but only a king is left on the other side.|وقت ختم، مگر دوسری طرف صرف بادشاہ بچا ہے۔
Same position three times.|ایک ہی صورت تین بار بنی۔
Fifty moves without progress.|پچاس چالوں سے کوئی مہرہ نہیں مرا۔
A draw, by agreement.|دونوں کی مرضی سے برابر۔
pawn|پیادہ
knight|گھوڑا
bishop|فیلہ
rook|رخ
queen|وزیر
king|بادشاہ
Rona nahin!|رونا نہیں!
Agli baar sahi!|اگلی بار سہی!
Seekh ke aao!|سیکھ کے آؤ!
Chai pilao ab!|چائے پلاؤ اب!
Itna kareeb!|اتنا قریب!
Challenge se dar gaye!|چیلنج سے ڈر گئے!
Double se dar gaye!|ڈبل سے ڈر گئے!
Yeh tha challenge?|یہ تھا چیلنج؟
GC! Ek sar bhi nahin!|جی سی! ایک سر بھی نہیں!
Kot! Ek sar bhi nahin!|کوٹ! ایک سر بھی نہیں!
Ek sar bhi nahin!|ایک سر بھی نہیں!
Apne hi rung mein haar!|اپنے ہی رنگ میں ہار!
{d} patte! Dukaan kholo!|{d} پتے! دکان کھولو!
{d} patte reh gaye!|{d} پتے رہ گئے!
{d} patte uthao!|{d} پتے اٹھاؤ!
Kisi ne nahin maara!|کسی نے نہیں مارا!
Bari haar! Ek bhi maar nahin!|بڑی ہار! ایک بھی مار نہیں!
Ek goti bhi ghar nahin!|ایک گوٹی بھی گھر نہیں!
Bas ek goti reh gayi!|بس ایک گوٹی رہ گئی!
Koi nahin jeeta!|کوئی نہیں جیتا!
Barabar ki takkar!|برابر کی ٹکر!
Dekha hi nahin!|دیکھا ہی نہیں!
Waqt khatam!|وقت ختم!
Maidan chhod diya!|میدان چھوڑ دیا!
{d} chaalon mein khatam!|{d} چالوں میں ختم!
Badshah gaya!|بادشاہ گیا!
Killer ka tag gaya!|کِلر کا ٹیگ گیا!
{d} gotiyan gayin!|{d} گوٹیاں گئیں!
Ghar ke paas aa ke!|گھر کے پاس آ کے!
Goti gayi!|گوٹی گئی!
Killer ban gaya!|کِلر بن گیا!
Maarna bhool gaye!|مارنا بھول گئے!
Teen chhakke, baari gayi!|تین چھکے، باری گئی!
Madadgar ban gaya!|مددگار بن گیا!
Rani gayi!|رانی گئی!
Last card bolna bhool gaya!|لاسٹ کارڈ بولنا بھول گیا!
Galat pakra!|غلط پکڑا!
Jhoota pakra gaya!|جھوٹا پکڑا گیا!
Ikka kat gaya!|اِکّا کٹ گیا!
{d} sar le gaya!|{d} سر لے گیا!
{c}|{c}
{r}|{r}
spades|حکم
hearts|پان
clubs|چڑیا
diamonds|اینٹ
{q}, white {p}|{q}، سفید {p}
{q}, black {p}|{q}، کالا {p}
{n}: {c}, counts as a two|{n}: {c}، دُکّی کے برابر
{n}: {c}|{n}: {c}
If a player does nothing for 30 seconds on their turn, a bot plays for them until they come back and tap the screen. New players can take any bot's seat.|اگر کوئی کھلاڑی اپنی باری پر 30 سیکنڈ تک کچھ نہ کرے تو بوٹ اس کی جگہ کھیلتا ہے جب تک وہ واپس آ کر سکرین کو نہ چھوئے۔ نئے کھلاڑی کسی بھی بوٹ کی سیٹ لے سکتے ہیں۔
If a player does nothing for 1 minute on their turn, a bot plays for them until they come back and tap the screen. New players can take any bot's seat.|اگر کوئی کھلاڑی اپنی باری پر ایک منٹ تک کچھ نہ کرے تو بوٹ اس کی جگہ کھیلتا ہے جب تک وہ واپس آ کر سکرین کو نہ چھوئے۔ نئے کھلاڑی کسی بھی بوٹ کی سیٹ لے سکتے ہیں۔
If this table is not on the main page, only people with the link, and the owner of Online Baithak, can see it.|اگر یہ میز مین پیج پر نہیں ہے تو اسے صرف وہی لوگ دیکھ سکتے ہیں جن کے پاس لنک ہے، اور آن لائن بیٹھک کا مالک۔`;
const SU={spades:'حکم',hearts:'پان',clubs:'چڑیا',diamonds:'اینٹ'},TM={Gold:'گولڈ',Blue:'بلیو'},GM={'6 Baaz':'چھ باز',Rung:'رنگ','Rung for 3':'رنگ (تین کھلاڑی)',Thulla:'ٹھلا',Bluff:'بلف','The Last Card':'دی لاسٹ کارڈ',Ludo:'لڈو','Tic Tac Toe':'ٹک ٹیک ٹو',Chess:'شطرنج','Call Break':'کال بریک',Mendikot:'مینڈی کوٹ',Seep:'سیپ','Satte pe Satta':'ستے پہ ستا',Rummy:'رمی','Badshah Wazeer Chor Sipahi':'بادشاہ وزیر چور سپاہی','Snakes and Ladders':'سانپ سیڑھی','Four in a Row':'چار کی لائن',Draughts:'ڈرافٹ','Barah Goti':'بارہ گوٹی',Carrom:'کیرم','Dakaiti':'ڈکیتی','Closed Rung':'بند رنگ',"Dr's Rung":'ڈاکٹر کا رنگ','Sona Chandi Heera Moti':'سونا چاندی ہیرا موتی'};
/* one card, several cards */
const RK={2:['دُکّی','دُکّیاں'],3:['تِکّی','تِکّیاں'],4:['چوکا','چوکے'],5:['پنجا','پنجے'],6:['چھکا','چھکے'],7:['ستّا','ستّے'],8:['اَٹھا','اَٹھے'],9:['نہلا','نہلے'],10:['دہلا','دہلے'],jack:['غلام','غلام'],queen:['بیگم','بیگمیں'],king:['بادشاہ','بادشاہ'],ace:['اِکّا','اِکّے']},CN={No:['کوئی نہیں',1],One:['ایک',0],Two:['دو',1],Three:['تین',1],Four:['چار',1]};
const HUE={Yellow:'پیلا',Green:'سبز',Red:'لال',Blue:'نیلا'};
const kind=(s,many)=>{s=s.toLowerCase();if(RK[s])return RK[s][many?1:0];const b=s.replace(/^6es$/,'6').replace(/s$/,'');return RK[b]?.[1]||s},rk='(?:10|[2-9]|[Jj]ack|[Qq]ueen|[Kk]ing|[Aa]ce)(?:e?s)?';
/* a player's own name stays as it is, kept apart so that it does not upset the order of the words */
const who=s=>/^you$/i.test(s)?'آپ':/^Bot \d$/.test(s)?'بوٹ '+s[4]:/^Player( \d)?$/.test(s)?'کھلاڑی'+s.slice(6):'\u2068'+s+'\u2069';
const MEN={pawn:'پیادہ',knight:'گھوڑا',bishop:'فیلہ',rook:'رخ',queen:'وزیر',king:'بادشاہ'};
const TYPE={z:['-?\\d+(?:\\.\\d)?',x=>x],y:['Team (?:Gold|Blue)|(?!Team ).{1,16}?',x=>/^Team /.test(x)?TM[x.slice(5)]+' ٹیم':who(x)],m:['\\d(?:, \\d)* and \\d',x=>x.replaceAll(', ','، ').replace(' and ',' اور ')],q:['[a-h][1-8]',x=>x],p:[Object.keys(MEN).join('|'),x=>MEN[x]],n:['.{1,16}?',who],d:['\\d+',x=>x],s:['spades|hearts|clubs|diamonds',x=>SU[x]],t:['Gold|Blue',x=>TM[x]],g:[Object.keys(GM).join('|'),x=>GM[x]],x:['.{1,120}?',x=>'\u2068'+x+'\u2069'],
 l:['.{1,60}?',x=>x.split(/, | and /).map(who).join('، ')],k:[rk,x=>kind(x,/s$/i.test(x))],r:['(?:No|One|Two|Three|Four) '+rk,x=>{const[a,b]=x.split(' ');return CN[a][0]+' '+kind(b,CN[a][1])}],c:['(?:10|[2-9]|Jack|Queen|King|Ace) of (?:spades|hearts|clubs|diamonds)',x=>{const[a,,b]=x.split(' ');const k=kind(a),f=/ی$|بیگم/.test(k);return SU[b]+(f?' کی ':' کا ')+k}]};
const exact=new Map(Object.entries(GM)),forms=[],q=s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&');
const add=(en,ur)=>{if(!en||!ur)return;if(!/\{\w\d?\}/.test(en)){exact.set(en,ur);memo.clear();return}const keys=[];let re='';for(const p of en.split(/(\{\w\d?\})/)){const m=/^\{((\w)\d?)\}$/.exec(p);if(m){keys.push([m[1],m[2]]);re+='('+TYPE[m[2]][0]+')'}else re+=q(p)}
 forms.push([new RegExp('^'+re+'$'),m=>ur.replace(/\{(\w\d?)\}/g,(_,k)=>{const i=keys.findIndex(x=>x[0]===k);return TYPE[keys[i][1]][1](m[i+1])})])};
const memo=new Map();
/* one phrase */
function phrase(s){if(exact.has(s))return exact.get(s);for(const[re,f]of forms){const m=re.exec(s);if(m)return f(m)}
 let m=/^You, (.+)$/.exec(s);if(m){const r=phrase(m[1][0].toUpperCase()+m[1].slice(1));return r&&'آپ، '+r}
 m=/^(.+), (won|lost) (\d+)$/.exec(s);if(m){const r=phrase(m[1]);return r&&r+(m[2]==='won'?'، جیتے ':'، ہارے ')+m[3]}
 return voiceRow(s)||people(s)}
/* names in a row: only when the game itself wrote some of them */
const people=s=>{const L=s.split(', ');return L.length>1&&L.length<7&&L.every(x=>x.length<=14)&&L.some(x=>/^(You|Bot \d)$/.test(x))?L.map(who).join('، '):null};
/* the voice check in the menu: "Name: how the connection is" */
const HOW={'connected, but this phone blocked the sound. Tap the table once.':'جڑ گئے، مگر اس فون نے آواز روک دی ہے۔ میز کو ایک بار چھوئیں۔','connected through the table, a little late':'میز کے ذریعے جڑ گئے، آواز ذرا دیر سے آئے گی','connected through the table, quiet now':'میز کے ذریعے جڑ گئے، ابھی خاموش ہیں','connected, muted':'جڑ گئے، مائیک بند ہے','connected, but no sound is arriving':'جڑ گئے، مگر آواز نہیں آ رہی','connected, you should hear them':'جڑ گئے، آپ کو آواز آنی چاہیے','connected, quiet now':'جڑ گئے، ابھی خاموش ہیں',connecting:'جڑ رہے ہیں'};
function voiceRow(s){const m=/^(.{1,16}?): (has an old version of the game\. Ask them to refresh the page\. For now: )?(connect.+|cannot connect.+)$/.exec(s);if(!m)return null;let r=m[3],end='';for(const[a,b]of[['. They can hear you.','۔ انہیں آپ کی آواز آ رہی ہے۔'],['. They cannot hear you yet.','۔ انہیں ابھی آپ کی آواز نہیں آ رہی۔']])if(r.endsWith(a)){r=r.slice(0,-a.length);end=b}
 const t=/^(.*), through (.{1,16})$/.exec(r);if(t){r=t[1];end='، '+who(t[2])+' کے ذریعے'+end}const f=/^cannot connect \(tried (\d+) times?\)\. Try Wi-Fi\.$/.exec(r),u=f?`نہیں جڑ سکے (${f[1]} بار کوشش کی)۔ وائی فائی آزمائیں۔`:HOW[r];return u&&who(m[1])+': '+(m[2]?'ان کے پاس گیم کا پرانا ورژن ہے۔ انہیں پیج تازہ کرنے کو کہیں۔ فی الحال: ':'')+u+end}
/* a line may hold several sentences, one after the other */
function line(s){const P=s.split(/(?<=[.!?]) /),go=i=>{if(i===P.length)return'';for(let k=i+1;k<=P.length;k++){const a=phrase(P.slice(i,k).join(' '));if(a==null)continue;const b=go(k);if(b!=null)return b?a+' '+b:a}return null};return P.length>9?phrase(s):go(0)}
function say(raw){const s=raw.replace(/\s+/g,' ').trim();if(!/[A-Za-z]{2}/.test(s))return null;if(memo.has(s))return memo.get(s);let r=line(s);if(memo.size>3000)memo.clear();memo.set(s,r);if(r==null&&window.LMISS)window.LMISS.add(s);return r}
for(const l of TEXT.trim().split('\n')){const i=l.indexOf('|');add(l.slice(0,i),l.slice(i+1))}

let now='en';try{if(JSON.parse(localStorage.getItem('baaz-lang'))==='ur')now='ur'}catch{}
/* names typed by people, and parts that look after their own language, are left alone */
const RAW='script,style,.pic,#hello,#holder,.who b,.rulesbox,[data-lang],.card,.own',was=new WeakMap(),ATT=['aria-label','placeholder'];
function text(n){const p=n.parentElement;if(!p||!n.data.trim())return;const o=was.get(n);if(o&&o.ur===n.data)return;if(p.closest(RAW))return;let r;const s=n.data.trim();
 if(p.matches('.house>small,.sheet td:first-child,[data-cv^=chor]'))r=/^(You|Bot \d|Player \d)$/.test(s)?who(s):/^Team (Gold|Blue)$/.test(s)?say(s):people(s);else if(p.matches('.seat>b'))r=/^(You|Bot \d|Player \d)$/.test(s)?who(s):/^(Sit here|Seat \d)$/.test(s)?say(s):null;else r=p.matches('.hue')&&HUE[s]||say(s);
 if(r==null){was.delete(n);return}const u=(/^\s/.test(n.data)?' ':'')+r+(/\s$/.test(n.data)?' ':'');was.set(n,{en:n.data,ur:u});n.data=u}
function attr(e){for(const a of ATT){const v=e.getAttribute(a);if(!v||e.closest('.rulesbox'))continue;const o=was.get(e)||{};if(o[a]?.ur===v)continue;const r=say(v);if(r!=null){o[a]={en:v,ur:r};was.set(e,o);e.setAttribute(a,r)}}}
function each(root,t,e){if(root.nodeType===3)return t(root);if(root.nodeType!==1&&root.nodeType!==9)return;if(root.nodeType===1&&root.matches('['+ATT.join('],[')+']'))e(root);const w=document.createTreeWalker(root,4),L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(t);root.querySelectorAll('['+ATT.join('],[')+']').forEach(e)}
const seen=new MutationObserver(R=>{for(const r of R)if(r.type==='childList')r.addedNodes.forEach(n=>n.isConnected&&each(n,text,attr));else if(r.type==='characterData')text(r.target);else attr(r.target);paint()});
const watch=()=>seen.observe(document,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATT});
const paint=()=>document.querySelectorAll('[data-lang]').forEach(b=>{const on=String(b.dataset.lang===now);if(b.getAttribute('aria-pressed')!==on)b.setAttribute('aria-pressed',on)});
function set(l){if(l===now)return;now=l;try{localStorage.setItem('baaz-lang',JSON.stringify(l));localStorage.removeItem('baaz-rules-lang')}catch{}document.documentElement.lang=l;seen.disconnect();
 if(l==='ur'){each(document,text,attr);watch()}else each(document,n=>{const o=was.get(n);if(o&&o.ur===n.data)n.data=o.en;was.delete(n)},e=>{const o=was.get(e);if(o)for(const a of ATT)if(o[a]&&e.getAttribute(a)===o[a].ur)e.setAttribute(a,o[a].en);was.delete(e)});
 paint();dispatchEvent(new Event('langchange'))}
document.documentElement.lang=now;if(now==='ur')watch();document.addEventListener('DOMContentLoaded',paint);
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-lang]');if(b)set(b.dataset.lang)});
return{again:e=>{if(now==='ur'&&e)each(e,text,attr)},get ur(){return now==='ur'},add,say,set,game:g=>now==='ur'?GM[g]||g:g,/* the English of a line, whatever it shows now */en:e=>[...e.childNodes].map(n=>was.get(n)?.en??n.textContent).join('')}})();
