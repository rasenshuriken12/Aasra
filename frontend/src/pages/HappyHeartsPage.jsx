import React, { useState } from 'react';
import { Music, Flower2, HeartPulse, BookOpen, UtensilsCrossed, Leaf, Newspaper, CalendarHeart, Play, Pause, SkipBack, SkipForward, ArrowLeft, Clock, MapPin, Calendar, Heart, X } from 'lucide-react';
import { PageShell, btn, btnDark } from '../components/AppNavbar';

const SONGS = [
  { title:'Lag Ja Gale', artist:'Lata Mangeshkar', film:'Woh Kaun Thi (1964)', dur:'4:18', grad:'from-rose-500 to-orange-400' },
  { title:'Ajeeb Dastan Hai Yeh', artist:'Lata Mangeshkar', film:'Dil Apna Aur Preet Parai (1960)', dur:'5:15', grad:'from-indigo-500 to-purple-400' },
  { title:'Chura Liya Hai Tumne Jo Dil Ko', artist:'Asha Bhosle, Mohammed Rafi', film:'Yaadon Ki Baaraat (1973)', dur:'5:31', grad:'from-emerald-500 to-teal-400' },
  { title:'Pal Pal Dil Ke Paas', artist:'Kishore Kumar', film:'Blackmail (1973)', dur:'5:28', grad:'from-amber-500 to-yellow-400' },
  { title:'Tere Bina Zindagi Se', artist:'Lata Mangeshkar, Kishore Kumar', film:'Aandhi (1975)', dur:'5:54', grad:'from-sky-500 to-cyan-400' },
  { title:'Yeh Shaam Mastani', artist:'Kishore Kumar', film:'Kati Patang (1971)', dur:'4:33', grad:'from-fuchsia-500 to-pink-400' },
  { title:'Aane Se Uske Aaye Bahaar', artist:'Mohammed Rafi', film:'Jeene Ki Raah (1969)', dur:'4:24', grad:'from-lime-600 to-green-400' },
  { title:'Kora Kagaz Tha Yeh Man Mera', artist:'Lata Mangeshkar, Kishore Kumar', film:'Aradhana (1969)', dur:'5:09', grad:'from-red-500 to-rose-400' },
];
const BHAJANS = [
  { title:'Om Jai Jagdish Hare', artist:'Traditional Aarti', film:'Evening Aarti', dur:'5:02', grad:'from-orange-500 to-amber-400' },
  { title:'Vaishnav Jan To', artist:'Traditional Bhajan', film:"Gandhiji's Favourite", dur:'4:47', grad:'from-teal-600 to-emerald-400' },
  { title:'Achyutam Keshavam', artist:'Traditional Bhajan', film:'Krishna Bhajan', dur:'4:12', grad:'from-blue-600 to-indigo-400' },
  { title:'Hanuman Chalisa', artist:'Traditional', film:'Morning Prayer', dur:'9:41', grad:'from-red-600 to-orange-400' },
  { title:'Shri Ram Jai Ram', artist:'Traditional Bhajan', film:'Ram Naam Jaap', dur:'6:20', grad:'from-yellow-500 to-orange-400' },
  { title:'Govind Bolo Hari Gopal Bolo', artist:'Traditional Kirtan', film:'Krishna Kirtan', dur:'5:36', grad:'from-purple-500 to-violet-400' },
  { title:'Mere To Giridhar Gopal', artist:'Meera Bai Bhajan', film:'Meera Bhajan', dur:'4:58', grad:'from-pink-500 to-rose-400' },
  { title:'Jai Ganesh Jai Ganesh Deva', artist:'Traditional Aarti', film:'Ganpati Aarti', dur:'4:05', grad:'from-green-600 to-lime-400' },
];
const A = (title,tag,read,grad,excerpt,body)=>({title,tag,read,grad,excerpt,body});
const ARTICLES = {
Health:[
 A('Controlling Blood Pressure After 60','Heart Health','4 min read','from-rose-500 to-red-400','Small daily habits that keep your BP steady without extra stress.',[
  'Blood pressure naturally rises with age, but steady habits make a real difference. Walk for 20-30 minutes most days - even two short walks after meals help.',
  'Reduce salt slowly: taste food before adding extra salt, and limit pickles, papad and packaged snacks, which hide a lot of sodium.',
  'Take your BP medicine at the same time every day, even when you feel fine. Never stop it on your own because one reading looked normal.',
  'Sleep well, limit tea and coffee after evening, and check your BP once a week at home. Note it in a diary and show your doctor at every visit.',
  'Call your doctor or family at once if you feel chest pain, severe headache, breathlessness, or weakness on one side.']),
 A('Knee Pain: Gentle Daily Care','Joints','3 min read','from-amber-500 to-orange-400','Warmth, movement and the right footwear can ease stiff knees.',[
  'Stiff knees feel worse after sitting long. Stand and walk around the room every hour, and bend and straighten the knee slowly 10 times, twice a day.',
  'A warm compress for 15 minutes in the morning eases stiffness. If the knee is swollen after activity, use a cold pack instead.',
  'Wear firm, low-heeled footwear with good grip. Avoid sitting on the floor or very low chairs if getting up is painful.',
  'Keep weight steady - every extra kilo adds pressure on the knees. Swimming and cycling are kinder than running.',
  'See a doctor if the knee locks, gives way, stays swollen for days, or pain disturbs your sleep.']),
 A('Sleeping Well in Your Golden Years','Sleep','3 min read','from-indigo-500 to-blue-400','Why sleep changes with age, and simple ways to rest better.',[
  'With age, deep sleep reduces and we wake more often at night. This is common, but good habits still help a lot.',
  'Keep a fixed wake-up time, get morning sunlight, and take only a short nap of 20-30 minutes after lunch.',
  'Avoid heavy dinner, tea, coffee and mobile screens in the last hour before bed. A warm bath and light reading signal the body to rest.',
  'Keep the bedroom dark, cool and quiet. If you must get up at night, switch on a light first to avoid falls.',
  'Tell your doctor if you snore loudly, stop breathing in sleep, or feel very sleepy all day.']),
 A('Eating for Strong Bones','Nutrition','4 min read','from-emerald-500 to-green-400','Calcium, vitamin D and protein - the trio your bones need.',[
  'Bones slowly lose strength with age, raising fracture risk from even a small fall. Food is your first protection.',
  'Aim for calcium daily: milk, curd, paneer, ragi, sesame seeds and leafy greens are excellent Indian sources.',
  'Vitamin D helps absorb calcium. Sit in morning sunlight for 15-20 minutes, and ask your doctor if you need a supplement.',
  'Protein matters too: dal, eggs, milk, soya and nuts keep muscles strong, and strong muscles protect bones.',
  'Limit excess salt, cola and alcohol, and never skip meals - under-eating weakens bones faster than anything.']),
],
Stories:[
 A('Hanuman Brings the Sanjeevani','Ramayana','5 min read','from-orange-500 to-amber-400','When Lakshman fell, Hanuman carried a whole mountain of hope.',[
  'In the great battle of Lanka, Lakshman was struck by Indrajit\u2019s weapon and lay unconscious. Vaidya Sushena said only the Sanjeevani herb from Dronagiri mountain in the Himalayas could save him, before sunrise.',
  'Hanuman leapt into the sky and flew north through the night. Reaching the mountain, he searched for the glowing herb, but every plant looked alike in the darkness.',
  'Unwilling to waste a moment, Hanuman lifted the entire mountain peak on his palm and flew back to Lanka before dawn.',
  'Sushena found the herb, prepared the medicine, and Lakshman opened his eyes. Rama embraced Hanuman with tears of gratitude.',
  'The story teaches us: when someone we love needs us, do not wait for perfect conditions - act with full heart, and even mountains can move.']),
 A('The Wise Rabbit and the Lion','Panchatantra','4 min read','from-lime-600 to-green-400','Cleverness can defeat even the mightiest strength.',[
  'A fierce lion ruled the forest and ate animals whenever he pleased. The animals promised to send one animal daily as his food.',
  'One day it was the turn of a small rabbit. Walking slowly, thinking deeply, the rabbit arrived late. The lion roared, "Why are you late?"',
  'The rabbit trembled and said, "Another lion stopped me and claimed this forest is his." Furious, the lion demanded to be taken to this rival.',
  'The rabbit led him to a deep well. The lion peered in, saw his own reflection, roared at it, and leapt in - never to return.',
  'Moral: presence of mind is greater than physical strength.']),
 A('The Old Man Who Planted Trees','Motivational','3 min read','from-teal-600 to-cyan-400','He planted shade he would never sit in - and changed a village.',[
  'In a dry village, an old man planted a sapling every morning along the road. People laughed: "Dada, you will not live to eat its fruit."',
  'He smiled, "I have eaten fruit from trees I did not plant. This is my repayment." Year after year he watered each plant with a small pot.',
  'Slowly the road turned green. Birds returned, travellers rested in the shade, and children played under the branches.',
  'When he passed away, the whole village sat under his trees. His grandson said, "Dada left us no money, but he left us a forest."',
  'A life is measured not by what we collect, but by what we leave growing behind us.']),
 A("Meera's Song of Devotion",'Saint Stories','4 min read','from-pink-500 to-rose-400','A princess who gave up a palace for a song.',[
  'Meera Bai was born a princess in Rajasthan, but her heart belonged to Lord Krishna from childhood. She sang bhajans with her ektara, forgetting palace and pride.',
  'After marriage, her devotion was misunderstood and she faced great hardship. Yet her songs only grew sweeter.',
  'She left the palace and wandered from temple to temple, singing of love that asks for nothing in return.',
  'Centuries later, her bhajans are still sung in homes like yours every morning.',
  'Meera teaches us that true wealth is a heart full of devotion, not gold in a vault.']),
],
Recipes:[
 A('Soft Moong Dal Khichdi','Easy Digestion','15 min','from-yellow-500 to-amber-400','Light, warm and gentle - the perfect elder-friendly meal.',[
  'Ingredients: 1/2 cup rice, 1/2 cup split moong dal, 1 tsp ghee, 1/2 tsp cumin, a pinch of hing and turmeric, salt, 3 cups water, chopped carrot and beans (optional).',
  'Wash rice and dal together and soak 15 minutes. Heat ghee in a pressure cooker, add cumin and hing.',
  'Add vegetables, turmeric, rice, dal, salt and water. Pressure cook for 3 whistles on medium flame.',
  'Let pressure release naturally. Mash lightly, add a spoon of ghee on top, serve warm with curd.',
  'Tip: For acidity, skip tomato and chilli. Khichdi is ideal for dinner or when recovering from illness.']),
 A('Ragi Porridge for Strong Bones','Breakfast','10 min','from-amber-600 to-yellow-500','Calcium-rich ragi in a comforting morning bowl.',[
  'Ingredients: 3 tbsp ragi flour, 1 cup water, 1 cup milk, jaggery to taste, a pinch of cardamom.',
  'Mix ragi flour in cold water to a smooth paste without lumps.',
  'Boil 1 cup water, pour paste slowly while stirring, cook 4-5 minutes till it thickens and shines.',
  'Add milk and jaggery, simmer 2 minutes, sprinkle cardamom. Serve warm.',
  'Ragi is rich in calcium and iron - excellent for bones and steady energy.']),
 A('Lauki (Bottle Gourd) Sabzi','Light Dinner','20 min','from-green-600 to-lime-400','Cooling, low-calorie and easy on the stomach.',[
  'Ingredients: 1 medium lauki peeled and cubed, 1 tsp oil, cumin, turmeric, coriander powder, salt, fresh coriander.',
  'Heat oil, splutter cumin, add lauki cubes and spices. Mix well.',
  'Cover and cook on low flame 12-15 minutes, stirring occasionally. Lauki releases its own water.',
  'Cook till soft but not mushy. Garnish with coriander and serve with soft rotis.',
  'Lauki cools the body and is recommended for BP and weight control.']),
 A('Masala Chaas (Buttermilk)','Summer Cooler','5 min','from-sky-500 to-cyan-400','Probiotic, cooling and perfect after lunch.',[
  'Ingredients: 1 cup curd, 2 cups cold water, roasted cumin powder, black salt, mint leaves, a pinch of hing.',
  'Whisk curd and water till smooth and frothy.',
  'Add cumin powder, black salt and hing. Mix well.',
  'Garnish with crushed mint and serve chilled.',
  'Chaas aids digestion, cools the body and is far healthier than packaged cold drinks.']),
],
Remedies:[
 A('Haldi Doodh for Restful Sleep','Home Remedy','5 min','from-yellow-500 to-orange-400',"Grandmother's golden milk for body ache and sleep.",[
  'Warm a glass of milk (do not boil hard). Stir in 1/2 teaspoon turmeric, a pinch of black pepper and a little jaggery or honey.',
  "Black pepper helps the body absorb turmeric's curcumin, known for easing joint stiffness.",
  'Drink it 30 minutes before bed. Many elders find it relaxes the body and improves sleep.',
  'Caution: If you take blood-thinning medicine or have gallstones, ask your doctor before daily use.']),
 A('Ajwain Water for Digestion','Home Remedy','5 min','from-lime-600 to-green-400','A simple remedy for gas, bloating and heaviness.',[
  'Boil 1 teaspoon ajwain (carom seeds) in a glass of water for 5 minutes. Strain and sip warm after meals.',
  'Ajwain contains thymol, which helps release digestive juices and relieves gas.',
  'For acidity, avoid very hot or spicy additions - plain ajwain water works best.',
  'Caution: Use in moderation in pregnancy, and see a doctor if stomach pain persists.']),
 A('Tulsi-Ginger Tea for Cough','Home Remedy','7 min','from-emerald-600 to-teal-400','Soothes the throat during seasonal cough and cold.',[
  'Boil 8-10 tulsi leaves and a small piece of crushed ginger in 2 cups of water for 7 minutes.',
  'Strain, add honey when slightly cool (never add honey to boiling water).',
  'Sip slowly twice a day. Steam inhalation before bed also helps clear congestion.',
  'Caution: See a doctor if cough lasts more than a week, or comes with fever or breathlessness.']),
 A('Warm Oil Massage for Joint Stiffness','Home Remedy','10 min','from-orange-500 to-red-400','Sesame oil massage, the ayurvedic way to loosen joints.',[
  'Warm 2 tablespoons of sesame (til) or mustard oil till comfortably warm, not hot.',
  'Massage knees, shoulders and feet in slow circular motions for 10 minutes, preferably before a warm bath.',
  'Regular massage improves circulation and reduces morning stiffness.',
  'Caution: Avoid massage on swollen, injured or broken skin, and stop if pain increases.']),
],
News:[
 A('Morning Weather: Pleasant Day Ahead','Weather','2 min read','from-sky-500 to-blue-400','Clear skies and gentle breeze - good for a morning walk.',[
  'Today is expected to be pleasant with clear skies and a gentle breeze through the morning.',
  'Temperatures will stay comfortable for a morning or evening walk. Carry water and wear a cap if you step out at noon.',
  'Air quality is moderate; elders with asthma should prefer early morning hours outdoors.',
  'Tip from Aasra: A 20-minute walk after breakfast helps digestion, mood and sleep.']),
 A('Free Health Camp This Saturday','Community','2 min read','from-emerald-500 to-teal-400','BP, sugar and eye check-up for senior citizens nearby.',[
  'A free health camp for senior citizens will be held this Saturday morning at the community hall.',
  'Services include blood pressure and blood sugar testing, eye check-up, and a general physician consultation.',
  'Carry your previous reports and current medicine strips so doctors can review them properly.',
  'Book a companion on Aasra if you would like someone to accompany you to the camp.']),
 A('Pension & Bank: Stay Alert to Fraud Calls','Safety','3 min read','from-red-500 to-rose-400','Banks never ask for OTP or PIN. Here is how to stay safe.',[
  'Fraudsters are calling elders posing as bank officers, asking for OTP, PIN or card details to "verify" pension accounts.',
  'Remember: No bank, government office or Aasra volunteer will ever ask for your OTP, PIN or password.',
  'If a call creates urgency or fear, disconnect and call your family or bank on the official number printed on your passbook.',
  'Use the Scam Shield on your Aasra Dashboard to check any suspicious message before acting on it.']),
 A("Senior Citizens' Day Celebrations in the City",'City News','3 min read','from-purple-500 to-violet-400','Bhajan evening, laughter club and old-song antakshari planned.',[
  'Local senior citizen groups are organising celebrations with bhajan evenings, laughter yoga and old Bollywood antakshari.',
  'The events are free for elders and include tea and light snacks. Family members are welcome.',
  'Such gatherings are a wonderful way to make friends and stay active and cheerful.',
  'Check the Events tab in Happy Hours and tap Join - a volunteer can accompany you if you wish.']),
],
};
const EVENTS=[
 {title:'Morning Yoga for Seniors',when:'Daily, 7:00 AM',where:'Community Garden',grad:'from-emerald-500 to-green-400',desc:'Gentle stretching, breathing and laughter yoga. Chairs available for seated exercise.'},
 {title:'Bhajan Evening',when:'Sunday, 5:00 PM',where:'Community Hall',grad:'from-orange-500 to-amber-400',desc:'Sing along to beloved bhajans with harmonium and dholak. Prasad and tea after aarti.'},
 {title:'Free Health Camp',when:'Last Saturday of the month',where:'Local Clinic',grad:'from-rose-500 to-red-400',desc:'BP, sugar and eye check-up by doctors. Carry your reports and medicine strips.'},
 {title:'Old Songs Antakshari',when:'Friday, 4:00 PM',where:'Aasra Centre',grad:'from-indigo-500 to-purple-400',desc:'Relive Kishore, Rafi and Lata classics in a friendly team game.'},
 {title:'Temple Visit with Companions',when:'Tuesday, 8:00 AM',where:'Pickup from home',grad:'from-yellow-500 to-orange-400',desc:'A volunteer accompanies you for darshan and brings you back home safely.'},
 {title:'Digital Help Desk',when:'Wednesday, 11:00 AM',where:'Aasra Centre',grad:'from-sky-500 to-cyan-400',desc:'Learn WhatsApp video calls, UPI safety and mobile basics, patiently, in Hindi and Marathi.'},
];
const TABS=[['Songs',Music],['Bhajans',Flower2],['Health',HeartPulse],['Stories',BookOpen],['Recipes',UtensilsCrossed],['Remedies',Leaf],['Events',CalendarHeart],['News',Newspaper]];
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);

function MusicSection({items,heading,sub,now,setNow}){
  return(
    <section className="bg-[#121212] text-white rounded-[2rem] p-5 sm:p-8 shadow-xl">
      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-green-400">Aasra Playlist</p>
      <h2 className="text-2xl sm:text-3xl font-black font-poppins mt-1">{heading}</h2>
      <p className="text-sm text-gray-400 mt-1 mb-6">{sub}</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {items.slice(0,4).map(s=>(
          <button key={s.title} onClick={()=>setNow(s)} className="text-left group">
            <span className={`relative flex aspect-square rounded-2xl bg-gradient-to-br ${s.grad} items-center justify-center shadow-lg`}>
              <Music size={44} className="text-white/90"/>
              <span className="absolute bottom-3 right-3 w-11 h-11 rounded-full bg-green-500 text-black flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform"><Play size={20} fill="currentColor"/></span>
            </span>
            <span className="block font-bold mt-3 leading-snug">{s.title}</span>
            <span className="block text-sm text-gray-400">{s.artist}</span>
          </button>))}
      </div>
      <div>
        {items.map((s,i)=>{const active=now&&now.title===s.title;return(
          <button key={s.title} onClick={()=>setNow(s)} className={`w-full flex items-center gap-3 sm:gap-4 px-3 py-3 rounded-xl text-left ${active?'bg-white/10':'hover:bg-white/5'}`}>
            <span className="w-6 text-center text-sm text-gray-400 shrink-0">{active?<Pause size={16} className="inline text-green-400"/>:i+1}</span>
            <span className={`w-12 h-12 rounded-lg bg-gradient-to-br ${s.grad} flex items-center justify-center shrink-0`}><Music size={20} className="text-white"/></span>
            <span className="flex-1 min-w-0">
              <span className={`block font-bold truncate ${active?'text-green-400':''}`}>{s.title}</span>
              <span className="block text-sm text-gray-400 truncate">{s.artist} &middot; {s.film}</span>
            </span>
            <span className="text-sm text-gray-400 shrink-0 hidden sm:block">{s.dur}</span>
            <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0"><Play size={16} fill="currentColor"/></span>
          </button>);})}
      </div>
    </section>);
}
function DiscoverGrid({items,onOpen}){
  return(
    <div className="grid sm:grid-cols-2 gap-5">
      {items.map((a,i)=>(
        <button key={a.title} onClick={()=>onOpen(a)} className={`text-left bg-white rounded-[2rem] border border-[var(--color-gray-soft)] shadow-sm overflow-hidden hover:shadow-lg transition-shadow ${i===0?'sm:col-span-2':''}`}>
          <span className={`flex ${i===0?'h-44 sm:h-56':'h-36'} bg-gradient-to-br ${a.grad} items-end p-5`}>
            <span className="bg-black/35 text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">{a.tag}</span>
          </span>
          <span className="block p-5 sm:p-6">
            <span className={`block font-black font-poppins leading-snug ${i===0?'text-2xl':'text-lg'}`}>{a.title}</span>
            <span className="block text-[var(--color-gray-mid)] mt-2 leading-relaxed">{a.excerpt}</span>
            <span className="flex items-center gap-2 text-sm font-bold text-[var(--color-accent-orange)] mt-4"><Clock size={15}/> {a.read} &middot; Tap to read</span>
          </span>
        </button>))}
    </div>);
}
export default function HappyHeartsPage(){
  const [tab,setTab]=useState('Songs');
  const [now,setNow]=useState(null);
  const [article,setArticle]=useState(null);
  const [joined,setJoined]=useState([]);
  const [liked,setLiked]=useState([]);
  const openArticle=a=>{setArticle(a);window.scrollTo({top:0,behavior:'smooth'});};
  const toggleLike=t=>setLiked(liked.includes(t)?liked.filter(x=>x!==t):[...liked,t]);
  return(
    <PageShell title="Happy Hours" subtitle="Songs, bhajans, stories, health, recipes and news - your daily corner of joy.">
      <div className="flex gap-2 overflow-x-auto pb-3 mb-6 -mx-1 px-1 whitespace-nowrap" style={{scrollbarWidth:'none'}}>
        {TABS.map(([t,Icon])=>(
          <button key={t} onClick={()=>{setTab(t);setArticle(null);}}
            className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold shrink-0 transition-all ${tab===t?'bg-gradient-to-r from-[var(--color-accent-orange)] to-[var(--color-accent-saffron)] text-white shadow-md':'bg-white border border-[var(--color-gray-soft)] text-[var(--color-gray-mid)]'}`}>
            <Icon size={17}/> {t}
          </button>))}
      </div>
      <div className={now?'pb-28':''}>
        {article?(
          <article className="bg-white rounded-[2rem] border border-[var(--color-gray-soft)] shadow-sm overflow-hidden">
            <div className={`h-48 sm:h-64 bg-gradient-to-br ${article.grad} flex items-end p-6 sm:p-8`}>
              <span className="bg-black/35 text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">{article.tag}</span>
            </div>
            <div className="p-6 sm:p-10 max-w-3xl">
              <button onClick={()=>setArticle(null)} className="flex items-center gap-2 font-bold text-[var(--color-accent-orange)] mb-5"><ArrowLeft size={18}/> Back to {tab}</button>
              <h2 className="text-3xl sm:text-4xl font-black font-poppins leading-tight">{article.title}</h2>
              <p className="flex items-center gap-2 text-sm font-bold text-[var(--color-gray-mid)] mt-3"><Clock size={15}/> {article.read}</p>
              {article.body.map((p,i)=><p key={i} className="text-lg leading-relaxed mt-5">{p}</p>)}
              <div className="flex flex-wrap gap-3 mt-8">
                <button onClick={()=>toggleLike(article.title)} className={liked.includes(article.title)?btn:btnDark}>
                  <span className="flex items-center gap-2"><Heart size={15} fill={liked.includes(article.title)?'currentColor':'none'}/> {liked.includes(article.title)?'Liked':'Like'}</span>
                </button>
                <button onClick={()=>setArticle(null)} className={btnDark}>Read More</button>
              </div>
            </div>
          </article>
        ):tab==='Songs'?(
          <MusicSection items={SONGS} heading="Old Bollywood Classics" sub="Lata, Kishore, Rafi and Asha - the golden era, one tap away." now={now} setNow={setNow}/>
        ):tab==='Bhajans'?(
          <MusicSection items={BHAJANS} heading="Morning Bhajans & Aarti" sub="Begin the day with peace, devotion and familiar voices." now={now} setNow={setNow}/>
        ):tab==='Events'?(
          <div className="grid sm:grid-cols-2 gap-5">
            {EVENTS.map(e=>(
              <section key={e.title} className="bg-white rounded-[2rem] border border-[var(--color-gray-soft)] shadow-sm overflow-hidden">
                <div className={`h-32 bg-gradient-to-br ${e.grad} flex items-end p-5`}>
                  <span className="bg-black/35 text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full flex items-center gap-2"><Calendar size={13}/> {e.when}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-black font-poppins">{e.title}</h3>
                  <p className="flex items-center gap-2 text-sm font-bold text-[var(--color-gray-mid)] mt-2"><MapPin size={15}/> {e.where}</p>
                  <p className="leading-relaxed mt-3">{e.desc}</p>
                  <button disabled={joined.includes(e.title)} onClick={()=>setJoined([...joined,e.title])} className={`${joined.includes(e.title)?btnDark:btn} mt-5`}>{joined.includes(e.title)?'Joined':'Join Event'}</button>
                </div>
              </section>))}
          </div>
        ):(
          <DiscoverGrid items={ARTICLES[tab]} onOpen={openArticle}/>
        )}
      </div>
      {now&&(
        <div className="fixed bottom-0 left-0 right-0 z-50 px-3 pb-3">
          <div className="max-w-5xl mx-auto bg-[#181818] text-white rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3 sm:gap-4">
            <span className={`w-12 h-12 rounded-lg bg-gradient-to-br ${now.grad} flex items-center justify-center shrink-0`}><Music size={20}/></span>
            <span className="flex-1 min-w-0">
              <span className="block font-bold truncate">{now.title}</span>
              <span className="block text-sm text-gray-400 truncate">{now.artist}</span>
            </span>
            <SkipBack size={20} className="text-gray-400 shrink-0 hidden sm:block"/>
            <a href={yt(now.title+' '+now.artist)} target="_blank" rel="noreferrer" title="Play on YouTube" className="w-12 h-12 rounded-full bg-green-500 text-black flex items-center justify-center shrink-0 hover:scale-105 transition-transform"><Play size={22} fill="currentColor"/></a>
            <SkipForward size={20} className="text-gray-400 shrink-0 hidden sm:block"/>
            <span className="text-sm text-gray-400 shrink-0 hidden sm:block">{now.dur}</span>
            <button onClick={()=>setNow(null)} title="Close player" className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center shrink-0"><X size={18}/></button>
          </div>
        </div>)}
    </PageShell>);
}
