/* Club section in Arabic: swaps remaining English (names, clubs, dates, article text) in rendered club screens.
   Only visible text between tags is touched; attributes (search keys, alt, aria) stay as they are. */
(()=>{
const D={
// article bodies & quotes
'The captain rose highest in the 81st minute, meeting Coman’s cross from the left to break a stubborn Al-Okhdood block.':'القائد ارتقى فوق الجميع في الدقيقة ٨١ وقابل عرضية كومان من اليسار ليكسر تكتل الأخدود العنيد.',
'We stayed patient. When you have players who can decide a game in one moment, you keep giving them the ball.':'صبرنا. لما يكون عندك لاعبين يقدرون يحسمون المباراة في لحظة، تستمر تعطيهم الكرة.',
'It was Ronaldo’s 14th league goal of the season and his third header in four matches. The coaching staff singled out the movement before the cross: a step towards the near post, then a check back into space.':'هذا هدف رونالدو الـ١٤ في الدوري هذا الموسم ورأسيته الثالثة في أربع مباريات. الجهاز الفني أشاد بتحركه قبل العرضية: خطوة نحو القائم القريب، ثم رجوع للمساحة.',
'Mesut Özil spent a day at the training centre, watching the first team train before joining the squad in the dressing room.':'مسعود أوزيل قضى يومًا في مركز التدريب، وتابع تدريب الفريق الأول قبل ما ينضم للاعبين في غرفة الملابس.',
'You see the same hunger. Nothing has changed, only the shirt.':'تشوف نفس الجوع. ما تغيّر شي، بس القميص.',
'He talked about the club’s ambitions in Asia, the atmosphere in Riyadh and the habits that keep Ronaldo at the top at 41.':'تكلم عن طموحات النادي في آسيا، والأجواء في الرياض، والعادات اللي تخلي رونالدو في القمة وهو بعمر ٤١.',
'Every session before a home match ends the same way: crosses from both flanks, a timed shot, then a one-touch finish from the edge of the box.':'كل حصة قبل مباراة على أرضنا تنتهي بنفس الطريقة: عرضيات من الجهتين، تسديدة بتوقيت، ثم إنهاء بلمسة وحدة من حدود المنطقة.',
'The routine was introduced this season and the forwards say it has changed how they attack the near post.':'الروتين بدأ هذا الموسم، والمهاجمين يقولون إنه غيّر طريقة هجومهم على القائم القريب.',
'The under-19s confirmed the title with two rounds left after goals from Faisal Al-Otaibi and Rayan Al-Dossari.':'فريق تحت ١٩ ضمن اللقب قبل جولتين من النهاية بأهداف فيصل العتيبي وريان الدوسري.',
'Three players from the squad have already trained with the first team this season.':'ثلاثة لاعبين من الفريق تدربوا مع الفريق الأول هذا الموسم.',
'The club will host members at Al-Awwal Park for a season review with players, coaching staff and club legends.':'النادي بيستضيف الأعضاء في الأول بارك لمراجعة الموسم مع اللاعبين والجهاز الفني وأساطير النادي.',
'Registration opens in the app for Gold and Platinum members first.':'التسجيل يفتح في التطبيق لأعضاء الذهبي والبلاتيني أولًا.',
'It was a small gesture that said a lot about the dressing room: the captain gave the match ball to the youngest player on the pitch.':'لفتة بسيطة قالت الكثير عن غرفة الملابس: القائد أعطى كرة المباراة لأصغر لاعب في الملعب.',
'Players describe a squad where senior names set the standard and young players are given space to grow.':'اللاعبين يوصفون فريق فيه الكبار يرفعون المعيار، والصغار يلقون مساحة يكبرون فيها.',
'Asked about the 1,000-goal mark, Ronaldo smiled: the next goal is always the most important one.':'لما انسأل عن رقم الألف هدف، ابتسم رونالدو: الهدف الجاي دايمًا هو الأهم.',
'I don’t count. The fans count for me.':'أنا ما أعد. الجماهير تعد عني.',
'He also spoke about recovery routines, the role of the young Saudi players and the target of winning in Asia with Al Nassr.':'وتكلم بعد عن روتين الاستشفاء، ودور اللاعبين السعوديين الشباب، وهدف الفوز بآسيا مع النصر.',
'Cameras followed the squad down the tunnel and into the dressing room after the final whistle.':'الكاميرات تابعت اللاعبين في النفق لين غرفة الملابس بعد صافرة النهاية.',
'Music, songs and a speech from the captain: the full video is on the club channel.':'موسيقى وأهازيج وكلمة من القائد: الفيديو كامل على قناة النادي.',
'Head coach':'المدرب',
// people
'Cristiano Ronaldo':'كريستيانو رونالدو','Mesut Özil':'مسعود أوزيل','Majed Abdullah':'ماجد عبدالله','Mohaisen Al-Jam’an':'محيسن الجمعان','Fahad Al-Bishi':'فهد البيشي',
'Mohammad Al-Sahlawi':'محمد السهلاوي','Abderrazak Hamdallah':'عبدالرزاق حمدالله','Faisal Al-Otaibi':'فيصل العتيبي','Rayan Al-Dossari':'ريان الدوسري','Turki Al-Harbi':'تركي الحربي',
'Nasser Al-Qahtani':'ناصر القحطاني','Omar Al-Shehri':'عمر الشهري','Abdulaziz Al-Mutairi':'عبدالعزيز المطيري',
'Nawaf Al-Aqidi':'نواف العقيدي','Nawaf Boushal':'نواف بوشل','Íñigo Martínez':'إينيغو مارتينيز','Mohamed Simakan':'محمد سيماكان','Sultan Al-Ghannam':'سلطان الغنام',
'Abdulelah Al-Amri':'عبدالإله العمري','Ayman Yahya':'أيمن يحيى','Abdullah Al-Khaibari':'عبدالله الخيبري','Marcelo Brozović':'مارسيلو بروزوفيتش','João Félix':'جواو فيليكس',
'Ali Al-Hassan':'علي الحسن','Kingsley Coman':'كينغسلي كومان','Sadio Mané':'ساديو ماني','Abdullah Al-Hamdan':'عبدالله الحمدان',
'Al-Najjar':'النجار','Al-Zabdani':'الزبداني','Günter':'غونتر','Abu Abd':'أبو عبد','Asiri':'عسيري','Balhareth':'بالحارث','Borrell':'بوريل','Petros':'بيتروس','İnce':'إينجه','Bassogog':'باسوغوغ','Al-Abbas':'العباس','Samuel':'صامويل','Gül':'غول','Al-Hatila':'الحتيلة','Pedroza':'بيدروزا','Al-Harthi':'الحارثي',
'Ronaldo':'رونالدو','Cristiano':'كريستيانو','Bento':'بينتو','Wesley':'ويسلي','Ângelo':'أنجيلو','Özil':'أوزيل',
'Boushal':'بوشل','Martínez':'مارتينيز','Simakan':'سيماكان','Al-Ghannam':'الغنام','Al-Khaibari':'الخيبري','Brozović':'بروزوفيتش','Félix':'فيليكس','Coman':'كومان','Mané':'ماني',
'Al-Aqidi':'العقيدي','Al-Amri':'العمري','Yahya':'يحيى','Al-Hassan':'الحسن','Al-Hamdan':'الحمدان',
'Nawaf':'نواف','Íñigo':'إينيغو','Mohamed':'محمد','Sultan':'سلطان','Abdullah':'عبدالله','Marcelo':'مارسيلو','Kingsley':'كينغسلي','Sadio':'ساديو','Abdulelah':'عبدالإله','Ayman':'أيمن','Ali':'علي','João':'جواو',
// clubs & places
'Manchester United':'مانشستر يونايتد','Juventus':'يوفنتوس','Real Madrid':'ريال مدريد','Sporting CP':'سبورتينغ لشبونة','Al Nassr':'النصر','Al-Hilal':'الهلال','Al-Ittihad':'الاتحاد',
'Al-Ahli':'الأهلي','Al-Shabab':'الشباب','Al-Ettifaq':'الاتفاق','Al-Fateh':'الفتح','Al-Raed':'الرائد','Al-Qadsiah':'القادسية','Al-Taawoun':'التعاون','Al-Fayha':'الفيحاء',
'Al-Okhdood':'الأخدود','Al-Awwal Park':'الأول بارك','King’s Cup':'كأس الملك',
// labels
'Goalkeeper':'حارس مرمى','Defender':'مدافع','Midfielder':'لاعب وسط','Forward':'مهاجم',
'Apps':'مباريات','Goals':'أهداف','Assists':'صناعة','Tackles':'افتكاك','Clean sheets':'شباك نظيفة','Saves':'تصديات','Today':'اليوم'
};
const M={Jan:'يناير',Feb:'فبراير',Mar:'مارس',Apr:'أبريل',May:'مايو',Jun:'يونيو',Jul:'يوليو',Aug:'أغسطس',Sep:'سبتمبر',Oct:'أكتوبر',Nov:'نوفمبر',Dec:'ديسمبر'};
const W={Sat:'السبت',Sun:'الأحد',Mon:'الاثنين',Tue:'الثلاثاء',Wed:'الأربعاء',Thu:'الخميس',Fri:'الجمعة'};
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const keys=Object.keys(D).sort((a,b)=>b.length-a.length);
const RX=new RegExp('(?<![A-Za-zÀ-ž])('+keys.map(esc).join('|')+')(?![A-Za-zÀ-ž])','g');
const tr=t=>t.replace(RX,m=>D[m])
  .replace(/\b(Sat|Sun|Mon|Tue|Wed|Thu|Fri)\b/g,m=>W[m])
  .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g,m=>M[m])
  .replace(/\bU(1[3579])\b/g,'تحت $1');
const ocAr=h=>S.lang!=='ar'||typeof h!=='string'?h:h.replace(/>([^<]+)</g,(m,t)=>/[A-Za-z]/.test(t)?'>'+tr(t)+'<':m);
['club','cnews','cart','chist','ctro','cleg','clegp','csquad','cpl','cacad','crec','cident','cstad','csearch'].forEach(k=>{const f=R[k];if(f&&!f._ar){const g=(...a)=>ocAr(f(...a));g._ar=1;R[k]=g}});
window.ocAr=ocAr;window.ocArT=tr;
})();
