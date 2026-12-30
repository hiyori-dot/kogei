let soundUnlocked=!!navigator.userActivation?.hasBeenActive
for(const name of ['keydown','pointerdown','click'])window.addEventListener(name,()=>{soundUnlocked=true},{once:true,capture:true})
function soundPath(id){return './'+id.toLowerCase()+'.ogg'}
async function modelData(id){
 const url='./'+id.toLowerCase()+'.glb'
 const r=await fetch(url)
 if(!r.ok)throw Error('Cannot load '+url+': '+r.status)
 const bytes=new Uint8Array(await r.arrayBuffer())
 if(bytes[0]!==103||bytes[1]!==108||bytes[2]!==84||bytes[3]!==70)throw Error('Invalid GLB: '+url)
 return bytes
}
for(const item of document.querySelectorAll('[data-map]')){
 const c=document.createElement('canvas')
 c.id=item.dataset.map;c.width=Number(item.dataset.width);c.height=Number(item.dataset.height)
 item.replaceWith(c)
}
function startKogei(){
 const values=new Map()
 let db,started=false
 function warn(){
  const box=document.createElement('div')
  box.style.cssText='position:fixed;z-index:3000;bottom:10px;left:10px;background:#14121c;color:#fff;padding:10px'
  box.textContent=document.documentElement.lang==='en'?'Save unavailable. Session only.':'データを保存できません。このプレイ中のみ有効です。'
  document.body.append(box)
  setTimeout(()=>box.remove(),6500)
 }
 function launch(connection){
  if(started){connection?.close();return}
  started=true;db=connection
  if(!db)warn()
  runKogei({
   getItem:key=>values.get(key)??null,
   setItem(key,value){
    value=String(value)
    if(values.get(key)===value)return
    values.set(key,value)
    if(!db)return
    try{
     const tx=db.transaction('saves','readwrite')
     tx.onabort=()=>{if(db){db.close();db=null;warn()}}
     tx.objectStore('saves').put(value,key)
    }catch{db.close();db=null;warn()}
   }
  })
 }
 try{
  const req=indexedDB.open('plicy_kogei_9d61a730',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('saves')
  req.onerror=req.onblocked=()=>launch(null)
  req.onsuccess=()=>{
   const connection=req.result
   const tx=connection.transaction('saves')
   tx.objectStore('saves').openCursor().onsuccess=e=>{
    const row=e.target.result
    if(row){values.set(row.key,row.value);row.continue()}
   }
   tx.oncomplete=()=>launch(connection)
   tx.onabort=()=>{connection.close();launch(null)}
  }
 }catch{launch(null)}
}
startKogei()


function runKogei(gameStorage){

const localeUI=(()=>{
 const dict={"妖狐":"Fox","やっぱり、ここの木陰がいちばん涼しいなあ。":"This really is the coolest spot in the shade.","ふぁ……。風が気持ちいい。今日はもう、ここで昼寝にしようかな。":"Yawn… What a nice breeze. Maybe I’ll take a nap right here.","……あれ？　さっきまで、あんなに鳴いてた蝉が……。":"…Huh? The cicadas were so loud a moment ago…","隊長":"Captain","目標を確認。鳥居の奥だ。回り込め！":"Target spotted. Past the shrine gate. Flank her!","ちょっと、そこは土足で上がるところじゃないんだけど。":"Hey! Shoes off up there!","両手を上げろ。抵抗しなければ、手荒な真似はしない。":"Hands up. Come quietly and we won’t hurt you.","六人がかりでお迎え？　悪いけど、あんたたちと行く気はないよ。":"Six of you came to pick me up? Sorry, I’m staying right here.","逃がすな！　生け捕りにしろ！":"Don’t let her escape! Take her alive!","兵士":"Soldier","……動きません。隊長、これ、まさか……。":"…She’s not moving. Captain, did we…?","息はある。気を失っているだけだ。銃を下ろせ。":"She’s breathing. Just unconscious. Lower your weapons.","司令部へ。対象を確保。これより研究所へ移送します。":"HQ, target secured. Taking her to the lab.","何なんだこの生物は一体?":"What on earth is this creature?","\u003csmall>EPISODE 01\u003c/small>\u003cbr>木漏れ日の社":"\u003csmall>EPISODE 01\u003c/small>\u003cbr>The Sunlit Shrine","Enter / Space　次へ":"Enter / Space   Next","戦闘開始　▶":"Fight ▶","ポーズ攻撃　▶":"Pose Attack ▶","次へ　▶":"Next ▶","第一話を終える":"End Episode 1","襲撃部隊を迎え撃て　　":"Repel the assault squad   "," で攻撃":" to attack","……冷たい。ここ、石の床……？":"…Cold. Is this a stone floor?","鉄格子……。ねえ、ここはどこ？　あんたたち、私をどうする気？":"Iron bars… Hey, where am I? What are you going to do to me?","研究員":"Researcher","軍の研究所だ。ここの地下なら、君が誰に化けても外へは出られない。":"A military lab. Down here, you can’t escape, no matter who you turn into.","君を捕らえるのに、ずいぶん手を焼いたそうだね。だが、私が興味を持ったのは君の強さじゃない。":"I hear you gave our men quite a fight. But your strength is hardly what interests me.","たとえば、毎朝同じ時刻に門を通る将校がいる。その顔で、その制服で、いつものように歩いていく。":"Picture an officer who passes the gate at the same time each morning. You wear his face, his uniform. You walk as he does.","……ちょっと待って。急に何の話をしだすの？":"…Hang on. What are you getting at?","門番は敬礼までして君を通すだろう。まさか、その将校が二人いるとは思わずにね。":"The sentry would even salute you as you passed. He’d never dream there were two of you.","何百人の兵で攻めても落とせない要塞に、君ひとりで入れる。作戦会議にだって出席できる。":"You alone could enter a fortress hundreds of men couldn’t take. Even sit in on war councils.","明日どこを攻めるか、敵の口から直接聞けるんだ。これほど有用な能力はない。":"You’d hear tomorrow’s attack plans from the enemy’s own lips. What a gift.","君の能力は世界の安全保障政策を覆すものだ。軍のために、その力を貸してくれ。":"Your power could reshape global security. Put it at the service of our military.","お断り。あんたたち人間に、いいように利用されるなんて絶対に嫌。":"No deal. I won’t let you humans use me however you like.","……そうか。では、話は終わりだ。":"…I see. Then we’re done here.","第二話　研究所地下":"Ep. 2 · Lab Basement","研究所地下":"Lab Basement","研究員は背を向けた。遠ざかる靴音が、階段に響いている。":"The researcher turns away. His footsteps echo up the stairs, fading into the distance.","Enter / Space　スキップ":"Enter / Space   Skip","看守":"Jailer","……交代だ。ここは俺が見ておく。":"…Shift change. I’ll take it from here.","ねえ、看守さん。こっちに来て。……もう少しだけ、近くに。":"Hey, Mr. Jailer. Come here. Just a little closer…","私をここから出してくれたら、あなただけに、とっておきの秘密を教えてあげる。":"Let me out and I’ll tell you a very special secret. Just you.","……聞こえてるくせに。ふん、もういい！":"…I know you can hear me. Hmph, fine!","そっちがその気なら、私の頼みを聞きたくて仕方なくしてあげる！":"If that’s how you want it, I’ll make you beg to do me a favor!","\u003csmall>EPISODE 02\u003c/small>\u003cbr>研究所地下":"\u003csmall>EPISODE 02\u003c/small>\u003cbr>Lab Basement","B2　収容区画 ":"B2   Containment ","階段 →":"Stairs →","研究所 1F　実験区画":"Lab 1F · Test Wing","\u003csmall>EPISODE 02\u003c/small>\u003cbr>研究所・実験区画":"\u003csmall>EPISODE 02\u003c/small>\u003cbr>Lab · Test Wing","警備兵に発見された":"Spotted by a guard","……ここが一階。":"…Ground floor.","一人ずつ巡回してる。見つかる前に、物陰へ……。":"They patrol alone. Better hide before they spot me…","実験台の陰なら、身を隠せそう。":"I can hide behind the lab benches.","あの扉の向こうが、外だ。":"Outside is just beyond that door.","もう誰にも、私の力は使わせない。\nここから抜け出して、あの神社に帰るんだ。":"No one gets to use my power again.\nI’m getting out of here and going home to the shrine.","視認中　":"In sight of ","人　　発見まで ":" guard(s)   Detected in "," 秒":" s","北側の非常口へ　　":"North exit   ","遮蔽物の陰に隠れろ":"Get behind cover","視認2秒 または 警備兵に0.5m以内まで接近で失敗":"Avoid 2s in sight. Stay over 0.5 m from guards.","警備兵":"Guard","おい、止まれ！　ここで何をしている？":"Hey, stop! What are you doing here?","……しまった、近づきすぎた。":"…Damn, I got too close.","……しまった、見つかった！":"…Damn, they saw me!","脱走したやつだ！　こちら実験区画、対象を発見！":"It’s the escapee! Test Wing here, target spotted!","第二話　研究所正門　／　夜間":"Ep. 2 · Lab Gate / Night","\u003csmall>EPISODE 02　 /　 NIGHT\u003c/small>\u003cbr>封鎖街区・逃走":"\u003csmall>EPISODE 02 / NIGHT\u003c/small>\u003cbr>Escape the Lockdown","逃走失敗　／　研究所正門から再開":"Escape failed / Restart at lab gate","門番":"Gate Guard","止まれ！　……お前、地下にいたはずじゃ……！":"Halt! …You’re supposed to be underground!","本部、こちら研究所正門！　対象が逃走した！　至急、応援を頼む！":"HQ, this is the lab gate! Target on the loose! Send backup now!","まずい、もう増援が来る……！":"Oh no, backup’s already coming…!","公園まで走ろう。木立の中なら追っ手をまける！":"Run for the park. I can lose them in the trees!","研究所":"Lab","はあっ、はあっ……。足音が遠ざかってく。……まけた？":"Hah… hah… The footsteps are fading. Did I lose them?","立花日和":"Hiyori Tachibana","あの……大丈夫ですか？　木の陰で、ずっと震えてたから……。":"Um… Are you okay? You’ve been shaking under that tree for a while…","っ……！　お願い、誰も呼ばないで。":"Ah! Please, don’t call anyone.","うん、わかった。……手、冷たいね。私の上着、貸そうか？":"Okay, I won’t. Your hands are freezing. Want my jacket?","（この子の姿なら、兵士の前を歩いても気づかれない。でも……）":"(With her face I could walk right past the soldiers. But…)","一人で帰れる？　よかったら、途中まで一緒に行こうよ。":"Can you get home on your own? I could walk partway with you.","（私を助けようとしてくれたのに。……でも、もうあの檻には戻りたくない。）":"(She’s trying to help me. But I can’t go back to that cage.)","……ごめんね。":"…I’m sorry.","えっ……？　公園は？　さっきまで、あの木の下に……。":"Huh…? Where’s the park? I was just under that tree…","ここ、どこなの？　あなた、何をしたの？":"Where am I? What did you do?","ここは私が見せている夢。私にはね、「姿奪い」っていう術があるの。":"You’re in a dream I made. I have a spell called Form Theft.","ここで口づけをすると、その人の顔も、声も、着ている服も……全部、私のものになる。":"If I kiss someone here, their face, their voice, even their clothes… it all becomes mine.","待ってよ。じゃあ……私はどうなるの？":"Wait. Then… what happens to me?","……ほかに逃げる方法が、思いつかないの。":"…I can’t think of any other way to escape.","（声まで、あの子の声だ……）":"(Even my voice sounds like hers…)","そこの君、ちょっといいか。……おい、そっちの茂みも見てくれ。":"You there, a word? …Hey, check those bushes too.","白い髪で、頭に獣の耳が生えた女を見なかったか？":"Have you seen a woman with white hair and animal ears?","い、いいえ。誰も見てません。":"N-no. I haven’t seen anyone.","そうか。後で事情を聞くかもしれない。念のため、名前を教えてくれるか？":"I see. We may have more questions later. Can I take your name?","（しまった。姿は奪えても、記憶までは奪えない。この子の名前なんて……！）":"(Oh no. I can steal her form, but her memories stay with her. How would I know her name?!)","……どうした？　自分の名前だぞ？":"…Well? It’s your own name.","父親":"Dad","日和！　……日和、こんなところにいたのか！":"Hiyori! …Hiyori, there you are!","（ひより……？　私のこと？）":"(Hiyori…? Does he mean me?)","すみません。立花日和の父です。娘が何かしましたか？":"Excuse me. I’m Hiyori Tachibana’s father. Has my daughter done something?","いえ。白髪で、獣のような耳のある女を捜しています。娘さんに見かけなかったか伺っただけです。":"No, sir. We’re looking for a white-haired woman with animal ears. We just asked if she’d seen her.","でしたら、こちらが私の連絡先です。……日和、手が冷えきってるじゃないか。":"Here’s how to reach me, then. …Hiyori, your hands are like ice.","もう遅いですし、続きは明日、うちに来ていただけませんか。":"It’s getting late. Could you come by our house tomorrow for the rest?","わかりました。……お二人とも、気をつけてお帰りください。":"Understood. …You two get home safe.","さあ、日和。帰ろう。":"Come on, Hiyori. Let’s go home.","……うん。":"…Okay.","第二話　公園　／　木陰":"Ep. 2 · Under the Trees","第一話　木漏れ日の社":"Episode 1 • Sunlit Shrine","第二話　研究所一階":"Ep. 2 · Lab 1F","第二話　研究所正門":"Ep. 2 · Lab Gate","第二話　夜の公園":"Ep. 2 · Park at Night","閑話　立花家の昼下がり":"Interlude · An Afternoon at Home","第四話　病院・医療品の配達":"Ep. 4 · Medical Delivery","立花家　自宅":"Tachibana Home","自由散策　立花家の前":"Free Roam · Outside Home","第三話　事情聴取の準備":"Ep. 3 · Prepare for Questioning","続きから":"Continue","第四話　病院・出口へ":"Ep. 4 · Leave the Hospital","第四話　佐藤理沙の家":"Ep. 4 · Risa Sato’s Home","第四話　理沙の家へ":"Ep. 4 · Go to Risa’s","記録なし":"No save","日和、起きてるか？　……卵、もう一つ焼くぞ。":"Hiyori, you awake? …I’ll fry another egg.","ん……。まぶしい……。ここ、どこ……？":"Mmm… So bright… Where am I?","おいおい、自分の家だろう。昼をとっくに過ぎてるぞ。よく寝たなあ。":"Come on, you’re home. It’s well past noon. You really slept in!","（そうだ。昨日、あの子のお父さんに連れられて、ここへ……）":"(Right. Her father brought me here last night…)","お昼過ぎ！？　……あの、お父さん、仕事は？":"Past noon?! Um, Dad, what about work?","行けないんだ。朝から軍の車が回ってきて、何度も放送してたよ。":"Can’t go. Army trucks have been driving around broadcasting the news all morning.","危険生物に対処するために、軍が戒厳令を出した。セクター７は丸ごと封鎖だそうだ。":"The military declared martial law over some dangerous creature. All of Sector 7 is sealed off.","……昨日、公園で兵隊さんが捜してた、あの……？":"…The one the soldiers were looking for in the park last night?","ああ。検問所を越えられないから、父さんは職場に行けない。お前も学校には行けないよ。":"Yeah. I can’t get past the checkpoint to work. You can’t get to school either.","じゃあ、今日はずっと家にいるの？":"So you’ll be home all day?","今日だけじゃないさ。外出自粛令が出てる間は、ずっとここにいるよ。":"Longer than that. I’ll be here until they lift the stay-at-home order.","……そんなに心細かったのか？　ほら、父さんの分もやるから、温かいうちに食べな。":"…Were you that lonely? Here, have mine too. Eat up while it’s hot.","……ありがとう、お父さん。":"…Thanks, Dad.","（この人の前では、日和の顔でいなくちゃ。……まずは外の様子を探ろう。）":"(I have to look like Hiyori around him. First, let’s see what’s going on outside.)","攻撃態勢中は家に入れません。追手を振り切ってください":"Lose your pursuers before going home.","二つ結びの姿でないと家に入れません":"Switch to the twin tails form to enter.","第五話　／　国立研究所へ":"Ep. 5 / Head to the National Lab","第四話　／　南西の団地へ":"Ep. 4 / Southwest Apartments","自由散策　／　立花家の前":"Free Roam / Outside Home","保存できないため今回のみ有効です":"Couldn’t save. Valid this session only.","日和！　なんだその格好は、破廉恥な！　今すぐ着替えてきなさい！":"Hiyori! Have some decency! Go change right now!","（ワンピースの水着くらいで、大げさだなあ……。）":"(All this fuss over a one-piece swimsuit…)","じゃあ、この格好で……どうだ、強そうでしょ！":"Then how about… this! Pretty tough, huh?","こらっ、日和！　誰がポーズを取れと言った！　今すぐ着替えなさいっ！":"Hiyori! Who said anything about striking a pose? Go change this instant!","日和、その格好、一体どうしたんだ？　まさか看護婦に成りすまして、医薬品をくすねようとか考えてないだろうな。":"Hiyori, what’s with the outfit? You’re not planning to pose as a nurse to steal medicine, are you?","や、やだなあ、お父さん。お薬を盗んだりするわけないでしょ！":"C-come on, Dad. I’d never steal medicine!","（……当たらずとも遠からず、ね。欲しいのはお薬じゃなくて、軍の情報だもの。）":"(…Close. What I’m after is military intel.)","日和、お前、研究者になりたかったのか？":"Hiyori, you want to be a scientist?","えっ？　ああ……うん。まあ、そんなところ、かな。":"Huh? Oh… Yeah, something like that.","そうか。……何はともあれ、早く終わってほしいな、この戒厳令も。":"I see. …Well, I hope they lift martial law soon.","日和、その格好……軍が捜してる危険生物と同じじゃないか！　見間違えられたらどうする。今すぐ着替えなさい。":"Hiyori, you look just like that creature the army’s after! What if they mistake you for her? Change now.","（見間違いじゃないんだけど……。自分の好きな格好くらい、自由にさせてよね。）":"(They’d be right, actually… Can’t I wear what I like?)","あれ？　その制服、よその学校のだろう。どうして日和が持ってるんだ？":"Isn’t that another school’s uniform? How did you get it?","あっ、これ？　友達に借りたの。お互いの制服、着てみたいねって話になって……。":"Oh, this? I borrowed it from a friend. We wanted to try on each other’s uniforms…","そんなに肩を出して……。父さんは、ちょっとはしたないと思うぞ。その格好はやめなさい。":"Your shoulders are bare… That’s a bit improper if you ask me. Go change.","へえ、肩が見えただけで大騒ぎ？　じゃあ、明日はもっとびっくりさせちゃおうかな。":"All that fuss over my shoulders? Maybe I’ll give you a real shock tomorrow.","……そのリボン、懐かしいな。亡くなった母さんも、よくそんな格好で仕事に出かけてたよ。":"…That ribbon brings back memories. Your mother used to wear that to work.","玄関で「行ってきます」って笑ってさ。……ごめんな、ちょっと目が……。":"She’d smile at the door and say, “See you later.” …Sorry, my eyes…","えっ、お父さん……！　ご、ごめんね。すぐ着替えてくるから！":"Dad…! I-I’m sorry. I’ll go change right now!","よく似合ってるよ。……毎朝、その姿で学校へ行くのを見送ってたのにな。":"You look lovely. …I used to see you off to school in that every morning.","学校に行かせてやれなくて、ごめんな、日和。":"I’m sorry I can’t send you to school, Hiyori.","お父さんのせいじゃないよ。また行ける日がきっと来るから。その時は、いつもみたいに送り出してね。":"It’s not your fault, Dad. I’ll go back someday. When I do, see me off like always, okay?","第一話　神社":"Ep. 1 · The Shrine","第二話　研究所からの脱出":"Ep. 2 · Lab Escape","第三話　事情聴取":"Ep. 3 / Questioning","第四話　病院の事件":"Ep. 4 · Hospital Incident","第五話　罠":"Ep. 5 · The Trap","最終話　セクター７脱出":"Finale · Escape Sector 7","戻る":"Back","どの話にするんだ？":"Which episode?","なんでもない。":"Never mind.","そうか...":"I see…","この服どう？":"How do I look?","クリアした話を遊ぶ":"Replay an episode","第三話　事情聴取を始める":"Ep. 3 · Start Questioning","第四話　久しぶりの誘いを始める":"Ep. 4 · An Invitation at Last","第五話　研究所へ向かう":"Ep. 5 · Head to the Lab","第五話「罠」を始める":"Ep. 5 · Start The Trap","どうしたんだ日和？":"What’s up, Hiyori?","昼":"Day","夜":"Night","立花家　／　ベッド":"Home / Bed","まで休みますか？　HPと妖力が全回復します。":" — Rest until then? Fully restores HP and spirit.","休む":"Rest","立花家　／　":"Home / ","　　 妖力 ":"   Spirit ","　　全回復しました。":"   Fully restored.","休まない":"Stay up","（寝ている場合じゃない。日和のことを調べなきゃ。）":"(No time for sleep. I need to learn about Hiyori.)","ベッドで休む":"Rest in bed","父親と話す":"Talk to Dad","外に出る":"Go outside","立花家　":"Home ","玄関から外へ":"Exit through the front door","] 衣装":"] Outfit","学生証":"Student ID","本棚":"Bookshelf","\u003cem>✓ 完了\u003c/em>":"\u003cem>✓ Done\u003c/em>","本棚を調べる":"Check bookshelf","父親に聞く":"Ask Dad","窓の左の本棚を調べ、食卓の父親に話を聞こう":"Check the bookshelf left of the window. Talk to Dad at the table.","どれを調べよう？":"What should I check?","どうした、日和。何か気になることでもあるのか？":"What’s up, Hiyori? Something on your mind?","日和、待ちなさい！　軍の人が来るまで、絶対に家を出るなって言われただろう。":"Wait, Hiyori! They said we have to stay inside until the army gets here.","第三話　／　３０分後　　誰かが扉を叩いている":"Ep. 3 / 30 minutes later · A knock at the door","澤村　／　尋問　":"Sawamura / Question ","・３":"/3","澤村":"Sawamura","見つけた":"Found you.","矢印キーで選択　Enter で回答　／　一度でも誤ると拘束されます":"Arrows to select · Enter to answer / One mistake means arrest","正体が発覚した　／　調査から再開":"Exposed / Restart investigation","第三話　事情聴取　　了":"Ep. 3 · Questioning Complete","ん？　携帯に通知だ。……軍から？":"Hm? A message on my phone. …From the military?","軍からの通知":"Military Notice","立花様。本通知の到着から３０分後、事情聴取のためご自宅を訪問します。ご家族全員、決して外に出ないでください。":"Tachibana household, we will arrive for questioning 30 minutes after receipt of this notice. All family members must remain indoors.","日和、公園の件だ。あと３０分で軍の人が来る。絶対に家から出るなってさ。":"Hiyori, it’s about the park. The army’s coming in half an hour. Nobody’s to leave the house.","学生証、出しておきなさい。聞かれそうなことも、今のうちに思い出しておくんだぞ。":"Get your student ID ready. Think about what they might ask you.","う、うん。準備しておくね。":"O-okay. I’ll get ready.","（顔も声も日和なのに、この子のこと、名前しか知らない……。家族のことを聞かれたら、どうしよう。）":"(I have Hiyori’s face and voice, but all I know is her name… What if they ask about her family?)","（本棚に手がかりがあるかも。お父さんにも、さりげなく聞き出してみよう。）":"(Maybe there are clues on the bookshelf. I’ll see what I can get out of Dad without making him suspicious.)","学籍番号　24-E-576　　氏名　立花日和":"ID 24-E-576   Hiyori Tachibana","所属　第9セクター第3国立高校普通科　　生年月日　新暦45年9月14日":"Sector 9 · National High 3 · General Studies   Born Sep 14, Year 45","（住んでるのは第７セクターだけど、学校は第９。間違えないようにしなきゃ。）":"(She lives in Sector 7, but goes to school in Sector 9. Better remember that.)","家族のアルバム":"Family Album","写真の裏書き":"Back of a photo","日和、初めての海。波が怖くて、父さんの背中にしがみついたまま。":"Hiyori’s first trip to the sea. Scared of the waves, she clung to Dad’s back the whole time.","左から、父・立花修一、日和、母・立花千夏。撮影はおばあちゃん。":"From left, Dad (Shuichi Tachibana), Hiyori, Mom (Chinatsu Tachibana). Photo by Grandma.","（この人がお母さんか。笑うと目元が日和にそっくり。）":"(So that’s her mother. When she smiles, her eyes look just like Hiyori’s.)","母の料理ノート":"Mom’s Recipe Book","千夏のメモ":"Chinatsu’s note","うちの卵焼き。卵は二つ、お砂糖は小さじ一杯。日和の分だけ、仕上げに蜂蜜を少し。":"Our rolled omelet. Two eggs, one teaspoon of sugar. Finish Hiyori’s portion with a little honey.","修一の書き込み":"Shuichi’s note","蜂蜜は火を止めてから。千夏、やっと日和に「お母さんの味だ」って言ってもらえたよ。":"Add the honey after turning off the heat. Chinatsu, Hiyori finally said it tastes just like yours.","母の思い出":"Memories of Mom","ねえ、お父さん。私、お母さんと最後に何を話したのかな。どうしても、そこだけ思い出せなくて。":"Hey, Dad. What was the last thing I said to Mom? That’s the one thing I just can’t remember.","「帰りにプリンを買ってきて」だったよ。母さんが仕事帰りに乗ったバスが、事故に遭ってな……。":"“Bring me some pudding on your way home.” Her bus crashed on the way back from work…","あの事故で母さんを亡くしたとき、お前はまだ６歳だ。思い出せなくたっていいんだよ。":"You were only six when we lost her in that crash. It’s okay if you don’t remember.","……そっか。教えてくれて、ありがとう。":"…I see. Thanks for telling me.","父の日の贈り物":"Father’s Day Gift","ねえ、今まで私があげたもので、一番うれしかったのって何？":"Hey, of all the gifts I’ve given you, which one made you happiest?","そりゃあ、初めて父の日にくれた黄色い傘だよ。父さんがいつも傘をなくすから、目立つ色にしたんだろ？":"That yellow umbrella, your first Father’s Day gift. I always lost my umbrellas, so you picked a bright one, right?","あの傘だけは一度もなくしてないぞ。今でも雨の日は、あれで仕事に行くんだ。":"I’ve never lost that one. I still take it to work when it rains.","軍の研究所から参りました、澤村と申します。こちらは助手です。少々お時間をいただきますよ。":"Sawamura, military research lab. This is my assistant. We’ll take a little of your time.","（あの声……！　地下の牢に来た男だ。どうしてここまで……。）":"(That voice…! The man from the cell. Why did he come all this way?)","立花さん。奥様に先立たれてから、男手ひとつでよくここまで娘さんを育てられましたね。いや、実に感服しました。":"Mr. Tachibana. Raising your daughter alone after losing your wife… I must say, I’m impressed.","はあ……。あの、公園のことでいらしたんですよね？":"Well… You’re here about the park, right?","かつて、この地に日本という国があった。日本政府は解体され、今や日本は東アジア連邦の一自治共和国です。":"There was once a country here called Japan. Its government was dissolved. Now Japan is an autonomous republic of the East Asian Federation.","当時の出生率は、目を覆うほど低かった。それでも独り身こそ自由で賢い生き方だと、独身者を持ち上げた。堕落の極みですよ。":"The birth rate was appallingly low. Yet they praised the single life as the smart path to freedom. Utter decadence.","……すみません。うちの娘と、何の関係が……？":"…Excuse me, what does this have to do with my daughter?","そんな国で信仰されていた神道も、つくづくくだらない。石や木にまで神が宿るそうじゃないですか。":"Their Shinto faith was equally absurd. Spirits living in rocks and trees, of all things.","神社など、古びた木箱に縄をかけただけのものだ。あんな所に頭を下げて、いったい何になる？":"A shrine is just an old wooden box wrapped in rope. What good does bowing to it do?","（……あの社を、木箱だと？　駄目。爪が手のひらに食い込む。……息を吸って。声を、震わせるな。）":"(…He called my shrine a wooden box? Stop. My nails are digging into my palms. Breathe. Keep my voice steady.)","……取り消しなさ……っ。……あそこにはね、「この子が無事に生まれました」って、雨の中、何百段も上ってくる人がいるんです。":"…Take that ba— People climb hundreds of steps in the rain just to say, “My baby was born safe and sound.”","その人たちが、どんな思いで手を合わせたか……何も、知らないくせに。……笑わないで、ください。":"You have no idea what they felt as they put their hands together… Please, don’t laugh at them.","日和……お前、そんなに信仰熱心だったのか？":"Hiyori… I didn’t know you were so devout.","あっ……。ううん、ただ、そういう人もいるかなって……。":"Oh… No, I just thought some people might feel that way…","立花さん、カッコウの托卵をご存じですか。他の鳥の巣に卵を産みつけ、ひなを育てさせるんです。":"Mr. Tachibana, do you know how cuckoos lay their eggs in other birds’ nests and let them raise the chicks?","親鳥は、我が子がもう巣にいないことにも気づかない。……あなたも、偽物を娘だと信じているのでは？":"The parents never even notice their own chick is gone. …Could you be mistaking an impostor for your daughter?","何を馬鹿な！　日和は私の娘だ。いい加減にしてください！":"What nonsense! Hiyori is my daughter. That’s enough!","お二人とも、そこを動かないでください。":"Neither of you move.","玄関の外にも、すでに兵を配置してあります。これから娘さんを尋問します。返答次第では、この場で身柄を拘束します。":"There are soldiers at the door. I’ll question your daughter now. Depending on her answers, I may take her into custody on the spot.","お父さんは口を挟まないように。娘さんの答えが間違っていれば、あなたの顔を見ればわかりますから。":"Father, no interruptions. If she gets anything wrong, I’ll see it on your face.","君の学生証に記載された学籍番号は？":"What number is on your student ID?","通っている学校と学科を答えなさい。":"Name your school and course.","第9セクター第3国立高校普通科":"Sector 9 · National High 3 · General Studies","第7セクター第3国立高校普通科":"Sector 7 · National High 3 · General Studies","第9セクター第3国立高校理数科":"Sector 9 · National High 3 · Math & Science","第9セクター第2国立高校普通科":"Sector 9 · National High 2 · General Studies","君の生年月日は？":"When were you born?","新暦45年9月14日":"Sep 14, Year 45","新暦45年9月4日":"Sep 4, Year 45","新暦45年4月19日":"Apr 19, Year 45","新暦44年9月14日":"Sep 14, Year 44","お父さんのフルネームは？":"Your father’s full name?","立花修一":"Shuichi Tachibana","立花秀一":"Hideichi Tachibana","立花修司":"Shuji Tachibana","立花浩一":"Koichi Tachibana","亡くなったお母さんの名前は？":"Your late mother’s name?","千夏":"Chinatsu","千春":"Chiharu","千秋":"Chiaki","千穂":"Chiho","お母さんは、君の卵焼きにだけ、仕上げに何を加えていた？":"What did your mother add to your portion of the omelet at the very end?","蜂蜜":"Honey","牛乳":"Milk","みりん":"Mirin","バター":"Butter","お母さんが亡くなった事故で、乗っていたのは？":"What was your mother riding in the accident that killed her?","バス":"Bus","電車":"Train","タクシー":"Taxi","自転車":"Bicycle","お母さんを亡くしたとき、君は何歳だった？":"How old were you when you lost your mother?","６歳":"6 years old","４歳":"4 years old","８歳":"8 years old","１０歳":"10 years old","初めて父の日に贈ったものは？":"Your first Father’s Day gift?","黄色い傘":"Yellow umbrella","青い傘":"Blue umbrella","黄色いネクタイ":"Yellow tie","青いネクタイ":"Blue tie","おめでとう全部正解だ。クソが。":"Congratulations. All correct. Damn it.","……いずれ尻尾をつかんでやる。女狐が。":"…I’ll catch you by the tail someday, you vixen.","……行ったか。怖かったな、日和。":"…He’s gone. That was scary, wasn’t it, Hiyori?","お前が偽物なわけがない。母さんがいなくなってから、ずっと二人でいたんだ。父さんにはわかるよ。":"You could never be an impostor. It’s been just us two since we lost Mom. I’d know.","（あんなに信じてくれてるのに。……ごめんね、お父さん。）":"(He trusts me so much… I’m sorry, Dad.)","ベンチの男性":"Man on the Bench","あの銅像の向こうに、小さな石碑があったんだ。そこに何て彫ってあったと思う？":"There was a little stone marker beyond that statue. Guess what was carved on it?","……何て？":"…What?","「日本」。昔はここも、日本っていう国だったんだよ。":"“Japan.” This place used to be part of a country called Japan.","五十年ほど前かな。東アジア連邦と名乗る国が、一方的に日本を併合したんだ。俺たちの意向なんて、誰も聞きやしなかった。":"About fifty years ago, a country calling itself the East Asian Federation annexed Japan. Nobody asked us what we wanted.","子どもの頃、ばあさんがよく言ってたよ。いざという時には、神社の狐たちが俺たちを守ってくれるって。":"When I was little, Grandma always said the shrine foxes would protect us in times of trouble.","その狐たちは……どうなったの？":"Those foxes… what happened to them?","連邦軍にはなすすべもなかったそうだ。あの一族は、みんな戦に敗れて……全滅したって話だよ。":"They never stood a chance against the Federation army. They say the whole clan fell in battle. Every last one.","（五十年前……。最後に神社を訪ねてきたあの人と、縁側でお茶を飲んだのを覚えてる。）":"(Fifty years ago… I remember sharing tea on the veranda with the shrine’s last visitor.)","（軍が来るまで、あれが人間に会った最後だった。……ちょうど、五十年ほど前のことだわ。）":"(That was the last human I saw before the soldiers came… Just about fifty years ago.)","朝、エンジンをかけようとしたら、うんともすんとも言わないんだ。昨日まであんなに元気に走ってたのにさ。":"Tried to start the car this morning. Nothing. Ran like a dream yesterday.","フロントガラスを見たら、軍の接収通知だよ。戒厳令で、車を使ってこの区画から脱走する奴が出ないように、動かなくしたんだと。":"Found an army seizure notice on the windshield. They disabled it so nobody could drive out of the district under martial law.","先週、ようやくローンを払い終えたんだぜ？　……せめて、満タンにしたガソリン代くらい返してくれよな。":"I just paid it off last week! …They could at least pay me back for that full tank.","ベンチの女性":"Woman on the Bench","あっ……その白い髪に、その耳。あなた、通りに貼ってある手配書の人でしょう？":"Oh… White hair, those ears. You’re the one on the wanted posters, aren’t you?","そんな顔しなくても大丈夫よ。軍に通報する気なんてないから。":"Don’t look so worried. I won’t call the army.","……どうして？　私が誰だか、分かってるんでしょう？":"…Why? You know who I am, right?","だって、あの手配書、隅まで読んでも賞金のことなんか一言も書いてないのよ。":"I read every inch of that poster. Not a word about a reward.","それに私、軍が大っ嫌いなの。タダであいつらの手伝いなんて、まっぴらだわ。":"Besides, I hate the army. No way I’m helping them for free.","軍の指揮所が研究所に移ったって聞いて、今朝、病院に行ってみたのよ。":"I heard the army moved its command post to the lab, so I tried the hospital this morning.","そしたら今度は「事件の捜査のため閉鎖中」って張り紙一枚。再開の日も書いてないの。":"This time there was just a sign saying “Closed for investigation.” No reopening date.","こっちはもう何週間も待ってるのよ。いったいいつになったら診てもらえるのかしら。":"I’ve been waiting for weeks. When will I ever see a doctor?","今日、やっと病院の予約が取れてたのよ。なのに、入口で追い返されちゃった。":"I finally had a hospital appointment today. They turned me away at the door.","軍の指揮所にするから、患者は入れませんって。じゃあ、私たちはどこで診てもらえばいいのよ。":"No patients allowed. The army needs a command post, they said. Where are we supposed to go?","市民が軍に通報しました":"A civilian alerted the army","] 姿奪い　":"] Form Theft ","姿奪い　女性市民の2.5m以内で使用":"Form Theft · Within 2.5 m of a female civilian","獲得　":"Gained ","姿を奪いました":"Form stolen","　兵士に目撃された！":" A soldier saw you!","　今回のみ有効":" This session only","遠距離兵":"Rifleman","近距離兵":"Melee","グレネード兵":"Grenadier","ここは今軍の指揮所になってるっす。お医者さんと看護師しか部外者は入れないっすよ。":"It’s a military command post now. Only doctors and nurses can come in from outside.","今研究所から危険生物が逃げ出してみんなピリピリしてるっす。":"Some dangerous creature got out of the lab. Everyone’s on edge.","人に化けられるとか何とかでとにかくやばいらしいっす。":"They say it can look human or something. Bad news.","特に検問所には絶対近づかないでほしいっす。":"Whatever you do, stay clear of the checkpoints.","近づくものは問答無用で殺せって指示が出ているらしいっすよ":"Word is they’ve got orders to shoot anyone who comes near, no questions asked.","病院":"Hospital","なんで？":"Why?","分かりました。":"Got it.","すみません！":"Sorry!","気いつけろよ。":"Watch it.","何でですか！？":"Why not?!","見ればわかるだろ。なんのために俺がいると思ってるんだ。":"Isn’t it obvious? What do you think I’m here for?","白衣を着ている者以外は通すな。それが決まりだ。":"No lab coat, no entry. Those are the rules.","そもそも今は不要不急の外出禁止だろ。見学にでも来たつもりか？":"You’re only allowed out for essentials. What is this, a sightseeing trip?","見せもんじゃねーんだ。とっとと家に帰んな！":"Nothing to see here. Get home!","病院の警備兵":"Hospital Guard","ん？　その白い着物に赤い袴……どっかで見た気がするんすよね。どこだったかなあ……。":"Hm? White kimono, red hakama… I’ve seen that somewhere. Where was it…?","ほら、軍が捜してる危険生物。こんな格好をしてるんでしょう？":"That creature the army’s after. She dresses like this, right?","あっ！　そうっす、今朝の手配書！　……って、ええっ！？　知っててその格好してるんすか！？":"Oh! Right, this morning’s wanted poster! …Wait, you knew and you wore that anyway?!","その格好はまずいっす！　お願いだから、すぐ着替えてください！　検問所の連中に見られたら、弁解する前に撃たれちまうっすよ！":"That outfit’s trouble! Please go change now! The checkpoint guards will shoot before you can explain!","研究所の警備兵":"Lab Guard","その装束……！　動くな！　両手を上げろ！":"Those robes…! Freeze! Hands up!","ま、待って！　ただのドッキリです！　びっくりするかなって……ごめんなさいっ！":"W-wait! It’s just a prank! I thought I’d give you a scare… I’m sorry!","……命が惜しくないのか、お前。今度やったらセクター120送りだぞ。":"…You got a death wish? Next time you’re off to Sector 120.","セクター120……？　そこって、どんな所なんですか？":"Sector 120…? What’s it like there?","この世の地獄だ。つい最近も、ここの地下で危険生物を逃がした看守が一人、あそこに送られた。":"Hell on earth. They just sent a jailer there for letting that dangerous creature escape from our basement.","あ、あはは……。それは、その……お気の毒に。":"Ah, haha… That’s… rough.","（あの看守か……。さすがに、笑うに笑えないわね……）":"(That jailer, huh… I really can’t laugh about that…)","（あの事件のあと、軍の指揮所は研究所に移された。）":"(After the incident, the military moved its command post to the lab.)","（病院のほうは、事件の捜査のために閉鎖されたまま。……もう、ここにアモノフはいないのね。）":"(The hospital’s still closed for the investigation… Amonov’s gone.)","銅像":"Statue","銅像の銘板":"Statue Plaque","東アジア連邦共和国　建国の父\nこの銅像は、東アジア連邦共和国の建国を導いた人物の功績をたたえ、その姿を後世に伝えるために建立された。":"Founding Father of the East Asian Federation\nThis statue honors the man who led the founding of the East Asian Federation and preserves his likeness for future generations.","（東アジア……連邦共和国？　聞き慣れない名ね。神社に来る人たちは、この国を「日本」って呼んでいたはずだけど……）":"(East Asian… Federation? Never heard that name. People at the shrine always called this country Japan…)","イワン":"Ivan","沢渡、お前を待っていたぞ。":"Sawatari, I’ve been waiting for you.","澤村所長が中で待ってる。早く入れ。":"Director Sawamura’s waiting inside. Hurry in.","沢渡、何しに来た？　澤村所長から今日は休めと言われてるんだろう。":"Sawatari, why are you here? Didn’t Director Sawamura give you the day off?","だったら、言われたとおり休め。病院であんな目に遭ったばかりだろうが。":"Then take the day off like he told you. After what you went through at the hospital…","待て。白衣を着たって駄目だ。お前、ここの研究員じゃないな。":"Hold it. The lab coat won’t fool me. You don’t work here.","えっ……どうして分かったの？":"Huh… How did you know?","ここの研究員の顔は全員、頭に入ってる。門番だからな。":"I know every researcher here by sight. I guard the gate.","理沙、澤村所長がお前を捜してるぞ。さっきから研究所の中で、ずっとお前にメッセージを送り続けてる。":"Risa, Director Sawamura’s looking for you. He’s been messaging you nonstop from inside the lab.","（えっ？　理沙のスマホ、確認してみよう……）":"(Huh? Better check Risa’s phone…)","理沙のスマホ":"Risa’s Phone","澤村　／　未読通知 99件":"Sawamura / 99 unread messages","（……全部、あいつから？）":"(…All from him?)","← → 選択　 Enter 決定":"← → Select   Enter Confirm","Enter で進む":"Enter to continue","会話を終える":"End conversation","二人で出る":"Leave together","自由散策に戻る":"Return to Free Roam","に入る":" · Enter","研究所に入る":"Enter lab","病院を調べる（入館にはナース服が必要）":"Check hospital (nurse uniform required)","閉鎖された病院を調べる":"Check closed hospital","理沙の家の扉を調べる":"Check Risa’s front door","ベンチの女性と話す":"Talk to woman on bench","ベンチの男性と話す":"Talk to man on bench","銅像を調べる":"Inspect statue","の警備兵と話す":" · Talk to guard","（入館には白衣が必要）":" (lab coat required)","申し訳ないっす！ここは今使えないっす！":"Sorry! You can’t use this right now!","おい！ここは立ち入り禁止だぞ！":"Hey! This area’s off limits!","検問所":"Checkpoint","交戦　転送 ":"Combat · Deploy ","交戦　増援 ":"Combat · Backup ","警戒　確認 ":"Alert · Checking ","巡回中":"On patrol","人":" targets","正体発覚":"Exposed","未発覚":"Undetected","攻撃態勢　接近中 ":"Hostile · Closing in ","交戦中　撃破 ":"Combat · Defeated ","交戦中":"In combat","　残り ":"   Left ","制圧確認中":"Confirming clear","増援待ち ":"Backup ","隊　あと ":" squads in ","国家解放戦線":"National Liberation Front","襲撃部隊":"Assault Squad","警備":" Guard","第":"Squad ","隊":" ","ミニガン兵":"Minigunner","巡回":"Patrol","発覚":"Spotted","後退射撃":"Firing on retreat","射撃":"Firing","追撃":"Pursuit","確認済":"Checked","捜索":"Search","見回し":"Scanning","待機":"Standby","魅了":"Charmed","ダウン":"Down","警戒":"Alert","警棒攻撃":"Baton strike","構え":"Aiming","発射準備":"Preparing","後退":"Back","装填":"Reload","主人公":"Player","分身 ":"Clone ","転送 ":"Deploy ","被弾":"Hit"," 被弾":" Hit","木漏れ日の社":"Sunlit Shrine","研究所・実験区画":"Lab · Test Wing","封鎖街区・逃走":"Escape the Lockdown","✓ 完了":"✓ Done","完了":"Done","病院に入る":"Enter hospital","研究所の警備兵と話す":"Talk to lab guard","病院の警備兵と話す":"Talk to hospital guard","検問所の警備兵と話す":"Talk to checkpoint guard","昼まで休みますか？　HPと妖力が全回復します。":"Rest until day? Fully restores HP and spirit.","夜まで休みますか？　HPと妖力が全回復します。":"Rest until night? Fully restores HP and spirit.","日和":"Hiyori","立花家":"Tachibana Residence","姿奪い":"Steal Form","増援待ち 1隊　あと ":"Backup 1 squad in ","視認中　1人　　発見まで ":"In sight of 1 guard   Detected in ","病院警備兵":"Hospital Guard","研究所警備兵":"Lab Guard","検問所警備兵":"Checkpoint Guard","受信メール　／　佐藤 理沙":"Inbox / Risa Sato","久しぶりにまた会わない？":"It's been ages. Want to catch up?","今日はお休みなの。よかったら、うちにおいでよ。":"I'm off today. Come over if you're free!","いつもの南西の団地、２０３号室ね。":"Same place, apartment 203 in the southwest complex.","第四話　／　久しぶりの誘い":"Episode 4 / An Old Friend","（検問所には兵士、街には私の手配書。……どうやってここを抜け出せばいいの？）":"(Soldiers at the checkpoints, my face on wanted posters all over town... How do I get out of here?)","……ん？　日和の携帯、光ってる。":"Hm? Hiyori's phone just lit up.","（佐藤理沙……「久しぶりにまた会わない？」か。日和の友達、なのかな。）":"(Risa Sato... “It's been ages. Want to catch up?” A friend of Hiyori's?)","（あの子の記憶があれば、こんなに悩まずに済むのに。……でも、この街に詳しい人なら、抜け道の一つくらい知ってるかもしれない。）":"(If only I had her memories. Still, someone who knows this town might know a way out.)","「うん、今から行くね」……送信。日和の顔で会いに行こう。":"“Sure, I'm on my way.” Sent. I'll go as Hiyori.","佐藤理沙":"Risa Sato","日和、こっちこっち。……ねえ、いきなりで悪いけど、尋問、大丈夫だった？":"Hiyori, over here! Sorry to dive right in, but... are you okay after that interrogation?","えっ……どうして、そのこと知ってるの？":"What? How did you hear about that?","澤村から聞いたの。「先日、立花さんのお宅にね」って。あいつ、得意げに話すんだもん。":"Sawamura told me. “I paid the Tachibanas a visit the other day...” So pleased with himself.","澤村って……理沙、あの人と知り合いなの？":"Sawamura? You know him, Risa?","向こうが勝手に話しかけてくるだけ。病院で顔を合わせるたびによ。":"He talks at me every time we cross paths at the hospital.","病院に入れるの？　軍の指揮所になったんじゃ……。":"You can get in? I thought the army made it their command post.","うん、今は医療関係者しか通してくれないよ。でも私、看護師でしょ？　職員は特別に入れるの。":"Only medical staff get in now. I'm a nurse, remember? I've got clearance.","（病院なら、封鎖のことも、兵士の配置も分かるかもしれない……）":"(The hospital... I could find out about the lockdown and where the troops are stationed.)","それより聞いてよ。あの人、「ちょっといいかな」って呼び止めて、結論にたどり着くまでに私の昼休みが終わるのよ。":"Get this. He stops me for “a quick word,” and by the time he gets to the point, my lunch break's over.","「要するに」って三回も言うの。ちっとも要約してないくせに！":"He says “in short” three times. There's nothing short about it!","ふふっ……分かる。途中で何の話だったか忘れそうになったわ。":"Ha, I know. Halfway through, I nearly forgot what we were talking about.","でもあれで国立研究所の所長だからね。下手に逆らえないのよ。":"Still, he runs the National Research Institute. I can't afford to get on his bad side.","そんな男が家にまで来たんでしょ。怖かったよね。……少しでも日和を元気づけたくて、今日、呼んだんだ。":"And he came right to your door. You must've been terrified. I asked you over to cheer you up a little.","……じゃあ、一つだけお願い、聞いてくれる？":"Then... could you do me one favor?","もちろん。私にできることなら。":"Of course. Anything I can do.","理沙のナース服姿、見てみたいな。仕事してる理沙を見たら、私も元気が出そうで。":"I'd love to see you in your nurse uniform. Seeing you all set for work might cheer me up.","……それで元気になるの？　変な日和。まあいいや、ちょっと待ってて。":"That'll cheer you up? You're a funny one, Hiyori. Okay, give me a minute.","えっ……？　ここ、どこ？　さっきまで私の部屋に……。":"Huh? Where am I? I was just in my room...","日和？　ねえ、何が起きてるの？":"Hiyori? What's going on?","……私は、日和じゃない。":"I'm... not Hiyori.","……え？　じゃあ、あなた、誰なの……？":"What? Then who are you...?","あなたは、ただ友達を心配してくれただけなのに。……ごめんなさい、理沙。":"All you did was worry about a friend. I'm so sorry, Risa.","（「少しでも日和を元気づけたくて」……そう言って、私をここに招いてくれたのに。）":"(“To cheer you up a little.” That's why she invited me here...)","（あのとき、ただ「ありがとう」って言って帰ればよかった。……ごめんね、理沙。）":"(I should've just thanked her and gone home. I'm sorry, Risa.)","第四話　／　南西の理沙の家へ　":"Ep. 4 / Risa's apartment, southwest ","　・　二つ結びで訪問":" · Wear Pigtails","（日和の顔で会わなきゃ）　[":"(I need Hiyori's face.) [","] 二つ結びに変更":"] Switch to Pigtails","第四話　／　佐藤理沙の家":"Episode 4 / Risa Sato's Apartment","（……理沙の声だ。私を励まそうとしてくれたのに……。軍が何を企んでいるのか、この姿で病院に行って探ろう。）":"(That's Risa's voice. She only wanted to cheer me up... I'll go to the hospital like this and find out what the army's planning.)","第四話　／　姿奪い":"Episode 4 / Stolen Form","「地雷系」の頭部と「ナース服」が使えるようになりました。":"Jirai Style head and Nurse Uniform unlocked.","自由散策　／　南西の団地":"Free Roam / Southwest Apartments","お待たせ。……ほら、これでいい？　なんだか家で着ると落ち着かないな。":"Sorry to keep you waiting. How's this? Feels weird wearing it at home.","日和？　どうしたの、そんな顔して。":"Hiyori? What's with that look?","……理沙。ちょっとだけ、目を閉じて。":"Risa... close your eyes for a moment.","あっ、すみません！　今は看護師さんでも、ナース服を着てないと中に入れない決まりなんすよ。":"Sorry! Even nurses have to be in uniform to get in now.","その格好じゃ通せないっす。お手数っすけど、着替えてからもう一度来てください。":"Can't let you through like that. Please change and come back.","（理沙の顔に、ナース服。両方そろえて出直さなきゃ。）":"(I need Risa's face and her nurse uniform before I come back.)","あれ？　うちの看護婦さんっすか？　見かけない顔っすね。ちょっと名簿を確認するんで、お名前、いいっすか？":"You work here? I don't recognize you. Can I get your name for the roster?","ええと、私は……その……。":"Um, I'm... well...","（この顔で「佐藤理沙です」なんて言えないし……。ほかの看護婦の名前なんて、知らないわよ！）":"(I can't say I'm Risa Sato with this face. I don't know any other nurses' names!)","……自分の名前が言えないんすか？　まさか、看護婦に成りすまして医薬品をくすねに来たコソ泥じゃないっすよね？":"Can't tell me your own name? You're not some thief dressed as a nurse to swipe medicine, are you?","ナース服を着ていても、本人だと確認できないと通せないっす。今すぐその服、着替えてきてください。":"Uniform or no, I need to verify your identity. Go change out of that right now.","ち、違います！　……失礼しましたっ！":"N-no! Sorry, I'll go!","あっ、佐藤さん！　お疲れさまっす。今日はお休みじゃなかったんすか？":"Oh, Ms. Sato! Good to see you. Isn't today your day off?","ちょっと病棟に用があって。……通ってもいい？":"I've got something to do in the ward. May I come in?","もちろんっす！　お通りください、理沙さん。":"Of course! Right this way, Risa.","（うまくいった。軍がここを指揮所にしてるなら、封鎖を抜ける糸口があるはず……）":"(It worked. If the army's based here, there must be a clue to getting past the blockade.)","医師":"Doctor","佐藤さん！　ちょうどよかった。この医療箱を奥の病室まで届けてくれないか。":"Ms. Sato! Perfect timing. Could you take this kit to the room at the back?","滅菌ガーゼと点滴の交換分が入ってる。床の矢印に沿って北東の角の特別病室まで行って、中の先生に直接渡してくれ。":"Sterile gauze and fresh IV bags. Follow the floor arrows to the private room in the northeast corner. Hand it straight to the doctor inside.","はい、お預かりします。":"Of course. I'll take it.","（中まで兵士が巡回してる。近くで顔を見られたらまずい。術も使わずに通り抜けよう。）":"(Soldiers patrol inside too. I can't let them see my face up close. Better avoid magic.)","失礼します。頼まれていた医療品をお届けに来ました。":"Excuse me. I have the supplies you requested.","澤村の助手":"Sawamura's Assistant","ありがとう、佐藤さん。ちょうどガーゼを替えるところだったの。そこに置いてくれる？":"Thanks, Ms. Sato. I was just about to change his dressings. Set it there, please.","（この人……澤村と一緒に、日和の家に来た人だ。）":"(She came to Hiyori's house with Sawamura.)","あの……その方、ずいぶんひどいお怪我ですね。":"Oh... he's badly hurt, isn't he?","この前のセクター57のテロ、覚えてる？　この人、あのとき巻き込まれたの。":"Remember the attack in Sector 57? He was caught in it.","まだ痛む？　……無理にしゃべらなくていいからね。":"Still hurts? Don't try to talk.","でも、どうして研究所の方が手当てを？　病院の先生は……。":"But why is someone from the institute treating him? Where are the hospital doctors?","……声を落として。あの事件を起こした組織の一員が、医者に成りすましているかもしれないの。":"Keep your voice down. One of the attackers may be posing as a doctor.","誰が紛れ込んでいるか分からないうちは、民間の先生にうかつに治療を任せられない。特に、現場を見たこの人はね。":"Until we know who's slipped in, we can't risk civilian doctors treating him. Especially since he's a witness.","だから、私が診てるの。研究所では所長の助手だけど、ちゃんと国家試験に受かって医師免許も持ってるのよ。":"So I'm taking care of him. I assist the director at the institute, but I passed my boards. I'm a licensed doctor.","（成りすまし、か……。よりによって私に、そんな話を。）":"(An impostor... Of all the people to tell.)","そうだ、佐藤さん。澤村所長、またあなたを呼び止めて長話してるでしょう。":"By the way, Ms. Sato, has Director Sawamura been talking your ear off again?","この間も、お昼を食べ損ねてたじゃない。つらかったら、いつでも私を頼って。私から所長に言うから。":"You missed lunch the other day. If it gets to be too much, come to me. I'll talk to him.","……じゃあ、今、頼ってもいいですか？":"Then... could I ask you for help right now?","今？　ええ、もちろん。どうしたの？":"Right now? Of course. What's wrong?","ほんの少しだけ、目をつむっていてほしいんです。":"I'd like you to close your eyes for just a moment.","目を？　……ふふ、変なお願いね。こうでいいのかしら。":"My eyes? Ha, what a funny request. Like this?","第四話　／　病院で軍の情報を探る　":"Ep. 4 / Gather intel at the hospital "," m　・　":" m · ","入口の警備兵と話す":"Talk to the entrance guard","地雷系 ＋ ナース服で訪問":"Wear Jirai Style + Nurse Uniform","正体が発覚した　／　医療品の配達から再開":"Cover blown / Restarting delivery","例の女狐を見つけた":"We've found the fox!","出口まで ":"Exit ","特別病室 01 まで ":"Private Room 01 "," m　／　兵士まで ":" m / Nearest soldier ","負傷兵":"Wounded Soldier","……先生？　今、二人……おい、あんた、先生に何をした！":"Doctor? There were two... Hey, what did you do to her?!","誰か！　警備を……！　こちら特別病室、侵入者が……":"Help! Security! Private room, there's an intruder...","しっ。傷が開くわ。……少しだけ、眠っていて。":"Shh. You'll open your wounds. Sleep for a bit.","（……眠ったみたい。今はまだ、理沙の姿に戻っておこう。）":"(He's asleep. Back to Risa's form for now.)","第四話　／　特別病室 01":"Episode 4 / Private Room 01","「二つ団子結び」の頭部と「白衣」が使えるようになりました。":"Double Buns head and Lab Coat unlocked.","（白衣も手に入った。あの兵士が目を覚ます前に、正面の出口から病院を出よう。）":"(I've got the lab coat. Better leave by the front exit before that soldier wakes up.)","……っ！　今の、銃声？":"Was that... gunfire?","振り向くな。両手を頭の上に置け。ゆっくりだ。":"Don't turn around. Hands on your head. Slowly.","先生……？　さっき私に医療箱を渡した……。":"Doctor? You gave me the medical kit...","そうだ。手はそのまま。目だけで周りを見てみろ。":"That's right. Keep your hands there. Look around. Eyes only.","（廊下を巡回していた兵士が……みんな倒れてる！）":"(The soldiers on patrol... They're all down!)","武装した男":"Armed Man","東西の通路、確保。正面も押さえた。これで病院は俺たちのものだ。":"East and west corridors secure. We've got the front too. The hospital's ours.","外にいた門番を連れてきた。":"Brought the guard in from outside.","佐藤さん……すみません。俺、ここの守りを任されてたのに……。病院、守れなかったっす。":"Ms. Sato... I'm sorry. I was supposed to protect this place. I let everyone down.","看護師も全員、中央の廊下へ。膝をついて、両手は頭の後ろだ。撮影を始める。":"All nurses to the main hall. On your knees, hands behind your heads. Start recording.","……回ってるぞ。":"We're rolling.","我々は、国家解放戦線。東アジア連邦政府に告げる。":"We are the National Liberation Front. This message is for the government of the East Asian Federation.","連邦は他国の主権を踏みにじり、軍を送り込み、幾つもの国を一方的に併合した。":"The Federation trampled on other nations' sovereignty, sent in its armies and annexed country after country by force.","我々の故郷も、今では地図の上に番号しか残っていない。この病院の占拠は、連邦への抗議だ。":"All that's left of our homeland on the map is a number. We occupy this hospital in protest.","一週間以内に、セクター１２０に囚われている我々の同志を全員解放せよ。":"You have one week to free all our comrades held in Sector 120.","期限までに要求が受け入れられなければ、ここに映っている人質を全員殺す。":"Fail to meet our demands by then and we'll kill every hostage you see here.","……撮影を止めろ。門番と、そこの看護師は奥の病室へ連れていけ。":"Cut. Take the guard and that nurse to the room at the back.","戦線の男":"Front Fighter","ここだ。ベッドの前まで歩け。":"Here. Walk up to the bed.","そこに膝をつけ。手は頭の後ろに戻せ。":"Kneel there. Hands back behind your head.","……う……。お前、その顔……覚えてるぞ。":"Ugh... You. I remember that face.","セクター５７でテロを起こした連中だ！　よくも、俺の仲間を……！":"You're the ones who attacked Sector 57! My friends... How could you?!","あいつらの仇を……！":"I'll avenge them...!","……っ！":"Ah!","お前らもああなりたくなかったら、おとなしくしていろ。":"Keep quiet unless you want to end up like him.","……セクター５７のテロ、あなたたちが起こしたの？":"Was it you who carried out the terror attack in Sector 57?","テロじゃない。解放のための抵抗だ。俺たちはセクター５５から８０までを、一つの独立国家にする。":"It was resistance. We're fighting for freedom. We'll unite Sectors 55 through 80 as one independent nation.","５７じゃ、連邦の役人に逆らえば、その晩に家族ごと連れていかれた。":"In 57, if you defied a Federation official, they'd take your whole family away that night.","学校で故郷の言葉を話すなと命じられた。祭りも禁じられた。祖父の墓に刻んだ名前まで削られたんだ。":"They banned our language at school. Outlawed our festivals. They even scraped the name off my grandfather's grave.","あれが連邦の言う「統合」だ。俺たちにしてみりゃ、文化浄化だよ。":"The Federation calls it “integration.” We call it cultural cleansing.","……それで、あの兵士たちと戦ったのね。":"So that's why you fought those soldiers.","ああ。軍との銃撃戦で仲間が何人も捕まった。みんな、セクター１２０に移された。……もう質問は終わりだ。":"Yeah. The army took a lot of us in the firefight. They moved them all to Sector 120. Enough questions.","（小声で）……ねえ。あの人たち、仲間を取り戻したいのよね。なんとか話し合いで切り抜けられない？":"(Whispering) They want their friends back, right? Couldn't we talk our way out?","（小声で）無理っすよ。あいつら、話の通じる連中じゃない。……軍だって、要求をのむわけがないっす。":"(Whispering) No chance. You can't reason with them. And the army won't give in.","最後は俺たち人質ごと、ここを制圧するんすよ。……俺、何のために軍に入ったんだろ。":"They'll storm the place with us still inside. Why did I even enlist?","……どうして、兵士になったの？":"Why did you become a soldier?","俺、こことは別の自治共和国の出なんす。セクター９８に、お袋を一人残してきてて。":"I'm from another autonomous republic. I left Mom alone back in Sector 98.","連邦軍なら、毎月ちゃんと仕送りできる。お袋を食わせていけるって思って、志願したんすよ。":"I volunteered because the Federation army pays regularly. I figured I could send enough home to keep her fed.","……せめて最後にもう一回くらい、母さんに会いたかったなぁ。":"Wish I could've seen Mom one last time.","……最後にすることないわ。私に、考えがあるの。":"This doesn't have to be the end. I've got an idea.","私、佐藤理沙じゃない。あなたたちが捜してる、あの白い耳の妖狐よ。":"I'm not Risa Sato. I'm the white-eared fox you're all hunting.","は……？　あの、手配書の……！？　だ、だって、どう見ても佐藤さんじゃ……。":"What?! The one on the posters? But you look exactly like Ms. Sato...","しっ。……人に化けられるの。私があいつらを引きつける。その間に、あなたが人質を全員逃がして。":"Shh. I can take human form. I'll draw them away. You get every hostage out.","そんな、急に妖狐だなんて……。本当に一人で、あいつらを？":"You're a fox? Just like that? Can you really take them all on alone?","あなたはみんなを連れて、ここから出るの。それで……お母さんに会いに帰りなさい。":"Get everyone out. Then... go home and see your mother.","……正直、まだ信じられないっす。でも、ほかに手もない。……分かりました。みんな、俺が逃がすっす。":"Honestly, I still can't believe it. But it's all we've got. Okay. I'll get everyone out.","おい、そこの二人！　さっきから何をぼそぼそ話してる！":"Hey, you two! What are you whispering about?","（……もう、誰かの顔を借りて隠れるのはここまで。今度は、私がみんなを逃がす番よ。）":"(Enough hiding behind borrowed faces. It's my turn to get everyone out.)","正面の出口から病院を出る":"Leave through the front exit","北東の角の特別病室へ医療品を届ける":"Deliver supplies to the northeast private ward","　 ◆ 出口":" ◆ Exit","　 ◆ 病室":" ◆ Patient Room","正体が発覚した　／　病室から出口へ":"Cover blown / Restarting from the patient room","第四話　／　人質を逃がす":"Episode 4 / Free the Hostages","第四話　病院・人質を逃がす":"Ep. 4 / Hospital Rescue","第四話　国家解放戦線の指揮官":"Ep. 4 / National Liberation Front Commander","病 院 閉 鎖":"HOSPITAL CLOSED","立入禁止    /    NO ENTRY":"NO ENTRY","EPISODE 04　 /　 病院":"EPISODE 04 / Hospital","指揮官を倒す":"Defeat the commander","人質を逃がす":"Free the hostages","指揮官との戦闘から再開":"Restarting the commander fight","病院内の戦闘から再開":"Restarting the hospital fight","指揮官のHPをゼロにしろ":"Reduce the commander's HP to zero","国家解放戦線の戦闘員を倒せ　残り12人":"Defeat the Front fighters · 12 left","……応答しろ。誰か、聞こえないのか？　……まさか、十二人全員を、お前ひとりで……？":"Come in. Anyone? Don't tell me you took down all twelve by yourself...","その白い髪、その耳……。お前が、軍の言っていた女狐なのか？":"White hair, those ears... Are you the fox the army's after?","ええ。あの手配書、もう少し可愛く描いてほしかったけどね。":"Yes. Though I wish they'd made me a little cuter on that poster.","お前も軍に追われているはずだ。なぜ我々の邪魔をする！":"The army's after you too. Why get in our way?!","私、あなたたちのやり方が気に入らないの。":"I don't like the way you do things.","仲間を助けたいなら、どうして病室であの人を撃ったの？　あの人にだって、帰りを待ってる人がいたかもしれないのに。":"You want to save your friends. So why shoot that man in the ward? Someone might've been waiting for him to come home too.","そうか、味方にならないのならば死ね。":"I see. If you won't join us, die.","突入部隊「銃声はこっちだ！　病院内を確保しろ！」":"Assault Team “Shots came from here! Secure the hospital!”","妖狐（もう軍が来たの！？　隠れなきゃ……！）":"Fox (The army's here already?! I need to hide!)","妖狐（……今のうちに、あの助手の姿で……）":"Fox (Now's my chance to take the assistant's form...)","妖狐（門番の彼は……？　外で合流しよう。）":"Fox (Where's the gate guard? I'll meet him outside.)","第四話　／　病院前":"Episode 4 / Outside the Hospital","第四話　了　／　病院は閉鎖されました":"Episode 4 Complete / Hospital closed","あっ、先生！　ご無事だったんすね。中に戻るのは、まだ危ないっすよ。":"Doctor! You're safe! It's still dangerous to go back inside.","……私よ。さっき病室で、あなたに人質を頼んだ妖狐。":"It's me. The fox who asked you to get the hostages out.","えっ……！？　あんた、さっきまで佐藤さんの顔で……。声まで、先生とそっくりじゃないっすか！":"What?! You were Ms. Sato a minute ago... Even your voice sounds just like the doctor's!","ねえ、みんなは？　ちゃんと外に出られたの？":"What about everyone else? Did they get out?","はい！　看護師さんも患者さんも、全員無事っす。今は軍が保護してます。":"Yes! Nurses, patients, everyone's safe. The army's looking after them.","そう……。よかった……。":"Oh... thank goodness.","正確には一名を除いてだ。":"With one exception, to be precise.","沢渡、理沙ちゃんを見てない？":"Sawatari, have you seen Risa?","（沢渡……？　私を見てる。そうか、あの助手の名前だわ。）":"(Sawatari? He's looking at me. That must be the assistant's name.)","……いいえ。私も、外に出てからは見ていません。":"No. I haven't seen her since I got outside either.","おい、そこの……。":"Hey, you there...","……あいつの名前、何？":"What's his name again?","護衛兵":"Bodyguard","エルジャン・アモノフ一等兵です。":"Private First Class Yerzhan Amonov, sir.","アモノフ、お前、理沙ちゃん見てない？":"Amonov, have you seen Risa?","アモノフ":"Amonov","い、いえ！　自分も、見てないっす！":"N-no, sir! Haven't seen her either!","……チッ。お前たち、もう一度病院の中を捜索しろ。":"Tch. You men, search the hospital again.","はっ！":"Yes, sir!","ところで、アモノフ。どうやってあれだけの人質を逃がしたんだ？":"By the way, Amonov. How did you get so many hostages out?","それは……その、自分は、言われたとおりに……。":"Well, I... I just did as I was told...","……誰に？":"By whom?","あの、私も見ました。テロリストたちが仲間割れを始めたんです。":"I saw it too. The terrorists turned on each other.","廊下で銃声がして、見張りが病室を出ていって……。その隙に、彼がみんなを誘導してくれました。":"Shots rang out in the hall. The lookout left the room, and he took the chance to lead everyone out.","そ、そうっす！　先生に「今だ」って言われて、それで自分が先頭に立って……！":"Y-yes, sir! The doctor said “Now!” and I led the way...","ふ～ん。……そういうことか。":"Hmm. So that's how it happened.","沢渡。とりあえず、今日はもう休め。":"Sawatari, take the rest of the day off.","……はい。お疲れさまです。":"Yes, sir. Good night.","……行った。ああ、心臓が止まるかと思ったっす……。":"He's gone. I thought my heart was going to stop...","あの、俺……病室じゃ、もう母さんには会えないって、本気で思ってたんす。":"Back in that room... I really thought I'd never see Mom again.","帰ったら、ちゃんと顔を見せてあげてね。":"Make sure you go see her when you get home.","はい。……俺の命、救ってくれて、本当にありがとうございました。":"I will. Thank you so much for saving my life.","第四話　／　了":"Episode 4 / Complete","病院からの脱出":"Escape from the Hospital","エピローグ　新しい暮らし":"Epilogue / A New Life","エピローグ　木漏れ日の社":"Epilogue / Sunlit Shrine","エピローグ　立花家の朝":"Epilogue / Morning at the Tachibanas'","最終話　研究所からの脱出":"Finale / Escape the Institute","最終話　北検問所へ":"Finale / North Checkpoint","最終話　制御室":"Finale / Control Room","最終話　ゲート防衛":"Finale / Defend the Gate","最終話　ゲート開放":"Finale / Open the Gate","最終話　研究所の包囲網":"Finale / Institute Under Siege","最終話　研究所一階の戦闘":"Finale / First Floor Battle","第五話　国立研究所へ":"Ep. 5 / To the National Research Institute","第五話　研究所一階":"Ep. 5 / Institute 1F","第五話　地下隔離区画":"Ep. 5 / Underground Isolation Wing","第五話　地下戦闘":"Ep. 5 / Underground Battle","第五話　／　追手を振り切って研究所へ":"Ep. 5 / Lose your pursuers and reach the institute","第五話　／　国立研究所の正面入口へ　":"Ep. 5 / Institute main entrance ","第五話　／　罠":"Episode 5 / The Trap","（この音……沢渡の携帯？　よりによって、あいつからだ。）":"(That sound... Sawatari's phone? Of all people, it's him.)","澤村　／　通話":"Sawamura / Call","沢渡？　病院の件、もう少し詳しく聞いておきたいんだ。今から研究所まで来てくれないか。":"Sawatari? I'd like to hear more about the hospital incident. Could you come to the institute now?","……報告なら、ここでもできますけど。":"I can give you my report from here.","電話じゃ、ちょっとね。正面の入口で待ってるよ。":"I'd rather speak in person. I'll wait at the main entrance.","……分かりました。すぐに伺います。":"Understood. I'll be right there.","（行きたくない。あの男と、また顔を合わせるなんて……。）":"(I don't want to go. Having to face that man again...)","（でも、断ったら十中八九、疑われる。……仕方ない。外に出たら沢渡に化けて、研究所へ行こう。）":"(But he'll almost certainly suspect me if I refuse. No choice. I'll take Sawatari's form outside and head to the institute.)","やあ、沢渡。わざわざ悪かったね。":"Hello, Sawatari. Sorry to drag you out here.","病院の件ですよね。何からお話しすれば……。":"About the hospital, right? Where should I start...?","ああ、ここじゃないんだ。ちょっと場所を変えよう。僕が案内するよ。":"Ah, let's talk somewhere else. I'll show you the way.","（地下……？　私が閉じ込められてた牢とは、違う方へ降りていく……。）":"(Underground? We're heading away from the cell they kept me in...)","（何、この部屋……。四人ずつ、四部隊。私一人に、十六人も……？）":"(What is this room? Four squads of four. Sixteen men just for me?)","……構え。":"Take aim.","ちょっと……！　どういうことですか、澤村所長！？":"Wait! What's going on, Director Sawamura?!","……すんません。":"I'm sorry...","アモノフ！？　なんで、あなたがここに……！":"Amonov?! What are you doing here?","俺、最後までしらを切ったんすよ。でも……もう、全部ばれてたんす。ごめんなさい。":"I played dumb to the very end. But... they already knew everything. I'm sorry.","彼を責めないでやってくれ。君が立花日和に化けたんじゃないかと目星をつけたのは、あの家に事情聴取に行く前だ。":"Don't blame him. I suspected you'd taken Hiyori Tachibana's form before we ever went to question her family.","……あのときから？":"You knew back then?","父親の前で、僕が神道や神社をさんざんこき下ろしたのを覚えてるかい？　あれはね、カマをかけたんだ。":"Remember how I mocked Shinto and shrines in front of her father? I was baiting you.","歯を食いしばって、それでもひと言、言い返さずにはいられなかった。あの顔を見て確信したよ。":"You gritted your teeth, but you just had to talk back. One look at your face and I knew.","けど、腹を立てたってだけじゃ証拠にならない。だから理沙ちゃんに頼んだんだ。日和を呼び出して、少し探ってくれないかって。":"Anger alone was hardly proof. So I asked Risa to invite Hiyori over and do a little digging.","（「久しぶりにまた会わない？」……あのメールは、それで……。）":"(“It's been ages. Want to catch up?” So that's why she sent that message...)","じゃあ、病院が襲われたのも……あなたが仕組んだの？":"Then the hospital attack... Did you arrange that too?","まさか。あれは完全に想定外だったよ。……ただ、おかげで決め手が手に入った。":"Hardly. That took me completely by surprise. But it did give me the proof I needed.","「仲間割れをした」。病院の前で、君はそう言ったね？":"“They turned on each other.” That's what you said outside the hospital, correct?","国家解放戦線は、同志一人を救うためならどんな非道にも手を染める。あの連中が仲間割れ？　あり得ないね。":"The National Liberation Front would commit any atrocity to save a single comrade. Turn on each other? Impossible.","アモノフをかばって、沢渡の顔で嘘をついた。……あの瞬間、ようやく裏が取れたよ。":"You lied to protect Amonov, wearing Sawatari's face. That was all the confirmation I needed.","……今度は、どこの檻に入れるつもり？":"So which cage will you put me in this time?","もう生け捕りになんかしない。僕が誰よりも愛していた理沙を、君は奪ったんだ。":"I'm done taking you alive. You took Risa from me. I loved her more than anyone.","ここで殺す。":"I'll kill you here.","それから、アモノフ一等兵。女狐の正体を知りながら報告しなかったな。国家に対する反逆だ。":"And you, Private Amonov. You knew the fox's identity and failed to report it. That's treason.","お前もこいつと一緒に、ここで処刑する。セクター９８にいる母親は、セクター１２０送りだ。":"You'll be executed here alongside her. Your mother in Sector 98 will be sent to Sector 120.","待ってください！　俺のことはいいっすから……お袋は、何も知らないんすよ！":"Wait! Do what you want with me, but Mom doesn't know a thing!","あの人のお母さんまで巻き込む気！？　待ちなさい、澤村！":"You're dragging his mother into this too?! Stop, Sawamura!","全部隊、攻撃開始。……二人とも、この部屋から出すな。":"All squads, open fire. Neither of them leaves this room.","第三話　立花家":"Ep. 3 / Tachibana Residence","第四話　理沙の家":"Ep. 4 / Risa's Apartment","第四話　病院占拠":"Ep. 4 / Hospital Siege","第四話　病院前":"Ep. 4 / Outside the Hospital","回想　／　":"Flashback / ","沢渡の携帯　／　":"Sawatari's Phone / ","通話中":"On call","着信":"Incoming call","澤村　":"Sawamura ","国立研究所":"National Research Institute","第五話　／　国立研究所 一階":"Episode 5 / Institute 1F","第五話　／　地下隔離区画":"Episode 5 / Underground Isolation Wing","最終話　 /　 研究所一階":"Finale / Institute 1F","敵兵を24人倒せ":"Defeat 24 soldiers","EPISODE 05　 /　 地下隔離区画":"EPISODE 05 / Isolation Wing","敵兵を32人倒せ":"Defeat 32 soldiers","アモノフとの共闘から再開":"Restarting the battle with Amonov","アモノフと共に敵兵を":"Team up with Amonov to defeat ","人倒せ":" soldiers","狐火":"Foxfire","蒼炎の息":"Blue Flame Breath","蒼炎陣":"Blue Flame Circle","分身":"Clone","妖狐　／　澤村":"Fox / Sawamura","異空間":"Other Dimension","撃破":"Defeated","魅了 ":"Charmed ","秒":"s","分身　×":"Clones ×","……三十二人。これで、全員っすよね？":"Thirty-two. That's all of them, right?","待って。……また、開く。":"Wait... It's opening again.","三十二人がかりで、たった一匹も殺せないのか。……無能どもが。":"Thirty-two men couldn't kill one little fox? Useless fools.","何をぼさっとしてる。今度はお前たちの番だ。撃て！":"What are you waiting for? You're up next. Fire!","通信　／　セクター１":"Radio / Sector 1","全隊員に告ぐ。発信元、セクター１。緊急命令を伝達する。":"All personnel, this is Sector 1. Emergency orders follow.","……俺の無線にも？　みんな、同じのを聞いてる……？":"It's on my radio too. Are we all hearing this?","国立研究所所長、澤村は、上層部の許可なく兵を動員し、独断で妖狐の殺害を命じた。":"Sawamura, director of the National Research Institute, deployed troops and ordered the fox killed without authorization.","澤村の発した命令はすべて無効とする。現時刻をもって、同人の所長職を解く。":"All orders issued by Sawamura are void. He is relieved of his post effective immediately.","現場の兵士は、澤村ならびに妖狐を直ちに捕縛せよ。繰り返す。両名を、生きたまま確保せよ。":"Troops on site, apprehend Sawamura and the fox at once. Repeat, take both alive.","おい、どこを狙ってる？　捕まえるのはあの女狐だけだ！　銃を下ろせ！":"Where are you aiming?! You're here for the fox! Lower your weapons!","聞こえたはずだ。両手を上げろ、澤村。":"You heard them. Hands up, Sawamura.","……は、ははっ。あっははははは！　僕に向かって、両手を上げろ、か……！":"Ha... ha ha! Ahahahaha! You're telling me to put my hands up?!","なっ……天井が……！　ここはどこだ！？":"What the... The ceiling! Where are we?!","（この匂い……狐火！？）　アモノフ、動かないで！":"(That smell... Foxfire?!) Amonov, don't move!","うわあっ！　火が……消えない！　誰か……！":"Aah! The fire... It won't go out! Somebody help!","っ……！　あれ……熱く、ない……？　この光、いったい……。":"Ah! Wait... It doesn't burn? What's this light?","結界よ。……あと少し遅かったら、あなたも焼かれてた。":"A barrier. A moment later and you'd have burned too.","人間にこんな真似ができるはずがない。……お前、何者？":"No human could do that. What are you?","やっと気づいたか。だったら、この顔にもう用はないね。":"Finally caught on? Then I won't be needing this face.","君と同じだよ。僕も、妖狐だ。":"I'm just like you. A fox.","しょ、所長まで……？　じゃあ軍はずっと、妖狐の命令で妖狐を追ってたんすか！？":"The director too?! The army's been hunting a fox on another fox's orders this whole time?!","同じ妖狐なのに……どうしてこんなことをするの？":"You're one of us... How could you do this?","あの家で話した、昔の日本のことも、神道のことも、全部が嘘だったわけじゃない。":"What I told you at that house about old Japan and Shinto wasn't all a lie.","僕は昔から同族が大嫌いだった。何百年も神社に閉じこもって、里の人間が運んでくる貢ぎ物をむさぼって暮らす。":"I've always despised our kind. Centuries holed up in shrines, gorging on offerings from the villagers.","そんな怠け者をありがたがって、神様と呼んで拝むんだ。平和ぼけした当時の日本人が、僕にはひどく愚かに見えたよ。":"And they worshipped those freeloaders as gods. Peace had made the Japanese of that era such fools.","だから、東アジア連邦が日本を併合するのに手を貸した。人間も妖狐も、まとめて根性をたたき直してやろうと思ってね。":"So I helped the East Asian Federation annex Japan. I thought I'd knock some sense into humans and foxes alike.","……勝手なこと言うなよ。俺の故郷だって、併合されたんだ。":"Easy for you to say. They annexed my homeland too.","その先にあるのは、永遠の隷属だけだ。立ち上がろうにも、今度は故郷に残した家族を盾にされる。……二度と立ち上がれないんだよ！":"All that brings is endless servitude. Try to rise up and they threaten your family back home. You never get another chance!","なら、日本人もそこまでの連中だったってことだ。滅びればいい。":"Then that's all the Japanese amounted to. Let them perish.","……それで？　私まで神社からさらって、何をさせるつもりだったの。":"And me? Why drag me away from my shrine? What did you want me to do?","君は同族の中で一番若い。洗脳して、僕の協力者に仕立てるにはうってつけだった。":"You're the youngest of our kind. The perfect candidate to brainwash and turn into my accomplice.","君が誰にでも化けられるなら、いずれ連邦の首脳部を一人ずつ消せる。最後には僕が、連邦の実権を握るはずだった。":"You could become anyone. We'd eliminate the Federation's leaders one by one. In the end, I'd control the Federation.","……だったらどうして、私を殺そうとしたの？":"Then why try to kill me?","……理沙だよ。":"Risa.","同族にさえ疎まれてきた僕に、あの子だけが「それで、どうしたんですか」って、続きを聞いてくれたんだ。":"Even my own kind shunned me. She alone would ask, “So what happened next?” She wanted to hear the rest.","君はその理沙を、姿奪いで消した。あの子の声で、あの子の顔で、僕の前に立った！":"You erased her when you stole her form. You stood before me with her voice, her face!","あの日、計画は全部捨てた。……そして今度は所長の椅子まで。君のせいで、僕は何もかも失ったんだ！":"I threw my plans away that day. Now I've lost my post too. You cost me everything!","アモノフ、結界から出ないで。ここからは私がやる。":"Amonov, stay inside the barrier. I'll take it from here.","女狐も、そこの兵士も……二人とも、跡形もなく焼き尽くしてやる！":"You and that soldier... I'll burn you both until nothing remains!","……僕が……お前なんかに……。":"I lost... to the likes of you...","……あなたに、ひとつ言っておかなきゃいけないことがあるの。":"There's something I need to tell you.","妖狐　／　理沙の姿":"Fox / Risa's Form","理沙はね、病院であなたに呼び止められるのを、うんざりしてた。":"Risa was sick of you stopping her at the hospital.","「あいつ、回りくどい話を延々とするの。研究所の所長だから、下手に逆らえないし」……私にそう、こぼしてたわ。":"“He goes on and on and never gets to the point. But he runs the institute. I can't afford to get on his bad side.” That's what she told me.","……やめろ。理沙の声で、そんなことを言うな……。":"Stop. Don't say that in Risa's voice...","優しくしてくれたのは、理沙が優しい人だったから。……好きだったのは、あなただけよ。":"Risa was kind to you because she was kind. You were the only one in love.","黙れ……黙れ、黙れッ！　その顔で僕を見るな！！":"Shut up... Shut up, shut up! Don't look at me with that face!","せめて最後くらいは、好きだった人の口づけで死になさい。":"At least you can die with a kiss from the woman you loved.","……研究所だ。あの青い火も、結界も……全部、消えた……。":"We're back at the institute. The blue fire, the barrier... It's all gone.","……終わったわ。":"It's over.","アモノフ、早く。次の部隊が来る前に、ここから逃げましょう。":"Hurry, Amonov. Let's get out before the next squad arrives.","さっき、澤村が言ってたこと……理沙さんを殺したって、本当なんすか。":"What Sawamura said... Is it true you killed Risa?","……本当よ。":"Yes.","理沙だけじゃない。澤村の助手の沢渡も……それから、ある人の、たった一人の娘も。":"And Sawamura's assistant, Sawatari... and someone's only daughter.","……日和っていうの。あの子のお父さんは、今でも私を娘だと思ってる。":"Her name was Hiyori. Her father still thinks I'm his daughter.","三人とも、私が殺した。姿を奪うために。":"I killed all three of them to steal their forms.","……私が憎い？":"Do you hate me?","憎くないって言ったら、嘘になるっす。":"I'd be lying if I said I didn't.","でも、俺にあんたを責める資格なんかない。":"But I've got no right to judge you.","連邦軍に入ってから、いくつも戦場を回りました。何の罪もない人を、俺が撃ち殺したこともある。":"Since I joined the Federation army, I've fought on a lot of fronts. I've shot and killed innocent people too.","給料が出るたびに母さんに仕送りして……ああ、これで今月も食わせてやれるって。":"Every payday I'd send money home and think, at least Mom can eat this month.","家族を養うためだ、仕方なかったんだって。そうやって、ずっと自分に言い訳してきたんすよ。":"I had a family to feed. I had no choice. That's what I kept telling myself.","……俺だって、決して善人じゃない。":"I'm no saint either.","……ねえ、アモノフ。あなたはこれから、どうしたい？":"Amonov... What do you want to do now?","母さんを迎えに行きたい。セクター９８まで。":"I want to go get Mom. In Sector 98.","もう連邦のどこにも、俺の居場所はないっすから。母さんと二人で、外国に亡命したいんです。":"There's nowhere in the Federation for me now. I want to seek asylum abroad with her.","そのためには、まずこのセクターを出なきゃいけない。俺一人じゃ、検問所は抜けられない。":"First I have to get out of this sector. I can't get through the checkpoint alone.","……あんたの力が必要なんです。俺に、力を貸してくれませんか。":"I need your help. Will you help me?","ええ。……一緒に、このセクターを出ましょう。":"Yes. Let's get out of this sector together.","第五話　地下隔離区画・二人の約束":"Ep. 5 / A Promise Underground","第五話　セクター１からの通信":"Ep. 5 / Transmission from Sector 1","第五話　澤村との決戦":"Ep. 5 / Showdown with Sawamura","第五話　最後の花封じ":"Ep. 5 / The Last Flower Seal","第五話　地下隔離区画への帰還":"Ep. 5 / Back in the Isolation Wing","EPISODE 05　 /　 異空間":"EPISODE 05 / Other Dimension","澤村を倒せ":"Defeat Sawamura","澤村との決戦から再開":"Restarting the fight with Sawamura","妖狐奥義":"Fox Art","花封じ":"Flower Seal","第五話　完":"Episode 5 Complete","アモノフと共に敵兵を24人倒せ":"Defeat 24 soldiers with Amonov","アモノフと共に敵兵を32人倒せ":"Defeat 32 soldiers with Amonov","研究所の門番":"Lab Guard","そこまでだ。二人とも、動くな。":"That's far enough. Both of you, freeze.","……イワン軍曹！？　待ってください、撃たないで！":"Sergeant Ivan?! Wait, don't shoot!","澤村は人間じゃなかった。こいつと同じ、妖狐だったんです。":"Sawamura wasn't human. He was a fox spirit, just like her.","もう澤村はいません。俺たちが戦う理由なんて、もうないでしょう？":"Sawamura's gone. What reason do we have to fight anymore?","ただ、このセクターを出たいだけなんです。……頼むから、通してください。":"We just want to leave this sector. Please… let us through.","澤村が妖狐だって？　そんなことは、ずっと前から知ってたさ。":"Sawamura, a fox spirit? I've known that for years.","知ってた……？　じゃあ、どうしてずっと研究所の門番なんか……。":"You knew…? Then why spend all that time guarding the lab?","門を通る人間は、出るときも入るときも俺の前を通る。所長だって例外じゃない。":"Everyone coming or going has to pass me. Even the director.","俺はセクター１から、澤村を監視するために派遣された。今回の独断専行を上に通報したのも俺だ。":"Sector 1 sent me to keep tabs on Sawamura. I told command when he went rogue.","じゃあ、あの捕縛命令は……。":"Then the order to take us alive…","アモノフ。軍の無線を聞いてみろ。共通回線だ。":"Amonov. Tune in to the military radio. Open channel.","軍用無線　／　東部方面司令部":"Radio / Eastern Command","緊急。セクター５５から８０の全域で武装蜂起が発生。繰り返す、セクター５５から８０で――":"Flash alert. Armed uprisings across Sectors 55 through 80. Repeat, Sectors 55 through 80—","軍用無線　／　情報部":"Radio / Intelligence","国家解放戦線が犯行声明を発表。各地の蜂起は自分たちの指揮によるものだと……":"The National Liberation Front claims responsibility. They say they're directing the uprisings…","軍用無線　／　セクター１２０":"Radio / Sector 120","こちらセクター１２０！　強制収容所で集団脱走が発生！　外周の封鎖が間に合わない、至急応援を――":"Sector 120 here! Mass breakout at the internment camp! We can't seal the perimeter in time. Send backup—","軍用無線　／　統合司令部":"Radio / Joint Command","全軍に告ぐ。先ほど中央アジア連合が、我が東アジア連邦に対し宣戦を布告した。総員、直ちに戦時配置に就け。":"All units. The Central Asian Union has declared war on the East Asian Federation. Report to battle stations immediately.","宣戦布告……？　母さんのいるセクター９８は、どうなるんだ……。":"War…? What about Sector 98? My mom's there…","……なぜ今になって、私も澤村も生け捕りにしろなんて命令が出たの？":"Why order you to take both Sawamura and me alive now?","この国の崩壊が近いからだ。内側からは蜂起、外からは戦争。上の連中にも、もう余裕がない。":"This country's falling apart. Revolt at home, war abroad. Command's getting desperate.","誰にでも化けられる妖狐が二人。今さらになって、両方とも手元に置いておきたくなったんだろうよ。":"Two fox spirits who can pass for anyone. Guess they finally saw the value of keeping both around.","イワン軍曹……それでも、俺たちを止めるんすか。":"Sergeant Ivan… you're still going to stop us?","ああ。俺の持ち場はこの門だ。……この研究所を出たければ、俺たちを倒していけ。":"Yes. This gate is my post. If you want out, you'll have to go through us.","……わかったわ。アモノフ、私の背中をお願い。":"All right. Amonov, watch my back.","任せてください。……一緒に出るって、約束したっすから。":"Count on it. I promised we'd get out together.","ええ。ここを突破するわ！":"Right. Let's break through!","最終話　／　国立研究所 一階":"Final Chapter / National Lab, 1F","外に出られた……！　アモノフ、検問所はどっち？":"We're out…! Amonov, which way to the checkpoint?","北です。あの無線のあと、応援要請ばかりで指揮系統はめちゃくちゃっす。":"North. Since that broadcast, it's all calls for backup. Nobody knows who's in charge.","軍が混乱している今なら、検問所を抜けられるかもしれない。":"With the army in chaos, we might just make it through.","母さん、逃げるときも、俺からの手紙を全部持っていこうとするんだろうな……。":"I bet Mom'll try to take every letter I ever sent her, even when she's running for her life…","なら、手紙も一緒に持ってあげましょう。一刻も早く、お母さんを助けに行くわよ！":"Then we'll help her carry them. Come on, your mother needs us!","……誰もいない。門を守る連中まで、よそに駆り出されたんすね。":"Nobody here… They even pulled the gate guards away.","でもゲートは閉まってる。アモノフ、あの制御室に行って、ロックを解除してくれる？":"But the gate's locked. Amonov, can you unlock it from that control room?","任せてください。手動に切り替えて……二分くらいかかります！":"On it. Switching to manual… I'll need two minutes!","軍用無線":"Military Radio","北検問所に対象を確認！　全部隊、北へ急げ！　女狐を逃がすな、生け捕りにしろ！":"Target spotted at the north checkpoint! All units, head north! Don't let the fox escape! Take her alive!","もう追いついたの……！　アモノフ、こっちは私に任せて。二分、持ちこたえてみせる。":"Already…? Amonov, I've got this. I'll hold them off for two minutes.","ゲート解除まで生き残れ":"Survive until the gate opens","北検問所に向かえ":"Reach the north checkpoint","検問所の防衛から再開":"Retry checkpoint defense","研究所前から再開":"Restart outside the lab","はあっ、はあっ……。これで、追っ手は片づいたわ。":"Hah… hah… That's the last of them.","アモノフ　／　無線":"Amonov / Radio","ロック解除！　開きますよ！":"Unlocked! Here it comes!","こっちは誰もいません！　早く、こっちへ！":"All clear on this side! Hurry!","男の声":"Man's Voice","……そこを動くな。":"…Don't move.","……お父さん？":"…Dad?","日和の父":"Hiyori's Father","その声で、俺をそう呼ぶな！":"Don't you call me that in her voice!","軍の放送で聞いたぞ。お前が日和を殺して、あの子の姿を奪ったってな。":"I heard the army broadcast. You killed Hiyori and stole her face.","あの日、公園から連れて帰ったのは……娘の仇だったんだな。":"That day at the park… I took my daughter's killer home with me.","日和の仇は、俺がここで討つ。":"I'll avenge Hiyori right here.","銃を下ろして。お願い……あなたまで殺したくないの。":"Put the gun down. Please… I don't want to kill you too.","お前が言うな！　あいつは俺のたった一人の娘だったんだぞ！":"How dare you! She was my only daughter!","「ずっと二人でいたから分かる」……俺はそう言ったよな。お前に。":"“It's always been just us two. Of course I know.” That's what I told you, wasn't it?","何が分かるもんか。毎日、同じ食卓を囲んで……偽物だって、見抜けもしなかった。":"What did I know? We ate together every day… and I couldn't even tell you weren't her.","……なんて馬鹿な親父だ。":"…What kind of father am I?","お前を殺して、俺も死ぬ。":"I'll kill you, then myself.","増援が来ます！　もうすぐそこまで来てるんすよ！　早く逃げてください！":"Reinforcements! They're almost here! You've got to run!","……日和は、生きてるわ。":"…Hiyori's alive.","ふざけたことをぬかすな！":"Don't you dare lie to me!","今、見せてあげる。そこで待ってて。":"I'll show you. Wait right there.","（……ごめんなさい。もう一度だけ、あなたを騙す。）":"(I'm sorry… One last lie.)","……ほら。あなたの娘よ。":"…See? Your daughter.","ひ……日和なのか？":"H-Hiyori? Is that you?","お父さん……！　助けて、お願い。お父さんと、おうちに帰りたいよ……！":"Dad…! Help me, please. I want to go home with you…!","……あなたに日和を返すわ。さあ、お父さんのところへ。":"…I'm giving Hiyori back to you. Go on, go to your dad.","日和……！　もう大丈夫だ。父さんがいる。":"Hiyori…! It's all right now. Dad's here.","連邦軍兵士":"Federation Soldier","北検問所、ゲートが開いている！　いたぞ、女狐だ！":"North checkpoint! The gate's open! There she is! The fox!","今です、走って！":"Now! Run!","行こう、アモノフ！":"Let's go, Amonov!","日和、やっとだな。今日から父さんは仕事、お前は学校だ。":"Finally, Hiyori. Back to work for me, back to school for you.","二人そろって朝から大忙しだ。こんな当たり前のことが、嬉しいもんだなあ。":"Both of us in a rush first thing in the morning. Who knew an ordinary day could feel so good?","じゃあ、父さんは先に出てるぞ。鍵、忘れるなよ。":"I'll head out first. Don't forget your key.","父親　／　玄関の外":"Dad / Outside","日和！　どうした？　遅れるぞ！":"Hiyori! What's keeping you? You'll be late!","……うん！　今、行くね。":"…Okay! Coming!","連邦ニュース　／　":"Federation News / ","母さん。その箱は俺がやるよ。……割れ物、入ってるだろ。":"Mom, let me take that box. There's something fragile in there, right?","母親":"Mom","ふふっ。あんたが小さい頃から使ってたお茶碗だよ。ちゃんと持ってきたんだ。":"Heh. It's the rice bowl you've had since you were little. I made sure to bring it.","……ごめんな、母さん。":"…I'm sorry, Mom.","楽をさせたくて軍に入ったのに、家も、友達も、みんな置いてこさせて……。つらい思いをさせて、本当にすまなかった。":"I joined the army to make life easier for you. Instead, you had to leave your home, your friends… I'm so sorry for all I put you through.","エルジャン。あんたからの手紙が届くたびに、私が最初にどこを見てたか、知ってるかい？":"Erzhan, do you know what I looked at first whenever a letter came from you?","……どこ？":"…What?","日付だよ。ああ、この日まで、あの子は生きてたんだって。":"The date. I'd think, “My boy was still alive that day.”","何も持って帰らなくたってよかった。お前ひとり、無事に生きて帰ってくれた。それだけで、母さんは嬉しいんだよ。":"You didn't have to bring me a thing. You came home alive and well. That's all I ever wanted.","アモノフ　／　回想":"Amonov / Memory","あのあと、俺たちはセクター98にたどり着いた。母さんを連れ出せたのは、連邦軍が家に踏み込む、ほんの少し前だった。":"We made it to Sector 98. We got Mom out just before Federation troops broke down the door.","母さんを助け出したあと、あの人とはそこで別れた。":"Once Mom was safe, the two of us parted ways.","妖狐　／　回想":"Fox / Memory","ほら、お母さんが待ってる。今度こそ、手を離しちゃだめよ。":"Go on. Your mother's waiting. Hold on to her hand this time.","一度だけ振り返ったら、もう、あの人の姿はなかった。":"I looked back just once. She was already gone.","俺と母さんは、独立したばかりの新タジキスタン共和国に亡命した。":"Mom and I found refuge in the newly independent Republic of New Tajikistan.","ここはセクター98と文化が近い。市場で聞こえる言葉も、朝、通りに漂うパンの匂いも、故郷とよく似ていた。":"It's a lot like Sector 98 here. The voices in the market, the smell of fresh bread in the streets every morning… It feels like home.","（病院で一度。研究所の地下で、もう一度。あの人には、二度も命を救ってもらった。）":"(Once at the hospital. Again beneath the lab. She saved my life twice.)","（それなのに俺は、何ひとつ恩返しできなかったな……。）":"(And I never did a thing to repay her…)","……母さん。これからは、ずっと一緒に暮らそう。":"…Mom. Let's stay together from now on.","ああ、涼しい……。やっぱり、ここの木陰がいちばんね。":"Ah, so cool… Nothing beats the shade under this tree.","今度は前よりずっと厳重に、何重にも結界を張っておいたし。もう大丈夫でしょ。":"I've put up layer after layer of wards, much stronger than before. That should do it.","ふぁ……。今日はもう、ここでお昼寝しちゃおうかな。":"Yawn… Maybe I'll just take a nap here today.","……アモノフ、お母さんと元気にやってるかしら。":"…I wonder how Amonov and his mother are doing.","今度、機会があったら会いにでも行こうかな。":"Maybe I'll pay them a visit when I get the chance.","中央アジア連合兵":"Central Asian Union Soldier","いたぞ。……失礼する。我々は中央アジア連合の者だ。":"There she is. …Excuse us. We're with the Central Asian Union.","……ちょっと待って。結界、張り直したばっかりなんだけど。":"…Wait a minute. I just put those wards back up.","東アジア連邦と戦うために、君の力を貸してほしい。同行を要請する。":"We need your help fighting the East Asian Federation. Please come with us.","……嫌だ、って言ったら？":"…And if I say no?","従わなければ、力ずくでも連れていく。":"Then we'll take you by force.","新タジキスタン共和国":"Republic of New Tajikistan","回想　／　セクター98":"Memory / Sector 98","はぁぁぁ……":"Siiiiigh…","国際":"World","独立地域　／　概略図":"Independent territory / Map","新タジキスタン共和国が発足":"Republic of New Tajikistan founded","セクター55から80までの26地区が東アジア連邦から独立し、\n新タジキスタン共和国が誕生しました。":"All 26 sectors from 55 to 80 have seceded from the East Asian Federation to form the Republic of New Tajikistan.","社会":"Society","セクター120　／　資料映像":"Sector 120 / File footage","集団脱走を受け　セクター120廃止":"Sector 120 dissolved after mass escape","強制収容所での集団脱走を受け、東アジア連邦政府は\nセクター120を廃止したと発表しました。":"The East Asian Federation has announced the dissolution of Sector 120 after a mass breakout at its internment camp.","割譲地域　／　概略図":"Ceded territory / Map","停戦交渉で合意　11地区を割譲へ":"Ceasefire deal to cede 11 sectors","中央アジア連合と東アジア連邦は停戦交渉に応じ、セクター100から\n110までを東アジア連邦が中央アジア連合に割譲することで合意しました。":"In ceasefire talks, the East Asian Federation agreed to cede Sectors 100 through 110 to the Central Asian Union.","国内":"National","セクター７　／　国立研究所":"Sector 7 / National Lab","国立研究所を廃止　戒厳令も解除":"Lab closed, martial law lifted","一方、セクター７では国立研究所が廃止され、\n一帯に敷かれていた戒厳令も解除されました。":"In Sector 7, the National Lab has closed and martial law has been lifted across the area.","捜査":"Crime","連邦軍　／　提供資料":"Courtesy of Federation Forces","危険生物と脱走を手助けした兵士を指名手配":"Escaped creature and soldier wanted","連邦当局は、研究所から逃げた危険生物と、その脱走を手助けした\nエルジャン・アモノフ一等兵を連邦全域に指名手配しました。":"Federation authorities have issued warrants nationwide for the dangerous creature that escaped the lab and Pfc. Erzhan Amonov, who helped it escape.","セクター98　／　検問所付近":"Sector 98 / Near checkpoint","セクター98を最後に消息不明":"Pair last seen in Sector 98","セクター98で一緒にいるところを目撃されたのを最後に、\n両者の消息は途絶えています。以上、連邦ニュースでした。":"The pair have not been seen since a joint sighting in Sector 98. This has been Federation News.","中央アジア連合へ":"To Central Asian Union","東アジア連邦の11地区を割譲":"Federation cedes 11 sectors","東アジア連邦から26地区が独立":"26 sectors leave Federation","中央アジア連合":"Central Asian Union","東アジア連邦":"East Asian Federation","探知・射撃":"Detection & Fire","探知距離":"Detection range","遠距離兵の射程":"Rifle range","視野角":"Field of view","変装がばれる距離":"Disguise reveal range","発覚後の猶予":"Reaction delay","遠距離兵の後退距離":"Rifle retreat distance","ライフルの攻撃力":"Rifle damage","/ 発":"/shot","連射数":"Burst size","発":"rds","連射中の間隔":"Shot interval","次の連射まで":"Burst cooldown","探知・視野・発覚・猶予は全兵種共通です。探知距離 0 で視認を停止します。":"All units share detection, vision, disguise and reaction settings. Set detection range to 0 to disable sight.","攻撃力":"Damage","/ 撃":"/hit","攻撃射程":"Attack range","攻撃間隔":"Attack interval","攻撃の横幅（角度）":"Swing arc","振り始める距離（射程比）":"Swing start (% range)","攻撃間隔は振り始めから次の振り始めまで。約0.39秒後に正面の射程内にいると命中します。":"Interval runs from swing to swing. A hit lands about 0.39 s later if you're still in front and in range.","攻撃力（爆心）":"Center damage","外周での威力":"Edge damage","後退の目標距離":"Retreat distance","着弾までの時間":"Flight time","爆発範囲（半径）":"Blast radius","攻撃間隔は発射から次の発射まで。飛行中の弾は発射時の設定を保ちます。":"Interval runs from launch to launch. Grenades in flight keep their original settings.","最大HP":"Max HP","最大MP":"Max MP","射程":"Range","追撃速度":"Chase speed","至近距離の命中率":"Close accuracy","30m以遠の命中率":"Accuracy at 30 m+","最終話の検問所に出現します。移動中の命中率補正は通常の兵士と共通です。":"Appears at the final checkpoint. Uses the same movement penalties as regular soldiers.","命中率・部隊":"Aim & Squads","命中率・至近距離":"Close accuracy","命中率・30m以遠":"Accuracy at 30 m+","歩行時の倍率":"Walking multiplier","走行時の倍率":"Running multiplier","巡回部隊数":"Patrol squads","転送距離":"Warp distance","転送の最短間隔":"Min. warp interval","増援到着まで":"Backup delay","被弾時の通報半径":"Alert radius on hit","部隊数変更で敵を再配置。発見時に転送距離以内なら転送せず、空きがなければ外側を使います。転送間隔は次の交戦から、増援の待ち時間は次の4人撃破分から適用。通報半径 0 で通報停止。":"Squad changes reset enemy positions. Nearby troops stay put. If space is tight, others warp farther out. Warp timing applies next fight, backup delay after the next four kills. Set radius to 0 to disable alerts.","兵士の能力":"Soldier Stats","の最大HP":" max HP","の最大MP":" max MP","巡回速度":"Patrol speed","後退速度":"Retreat speed","捜索時の走行速度":"Search speed","見回し時間":"Look-around time","魅了時間":"Charm duration","ダウンから消失まで":"Despawn delay","巡回中の再出現待ち":"Patrol respawn delay","変更した兵種の該当項目だけ全回復します。ダウン中は再出現時、魅了中のMPは魅了解除時に回復します。":"Only the changed stat refills for that unit type. Downed units refill on respawn. Charmed units regain MP when charm ends.","主人公・分身":"Player & Clones","主人公の最大HP":"Player max HP","主人公の現在HP":"Player HP","分身の最大HP":"Clone max HP","歩行速度":"Walk speed","走行速度":"Run speed","しゃがみ移動速度":"Crouch speed","ジャンプの高さ":"Jump height","投げキスの弾速":"Kiss speed","投げキスの射程":"Kiss range","ポーズの半径":"Pose radius","息を吐く射程":"Breath range","花封じの射程":"Flower Seal range","夢霞の半径":"Dream Mist radius","最大HP変更で全回復。現在HPは今回のみ。高さは次のジャンプ、弾速と射程は次の発射から反映。投げキスと息の射程は分身にも適用します。ポーズと夢霞は遮蔽物の裏にも届きます。":"Changing max HP fully heals. Current HP applies once. Jump and shot settings apply on next use. Clones share Kiss and Breath range. Pose and Dream Mist reach behind cover.","一般市民":"Civilians","最大人数":"Max civilians","出現・消失範囲":"Spawn radius","逃走速度":"Flee speed","主人公を中心とする半径です。人数を0にすると市民は出現しません。攻撃態勢中は新たな出現を停止し、警戒態勢に移ると再開します。":"Radius is measured from the player. Set count to 0 to disable civilians. Spawns pause in combat and resume on alert.","妖力・回復":"Power & Regen","妖力の最大量":"Max power","毎秒の回復量":"Regen per second","/秒":"/s","回復開始まで":"Regen delay","回復アイテムの出現率":"Drop chance","分身の召喚":"Summon clone","/体":"/clone","頭部・衣装の変更":"Change head or outfit","/回":"/use","投げキス":"Blow Kiss","ポーズ":"Pose","息を吐く":"Breath","夢霞":"Dream Mist","主人公のみ消費。最大量の変更で全回復します。消費量が最大量を超える行動は使えません。敵を倒すと設定した確率で体力か妖力のどちらかが出現し、拾うと最大値の25％を回復します。":"Only the player spends power. Changing the cap refills it. Skills costing more than the cap are unavailable. Enemies may drop health or power pickups that restore 25% of the maximum.","技の威力":"Skill Damage","命中時に減らすHPとMPです。投げキスと息の威力は分身にも適用されます。":"HP and MP lost per hit. Clones share Kiss and Breath damage.","再使用時間":"Cooldowns","通常攻撃は動作時間以上に設定できます。花封じと夢霞はそれぞれ演出終了から計測し、0 秒で連続使用できます。":"Basic cooldowns must cover the animation. Flower Seal and Dream Mist cooldowns start after the effect ends. Set to 0 for immediate reuse.","敵の視野":"Enemy vision","敵の探知範囲":"Detection range"," は ":" must be "," の範囲で ":" in steps of "," 刻みで入力してください。":".","保存して戻ると反映されます。閉じると変更を破棄します。":"Save and return to apply. Close to discard changes.","　振り始め ":" Swing starts at "," m（最短 0.90 m）":" m (min 0.90 m)","　外周のダメージ ":" Edge damage "," ／ 後退目標 ":" / Retreat to ","　計":" Total ","人 ／ 20mで静止 ":" troops / At 20 m, still ","%・歩行 ":"%, walking ","%・走行 ":"%, running ","　実際の後退目標 ":" Effective retreat distance ","（探知距離・射程で制限）":" (limited by detection and range)","今回のみ":"This time only","標準 ":"Default ","セクター55から80までの26地区が東アジア連邦から独立し、新タジキスタン共和国が誕生しました。":"All 26 sectors from 55 to 80 have seceded from the East Asian Federation to form the Republic of New Tajikistan.","強制収容所での集団脱走を受け、東アジア連邦政府はセクター120を廃止したと発表しました。":"The East Asian Federation has announced the dissolution of Sector 120 after a mass breakout at its internment camp.","中央アジア連合と東アジア連邦は停戦交渉に応じ、セクター100から110までを東アジア連邦が中央アジア連合に割譲することで合意しました。":"In ceasefire talks, the East Asian Federation agreed to cede Sectors 100 through 110 to the Central Asian Union.","一方、セクター７では国立研究所が廃止され、一帯に敷かれていた戒厳令も解除されました。":"In Sector 7, the National Lab has closed and martial law has been lifted across the area.","連邦当局は、研究所から逃げた危険生物と、その脱走を手助けしたエルジャン・アモノフ一等兵を連邦全域に指名手配しました。":"Federation authorities have issued warrants nationwide for the dangerous creature that escaped the lab and Pfc. Erzhan Amonov, who helped it escape.","セクター98で一緒にいるところを目撃されたのを最後に、両者の消息は途絶えています。以上、連邦ニュースでした。":"The pair have not been seen since a joint sighting in Sector 98. This has been Federation News.","…………。":"…","最終話":"Final Episode","最終話　 /　 SECTOR 07":"Final Chapter / SECTOR 07","ゲート解除まで":"Gate opens in","北検問所まで":"North checkpoint","完":"End","立花家　／　朝":"Tachibana Residence / Morning","狐影":"KOGEI","連邦ニュース":"Federation News","セクター ":"Sectors ","危険生物　妖狐":"Dangerous Creature / Fox","エルジャン・アモノフ":"Erzhan Amonov","開発者モード":"Developer","戦闘条件を調整する":"Tune combat","兵種別の攻撃力・射程・攻撃間隔、グレネードの爆発範囲、部隊数、主人公と分身のHPなどを変更できます。":"Adjust damage, range and attack timing by unit type, grenade radius, squad count, player and clone HP, and more.","オフで保存すると通常のルールに戻ります。調整した値は次回のために保持されます。":"Save with this mode off to restore normal rules. Your settings are kept for next time.","ミニマップ":"Map"," 〜 ":" to ","遠距離兵の最大HP":"Rifleman max HP","遠距離兵の最大MP":"Rifleman max MP","近距離兵の最大HP":"Melee max HP","近距離兵の最大MP":"Melee max MP","グレネード兵の最大HP":"Grenadier max HP","グレネード兵の最大MP":"Grenadier max MP","設定":"Settings","操作説明":"Controls","キー割り当て":"Key Bindings","音量":"Audio","描画":"Graphics","閉じる ×":"Close ×","初期設定に戻す":"Reset Defaults","保存して戻る":"Save & Return","開発設定を初期化":"Reset Developer Settings","開発設定を初期値にしました。保存すると適用されます。":"Developer defaults restored. Save to apply.","キーと音量を初期値にしました。保存すると適用されます。":"Key and volume defaults restored. Save to apply.","設定を保存できないため、今回のみ適用します":"Could not save settings. Changes apply to this session only.","操作キーは「キー割り当て」で変更できます。":"Change controls under Key Bindings.","左右の Shift は共通、テンキーは数字と共通です。分身の一斉召喚対象は Shift ＋ 分身キーで選択できます。メニュー内の矢印・決定・Esc・分身番号は固定です。":"Both Shift keys and both sets of number keys work alike. Shift + clone key selects clones for group summoning. Menu arrows, confirm, Esc and clone numbers are fixed.","音量は試聴にすぐ反映されます。":"Audio previews use the current volume.","項目を選んで変更 ／ 走る＋前進＋攻撃で同時入力テスト":"Select a binding. Test by holding Run + Forward + Attack.","保存すると反映されます。範囲外でも移動や戦闘は続きます。":"Save to apply. Movement and battles continue beyond view.","主人公を中心とした表示範囲":"View radius around the player","描画距離":"Draw distance","走行攻撃の同時入力 OK":"Run + attack works","入力中":"Held","同時入力テスト":"Combo test","メニュー内の操作と重なるため、別のキーを押してください。":"Reserved for menus. Choose another key.","このキーは使えません。別のキーを押してください。":"Invalid key. Try another.","入力待ち":"Press a key","の新しいキーを押してください。Esc で中止":" – Press a new key. Esc to cancel.","で使用中です。別のキーを押してください。":" is already assigned. Try another key.","は「":" is bound to “","移動":"Movement","前進":"Forward","左移動":"Move left","右移動":"Move right","走る":"Run","しゃがむ":"Crouch","ジャンプ":"Jump","戦闘":"Combat","攻撃":"Attack","特殊攻撃・花封じ":"Flower Seal","特殊攻撃・夢霞":"Dream Mist","妖狐の術":"Fox Magic","分身・変身":"Clones & Transformation","分身・自動攻撃":"Clone auto-attack","一斉召喚・全解除":"Summon / Dismiss all","外見・分身の編成":"Appearance & Clones","追従・待機":"Follow / Stay","散開・再集合":"Scatter / Regroup","自動攻撃":"Auto-attack","分身 1":"Clone 1","分身 2":"Clone 2","分身 3":"Clone 3","分身 4":"Clone 4","外見・その他":"Appearance & More","警備兵と話す":"Interact","着替え":"Change outfit","頭部変更":"Change head","視点":"Camera","左を見る":"Look left","右を見る":"Look right","上を見る":"Look up","下を見る":"Look down","画面操作":"Interface","ホイール":"Wheel","拡大・縮小":"Zoom","地図クリック":"Click map","地図の拡大・縮小":"Map zoom","地図の − / ＋":"Map − / +","折りたたみ・展開":"Collapse / Expand","演出のスキップ":"Skip scene","全体音量":"Master","都市のBGM":"City music","タイトル・施設・物語のBGM":"Title, indoor & story music","術のBGM":"Spell music","攻撃音":"Attack sounds","主人公・市民の足音":"Player & civilian footsteps","ジャンプ・屈伸":"Jump & crouch","兵士の足音・武器":"Soldier footsteps & weapons","変身・分身":"Transformation & clones","被弾・ダウン":"Hits & knockdowns","試聴":"Preview","歩く":"Walk","変身":"Transform","被弾ボイス":"Hurt voice","兵士・歩行":"Soldier walk","兵士・走行":"Soldier run","警棒・振り":"Baton swing","警棒・打撃":"Baton hit","ランチャー":"Launcher","爆発":"Explosion","最初から":"New Game","主人公の外見":"Appearance","第一話からやり直しますか？":"Start again from Episode 1?","進行状況、獲得した頭部と衣装、分身の登録内容が消えます。操作や音量などの設定は残ります。":"All progress, unlocked heads, outfits and clone presets will be erased. Controls and other settings will be kept.","キャンセル":"Cancel","消去して始める":"Erase & Start","タイトルを読み込み中":"Loading title","主人公を読み込み中":"Loading character","外見を読み込み中":"Loading appearances","タイトルを準備中":"Preparing title","準備完了":"Ready","再試行":"Retry","一時停止":"Paused","ゲーム再開":"Resume","ゲームに戻る":"Back to game","リトライ":"Retry","タイトルに戻る":"Title Screen","読み込みに失敗しました":"Loading failed","読み込み中":"Loading","再読み込み":"Reload","戦闘不能":"Game Over","戒厳令下・封鎖街区":"Martial Law","封鎖街区":"Lockdown","スキップ":"Skip","次へ":"Next","第二話へ":"Episode 2","セクター７ 脱出":"Escape from Sector 7","衣装解放　ワンピース水着":"Outfit unlocked • Swimsuit","研究所　実験区画":"Laboratory • Test Wing","公園まで逃げ切れ":"Escape to the park","軍管理病院":"Military Hospital","自分":"You","病室":"Ward","術・分身・変身は禁止　／　兵士から 0.5 m より離れること":"No spells, clones or transformations. Stay over 0.5 m from guards.","指揮官　／　医師":"Leader / Doctor","事情聴取":"Questioning","日和のことを調べる":"Learn about Hiyori","学籍番号":"Student No.","氏名":"Name","立花 日和":"Hiyori Tachibana","所属":"School","生年月日":"Born","東アジア連邦軍　／　セクター７":"East Asian Federal Army / Sector 7","事情聴取のお知らせ":"Notice of questioning","訪問まであと30分":"Arrival in 30 minutes","ご家族全員、ご自宅で待機してください。":"All family members must remain at home.","外見の変更":"Change appearance","衣装":"Outfit","頭部":"Head","← →　種類　　↑ ↓　選択　　Enter　決定":"← → Category    ↑ ↓ Select    Enter Confirm","着替える":"Equip","獲得済み":"Owned","使用中":"Active","着用中":"Equipped","一覧に戻る":"Back to list","この頭部に変更する":"Equip head","この衣装に着替える":"Equip outfit","の外見":" appearance","ツインテール":"Twin Tails","ポニーテール":"Ponytail","ウルフボブ":"Wolf Bob","二つ団子結び":"Double Buns","地雷系":"Jirai Style","二つ結び":"Low Pigtails","桜の巫女装束":"Shrine Maiden","カーディガン制服":"Cardigan Uniform","オフショルダー":"Off Shoulder","ワンピース水着":"One-Piece Swimsuit","OL服":"Office Wear","ナース服":"Nurse Uniform","白衣":"Lab Coat","セーター":"Sweater","MP攻撃力":"MP damage","味方":"Ally","敵兵":"Enemy","自宅":"Home","公園":"Park","理沙":"Risa","ミニマップを開く":"Show minimap","ミニマップを折りたたむ":"Collapse minimap","視野":"FOV","探知":"Detection","立花家に入る":"Enter Hiyori’s home","二つ結びの姿で入れます":"Requires Low Pigtails","攻撃態勢中は入れません":"Cannot enter in combat","街に戻る":"Back to city","研究所1階へ戻る":"Return to ground floor","地下牢へ":"To the cells","地下室へ":"To the basement","研究所 1階　／　北端：出口　南端の階段：西側は地下牢・東側は地下室":"Lab 1F • North exit • South stairs: west for cells, east for basement","病院　／　南端の正面玄関から退館":"Hospital • Exit through the south entrance","地下牢　／　東の階段から1階へ":"Cells • East stairs to ground floor","地下室　／　北のシャッターから1階へ":"Basement • North shutter to ground floor","階段の左右で行き先を変更":"Move left or right to choose","で攻撃":" Attack","半径":"Radius","妖力":"Power","自動回復なし":"No regen","回復まで":"Regen in","回復中":"Recharging","妖力不足　必要":"Low power • Need","現在":"Now","妖力 微回復":"Power restored","爆発範囲内":"Blast zone","動作が終わってから発動してください":"Finish your current action first","兵士はダウン中です":"Soldiers are down","兵士との間に障害物があります":"Target blocked","射程外（":"Out of range (","m以内）":"m max)","m以内に兵士がいません":"m • No soldiers in range","召喚上限は 4 体です":"Maximum 4 clones","Shift＋分身キーで分身を選択してください":"Shift + clone key to select","広い場所に移動してから召喚してください":"Find more room to summon","分身を ":"Summoned ","体召喚":"clones","分身が散開します":"Clones scattering","分身が再集合します":"Clones regrouping","分身が追従します":"Clones following","分身はその場で待機します":"Clones holding position","散開中":"Scatter","追従中":"Follow","待機中":"Stay","Shift＋分身キーで選択・解除":"Shift + clone key to select","主人公の外見を拡大":"Preview player","拡大プレビュー":"Preview","分身を全解除":"Clones dismissed","全解除":"Dismiss all","分身を選択":"Select clones","選択を外す":"Clear selection","全選択":"Select all","分身画像か1〜4で選択":"Click a clone or press 1–4","分身の画像か1〜4で選択":"Click a clone or press 1–4","ゲーム中は5〜8で分身1〜4を召喚・解除":"5–8 to summon or dismiss","ゲーム中は":"In game:","で召喚・解除":"to summon or dismiss","体を追加召喚":"more to summon","体を召喚":"to summon","召喚":"Summon","女性市民に近づき":"Approach a woman and press","で姿奪い":"to steal her form","保存できないため今回のみ有効":"Session only • Save unavailable","選択中":"Selected","選択":"Select","を解除":" dismissed","解除":"Dismiss","の選択切替":" toggle","を一斉召喚に追加":" added to group","を一斉召喚から除外":" removed from group","分身の自動攻撃":"Clone auto-attack","が消滅":" vanished","体":"each","自動攻撃の切替":"Toggle auto-attack","姿奪い（女性市民の近く）":"Steal Form (near a woman)","月下の結界":"Moonlit Barrier","収容区画":"Detention Wing","獲得":"Acquired","兵士に目撃された！":"Spotted by soldiers!","今回のみ有効":"This session only","分身を":"Summoned","の拡大プレビュー":" preview","襲撃部隊を迎え撃て":"Repel the attackers","第五話　／　国立研究所の正面入口へ":"Ep. 5 / Reach the front entrance of the National Lab","回想":"Flashback","第四話　／　南西の理沙の家へ":"Ep. 4 / Go to Risa’s apartment in the southwest","二つ結びで訪問":"Wear Low Pigtails","尋問":"Questioning","全回復しました。":"Fully restored.","視認中":"Spotted","人　　発見まで":" guards • Caught in","北側の非常口へ":"Reach the north exit","出口":"Exit","第四話　／　病院の出口へ":"Ep. 4 / Leave the hospital","第四話　／　病院で軍の情報を探る":"Ep. 4 / Gather intel at the hospital","出口まで":"To exit","特別病室 01 まで":"To private ward 01","兵士まで":"Nearest guard","敵の視界内":"In enemy sight"}
 for(const [k,v] of Object.entries(dict)){
  const trimmed=k.trim()
  if(trimmed&&!Object.hasOwn(dict,trimmed))dict[trimmed]=v.trim()
 }
 const jp=/[ぁ-ヿ一-鿿々]/
 const fragments=Object.keys(dict).filter(k=>k&&jp.test(k)).sort((a,b)=>b.length-a.length)
 const pattern=new RegExp(fragments.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'gu')
 const original=new WeakMap(),attrs=['aria-label','title','alt','placeholder']
 let lang='ja'
 try{if(gameStorage.getItem('kogei.language')==='en')lang='en'}catch{}
 let saved=lang
 function translate(value){
  if(lang!=='en'||!jp.test(value))return value
  const raw=value.trim()
  if(/^第[0-9]+隊/.test(raw))return translate(value.replace(/第([0-9]+)隊/,'Squad $1'))
  if(/^\d+人$/.test(raw))return value.replace('人',' watching')
  if(/^分身を \d+ 体召喚$/.test(raw))return 'Clones summoned: '+raw.match(/\d+/)[0]
  const line=Object.hasOwn(dict,raw)?dict[raw]:raw.replace(pattern,k=>dict[k]).replaceAll('　',' ').replaceAll('／','/').replaceAll('「','“').replaceAll('」','”')
  return value.replace(raw,()=>line)
 }
 function localize(node,key){
  const current=key?node.getAttribute(key):node.data
  if(!current||current.length>6000)return
  const previous=original.get(node)?.[key]
  if(!previous&&(lang==='ja'||!jp.test(current)))return
  const source=previous?.output===current?previous.source:current
  const output=translate(source)
  if(output===current)return
  if(!original.has(node))original.set(node,{})
  original.get(node)[key]={source,output}
  if(key)node.setAttribute(key,output)
  else node.data=output
 }
 function walk(n){
  if(n.nodeType===3){if(!n.parentElement?.matches('script,style,#gameLanguage option'))localize(n,'');return}
  if(n.nodeType!==1||n.matches('script,style,#gameLanguage,canvas[data-art]'))return
  for(const a of attrs)if(n.hasAttribute(a))localize(n,a)
  for(const child of n.childNodes)walk(child)
 }
 const observer=new MutationObserver(records=>{
  for(const r of records){
   if(r.type==='attributes')localize(r.target,r.attributeName)
   else if(r.type==='characterData')walk(r.target)
   else for(const node of r.addedNodes)walk(node)
  }
 })
 function apply(next){
  observer.disconnect()
  lang=next
  document.documentElement.lang=lang
  document.getElementById('gameLanguage').value=lang
  walk(document.documentElement)
  if(lang==='en')observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs})
  document.dispatchEvent(new Event('kogeiLanguage'))
 }
 const select=document.getElementById('gameLanguage')
 select.onchange=()=>apply(select.value)
 apply(lang)
 return {translate,finish(save){
  if(!save){if(lang!==saved)apply(saved);return true}
  saved=lang
  try{gameStorage.setItem('kogei.language',lang);return true}catch{return false}
 }}
})()

const toTrianglesDrawMode=(()=>{const {
	BufferAttribute,
	BufferGeometry,
	Float32BufferAttribute,
	InstancedBufferAttribute,
	InterleavedBuffer,
	InterleavedBufferAttribute,
	TriangleFanDrawMode,
	TriangleStripDrawMode,
	TrianglesDrawMode,
	Vector3,
}=THREE;

function computeMikkTSpaceTangents( geometry, MikkTSpace, negateSign = true ) {

	if ( ! MikkTSpace || ! MikkTSpace.isReady ) {

		throw new Error( 'BufferGeometryUtils: Initialized MikkTSpace library required.' );

	}

	if ( ! geometry.hasAttribute( 'position' ) || ! geometry.hasAttribute( 'normal' ) || ! geometry.hasAttribute( 'uv' ) ) {

		throw new Error( 'BufferGeometryUtils: Tangents require "position", "normal", and "uv" attributes.' );

	}

	function getAttributeArray( attribute ) {

		if ( attribute.normalized || attribute.isInterleavedBufferAttribute ) {

			const dstArray = new Float32Array( attribute.count * attribute.itemSize );

			for ( let i = 0, j = 0; i < attribute.count; i ++ ) {

				dstArray[ j ++ ] = attribute.getX( i );
				dstArray[ j ++ ] = attribute.getY( i );

				if ( attribute.itemSize > 2 ) {

					dstArray[ j ++ ] = attribute.getZ( i );

				}

			}

			return dstArray;

		}

		if ( attribute.array instanceof Float32Array ) {

			return attribute.array;

		}

		return new Float32Array( attribute.array );

	}

	// MikkTSpace algorithm requires non-indexed input.

	const _geometry = geometry.index ? geometry.toNonIndexed() : geometry;

	// Compute vertex tangents.

	const tangents = MikkTSpace.generateTangents(

		getAttributeArray( _geometry.attributes.position ),
		getAttributeArray( _geometry.attributes.normal ),
		getAttributeArray( _geometry.attributes.uv )

	);

	// Texture coordinate convention of glTF differs from the apparent
	// default of the MikkTSpace library; .w component must be flipped.

	if ( negateSign ) {

		for ( let i = 3; i < tangents.length; i += 4 ) {

			tangents[ i ] *= - 1;

		}

	}

	//

	_geometry.setAttribute( 'tangent', new BufferAttribute( tangents, 4 ) );

	if ( geometry !== _geometry ) {

		geometry.copy( _geometry );

	}

	return geometry;

}

/**
 * @param  {Array<BufferGeometry>} geometries
 * @param  {Boolean} useGroups
 * @return {BufferGeometry}
 */
function mergeGeometries( geometries, useGroups = false ) {

	const isIndexed = geometries[ 0 ].index !== null;

	const attributesUsed = new Set( Object.keys( geometries[ 0 ].attributes ) );
	const morphAttributesUsed = new Set( Object.keys( geometries[ 0 ].morphAttributes ) );

	const attributes = {};
	const morphAttributes = {};

	const morphTargetsRelative = geometries[ 0 ].morphTargetsRelative;

	const mergedGeometry = new BufferGeometry();

	let offset = 0;

	for ( let i = 0; i < geometries.length; ++ i ) {

		const geometry = geometries[ i ];
		let attributesCount = 0;

		// ensure that all geometries are indexed, or none

		if ( isIndexed !== ( geometry.index !== null ) ) {

			console.error( 'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + i + '. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.' );
			return null;

		}

		// gather attributes, exit early if they're different

		for ( const name in geometry.attributes ) {

			if ( ! attributesUsed.has( name ) ) {

				console.error( 'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + i + '. All geometries must have compatible attributes; make sure "' + name + '" attribute exists among all geometries, or in none of them.' );
				return null;

			}

			if ( attributes[ name ] === undefined ) attributes[ name ] = [];

			attributes[ name ].push( geometry.attributes[ name ] );

			attributesCount ++;

		}

		// ensure geometries have the same number of attributes

		if ( attributesCount !== attributesUsed.size ) {

			console.error( 'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + i + '. Make sure all geometries have the same number of attributes.' );
			return null;

		}

		// gather morph attributes, exit early if they're different

		if ( morphTargetsRelative !== geometry.morphTargetsRelative ) {

			console.error( 'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + i + '. .morphTargetsRelative must be consistent throughout all geometries.' );
			return null;

		}

		for ( const name in geometry.morphAttributes ) {

			if ( ! morphAttributesUsed.has( name ) ) {

				console.error( 'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + i + '.  .morphAttributes must be consistent throughout all geometries.' );
				return null;

			}

			if ( morphAttributes[ name ] === undefined ) morphAttributes[ name ] = [];

			morphAttributes[ name ].push( geometry.morphAttributes[ name ] );

		}

		if ( useGroups ) {

			let count;

			if ( isIndexed ) {

				count = geometry.index.count;

			} else if ( geometry.attributes.position !== undefined ) {

				count = geometry.attributes.position.count;

			} else {

				console.error( 'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' + i + '. The geometry must have either an index or a position attribute' );
				return null;

			}

			mergedGeometry.addGroup( offset, count, i );

			offset += count;

		}

	}

	// merge indices

	if ( isIndexed ) {

		let indexOffset = 0;
		const mergedIndex = [];

		for ( let i = 0; i < geometries.length; ++ i ) {

			const index = geometries[ i ].index;

			for ( let j = 0; j < index.count; ++ j ) {

				mergedIndex.push( index.getX( j ) + indexOffset );

			}

			indexOffset += geometries[ i ].attributes.position.count;

		}

		mergedGeometry.setIndex( mergedIndex );

	}

	// merge attributes

	for ( const name in attributes ) {

		const mergedAttribute = mergeAttributes( attributes[ name ] );

		if ( ! mergedAttribute ) {

			console.error( 'THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ' + name + ' attribute.' );
			return null;

		}

		mergedGeometry.setAttribute( name, mergedAttribute );

	}

	// merge morph attributes

	for ( const name in morphAttributes ) {

		const numMorphTargets = morphAttributes[ name ][ 0 ].length;

		if ( numMorphTargets === 0 ) break;

		mergedGeometry.morphAttributes = mergedGeometry.morphAttributes || {};
		mergedGeometry.morphAttributes[ name ] = [];

		for ( let i = 0; i < numMorphTargets; ++ i ) {

			const morphAttributesToMerge = [];

			for ( let j = 0; j < morphAttributes[ name ].length; ++ j ) {

				morphAttributesToMerge.push( morphAttributes[ name ][ j ][ i ] );

			}

			const mergedMorphAttribute = mergeAttributes( morphAttributesToMerge );

			if ( ! mergedMorphAttribute ) {

				console.error( 'THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ' + name + ' morphAttribute.' );
				return null;

			}

			mergedGeometry.morphAttributes[ name ].push( mergedMorphAttribute );

		}

	}

	return mergedGeometry;

}

/**
 * @param {Array<BufferAttribute>} attributes
 * @return {BufferAttribute}
 */
function mergeAttributes( attributes ) {

	let TypedArray;
	let itemSize;
	let normalized;
	let gpuType = - 1;
	let arrayLength = 0;

	for ( let i = 0; i < attributes.length; ++ i ) {

		const attribute = attributes[ i ];

		if ( attribute.isInterleavedBufferAttribute ) {

			console.error( 'THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported.' );
			return null;

		}

		if ( TypedArray === undefined ) TypedArray = attribute.array.constructor;
		if ( TypedArray !== attribute.array.constructor ) {

			console.error( 'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.' );
			return null;

		}

		if ( itemSize === undefined ) itemSize = attribute.itemSize;
		if ( itemSize !== attribute.itemSize ) {

			console.error( 'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.' );
			return null;

		}

		if ( normalized === undefined ) normalized = attribute.normalized;
		if ( normalized !== attribute.normalized ) {

			console.error( 'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.' );
			return null;

		}

		if ( gpuType === - 1 ) gpuType = attribute.gpuType;
		if ( gpuType !== attribute.gpuType ) {

			console.error( 'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.' );
			return null;

		}

		arrayLength += attribute.array.length;

	}

	const array = new TypedArray( arrayLength );
	let offset = 0;

	for ( let i = 0; i < attributes.length; ++ i ) {

		array.set( attributes[ i ].array, offset );

		offset += attributes[ i ].array.length;

	}

	const result = new BufferAttribute( array, itemSize, normalized );
	if ( gpuType !== undefined ) {

		result.gpuType = gpuType;

	}

	return result;

}

/**
 * @param {BufferAttribute}
 * @return {BufferAttribute}
 */
function deepCloneAttribute( attribute ) {

	if ( attribute.isInstancedInterleavedBufferAttribute || attribute.isInterleavedBufferAttribute ) {

		return deinterleaveAttribute( attribute );

	}

	if ( attribute.isInstancedBufferAttribute ) {

		return new InstancedBufferAttribute().copy( attribute );

	}

	return new BufferAttribute().copy( attribute );

}

/**
 * @param {Array<BufferAttribute>} attributes
 * @return {Array<InterleavedBufferAttribute>}
 */
function interleaveAttributes( attributes ) {

	// Interleaves the provided attributes into an InterleavedBuffer and returns
	// a set of InterleavedBufferAttributes for each attribute
	let TypedArray;
	let arrayLength = 0;
	let stride = 0;

	// calculate the length and type of the interleavedBuffer
	for ( let i = 0, l = attributes.length; i < l; ++ i ) {

		const attribute = attributes[ i ];

		if ( TypedArray === undefined ) TypedArray = attribute.array.constructor;
		if ( TypedArray !== attribute.array.constructor ) {

			console.error( 'AttributeBuffers of different types cannot be interleaved' );
			return null;

		}

		arrayLength += attribute.array.length;
		stride += attribute.itemSize;

	}

	// Create the set of buffer attributes
	const interleavedBuffer = new InterleavedBuffer( new TypedArray( arrayLength ), stride );
	let offset = 0;
	const res = [];
	const getters = [ 'getX', 'getY', 'getZ', 'getW' ];
	const setters = [ 'setX', 'setY', 'setZ', 'setW' ];

	for ( let j = 0, l = attributes.length; j < l; j ++ ) {

		const attribute = attributes[ j ];
		const itemSize = attribute.itemSize;
		const count = attribute.count;
		const iba = new InterleavedBufferAttribute( interleavedBuffer, itemSize, offset, attribute.normalized );
		res.push( iba );

		offset += itemSize;

		// Move the data for each attribute into the new interleavedBuffer
		// at the appropriate offset
		for ( let c = 0; c < count; c ++ ) {

			for ( let k = 0; k < itemSize; k ++ ) {

				iba[ setters[ k ] ]( c, attribute[ getters[ k ] ]( c ) );

			}

		}

	}

	return res;

}

// returns a new, non-interleaved version of the provided attribute
function deinterleaveAttribute( attribute ) {

	const cons = attribute.data.array.constructor;
	const count = attribute.count;
	const itemSize = attribute.itemSize;
	const normalized = attribute.normalized;

	const array = new cons( count * itemSize );
	let newAttribute;
	if ( attribute.isInstancedInterleavedBufferAttribute ) {

		newAttribute = new InstancedBufferAttribute( array, itemSize, normalized, attribute.meshPerAttribute );

	} else {

		newAttribute = new BufferAttribute( array, itemSize, normalized );

	}

	for ( let i = 0; i < count; i ++ ) {

		newAttribute.setX( i, attribute.getX( i ) );

		if ( itemSize >= 2 ) {

			newAttribute.setY( i, attribute.getY( i ) );

		}

		if ( itemSize >= 3 ) {

			newAttribute.setZ( i, attribute.getZ( i ) );

		}

		if ( itemSize >= 4 ) {

			newAttribute.setW( i, attribute.getW( i ) );

		}

	}

	return newAttribute;

}

// deinterleaves all attributes on the geometry
function deinterleaveGeometry( geometry ) {

	const attributes = geometry.attributes;
	const morphTargets = geometry.morphTargets;
	const attrMap = new Map();

	for ( const key in attributes ) {

		const attr = attributes[ key ];
		if ( attr.isInterleavedBufferAttribute ) {

			if ( ! attrMap.has( attr ) ) {

				attrMap.set( attr, deinterleaveAttribute( attr ) );

			}

			attributes[ key ] = attrMap.get( attr );

		}

	}

	for ( const key in morphTargets ) {

		const attr = morphTargets[ key ];
		if ( attr.isInterleavedBufferAttribute ) {

			if ( ! attrMap.has( attr ) ) {

				attrMap.set( attr, deinterleaveAttribute( attr ) );

			}

			morphTargets[ key ] = attrMap.get( attr );

		}

	}

}

/**
 * @param {BufferGeometry} geometry
 * @return {number}
 */
function estimateBytesUsed( geometry ) {

	// Return the estimated memory used by this geometry in bytes
	// Calculate using itemSize, count, and BYTES_PER_ELEMENT to account
	// for InterleavedBufferAttributes.
	let mem = 0;
	for ( const name in geometry.attributes ) {

		const attr = geometry.getAttribute( name );
		mem += attr.count * attr.itemSize * attr.array.BYTES_PER_ELEMENT;

	}

	const indices = geometry.getIndex();
	mem += indices ? indices.count * indices.itemSize * indices.array.BYTES_PER_ELEMENT : 0;
	return mem;

}

/**
 * @param {BufferGeometry} geometry
 * @param {number} tolerance
 * @return {BufferGeometry}
 */
function mergeVertices( geometry, tolerance = 1e-4 ) {

	tolerance = Math.max( tolerance, Number.EPSILON );

	// Generate an index buffer if the geometry doesn't have one, or optimize it
	// if it's already available.
	const hashToIndex = {};
	const indices = geometry.getIndex();
	const positions = geometry.getAttribute( 'position' );
	const vertexCount = indices ? indices.count : positions.count;

	// next value for triangle indices
	let nextIndex = 0;

	// attributes and new attribute arrays
	const attributeNames = Object.keys( geometry.attributes );
	const tmpAttributes = {};
	const tmpMorphAttributes = {};
	const newIndices = [];
	const getters = [ 'getX', 'getY', 'getZ', 'getW' ];
	const setters = [ 'setX', 'setY', 'setZ', 'setW' ];

	// Initialize the arrays, allocating space conservatively. Extra
	// space will be trimmed in the last step.
	for ( let i = 0, l = attributeNames.length; i < l; i ++ ) {

		const name = attributeNames[ i ];
		const attr = geometry.attributes[ name ];

		tmpAttributes[ name ] = new BufferAttribute(
			new attr.array.constructor( attr.count * attr.itemSize ),
			attr.itemSize,
			attr.normalized
		);

		const morphAttr = geometry.morphAttributes[ name ];
		if ( morphAttr ) {

			tmpMorphAttributes[ name ] = new BufferAttribute(
				new morphAttr.array.constructor( morphAttr.count * morphAttr.itemSize ),
				morphAttr.itemSize,
				morphAttr.normalized
			);

		}

	}

	// convert the error tolerance to an amount of decimal places to truncate to
	const halfTolerance = tolerance * 0.5;
	const exponent = Math.log10( 1 / tolerance );
	const hashMultiplier = Math.pow( 10, exponent );
	const hashAdditive = halfTolerance * hashMultiplier;
	for ( let i = 0; i < vertexCount; i ++ ) {

		const index = indices ? indices.getX( i ) : i;

		// Generate a hash for the vertex attributes at the current index 'i'
		let hash = '';
		for ( let j = 0, l = attributeNames.length; j < l; j ++ ) {

			const name = attributeNames[ j ];
			const attribute = geometry.getAttribute( name );
			const itemSize = attribute.itemSize;

			for ( let k = 0; k < itemSize; k ++ ) {

				// double tilde truncates the decimal value
				hash += `${ ~ ~ ( attribute[ getters[ k ] ]( index ) * hashMultiplier + hashAdditive ) },`;

			}

		}

		// Add another reference to the vertex if it's already
		// used by another index
		if ( hash in hashToIndex ) {

			newIndices.push( hashToIndex[ hash ] );

		} else {

			// copy data to the new index in the temporary attributes
			for ( let j = 0, l = attributeNames.length; j < l; j ++ ) {

				const name = attributeNames[ j ];
				const attribute = geometry.getAttribute( name );
				const morphAttr = geometry.morphAttributes[ name ];
				const itemSize = attribute.itemSize;
				const newarray = tmpAttributes[ name ];
				const newMorphArrays = tmpMorphAttributes[ name ];

				for ( let k = 0; k < itemSize; k ++ ) {

					const getterFunc = getters[ k ];
					const setterFunc = setters[ k ];
					newarray[ setterFunc ]( nextIndex, attribute[ getterFunc ]( index ) );

					if ( morphAttr ) {

						for ( let m = 0, ml = morphAttr.length; m < ml; m ++ ) {

							newMorphArrays[ m ][ setterFunc ]( nextIndex, morphAttr[ m ][ getterFunc ]( index ) );

						}

					}

				}

			}

			hashToIndex[ hash ] = nextIndex;
			newIndices.push( nextIndex );
			nextIndex ++;

		}

	}

	// generate result BufferGeometry
	const result = geometry.clone();
	for ( const name in geometry.attributes ) {

		const tmpAttribute = tmpAttributes[ name ];

		result.setAttribute( name, new BufferAttribute(
			tmpAttribute.array.slice( 0, nextIndex * tmpAttribute.itemSize ),
			tmpAttribute.itemSize,
			tmpAttribute.normalized,
		) );

		if ( ! ( name in tmpMorphAttributes ) ) continue;

		for ( let j = 0; j < tmpMorphAttributes[ name ].length; j ++ ) {

			const tmpMorphAttribute = tmpMorphAttributes[ name ][ j ];

			result.morphAttributes[ name ][ j ] = new BufferAttribute(
				tmpMorphAttribute.array.slice( 0, nextIndex * tmpMorphAttribute.itemSize ),
				tmpMorphAttribute.itemSize,
				tmpMorphAttribute.normalized,
			);

		}

	}

	// indices

	result.setIndex( newIndices );

	return result;

}

/**
 * @param {BufferGeometry} geometry
 * @param {number} drawMode
 * @return {BufferGeometry}
 */
function toTrianglesDrawMode( geometry, drawMode ) {

	if ( drawMode === TrianglesDrawMode ) {

		console.warn( 'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.' );
		return geometry;

	}

	if ( drawMode === TriangleFanDrawMode || drawMode === TriangleStripDrawMode ) {

		let index = geometry.getIndex();

		// generate index if not present

		if ( index === null ) {

			const indices = [];

			const position = geometry.getAttribute( 'position' );

			if ( position !== undefined ) {

				for ( let i = 0; i < position.count; i ++ ) {

					indices.push( i );

				}

				geometry.setIndex( indices );
				index = geometry.getIndex();

			} else {

				console.error( 'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.' );
				return geometry;

			}

		}

		//

		const numberOfTriangles = index.count - 2;
		const newIndices = [];

		if ( drawMode === TriangleFanDrawMode ) {

			// gl.TRIANGLE_FAN

			for ( let i = 1; i <= numberOfTriangles; i ++ ) {

				newIndices.push( index.getX( 0 ) );
				newIndices.push( index.getX( i ) );
				newIndices.push( index.getX( i + 1 ) );

			}

		} else {

			// gl.TRIANGLE_STRIP

			for ( let i = 0; i < numberOfTriangles; i ++ ) {

				if ( i % 2 === 0 ) {

					newIndices.push( index.getX( i ) );
					newIndices.push( index.getX( i + 1 ) );
					newIndices.push( index.getX( i + 2 ) );

				} else {

					newIndices.push( index.getX( i + 2 ) );
					newIndices.push( index.getX( i + 1 ) );
					newIndices.push( index.getX( i ) );

				}

			}

		}

		if ( ( newIndices.length / 3 ) !== numberOfTriangles ) {

			console.error( 'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.' );

		}

		// build final geometry

		const newGeometry = geometry.clone();
		newGeometry.setIndex( newIndices );
		newGeometry.clearGroups();

		return newGeometry;

	} else {

		console.error( 'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:', drawMode );
		return geometry;

	}

}

/**
 * Calculates the morphed attributes of a morphed/skinned BufferGeometry.
 * Helpful for Raytracing or Decals.
 * @param {Mesh | Line | Points} object An instance of Mesh, Line or Points.
 * @return {Object} An Object with original position/normal attributes and morphed ones.
 */
function computeMorphedAttributes( object ) {

	const _vA = new Vector3();
	const _vB = new Vector3();
	const _vC = new Vector3();

	const _tempA = new Vector3();
	const _tempB = new Vector3();
	const _tempC = new Vector3();

	const _morphA = new Vector3();
	const _morphB = new Vector3();
	const _morphC = new Vector3();

	function _calculateMorphedAttributeData(
		object,
		attribute,
		morphAttribute,
		morphTargetsRelative,
		a,
		b,
		c,
		modifiedAttributeArray
	) {

		_vA.fromBufferAttribute( attribute, a );
		_vB.fromBufferAttribute( attribute, b );
		_vC.fromBufferAttribute( attribute, c );

		const morphInfluences = object.morphTargetInfluences;

		if ( morphAttribute && morphInfluences ) {

			_morphA.set( 0, 0, 0 );
			_morphB.set( 0, 0, 0 );
			_morphC.set( 0, 0, 0 );

			for ( let i = 0, il = morphAttribute.length; i < il; i ++ ) {

				const influence = morphInfluences[ i ];
				const morph = morphAttribute[ i ];

				if ( influence === 0 ) continue;

				_tempA.fromBufferAttribute( morph, a );
				_tempB.fromBufferAttribute( morph, b );
				_tempC.fromBufferAttribute( morph, c );

				if ( morphTargetsRelative ) {

					_morphA.addScaledVector( _tempA, influence );
					_morphB.addScaledVector( _tempB, influence );
					_morphC.addScaledVector( _tempC, influence );

				} else {

					_morphA.addScaledVector( _tempA.sub( _vA ), influence );
					_morphB.addScaledVector( _tempB.sub( _vB ), influence );
					_morphC.addScaledVector( _tempC.sub( _vC ), influence );

				}

			}

			_vA.add( _morphA );
			_vB.add( _morphB );
			_vC.add( _morphC );

		}

		if ( object.isSkinnedMesh ) {

			object.applyBoneTransform( a, _vA );
			object.applyBoneTransform( b, _vB );
			object.applyBoneTransform( c, _vC );

		}

		modifiedAttributeArray[ a * 3 + 0 ] = _vA.x;
		modifiedAttributeArray[ a * 3 + 1 ] = _vA.y;
		modifiedAttributeArray[ a * 3 + 2 ] = _vA.z;
		modifiedAttributeArray[ b * 3 + 0 ] = _vB.x;
		modifiedAttributeArray[ b * 3 + 1 ] = _vB.y;
		modifiedAttributeArray[ b * 3 + 2 ] = _vB.z;
		modifiedAttributeArray[ c * 3 + 0 ] = _vC.x;
		modifiedAttributeArray[ c * 3 + 1 ] = _vC.y;
		modifiedAttributeArray[ c * 3 + 2 ] = _vC.z;

	}

	const geometry = object.geometry;
	const material = object.material;

	let a, b, c;
	const index = geometry.index;
	const positionAttribute = geometry.attributes.position;
	const morphPosition = geometry.morphAttributes.position;
	const morphTargetsRelative = geometry.morphTargetsRelative;
	const normalAttribute = geometry.attributes.normal;
	const morphNormal = geometry.morphAttributes.position;

	const groups = geometry.groups;
	const drawRange = geometry.drawRange;
	let i, j, il, jl;
	let group;
	let start, end;

	const modifiedPosition = new Float32Array( positionAttribute.count * positionAttribute.itemSize );
	const modifiedNormal = new Float32Array( normalAttribute.count * normalAttribute.itemSize );

	if ( index !== null ) {

		// indexed buffer geometry

		if ( Array.isArray( material ) ) {

			for ( i = 0, il = groups.length; i < il; i ++ ) {

				group = groups[ i ];

				start = Math.max( group.start, drawRange.start );
				end = Math.min( ( group.start + group.count ), ( drawRange.start + drawRange.count ) );

				for ( j = start, jl = end; j < jl; j += 3 ) {

					a = index.getX( j );
					b = index.getX( j + 1 );
					c = index.getX( j + 2 );

					_calculateMorphedAttributeData(
						object,
						positionAttribute,
						morphPosition,
						morphTargetsRelative,
						a, b, c,
						modifiedPosition
					);

					_calculateMorphedAttributeData(
						object,
						normalAttribute,
						morphNormal,
						morphTargetsRelative,
						a, b, c,
						modifiedNormal
					);

				}

			}

		} else {

			start = Math.max( 0, drawRange.start );
			end = Math.min( index.count, ( drawRange.start + drawRange.count ) );

			for ( i = start, il = end; i < il; i += 3 ) {

				a = index.getX( i );
				b = index.getX( i + 1 );
				c = index.getX( i + 2 );

				_calculateMorphedAttributeData(
					object,
					positionAttribute,
					morphPosition,
					morphTargetsRelative,
					a, b, c,
					modifiedPosition
				);

				_calculateMorphedAttributeData(
					object,
					normalAttribute,
					morphNormal,
					morphTargetsRelative,
					a, b, c,
					modifiedNormal
				);

			}

		}

	} else {

		// non-indexed buffer geometry

		if ( Array.isArray( material ) ) {

			for ( i = 0, il = groups.length; i < il; i ++ ) {

				group = groups[ i ];

				start = Math.max( group.start, drawRange.start );
				end = Math.min( ( group.start + group.count ), ( drawRange.start + drawRange.count ) );

				for ( j = start, jl = end; j < jl; j += 3 ) {

					a = j;
					b = j + 1;
					c = j + 2;

					_calculateMorphedAttributeData(
						object,
						positionAttribute,
						morphPosition,
						morphTargetsRelative,
						a, b, c,
						modifiedPosition
					);

					_calculateMorphedAttributeData(
						object,
						normalAttribute,
						morphNormal,
						morphTargetsRelative,
						a, b, c,
						modifiedNormal
					);

				}

			}

		} else {

			start = Math.max( 0, drawRange.start );
			end = Math.min( positionAttribute.count, ( drawRange.start + drawRange.count ) );

			for ( i = start, il = end; i < il; i += 3 ) {

				a = i;
				b = i + 1;
				c = i + 2;

				_calculateMorphedAttributeData(
					object,
					positionAttribute,
					morphPosition,
					morphTargetsRelative,
					a, b, c,
					modifiedPosition
				);

				_calculateMorphedAttributeData(
					object,
					normalAttribute,
					morphNormal,
					morphTargetsRelative,
					a, b, c,
					modifiedNormal
				);

			}

		}

	}

	const morphedPositionAttribute = new Float32BufferAttribute( modifiedPosition, 3 );
	const morphedNormalAttribute = new Float32BufferAttribute( modifiedNormal, 3 );

	return {

		positionAttribute: positionAttribute,
		normalAttribute: normalAttribute,
		morphedPositionAttribute: morphedPositionAttribute,
		morphedNormalAttribute: morphedNormalAttribute

	};

}

function mergeGroups( geometry ) {

	if ( geometry.groups.length === 0 ) {

		console.warn( 'THREE.BufferGeometryUtils.mergeGroups(): No groups are defined. Nothing to merge.' );
		return geometry;

	}

	let groups = geometry.groups;

	// sort groups by material index

	groups = groups.sort( ( a, b ) => {

		if ( a.materialIndex !== b.materialIndex ) return a.materialIndex - b.materialIndex;

		return a.start - b.start;

	} );

	// create index for non-indexed geometries

	if ( geometry.getIndex() === null ) {

		const positionAttribute = geometry.getAttribute( 'position' );
		const indices = [];

		for ( let i = 0; i < positionAttribute.count; i += 3 ) {

			indices.push( i, i + 1, i + 2 );

		}

		geometry.setIndex( indices );

	}

	// sort index

	const index = geometry.getIndex();

	const newIndices = [];

	for ( let i = 0; i < groups.length; i ++ ) {

		const group = groups[ i ];

		const groupStart = group.start;
		const groupLength = groupStart + group.count;

		for ( let j = groupStart; j < groupLength; j ++ ) {

			newIndices.push( index.getX( j ) );

		}

	}

	geometry.dispose(); // Required to force buffer recreation
	geometry.setIndex( newIndices );

	// update groups indices

	let start = 0;

	for ( let i = 0; i < groups.length; i ++ ) {

		const group = groups[ i ];

		group.start = start;
		start += group.count;

	}

	// merge groups

	let currentGroup = groups[ 0 ];

	geometry.groups = [ currentGroup ];

	for ( let i = 1; i < groups.length; i ++ ) {

		const group = groups[ i ];

		if ( currentGroup.materialIndex === group.materialIndex ) {

			currentGroup.count += group.count;

		} else {

			currentGroup = group;
			geometry.groups.push( currentGroup );

		}

	}

	return geometry;

}


/**
 * Modifies the supplied geometry if it is non-indexed, otherwise creates a new,
 * non-indexed geometry. Returns the geometry with smooth normals everywhere except
 * faces that meet at an angle greater than the crease angle.
 *
 * @param {BufferGeometry} geometry
 * @param {number} [creaseAngle]
 * @return {BufferGeometry}
 */
function toCreasedNormals( geometry, creaseAngle = Math.PI / 3 /* 60 degrees */ ) {

	const creaseDot = Math.cos( creaseAngle );
	const hashMultiplier = ( 1 + 1e-10 ) * 1e2;

	// reusable vectors
	const verts = [ new Vector3(), new Vector3(), new Vector3() ];
	const tempVec1 = new Vector3();
	const tempVec2 = new Vector3();
	const tempNorm = new Vector3();
	const tempNorm2 = new Vector3();

	// hashes a vector
	function hashVertex( v ) {

		const x = ~ ~ ( v.x * hashMultiplier );
		const y = ~ ~ ( v.y * hashMultiplier );
		const z = ~ ~ ( v.z * hashMultiplier );
		return `${x},${y},${z}`;

	}

	// BufferGeometry.toNonIndexed() warns if the geometry is non-indexed
	// and returns the original geometry
	const resultGeometry = geometry.index ? geometry.toNonIndexed() : geometry;
	const posAttr = resultGeometry.attributes.position;
	const vertexMap = {};

	// find all the normals shared by commonly located vertices
	for ( let i = 0, l = posAttr.count / 3; i < l; i ++ ) {

		const i3 = 3 * i;
		const a = verts[ 0 ].fromBufferAttribute( posAttr, i3 + 0 );
		const b = verts[ 1 ].fromBufferAttribute( posAttr, i3 + 1 );
		const c = verts[ 2 ].fromBufferAttribute( posAttr, i3 + 2 );

		tempVec1.subVectors( c, b );
		tempVec2.subVectors( a, b );

		// add the normal to the map for all vertices
		const normal = new Vector3().crossVectors( tempVec1, tempVec2 ).normalize();
		for ( let n = 0; n < 3; n ++ ) {

			const vert = verts[ n ];
			const hash = hashVertex( vert );
			if ( ! ( hash in vertexMap ) ) {

				vertexMap[ hash ] = [];

			}

			vertexMap[ hash ].push( normal );

		}

	}

	// average normals from all vertices that share a common location if they are within the
	// provided crease threshold
	const normalArray = new Float32Array( posAttr.count * 3 );
	const normAttr = new BufferAttribute( normalArray, 3, false );
	for ( let i = 0, l = posAttr.count / 3; i < l; i ++ ) {

		// get the face normal for this vertex
		const i3 = 3 * i;
		const a = verts[ 0 ].fromBufferAttribute( posAttr, i3 + 0 );
		const b = verts[ 1 ].fromBufferAttribute( posAttr, i3 + 1 );
		const c = verts[ 2 ].fromBufferAttribute( posAttr, i3 + 2 );

		tempVec1.subVectors( c, b );
		tempVec2.subVectors( a, b );

		tempNorm.crossVectors( tempVec1, tempVec2 ).normalize();

		// average all normals that meet the threshold and set the normal value
		for ( let n = 0; n < 3; n ++ ) {

			const vert = verts[ n ];
			const hash = hashVertex( vert );
			const otherNormals = vertexMap[ hash ];
			tempNorm2.set( 0, 0, 0 );

			for ( let k = 0, lk = otherNormals.length; k < lk; k ++ ) {

				const otherNorm = otherNormals[ k ];
				if ( tempNorm.dot( otherNorm ) > creaseDot ) {

					tempNorm2.add( otherNorm );

				}

			}

			tempNorm2.normalize();
			normAttr.setXYZ( i3 + n, tempNorm2.x, tempNorm2.y, tempNorm2.z );

		}

	}

	resultGeometry.setAttribute( 'normal', normAttr );
	return resultGeometry;

}

function mergeBufferGeometries( geometries, useGroups = false ) {

	console.warn( 'THREE.BufferGeometryUtils: mergeBufferGeometries() has been renamed to mergeGeometries().' ); // @deprecated, r151
	return mergeGeometries( geometries, useGroups );

}

function mergeBufferAttributes( attributes ) {

	console.warn( 'THREE.BufferGeometryUtils: mergeBufferAttributes() has been renamed to mergeAttributes().' ); // @deprecated, r151
	return mergeAttributes( attributes );

}

return toTrianglesDrawMode})();
const GLTFLoader=(()=>{const {
	AnimationClip,
	Bone,
	Box3,
	BufferAttribute,
	BufferGeometry,
	ClampToEdgeWrapping,
	Color,
	ColorManagement,
	DirectionalLight,
	DoubleSide,
	FileLoader,
	FrontSide,
	Group,
	ImageBitmapLoader,
	InstancedMesh,
	InterleavedBuffer,
	InterleavedBufferAttribute,
	Interpolant,
	InterpolateDiscrete,
	InterpolateLinear,
	Line,
	LineBasicMaterial,
	LineLoop,
	LineSegments,
	LinearFilter,
	LinearMipmapLinearFilter,
	LinearMipmapNearestFilter,
	LinearSRGBColorSpace,
	Loader,
	LoaderUtils,
	Material,
	MathUtils,
	Matrix4,
	Mesh,
	MeshBasicMaterial,
	MeshPhysicalMaterial,
	MeshStandardMaterial,
	MirroredRepeatWrapping,
	NearestFilter,
	NearestMipmapLinearFilter,
	NearestMipmapNearestFilter,
	NumberKeyframeTrack,
	Object3D,
	OrthographicCamera,
	PerspectiveCamera,
	PointLight,
	Points,
	PointsMaterial,
	PropertyBinding,
	Quaternion,
	QuaternionKeyframeTrack,
	RepeatWrapping,
	Skeleton,
	SkinnedMesh,
	Sphere,
	SpotLight,
	Texture,
	TextureLoader,
	TriangleFanDrawMode,
	TriangleStripDrawMode,
	Vector2,
	Vector3,
	VectorKeyframeTrack,
	SRGBColorSpace,
	InstancedBufferAttribute
}=THREE;


class GLTFLoader extends Loader {

	constructor( manager ) {

		super( manager );

		this.dracoLoader = null;
		this.ktx2Loader = null;
		this.meshoptDecoder = null;

		this.pluginCallbacks = [];

		this.register( function ( parser ) {

			return new GLTFMaterialsClearcoatExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFTextureBasisUExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFTextureWebPExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFTextureAVIFExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsSheenExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsTransmissionExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsVolumeExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsIorExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsEmissiveStrengthExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsSpecularExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsIridescenceExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsAnisotropyExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMaterialsBumpExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFLightsExtension( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMeshoptCompression( parser );

		} );

		this.register( function ( parser ) {

			return new GLTFMeshGpuInstancing( parser );

		} );

	}

	load( url, onLoad, onProgress, onError ) {

		const scope = this;

		let resourcePath;

		if ( this.resourcePath !== '' ) {

			resourcePath = this.resourcePath;

		} else if ( this.path !== '' ) {

			// If a base path is set, resources will be relative paths from that plus the relative path of the gltf file
			// Example  path = 'https://my-cnd-server.com/', url = 'assets/models/model.gltf'
			// resourcePath = 'https://my-cnd-server.com/assets/models/'
			// referenced resource 'model.bin' will be loaded from 'https://my-cnd-server.com/assets/models/model.bin'
			// referenced resource '../textures/texture.png' will be loaded from 'https://my-cnd-server.com/assets/textures/texture.png'
			const relativeUrl = LoaderUtils.extractUrlBase( url );
			resourcePath = LoaderUtils.resolveURL( relativeUrl, this.path );

		} else {

			resourcePath = LoaderUtils.extractUrlBase( url );

		}

		// Tells the LoadingManager to track an extra item, which resolves after
		// the model is fully loaded. This means the count of items loaded will
		// be incorrect, but ensures manager.onLoad() does not fire early.
		this.manager.itemStart( url );

		const _onError = function ( e ) {

			if ( onError ) {

				onError( e );

			} else {

				console.error( e );

			}

			scope.manager.itemError( url );
			scope.manager.itemEnd( url );

		};

		const loader = new FileLoader( this.manager );

		loader.setPath( this.path );
		loader.setResponseType( 'arraybuffer' );
		loader.setRequestHeader( this.requestHeader );
		loader.setWithCredentials( this.withCredentials );

		loader.load( url, function ( data ) {

			try {

				scope.parse( data, resourcePath, function ( gltf ) {

					onLoad( gltf );

					scope.manager.itemEnd( url );

				}, _onError );

			} catch ( e ) {

				_onError( e );

			}

		}, onProgress, _onError );

	}

	setDRACOLoader( dracoLoader ) {

		this.dracoLoader = dracoLoader;
		return this;

	}

	setDDSLoader() {

		throw new Error(

			'THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".'

		);

	}

	setKTX2Loader( ktx2Loader ) {

		this.ktx2Loader = ktx2Loader;
		return this;

	}

	setMeshoptDecoder( meshoptDecoder ) {

		this.meshoptDecoder = meshoptDecoder;
		return this;

	}

	register( callback ) {

		if ( this.pluginCallbacks.indexOf( callback ) === - 1 ) {

			this.pluginCallbacks.push( callback );

		}

		return this;

	}

	unregister( callback ) {

		if ( this.pluginCallbacks.indexOf( callback ) !== - 1 ) {

			this.pluginCallbacks.splice( this.pluginCallbacks.indexOf( callback ), 1 );

		}

		return this;

	}

	parse( data, path, onLoad, onError ) {

		let json;
		const extensions = {};
		const plugins = {};
		const textDecoder = new TextDecoder();

		if ( typeof data === 'string' ) {

			json = JSON.parse( data );

		} else if ( data instanceof ArrayBuffer ) {

			const magic = textDecoder.decode( new Uint8Array( data, 0, 4 ) );

			if ( magic === BINARY_EXTENSION_HEADER_MAGIC ) {

				try {

					extensions[ EXTENSIONS.KHR_BINARY_GLTF ] = new GLTFBinaryExtension( data );

				} catch ( error ) {

					if ( onError ) onError( error );
					return;

				}

				json = JSON.parse( extensions[ EXTENSIONS.KHR_BINARY_GLTF ].content );

			} else {

				json = JSON.parse( textDecoder.decode( data ) );

			}

		} else {

			json = data;

		}

		if ( json.asset === undefined || json.asset.version[ 0 ] < 2 ) {

			if ( onError ) onError( new Error( 'THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.' ) );
			return;

		}

		const parser = new GLTFParser( json, {

			path: path || this.resourcePath || '',
			crossOrigin: this.crossOrigin,
			requestHeader: this.requestHeader,
			manager: this.manager,
			ktx2Loader: this.ktx2Loader,
			meshoptDecoder: this.meshoptDecoder

		} );

		parser.fileLoader.setRequestHeader( this.requestHeader );

		for ( let i = 0; i < this.pluginCallbacks.length; i ++ ) {

			const plugin = this.pluginCallbacks[ i ]( parser );

			if ( ! plugin.name ) console.error( 'THREE.GLTFLoader: Invalid plugin found: missing name' );

			plugins[ plugin.name ] = plugin;

			// Workaround to avoid determining as unknown extension
			// in addUnknownExtensionsToUserData().
			// Remove this workaround if we move all the existing
			// extension handlers to plugin system
			extensions[ plugin.name ] = true;

		}

		if ( json.extensionsUsed ) {

			for ( let i = 0; i < json.extensionsUsed.length; ++ i ) {

				const extensionName = json.extensionsUsed[ i ];
				const extensionsRequired = json.extensionsRequired || [];

				switch ( extensionName ) {

					case EXTENSIONS.KHR_MATERIALS_UNLIT:
						extensions[ extensionName ] = new GLTFMaterialsUnlitExtension();
						break;

					case EXTENSIONS.KHR_DRACO_MESH_COMPRESSION:
						extensions[ extensionName ] = new GLTFDracoMeshCompressionExtension( json, this.dracoLoader );
						break;

					case EXTENSIONS.KHR_TEXTURE_TRANSFORM:
						extensions[ extensionName ] = new GLTFTextureTransformExtension();
						break;

					case EXTENSIONS.KHR_MESH_QUANTIZATION:
						extensions[ extensionName ] = new GLTFMeshQuantizationExtension();
						break;

					default:

						if ( extensionsRequired.indexOf( extensionName ) >= 0 && plugins[ extensionName ] === undefined ) {

							console.warn( 'THREE.GLTFLoader: Unknown extension "' + extensionName + '".' );

						}

				}

			}

		}

		parser.setExtensions( extensions );
		parser.setPlugins( plugins );
		parser.parse( onLoad, onError );

	}

	parseAsync( data, path ) {

		const scope = this;

		return new Promise( function ( resolve, reject ) {

			scope.parse( data, path, resolve, reject );

		} );

	}

}

/* GLTFREGISTRY */

function GLTFRegistry() {

	let objects = {};

	return	{

		get: function ( key ) {

			return objects[ key ];

		},

		add: function ( key, object ) {

			objects[ key ] = object;

		},

		remove: function ( key ) {

			delete objects[ key ];

		},

		removeAll: function () {

			objects = {};

		}

	};

}

/*********************************/
/********** EXTENSIONS ***********/
/*********************************/

const EXTENSIONS = {
	KHR_BINARY_GLTF: 'KHR_binary_glTF',
	KHR_DRACO_MESH_COMPRESSION: 'KHR_draco_mesh_compression',
	KHR_LIGHTS_PUNCTUAL: 'KHR_lights_punctual',
	KHR_MATERIALS_CLEARCOAT: 'KHR_materials_clearcoat',
	KHR_MATERIALS_IOR: 'KHR_materials_ior',
	KHR_MATERIALS_SHEEN: 'KHR_materials_sheen',
	KHR_MATERIALS_SPECULAR: 'KHR_materials_specular',
	KHR_MATERIALS_TRANSMISSION: 'KHR_materials_transmission',
	KHR_MATERIALS_IRIDESCENCE: 'KHR_materials_iridescence',
	KHR_MATERIALS_ANISOTROPY: 'KHR_materials_anisotropy',
	KHR_MATERIALS_UNLIT: 'KHR_materials_unlit',
	KHR_MATERIALS_VOLUME: 'KHR_materials_volume',
	KHR_TEXTURE_BASISU: 'KHR_texture_basisu',
	KHR_TEXTURE_TRANSFORM: 'KHR_texture_transform',
	KHR_MESH_QUANTIZATION: 'KHR_mesh_quantization',
	KHR_MATERIALS_EMISSIVE_STRENGTH: 'KHR_materials_emissive_strength',
	EXT_MATERIALS_BUMP: 'EXT_materials_bump',
	EXT_TEXTURE_WEBP: 'EXT_texture_webp',
	EXT_TEXTURE_AVIF: 'EXT_texture_avif',
	EXT_MESHOPT_COMPRESSION: 'EXT_meshopt_compression',
	EXT_MESH_GPU_INSTANCING: 'EXT_mesh_gpu_instancing'
};

/**
 * Punctual Lights Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_lights_punctual
 */
class GLTFLightsExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_LIGHTS_PUNCTUAL;

		// Object3D instance caches
		this.cache = { refs: {}, uses: {} };

	}

	_markDefs() {

		const parser = this.parser;
		const nodeDefs = this.parser.json.nodes || [];

		for ( let nodeIndex = 0, nodeLength = nodeDefs.length; nodeIndex < nodeLength; nodeIndex ++ ) {

			const nodeDef = nodeDefs[ nodeIndex ];

			if ( nodeDef.extensions
					&& nodeDef.extensions[ this.name ]
					&& nodeDef.extensions[ this.name ].light !== undefined ) {

				parser._addNodeRef( this.cache, nodeDef.extensions[ this.name ].light );

			}

		}

	}

	_loadLight( lightIndex ) {

		const parser = this.parser;
		const cacheKey = 'light:' + lightIndex;
		let dependency = parser.cache.get( cacheKey );

		if ( dependency ) return dependency;

		const json = parser.json;
		const extensions = ( json.extensions && json.extensions[ this.name ] ) || {};
		const lightDefs = extensions.lights || [];
		const lightDef = lightDefs[ lightIndex ];
		let lightNode;

		const color = new Color( 0xffffff );

		if ( lightDef.color !== undefined ) color.setRGB( lightDef.color[ 0 ], lightDef.color[ 1 ], lightDef.color[ 2 ], LinearSRGBColorSpace );

		const range = lightDef.range !== undefined ? lightDef.range : 0;

		switch ( lightDef.type ) {

			case 'directional':
				lightNode = new DirectionalLight( color );
				lightNode.target.position.set( 0, 0, - 1 );
				lightNode.add( lightNode.target );
				break;

			case 'point':
				lightNode = new PointLight( color );
				lightNode.distance = range;
				break;

			case 'spot':
				lightNode = new SpotLight( color );
				lightNode.distance = range;
				// Handle spotlight properties.
				lightDef.spot = lightDef.spot || {};
				lightDef.spot.innerConeAngle = lightDef.spot.innerConeAngle !== undefined ? lightDef.spot.innerConeAngle : 0;
				lightDef.spot.outerConeAngle = lightDef.spot.outerConeAngle !== undefined ? lightDef.spot.outerConeAngle : Math.PI / 4.0;
				lightNode.angle = lightDef.spot.outerConeAngle;
				lightNode.penumbra = 1.0 - lightDef.spot.innerConeAngle / lightDef.spot.outerConeAngle;
				lightNode.target.position.set( 0, 0, - 1 );
				lightNode.add( lightNode.target );
				break;

			default:
				throw new Error( 'THREE.GLTFLoader: Unexpected light type: ' + lightDef.type );

		}

		// Some lights (e.g. spot) default to a position other than the origin. Reset the position
		// here, because node-level parsing will only override position if explicitly specified.
		lightNode.position.set( 0, 0, 0 );

		lightNode.decay = 2;

		assignExtrasToUserData( lightNode, lightDef );

		if ( lightDef.intensity !== undefined ) lightNode.intensity = lightDef.intensity;

		lightNode.name = parser.createUniqueName( lightDef.name || ( 'light_' + lightIndex ) );

		dependency = Promise.resolve( lightNode );

		parser.cache.add( cacheKey, dependency );

		return dependency;

	}

	getDependency( type, index ) {

		if ( type !== 'light' ) return;

		return this._loadLight( index );

	}

	createNodeAttachment( nodeIndex ) {

		const self = this;
		const parser = this.parser;
		const json = parser.json;
		const nodeDef = json.nodes[ nodeIndex ];
		const lightDef = ( nodeDef.extensions && nodeDef.extensions[ this.name ] ) || {};
		const lightIndex = lightDef.light;

		if ( lightIndex === undefined ) return null;

		return this._loadLight( lightIndex ).then( function ( light ) {

			return parser._getNodeRef( self.cache, lightIndex, light );

		} );

	}

}

/**
 * Unlit Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_unlit
 */
class GLTFMaterialsUnlitExtension {

	constructor() {

		this.name = EXTENSIONS.KHR_MATERIALS_UNLIT;

	}

	getMaterialType() {

		return MeshBasicMaterial;

	}

	extendParams( materialParams, materialDef, parser ) {

		const pending = [];

		materialParams.color = new Color( 1.0, 1.0, 1.0 );
		materialParams.opacity = 1.0;

		const metallicRoughness = materialDef.pbrMetallicRoughness;

		if ( metallicRoughness ) {

			if ( Array.isArray( metallicRoughness.baseColorFactor ) ) {

				const array = metallicRoughness.baseColorFactor;

				materialParams.color.setRGB( array[ 0 ], array[ 1 ], array[ 2 ], LinearSRGBColorSpace );
				materialParams.opacity = array[ 3 ];

			}

			if ( metallicRoughness.baseColorTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'map', metallicRoughness.baseColorTexture, SRGBColorSpace ) );

			}

		}

		return Promise.all( pending );

	}

}

/**
 * Materials Emissive Strength Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/blob/5768b3ce0ef32bc39cdf1bef10b948586635ead3/extensions/2.0/Khronos/KHR_materials_emissive_strength/README.md
 */
class GLTFMaterialsEmissiveStrengthExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_EMISSIVE_STRENGTH;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const emissiveStrength = materialDef.extensions[ this.name ].emissiveStrength;

		if ( emissiveStrength !== undefined ) {

			materialParams.emissiveIntensity = emissiveStrength;

		}

		return Promise.resolve();

	}

}

/**
 * Clearcoat Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_clearcoat
 */
class GLTFMaterialsClearcoatExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_CLEARCOAT;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		if ( extension.clearcoatFactor !== undefined ) {

			materialParams.clearcoat = extension.clearcoatFactor;

		}

		if ( extension.clearcoatTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'clearcoatMap', extension.clearcoatTexture ) );

		}

		if ( extension.clearcoatRoughnessFactor !== undefined ) {

			materialParams.clearcoatRoughness = extension.clearcoatRoughnessFactor;

		}

		if ( extension.clearcoatRoughnessTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'clearcoatRoughnessMap', extension.clearcoatRoughnessTexture ) );

		}

		if ( extension.clearcoatNormalTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'clearcoatNormalMap', extension.clearcoatNormalTexture ) );

			if ( extension.clearcoatNormalTexture.scale !== undefined ) {

				const scale = extension.clearcoatNormalTexture.scale;

				materialParams.clearcoatNormalScale = new Vector2( scale, scale );

			}

		}

		return Promise.all( pending );

	}

}

/**
 * Iridescence Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_iridescence
 */
class GLTFMaterialsIridescenceExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_IRIDESCENCE;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		if ( extension.iridescenceFactor !== undefined ) {

			materialParams.iridescence = extension.iridescenceFactor;

		}

		if ( extension.iridescenceTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'iridescenceMap', extension.iridescenceTexture ) );

		}

		if ( extension.iridescenceIor !== undefined ) {

			materialParams.iridescenceIOR = extension.iridescenceIor;

		}

		if ( materialParams.iridescenceThicknessRange === undefined ) {

			materialParams.iridescenceThicknessRange = [ 100, 400 ];

		}

		if ( extension.iridescenceThicknessMinimum !== undefined ) {

			materialParams.iridescenceThicknessRange[ 0 ] = extension.iridescenceThicknessMinimum;

		}

		if ( extension.iridescenceThicknessMaximum !== undefined ) {

			materialParams.iridescenceThicknessRange[ 1 ] = extension.iridescenceThicknessMaximum;

		}

		if ( extension.iridescenceThicknessTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'iridescenceThicknessMap', extension.iridescenceThicknessTexture ) );

		}

		return Promise.all( pending );

	}

}

/**
 * Sheen Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_materials_sheen
 */
class GLTFMaterialsSheenExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_SHEEN;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		materialParams.sheenColor = new Color( 0, 0, 0 );
		materialParams.sheenRoughness = 0;
		materialParams.sheen = 1;

		const extension = materialDef.extensions[ this.name ];

		if ( extension.sheenColorFactor !== undefined ) {

			const colorFactor = extension.sheenColorFactor;
			materialParams.sheenColor.setRGB( colorFactor[ 0 ], colorFactor[ 1 ], colorFactor[ 2 ], LinearSRGBColorSpace );

		}

		if ( extension.sheenRoughnessFactor !== undefined ) {

			materialParams.sheenRoughness = extension.sheenRoughnessFactor;

		}

		if ( extension.sheenColorTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'sheenColorMap', extension.sheenColorTexture, SRGBColorSpace ) );

		}

		if ( extension.sheenRoughnessTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'sheenRoughnessMap', extension.sheenRoughnessTexture ) );

		}

		return Promise.all( pending );

	}

}

/**
 * Transmission Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_transmission
 * Draft: https://github.com/KhronosGroup/glTF/pull/1698
 */
class GLTFMaterialsTransmissionExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_TRANSMISSION;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		if ( extension.transmissionFactor !== undefined ) {

			materialParams.transmission = extension.transmissionFactor;

		}

		if ( extension.transmissionTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'transmissionMap', extension.transmissionTexture ) );

		}

		return Promise.all( pending );

	}

}

/**
 * Materials Volume Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_volume
 */
class GLTFMaterialsVolumeExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_VOLUME;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		materialParams.thickness = extension.thicknessFactor !== undefined ? extension.thicknessFactor : 0;

		if ( extension.thicknessTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'thicknessMap', extension.thicknessTexture ) );

		}

		materialParams.attenuationDistance = extension.attenuationDistance || Infinity;

		const colorArray = extension.attenuationColor || [ 1, 1, 1 ];
		materialParams.attenuationColor = new Color().setRGB( colorArray[ 0 ], colorArray[ 1 ], colorArray[ 2 ], LinearSRGBColorSpace );

		return Promise.all( pending );

	}

}

/**
 * Materials ior Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_ior
 */
class GLTFMaterialsIorExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_IOR;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const extension = materialDef.extensions[ this.name ];

		materialParams.ior = extension.ior !== undefined ? extension.ior : 1.5;

		return Promise.resolve();

	}

}

/**
 * Materials specular Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_specular
 */
class GLTFMaterialsSpecularExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_SPECULAR;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		materialParams.specularIntensity = extension.specularFactor !== undefined ? extension.specularFactor : 1.0;

		if ( extension.specularTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'specularIntensityMap', extension.specularTexture ) );

		}

		const colorArray = extension.specularColorFactor || [ 1, 1, 1 ];
		materialParams.specularColor = new Color().setRGB( colorArray[ 0 ], colorArray[ 1 ], colorArray[ 2 ], LinearSRGBColorSpace );

		if ( extension.specularColorTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'specularColorMap', extension.specularColorTexture, SRGBColorSpace ) );

		}

		return Promise.all( pending );

	}

}


/**
 * Materials bump Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/EXT_materials_bump
 */
class GLTFMaterialsBumpExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.EXT_MATERIALS_BUMP;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		materialParams.bumpScale = extension.bumpFactor !== undefined ? extension.bumpFactor : 1.0;

		if ( extension.bumpTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'bumpMap', extension.bumpTexture ) );

		}

		return Promise.all( pending );

	}

}

/**
 * Materials anisotropy Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_anisotropy
 */
class GLTFMaterialsAnisotropyExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_ANISOTROPY;

	}

	getMaterialType( materialIndex ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;

		return MeshPhysicalMaterial;

	}

	extendMaterialParams( materialIndex, materialParams ) {

		const parser = this.parser;
		const materialDef = parser.json.materials[ materialIndex ];

		if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

			return Promise.resolve();

		}

		const pending = [];

		const extension = materialDef.extensions[ this.name ];

		if ( extension.anisotropyStrength !== undefined ) {

			materialParams.anisotropy = extension.anisotropyStrength;

		}

		if ( extension.anisotropyRotation !== undefined ) {

			materialParams.anisotropyRotation = extension.anisotropyRotation;

		}

		if ( extension.anisotropyTexture !== undefined ) {

			pending.push( parser.assignTexture( materialParams, 'anisotropyMap', extension.anisotropyTexture ) );

		}

		return Promise.all( pending );

	}

}

/**
 * BasisU Texture Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_texture_basisu
 */
class GLTFTextureBasisUExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.KHR_TEXTURE_BASISU;

	}

	loadTexture( textureIndex ) {

		const parser = this.parser;
		const json = parser.json;

		const textureDef = json.textures[ textureIndex ];

		if ( ! textureDef.extensions || ! textureDef.extensions[ this.name ] ) {

			return null;

		}

		const extension = textureDef.extensions[ this.name ];
		const loader = parser.options.ktx2Loader;

		if ( ! loader ) {

			if ( json.extensionsRequired && json.extensionsRequired.indexOf( this.name ) >= 0 ) {

				throw new Error( 'THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures' );

			} else {

				// Assumes that the extension is optional and that a fallback texture is present
				return null;

			}

		}

		return parser.loadTextureImage( textureIndex, extension.source, loader );

	}

}

/**
 * WebP Texture Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_texture_webp
 */
class GLTFTextureWebPExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.EXT_TEXTURE_WEBP;
		this.isSupported = null;

	}

	loadTexture( textureIndex ) {

		const name = this.name;
		const parser = this.parser;
		const json = parser.json;

		const textureDef = json.textures[ textureIndex ];

		if ( ! textureDef.extensions || ! textureDef.extensions[ name ] ) {

			return null;

		}

		const extension = textureDef.extensions[ name ];
		const source = json.images[ extension.source ];

		let loader = parser.textureLoader;
		if ( source.uri ) {

			const handler = parser.options.manager.getHandler( source.uri );
			if ( handler !== null ) loader = handler;

		}

		return this.detectSupport().then( function ( isSupported ) {

			if ( isSupported ) return parser.loadTextureImage( textureIndex, extension.source, loader );

			if ( json.extensionsRequired && json.extensionsRequired.indexOf( name ) >= 0 ) {

				throw new Error( 'THREE.GLTFLoader: WebP required by asset but unsupported.' );

			}

			// Fall back to PNG or JPEG.
			return parser.loadTexture( textureIndex );

		} );

	}

	detectSupport() {

		if ( ! this.isSupported ) {

			this.isSupported = new Promise( function ( resolve ) {

				const image = new Image();

				// Lossy test image. Support for lossy images doesn't guarantee support for all
				// WebP images, unfortunately.
				image.src = 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA';

				image.onload = image.onerror = function () {

					resolve( image.height === 1 );

				};

			} );

		}

		return this.isSupported;

	}

}

/**
 * AVIF Texture Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_texture_avif
 */
class GLTFTextureAVIFExtension {

	constructor( parser ) {

		this.parser = parser;
		this.name = EXTENSIONS.EXT_TEXTURE_AVIF;
		this.isSupported = null;

	}

	loadTexture( textureIndex ) {

		const name = this.name;
		const parser = this.parser;
		const json = parser.json;

		const textureDef = json.textures[ textureIndex ];

		if ( ! textureDef.extensions || ! textureDef.extensions[ name ] ) {

			return null;

		}

		const extension = textureDef.extensions[ name ];
		const source = json.images[ extension.source ];

		let loader = parser.textureLoader;
		if ( source.uri ) {

			const handler = parser.options.manager.getHandler( source.uri );
			if ( handler !== null ) loader = handler;

		}

		return this.detectSupport().then( function ( isSupported ) {

			if ( isSupported ) return parser.loadTextureImage( textureIndex, extension.source, loader );

			if ( json.extensionsRequired && json.extensionsRequired.indexOf( name ) >= 0 ) {

				throw new Error( 'THREE.GLTFLoader: AVIF required by asset but unsupported.' );

			}

			// Fall back to PNG or JPEG.
			return parser.loadTexture( textureIndex );

		} );

	}

	detectSupport() {

		if ( ! this.isSupported ) {

			this.isSupported = new Promise( function ( resolve ) {

				const image = new Image();

				// Lossy test image.
				image.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=';
				image.onload = image.onerror = function () {

					resolve( image.height === 1 );

				};

			} );

		}

		return this.isSupported;

	}

}

/**
 * meshopt BufferView Compression Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_meshopt_compression
 */
class GLTFMeshoptCompression {

	constructor( parser ) {

		this.name = EXTENSIONS.EXT_MESHOPT_COMPRESSION;
		this.parser = parser;

	}

	loadBufferView( index ) {

		const json = this.parser.json;
		const bufferView = json.bufferViews[ index ];

		if ( bufferView.extensions && bufferView.extensions[ this.name ] ) {

			const extensionDef = bufferView.extensions[ this.name ];

			const buffer = this.parser.getDependency( 'buffer', extensionDef.buffer );
			const decoder = this.parser.options.meshoptDecoder;

			if ( ! decoder || ! decoder.supported ) {

				if ( json.extensionsRequired && json.extensionsRequired.indexOf( this.name ) >= 0 ) {

					throw new Error( 'THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files' );

				} else {

					// Assumes that the extension is optional and that fallback buffer data is present
					return null;

				}

			}

			return buffer.then( function ( res ) {

				const byteOffset = extensionDef.byteOffset || 0;
				const byteLength = extensionDef.byteLength || 0;

				const count = extensionDef.count;
				const stride = extensionDef.byteStride;

				const source = new Uint8Array( res, byteOffset, byteLength );

				if ( decoder.decodeGltfBufferAsync ) {

					return decoder.decodeGltfBufferAsync( count, stride, source, extensionDef.mode, extensionDef.filter ).then( function ( res ) {

						return res.buffer;

					} );

				} else {

					// Support for MeshoptDecoder 0.18 or earlier, without decodeGltfBufferAsync
					return decoder.ready.then( function () {

						const result = new ArrayBuffer( count * stride );
						decoder.decodeGltfBuffer( new Uint8Array( result ), count, stride, source, extensionDef.mode, extensionDef.filter );
						return result;

					} );

				}

			} );

		} else {

			return null;

		}

	}

}

/**
 * GPU Instancing Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_mesh_gpu_instancing
 *
 */
class GLTFMeshGpuInstancing {

	constructor( parser ) {

		this.name = EXTENSIONS.EXT_MESH_GPU_INSTANCING;
		this.parser = parser;

	}

	createNodeMesh( nodeIndex ) {

		const json = this.parser.json;
		const nodeDef = json.nodes[ nodeIndex ];

		if ( ! nodeDef.extensions || ! nodeDef.extensions[ this.name ] ||
			nodeDef.mesh === undefined ) {

			return null;

		}

		const meshDef = json.meshes[ nodeDef.mesh ];

		// No Points or Lines + Instancing support yet

		for ( const primitive of meshDef.primitives ) {

			if ( primitive.mode !== WEBGL_CONSTANTS.TRIANGLES &&
				 primitive.mode !== WEBGL_CONSTANTS.TRIANGLE_STRIP &&
				 primitive.mode !== WEBGL_CONSTANTS.TRIANGLE_FAN &&
				 primitive.mode !== undefined ) {

				return null;

			}

		}

		const extensionDef = nodeDef.extensions[ this.name ];
		const attributesDef = extensionDef.attributes;

		// @TODO: Can we support InstancedMesh + SkinnedMesh?

		const pending = [];
		const attributes = {};

		for ( const key in attributesDef ) {

			pending.push( this.parser.getDependency( 'accessor', attributesDef[ key ] ).then( accessor => {

				attributes[ key ] = accessor;
				return attributes[ key ];

			} ) );

		}

		if ( pending.length < 1 ) {

			return null;

		}

		pending.push( this.parser.createNodeMesh( nodeIndex ) );

		return Promise.all( pending ).then( results => {

			const nodeObject = results.pop();
			const meshes = nodeObject.isGroup ? nodeObject.children : [ nodeObject ];
			const count = results[ 0 ].count; // All attribute counts should be same
			const instancedMeshes = [];

			for ( const mesh of meshes ) {

				// Temporal variables
				const m = new Matrix4();
				const p = new Vector3();
				const q = new Quaternion();
				const s = new Vector3( 1, 1, 1 );

				const instancedMesh = new InstancedMesh( mesh.geometry, mesh.material, count );

				for ( let i = 0; i < count; i ++ ) {

					if ( attributes.TRANSLATION ) {

						p.fromBufferAttribute( attributes.TRANSLATION, i );

					}

					if ( attributes.ROTATION ) {

						q.fromBufferAttribute( attributes.ROTATION, i );

					}

					if ( attributes.SCALE ) {

						s.fromBufferAttribute( attributes.SCALE, i );

					}

					instancedMesh.setMatrixAt( i, m.compose( p, q, s ) );

				}

				// Add instance attributes to the geometry, excluding TRS.
				for ( const attributeName in attributes ) {

					if ( attributeName === '_COLOR_0' ) {

						const attr = attributes[ attributeName ];
						instancedMesh.instanceColor = new InstancedBufferAttribute( attr.array, attr.itemSize, attr.normalized );

					} else if ( attributeName !== 'TRANSLATION' &&
						 attributeName !== 'ROTATION' &&
						 attributeName !== 'SCALE' ) {

						mesh.geometry.setAttribute( attributeName, attributes[ attributeName ] );

					}

				}

				// Just in case
				Object3D.prototype.copy.call( instancedMesh, mesh );

				this.parser.assignFinalMaterial( instancedMesh );

				instancedMeshes.push( instancedMesh );

			}

			if ( nodeObject.isGroup ) {

				nodeObject.clear();

				nodeObject.add( ... instancedMeshes );

				return nodeObject;

			}

			return instancedMeshes[ 0 ];

		} );

	}

}

/* BINARY EXTENSION */
const BINARY_EXTENSION_HEADER_MAGIC = 'glTF';
const BINARY_EXTENSION_HEADER_LENGTH = 12;
const BINARY_EXTENSION_CHUNK_TYPES = { JSON: 0x4E4F534A, BIN: 0x004E4942 };

class GLTFBinaryExtension {

	constructor( data ) {

		this.name = EXTENSIONS.KHR_BINARY_GLTF;
		this.content = null;
		this.body = null;

		const headerView = new DataView( data, 0, BINARY_EXTENSION_HEADER_LENGTH );
		const textDecoder = new TextDecoder();

		this.header = {
			magic: textDecoder.decode( new Uint8Array( data.slice( 0, 4 ) ) ),
			version: headerView.getUint32( 4, true ),
			length: headerView.getUint32( 8, true )
		};

		if ( this.header.magic !== BINARY_EXTENSION_HEADER_MAGIC ) {

			throw new Error( 'THREE.GLTFLoader: Unsupported glTF-Binary header.' );

		} else if ( this.header.version < 2.0 ) {

			throw new Error( 'THREE.GLTFLoader: Legacy binary file detected.' );

		}

		const chunkContentsLength = this.header.length - BINARY_EXTENSION_HEADER_LENGTH;
		const chunkView = new DataView( data, BINARY_EXTENSION_HEADER_LENGTH );
		let chunkIndex = 0;

		while ( chunkIndex < chunkContentsLength ) {

			const chunkLength = chunkView.getUint32( chunkIndex, true );
			chunkIndex += 4;

			const chunkType = chunkView.getUint32( chunkIndex, true );
			chunkIndex += 4;

			if ( chunkType === BINARY_EXTENSION_CHUNK_TYPES.JSON ) {

				const contentArray = new Uint8Array( data, BINARY_EXTENSION_HEADER_LENGTH + chunkIndex, chunkLength );
				this.content = textDecoder.decode( contentArray );

			} else if ( chunkType === BINARY_EXTENSION_CHUNK_TYPES.BIN ) {

				const byteOffset = BINARY_EXTENSION_HEADER_LENGTH + chunkIndex;
				this.body = data.slice( byteOffset, byteOffset + chunkLength );

			}

			// Clients must ignore chunks with unknown types.

			chunkIndex += chunkLength;

		}

		if ( this.content === null ) {

			throw new Error( 'THREE.GLTFLoader: JSON content not found.' );

		}

	}

}

/**
 * DRACO Mesh Compression Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_draco_mesh_compression
 */
class GLTFDracoMeshCompressionExtension {

	constructor( json, dracoLoader ) {

		if ( ! dracoLoader ) {

			throw new Error( 'THREE.GLTFLoader: No DRACOLoader instance provided.' );

		}

		this.name = EXTENSIONS.KHR_DRACO_MESH_COMPRESSION;
		this.json = json;
		this.dracoLoader = dracoLoader;
		this.dracoLoader.preload();

	}

	decodePrimitive( primitive, parser ) {

		const json = this.json;
		const dracoLoader = this.dracoLoader;
		const bufferViewIndex = primitive.extensions[ this.name ].bufferView;
		const gltfAttributeMap = primitive.extensions[ this.name ].attributes;
		const threeAttributeMap = {};
		const attributeNormalizedMap = {};
		const attributeTypeMap = {};

		for ( const attributeName in gltfAttributeMap ) {

			const threeAttributeName = ATTRIBUTES[ attributeName ] || attributeName.toLowerCase();

			threeAttributeMap[ threeAttributeName ] = gltfAttributeMap[ attributeName ];

		}

		for ( const attributeName in primitive.attributes ) {

			const threeAttributeName = ATTRIBUTES[ attributeName ] || attributeName.toLowerCase();

			if ( gltfAttributeMap[ attributeName ] !== undefined ) {

				const accessorDef = json.accessors[ primitive.attributes[ attributeName ] ];
				const componentType = WEBGL_COMPONENT_TYPES[ accessorDef.componentType ];

				attributeTypeMap[ threeAttributeName ] = componentType.name;
				attributeNormalizedMap[ threeAttributeName ] = accessorDef.normalized === true;

			}

		}

		return parser.getDependency( 'bufferView', bufferViewIndex ).then( function ( bufferView ) {

			return new Promise( function ( resolve, reject ) {

				dracoLoader.decodeDracoFile( bufferView, function ( geometry ) {

					for ( const attributeName in geometry.attributes ) {

						const attribute = geometry.attributes[ attributeName ];
						const normalized = attributeNormalizedMap[ attributeName ];

						if ( normalized !== undefined ) attribute.normalized = normalized;

					}

					resolve( geometry );

				}, threeAttributeMap, attributeTypeMap, LinearSRGBColorSpace, reject );

			} );

		} );

	}

}

/**
 * Texture Transform Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_texture_transform
 */
class GLTFTextureTransformExtension {

	constructor() {

		this.name = EXTENSIONS.KHR_TEXTURE_TRANSFORM;

	}

	extendTexture( texture, transform ) {

		if ( ( transform.texCoord === undefined || transform.texCoord === texture.channel )
			&& transform.offset === undefined
			&& transform.rotation === undefined
			&& transform.scale === undefined ) {

			// See https://github.com/mrdoob/three.js/issues/21819.
			return texture;

		}

		texture = texture.clone();

		if ( transform.texCoord !== undefined ) {

			texture.channel = transform.texCoord;

		}

		if ( transform.offset !== undefined ) {

			texture.offset.fromArray( transform.offset );

		}

		if ( transform.rotation !== undefined ) {

			texture.rotation = transform.rotation;

		}

		if ( transform.scale !== undefined ) {

			texture.repeat.fromArray( transform.scale );

		}

		texture.needsUpdate = true;

		return texture;

	}

}

/**
 * Mesh Quantization Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_mesh_quantization
 */
class GLTFMeshQuantizationExtension {

	constructor() {

		this.name = EXTENSIONS.KHR_MESH_QUANTIZATION;

	}

}

/*********************************/
/********** INTERPOLATION ********/
/*********************************/

// Spline Interpolation
// Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#appendix-c-spline-interpolation
class GLTFCubicSplineInterpolant extends Interpolant {

	constructor( parameterPositions, sampleValues, sampleSize, resultBuffer ) {

		super( parameterPositions, sampleValues, sampleSize, resultBuffer );

	}

	copySampleValue_( index ) {

		// Copies a sample value to the result buffer. See description of glTF
		// CUBICSPLINE values layout in interpolate_() function below.

		const result = this.resultBuffer,
			values = this.sampleValues,
			valueSize = this.valueSize,
			offset = index * valueSize * 3 + valueSize;

		for ( let i = 0; i !== valueSize; i ++ ) {

			result[ i ] = values[ offset + i ];

		}

		return result;

	}

	interpolate_( i1, t0, t, t1 ) {

		const result = this.resultBuffer;
		const values = this.sampleValues;
		const stride = this.valueSize;

		const stride2 = stride * 2;
		const stride3 = stride * 3;

		const td = t1 - t0;

		const p = ( t - t0 ) / td;
		const pp = p * p;
		const ppp = pp * p;

		const offset1 = i1 * stride3;
		const offset0 = offset1 - stride3;

		const s2 = - 2 * ppp + 3 * pp;
		const s3 = ppp - pp;
		const s0 = 1 - s2;
		const s1 = s3 - pp + p;

		// Layout of keyframe output values for CUBICSPLINE animations:
		//   [ inTangent_1, splineVertex_1, outTangent_1, inTangent_2, splineVertex_2, ... ]
		for ( let i = 0; i !== stride; i ++ ) {

			const p0 = values[ offset0 + i + stride ]; // splineVertex_k
			const m0 = values[ offset0 + i + stride2 ] * td; // outTangent_k * (t_k+1 - t_k)
			const p1 = values[ offset1 + i + stride ]; // splineVertex_k+1
			const m1 = values[ offset1 + i ] * td; // inTangent_k+1 * (t_k+1 - t_k)

			result[ i ] = s0 * p0 + s1 * m0 + s2 * p1 + s3 * m1;

		}

		return result;

	}

}

const _q = new Quaternion();

class GLTFCubicSplineQuaternionInterpolant extends GLTFCubicSplineInterpolant {

	interpolate_( i1, t0, t, t1 ) {

		const result = super.interpolate_( i1, t0, t, t1 );

		_q.fromArray( result ).normalize().toArray( result );

		return result;

	}

}


/*********************************/
/********** INTERNALS ************/
/*********************************/

/* CONSTANTS */

const WEBGL_CONSTANTS = {
	FLOAT: 5126,
	//FLOAT_MAT2: 35674,
	FLOAT_MAT3: 35675,
	FLOAT_MAT4: 35676,
	FLOAT_VEC2: 35664,
	FLOAT_VEC3: 35665,
	FLOAT_VEC4: 35666,
	LINEAR: 9729,
	REPEAT: 10497,
	SAMPLER_2D: 35678,
	POINTS: 0,
	LINES: 1,
	LINE_LOOP: 2,
	LINE_STRIP: 3,
	TRIANGLES: 4,
	TRIANGLE_STRIP: 5,
	TRIANGLE_FAN: 6,
	UNSIGNED_BYTE: 5121,
	UNSIGNED_SHORT: 5123
};

const WEBGL_COMPONENT_TYPES = {
	5120: Int8Array,
	5121: Uint8Array,
	5122: Int16Array,
	5123: Uint16Array,
	5125: Uint32Array,
	5126: Float32Array
};

const WEBGL_FILTERS = {
	9728: NearestFilter,
	9729: LinearFilter,
	9984: NearestMipmapNearestFilter,
	9985: LinearMipmapNearestFilter,
	9986: NearestMipmapLinearFilter,
	9987: LinearMipmapLinearFilter
};

const WEBGL_WRAPPINGS = {
	33071: ClampToEdgeWrapping,
	33648: MirroredRepeatWrapping,
	10497: RepeatWrapping
};

const WEBGL_TYPE_SIZES = {
	'SCALAR': 1,
	'VEC2': 2,
	'VEC3': 3,
	'VEC4': 4,
	'MAT2': 4,
	'MAT3': 9,
	'MAT4': 16
};

const ATTRIBUTES = {
	POSITION: 'position',
	NORMAL: 'normal',
	TANGENT: 'tangent',
	TEXCOORD_0: 'uv',
	TEXCOORD_1: 'uv1',
	TEXCOORD_2: 'uv2',
	TEXCOORD_3: 'uv3',
	COLOR_0: 'color',
	WEIGHTS_0: 'skinWeight',
	JOINTS_0: 'skinIndex',
};

const PATH_PROPERTIES = {
	scale: 'scale',
	translation: 'position',
	rotation: 'quaternion',
	weights: 'morphTargetInfluences'
};

const INTERPOLATION = {
	CUBICSPLINE: undefined, // We use a custom interpolant (GLTFCubicSplineInterpolation) for CUBICSPLINE tracks. Each
		                        // keyframe track will be initialized with a default interpolation type, then modified.
	LINEAR: InterpolateLinear,
	STEP: InterpolateDiscrete
};

const ALPHA_MODES = {
	OPAQUE: 'OPAQUE',
	MASK: 'MASK',
	BLEND: 'BLEND'
};

/**
 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#default-material
 */
function createDefaultMaterial( cache ) {

	if ( cache[ 'DefaultMaterial' ] === undefined ) {

		cache[ 'DefaultMaterial' ] = new MeshStandardMaterial( {
			color: 0xFFFFFF,
			emissive: 0x000000,
			metalness: 1,
			roughness: 1,
			transparent: false,
			depthTest: true,
			side: FrontSide
		} );

	}

	return cache[ 'DefaultMaterial' ];

}

function addUnknownExtensionsToUserData( knownExtensions, object, objectDef ) {

	// Add unknown glTF extensions to an object's userData.

	for ( const name in objectDef.extensions ) {

		if ( knownExtensions[ name ] === undefined ) {

			object.userData.gltfExtensions = object.userData.gltfExtensions || {};
			object.userData.gltfExtensions[ name ] = objectDef.extensions[ name ];

		}

	}

}

/**
 * @param {Object3D|Material|BufferGeometry} object
 * @param {GLTF.definition} gltfDef
 */
function assignExtrasToUserData( object, gltfDef ) {

	if ( gltfDef.extras !== undefined ) {

		if ( typeof gltfDef.extras === 'object' ) {

			Object.assign( object.userData, gltfDef.extras );

		} else {

			console.warn( 'THREE.GLTFLoader: Ignoring primitive type .extras, ' + gltfDef.extras );

		}

	}

}

/**
 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#morph-targets
 *
 * @param {BufferGeometry} geometry
 * @param {Array<GLTF.Target>} targets
 * @param {GLTFParser} parser
 * @return {Promise<BufferGeometry>}
 */
function addMorphTargets( geometry, targets, parser ) {

	let hasMorphPosition = false;
	let hasMorphNormal = false;
	let hasMorphColor = false;

	for ( let i = 0, il = targets.length; i < il; i ++ ) {

		const target = targets[ i ];

		if ( target.POSITION !== undefined ) hasMorphPosition = true;
		if ( target.NORMAL !== undefined ) hasMorphNormal = true;
		if ( target.COLOR_0 !== undefined ) hasMorphColor = true;

		if ( hasMorphPosition && hasMorphNormal && hasMorphColor ) break;

	}

	if ( ! hasMorphPosition && ! hasMorphNormal && ! hasMorphColor ) return Promise.resolve( geometry );

	const pendingPositionAccessors = [];
	const pendingNormalAccessors = [];
	const pendingColorAccessors = [];

	for ( let i = 0, il = targets.length; i < il; i ++ ) {

		const target = targets[ i ];

		if ( hasMorphPosition ) {

			const pendingAccessor = target.POSITION !== undefined
				? parser.getDependency( 'accessor', target.POSITION )
				: geometry.attributes.position;

			pendingPositionAccessors.push( pendingAccessor );

		}

		if ( hasMorphNormal ) {

			const pendingAccessor = target.NORMAL !== undefined
				? parser.getDependency( 'accessor', target.NORMAL )
				: geometry.attributes.normal;

			pendingNormalAccessors.push( pendingAccessor );

		}

		if ( hasMorphColor ) {

			const pendingAccessor = target.COLOR_0 !== undefined
				? parser.getDependency( 'accessor', target.COLOR_0 )
				: geometry.attributes.color;

			pendingColorAccessors.push( pendingAccessor );

		}

	}

	return Promise.all( [
		Promise.all( pendingPositionAccessors ),
		Promise.all( pendingNormalAccessors ),
		Promise.all( pendingColorAccessors )
	] ).then( function ( accessors ) {

		const morphPositions = accessors[ 0 ];
		const morphNormals = accessors[ 1 ];
		const morphColors = accessors[ 2 ];

		if ( hasMorphPosition ) geometry.morphAttributes.position = morphPositions;
		if ( hasMorphNormal ) geometry.morphAttributes.normal = morphNormals;
		if ( hasMorphColor ) geometry.morphAttributes.color = morphColors;
		geometry.morphTargetsRelative = true;

		return geometry;

	} );

}

/**
 * @param {Mesh} mesh
 * @param {GLTF.Mesh} meshDef
 */
function updateMorphTargets( mesh, meshDef ) {

	mesh.updateMorphTargets();

	if ( meshDef.weights !== undefined ) {

		for ( let i = 0, il = meshDef.weights.length; i < il; i ++ ) {

			mesh.morphTargetInfluences[ i ] = meshDef.weights[ i ];

		}

	}

	// .extras has user-defined data, so check that .extras.targetNames is an array.
	if ( meshDef.extras && Array.isArray( meshDef.extras.targetNames ) ) {

		const targetNames = meshDef.extras.targetNames;

		if ( mesh.morphTargetInfluences.length === targetNames.length ) {

			mesh.morphTargetDictionary = {};

			for ( let i = 0, il = targetNames.length; i < il; i ++ ) {

				mesh.morphTargetDictionary[ targetNames[ i ] ] = i;

			}

		} else {

			console.warn( 'THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.' );

		}

	}

}

function createPrimitiveKey( primitiveDef ) {

	let geometryKey;

	const dracoExtension = primitiveDef.extensions && primitiveDef.extensions[ EXTENSIONS.KHR_DRACO_MESH_COMPRESSION ];

	if ( dracoExtension ) {

		geometryKey = 'draco:' + dracoExtension.bufferView
				+ ':' + dracoExtension.indices
				+ ':' + createAttributesKey( dracoExtension.attributes );

	} else {

		geometryKey = primitiveDef.indices + ':' + createAttributesKey( primitiveDef.attributes ) + ':' + primitiveDef.mode;

	}

	if ( primitiveDef.targets !== undefined ) {

		for ( let i = 0, il = primitiveDef.targets.length; i < il; i ++ ) {

			geometryKey += ':' + createAttributesKey( primitiveDef.targets[ i ] );

		}

	}

	return geometryKey;

}

function createAttributesKey( attributes ) {

	let attributesKey = '';

	const keys = Object.keys( attributes ).sort();

	for ( let i = 0, il = keys.length; i < il; i ++ ) {

		attributesKey += keys[ i ] + ':' + attributes[ keys[ i ] ] + ';';

	}

	return attributesKey;

}

function getNormalizedComponentScale( constructor ) {

	// Reference:
	// https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_mesh_quantization#encoding-quantized-data

	switch ( constructor ) {

		case Int8Array:
			return 1 / 127;

		case Uint8Array:
			return 1 / 255;

		case Int16Array:
			return 1 / 32767;

		case Uint16Array:
			return 1 / 65535;

		default:
			throw new Error( 'THREE.GLTFLoader: Unsupported normalized accessor component type.' );

	}

}

function getImageURIMimeType( uri ) {

	if ( uri.search( /\.jpe?g($|\?)/i ) > 0 || uri.search( /^data\:image\/jpeg/ ) === 0 ) return 'image/jpeg';
	if ( uri.search( /\.webp($|\?)/i ) > 0 || uri.search( /^data\:image\/webp/ ) === 0 ) return 'image/webp';

	return 'image/png';

}

const _identityMatrix = new Matrix4();

/* GLTF PARSER */

class GLTFParser {

	constructor( json = {}, options = {} ) {

		this.json = json;
		this.extensions = {};
		this.plugins = {};
		this.options = options;

		// loader object cache
		this.cache = new GLTFRegistry();

		// associations between Three.js objects and glTF elements
		this.associations = new Map();

		// BufferGeometry caching
		this.primitiveCache = {};

		// Node cache
		this.nodeCache = {};

		// Object3D instance caches
		this.meshCache = { refs: {}, uses: {} };
		this.cameraCache = { refs: {}, uses: {} };
		this.lightCache = { refs: {}, uses: {} };

		this.sourceCache = {};
		this.textureCache = {};

		// Track node names, to ensure no duplicates
		this.nodeNamesUsed = {};

		// Use an ImageBitmapLoader if imageBitmaps are supported. Moves much of the
		// expensive work of uploading a texture to the GPU off the main thread.

		let isSafari = false;
		let isFirefox = false;
		let firefoxVersion = - 1;

		if ( typeof navigator !== 'undefined' ) {

			isSafari = /^((?!chrome|android).)*safari/i.test( navigator.userAgent ) === true;
			isFirefox = navigator.userAgent.indexOf( 'Firefox' ) > - 1;
			firefoxVersion = isFirefox ? navigator.userAgent.match( /Firefox\/([0-9]+)\./ )[ 1 ] : - 1;

		}

		if ( typeof createImageBitmap === 'undefined' || isSafari || ( isFirefox && firefoxVersion < 98 ) ) {

			this.textureLoader = new TextureLoader( this.options.manager );

		} else {

			this.textureLoader = new ImageBitmapLoader( this.options.manager );

		}

		this.textureLoader.setCrossOrigin( this.options.crossOrigin );
		this.textureLoader.setRequestHeader( this.options.requestHeader );

		this.fileLoader = new FileLoader( this.options.manager );
		this.fileLoader.setResponseType( 'arraybuffer' );

		if ( this.options.crossOrigin === 'use-credentials' ) {

			this.fileLoader.setWithCredentials( true );

		}

	}

	setExtensions( extensions ) {

		this.extensions = extensions;

	}

	setPlugins( plugins ) {

		this.plugins = plugins;

	}

	parse( onLoad, onError ) {

		const parser = this;
		const json = this.json;
		const extensions = this.extensions;

		// Clear the loader cache
		this.cache.removeAll();
		this.nodeCache = {};

		// Mark the special nodes/meshes in json for efficient parse
		this._invokeAll( function ( ext ) {

			return ext._markDefs && ext._markDefs();

		} );

		Promise.all( this._invokeAll( function ( ext ) {

			return ext.beforeRoot && ext.beforeRoot();

		} ) ).then( function () {

			return Promise.all( [

				parser.getDependencies( 'scene' ),
				parser.getDependencies( 'animation' ),
				parser.getDependencies( 'camera' ),

			] );

		} ).then( function ( dependencies ) {

			const result = {
				scene: dependencies[ 0 ][ json.scene || 0 ],
				scenes: dependencies[ 0 ],
				animations: dependencies[ 1 ],
				cameras: dependencies[ 2 ],
				asset: json.asset,
				parser: parser,
				userData: {}
			};

			addUnknownExtensionsToUserData( extensions, result, json );

			assignExtrasToUserData( result, json );

			return Promise.all( parser._invokeAll( function ( ext ) {

				return ext.afterRoot && ext.afterRoot( result );

			} ) ).then( function () {

				onLoad( result );

			} );

		} ).catch( onError );

	}

	/**
	 * Marks the special nodes/meshes in json for efficient parse.
	 */
	_markDefs() {

		const nodeDefs = this.json.nodes || [];
		const skinDefs = this.json.skins || [];
		const meshDefs = this.json.meshes || [];

		// Nothing in the node definition indicates whether it is a Bone or an
		// Object3D. Use the skins' joint references to mark bones.
		for ( let skinIndex = 0, skinLength = skinDefs.length; skinIndex < skinLength; skinIndex ++ ) {

			const joints = skinDefs[ skinIndex ].joints;

			for ( let i = 0, il = joints.length; i < il; i ++ ) {

				nodeDefs[ joints[ i ] ].isBone = true;

			}

		}

		// Iterate over all nodes, marking references to shared resources,
		// as well as skeleton joints.
		for ( let nodeIndex = 0, nodeLength = nodeDefs.length; nodeIndex < nodeLength; nodeIndex ++ ) {

			const nodeDef = nodeDefs[ nodeIndex ];

			if ( nodeDef.mesh !== undefined ) {

				this._addNodeRef( this.meshCache, nodeDef.mesh );

				// Nothing in the mesh definition indicates whether it is
				// a SkinnedMesh or Mesh. Use the node's mesh reference
				// to mark SkinnedMesh if node has skin.
				if ( nodeDef.skin !== undefined ) {

					meshDefs[ nodeDef.mesh ].isSkinnedMesh = true;

				}

			}

			if ( nodeDef.camera !== undefined ) {

				this._addNodeRef( this.cameraCache, nodeDef.camera );

			}

		}

	}

	/**
	 * Counts references to shared node / Object3D resources. These resources
	 * can be reused, or "instantiated", at multiple nodes in the scene
	 * hierarchy. Mesh, Camera, and Light instances are instantiated and must
	 * be marked. Non-scenegraph resources (like Materials, Geometries, and
	 * Textures) can be reused directly and are not marked here.
	 *
	 * Example: CesiumMilkTruck sample model reuses "Wheel" meshes.
	 */
	_addNodeRef( cache, index ) {

		if ( index === undefined ) return;

		if ( cache.refs[ index ] === undefined ) {

			cache.refs[ index ] = cache.uses[ index ] = 0;

		}

		cache.refs[ index ] ++;

	}

	/** Returns a reference to a shared resource, cloning it if necessary. */
	_getNodeRef( cache, index, object ) {

		if ( cache.refs[ index ] <= 1 ) return object;

		const ref = object.clone();

		// Propagates mappings to the cloned object, prevents mappings on the
		// original object from being lost.
		const updateMappings = ( original, clone ) => {

			const mappings = this.associations.get( original );
			if ( mappings != null ) {

				this.associations.set( clone, mappings );

			}

			for ( const [ i, child ] of original.children.entries() ) {

				updateMappings( child, clone.children[ i ] );

			}

		};

		updateMappings( object, ref );

		ref.name += '_instance_' + ( cache.uses[ index ] ++ );

		return ref;

	}

	_invokeOne( func ) {

		const extensions = Object.values( this.plugins );
		extensions.push( this );

		for ( let i = 0; i < extensions.length; i ++ ) {

			const result = func( extensions[ i ] );

			if ( result ) return result;

		}

		return null;

	}

	_invokeAll( func ) {

		const extensions = Object.values( this.plugins );
		extensions.unshift( this );

		const pending = [];

		for ( let i = 0; i < extensions.length; i ++ ) {

			const result = func( extensions[ i ] );

			if ( result ) pending.push( result );

		}

		return pending;

	}

	/**
	 * Requests the specified dependency asynchronously, with caching.
	 * @param {string} type
	 * @param {number} index
	 * @return {Promise<Object3D|Material|THREE.Texture|AnimationClip|ArrayBuffer|Object>}
	 */
	getDependency( type, index ) {

		const cacheKey = type + ':' + index;
		let dependency = this.cache.get( cacheKey );

		if ( ! dependency ) {

			switch ( type ) {

				case 'scene':
					dependency = this.loadScene( index );
					break;

				case 'node':
					dependency = this._invokeOne( function ( ext ) {

						return ext.loadNode && ext.loadNode( index );

					} );
					break;

				case 'mesh':
					dependency = this._invokeOne( function ( ext ) {

						return ext.loadMesh && ext.loadMesh( index );

					} );
					break;

				case 'accessor':
					dependency = this.loadAccessor( index );
					break;

				case 'bufferView':
					dependency = this._invokeOne( function ( ext ) {

						return ext.loadBufferView && ext.loadBufferView( index );

					} );
					break;

				case 'buffer':
					dependency = this.loadBuffer( index );
					break;

				case 'material':
					dependency = this._invokeOne( function ( ext ) {

						return ext.loadMaterial && ext.loadMaterial( index );

					} );
					break;

				case 'texture':
					dependency = this._invokeOne( function ( ext ) {

						return ext.loadTexture && ext.loadTexture( index );

					} );
					break;

				case 'skin':
					dependency = this.loadSkin( index );
					break;

				case 'animation':
					dependency = this._invokeOne( function ( ext ) {

						return ext.loadAnimation && ext.loadAnimation( index );

					} );
					break;

				case 'camera':
					dependency = this.loadCamera( index );
					break;

				default:
					dependency = this._invokeOne( function ( ext ) {

						return ext != this && ext.getDependency && ext.getDependency( type, index );

					} );

					if ( ! dependency ) {

						throw new Error( 'Unknown type: ' + type );

					}

					break;

			}

			this.cache.add( cacheKey, dependency );

		}

		return dependency;

	}

	/**
	 * Requests all dependencies of the specified type asynchronously, with caching.
	 * @param {string} type
	 * @return {Promise<Array<Object>>}
	 */
	getDependencies( type ) {

		let dependencies = this.cache.get( type );

		if ( ! dependencies ) {

			const parser = this;
			const defs = this.json[ type + ( type === 'mesh' ? 'es' : 's' ) ] || [];

			dependencies = Promise.all( defs.map( function ( def, index ) {

				return parser.getDependency( type, index );

			} ) );

			this.cache.add( type, dependencies );

		}

		return dependencies;

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
	 * @param {number} bufferIndex
	 * @return {Promise<ArrayBuffer>}
	 */
	loadBuffer( bufferIndex ) {

		const bufferDef = this.json.buffers[ bufferIndex ];
		const loader = this.fileLoader;

		if ( bufferDef.type && bufferDef.type !== 'arraybuffer' ) {

			throw new Error( 'THREE.GLTFLoader: ' + bufferDef.type + ' buffer type is not supported.' );

		}

		// If present, GLB container is required to be the first buffer.
		if ( bufferDef.uri === undefined && bufferIndex === 0 ) {

			return Promise.resolve( this.extensions[ EXTENSIONS.KHR_BINARY_GLTF ].body );

		}

		const options = this.options;

		return new Promise( function ( resolve, reject ) {

			loader.load( LoaderUtils.resolveURL( bufferDef.uri, options.path ), resolve, undefined, function () {

				reject( new Error( 'THREE.GLTFLoader: Failed to load buffer "' + bufferDef.uri + '".' ) );

			} );

		} );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
	 * @param {number} bufferViewIndex
	 * @return {Promise<ArrayBuffer>}
	 */
	loadBufferView( bufferViewIndex ) {

		const bufferViewDef = this.json.bufferViews[ bufferViewIndex ];

		return this.getDependency( 'buffer', bufferViewDef.buffer ).then( function ( buffer ) {

			const byteLength = bufferViewDef.byteLength || 0;
			const byteOffset = bufferViewDef.byteOffset || 0;
			return buffer.slice( byteOffset, byteOffset + byteLength );

		} );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#accessors
	 * @param {number} accessorIndex
	 * @return {Promise<BufferAttribute|InterleavedBufferAttribute>}
	 */
	loadAccessor( accessorIndex ) {

		const parser = this;
		const json = this.json;

		const accessorDef = this.json.accessors[ accessorIndex ];

		if ( accessorDef.bufferView === undefined && accessorDef.sparse === undefined ) {

			const itemSize = WEBGL_TYPE_SIZES[ accessorDef.type ];
			const TypedArray = WEBGL_COMPONENT_TYPES[ accessorDef.componentType ];
			const normalized = accessorDef.normalized === true;

			const array = new TypedArray( accessorDef.count * itemSize );
			return Promise.resolve( new BufferAttribute( array, itemSize, normalized ) );

		}

		const pendingBufferViews = [];

		if ( accessorDef.bufferView !== undefined ) {

			pendingBufferViews.push( this.getDependency( 'bufferView', accessorDef.bufferView ) );

		} else {

			pendingBufferViews.push( null );

		}

		if ( accessorDef.sparse !== undefined ) {

			pendingBufferViews.push( this.getDependency( 'bufferView', accessorDef.sparse.indices.bufferView ) );
			pendingBufferViews.push( this.getDependency( 'bufferView', accessorDef.sparse.values.bufferView ) );

		}

		return Promise.all( pendingBufferViews ).then( function ( bufferViews ) {

			const bufferView = bufferViews[ 0 ];

			const itemSize = WEBGL_TYPE_SIZES[ accessorDef.type ];
			const TypedArray = WEBGL_COMPONENT_TYPES[ accessorDef.componentType ];

			// For VEC3: itemSize is 3, elementBytes is 4, itemBytes is 12.
			const elementBytes = TypedArray.BYTES_PER_ELEMENT;
			const itemBytes = elementBytes * itemSize;
			const byteOffset = accessorDef.byteOffset || 0;
			const byteStride = accessorDef.bufferView !== undefined ? json.bufferViews[ accessorDef.bufferView ].byteStride : undefined;
			const normalized = accessorDef.normalized === true;
			let array, bufferAttribute;

			// The buffer is not interleaved if the stride is the item size in bytes.
			if ( byteStride && byteStride !== itemBytes ) {

				// Each "slice" of the buffer, as defined by 'count' elements of 'byteStride' bytes, gets its own InterleavedBuffer
				// This makes sure that IBA.count reflects accessor.count properly
				const ibSlice = Math.floor( byteOffset / byteStride );
				const ibCacheKey = 'InterleavedBuffer:' + accessorDef.bufferView + ':' + accessorDef.componentType + ':' + ibSlice + ':' + accessorDef.count;
				let ib = parser.cache.get( ibCacheKey );

				if ( ! ib ) {

					array = new TypedArray( bufferView, ibSlice * byteStride, accessorDef.count * byteStride / elementBytes );

					// Integer parameters to IB/IBA are in array elements, not bytes.
					ib = new InterleavedBuffer( array, byteStride / elementBytes );

					parser.cache.add( ibCacheKey, ib );

				}

				bufferAttribute = new InterleavedBufferAttribute( ib, itemSize, ( byteOffset % byteStride ) / elementBytes, normalized );

			} else {

				if ( bufferView === null ) {

					array = new TypedArray( accessorDef.count * itemSize );

				} else {

					array = new TypedArray( bufferView, byteOffset, accessorDef.count * itemSize );

				}

				bufferAttribute = new BufferAttribute( array, itemSize, normalized );

			}

			// https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#sparse-accessors
			if ( accessorDef.sparse !== undefined ) {

				const itemSizeIndices = WEBGL_TYPE_SIZES.SCALAR;
				const TypedArrayIndices = WEBGL_COMPONENT_TYPES[ accessorDef.sparse.indices.componentType ];

				const byteOffsetIndices = accessorDef.sparse.indices.byteOffset || 0;
				const byteOffsetValues = accessorDef.sparse.values.byteOffset || 0;

				const sparseIndices = new TypedArrayIndices( bufferViews[ 1 ], byteOffsetIndices, accessorDef.sparse.count * itemSizeIndices );
				const sparseValues = new TypedArray( bufferViews[ 2 ], byteOffsetValues, accessorDef.sparse.count * itemSize );

				if ( bufferView !== null ) {

					// Avoid modifying the original ArrayBuffer, if the bufferView wasn't initialized with zeroes.
					bufferAttribute = new BufferAttribute( bufferAttribute.array.slice(), bufferAttribute.itemSize, bufferAttribute.normalized );

				}

				for ( let i = 0, il = sparseIndices.length; i < il; i ++ ) {

					const index = sparseIndices[ i ];

					bufferAttribute.setX( index, sparseValues[ i * itemSize ] );
					if ( itemSize >= 2 ) bufferAttribute.setY( index, sparseValues[ i * itemSize + 1 ] );
					if ( itemSize >= 3 ) bufferAttribute.setZ( index, sparseValues[ i * itemSize + 2 ] );
					if ( itemSize >= 4 ) bufferAttribute.setW( index, sparseValues[ i * itemSize + 3 ] );
					if ( itemSize >= 5 ) throw new Error( 'THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.' );

				}

			}

			return bufferAttribute;

		} );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#textures
	 * @param {number} textureIndex
	 * @return {Promise<THREE.Texture|null>}
	 */
	loadTexture( textureIndex ) {

		const json = this.json;
		const options = this.options;
		const textureDef = json.textures[ textureIndex ];
		const sourceIndex = textureDef.source;
		const sourceDef = json.images[ sourceIndex ];

		let loader = this.textureLoader;

		if ( sourceDef.uri ) {

			const handler = options.manager.getHandler( sourceDef.uri );
			if ( handler !== null ) loader = handler;

		}

		return this.loadTextureImage( textureIndex, sourceIndex, loader );

	}

	loadTextureImage( textureIndex, sourceIndex, loader ) {

		const parser = this;
		const json = this.json;

		const textureDef = json.textures[ textureIndex ];
		const sourceDef = json.images[ sourceIndex ];

		const cacheKey = ( sourceDef.uri || sourceDef.bufferView ) + ':' + textureDef.sampler;

		if ( this.textureCache[ cacheKey ] ) {

			// See https://github.com/mrdoob/three.js/issues/21559.
			return this.textureCache[ cacheKey ];

		}

		const promise = this.loadImageSource( sourceIndex, loader ).then( function ( texture ) {

			texture.flipY = false;

			texture.name = textureDef.name || sourceDef.name || '';

			if ( texture.name === '' && typeof sourceDef.uri === 'string' && sourceDef.uri.startsWith( 'data:image/' ) === false ) {

				texture.name = sourceDef.uri;

			}

			const samplers = json.samplers || {};
			const sampler = samplers[ textureDef.sampler ] || {};

			texture.magFilter = WEBGL_FILTERS[ sampler.magFilter ] || LinearFilter;
			texture.minFilter = WEBGL_FILTERS[ sampler.minFilter ] || LinearMipmapLinearFilter;
			texture.wrapS = WEBGL_WRAPPINGS[ sampler.wrapS ] || RepeatWrapping;
			texture.wrapT = WEBGL_WRAPPINGS[ sampler.wrapT ] || RepeatWrapping;

			parser.associations.set( texture, { textures: textureIndex } );

			return texture;

		} ).catch( function () {

			return null;

		} );

		this.textureCache[ cacheKey ] = promise;

		return promise;

	}

	loadImageSource( sourceIndex, loader ) {

		const parser = this;
		const json = this.json;
		const options = this.options;

		if ( this.sourceCache[ sourceIndex ] !== undefined ) {

			return this.sourceCache[ sourceIndex ].then( ( texture ) => texture.clone() );

		}

		const sourceDef = json.images[ sourceIndex ];

		const URL = self.URL || self.webkitURL;

		let sourceURI = sourceDef.uri || '';
		let isObjectURL = false;

		if ( sourceDef.bufferView !== undefined ) {

			// Load binary image data from bufferView, if provided.

			sourceURI = parser.getDependency( 'bufferView', sourceDef.bufferView ).then( function ( bufferView ) {

				isObjectURL = true;
				const blob = new Blob( [ bufferView ], { type: sourceDef.mimeType } );
				sourceURI = URL.createObjectURL( blob );
				return sourceURI;

			} );

		} else if ( sourceDef.uri === undefined ) {

			throw new Error( 'THREE.GLTFLoader: Image ' + sourceIndex + ' is missing URI and bufferView' );

		}

		const promise = Promise.resolve( sourceURI ).then( function ( sourceURI ) {

			return new Promise( function ( resolve, reject ) {

				let onLoad = resolve;

				if ( loader.isImageBitmapLoader === true ) {

					onLoad = function ( imageBitmap ) {

						const texture = new Texture( imageBitmap );
						texture.needsUpdate = true;

						resolve( texture );

					};

				}

				loader.load( LoaderUtils.resolveURL( sourceURI, options.path ), onLoad, undefined, reject );

			} );

		} ).then( function ( texture ) {

			// Clean up resources and configure Texture.

			if ( isObjectURL === true ) {

				URL.revokeObjectURL( sourceURI );

			}

			texture.userData.mimeType = sourceDef.mimeType || getImageURIMimeType( sourceDef.uri );

			return texture;

		} ).catch( function ( error ) {

			console.error( 'THREE.GLTFLoader: Couldn\'t load texture', sourceURI );
			throw error;

		} );

		this.sourceCache[ sourceIndex ] = promise;
		return promise;

	}

	/**
	 * Asynchronously assigns a texture to the given material parameters.
	 * @param {Object} materialParams
	 * @param {string} mapName
	 * @param {Object} mapDef
	 * @return {Promise<Texture>}
	 */
	assignTexture( materialParams, mapName, mapDef, colorSpace ) {

		const parser = this;

		return this.getDependency( 'texture', mapDef.index ).then( function ( texture ) {

			if ( ! texture ) return null;

			if ( mapDef.texCoord !== undefined && mapDef.texCoord > 0 ) {

				texture = texture.clone();
				texture.channel = mapDef.texCoord;

			}

			if ( parser.extensions[ EXTENSIONS.KHR_TEXTURE_TRANSFORM ] ) {

				const transform = mapDef.extensions !== undefined ? mapDef.extensions[ EXTENSIONS.KHR_TEXTURE_TRANSFORM ] : undefined;

				if ( transform ) {

					const gltfReference = parser.associations.get( texture );
					texture = parser.extensions[ EXTENSIONS.KHR_TEXTURE_TRANSFORM ].extendTexture( texture, transform );
					parser.associations.set( texture, gltfReference );

				}

			}

			if ( colorSpace !== undefined ) {

				texture.colorSpace = colorSpace;

			}

			materialParams[ mapName ] = texture;

			return texture;

		} );

	}

	/**
	 * Assigns final material to a Mesh, Line, or Points instance. The instance
	 * already has a material (generated from the glTF material options alone)
	 * but reuse of the same glTF material may require multiple threejs materials
	 * to accommodate different primitive types, defines, etc. New materials will
	 * be created if necessary, and reused from a cache.
	 * @param  {Object3D} mesh Mesh, Line, or Points instance.
	 */
	assignFinalMaterial( mesh ) {

		const geometry = mesh.geometry;
		let material = mesh.material;

		const useDerivativeTangents = geometry.attributes.tangent === undefined;
		const useVertexColors = geometry.attributes.color !== undefined;
		const useFlatShading = geometry.attributes.normal === undefined;

		if ( mesh.isPoints ) {

			const cacheKey = 'PointsMaterial:' + material.uuid;

			let pointsMaterial = this.cache.get( cacheKey );

			if ( ! pointsMaterial ) {

				pointsMaterial = new PointsMaterial();
				Material.prototype.copy.call( pointsMaterial, material );
				pointsMaterial.color.copy( material.color );
				pointsMaterial.map = material.map;
				pointsMaterial.sizeAttenuation = false; // glTF spec says points should be 1px

				this.cache.add( cacheKey, pointsMaterial );

			}

			material = pointsMaterial;

		} else if ( mesh.isLine ) {

			const cacheKey = 'LineBasicMaterial:' + material.uuid;

			let lineMaterial = this.cache.get( cacheKey );

			if ( ! lineMaterial ) {

				lineMaterial = new LineBasicMaterial();
				Material.prototype.copy.call( lineMaterial, material );
				lineMaterial.color.copy( material.color );
				lineMaterial.map = material.map;

				this.cache.add( cacheKey, lineMaterial );

			}

			material = lineMaterial;

		}

		// Clone the material if it will be modified
		if ( useDerivativeTangents || useVertexColors || useFlatShading ) {

			let cacheKey = 'ClonedMaterial:' + material.uuid + ':';

			if ( useDerivativeTangents ) cacheKey += 'derivative-tangents:';
			if ( useVertexColors ) cacheKey += 'vertex-colors:';
			if ( useFlatShading ) cacheKey += 'flat-shading:';

			let cachedMaterial = this.cache.get( cacheKey );

			if ( ! cachedMaterial ) {

				cachedMaterial = material.clone();

				if ( useVertexColors ) cachedMaterial.vertexColors = true;
				if ( useFlatShading ) cachedMaterial.flatShading = true;

				if ( useDerivativeTangents ) {

					// https://github.com/mrdoob/three.js/issues/11438#issuecomment-507003995
					if ( cachedMaterial.normalScale ) cachedMaterial.normalScale.y *= - 1;
					if ( cachedMaterial.clearcoatNormalScale ) cachedMaterial.clearcoatNormalScale.y *= - 1;

				}

				this.cache.add( cacheKey, cachedMaterial );

				this.associations.set( cachedMaterial, this.associations.get( material ) );

			}

			material = cachedMaterial;

		}

		mesh.material = material;

	}

	getMaterialType( /* materialIndex */ ) {

		return MeshStandardMaterial;

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#materials
	 * @param {number} materialIndex
	 * @return {Promise<Material>}
	 */
	loadMaterial( materialIndex ) {

		const parser = this;
		const json = this.json;
		const extensions = this.extensions;
		const materialDef = json.materials[ materialIndex ];

		let materialType;
		const materialParams = {};
		const materialExtensions = materialDef.extensions || {};

		const pending = [];

		if ( materialExtensions[ EXTENSIONS.KHR_MATERIALS_UNLIT ] ) {

			const kmuExtension = extensions[ EXTENSIONS.KHR_MATERIALS_UNLIT ];
			materialType = kmuExtension.getMaterialType();
			pending.push( kmuExtension.extendParams( materialParams, materialDef, parser ) );

		} else {

			// Specification:
			// https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#metallic-roughness-material

			const metallicRoughness = materialDef.pbrMetallicRoughness || {};

			materialParams.color = new Color( 1.0, 1.0, 1.0 );
			materialParams.opacity = 1.0;

			if ( Array.isArray( metallicRoughness.baseColorFactor ) ) {

				const array = metallicRoughness.baseColorFactor;

				materialParams.color.setRGB( array[ 0 ], array[ 1 ], array[ 2 ], LinearSRGBColorSpace );
				materialParams.opacity = array[ 3 ];

			}

			if ( metallicRoughness.baseColorTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'map', metallicRoughness.baseColorTexture, SRGBColorSpace ) );

			}

			materialParams.metalness = metallicRoughness.metallicFactor !== undefined ? metallicRoughness.metallicFactor : 1.0;
			materialParams.roughness = metallicRoughness.roughnessFactor !== undefined ? metallicRoughness.roughnessFactor : 1.0;

			if ( metallicRoughness.metallicRoughnessTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'metalnessMap', metallicRoughness.metallicRoughnessTexture ) );
				pending.push( parser.assignTexture( materialParams, 'roughnessMap', metallicRoughness.metallicRoughnessTexture ) );

			}

			materialType = this._invokeOne( function ( ext ) {

				return ext.getMaterialType && ext.getMaterialType( materialIndex );

			} );

			pending.push( Promise.all( this._invokeAll( function ( ext ) {

				return ext.extendMaterialParams && ext.extendMaterialParams( materialIndex, materialParams );

			} ) ) );

		}

		if ( materialDef.doubleSided === true ) {

			materialParams.side = DoubleSide;

		}

		const alphaMode = materialDef.alphaMode || ALPHA_MODES.OPAQUE;

		if ( alphaMode === ALPHA_MODES.BLEND ) {

			materialParams.transparent = true;

			// See: https://github.com/mrdoob/three.js/issues/17706
			materialParams.depthWrite = false;

		} else {

			materialParams.transparent = false;

			if ( alphaMode === ALPHA_MODES.MASK ) {

				materialParams.alphaTest = materialDef.alphaCutoff !== undefined ? materialDef.alphaCutoff : 0.5;

			}

		}

		if ( materialDef.normalTexture !== undefined && materialType !== MeshBasicMaterial ) {

			pending.push( parser.assignTexture( materialParams, 'normalMap', materialDef.normalTexture ) );

			materialParams.normalScale = new Vector2( 1, 1 );

			if ( materialDef.normalTexture.scale !== undefined ) {

				const scale = materialDef.normalTexture.scale;

				materialParams.normalScale.set( scale, scale );

			}

		}

		if ( materialDef.occlusionTexture !== undefined && materialType !== MeshBasicMaterial ) {

			pending.push( parser.assignTexture( materialParams, 'aoMap', materialDef.occlusionTexture ) );

			if ( materialDef.occlusionTexture.strength !== undefined ) {

				materialParams.aoMapIntensity = materialDef.occlusionTexture.strength;

			}

		}

		if ( materialDef.emissiveFactor !== undefined && materialType !== MeshBasicMaterial ) {

			const emissiveFactor = materialDef.emissiveFactor;
			materialParams.emissive = new Color().setRGB( emissiveFactor[ 0 ], emissiveFactor[ 1 ], emissiveFactor[ 2 ], LinearSRGBColorSpace );

		}

		if ( materialDef.emissiveTexture !== undefined && materialType !== MeshBasicMaterial ) {

			pending.push( parser.assignTexture( materialParams, 'emissiveMap', materialDef.emissiveTexture, SRGBColorSpace ) );

		}

		return Promise.all( pending ).then( function () {

			const material = new materialType( materialParams );

			if ( materialDef.name ) material.name = materialDef.name;

			assignExtrasToUserData( material, materialDef );

			parser.associations.set( material, { materials: materialIndex } );

			if ( materialDef.extensions ) addUnknownExtensionsToUserData( extensions, material, materialDef );

			return material;

		} );

	}

	/** When Object3D instances are targeted by animation, they need unique names. */
	createUniqueName( originalName ) {

		const sanitizedName = PropertyBinding.sanitizeNodeName( originalName || '' );

		if ( sanitizedName in this.nodeNamesUsed ) {

			return sanitizedName + '_' + ( ++ this.nodeNamesUsed[ sanitizedName ] );

		} else {

			this.nodeNamesUsed[ sanitizedName ] = 0;

			return sanitizedName;

		}

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#geometry
	 *
	 * Creates BufferGeometries from primitives.
	 *
	 * @param {Array<GLTF.Primitive>} primitives
	 * @return {Promise<Array<BufferGeometry>>}
	 */
	loadGeometries( primitives ) {

		const parser = this;
		const extensions = this.extensions;
		const cache = this.primitiveCache;

		function createDracoPrimitive( primitive ) {

			return extensions[ EXTENSIONS.KHR_DRACO_MESH_COMPRESSION ]
				.decodePrimitive( primitive, parser )
				.then( function ( geometry ) {

					return addPrimitiveAttributes( geometry, primitive, parser );

				} );

		}

		const pending = [];

		for ( let i = 0, il = primitives.length; i < il; i ++ ) {

			const primitive = primitives[ i ];
			const cacheKey = createPrimitiveKey( primitive );

			// See if we've already created this geometry
			const cached = cache[ cacheKey ];

			if ( cached ) {

				// Use the cached geometry if it exists
				pending.push( cached.promise );

			} else {

				let geometryPromise;

				if ( primitive.extensions && primitive.extensions[ EXTENSIONS.KHR_DRACO_MESH_COMPRESSION ] ) {

					// Use DRACO geometry if available
					geometryPromise = createDracoPrimitive( primitive );

				} else {

					// Otherwise create a new geometry
					geometryPromise = addPrimitiveAttributes( new BufferGeometry(), primitive, parser );

				}

				// Cache this geometry
				cache[ cacheKey ] = { primitive: primitive, promise: geometryPromise };

				pending.push( geometryPromise );

			}

		}

		return Promise.all( pending );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#meshes
	 * @param {number} meshIndex
	 * @return {Promise<Group|Mesh|SkinnedMesh>}
	 */
	loadMesh( meshIndex ) {

		const parser = this;
		const json = this.json;
		const extensions = this.extensions;

		const meshDef = json.meshes[ meshIndex ];
		const primitives = meshDef.primitives;

		const pending = [];

		for ( let i = 0, il = primitives.length; i < il; i ++ ) {

			const material = primitives[ i ].material === undefined
				? createDefaultMaterial( this.cache )
				: this.getDependency( 'material', primitives[ i ].material );

			pending.push( material );

		}

		pending.push( parser.loadGeometries( primitives ) );

		return Promise.all( pending ).then( function ( results ) {

			const materials = results.slice( 0, results.length - 1 );
			const geometries = results[ results.length - 1 ];

			const meshes = [];

			for ( let i = 0, il = geometries.length; i < il; i ++ ) {

				const geometry = geometries[ i ];
				const primitive = primitives[ i ];

				// 1. create Mesh

				let mesh;

				const material = materials[ i ];

				if ( primitive.mode === WEBGL_CONSTANTS.TRIANGLES ||
						primitive.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP ||
						primitive.mode === WEBGL_CONSTANTS.TRIANGLE_FAN ||
						primitive.mode === undefined ) {

					// .isSkinnedMesh isn't in glTF spec. See ._markDefs()
					mesh = meshDef.isSkinnedMesh === true
						? new SkinnedMesh( geometry, material )
						: new Mesh( geometry, material );

					if ( mesh.isSkinnedMesh === true ) {

						// normalize skin weights to fix malformed assets (see #15319)
						mesh.normalizeSkinWeights();

					}

					if ( primitive.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP ) {

						mesh.geometry = toTrianglesDrawMode( mesh.geometry, TriangleStripDrawMode );

					} else if ( primitive.mode === WEBGL_CONSTANTS.TRIANGLE_FAN ) {

						mesh.geometry = toTrianglesDrawMode( mesh.geometry, TriangleFanDrawMode );

					}

				} else if ( primitive.mode === WEBGL_CONSTANTS.LINES ) {

					mesh = new LineSegments( geometry, material );

				} else if ( primitive.mode === WEBGL_CONSTANTS.LINE_STRIP ) {

					mesh = new Line( geometry, material );

				} else if ( primitive.mode === WEBGL_CONSTANTS.LINE_LOOP ) {

					mesh = new LineLoop( geometry, material );

				} else if ( primitive.mode === WEBGL_CONSTANTS.POINTS ) {

					mesh = new Points( geometry, material );

				} else {

					throw new Error( 'THREE.GLTFLoader: Primitive mode unsupported: ' + primitive.mode );

				}

				if ( Object.keys( mesh.geometry.morphAttributes ).length > 0 ) {

					updateMorphTargets( mesh, meshDef );

				}

				mesh.name = parser.createUniqueName( meshDef.name || ( 'mesh_' + meshIndex ) );

				assignExtrasToUserData( mesh, meshDef );

				if ( primitive.extensions ) addUnknownExtensionsToUserData( extensions, mesh, primitive );

				parser.assignFinalMaterial( mesh );

				meshes.push( mesh );

			}

			for ( let i = 0, il = meshes.length; i < il; i ++ ) {

				parser.associations.set( meshes[ i ], {
					meshes: meshIndex,
					primitives: i
				} );

			}

			if ( meshes.length === 1 ) {

				if ( meshDef.extensions ) addUnknownExtensionsToUserData( extensions, meshes[ 0 ], meshDef );

				return meshes[ 0 ];

			}

			const group = new Group();

			if ( meshDef.extensions ) addUnknownExtensionsToUserData( extensions, group, meshDef );

			parser.associations.set( group, { meshes: meshIndex } );

			for ( let i = 0, il = meshes.length; i < il; i ++ ) {

				group.add( meshes[ i ] );

			}

			return group;

		} );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#cameras
	 * @param {number} cameraIndex
	 * @return {Promise<THREE.Camera>}
	 */
	loadCamera( cameraIndex ) {

		let camera;
		const cameraDef = this.json.cameras[ cameraIndex ];
		const params = cameraDef[ cameraDef.type ];

		if ( ! params ) {

			console.warn( 'THREE.GLTFLoader: Missing camera parameters.' );
			return;

		}

		if ( cameraDef.type === 'perspective' ) {

			camera = new PerspectiveCamera( MathUtils.radToDeg( params.yfov ), params.aspectRatio || 1, params.znear || 1, params.zfar || 2e6 );

		} else if ( cameraDef.type === 'orthographic' ) {

			camera = new OrthographicCamera( - params.xmag, params.xmag, params.ymag, - params.ymag, params.znear, params.zfar );

		}

		if ( cameraDef.name ) camera.name = this.createUniqueName( cameraDef.name );

		assignExtrasToUserData( camera, cameraDef );

		return Promise.resolve( camera );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#skins
	 * @param {number} skinIndex
	 * @return {Promise<Skeleton>}
	 */
	loadSkin( skinIndex ) {

		const skinDef = this.json.skins[ skinIndex ];

		const pending = [];

		for ( let i = 0, il = skinDef.joints.length; i < il; i ++ ) {

			pending.push( this._loadNodeShallow( skinDef.joints[ i ] ) );

		}

		if ( skinDef.inverseBindMatrices !== undefined ) {

			pending.push( this.getDependency( 'accessor', skinDef.inverseBindMatrices ) );

		} else {

			pending.push( null );

		}

		return Promise.all( pending ).then( function ( results ) {

			const inverseBindMatrices = results.pop();
			const jointNodes = results;

			// Note that bones (joint nodes) may or may not be in the
			// scene graph at this time.

			const bones = [];
			const boneInverses = [];

			for ( let i = 0, il = jointNodes.length; i < il; i ++ ) {

				const jointNode = jointNodes[ i ];

				if ( jointNode ) {

					bones.push( jointNode );

					const mat = new Matrix4();

					if ( inverseBindMatrices !== null ) {

						mat.fromArray( inverseBindMatrices.array, i * 16 );

					}

					boneInverses.push( mat );

				} else {

					console.warn( 'THREE.GLTFLoader: Joint "%s" could not be found.', skinDef.joints[ i ] );

				}

			}

			return new Skeleton( bones, boneInverses );

		} );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#animations
	 * @param {number} animationIndex
	 * @return {Promise<AnimationClip>}
	 */
	loadAnimation( animationIndex ) {

		const json = this.json;
		const parser = this;

		const animationDef = json.animations[ animationIndex ];
		const animationName = animationDef.name ? animationDef.name : 'animation_' + animationIndex;

		const pendingNodes = [];
		const pendingInputAccessors = [];
		const pendingOutputAccessors = [];
		const pendingSamplers = [];
		const pendingTargets = [];

		for ( let i = 0, il = animationDef.channels.length; i < il; i ++ ) {

			const channel = animationDef.channels[ i ];
			const sampler = animationDef.samplers[ channel.sampler ];
			const target = channel.target;
			const name = target.node;
			const input = animationDef.parameters !== undefined ? animationDef.parameters[ sampler.input ] : sampler.input;
			const output = animationDef.parameters !== undefined ? animationDef.parameters[ sampler.output ] : sampler.output;

			if ( target.node === undefined ) continue;

			pendingNodes.push( this.getDependency( 'node', name ) );
			pendingInputAccessors.push( this.getDependency( 'accessor', input ) );
			pendingOutputAccessors.push( this.getDependency( 'accessor', output ) );
			pendingSamplers.push( sampler );
			pendingTargets.push( target );

		}

		return Promise.all( [

			Promise.all( pendingNodes ),
			Promise.all( pendingInputAccessors ),
			Promise.all( pendingOutputAccessors ),
			Promise.all( pendingSamplers ),
			Promise.all( pendingTargets )

		] ).then( function ( dependencies ) {

			const nodes = dependencies[ 0 ];
			const inputAccessors = dependencies[ 1 ];
			const outputAccessors = dependencies[ 2 ];
			const samplers = dependencies[ 3 ];
			const targets = dependencies[ 4 ];

			const tracks = [];

			for ( let i = 0, il = nodes.length; i < il; i ++ ) {

				const node = nodes[ i ];
				const inputAccessor = inputAccessors[ i ];
				const outputAccessor = outputAccessors[ i ];
				const sampler = samplers[ i ];
				const target = targets[ i ];

				if ( node === undefined ) continue;

				if ( node.updateMatrix ) {

					node.updateMatrix();

				}

				const createdTracks = parser._createAnimationTracks( node, inputAccessor, outputAccessor, sampler, target );

				if ( createdTracks ) {

					for ( let k = 0; k < createdTracks.length; k ++ ) {

						tracks.push( createdTracks[ k ] );

					}

				}

			}

			return new AnimationClip( animationName, undefined, tracks );

		} );

	}

	createNodeMesh( nodeIndex ) {

		const json = this.json;
		const parser = this;
		const nodeDef = json.nodes[ nodeIndex ];

		if ( nodeDef.mesh === undefined ) return null;

		return parser.getDependency( 'mesh', nodeDef.mesh ).then( function ( mesh ) {

			const node = parser._getNodeRef( parser.meshCache, nodeDef.mesh, mesh );

			// if weights are provided on the node, override weights on the mesh.
			if ( nodeDef.weights !== undefined ) {

				node.traverse( function ( o ) {

					if ( ! o.isMesh ) return;

					for ( let i = 0, il = nodeDef.weights.length; i < il; i ++ ) {

						o.morphTargetInfluences[ i ] = nodeDef.weights[ i ];

					}

				} );

			}

			return node;

		} );

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#nodes-and-hierarchy
	 * @param {number} nodeIndex
	 * @return {Promise<Object3D>}
	 */
	loadNode( nodeIndex ) {

		const json = this.json;
		const parser = this;

		const nodeDef = json.nodes[ nodeIndex ];

		const nodePending = parser._loadNodeShallow( nodeIndex );

		const childPending = [];
		const childrenDef = nodeDef.children || [];

		for ( let i = 0, il = childrenDef.length; i < il; i ++ ) {

			childPending.push( parser.getDependency( 'node', childrenDef[ i ] ) );

		}

		const skeletonPending = nodeDef.skin === undefined
			? Promise.resolve( null )
			: parser.getDependency( 'skin', nodeDef.skin );

		return Promise.all( [
			nodePending,
			Promise.all( childPending ),
			skeletonPending
		] ).then( function ( results ) {

			const node = results[ 0 ];
			const children = results[ 1 ];
			const skeleton = results[ 2 ];

			if ( skeleton !== null ) {

				// This full traverse should be fine because
				// child glTF nodes have not been added to this node yet.
				node.traverse( function ( mesh ) {

					if ( ! mesh.isSkinnedMesh ) return;

					mesh.bind( skeleton, _identityMatrix );

				} );

			}

			for ( let i = 0, il = children.length; i < il; i ++ ) {

				node.add( children[ i ] );

			}

			return node;

		} );

	}

	// ._loadNodeShallow() parses a single node.
	// skin and child nodes are created and added in .loadNode() (no '_' prefix).
	_loadNodeShallow( nodeIndex ) {

		const json = this.json;
		const extensions = this.extensions;
		const parser = this;

		// This method is called from .loadNode() and .loadSkin().
		// Cache a node to avoid duplication.

		if ( this.nodeCache[ nodeIndex ] !== undefined ) {

			return this.nodeCache[ nodeIndex ];

		}

		const nodeDef = json.nodes[ nodeIndex ];

		// reserve node's name before its dependencies, so the root has the intended name.
		const nodeName = nodeDef.name ? parser.createUniqueName( nodeDef.name ) : '';

		const pending = [];

		const meshPromise = parser._invokeOne( function ( ext ) {

			return ext.createNodeMesh && ext.createNodeMesh( nodeIndex );

		} );

		if ( meshPromise ) {

			pending.push( meshPromise );

		}

		if ( nodeDef.camera !== undefined ) {

			pending.push( parser.getDependency( 'camera', nodeDef.camera ).then( function ( camera ) {

				return parser._getNodeRef( parser.cameraCache, nodeDef.camera, camera );

			} ) );

		}

		parser._invokeAll( function ( ext ) {

			return ext.createNodeAttachment && ext.createNodeAttachment( nodeIndex );

		} ).forEach( function ( promise ) {

			pending.push( promise );

		} );

		this.nodeCache[ nodeIndex ] = Promise.all( pending ).then( function ( objects ) {

			let node;

			// .isBone isn't in glTF spec. See ._markDefs
			if ( nodeDef.isBone === true ) {

				node = new Bone();

			} else if ( objects.length > 1 ) {

				node = new Group();

			} else if ( objects.length === 1 ) {

				node = objects[ 0 ];

			} else {

				node = new Object3D();

			}

			if ( node !== objects[ 0 ] ) {

				for ( let i = 0, il = objects.length; i < il; i ++ ) {

					node.add( objects[ i ] );

				}

			}

			if ( nodeDef.name ) {

				node.userData.name = nodeDef.name;
				node.name = nodeName;

			}

			assignExtrasToUserData( node, nodeDef );

			if ( nodeDef.extensions ) addUnknownExtensionsToUserData( extensions, node, nodeDef );

			if ( nodeDef.matrix !== undefined ) {

				const matrix = new Matrix4();
				matrix.fromArray( nodeDef.matrix );
				node.applyMatrix4( matrix );

			} else {

				if ( nodeDef.translation !== undefined ) {

					node.position.fromArray( nodeDef.translation );

				}

				if ( nodeDef.rotation !== undefined ) {

					node.quaternion.fromArray( nodeDef.rotation );

				}

				if ( nodeDef.scale !== undefined ) {

					node.scale.fromArray( nodeDef.scale );

				}

			}

			if ( ! parser.associations.has( node ) ) {

				parser.associations.set( node, {} );

			}

			parser.associations.get( node ).nodes = nodeIndex;

			return node;

		} );

		return this.nodeCache[ nodeIndex ];

	}

	/**
	 * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#scenes
	 * @param {number} sceneIndex
	 * @return {Promise<Group>}
	 */
	loadScene( sceneIndex ) {

		const extensions = this.extensions;
		const sceneDef = this.json.scenes[ sceneIndex ];
		const parser = this;

		// Loader returns Group, not Scene.
		// See: https://github.com/mrdoob/three.js/issues/18342#issuecomment-578981172
		const scene = new Group();
		if ( sceneDef.name ) scene.name = parser.createUniqueName( sceneDef.name );

		assignExtrasToUserData( scene, sceneDef );

		if ( sceneDef.extensions ) addUnknownExtensionsToUserData( extensions, scene, sceneDef );

		const nodeIds = sceneDef.nodes || [];

		const pending = [];

		for ( let i = 0, il = nodeIds.length; i < il; i ++ ) {

			pending.push( parser.getDependency( 'node', nodeIds[ i ] ) );

		}

		return Promise.all( pending ).then( function ( nodes ) {

			for ( let i = 0, il = nodes.length; i < il; i ++ ) {

				scene.add( nodes[ i ] );

			}

			// Removes dangling associations, associations that reference a node that
			// didn't make it into the scene.
			const reduceAssociations = ( node ) => {

				const reducedAssociations = new Map();

				for ( const [ key, value ] of parser.associations ) {

					if ( key instanceof Material || key instanceof Texture ) {

						reducedAssociations.set( key, value );

					}

				}

				node.traverse( ( node ) => {

					const mappings = parser.associations.get( node );

					if ( mappings != null ) {

						reducedAssociations.set( node, mappings );

					}

				} );

				return reducedAssociations;

			};

			parser.associations = reduceAssociations( scene );

			return scene;

		} );

	}

	_createAnimationTracks( node, inputAccessor, outputAccessor, sampler, target ) {

		const tracks = [];

		const targetName = node.name ? node.name : node.uuid;
		const targetNames = [];

		if ( PATH_PROPERTIES[ target.path ] === PATH_PROPERTIES.weights ) {

			node.traverse( function ( object ) {

				if ( object.morphTargetInfluences ) {

					targetNames.push( object.name ? object.name : object.uuid );

				}

			} );

		} else {

			targetNames.push( targetName );

		}

		let TypedKeyframeTrack;

		switch ( PATH_PROPERTIES[ target.path ] ) {

			case PATH_PROPERTIES.weights:

				TypedKeyframeTrack = NumberKeyframeTrack;
				break;

			case PATH_PROPERTIES.rotation:

				TypedKeyframeTrack = QuaternionKeyframeTrack;
				break;

			case PATH_PROPERTIES.position:
			case PATH_PROPERTIES.scale:

				TypedKeyframeTrack = VectorKeyframeTrack;
				break;

			default:

				switch ( outputAccessor.itemSize ) {

					case 1:
						TypedKeyframeTrack = NumberKeyframeTrack;
						break;
					case 2:
					case 3:
					default:
						TypedKeyframeTrack = VectorKeyframeTrack;
						break;

				}

				break;

		}

		const interpolation = sampler.interpolation !== undefined ? INTERPOLATION[ sampler.interpolation ] : InterpolateLinear;


		const outputArray = this._getArrayFromAccessor( outputAccessor );

		for ( let j = 0, jl = targetNames.length; j < jl; j ++ ) {

			const track = new TypedKeyframeTrack(
				targetNames[ j ] + '.' + PATH_PROPERTIES[ target.path ],
				inputAccessor.array,
				outputArray,
				interpolation
			);

			// Override interpolation with custom factory method.
			if ( sampler.interpolation === 'CUBICSPLINE' ) {

				this._createCubicSplineTrackInterpolant( track );

			}

			tracks.push( track );

		}

		return tracks;

	}

	_getArrayFromAccessor( accessor ) {

		let outputArray = accessor.array;

		if ( accessor.normalized ) {

			const scale = getNormalizedComponentScale( outputArray.constructor );
			const scaled = new Float32Array( outputArray.length );

			for ( let j = 0, jl = outputArray.length; j < jl; j ++ ) {

				scaled[ j ] = outputArray[ j ] * scale;

			}

			outputArray = scaled;

		}

		return outputArray;

	}

	_createCubicSplineTrackInterpolant( track ) {

		track.createInterpolant = function InterpolantFactoryMethodGLTFCubicSpline( result ) {

			// A CUBICSPLINE keyframe in glTF has three output values for each input value,
			// representing inTangent, splineVertex, and outTangent. As a result, track.getValueSize()
			// must be divided by three to get the interpolant's sampleSize argument.

			const interpolantType = ( this instanceof QuaternionKeyframeTrack ) ? GLTFCubicSplineQuaternionInterpolant : GLTFCubicSplineInterpolant;

			return new interpolantType( this.times, this.values, this.getValueSize() / 3, result );

		};

		// Mark as CUBICSPLINE. `track.getInterpolation()` doesn't support custom interpolants.
		track.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = true;

	}

}

/**
 * @param {BufferGeometry} geometry
 * @param {GLTF.Primitive} primitiveDef
 * @param {GLTFParser} parser
 */
function computeBounds( geometry, primitiveDef, parser ) {

	const attributes = primitiveDef.attributes;

	const box = new Box3();

	if ( attributes.POSITION !== undefined ) {

		const accessor = parser.json.accessors[ attributes.POSITION ];

		const min = accessor.min;
		const max = accessor.max;

		// glTF requires 'min' and 'max', but VRM (which extends glTF) currently ignores that requirement.

		if ( min !== undefined && max !== undefined ) {

			box.set(
				new Vector3( min[ 0 ], min[ 1 ], min[ 2 ] ),
				new Vector3( max[ 0 ], max[ 1 ], max[ 2 ] )
			);

			if ( accessor.normalized ) {

				const boxScale = getNormalizedComponentScale( WEBGL_COMPONENT_TYPES[ accessor.componentType ] );
				box.min.multiplyScalar( boxScale );
				box.max.multiplyScalar( boxScale );

			}

		} else {

			console.warn( 'THREE.GLTFLoader: Missing min/max properties for accessor POSITION.' );

			return;

		}

	} else {

		return;

	}

	const targets = primitiveDef.targets;

	if ( targets !== undefined ) {

		const maxDisplacement = new Vector3();
		const vector = new Vector3();

		for ( let i = 0, il = targets.length; i < il; i ++ ) {

			const target = targets[ i ];

			if ( target.POSITION !== undefined ) {

				const accessor = parser.json.accessors[ target.POSITION ];
				const min = accessor.min;
				const max = accessor.max;

				// glTF requires 'min' and 'max', but VRM (which extends glTF) currently ignores that requirement.

				if ( min !== undefined && max !== undefined ) {

					// we need to get max of absolute components because target weight is [-1,1]
					vector.setX( Math.max( Math.abs( min[ 0 ] ), Math.abs( max[ 0 ] ) ) );
					vector.setY( Math.max( Math.abs( min[ 1 ] ), Math.abs( max[ 1 ] ) ) );
					vector.setZ( Math.max( Math.abs( min[ 2 ] ), Math.abs( max[ 2 ] ) ) );


					if ( accessor.normalized ) {

						const boxScale = getNormalizedComponentScale( WEBGL_COMPONENT_TYPES[ accessor.componentType ] );
						vector.multiplyScalar( boxScale );

					}

					// Note: this assumes that the sum of all weights is at most 1. This isn't quite correct - it's more conservative
					// to assume that each target can have a max weight of 1. However, for some use cases - notably, when morph targets
					// are used to implement key-frame animations and as such only two are active at a time - this results in very large
					// boxes. So for now we make a box that's sometimes a touch too small but is hopefully mostly of reasonable size.
					maxDisplacement.max( vector );

				} else {

					console.warn( 'THREE.GLTFLoader: Missing min/max properties for accessor POSITION.' );

				}

			}

		}

		// As per comment above this box isn't conservative, but has a reasonable size for a very large number of morph targets.
		box.expandByVector( maxDisplacement );

	}

	geometry.boundingBox = box;

	const sphere = new Sphere();

	box.getCenter( sphere.center );
	sphere.radius = box.min.distanceTo( box.max ) / 2;

	geometry.boundingSphere = sphere;

}

/**
 * @param {BufferGeometry} geometry
 * @param {GLTF.Primitive} primitiveDef
 * @param {GLTFParser} parser
 * @return {Promise<BufferGeometry>}
 */
function addPrimitiveAttributes( geometry, primitiveDef, parser ) {

	const attributes = primitiveDef.attributes;

	const pending = [];

	function assignAttributeAccessor( accessorIndex, attributeName ) {

		return parser.getDependency( 'accessor', accessorIndex )
			.then( function ( accessor ) {

				geometry.setAttribute( attributeName, accessor );

			} );

	}

	for ( const gltfAttributeName in attributes ) {

		const threeAttributeName = ATTRIBUTES[ gltfAttributeName ] || gltfAttributeName.toLowerCase();

		// Skip attributes already provided by e.g. Draco extension.
		if ( threeAttributeName in geometry.attributes ) continue;

		pending.push( assignAttributeAccessor( attributes[ gltfAttributeName ], threeAttributeName ) );

	}

	if ( primitiveDef.indices !== undefined && ! geometry.index ) {

		const accessor = parser.getDependency( 'accessor', primitiveDef.indices ).then( function ( accessor ) {

			geometry.setIndex( accessor );

		} );

		pending.push( accessor );

	}

	if ( ColorManagement.workingColorSpace !== LinearSRGBColorSpace && 'COLOR_0' in attributes ) {

		console.warn( `THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ColorManagement.workingColorSpace}" not supported.` );

	}

	assignExtrasToUserData( geometry, primitiveDef );

	computeBounds( geometry, primitiveDef, parser );

	return Promise.all( pending ).then( function () {

		return primitiveDef.targets !== undefined
			? addMorphTargets( geometry, primitiveDef.targets, parser )
			: geometry;

	} );

}

return GLTFLoader})();
const mapHalf=75,bodyRadius=.39
let walkLimit=mapHalf-bodyRadius
const T=THREE,V=T.Vector3,scene=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.035,130)
const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
document.body.append(renderer.domElement)
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1,1440/innerWidth));renderer.setSize(innerWidth,innerHeight)}
onresize()
// The test map is laid out in metres. Register collisions before the route
// graph and minimap are built; visual geometry can load asynchronously.
const walls=[],occluders=[],blocksCity=[],pavements=[],placements=[],trees=[],bagRows=[]
// Scale the street grid in both axes, but only the footprint *area* of each block.
const gridScale=mapHalf/50,buildingScale=Math.sqrt(1.5)
const roadCenters=[-48,-28,-12,0,12,28,48].map(v=>v*gridScale)
const PARK={x:57.75,z:29.25},CLINIC={x:-57.75,z:-57.75},LAB={x:0,z:0}
// North wall of the apartment block south of the park. Leave the sidewalk open.
const HOME_BLOCK={x:57.75,z:57.75}
const HOME_FRONT=new V(HOME_BLOCK.x,0,HOME_BLOCK.z-6.1*buildingScale-1.35)
const HOME_FACING=Math.PI
const landmarks=[PARK,CLINIC,LAB]
const inLandmark=(x,z)=>landmarks.some(l=>Math.abs(x-l.x)<=11.25&&Math.abs(z-l.z)<=(l===PARK?8.25:11.25))
// Extend only the sight mask for crouched targets. Bullets, camera and
// movement still use the original physical dimensions of each prop.
const lowCover=[],platforms=[]
function registerCover(x,z,w,d){
 lowCover.push(new T.Box3(new V(x-w/2,0,z-d/2),new V(x+w/2,1.7,z+d/2)))
}
const cityRoot=new T.Group()
scene.add(cityRoot)
function cityRandom(seed){
 return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
}
function obstruction(x,y,z,w,h,d,solid=true,kind=null){
 const bounds=new T.Box3(new V(x-w/2,y-h/2,z-d/2),new V(x+w/2,y+h/2,z+d/2))
 if(solid){
  const wall=bounds.clone().expandByScalar(bodyRadius)
  walls.push(wall)
  if(kind){
   // Keep the original expanded wall for soldiers and followers. A shoe
   // can still rest on the edge when its centre is just outside the mesh.
   const b=bounds.clone().expandByScalar(.12)
   const car=kind.startsWith('car')
   const platform={kind,x,z,w,d,h,min:b.min,max:b.max,topAt(px,pz){
    if(!car)return h
    // Approximate bonnet, glass and roof along the vehicle's long axis.
    const u=w>d?Math.abs(px-x)/w:Math.abs(pz-z)/d
    const hood=kind==='car2'?.54:.65
    return h*Math.max(hood,Math.min(1,1-(u-.18)*2.55))
   }}
   wall.platform=platform
   platforms.push(platform)
  }
 }
 occluders.push(bounds.expandByScalar(.09))
}
function planDistrict(){
 function building(x,z,w,h,d,far=false){
  if(!far){
   x*=gridScale;z*=gridScale;w*=buildingScale;d*=buildingScale
   if(inLandmark(x,z))return
   obstruction(x,h/2,z,w,h,d)
  }
  blocksCity.push({x,z,w,h,d,far})
 }
 function pavement(x,z,w,d,square=false){
  x*=gridScale;z*=gridScale
  pavements.push({x,z,w:w*gridScale,d:d*gridScale,square:square&&!inLandmark(x,z)})
 }
 const lots=[[3.1,10],[14,25],[31,46]]
 // A single research campus takes the place of the four centre parcels.
 pavements.push({x:LAB.x,z:LAB.z,w:30,d:30})
 for(const s of [-1,1]){
  for(const t of [-1,1])for(let i=0;i<3;i++)for(let k=0;k<3;k++){
   if(!i&&!k)continue
   const [x0,x1]=lots[i],[z0,z1]=k?lots[k]:[2.1,10]
   const x=s*(x0+x1)/2,z=t*(z0+z1)/2,w=x1-x0,d=z1-z0
   const square=i===2&&k===1&&s===t||i===1&&k===2&&s!==t
   pavement(x,z,w,d,square)
   if(!square)building(x,z,w-2.8,5.6+2.75*((7*i+11*k+3*s+5*t+17)%5),d-2.8)
  }
  for(const axis of [0,1])for(let i=-11;i<=11;i++){
   const u=i*6.65,v=s*(mapHalf+5+(i*i+3*axis)%5),h=10+((i+12)*13+7*axis+3*s)%18
   building(axis?v:u,axis?u:v,5*buildingScale,h,5*buildingScale,true)
  }
  // walkLimit bounds the four walls. Give the camera and shots the same limit.
  obstruction(0,1.6,s*(mapHalf-.08),mapHalf*2,3.2,.16,false)
  obstruction(s*(mapHalf-.08),1.6,0,.16,3.2,mapHalf*2,false)
  obstruction(s*3,1.69,-mapHalf+.26,.46,3.38,.52)
 }
 obstruction(0,1.54,-mapHalf+.21,5.6,3.08,.42)
 planCheckpoint()
 for(const [x,z] of antiTank)obstruction(x,.61,z,1.52,1.22,1.32,true,'hedgehog')
 planPark()
 planFacilities()
}
function putProp(name,x,z,turn,w,h,d,solid=true){
 x*=gridScale;z*=gridScale
 const angle=turn*Math.PI/2
 const [dx,dz]=Math.abs(turn)%2?[d,w]:[w,d]
 placements.push({name,x,z,angle,w,h,d,dx,dz})
 if(name==='barrier'||name.startsWith('car'))registerCover(x,z,dx,dz)
 if(solid){
  if(name==='lamp')obstruction(x,2.8,z,.17,5.6,.17)
  else if(name.startsWith('car')||name==='barrier')obstruction(x,h/2,z,dx,h,dz,true,name)
  else obstruction(x,h/2,z,.14,h,.14)
 }
}
const antiTank=[[-4.82,-73.45],[-6.72,-73.54],[-3.98,-61.72]]
function furnishDistrict(){
 const car=(id,x,z,a)=>putProp('car'+id,x,z,a,1.76,[0,1.34,1.62,1.46][id],4.18)
 const bags=(x,z,a,n,lift=0)=>{
  x*=gridScale;z*=gridScale
  const w=a?.62:n*.68,d=a?n*.68:.62
  bagRows.push({x,z,a,n,w,d,lift})
  registerCover(x,z,w,d)
  obstruction(x,(.98+lift)/2,z,w,.98+lift,d,true,'bags')
 }
 const barrier=(x,z,a=0,w=3,solid=true)=>putProp('barrier',x,z,a,w,.96,.52,solid)
 const sign=(id,x,z,a)=>putProp(id,x,z,a,.84,2.55,.29)
 const pole=(x,z,a)=>putProp('lamp',x,z,a,null,6.1,null)
 // The checkpoint sits on the northern road. Keep the centre lane clear.
 sign('stop',1.73,-46.33,0)
 bags(1.9,-48.64,1,5,.11)
 bags(2.96,-46.2,0,3,.11)
 barrier(-2.1,-42.56,0,3.45)
 barrier(2.02,-43.65,0,3.2)
 sign('crossing',-9.33,8.97,0)
 car(1,2.45,-20,2)
 car(2,-2.57,18.32,2)
 for(const s of [-1,1]){
  for(const t of [-1,1]){
   for(const [u,v] of [[31.5*s,42.7*t],[24.6*s,14.7*t],[8.65*s,24.85*t]]){
    const x=u*gridScale,z=v*gridScale
    if(inLandmark(x,z))continue
    trees.push([x,z])
    obstruction(x,1,z,.15,2,.15)
   }
   pole(3.31*s,t*8.46,-s)
   for(const m of [16.5,33,t<0?41.8:44])pole(3.4*s,t*m,-s)
   for(const m of [8.87,23.7,44.7])pole(t*m,s*2.44,1+s)
   pole(24.8*s,33*t,s)
   pole(31.5*s,9*t,-s)
   sign('crossing',s*14.4,t*10.14,1+t)
  }
  car(s>0?2:1,30.53*s,-18.95*s,1+s)
  car(3,33.5*s,25.8*s,1)
  car(1,-19.5*s,30.57*s,-1)
  car(2,17.7*s,-44.7*s,1+s)
  bags(s*3.07,19.45*s,1,5)
  if(s<0)bags(s*41.99,s*15.86,0,3)
  bags(-s*21,3.12*s,0,6)
  bags(s*16.46,s*24.3,0,6)
  if(s<0)barrier(41*s,15.2*s,2)
  barrier(22.8*s,-38*s,1)
  if(s<0)sign('entry',39.1*s,15.2*s,1-s)
  sign('stop',22.8*s,-36.1*s,s)
  for(const v of [-42,-38,17,21,38,42]){
   barrier(v,49.53*s,1-s,3.96)
   barrier(49.53*s,v,-s,3.96)
  }
 }
 // Park along the curb rather than the patrol lane. Keep cars at real scale.
 for(const [id,x,z,turn] of [
  [1,-10.42,-19,0],[2,10.46,20,2],[3,-10.46,34,0],[1,10.44,-35,2],
  [2,-26.1,-20,2],[1,26.12,21,0],[3,26.14,-32.6,0],[2,-26.15,37,2],
  [3,7.6,26.05,1],[1,-6.1,-26.1,3],[2,-35,10.45,3],[1,34,-10.44,1],
  [2,-46.15,6.2,2],[3,46.2,-6.6,0]
 ])car(id,x,z,turn)
 for(const {x,z,square} of pavements)if(square){
  for(const [row,id] of [[-1,2],[0,1],[1,3]])
   car(id,(x+row*2.56)/gridScale,z/gridScale,row?0:2)
 }
}
scene.background=new T.Color(0xd0d4d7)
scene.fog=new T.FogExp2(0xc4c9cd,.022)
scene.add(new T.HemisphereLight(0xfffaff,0xcdd1db,1.91))
const sun=new T.DirectionalLight(0xfff1dd,1.54)
sun.position.set(-5,10,3);scene.add(sun)
async function loadProps(){
 const bytes=(await modelData('streetProps'))
 const {scene:models}=await new GLTFLoader().parseAsync(bytes.buffer,'')
 const matrix=new T.Matrix4()
 // Reuse gameplay footprints and ground shadows without registering duplicate obstacles.
 const props=[...placements,
  ...bagRows.map(({x,z,a,n,lift})=>({name:'bags',x,z,angle:a*Math.PI/2,w:n*.68,h:.98,d:.62,y:lift})),
  ...parkSeats.map(([x,z,turn])=>({name:'bench',x:PARK.x+x,z:PARK.z+z,angle:turn*Math.PI/2,w:2.1,h:.88,d:.63})),
  {name:'statue',x:PARK.x,z:PARK.z-2.24,angle:0,y:.29,w:2.5,h:5.67,d:2.14}
 ]
 for(const name of new Set(props.map(p=>p.name))){
  const src=models.getObjectByName(name),geo=src.geometry
  geo.computeBoundingBox()
  const span=geo.boundingBox.getSize(new V())
  const items=props.filter(p=>p.name===name)
  const mat=new T.MeshLambertMaterial({map:src.material.map,color:name.startsWith('car')?0xf6f6f4:0xe0dfda,side:T.DoubleSide})
  mat.map.anisotropy=4
  const mesh=new T.InstancedMesh(geo,mat,items.length)
  mesh.name=name
  items.forEach(({x,z,angle,w,h,d,y=.012},i)=>{
   const sy=h/span.y
   matrix.makeRotationY(angle).scale(new V(w?w/span.x:sy,sy,d?d/span.z:sy)).setPosition(x,y,z)
   mesh.setMatrixAt(i,matrix)
  })
  cityRoot.add(mesh)
 }
}
async function putWantedPosters(){
 const photo=new Image()
 photo.src=parts.head[0].views[0]
 await photo.decode()
 const sheet=document.createElement('canvas')
 sheet.width=512;sheet.height=736
 const ctx=sheet.getContext('2d'),red='#952e25',ink='#242622'
 ctx.fillStyle='#e2d8b9';ctx.fillRect(0,0,512,736)
 ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.strokeRect(14,14,484,708)
 function print(text,y,size,color=ink){
  ctx.textAlign='center';ctx.font='900 '+size+'px sans-serif';ctx.fillStyle=color;ctx.fillText(text,256,y,450)
 }
 print('軍 令　第 ０７ 号　／　セクター ７',50,23)
 ctx.fillStyle=red;ctx.fillRect(26,68,460,110)
 print('指 名 手 配',155,84,'#fff2d7')
 ctx.fillStyle='#64645b';ctx.fillRect(101,194,310,352)
 ctx.filter='grayscale(75%) contrast(125%)';ctx.drawImage(photo,0,0,568,658,106,199,300,342);ctx.filter='none'
 print('危 険 生 物　／　妖 狐',594,37)
 print('白い髪・獣の耳・赤い袴',636,28)
 print('接近せず、直ちに軍へ通報せよ',690,29,red)
 for(let i=0;i<30000;i++){
  ctx.fillStyle=i%2?'#28190719':'#fff9dd17'
  ctx.fillRect(Math.random()*512,Math.random()*736,2,2)
 }
 const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const sites=blocksCity.filter(b=>!b.far&&b.w>7&&b.d>6&&b.x*b.z!==0)
 const posters=new T.InstancedMesh(new T.PlaneGeometry(.83,1.19),new T.MeshLambertMaterial({map}),sites.length)
 posters.name='wanted'
 sites.forEach(({x,z,w,d},i)=>{
  const side=-Math.sign(z)
  const mat=new T.Matrix4().makeRotationY(side===1?0:Math.PI)
  mat.setPosition(x+w/2-1.34,1.47,z+side*(d/2+.026))
  posters.setMatrixAt(i,mat)
 })
 cityRoot.add(posters)
}
async function loadDistrict(){
 const props=loadProps()
 buildFacades()
 streetSurface()
 buildPark()
 buildFacilities()
 buildCheckpoint()
 await Promise.all([props,putWantedPosters()])
}
const districtRange={value:new T.Vector3(0,0,1e6)}
const rangeMaterials=new WeakMap()
// Copies need the original skin shader. District clipping is added per material.
function copyAppearanceMaterial(source){
 const mat=source.clone()
 mat.onBeforeCompile=rangeMaterials.get(source)??source.onBeforeCompile
 mat.opacity=1
 return mat
}
function clipDistrictMaterial(mat){
 if(rangeMaterials.has(mat))return
 rangeMaterials.set(mat,mat.onBeforeCompile)
 // Keep sky as the background. Smoke uses its own world-space vertex shader.
 const smoke=mat.isShaderMaterial
 if(smoke&&!mat.vertexShader.includes('wy=w.y'))return
 const compile=mat.onBeforeCompile,key=mat.customProgramCacheKey()
 mat.customProgramCacheKey=()=>key+'-districtRadius'
 mat.onBeforeCompile=function(shader,renderer){
  compile.call(this,shader,renderer)
  shader.uniforms.districtRange=districtRange
  const header='uniform vec3 districtRange; varying vec2 districtOffset;\n'
  // Undo the view rotation after skinning and instancing, including billboard offsets.
  const vertex=smoke?'wy=w.y;':'#include <clipping_planes_vertex>'
  const world=smoke?'w.xz':'(cameraPosition+mvPosition.xyz*mat3(viewMatrix)).xz'
  shader.vertexShader=header+shader.vertexShader.replace(vertex,vertex+'\ndistrictOffset='+world+'-districtRange.xy;\n')
  const fragment=smoke?'void main(){':'#include <clipping_planes_fragment>'
  shader.fragmentShader=header+shader.fragmentShader.replace(fragment,fragment+'\nif(dot(districtOffset,districtOffset)>districtRange.z*districtRange.z)discard;\n')
 }
 mat.needsUpdate=true
}
function renderDistrict(){
 if(fifthFight.boss)return renderer.render(scene,cam)
 const radius=config.drawDistance,hidden=[]
 function cull(root){
  if(root?.visible&&(root.position.x-p.x)**2+(root.position.z-p.z)**2>radius*radius){
   hidden.push(root);root.visible=false
  }
 }
 for(const g of guards)cull(g.root)
 for(const c of citizens)cull(c.slot.root)
 for(const s of squad)cull(s.root)
 districtRange.value.set(p.x,p.z,radius)
 try{
  scene.traverseVisible(o=>{
   if(Array.isArray(o.material))o.material.forEach(clipDistrictMaterial)
   else if(o.material)clipDistrictMaterial(o.material)
  })
  renderer.render(scene,cam)
 }finally{
  districtRange.value.z=1e6
  for(const root of hidden)root.visible=true
 }
}
function warmDistrict(){
 // Upload the static buffers while the loading screen is still up.
 const preview=new T.WebGLRenderTarget(32,18)
 cam.position.set(PARK.x+.55,1.76,PARK.z+8.33)
 renderer.setRenderTarget(preview)
 renderDistrict()
 renderer.setRenderTarget(null)
 preview.dispose()
}

// The wall atlas is painted once. Keeping the floor panels, shop signs and
// metalwork together lets all façades share a draw call.
function cityCanvas(size){
 const c=document.createElement('canvas');c.width=c.height=size
 return c.getContext('2d')
}
function cityTexture(canvas,repeat=false){
 const texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace
 texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy())
 if(repeat)texture.wrapS=texture.wrapT=T.RepeatWrapping
 return texture
}
// Seamless multi-scale noise. Periodic value grids keep cracks and moisture
// from breaking at tile boundaries. A fixed seed makes retry deterministic.
function cityNoise(n,random,bands){
 const pixels=new Float32Array(n*n)
 for(const [period,gain] of bands){
  const m=n/period,cell=Float32Array.from({length:m*m},()=>random()-.5)
  for(let y=0;y<n;y++){
   const t=y/period,a=Math.floor(t),b=(a+1)%m
   let v=t-a;v*=v*(3-2*v)
   for(let x=0;x<n;x++){
    const s=x/period,i=Math.floor(s),j=(i+1)%m
    let u=s-i;u*=u*(3-2*u)
    const lo=cell[a*m+i]*(1-u)+cell[a*m+j]*u,hi=cell[b*m+i]*(1-u)+cell[b*m+j]*u
    pixels[y*n+x]+=gain*(lo+(hi-lo)*v)
   }
  }
 }
 return pixels
}
function facadeAtlas(){
 const r=cityRandom(1391),g=cityCanvas(2048)
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const grad=(y,h,a,b)=>{const l=g.createLinearGradient(0,y,0,y+h);l.addColorStop(0,a);l.addColorStop(1,b);return l}
 function print(str,x,y,size,col,max=236){
  g.fillStyle=col;g.font='bold '+size+'px "Yu Gothic UI",Arial,sans-serif'
  g.textAlign='center';g.fillText(str,x,y,max)
 }
 function stain(x,y,w,h,n){
  for(let j=0;j<n;j++){
   const len=h*r(),dx=x+r()*w
   rect(dx,y,1+r()**3*14,len,grad(y,len,'rgba(43,32,18,'+(.03+.14*r())+')','#362c1400'))
  }
 }
 function windowPane(x,y,w,h,frames,shop=false){
  rect(x-5,y-6,w+10,h+13,'#726f64')
  rect(x-3,y-3,w+7,h+7,'#454745')
  rect(x+2,y+4,w-4,h-4,'#bcbcb1')
  const inset=shop?8:6
  const width=(w-2*inset)/frames
  for(let j=0;j<frames;j++){
   const dx=x+inset+j*width
   const base=shop?'#232c2c':['#647278','#495760','#364649','#7e8989','#303c45'][Math.floor(r()*5)]
   rect(dx,y+inset+3,width-3,h-2*inset-2,grad(y,h,base,'#22292b'))
   rect(dx,y+inset+3,2,h-inset*2,'#13191e')
   if(!shop&&r()<.52){
    const ht=(h-14)*(.24+.75*r())
    rect(dx+2,y+10,width-6,ht,'#c4c6bb55')
    for(let z=dx+3;z<dx+width-4;z+=3)rect(z,y+10,1,ht,'#1716152a')
   }
   if(r()<.48)rect(dx,y+h*.37,width-2,3,'#a7aaa4')
   rect(dx+1,y+h*.57,width-5,h*.32,'#cedee00c')
  }
  rect(x,y,w,22,grad(y,22,'#080806aa','#14100a00'))
  rect(x-6,y+h,w+12,5,'#dedbd2')
  rect(x-6,y+h+5,w+12,12,grad(y+h+5,12,'#29271ea0','#302c2400'))
 }
 const signs=['市民薬局','REPAIR','中央商店','BAKERY','喫茶 すみれ','POST','クリーニング','北町電器']
 for(let i=0;i<64;i++){
  g.save();g.translate((i%8)*256,(i>>3)*256)
  g.beginPath();g.rect(0,0,256,256);g.clip()
  rect(0,0,256,256,'#c9c6b9')
  rect(0,0,256,19,grad(0,19,'#2822163e','#34241300'))
  rect(0,0,256,2,'#726f6580');rect(0,0,2,256,'#706f6696')
  rect(2,3,2,252,'#e8e4d294')
  stain(0,1,256,182,42)
  if(i<24){
   const w=[152,178,131,199][i>>3],h=i<16?129:145
   const left=(256-w)/2
   stain(left-4,181,w+8,100,36)
   windowPane(left,54,w,h,i<8?2:3)
   if(i%7===0){
    rect(22,18,49,19,'#5e615e')
    for(let j=0;j<5;j++)rect(24,19+j*3,45,1,'#bfbbb0')
   }
  }else if(i===27){
   windowPane(11,16,142,164,2)
   windowPane(157,16,88,238,1)
   rect(163,164,76,80,'#565e60')
  }else if(i===28){
   rect(0,0,256,256,'#c7c3b6');rect(8,8,240,240,'#92918a')
   rect(11,12,232,231,'#c6c3bb');rect(183,23,48,18,'#734c45')
   g.beginPath();g.ellipse(96,127,78,104,0,0,Math.PI*2);g.fillStyle='#313635';g.fill()
   for(let j=0;j<44;j++)rect(18,22+4.7*j,159,1.8,'#bebfb4')
   rect(196,65,27,134,'#aeaea7')
  }else if(i===29||i===30){
   rect(0,0,256,256,'#d1c8ac');rect(4,6,248,244,'#812f24');rect(7,12,242,232,'#e5d8bf')
   print(i===29?'MILITARY ZONE':'CHECKPOINT',128,116,78,'#282b2a')
   print(i===29?'NO ENTRY':'SECTOR  07',128,204,84,'#382926')
  }else if(i>=32&&i<48){
   const entrance=i>=40
   rect(0,118,256,138,'#a6a499')
   rect(0,225,256,31,'#726e66')
   if(entrance){
    windowPane(25,52,112,153,2,true);windowPane(144,52,84,204,1,true)
    rect(151,196,70,57,'#4f5754');rect(157,150,4,26,'#cbc4a8')
    for(let j=0;j<18;j++)rect(30+j*6,63,1.8,140,'#939994')
    rect(24,127,112,3,'#81877e')
   }else{
    rect(12,53,232,203,'#383931')
    const c=['#73746d','#797e7b','#6c7779','#70635b'][i%4]
    rect(20,67,216,187,c)
    for(let j=0;j<29;j++){
     rect(20,68+j*6.35,216,1.35,'#1d201fa9');rect(20,69+j*6.35,216,1,'#efeee548')
    }
    rect(15,61,225,50,grad(61,50,'#161915a0','#0c101000'))
    rect(16,245,220,12,'#3e4341')
   }
   rect(9,14,238,42,'#5d5a4e')
   if([34,37,39,40,43,46].includes(i)){
    rect(10,14,236,43,'#969388')
    for(let j=0;j<6;j++)rect(16,19+j*5,219,2,'#625f5b')
   }else{
    rect(12,15,232,36,['#5f7870','#8c4938','#40505b','#706553'][i%4])
    print(signs[i%8],128,43,26,'#e1d9be',218)
   }
   if(i===34||i===38||i===45){
    for(let j=0;j<5;j++){
     const x=28+31*j,y=125+(j*37%53)
     rect(x,y,29,41,j%2?'#ada68f':'#bbbeb8');rect(x+2,y+4,25,8,'#733f31')
     for(let k=0;k<6;k++)rect(x+4,y+15+k*3,19,1,'#444845')
    }
   }
   stain(0,44,256,146,45)
   rect(0,143,256,113,grad(143,113,'#151a1800','#1413106a'))
  }else if(i>=48&&i<56){
   rect(15,15,226,226,'#2d3d45')
   rect(20,20,216,216,'#ded8c6')
   rect(28,29,200,199,'#384955')
   print('SECTOR   07',128,74,26,'#fbf3da')
   print(String(i-43).padStart(2,'0'),128,196,134,'#e2ded1')
  }else if(i===56){
   // Three stacked slabs, tie holes and runoff under the concrete cap.
   rect(0,0,256,256,grad(0,256,'#b9b8b0','#a09e94'))
   stain(0,0,256,241,94)
   for(let y=0;y<255;y+=85){
    rect(0,y,256,2,'#4c4a43');rect(0,y+2,256,1,'#cccac1')
    for(const x of [17,238])for(const v of [15,69]){
     rect(x,y+v,3,4,'#ccc7b9');rect(x,y+v,3,3,'#53544b')
     rect(x,y+v+2,2,17,grad(y+v,17,'#5b372659','#452c1f00'))
    }
   }
   rect(0,0,256,32,grad(0,32,'#292a2870','#24252200'))
   rect(0,197,256,59,grad(197,59,'#23252000','#28292591'))
  }else if(i===57){
   rect(0,0,256,256,'#c9c4b6')
   for(let j=-1;j<4;j++){
    g.fillStyle='#a33e32';g.beginPath();g.moveTo(j*96,0);g.lineTo(j*96+48,0)
    g.lineTo(j*96-16,256);g.lineTo(j*96-64,256);g.fill()
   }
  }else if(i===58){
   rect(0,0,256,256,grad(0,256,'#676c6b','#464846'))
   for(let j=0;j<6;j++){
    const x=j*43
    rect(x,0,2,256,'#363836');rect(x+2,0,1,256,'#8d8f86')
    rect(x,0,6,134,grad(0,134,'#6e3925','#74453000'))
    for(let k=0;k<12;k++){
     const dx=x+r()*39,h=r()**3*105+3
     rect(dx,0,1+r()*5,h,grad(0,h,'#753722a1','#5c2d1f00'))
    }
   }
   stain(0,1,256,250,90)
   rect(0,198,256,58,grad(198,58,'#482f2000','#462919ad'))
  }else if(i>=59){
   // Closed service entrances and recessed ground-floor windows.
   rect(0,121,256,135,'#9e9c92')
   if(i<=60){
    rect(45,41,166,215,'#434642')
    for(const x of [52,129]){
     rect(x,51,74,205,i===59?'#5e6865':'#726b62')
     for(let j=0;j<7;j++)rect(x+9,66+j*4,56,2,'#272e2c')
     rect(x===52?115:134,140,4,26,'#343938')
    }
    rect(73,99,33,26,'#d2cebd');rect(76,101,27,7,'#882b22')
    print('立入禁止',89,120,7,'#302f2b')
    rect(44,42,168,45,grad(42,45,'#211810b5','#302c2400'))
   }else{
    windowPane(32,44,192,118,i===61?2:3,true)
    for(let x=36;x<224;x+=13)rect(x,45,2,116,'#303539')
    rect(31,103,194,3,'#303539')
    if(i===63)print('07',119,222,50,'#665e53')
   }
   stain(0,1,256,253,60)
   rect(0,150,256,106,grad(150,106,'#17171500','#140f1099'))
  }
  g.restore()
 }
 const image=g.getImageData(0,0,2048,2048),pixels=image.data
 const rough=cityNoise(512,r,[[128,29],[32,24],[16,14],[4,17],[2,17],[1,18]])
 for(let y=0;y<2048;y++)for(let x=0;x<2048;x++){
  const p=(x+2048*y)*4,val=rough[(x%512)+512*(y%512)]+(r()-.5)*20
  const k=val+(val<-24?-13:0)
  for(let j=p;j<p+3;j++)pixels[j]+=k
 }
 g.putImageData(image,0,0)
 rect(1792,768,256,256,'#ffffff')
 return cityTexture(g.canvas)
}
// A single unique threshold texture. The concrete surround and the hardware
// use the same batched geometry as the rest of this apartment building.
function residenceEntry(at,ledge,guest=false){
 const g=cityCanvas(512),random=cityRandom(541)
 function fill(x,y,w,h,color){
  g.fillStyle=color;g.fillRect(x,y,w,h)
 }
 function label(x,y,text,size,color){
  g.textAlign='center';g.fillStyle=color
  g.font='bold '+size+'px "Yu Gothic UI",sans-serif'
  g.fillText(text,x,y)
 }
 const gradient=g.createLinearGradient(0,0,0,512)
 gradient.addColorStop(0,'#252a28')
 gradient.addColorStop(.16,'#626862')
 gradient.addColorStop(.84,'#50564f')
 gradient.addColorStop(1,'#343730')
 fill(0,0,512,512,gradient)
 for(let i=0;i<2300;i++){
  fill(random()*512,random()*512,random()*1.45,random()*118,random()>.5?'#ffd6a00f':'#26170717')
 }
 for(const [y,h] of [[30,246],[310,164]]){
  g.lineWidth=5;g.strokeStyle='#797d73';g.strokeRect(168,y,176,h)
  g.strokeStyle='#343936';g.strokeRect(170,y+2,172,h)
 }
 fill(84,0,50,512,'#3c403c');fill(378,0,50,512,'#3c403c')
 for(const x of [94,112,391,410]){
  fill(x,0,3,512,'#74766b');fill(x+3,0,5,512,'#272b28')
 }
 fill(128,0,6,512,'#211c18');fill(378,0,6,512,'#211c18')
 // Brass number and peephole.
 label(256,104,guest?'203':'107',30,'#ecd6a8')
 for(const [r,color] of [[6,'#bd9864'],[3,'#251e15']]){
  g.fillStyle=color;g.beginPath();g.arc(256,184,r,0,Math.PI*2);g.fill()
 }
 // Cut out the sides so the actual facade continues behind the hardware.
 g.clearRect(0,0,84,512);g.clearRect(428,0,84,512)
 fill(6,168,72,102,'#463d32');fill(8,170,68,98,'#dfbe84')
 fill(10,172,64,94,'#234642')
 label(42,201,guest?'佐 藤':'立 花',20,'#fff0c7')
 label(42,248,guest?'理沙':'自宅',21,'#fff0c7')
 fill(16,216,52,1,'#c6ad76')
 // Wall intercom with speaker vents and call button.
 fill(448,196,44,82,'#38342e');fill(450,198,40,78,'#afa99b')
 for(let i=0;i<6;i++)fill(455,205+i*5,30,2,'#413d37')
 fill(460,247,20,16,'#313432');fill(462,249,16,12,'#d5c8ac')
 for(let i=0;i<650;i++){
  const x=86+random()*333,y=i%3?512-random()**3*137:random()*512
  fill(x,y,1+random()*6,1+random()*4,'#361e1460')
  fill(x,y+2,1+random()*3,random()*18,'#aa775229')
 }
 const wear=g.getImageData(0,0,512,512),data=wear.data
 for(let i=0;i<data.length;i+=4){
  const n=(random()+random()-1)*36
  for(let j=0;j<3;j++)data[i+j]+=n
 }
 g.putImageData(wear,0,0)
 const panel=new T.Mesh(new T.PlaneGeometry(2.22,2.36),new T.MeshBasicMaterial({map:cityTexture(g.canvas),alphaTest:.45}))
 panel.name=guest?'佐藤家':'立花家'
 if(guest){risa.door=panel;panel.visible=!!risa.state}
 panel.rotation.y=HOME_FACING
 panel.position.set(...at(0,1.18,.023))
 cityRoot.add(panel)
 if(guest)return
 ledge(0,2.36,2.32,.13,.008,.28,0x99968b,24)
 ledge(0,2.29,.62,.055,.03,.075,0xffedb4)
 for(const side of [-1,1])ledge(side*.72,0,.077,2.36,.02,.047,0x504439)
 ledge(.46,.87,.074,.32,.027,.028,0x37322b)
 ledge(.41,1.08,.174,.032,.05,.07,0xb8a278)
 ledge(0,.015,1.46,.038,.025,.24,0x6b6762)
}
function buildFacades(){
 const random=cityRandom(472),pick=a=>a[Math.floor(random()*a.length)]
 const xyz=[],rgb=[],uv=[],idx=[],wire=[],wireColor=[]
 const white=new T.Color(),shades=new Map()
 function tint(c,k){
  if(!shades.has(c))shades.set(c,new T.Color(c))
  return white.copy(shades.get(c)).multiplyScalar(k)
 }
 function line(a,b,c=0x373b3c){
  wire.push(...a,...b)
  const k=tint(c,1)
  wireColor.push(k.r,k.g,k.b,k.r,k.g,k.b)
 }
 function quad(a,b,c,d,tile,color,light=1,ao=1){
  const n=xyz.length/3,col=tint(color,light)
  xyz.push(...a,...b,...c,...d)
  for(const f of [ao,ao,1,1])rgb.push(col.r*f,col.g*f,col.b*f)
  const x=(tile%8)/8,y=1-(tile>>3)/8,k=tile===31?.06:.0014
  uv.push(x+k,y-.125+k,x+.125-k,y-.125+k,x+.125-k,y-k,x+k,y-k)
  idx.push(n,n+1,n+2,n,n+2,n+3)
 }
 const normals=[[0,1],[1,0],[0,-1],[-1,0]]
 function plane(x,z,side,dist=0){
  const [nx,nz]=normals[side],shade=[.99,.83,.70,.9][side]
  const at=(u,y,k=0)=>[x+u*nz+nx*(dist+k),y,z-u*nx+nz*(dist+k)]
  const panel=(u,y,w,h,k,tile=31,col=0xffffff,b=1,ao=1)=>quad(at(u-w/2,y,k),at(u+w/2,y,k),at(u+w/2,y+h,k),at(u-w/2,y+h,k),tile,col,shade*b,ao)
  function ledge(u,y,w,h,k,depth,col,tile=31){
   panel(u,y,w,h,k+depth,tile,col)
   const a=u-w/2,b=u+w/2,h1=y+h,d=k+depth
   quad(at(a,h1,d),at(b,h1,d),at(b,h1,k),at(a,h1,k),31,col,1.06)
   quad(at(a,y,k),at(b,y,k),at(b,y,d),at(a,y,d),31,col,.54)
   for(const s of [a,b])quad(at(s,y,k),at(s,y,d),at(s,h1,d),at(s,h1,k),31,col,.76)
  }
  return {at,panel,ledge}
 }
 function roof(x,z,y,w,d,col){
  quad([x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2],24,col)
 }
 const iron=0x484942,cement=0xbbb7ac
 for(const {x,z,w,d,h,far} of blocksCity){
  const color=pick([0xebebec,0xbfc3c3,0xd5c5b7,0xdad9ce,0xb1bbbe,0xb2b7ac,0xf0ede6])
  const style=pick([0,8,16]),floors=Math.max(1,Math.round((h-2.72)/2.78)),step=(h-2.72)/floors
  const parapet=far?.17:.24
  roof(x,z,h+parapet,w+.22,d+.22,0xa3a19c)
  const rw=far?2.5:w<4.5?2.3:w*.43,rd=far?3:w<4.5?2.9:d*.56,rh=far?1.2:w<4.5?1.46:1
  roof(x,z,h+parapet+rh,rw,rd,cement)
  for(let side=0;side<4;side++){
   const width=side%2?d:w,depth=side%2?w:d
   const {at,panel,ledge}=plane(x,z,side,depth/2)
   const residence=side===2&&x===HOME_BLOCK.x&&z===HOME_BLOCK.z
   if(residence)residenceEntry(at,ledge)
   const visitDoor=side===2&&x===risaFront.x&&z===HOME_BLOCK.z
   if(visitDoor)residenceEntry(at,ledge,true)
   const n=Math.max(2,Math.round(width/2.78)),unit=width/n
   const balcony=(!far||side===2)&&random()<.58?Math.floor(random()*n):-1
   const retail=random()<.51
   if(far){
    panel(0,h,width+.12,.17,.06,31,iron)
   }else{
    ledge(0,h,width+.22,.24,0,.11,0x94948b,24)
    ledge(0,2.61,width+.12,.14,0,.18,0x848179,25)
    panel(0,2.58,width,.035,.18,31,0x3b3e40)
    const pipe=width/2-.16
    ledge(pipe,0,.065,h,.01,.062,0x66625b)
    for(let y=.4;y<h;y+=2.76)panel(pipe,y,.102,.07,.078,31,iron)
    if(random()<.43)panel(-width/2+.30,1.84,.44,.47,.038,48+Math.floor(random()*8))
   }
   const top=plane(x,z,side,(side%2?rw:rd)/2)
   top.panel(0,h+parapet,side%2?rd:rw,rh,0,24,0xbabbb5)
   for(let j=0;j<n;j++){
    const u=(j+.5)*unit-width/2
    const type=Math.floor(random()*8)
    const shop=(j+side+Math.round(x+z))%3===0?59+type%5:32+type+(retail?0:8)
    panel(u,-.025,unit+.005,2.66,0,(residence||visitDoor)&&j===Math.floor(n/2)?24:shop,color,.92,.73)
    for(let f=0;f<floors;f++){
     const y=2.72+f*step,win=style+Math.floor(random()*8)
     panel(u,y-.006,unit+.004,step+.009,0,win,color,.92+.07*random(),f?1:.81)
     if(far)continue
     const sill=y+step*(style===16?.218:.28)
     if(j===balcony){
      const bw=unit*.84
      panel(u,y+.12,bw*.86,step*.76,.006,27,0xd1d4d2,.94,.67)
      ledge(u,y+.09,bw,.125,.01,.61,0x94918a)
      const wall=(f+j)%4!==1
      if(wall)ledge(u,y+.22,bw,.66,.53,.075,0xaaa9a2,26)
      panel(u,y+.21,bw,.055,.616,31,0x57554f)
      ledge(u,y+1.09,bw,.045,.52,.08,iron)
      for(let e=0;e<=10;e++){
       const a=u-bw/2+e*bw/10
       line(at(a,y+.21,.56),at(a,y+1.1,.56))
       if(e%10===0){
        line(at(a,y+1.1,.56),at(a,y+1.1))
        line(at(a,y+.22,.3),at(a,y+1.1,.3))
       }
      }
     }else{
      ledge(u,sill,unit*(style===16?.55:style===8?.73:.64),.06,0,.085,0x86857d)
      if(random()<.16){
       ledge(u+.19,y+.086,.73,.48,0,.29,0xcecdc2,28)
       line(at(u+.52,y+.21,.17),at(u+.73,y+.05,.008))
      }
     }
    }
   }
  }
  const ax=x+w*.14
  line([ax,h,z],[ax,h+3.12,z])
  for(let j=0;j<4;j++)line([ax-.33,h+2.82,z+j*.16],[ax+.33,h+2.82,z+j*.16])
  line([ax,h+2.82,z],[ax,h+2.82,z+.55])
 }
 // Two weathered notice walls frame the park entrance.
 for(const s of [-1,1]){
  const x=PARK.x+s*5.8,z=PARK.z+7.86
  const front=plane(x,z,0,-.14)
  for(let i=-1;i<=1;i++)front.ledge(i*2.72,0,2.72,1.9,0,.28,0xcac6bb,25)
  front.ledge(0,1.9,8.3,.11,-.045,.37,cement,24)
  for(const side of [0,2]){
   const f=plane(x,z,side,.14)
   for(let i=-1.5;i<=1.5;i++)f.ledge(i*2.72,0,.13,1.91,0,.06,cement,25)
   f.panel(.32,.72,.54,.76,.012,48+(s+1)+side)
   f.panel(-.32,1,.4,.42,.012,52+side)
  }
 }
 // Precast perimeter. Only the northern double gate interrupts the wall.
 for(let side=0;side<4;side++){
  const {at,panel,ledge}=plane(0,0,side,-mapHalf)
  for(let n=0;n<25;n++)for(const s of [-1,1]){
   if(side===0&&n===0)continue
   const i=(n*3+1.5)*s
   panel(i,0,3,3.06,.12,56,[0xffffff,0xf6f4f2,0xfafbf9][n%3],1,.81)
   ledge(i,3.04,3,.12,0,.19,0xb0ada4,25)
   ledge(i,.01,3,.2,0,.21,0x84847d,25)
   const post=i+s*1.5
   ledge(post-.02*s,0,.18,3.26,0,.24,0xa7a79e,25)
   if(n%5===3)panel(i,1.53,1.12,.57,.155,29)
   for(const t of [-1,1])line(at(post,3.13,.13),at(post,3.76,.13+t*.28),iron)
   line(at(i-1.5,3.46,.12),at(i+1.5,3.46,.12),iron)
   let prev
   for(let j=0;j<=60;j++){
    const a=j*Math.PI/5
    const pt=at(i-1.5+j/20,3.46+.28*Math.cos(a),.12+.25*Math.sin(a))
    if(prev)line(prev,pt,0x585750)
    prev=pt
   }
  }
  if(side)ledge(0,0,.18,3.26,0,.24,0xaaa79f,25)
 }
 // Beams use the same batch as the wall, with individually shaded faces.
 function girder(a,b,w,d,color){
  const A=new V(...a),B=new V(...b),axis=B.clone().sub(A).normalize()
  const u=new V().crossVectors(axis,Math.abs(axis.z)>.9?new V(0,1,0):new V(0,0,1)).normalize()
  const v=new V().crossVectors(u,axis)
  const ring=o=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>o.clone().addScaledVector(u,x*w/2).addScaledVector(v,y*d/2).toArray())
  const low=ring(A),high=ring(B)
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   quad(low[i],low[j],high[j],high[i],31,color,[.54,1.08,1,.73][i])
  }
  quad(...low,31,color,.65);quad(...high,31,color,1.14)
 }
 const gate=plane(0,-mapHalf,0)
 for(const s of [-1,1]){
  const x=s*1.39
  gate.ledge(s*3,0,.46,3.38,0,.52,0xb8b4a7,56)
  gate.ledge(s*3,3.38,.51,.09,0,.55,cement,25)
  gate.ledge(x,.055,2.77,3.02,.02,.18,0xffffff,58)
  for(const off of [-1.31,0,1.31])gate.ledge(x+off,.055,.1,3.04,.2,.08,0x504b45)
  for(const y of [.065,1.47,2.98])gate.ledge(x,y,2.75,.12,.2,.11,0x494440)
  for(const t of [-1,1])girder(gate.at(x-1.28,1.54-t*1.37,.277),gate.at(x+1.28,1.54+t*1.37,.277),.11,.057,0x65544b)
  gate.ledge(x,1.34,.39,.39,.3,.065,0x754f3f)
  for(const t of [-1,1]){
   gate.panel(x+t*.65,.205,1.13,.3,.317,57,0xbeb7a7)
   for(const y of [.45,2.54])gate.ledge(x+t*1.27,y,.24,.13,.28,.09,0x343431)
   for(const y of [1.42,1.65])gate.panel(x+t*.13,y,.035,.035,.368,31,0xc3b5a2)
  }
 }
 gate.ledge(0,1.5,1.02,.075,.32,.14,0x302f2d)
 gate.ledge(0,1.36,.17,.23,.44,.06,0x745b36)
 gate.panel(-4.52,1.65,1.62,.72,.15,30)
 for(const x of [-9,-3]){
  girder(gate.at(x,3.12,.1),gate.at(x,4.38,.1),.064,.064,iron)
  girder(gate.at(x,4.38,.1),gate.at(x,4.38,.57),.06,.06,iron)
  gate.ledge(x,4.28,.4,.12,.42,.42,0x55585a)
  gate.panel(x,4.29,.34,.065,.85,31,0xede1ba)
 }
 for(const [x,z] of antiTank){
  for(const s of [-1,1])girder([x-s*.74,.055,z-.22],[x+s*.74,1.19,z+.22],.145,.14,0x514339)
  girder([x-.23,.61,z-.83],[x+.23,.61,z+.83],.15,.16,0x5a4b40)
 }
 // A passive tyre strip at the stop line.
 girder([-2.35,.027,-64.59],[2.35,.027,-64.59],.05,.27,0x594d44)
 for(let i=-15;i<=15;i++)girder([i*.145,.045,-64.62],[i*.145,.142,-64.53],.026,.025,iron)
 // Hanging cables between lamp posts.
 function cable(a,b,drop){
  let prev=a
  for(let j=1;j<=12;j++){
   const t=j/12,pt=a.map((e,i)=>e+(b[i]-e)*t)
   pt[1]-=4*t*(1-t)*drop
   line(prev,pt,0x393a37);prev=pt
  }
 }
 for(const s of [-1,1]){
  const poles=placements.filter(o=>o.name==='lamp'&&Math.abs(o.x)<4*gridScale&&o.x*s>0).sort((a,b)=>a.z-b.z)
  for(let i=1;i<poles.length;i++){
   const a=poles[i-1],b=poles[i]
   if(a.z*b.z<0)continue
   cable([a.x,5.17,a.z],[b.x,5.17,b.z],.33+random()*.46)
   if(i%3===0)cable([a.x,5.18,a.z],[-a.x,5.19,a.z],.32)
  }
 }
 // Winter trees at the edges of the open lots.
 function branch(x,y,z,a,r,len,w,level){
  const end=[x+len*Math.cos(a)*r,y+len*Math.sqrt(1-r*r),z+len*Math.sin(a)*r]
  for(const [u,v] of [[w,0],[0,w]]){
   const [X,Y,Z]=end
   quad([x-u,y,z-v],[x+u,y,z+v],[X+.64*u,Y,Z+.64*v],[X-.64*u,Y,Z-.64*v],31,0x47423b)
  }
  if(level)for(let i=0;i<(level===4?5:3);i++)branch(...end,a+i*2.4+random(),.24+random()*.72,len*(.56+random()*.28),w*.48,level-1)
 }
 for(const [x,z] of trees)branch(x,0,z,random()*6,.04,1.94,.084,4)
 function geometry(v,c){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
  return geo
 }
 const geo=geometry(xyz,rgb)
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx)
 const mat=new T.MeshBasicMaterial({map:facadeAtlas(),vertexColors:true,side:T.DoubleSide,alphaTest:.4})
 mat.name='District facade atlas'
 cityRoot.add(new T.Mesh(geo,mat),new T.LineSegments(geometry(wire,wireColor),new T.LineBasicMaterial({vertexColors:true})))
}


// North is at the top of the pavement drawing. Paint larger features once,
// then add fine aggregate and rain-darkened asphalt in a single pass.
function pavementMap(){
 const r=cityRandom(8904),g=cityCanvas(3072),s=1536/mapHalf
 g.translate(1536,1536);g.scale(s,s)
 function box(x,z,w,d,c){g.fillStyle=c;g.fillRect(x-w/2,z-d/2,w,d)}
 function segment(x,z,u,v,c,k){
  g.strokeStyle=c;g.lineWidth=k;g.beginPath();g.moveTo(x,z);g.lineTo(u,v);g.stroke()
 }
 box(0,0,mapHalf*2,mapHalf*2,'#555655')
 const white='#c2c0b0'
 for(const lane of roadCenters)for(const t of [-1,1]){
  for(const [lo,hi] of [[4.5,15],[21,37.5],[46.5,69]]){
   for(let n=lo+.64;n<hi;n+=2.76){
    box(lane,t*n,.092,1.29,white)
    box(t*n,lane,1.29,.092,white)
   }
   for(const j of [-1,1]){
    const v=lane+j*(Math.abs(lane)===42?2.88:1.83)
    segment(v,t*lo,v,t*hi,'#1616111f',.4)
    segment(t*lo,v,t*hi,v,'#1616111e',.34)
   }
  }
 }
 for(const {x,z,w,d,square} of pavements){
  if(square){
   box(x,z,w,d,'#85847e')
   box(x,z,w-3.5,d-3.5,'#62625f')
   for(let j=-3;j<=2;j++)box(x+(j+.5)*2.56,z,.09,6,white)
   box(x,z-3,12.8,.09,white)
   continue
  }
  box(x,z,w+.27,d+.27,'#343433')
  box(x,z,w,d,'#81807b')
  for(let i=-w/2;i<w/2;i+=1.15)box(x+i,z,.039,d,'#494844')
  for(let i=-d/2;i<d/2;i+=1.14)box(x,z+i,w,.035,'#44433f')
  for(const t of [-1,1]){
   box(x+t*(w/2+.35),z,.084,d-.17,white)
   box(x,z+t*(d/2+.35),w-.17,.084,white)
   box(x+t*(w/2-.06),z,.16,d,'#aaa69c')
   box(x,z+t*(d/2-.06),w,.16,'#aaa69c')
   for(let j=1;j<w;j+=1.14)box(x-w/2+j,z+t*(d/2-.07),.04,.17,'#44433c')
   for(let j=1;j<d;j+=1.15)box(x+t*(w/2-.07),z-d/2+j,.18,.04,'#3d403b')
  }
  const u=x-w/2-.12
  box(u,z,.29,.68,'#282824')
  for(let j=-3;j<=3;j++)box(u,z+.088*j,.24,.031,'#93918c')
 }
 for(const {axis,u,from,gap} of sidewalks.crossings){
  const n=Math.floor((gap-.6)/.66)
  for(let i=0;i<n;i++){
   const q=from+gap/2+(i-(n-1)/2)*.66
   if(axis==='x')box(q,u,.33,1.55,'#c9c9bb')
   else box(u,q,1.55,.33,'#c9c9bb')
  }
 }
 box(0,-72,15,6,'#565654')
 for(const side of [-1,1])box(side*2.45,-69.35,.09,10.9,white)
 for(let i=0;i<4;i++)box(0,-73.7+i*2.5,.12,1.24,white)
 box(0,-63.1,8.8,.18,white)
 for(let i=-2;i<=2;i++)for(const s of [-1,1]){
  const x=18*i-.78,z=s*(i===0?1.27:16.15)
  g.fillStyle='#3d3f3f';g.beginPath();g.arc(x,z,.34,0,7);g.fill()
  g.lineWidth=.04;g.strokeStyle='#262826';g.stroke()
  for(let j=-2;j<=2;j++)segment(x-.21,z+j*.079,x+.21,z+j*.079,'#72736e',.028)
 }
 for(const {x,z,w,d} of pavements){
  for(let j=0;j<100;j++){
   const t=r()>.5?1:-1
   const X=j%2?x+t*(w/2+r()**3*.45):x+(r()-.5)*w
   const Z=j%2?z+(r()-.5)*d:z+t*(d/2+r()**3*.45)
   box(X,Z,.02+.085*r(),.024+.054*r(),['#382e1fb3','#b4925077','#271f1a90','#d1ceba6b'][j%4])
  }
 }
 for(let i=0;i<3200;i++){
  let x=(r()*2-1)*mapHalf,z=(r()*2-1)*mapHalf,angle=r()*6.28
  const tint=r()<.55?'#17191869':'#23221d40'
  for(let j=0;j<4+r()*10;j++){
   angle+=(r()-.5)*1.67
   const nextX=x+.27*r()*Math.cos(angle),nextZ=z+.27*r()*Math.sin(angle)
   segment(x,z,nextX,nextZ,tint,.021+r()*.022)
   x=nextX;z=nextZ
  }
 }
 // Baked overcast contact shadows following actual building/prop footprints.
 function shadow(x,z,w,d,blur,alpha){
  g.save();g.shadowColor='rgba(10,11,13,'+alpha+')';g.shadowBlur=blur*s
  g.shadowOffsetX=-160*s
  box(x+160,z,w,d,'black');g.restore()
 }
 for(const {x,z,w,d,far} of blocksCity)if(!far){
  shadow(x,z,w+.95,d+.95,2.55,.78)
  shadow(x,z,w,d,.6,.89)
 }
 for(const {x,z,w,d} of bagRows){
  shadow(x,z,w+.28,d+.28,.5,.81)
  shadow(x,z,w,d,.15,.9)
 }
 for(const [x,z] of antiTank)shadow(x,z,1.43,1.12,.56,.74)
 for(const s of [-1,1]){
  shadow(0,s*mapHalf,mapHalf*2,.7,1.6,.68)
  shadow(s*mapHalf,0,.7,mapHalf*2,1.6,.68)
 }
 for(const [x,z] of trees)shadow(x,z,.49,.49,.36,.89)
 for(const {x,z,name,dx,dz} of placements){
  const large=name.startsWith('car')||name==='barrier'
  const w=large?dx:.36,d=large?dz:.36
  shadow(x,z,w+.28,d+.28,large?.69:.36,.84)
  shadow(x,z,w*.92,d*.93,.22,.92)
 }
 return cityTexture(g.canvas)
}
function streetSurface(){
 const r=cityRandom(647),tile=cityCanvas(512),data=tile.createImageData(512,512)
 const aggregate=cityNoise(512,r,[[64,42],[16,11],[8,21],[2,47],[1,107]])
 const wet=cityNoise(512,r,[[128,190],[64,132],[32,67],[16,42],[4,23],[1,12]])
 const clouds=cityNoise(512,r,[[128,154],[64,92],[32,31],[8,16],[4,9]])
 for(let i=0;i<512*512;i++){
  data.data.set([128+aggregate[i],126+wet[i],128+clouds[i],255],i*4)
 }
 tile.putImageData(data,0,0)
 const detail=cityTexture(tile.canvas,true)
 detail.colorSpace=T.NoColorSpace
 const dome=new T.Mesh(new T.SphereGeometry(1,32,16),new T.ShaderMaterial({
  uniforms:{noiseMap:{value:detail},nightSky:{value:false}},depthWrite:false,side:T.BackSide,
  vertexShader:`varying vec3 dir;
  void main(){ dir=position; vec4 pt=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=pt.xyww; }`,
  fragmentShader:`uniform sampler2D noiseMap;uniform bool nightSky;varying vec3 dir;
  void main(){
   vec3 d=normalize(dir);
   vec2 q=d.xz/(.12+max(0.,d.y));
   float n=texture2D(noiseMap,q*.24).b+.22*texture2D(noiseMap,q*.77).b;
   float horizon=smoothstep(.01,.38,d.y);
   vec3 c=mix(vec3(.56,.59,.63),vec3(.70,.73,.78)+(n-.59)*.36,horizon);
   if(nightSky){
    c=mix(vec3(.029,.054,.101),vec3(.003,.008,.028),smoothstep(.0,.56,d.y));
    c+=vec3(.020,.033,.055)*smoothstep(.51,.83,n)*horizon;
    float moon=distance(d,normalize(vec3(.28,.48,-1.)));
    c+=vec3(.47,.62,.82)*(.23*exp(-moon*12.)+1.-smoothstep(.034,.038,moon));
   }
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`
 }))
 dome.name='City sky';dome.frustumCulled=false;dome.renderOrder=-2;cityRoot.add(dome)
 const mat=new T.MeshBasicMaterial({map:pavementMap()})
 mat.onBeforeCompile=shader=>{
  shader.uniforms.grit={value:detail}
  shader.fragmentShader='uniform sampler2D grit;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 xy=vMapUv;
    vec3 grain=texture2D(grit,xy*24.).rgb;
    vec3 rough=texture2D(grit,xy*5.85).rgb;
    float basin=rough.g+.11*grain.g+.24*texture2D(grit,xy*1.75).b;
    float water=smoothstep(.805,.855,basin);
    float albedo=diffuseColor.g;
    float marks=smoothstep(.225,.37,albedo);
    float wear=smoothstep(.31,.71,rough.r+.37*(grain.r-.52));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.091,.095,.098),marks*wear*.60);
    diffuseColor.rgb*=max(.33,.98+(grain.r-.5)*1.48+(rough.b-.5)*.37);
    diffuseColor.rgb*=1.-.22*water;
   `)
 }
 const floor=new T.Mesh(new T.PlaneGeometry(mapHalf*2,mapHalf*2),mat)
 floor.rotation.x=-Math.PI/2;floor.position.y=-.004;cityRoot.add(floor)
 const beyond=new T.Mesh(new T.PlaneGeometry(200,200),new T.MeshBasicMaterial({color:0x505255}))
 beyond.rotation.x=-Math.PI/2;beyond.position.y=-.08;cityRoot.add(beyond)
}


// Local coordinates relative to the park lot. The south and east-west paths
// stay open, with room for the entire party on the approach from the south.
const parkSeats=[[-3.65,4.1,1],[3.65,4.1,-1],[-4.6,-5.45,0],[4.6,-5.45,0],[-9.25,-2.35,1],[9.25,2.6,-1]]
const parkTrees=[[-9,-6.4],[-7.9,2.7],[-6.7,6.65],[6.9,6.65],[9.2,-.2],[9.45,-6.5],[-2.6,-6.85],[2.6,-6.85]]
const parkLamps=[[-5.42,4.35],[5.42,4.35],[-7,-4.95],[6.65,-5.6]]
function planPark(){
 function block(x,z,w,d,h,kind=null){
  obstruction(PARK.x+x,h/2,PARK.z+z,w,h,d,true,kind)
 }
 block(0,-2.24,4,3.52,.42,'plinth')
 block(0,-2.24,1.52,1.42,3.4)
 block(-4.25,-.42,2.32,2.32,1.85)
 block(4.35,-.1,3.3,1.67,2.38)
 block(7.77,-2.53,.94,3.68,1.86)
 for(const [x,z,r] of parkSeats)block(x,z,r?.63:2.1,r?2.1:.63,.88,'bench')
 for(const [x,z] of parkTrees){
  block(x,z,.21,.21,2.5)
  if(z!==-6.85)trees.push([x+PARK.x,z+PARK.z])
 }
 for(const [x,z] of parkLamps)block(x,z,.19,.19,3.96)
 // Screen the path from the southern checkpoint, leaving a 3.4m entrance.
 for(const s of [-1,1]){
  block(s*5.8,7.86,8.2,.28,1.96)
  block(s*5.8,-7.92,8.2,.16,1.22,'parkRail')
 }
}

function parkGround(){
 const n=1024,c=cityCanvas(n),r=cityRandom(483)
 const noise=cityNoise(n,r,[[128,22],[32,26],[8,20],[4,21],[2,27],[1,45]])
 c.scale(n/22.5,n/16.5);c.translate(11.25,8.25)
 function stroke(pts,col,w){
  c.beginPath();for(const p of pts)c.lineTo(...p)
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 function shadow(x,z,w,d,a){
  c.save();c.translate(x,z);c.scale(w,d)
  const g=c.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,'rgba(15,11,7,'+a+')');g.addColorStop(1,'rgba(18,15,13,0)')
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 c.fillStyle='#746c55';c.fillRect(-12,-9,24,18)
 for(let i=0;i<23000;i++){
  const x=r()*22-11,z=r()*16-8
  c.fillStyle=['#46432e44','#81786766','#33291751','#9d846944','#3d472b55'][i%5]
  c.fillRect(x,z,r()*.25,r()*.12)
 }
 for(const [x,z] of [[4.35,-.1],[-4.25,-.42],[7.77,-2.53]]){
  shadow(x,z,2.95,2.8,.33)
  for(let i=0;i<600;i++){
   c.fillStyle='#967a6544'
   c.fillRect(x+(r()+r()-1)*2.1,z+(r()+r()-1)*2.3,.22*r(),.28*r())
  }
 }
 // Precast slabs. Clip the same pattern to all intersecting paths.
 c.save();c.beginPath()
 for(const [x,z,w,d] of [[0,0,2.5,17],[0,1.58,23,1.37],[0,-2.24,6.0,5.5],[0,4.25,7.9,1.4],
  [0,-4.55,12,1.54],[0,7.85,23,1],[0,-7.85,23,1],[-10.85,0,1,17],[10.85,0,1,17]])
  c.rect(x-w/2,z-d/2,w,d)
 c.clip()
 c.fillStyle='#554f44';c.fillRect(-12,-9,24,18)
 for(let i=-9;i<=8;i++)for(let j=-10;j<=10;j++){
  const x=i*1.25,z=j*.84
  c.fillStyle=['#939087','#989487','#89877d','#8b877f','#8e8c84'][Math.floor(r()*5)]
  c.fillRect(x+.013,z+.012,1.222,.814)
  stroke([[x+.02,z+.8],[x+.02,z+.02],[x+1.22,z+.02]],'#d2cebe96',.018)
  if(r()<.42){
   const path=[[x+.12+r()*.9,z]]
   for(let k=1;k<=10;k++)path.push([path[k-1][0]+(r()-.54)*.28,z+k*.084])
   stroke(path,'#403d37a0',.016)
  }
 }
 c.restore()
 for(let i=0;i<7200;i++){
  const x=r()*22-11,z=r()*16-8
  if(Math.abs(x)<1.16&&r()<.9)continue
  c.fillStyle=['#34291dbc','#ae8857a0','#c1ae86a0','#60503d9b'][i%4]
  c.fillRect(x,z,.017+r()*.065,.02+r()*.034)
 }
 shadow(0,-2.24,3.55,2.98,.87)
 for(const s of [-1,1])shadow(s*5.8,7.86,5.4,.68,.65)
 for(const s of [-1,1]){
  shadow(s*5.8,-7.92,5.4,.45,.63)
  shadow(s*2.6,-6.85,1.82,1.4,.61)
 }
 c.fillStyle='#32292265';c.fillRect(-2.06,-4.05,4.12,3.62)
 for(const [x,z] of [...parkTrees,...parkLamps])shadow(x,z,1.13,.85,.66)
 for(const [x,z,t] of parkSeats)shadow(x,z,t?.68:1.55,t?1.55:.68,.74)
 shadow(7.77,-2.53,1.14,2.35,.78)
 shadow(-4.25,-.42,1.62,1.59,.65)
 for(const x of [3.58,5.12])shadow(x,0,.85,1,.46)
 const pixels=c.getImageData(0,0,n,n)
 for(let i=0;i<noise.length;i++)for(let k=0;k<3;k++)pixels.data[4*i+k]+=noise[i]
 c.putImageData(pixels,0,0)
 const floor=new T.Mesh(new T.PlaneGeometry(22.5,16.5),new T.MeshBasicMaterial({map:cityTexture(c.canvas)}))
 floor.position.set(PARK.x,.016,PARK.z);floor.rotation.x=-Math.PI/2
 cityRoot.add(floor)
}

function buildPark(){
 parkGround()
 // One static mesh for all the solid structures, including the bronze figure.
 const pos=[],colors=[],r=cityRandom(2354),p=new V(),upAxis=new V(0,1,0)
 const cube=new T.BoxGeometry(),pipe=new T.CylinderGeometry(1,1,1,7),orb=new T.SphereGeometry(1,10,7)
 const matrix=new T.Matrix4(),q=new T.Quaternion()
 function shape(g,center,size,col,rot){
  const rgb=new T.Color(col),v=g.attributes.position,idx=g.index
  matrix.compose(new V(...center),rot||new T.Quaternion(),new V(...size))
  for(let i=0;i<idx.count;i++){
   p.fromBufferAttribute(v,idx.getX(i)).applyMatrix4(matrix)
   pos.push(p.x,p.y,p.z)
   const k=(.90+.16*r())*Math.min(1,.63+p.y*.95)
   colors.push(rgb.r*k,rgb.g*k,rgb.b*k)
  }
 }
 function box(x,y,z,w,h,d,col,angle=0,yaw=0){
  shape(cube,[x,y,z],[w,h,d],col,q.setFromEuler(new T.Euler(angle,yaw,0,'YXZ')))
 }
 function rod(a,b,rad,col){
  const v=new V(...b).sub(new V(...a)),length=v.length()
  shape(pipe,a.map((x,i)=>(x+b[i])/2),[rad,length,rad],col,q.setFromUnitVectors(upAxis,v.normalize()))
 }
 function ball(x,y,z,w,h,d,col){shape(orb,[x,y,z],[w,h,d],col)}
 const rust=0x795347,blue=0x47656a,iron=0x424543,steel=0x93928c,stone=0x928d80
 // Two concrete steps below the imported monument's own plinth.
 for(let i=0;i<2;i++){
  box(0,.08+i*.14,-2.24,4-i*.43,.14,3.52-i*.43,stone)
  box(0,.145+i*.14,-2.24,4-i*.43,.036,3.52-i*.43,0xaba89a)
 }
 for(const [x,k] of parkLamps){
  rod([x,0,k],[x,.51,k],.148,iron);rod([x,.43,k],[x,3.87,k],.066,0x555955)
  rod([x,3.69,k],[x,4.03,k],.197,0xc6bfaa)
  rod([x,4.03,k],[x,4.11,k],.248,iron);rod([x,4.1,k],[x,4.23,k],.089,iron)
 }
 // Two-seat swing frame with four suspension chains.
 for(const s of [-1,1]){
  for(const t of [-1,1]){
   rod([4.35+s*1.61,0,-.1+t*.85],[4.35+s*1.52,2.43,-.1],.062,rust)
   const x=4.35+s*.77+t*.276
   rod([x,.49,-.046],[x,2.38,-.1],.016,iron)
   rod([x-.035,2.37,-.1],[x+.035,2.37,-.1],.096,steel)
  }
  box(4.35+s*.77,.48,-.04,.616,.063,.305,0x493c30)
  rod([4.35+s*1.574,.87,-.633],[4.35+s*1.574,.87,.433],.033,blue)
 }
 rod([2.68,2.37,-.1],[6.02,2.37,-.1],.074,rust)
 // Climbing cage.
 const hoop=(i,y,d=1.15)=>[-4.25+d*Math.sin(i*Math.PI/8),y,-.42+d*Math.cos(i*Math.PI/8)]
 for(let i=0;i<16;i++){
  for(const [y,d] of [[.32,1.15],[.67,1.15],[1.02,1.15],[1.37,1.15],[1.69,.83],[1.88,.39]])
   rod(hoop(i,y,d),hoop(i+1,y,d),.025,rust)
  if(i%2)continue
  const a=[hoop(i,0),hoop(i,1.37),hoop(i,1.69,.83),hoop(i,1.88,.39),hoop(i,1.88,0)]
  for(let j=1;j<a.length;j++)rod(a[j-1],a[j],.03,i%4?blue:rust)
 }
 // Segmented slide with a rounded runout.
 const ramp=[[0,-4.3],[1.55,-3.68],[1.55,-3.28],[1.47,-3.02],[.37,-1.37],[.236,-1.05],[.21,-.69]]
 for(let i=2;i<ramp.length;i++){
  const [y,k]=ramp[i-1],[Y,K]=ramp[i]
  box(7.77,(y+Y)/2,(k+K)/2,.82,.066,Math.hypot(y-Y,K-k)+.018,steel,Math.atan2(y-Y,K-k))
  for(const s of [-1,1])rod([7.77+s*.413,y+.075,k],[7.77+s*.413,Y+.075,K],.067,0x6e7476)
 }
 for(const s of [-1,1]){
  const x=7.77+s*.392
  rod([x,0,-4.3],[x,2.07,-3.48],.046,rust)
  rod([x,2.07,-3.48],[x,1.61,-3.03],.045,rust)
  rod([x,0,-3.24],[x,1.55,-3.24],.046,blue)
  rod([x,0,-1.05],[x,.245,-1.05],.051,iron)
 }
 for(let i=1;i<=5;i++)box(7.77,.29*i,-4.3+.114*i,.79,.057,.147,blue)
 // Open central path, with aged railings and two evergreens behind the monument.
 for(const s of [-1,1]){
  const x=s*5.8
  box(x,.13,-7.92,8.2,.26,.16,stone)
  for(const y of [.34,1.16])box(x,y,-7.92,8.2,.06,.06,iron)
  for(let i=-20;i<=20;i++){
   const w=i%10?.026:.084
   box(x+i*.204,.75,-7.92,w,1,w,iron)
  }
  box(s*2.6,2,-6.85,.17,4,.17,0x514438)
  for(let i=0;i<12;i++){
   const y=1.05+i*.34,radius=(1.15-.077*i)*(s<0?1:.87)
   for(let j=0;j<9;j++){
    const a=j*Math.PI*2/9+i*1.91
    const length=radius*(.72+r()*.4)
    shape(cube,[s*2.6+Math.sin(a)*length*.49,y,-6.85+Math.cos(a)*length*.49],
     [length*.41,.19,length],r()<.45?0x39463b:0x465247,q.setFromEuler(new T.Euler(.52+r()*.19,a,r()-.5,'YXZ')))
   }
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.computeVertexNormals()
 const mesh=new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true}))
 mesh.name='Memorial Park';mesh.position.set(PARK.x,0,PARK.z);cityRoot.add(mesh)
}

// Local +Z is the street elevation. Shared footprints control both occlusion
// and the apron shadows; doors, shutters and windows are sealed façades.
function facilityFootprint(lab){
 const base=lab?[[0,-2.5,17,7.2,11],[-3.8,5.5,8.4,4.25,5],[0,-2.5,9,10.3,8],
 [7.65,5.2,1.85,2.65,2.4],[4.9,8.35,10,2.15,.28],[-9,8.35,2,2.15,.28]]:
 [[0,-1.2,14,7.7,13],[.55,6.1,3.7,.26,1.6],[-7.86,.75,1.8,2.4,3.2],[7.72,-3,1.55,1.85,3.4]]
 return base
}
function securityFence(lab){
 const d=lab?8.35:5.1
 // Leave a rear service entrance to the fenced yard for pathfinding.
 const back=lab?[[-5.75,-10,8.5,.08],[5.75,-10,8.5,.08]]:[[0,-10,20,.08]]
 return [...back,...[-10,10].map(x=>[x,(d-10)/2,.08,10+d])]
}
function planFacilities(){
 for(const site of [CLINIC,LAB]){
  const lab=site===LAB
  for(const [x,z,w,h,d] of facilityFootprint(lab))obstruction(site.x+x,h/2,site.z+z,w,h,d)
  for(const [x,z,w,d] of securityFence(lab))obstruction(site.x+x,1.14,site.z+z,w,2.28,d)
 }
}
function worksAtlas(){
 const g=cityCanvas(1024),r=cityRandom(783)
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function type(text,y,size,color='#282926',w=225){
  g.textAlign='center';g.font='900 '+size+'px Arial,sans-serif';g.fillStyle=color;g.fillText(text,128,y,w)
 }
 function grad(y,h,start,end){
  const a=g.createLinearGradient(0,y,0,y+h);a.addColorStop(0,start);a.addColorStop(1,end);return a
 }
 for(let i=0;i<16;i++){
  g.save();g.translate(i%4*256,(i>>2)*256)
  g.beginPath();g.rect(0,0,256,256);g.clip()
  rect(0,0,256,256,'#ebe8dc')
  if(i===0){
   rect(0,0,256,256,'#fafafa')
  }else if(i===1||i===2){
   rect(0,0,256,256,grad(0,256,'#f8f6ed',i===2?'#918f86':'#dad8cf'))
   rect(0,0,256,37,grad(0,37,'#211e1b83','#413e3700'))
   rect(0,0,2,256,'#45403b70');rect(2,0,2,256,'#ffffff7a')
   for(let j=0;j<62;j++){
    const h=r()**3*220+8
    rect(r()*256,0,1+r()**3*13,h,grad(0,h,'#4d39202c','#40362a00'))
   }
   for(const x of [11,245])for(const y of [15,240]){
    rect(x,y,3,3,'#33363994');rect(x,y+3,3,1,'#ffffff66')
   }
  }else if(i===3||i===4){
   rect(0,0,256,256,'#413f38');rect(4,6,248,241,'#918f82')
   for(let j=0;j<3;j++){
    const x=j*81+9
    rect(x,12,77,227,grad(12,227,i===3?'#62737b':'#282b2d','#151e24'))
    rect(x,12,2,227,'#202527');rect(x-3,10,2,229,'#dfddd5')
    rect(x,13,77,43,grad(13,43,'#111415a0','#11121200'))
    if(i===3)rect(x+2,15,74,24+j*15,'#babeba3a')
   }
   if(i===4){for(let j=0;j<20;j++)rect(10+j*12,4,3,248,'#57564f');rect(6,112,244,9,'#514e47')}
   rect(2,246,252,6,'#e3e0d3')
  }else if(i===5){
   rect(0,0,256,256,'#46463f')
   for(let j=0;j<31;j++)rect(5,6+j*8,246,7,grad(6+j*8,7,'#a5a595','#757567'))
   for(let x=0;x<3;x++){rect(28+73*x,106,56,28,'#353736');rect(31+73*x,110,50,18,'#495357')}
  }else if(i===6){
   rect(0,0,256,256,'#434541')
   for(let j=0;j<2;j++){
    const dx=j*123+7
    rect(dx,6,118,246,'#737871');rect(dx+6,16,105,111,'#252d32')
    rect(dx+9,18,99,105,grad(18,105,'#45555e','#24292a'))
    rect(dx+(j?7:105),135,5,30,'#d0cabc')
    rect(dx+4,220,108,26,'#616661')
   }
  }else if(i===7){
   rect(0,0,256,256,'#242622');rect(7,7,242,242,'#656761')
   rect(13,13,230,230,'#363e3e')
   g.save();g.translate(128,128);g.rotate(Math.PI/4)
   for(let j=0;j<2;j++){rect(-9,-151,18,302,'#535a5a');rect(-8,-151,2,302,'#797b76');g.rotate(Math.PI/2)}
   g.restore();rect(124,0,8,256,'#181c1d')
  }else if(i===8||i===9||i===10||i===11){
   rect(0,0,256,256,'#453c31');rect(3,6,250,244,'#dcd5bf')
   if(i===8){rect(97,35,62,186,'#a82a24');rect(35,97,186,62,'#a82a24')}
   if(i===9){type('CLINIC',150,143);type('MEDICAL STATION',216,52)}
   if(i===10){type('RESEARCH',112,82);type('FACILITY   07',184,72);type('RESTRICTED   ACCESS',227,30,'#872d26')}
   if(i===11){rect(5,8,246,240,'#90302a');type('AMBULANCE',111,91,'#fff7de');type('ENTRANCE',210,87,'#fff7de')}
  }else if(i===12){
   rect(0,0,256,256,'#343633')
   for(let j=0;j<22;j++)rect(4,6+j*11,248,5,'#676b62')
   for(let x=0;x<4;x++)rect(2+x*83,0,4,256,'#88887d')
  }else if(i===13){
   rect(0,0,256,256,'#262522')
   for(let j=-1;j<=5;j++){
    g.beginPath();g.moveTo(53*j,256);g.lineTo(53*j+26,256);g.lineTo(53*j+72,0);g.lineTo(53*j+46,0);g.fillStyle='#e2b73b';g.fill()
   }
  }else if(i===14){
   g.clearRect(0,0,256,256);g.strokeStyle='#545651';g.lineWidth=3
   for(let j=-8;j<=8;j++)for(const s of [1,-1]){
    g.beginPath();g.moveTo(j*32,0);g.lineTo(j*32+256*s,256);g.stroke()
   }
  }else{
   rect(0,0,256,256,'#676660');rect(5,5,246,246,'#a5a497')
   g.fillStyle='#252723';g.beginPath();g.arc(128,128,106,0,7);g.fill()
   for(let j=0;j<40;j++)rect(6,8+6*j,244,2,'#c2c3b8')
  }
  g.restore()
 }
 const img=g.getImageData(0,0,1024,1024),pixels=img.data
 const noise=cityNoise(1024,r,[[64,13],[16,19],[4,19],[1,28]])
 for(let i=0;i<noise.length;i++)for(let j=0;j<3;j++)pixels[4*i+j]+=noise[i]*(i<256*1024&&i%1024<256?.48:1)
 g.putImageData(img,0,0)
 return cityTexture(g.canvas)
}
function buildFacilities(){
 const mat=new T.MeshLambertMaterial({vertexColors:true,map:worksAtlas(),alphaTest:.24,side:T.DoubleSide})
 const cube=new T.BoxGeometry(),face=new T.PlaneGeometry(),cylinder=new T.CylinderGeometry(.5,.5,1,12)
 const dish=new T.SphereGeometry(1,14,6,0,2*Math.PI,Math.PI/2,Math.PI/2)
 const metal=0x575855,iron=0x373934,rust=0x785b49,cement=0xc6c5be
 for(const site of [CLINIC,LAB]){
  const lab=site===LAB,wall=lab?0xb1b0a7:0xd4d2c6
  const xyz=[],uv=[],rgb=[],idx=[],v=new V(),m=new T.Matrix4(),col=new T.Color()
  function add(geo,x,y,z,w,h,d,c,t=0,rot=0){
   if(typeof rot==='number')m.makeRotationY(rot)
   else m.makeRotationFromQuaternion(rot)
   m.scale(new V(w,h,d));m.setPosition(x,y,z)
   col.set(c)
   const base=xyz.length/3,{position:p,uv:q}=geo.attributes
   for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i).applyMatrix4(m)
    xyz.push(v.x,v.y,v.z);rgb.push(col.r,col.g,col.b)
    uv.push(((t%4)*256+3+q.getX(i)*250)/1024,1-((t>>2)*256+253-q.getY(i)*250)/1024)
   }
   for(const j of geo.index.array)idx.push(base+j)
  }
  const box=(x,y,z,w,h,d,c=metal,t=0)=>add(cube,x,y,z,w,h,d,c,t)
  const panel=(x,y,z,w,h,t,a=0,c=0xffffff)=>add(face,x,y,z,w,h,1,c,t,a)
  const drum=(x,y,z,w,h,c)=>add(cylinder,x,y,z,w,h,w,c)
  function rod(a,b,w,c=metal){
   const delta=new V(...b).sub(new V(...a)),mid=new V(...a).lerp(new V(...b),.5)
   add(cube,mid.x,mid.y,mid.z,w,delta.length(),w,c,0,new T.Quaternion().setFromUnitVectors(new V(0,1,0),delta.normalize()))
  }
  // Contact shading on the yard, including streaks at floor slab seams.
  const ground=cityCanvas(512),r=cityRandom(lab?813:918)
  ground.fillStyle='#827f77';ground.fillRect(0,0,512,512)
  for(let i=0;i<16;i++)for(let k=0;k<16;k++){
   ground.fillStyle='rgba(32,29,22,'+(r()*.1+.05)+')';ground.fillRect(i*32,k*32,31,31)
  }
  for(let j=0;j<42000;j++){
   ground.fillStyle=r()<.5?'#dad9d022':'#28282832';ground.fillRect(r()*512,r()*512,1+r()*2,2)
  }
  ground.translate(256,256);ground.scale(23,23)
  for(const [x,z,w,h,d] of facilityFootprint(lab)){
   ground.fillStyle='#211f1a88';ground.shadowBlur=20;ground.shadowColor='#161717';ground.fillRect(x-w/2,z-d/2,w,d)
   ground.shadowBlur=0;ground.fillStyle='#15151414'
   for(let i=0;i<6;i++)ground.fillRect(x-w/2+i*.18,z-d/2-i*.1,w,d)
  }
  const slab=new T.Mesh(new T.PlaneGeometry(22.26,22.26),new T.MeshBasicMaterial({map:cityTexture(ground.canvas)}))
  slab.rotation.x=-Math.PI/2;slab.position.set(site.x,.016,site.z);cityRoot.add(slab)
  for(const [x,z,w,d] of securityFence(lab)){
   const side=w<d,n=Math.ceil((side?d:w)/2.6)
   for(let i=0;i<=n;i++){
    const u=(i/n-.5),a=x+(side?0:w*u),b=z+(side?d*u:0)
    box(a,1.14,b,.08,2.28,.08)
    const dx=side?Math.sign(x)*.26:0,dz=side?0:-.26
    rod([a,2.24,b],[a+dx,2.58,b+dz],.06)
    if(i<n)panel(a+(side?0:w/n/2),1.2,b+(side?d/n/2:0),Math.max(w,d)/n,2.1,14,side?1.57:0)
   }
   box(x,.1,z,w+.14,.2,d+.14,cement,2)
   box(x,2.25,z,w,.055,d)
   box(x+(side?Math.sign(x)*.24:0),2.55,z-(side?0:.24),side?.022:w,.022,side?d:.022,iron)
  }
  function block(x,z,w,h,d,floors){
   box(x,h/2,z,w,h,d,wall,1)
   box(x,h-.18,z,w+.32,.46,d+.32,cement,2)
   box(x,h-.43,z,w+.11,.065,d+.11,metal)
   for(let side=0;side<4;side++){
    const a=side*Math.PI/2,l=side%2?d:w,n=Math.ceil(l/4)
    for(let k=0;k<floors;k++)for(let j=0;j<n;j++){
     const u=(j+.5-n/2)*l/n,b=(side%2?w:d)/2
     function tile(y,s,t,tex,push,c=0xffffff){
      panel(x+Math.sin(a)*(b+push)+Math.cos(a)*u,y,z+Math.cos(a)*(b+push)-Math.sin(a)*u,s,t,tex,a,c)
     }
     const y=h*(k+.5)/floors
     tile(y,l/n,h/floors,k===0?2:1,.012,wall)
     if(k===0&&(!side||lab))continue
     const wh=lab?.74:1.75
     tile(y-.09,l/n*.77,wh+.22,0,.028,0x645e51)
     tile(y,l/n*.73,wh,lab||k===0?4:3,.04)
     add(cube,x+Math.sin(a)*(b+.08)+Math.cos(a)*u,y-wh*.5,z+Math.cos(a)*(b+.08)-Math.sin(a)*u,l/n*.78,.095,.19,cement,0,a)
    }
   }
  }
  function hvac(x,y,z,w){
   box(x,y+.57,z,w,1.14,1.25,0x999989,2)
   panel(x,y+.58,z+.633,w*.91,.95,12)
   box(x,y+1.17,z,.96,.08,.96,0xaaaaa3,15)
   for(const s of [-1,1])box(x+s*w*.44,y+.57,z,.075,1.16,1.31)
  }
  function tank(x,y,z,w,h){
   drum(x,y+h/2,z,w,h,0x888981)
   for(const dy of [.06,h/2,h-.06])drum(x,y+dy,z,w+.08,.09,metal)
   drum(x,y+h+.06,z,w*.46,.1,iron)
  }
  function ladder(x,z,start,height){
   for(const u of [-.35,.35])box(x+u,start+height/2,z,.046,height,.046,iron)
   for(let i=.3;i<height;i+=.36)box(x,start+i,z,.74,.04,.04)
  }
  function sign(x,y,z,w,h,t){
   box(x,y,z,w+.12,h+.11,.14,iron);panel(x,y,z+.075,w,h,t)
  }
  if(!lab){
   block(0,-1.2,14,7.7,13,2)
   box(0,3.75,-1.2,14.22,.24,13.22,cement,2)
   box(0,.26,-1.2,14.1,.52,13.1,0x706f67,2)
   box(-4.45,1.62,5.41,3.91,3.24,.19,iron)
   panel(-4.45,1.55,5.52,3.63,3.1,5)
   box(-4.45,3.21,5.55,4,.35,.52,cement,2)
   sign(-1.94,1.61,5.46,.86,.52,11)
   panel(.55,1.64,5.4,2.58,2.84,6)
   panel(4.71,1.98,5.4,3.18,1.7,4)
   box(.55,.13,6.1,3.7,.26,1.6,cement,2)
   box(.55,3.21,6.26,4.24,.22,2.37,cement,2)
   box(.55,3.09,6.26,4.04,.08,2.24,metal)
   for(const s of [-1,1]){
    box(.55+s*1.69,1.63,6.84,.114,3.06,.114)
    drum(-4.45+s*2,.44,5.8,.17,.88,0xb79549)
    box(6.76*s,3.62,5.45,.1,7.24,.11,rust)
    box(6.7*s,3.38,5.7,.24,.21,.56,cement)
    box(6.7*s,3.38,6,.18,.17,.09,iron)
    tank(-7.88,.02,.75+s*.62,.76,2)
    hvac(7.72,.02,-3+s*.8,1.36)
    for(const dx of [-.72,.72])box((s<0?-.12:4)+dx,8,5,.09,1.2,.09)
   }
   sign(-.12,8.95,5,2.17,2.07,8)
   sign(4,8.95,5,4.95,2.07,9)
   box(1,8.9,-3,4,2.5,3.8,wall,1);box(1,10.19,-3,4.23,.21,4.03,cement)
   panel(1.5,8.88,-1.08,1.17,2.14,6);ladder(-.54,-.93,7.8,3.04)
   tank(-3.22,7.75,-1.3,1.62,1.98);hvac(-4.8,7.8,1.88,2.17)
   box(1,11,-3,.06,2.4,.06)
   for(let j=0;j<3;j++)box(1,11.4+j*.27,-3,1.6-j*.3,.04,.04)
  }else{
   block(0,-2.5,17,7.2,11,2)
   box(0,8.75,-2.5,9,3.1,8,wall,2)
   box(0,10.24,-2.5,9.35,.42,8.36,cement,1)
   box(0,9.91,-2.5,9.18,.12,8.18,metal)
   for(const s of [-1,1]){
    for(const x of [-8.4,-4.25,0,4.25,8.4]){
     box(x,3.42,-2.5+5.51*s,.48,6.84,.44,wall,2)
     box(x,.5,-2.5+5.51*s,.69,1,.72,wall,2)
    }
    for(const z of [-7.89,-4.33,-.67,2.89])box(s*8.52,3.42,z,.49,6.84,.5,wall,2)
    box(8.31*s,8.08,-2.5,.052,.052,10.87)
    box(8.31*s,7.72,-2.5,.04,.04,10.87)
    for(let z=-7.8;z<=3;z+=1.79)box(8.31*s,7.65,z,.06,1,.06)
    hvac(s*6.3,7.25,-4.7,2.5);hvac(s*6.3,7.25,-.8,2.5)
    tank(7.56,.02,5.2+s*.56,1.02,2.46)
    tank(-3.28,10.42,-3.77+s*1.24,.82,3.01)
    drum(-3.28,13.45,-3.77+s*1.24,.72,.04,iron)
    // The pair of roof trunks bend down the front wall into the plant.
    const x=.32+s*.86
    box(x,11,-2.4,1.24,1.21,7.54,0x686b6b,2)
    box(x,10.25,1.95,1.24,1.4,1.16,0x646867,2)
    add(cube,x,11,1.49,1.24,1.12,1.29,0x777977,1,new T.Quaternion().setFromAxisAngle(new V(1,0,0),.785))
    for(const z of [-5.95,-4.19,-2.43,-.67,1.09])box(x,11,z,1.31,1.28,.08,iron)
    if(s>0)for(const a of [.16,.66]){
     const px=2.36+a
     drum(px,8.69,1.89,.25,2.96,rust)
     for(let y=7.56;y<10;y+=.91)drum(px,y,1.89,.31,.08,iron)
     box(-8.77,2.32,-1+a,.19,4.64,.21,rust)
     box(-8.77,4.57,-1.9+a,.19,.21,1.86,rust)
    }
   }
   for(const x of [-6.1,-1.9,2,6.04])panel(x,5.4,3.062,3.15,.77,4)
   panel(2.19,1.62,3.072,3.02,3.24,5);panel(5.97,1.52,3.072,2.7,3.04,12)
   ladder(3.94,1.69,7.23,3.78)
   // Secure, sealed annex.
   block(-3.8,5.5,8.4,4.25,5,1)
   hvac(-5.91,4.29,5.4,1.63)
   box(-4.89,1.77,8.17,3.72,3.46,.31,metal,2)
   panel(-4.89,1.53,8.36,3.21,3.06,7)
   panel(-4.89,3.15,8.36,3.31,.17,13)
   for(const s of [-1,1]){
    box(-3.8+s*4.04,1.97,8.12,.48,3.94,.6,cement,2)
    drum(-4.89+s*1.84,.55,8.71,.17,1.1,0xb19743)
    drum(-4.89+s*1.84,.86,8.71,.176,.12,iron)
    box(-4.89+s*1.7,1.48,8.36,.14,2.96,.08,iron)
    box(-2+s*1.25,3.77,8.21,.14,.16,.14,rust)
   }
   for(const y of [3.47,3.7])box(-2.01,y,8.28,3.61,.086,.12,rust)
   box(-4.89,3.61,8.36,1.46,.13,.2,0xffde94)
   box(-2.06,1.94,8.2,2.08,1.34,.16,metal)
   sign(-2.06,1.94,8.29,1.88,1.18,10)
   sign(-4.5,5.44,3.32,4.74,1.63,10)
   for(const x of [-9,.86,6.65,8.31]){
    const w=x===-9?2:x===.86?1.29:x===6.65?.45:3.41
    box(x,1.08,8.35,w,2.16,.39,wall,2);box(x,.22,8.35,w,.44,.72,cement,2)
   }
   for(const x of [1.59,6.39]){
    box(x,1.29,8.35,.54,2.58,.63,wall,2)
    drum(x,2.72,8.35,.21,.3,0xc64429)
   }
   for(let i=0;i<21;i++)box(1.98+.2*i,1.13,8.35,.065,2.26,.1,iron)
   for(const y of [.17,1.17,2.06])box(4,y,8.35,4.69,.115,.14,metal)
   panel(8.22,1.15,8.56,2.35,.92,13)
   // Satellite dish and triangulated mast.
   drum(3.32,10.97,-1.6,.2,1.37,metal)
   const aim=new V(.56,.61,.56).normalize()
   add(dish,3.32,11.71,-1.6,1.08,.36,1.08,0xcccac1,0,new T.Quaternion().setFromUnitVectors(new V(0,1,0),aim))
   rod([3.32,11.41,-1.6],[3.94,12.36,-.98],.07)
   for(let i=0;i<3;i++){
    const mount=(i,t)=>{
     const a=i*2*Math.PI/3,r=.48-t*.32
     return [2.86+Math.sin(a)*r,10.4+4.29*t,-5.42+Math.cos(a)*r]
    }
    rod(mount(i,0),mount(i,1),.075)
    for(let j=0;j<5;j++){
     rod(mount(i,j/5),mount(i+1,(j+1)/5),.036)
     rod(mount(i,j/5),mount(i+1,j/5),.044)
    }
    rod(mount(i,1),mount(i,1.18),.05)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geo.setIndex(idx);geo.computeVertexNormals()
  const building=new T.Mesh(geo,mat)
  building.name=lab?'Research Facility 07':'Medical Station'
  building.position.set(site.x,0,site.z)
  cityRoot.add(building)
 }
}

// One sealed concrete checkpoint. Local origin sits below the front door.
// The sidewalk is a shallow cosmetic curb; it does not block patrol lanes.
function planCheckpoint(){
 // Continue the avenue through the mist. The new lots are scenery only.
 const backdrop=blocksCity.find(b=>b.far&&b.x===0&&b.z<0)
 if(backdrop)backdrop.z=-mapHalf-115
 const layout=cityRandom(653)
 for(const s of [-1,1]){
  const corner=blocksCity.find(b=>b.far&&b.x===s*6.65&&b.z<0)
  if(corner)corner.x=s*7.47
  for(let near=9.15;near<112;){
   const d=6+Math.floor(layout()*5),h=7+Math.floor(layout()*6)*2.78
   blocksCity.push({x:s*(8.3+layout()*.85),z:-mapHalf-near-d*.5,w:8,d,h,far:true})
   near+=d+.12
  }
 }
 obstruction(5.75,2.2,-72.35,5,4.4,5.1)
 obstruction(9.37,1.44,-72.075,2.14,2.88,5.45)
 for(const x of [6.6,7.9,9.2])obstruction(x,.46,-68.96,.25,.92,.25,true,'bollard')
}
const finalGateHinges=[]
function setFinalGate(u){
 const angle=Math.max(0,Math.min(1,u))*Math.PI*.5
 for(const hinge of finalGateHinges)hinge.rotation.y=-Math.sign(hinge.position.x)*angle
}
function hingeCheckpointDoors(){
 // buildFacades batches independent quads into one atlas. Split only their
 // indices and share the vertex buffers and material with the original mesh.
 const wall=cityRoot.children.find(o=>o.material?.name==='District facade atlas')
 if(!wall||finalGateHinges.length)return
 const geo=wall.geometry,p=geo.attributes.position,idx=geo.index.array
 const leaves=[[],[]]
 let kept=0
 for(let i=0;i<idx.length;i+=6){
  const a=idx[i],c=idx[i+2]
  let leaf
  const z=p.getZ(a)+mapHalf
  if(z>.01&&z<.51&&p.getZ(c)+mapHalf>.01&&p.getZ(c)+mapHalf<.51){
   const x=(p.getX(a)+p.getX(c))*.5
   if(Math.abs(x)<2.785){
    // Keep the entire latch on one leaf, including its two end faces.
    const latch=z>.31&&p.getY(a)>1.3&&(Math.abs(x)<.1||Math.abs(Math.abs(x)-.51)<.001)
    leaf=leaves[x<0||latch?0:1]
   }
  }
  for(let j=i;j<i+6;j++){
   if(leaf)leaf.push(idx[j])
   else idx[kept++]=idx[j]
  }
 }
 geo.setDrawRange(0,kept)
 for(const [i,indices] of leaves.entries()){
  const part=new T.BufferGeometry()
  for(const [key,attr] of Object.entries(geo.attributes))part.setAttribute(key,attr)
  part.setIndex(indices)
  const hinge=new T.Group(),door=new T.Mesh(part,wall.material)
  hinge.position.set(i?2.77:-2.77,0,-mapHalf+.03)
  door.position.copy(hinge.position).negate()
  hinge.add(door);cityRoot.add(hinge);finalGateHinges.push(hinge)
 }
}
function checkpointAtlas(){
 const g=cityCanvas(1024),rand=cityRandom(1093)
 function fill(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function grad(x,y,u,v,stops){
  const t=g.createLinearGradient(x,y,u,v)
  for(let i=0;i<stops.length;i++)t.addColorStop(i/(stops.length-1),stops[i])
  return t
 }
 function ring(x,y,r,col,width=0){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2)
  if(width){g.lineWidth=width;g.strokeStyle=col;g.stroke()}
  else {g.fillStyle=col;g.fill()}
 }
 function weep(x,y,h,n,amount=1){
  for(let j=0;j<n;j++){
   const len=h*(.2+.8*rand())
   fill(x-2+rand()*5,y,rand()**3*amount*6+1,len,grad(x,y,x,y+len,['#45352330','#57442e00']))
  }
 }
 // Weathered precast panels, spanning a full half of the atlas.
 for(let i=0;i<2;i++){
  g.save();g.translate(512*i,0)
  fill(0,0,512,512,grad(0,0,0,512,['#726e67','#dedbcf','#cac7bb','#bfbcad','#776f64']))
  fill(0,0,512,85,grad(0,0,0,85,['#21201c82','#2e2c2500']))
  for(let j=0;j<175;j++)weep(rand()*504,0,35+240*rand()**3,1,1.4)
  for(const x of [17,169,335,491])for(const y of [66,331,431]){
   ring(x,y,2.1,'#47443e82');ring(x,y+1,1.4,'#39363588')
   if(rand()<.7)weep(x,y,71,2)
  }
  if(!i){
   // Rain streaks below sills and over the main entrance.
   for(let j=0;j<106;j++)weep(37+rand()*113,350,141,1,.7)
   fill(31,354,124,28,grad(0,354,0,382,['#1a17127a','#1d191600']))
   for(let k=0;k<3;k++)fill(388+k*6,90,4,352,'#3b393426')
   fill(188,154,149,339,'#39352b38')
  }else{
   for(const x of [59,306]){
    for(let j=0;j<65;j++)weep(x+rand()*136,345,147,1,.9)
    fill(x-5,348,146,30,grad(0,348,0,378,['#1a17127a','#1d191600']))
   }
   fill(201,48,139,84,grad(201,30,202,132,['#15141089','#27231e50']))
  }
  for(const x of [0,510])fill(x,0,2,512,'#2928205e')
  g.restore()
 }
 for(let tile=8;tile<16;tile++){
  g.save();g.translate(tile%4*256,(tile>>2)*256)
  g.beginPath();g.rect(0,0,256,256);g.clip()
  fill(0,0,256,256,'#eaeae3')
  if(tile===8){
   // The panes are opaque. Faint silhouettes live entirely on the glass.
   fill(0,0,256,256,grad(0,0,10,256,['#202326','#373c40','#4c504f','#353534']))
   for(let i=0;i<10;i++){
    const x=rand()*256,y=129+rand()*72
    fill(x,y,rand()*66,256-y,'#1a1c2147')
   }
   fill(0,205,256,16,'#1412114a')
   fill(31,0,27,256,'#e2e5e00b')
   fill(2,0,7,256,'#15151997')
   for(let j=0;j<110;j++)weep(rand()*256,5,210,1,.2)
  }
  if(tile===9){
   fill(0,0,256,256,'#282822')
   for(let i=-1;i<=7;i++){
    g.beginPath();g.moveTo(40*i,256);g.lineTo(40*i+21,256)
    g.lineTo(40*i+55,0);g.lineTo(40*i+34,0)
    g.fillStyle='#dbac37';g.fill()
   }
   for(let j=0;j<150;j++)fill(rand()*256,rand()*256,rand()*4,rand()*18,'#53544da4')
  }
  if(tile===10){
   fill(0,0,256,256,'#cbcabf')
   ring(128,128,117,'#98958b');ring(128,128,110,'#2e302f')
   g.translate(128,128)
   for(let i=0;i<5;i++){g.rotate(1.2566);g.fillStyle='#656760';g.beginPath();g.ellipse(25,48,24,55,-.3,0,7);g.fill()}
   ring(0,0,21,'#87847a')
   for(let r=32;r<=112;r+=8)ring(0,0,r,'#9e9c91',2)
   for(let j=0;j<4;j++){fill(-108,-1.3,216,2.6,'#bfbfb4');g.rotate(.7854)}
  }
  if(tile===11){
   const lens=g.createRadialGradient(114,117,6,128,128,128)
   for(const [t,c] of [[0,'#faf6da'],[.25,'#ffe5ae'],[.5,'#81878a'],[.68,'#acb1ac'],[.8,'#60646a'],[1,'#252b2c']])lens.addColorStop(t,c)
   fill(0,0,256,256,lens)
   for(let i=0;i<256;i+=8)fill(i,0,3,256,'#25242c1a')
   for(const r of [40,74,105])ring(128,128,r,'#faf4d03d',3)
  }
  if(tile===12){
   fill(0,0,256,256,grad(0,0,0,256,['#343539','#747775','#6e736f','#45494b']))
   for(let i=0;i<85;i++)weep(rand()*256,0,133,1)
   for(let i=0;i<200;i++)fill(rand()*256,245-rand()**2*84,rand()*5,rand()*3,'#703c234f')
   for(let i=0;i<4;i++)for(const x of [8,246])ring(x,15+76*i,2.2,'#2b2a29')
  }
  if(tile===13){
   fill(0,0,256,256,'#d4d2cb')
   for(let j=0;j<119;j++)weep(rand()*256,0,248,1)
   fill(0,0,256,12,'#f9f8ef66');fill(0,249,256,7,'#25281c63')
  }
  if(tile===14){
   fill(0,0,256,256,'#b1aea4')
   fill(0,0,4,256,'#62625c');fill(0,0,256,4,'#62625c')
   fill(5,6,250,1,'#d9d6c9')
   for(let i=0;i<910;i++)fill(rand()*255,rand()*255,rand()*3,rand()*4,'#312f292e')
  }
  if(tile===15){
   fill(0,0,256,256,'#7f807d')
   for(let j=0;j<33;j++)fill(3,j*8+1,250,4,'#252722')
   for(let j=0;j<6;j++)fill(j*51,0,2,256,'#5f605d')
  }
  g.restore()
 }
 const data=g.getImageData(0,0,1024,1024),v=data.data
 const noise=cityNoise(1024,rand,[[64,17],[32,12],[8,16],[4,20],[1,38]])
 for(let i=0;i<noise.length;i++){
  const k=i<524288?1:(i<786432?.4:.75)
  for(let j=0;j<3;j++)v[i*4+j]+=noise[i]*k
 }
 g.putImageData(data,0,0)
 return cityTexture(g.canvas)
}
function buildCheckpoint(){
 hingeCheckpointDoors()
 const xyz=[],rgb=[],uv=[],index=[],m=new T.Matrix4(),v=new V(),tint=new T.Color()
 const cube=new T.BoxGeometry(),plate=new T.PlaneGeometry(),pipe=new T.CylinderGeometry(.5,.5,1,8)
 const barrel=new T.CylinderGeometry(.5,.5,1,30),lens=new T.CircleGeometry(.5,32)
 const zinc=0x989991,steel=0x535551,dark=0x30302e,rust=0x6a4f3f,stone=0xc9c7be
 const yAxis=new V(0,1,0),front=new V(0,0,1),rand=cityRandom(1279)
 function add(geo,x,y,z,w,h,d,c,t=-1,rot=0){
  if(typeof rot==='number')m.makeRotationY(rot)
  else m.makeRotationFromQuaternion(rot)
  m.scale(new V(w,h,d));m.setPosition(x,y,z)
  const offset=xyz.length/3,{position:p,uv:q}=geo.attributes
  const tile=t<0?13:t,span=t<0?52:tile<8?506:250
  tint.set(c)
  if(t<0)tint.multiplyScalar(1.35)
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).applyMatrix4(m)
   xyz.push(v.x,v.y,v.z);rgb.push(tint.r,tint.g,tint.b)
   uv.push((tile%4*256+3+q.getX(i)*span)/1024,1-((tile>>2)*256+3+(1-q.getY(i))*span)/1024)
  }
  for(const j of geo.index.array)index.push(offset+j)
 }
 const box=(x,y,z,w,h,d,c,t=-1,a=0)=>add(cube,x,y,z,w,h,d,c,t,a)
 const art=(x,y,z,w,h,t,a=0,c=0xffffff)=>add(plate,x,y,z,w,h,1,c,t,a)
 function rod(p,q,w,c=steel,g=pipe){
  const start=new V(...p),end=new V(...q),dir=end.clone().sub(start),mid=start.lerp(end,.5)
  add(g,mid.x,mid.y,mid.z,w,dir.length(),w,c,-1,new T.Quaternion().setFromUnitVectors(yAxis,dir.normalize()))
 }
 function path(points,w,c=steel){
  for(let j=1;j<points.length;j++)rod(points[j-1],points[j],w,c)
 }
 const side=-Math.PI/2
 // Recessed openings with projecting drip sills.
 box(0,2.04,-2.55,5,4.04,5.1,0xcdc9bc,13)
 art(0,2.05,.004,5,4,0)
 art(-2.504,2.05,-2.55,5.1,4,2,side)
 box(0,.23,-2.55,5.055,.33,5.16,0x98958c,13)
 box(0,3.89,-2.55,5.06,.16,5.14,0x797670,13)
 box(0,4.065,-2.55,5.42,.31,5.38,0xdfded6,13)
 for(const s of [-1,1]){
  box(0,4.3,-2.55+s*2.58,5.42,.22,.22,0xe0ded5,13)
  box(2.61*s,4.3,-2.55,.2,.22,4.93,0xe0ded5,13)
 }
 for(let i=-2;i<=2;i++)for(let j=0;j<5;j++)box(i,4.221,-.6-j*.976,.998,.015,.974,0xe1e1df,14)
 for(const [x,z,a,w] of [[-1.52,0,0,1.08],[-2.5,-1.32,side,1.27],[-2.5,-3.82,side,1.27]]){
  const panel=(u,y,k,width,h,d,c)=>box(x+Math.cos(a)*u+Math.sin(a)*k,y,z-Math.sin(a)*u+Math.cos(a)*k,width,h,d,c,-1,a)
  panel(0,1.98,.031,w+.18,1.58,.065,dark)
  art(x+Math.sin(a)*.069,1.98,z+Math.cos(a)*.069,w,1.43,8,a)
  for(const s of [-1,1])panel((w/2+.019)*s,1.98,.097,.049,1.49,.06,steel)
  panel(0,2.72,.098,w+.11,.059,.062,steel)
  panel(0,1.19,.103,w+.26,.104,.21,stone)
  panel(0,1.102,.046,w+.21,.042,.083,0x716d61)
 }
 box(.075,1.47,.045,1.44,2.69,.11,dark)
 art(.075,1.45,.107,1.27,2.56,12)
 for(const x of [-.618,.768])box(x,1.47,.118,.074,2.72,.107,steel)
 box(.075,2.83,.106,1.45,.108,.134,steel)
 for(const y of [.44,1.41])art(.145,y,.118,.988,.175,9)
 box(.082,2.03,.121,.665,.757,.04,dark)
 art(.082,2.03,.144,.562,.63,8)
 box(-.43,1.246,.145,.097,.271,.075,zinc)
 box(-.346,1.296,.2,.208,.036,.041,dark)
 for(const y of [.64,1.38,2.47])box(.696,y,.16,.09,.114,.075,rust)
 box(.07,3.088,.122,.48,.219,.17,steel)
 box(.07,3.081,.217,.39,.123,.074,0xe0cf9f)
 for(const x of [-1.53,1.56]){
  box(x,3.424-(x>0?1.42:0),.119,.35,.33+(x>0?.47:0),.22,steel)
  box(x,3.424-(x>0?1.42:0),.237,.302,.29+(x>0?.47:0),.041,0x999b94)
 }
 box(1.56,2.11,.271,.145,.153,.04,rust)
 box(1.56,2.11,.296,.088,.068,.024,0xe98d46)
 for(let i=0;i<3;i++){
  const x=1.5+i*.069,y=3.402+i*.058
  path([[-1.4,y,.094],[x-.13,y,.094],[x-.045,y-.034,.094],[x,y-.124,.094],[x,2.35,.094]],.045,dark)
  if(i===0)for(const u of [-1,-.3,.4,1])box(u,3.462,.117,.055,.236,.052,rust)
 }
 path([[1.56,1.67,.09],[1.56,.74,.09],[1.82,.47,.09],[2.5,.47,.09]],.058,dark)
 path([[-1.66,3.42,.08],[-1.81,3.01,.08],[-2.01,2.99,.08],[-2.14,3.21,.08],[-2.14,3.58,.08]],.035,dark)
 // Window A/C, louvres, flexible conduit and wall brackets.
 box(-2.814,3.272,-2.56,.524,.694,1.148,0xccc9bc)
 art(-3.081,3.272,-2.732,.636,.642,10,side)
 art(-2.826,3.295,-1.981,.322,.511,15)
 box(-3.082,3.409,-2.158,.016,.091,.233,0x745355)
 for(const z of [-2.952,-2.183])box(-2.779,2.888,z,.638,.062,.071,steel)
 path([[-2.72,3.19,-2],[-2.597,3.04,-1.86],[-2.59,2.984,-1.576],[-2.57,3.213,-1.419]],.052,steel)
 // Searchlight with a swivelling yoke, ribbed casing and inset optical glass.
 const aim=new V(-.836,.14,.532).normalize(),center=new V(-1.795,5.23,-3.65)
 const at=n=>center.clone().addScaledVector(aim,n)
 box(-1.795,4.323,-3.65,.79,.174,.71,steel)
 rod([-1.795,4.35,-3.65],[-1.795,4.543,-3.65],.472,dark,barrel)
 for(const s of [-1,1]){
  const end=center.clone().addScaledVector(new V(aim.z,0,-aim.x),s*.438)
  path([[-1.795,4.487,-3.65],[end.x,4.78,end.z],end.toArray()],.081,steel)
 }
 rod(at(-.36).toArray(),at(.325).toArray(),.752,steel,barrel)
 for(const n of [-.342,-.1,.182,.318])rod(at(n-.026).toArray(),at(n+.026).toArray(),.813,dark,barrel)
 const rim=at(.35)
 add(lens,rim.x,rim.y,rim.z,.699,.699,1,0xffffff,11,new T.Quaternion().setFromUnitVectors(front,aim))
 // Antenna and service ladder.
 rod([1.49,4.22,-3.81],[1.49,6.37,-3.81],.056,steel)
 rod([.91,5.996,-3.81],[2.074,5.996,-3.81],.043,steel)
 for(const s of [-1,1]){
  const x=1.49+s*.57
  rod([x,5.38,-3.81],[x,6.634+s*.13,-3.81],.036,steel)
  for(const j of [-1,1])rod([1.49+s*.455,4.23,-3.81+j*.407],[1.49,5.171,-3.81],.033,steel)
  const u=2.54
  path([[2.721,.22,-3.154+s*.345],[2.721,4.793,-3.154+s*.345],[u-.04,4.91,-3.154+s*.345],[2.325,4.774,-3.154+s*.345],[2.325,4.24,-3.154+s*.345]],.051,zinc)
 }
 for(let i=0;i<13;i++)rod([2.711,.414+.325*i,-3.498],[2.711,.414+.325*i,-2.81],.043,zinc)
 for(const [x,z,a] of [[-2.6,-4.58,-1.24],[2.22,-.083,.784]]){
  const u=Math.sin(a),v=Math.cos(a)
  rod([x,4.063,z],[x,4.84,z],.064,steel)
  box(x,4.835,z,.263,.203,.515,stone,-1,a)
  box(x+.266*u,4.835,z+.266*v,.206,.141,.057,dark,-1,a)
  box(x+.045*u,4.945,z+.045*v,.305,.052,.645,stone,-1,a)
 }
 box(-2.399,4.527,-.057,.072,.374,.065,steel)
 box(-2.399,4.766,-.057,.452,.264,.187,steel)
 box(-2.399,4.766,.045,.392,.191,.026,stone)
 // Full-height turnstile. Recessed fence ties into the boundary behind it.
 box(3.613,2.845,-1.523,2.014,.275,2.134,0xa3a5a2,13)
 box(3.613,2.677,-1.523,1.957,.081,2.103,steel)
 box(3.613,2.896,-.427,1.972,.05,.042,rust)
 box(3.613,1.437,-1.515,.164,2.526,.164,steel)
 for(const x of [2.747,4.483])for(const z of [-.641,-2.416]){
  box(x,1.408,z,.102,2.589,.102,steel)
  box(x,.218,z,.196,.189,.193,rust)
 }
 for(let i=0;i<10;i++){
  const y=.292+.243*i
  for(const a of [0,2.094,4.188]){
   rod([3.613,y,-1.515],[3.613+Math.sin(a)*.791,y,-1.515+Math.cos(a)*.791],.056,zinc)
  }
  rod([2.761,y+.123,-1.515],[3.418,y+.123,-1.515],.041,steel)
 }
 for(let i=0;i<8;i++)box(2.853+.216*i,1.38,-2.416,.054,2.505,.067,steel)
 // Close the back of the inspection lane against the perimeter wall.
 for(const z of [-3.68,-4.94])box(4.483,1.4,z,.101,2.585,.101,steel)
 for(const y of [.23,1.18,2.57])box(4.483,y,-3.68,.074,.073,2.52,zinc)
 for(let i=1;i<14;i++)box(4.483,1.4,-2.42-i*.18,.038,2.315,.038,steel)
 box(2.75,1.23,-.56,.221,.297,.158,dark)
 box(2.75,1.273,-.475,.088,.044,.026,0xe55235)
 path([[2.829,.114,.408],[2.829,.991,.408],[2.924,1.104,.408],[4.354,1.104,.408],[4.464,1.002,.408],[4.464,.114,.408]],.068,zinc)
 rod([2.829,.545,.408],[4.464,.545,.408],.045,zinc)
 // Local paving and ambient occlusion along the building and the gate.
 for(let i=0;i<8;i++)for(let j=0;j<6;j++){
  const x=-2.794+i,z=.547-j
  box(x,.051,z,.998,.108,.998,rand()<.5?0xbcbcbc:0xc0bfb9,14)
 }
 for(let i=0;i<8;i++)box(-2.794+i,.063,1.118,.994,.146,.143,stone,13)
 for(let j=0;j<6;j++)box(-3.364,.063,.61-j,.143,.146,.995,stone,13)
 for(const x of [.85,2.15,3.45]){
  rod([x,.105,.84],[x,.86,.84],.25,stone)
  rod([x,.86,.84],[x,.92,.84],.215,stone)
  rod([x,.68,.84],[x,.736,.84],.257,0x917f52)
 }
 // Continue the asphalt, faded paint and kerbs through the north exit.
 const exitZ=-mapHalf+69.8,roadLength=112
 for(let i=0;i<roadLength;i+=16)box(-5.75,-.048,exitZ-i-8,6.1,.086,16,0x67696b,13)
 for(let i=0;i<roadLength;i+=4)box(-5.75,-.002,exitZ-2.7-i,.105,.005,1.82,0xc8c3af)
 for(const s of [-1,1]){
  box(-5.75+s*2.59,-.002,exitZ-roadLength/2,.096,.005,roadLength,0xc3c2b6)
  for(let i=0;i<roadLength;i+=2){
   box(-5.75+s*3,.052,exitZ-1-i,.24,.165,1.986,stone,14)
   box(-5.75+s*5.1,.005,exitZ-1-i,4,.19,2,0x94938c,14)
  }
  // Stagger the lights along the pavements to lead the eye up the road.
  for(let i=12+4*s;i<90;i+=18){
   const x=-5.75+s*3.52,z=exitZ-i
   rod([x,.08,z],[x,.55,z],.22,steel)
   path([[x,.52,z],[x,4.45,z],[x-s*.34,4.88,z],[x-s*1.06,4.95,z]],.093,steel)
   box(x-s*1.28,4.94,z,.69,.145,.29,dark)
   box(x-s*1.28,4.84,z,.61,.07,.245,0xffefc4)
  }
 }
 const shade=cityCanvas(512)
 shade.translate(211,419);shade.scale(62,82)
 shade.fillStyle='#15130f8a';shade.shadowColor='#100f0e';shade.shadowBlur=16
 shade.fillRect(-2.52,-4.923,5.046,4.956);shade.fillStyle='#110f0d3f';shade.fillRect(2.648,-2.5,1.937,2.017)
 for(const x of [2.829,4.464])shade.fillRect(x-.061,.343,.12,.121)
 const shadow=new T.Mesh(new T.PlaneGeometry(512/62,512/82),new T.MeshBasicMaterial({map:cityTexture(shade.canvas),transparent:true,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2
 shadow.position.set(5.75+(256-211)/62,.11,-69.8+(256-419)/82)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.setIndex(index);geo.computeVertexNormals()
 const station=new T.Mesh(geo,new T.MeshLambertMaterial({map:checkpointAtlas(),vertexColors:true}))
 station.position.set(5.75,0,-69.8);station.name='Northern inspection station'
 cityRoot.add(station,shadow)
}

planDistrict()
furnishDistrict()
const fixedWalls=walls.filter(b=>!b.platform)
const actor=new T.Group(),p=actor.position
scene.add(actor)
let mixer,phase=0
const materials=[],clips={},scale=.79
async function loadHero(){
 await loadStage(15,'主人公を読み込み中')
 const data=await modelData('hero')
 const model=await new GLTFLoader().parseAsync(data.buffer,'')
 model.scene.scale.setScalar(scale)
 model.scene.position.y=.951*scale
 actor.add(model.scene)
 model.scene.traverse(o=>{
  if(o.isBone&&o.name.startsWith('Foot'))ankles.push(o);if(!o.isMesh)return
  o.frustumCulled=false
  o.material.transparent=true
  o.material.side=T.FrontSide
  materials.push(o.material)
 })
 mixer=new T.AnimationMixer(model.scene)
 for(const clip of model.animations){
  for(const track of clip.tracks)track.shift(-track.times[0])
  clip.resetDuration()
  const a=clips[clip.name]=mixer.clipAction(clip)
  a.play();a.setEffectiveWeight(clip.name==='Idle'?1:0)
  a.paused=!['Idle','Crouch'].includes(clip.name)
 }
 mixer.update(0)
 await loadStage(38,'外見を読み込み中')
 await loadClothes(model)
 last=start=performance.now()
 showTitle()
}
let heroGroundSpeed=0
function animateHero(dt,dx,dz,travel){
 const speed=travel/(dt||1)
 heroGroundSpeed=speed
 const moving=speed>.01
 if(cast||moving){
  let diff=(cast?yaw+Math.PI:Math.atan2(dx,dz))-actor.rotation.y
  actor.rotation.y+=clamp(Math.atan2(Math.sin(diff),Math.cos(diff)),-dt*19,dt*19)
 }
 locomotion(dt,speed,travel)
}
// The Jump clip already lifts the hips by .663 model units at frame 16.
const bakedLift=.663*scale
let jumpHeight=bakedLift,jumpTime=-1,low=0,stroll=0,pace=0,camLift=0,arc=0
// p remains the horizontal position used by the route graph. footY is
// the absolute sole height, including any support under the player.
const gravity=9.81
// A step may straddle the apex. The nearest sample is at most half a
// physics step away, even when the selected height equals the obstacle.
const physicsHz=120,apexTolerance=.5*gravity*(.5/physicsHz)**2+1e-8
let footY=0,surfaceY=0,standingOn=null,airborne=false,verticalSpeed=0,launchSpeed=0,dropBlend=1
const ankles=[],point=new V()
function resetMotion(){
 heroGroundSpeed=0
 footY=surfaceY=verticalSpeed=launchSpeed=0
 standingOn=null;airborne=false;dropBlend=1
 jumpTime=-1;low=stroll=pace=camLift=arc=phase=0
 if(mixer){
  actor.children[0].position.y=.951*scale
  for(const a of Object.values(clips)){a.time=0;a.setEffectiveWeight(a===clips.Idle?1:0)}
  mixer.update(0)
 }
}
function command(e){
 if(e.code==='Space'){
  e.preventDefault()
  if(!e.repeat&&jumpTime<0&&mixer&&cast?.k!==2){
   jumpHeight=tuning.jumpHeight
   jumpTime=0
  }
 }
}
function speedLimit(dt){
 const f=jumpTime*30
 if(cast?.k===2){low=Math.max(0,low-dt*6);return 0}
 const target=keys.KeyC&&cast?.k!==2&&(f<0||f>=23)?1:0
 if(target&&low===0)playCue('crouch')
 low+=clamp(target-low,-dt*5.5,dt*5.5)
 const speed=T.MathUtils.lerp(keys.ShiftLeft||keys.ShiftRight?tuning.runSpeed:tuning.walkSpeed,tuning.sneakSpeed,low)
 const brace=f<0?0:f<6?Math.sin(Math.PI*f/6)**2:f>26?Math.sin(Math.PI*(f-26)/8)**2:0
 return speed*(1-.88*brace)
}
function ease(v){v=clamp(v,0,1);return v*v*(3-2*v)}
function locomotion(dt,speed,travel){
 const run=clamp((speed-2.5)/1.6,0,1)
 const crouched=ease(low)
 const stride=scale*T.MathUtils.lerp(T.MathUtils.lerp(.85/.52,1/.32,run),.50/.57,crouched)
 phase=(phase+travel/stride)%1
 const amount=1-Math.exp(-dt*20)
 pace=T.MathUtils.lerp(pace,speed>.01?1:0,amount)
 stroll=T.MathUtils.lerp(stroll,run,amount)
 const f=jumpTime*30
 const release=keys.KeyC?ease((31-f)/5):ease((34-f)/6)
 const leap=f<0?0:ease(f/3)*release*dropBlend
 const air=clamp((f-6)/20,0,1)
 arc=4*air*(1-air)
 const stand=(1-crouched)*(1-leap),squat=crouched*(1-leap)
 clips.Idle.setEffectiveWeight(stand*(1-pace))
 clips.Walk.setEffectiveWeight(stand*pace*(1-stroll))
 clips.Run.setEffectiveWeight(stand*pace*stroll)
 clips.Crouch.setEffectiveWeight(squat*(1-pace))
 clips.CrouchWalk.setEffectiveWeight(squat*pace)
 clips.Jump.setEffectiveWeight(leap)
 clips.Jump.time=Math.max(0,jumpTime)
 for(const a of [clips.Walk,clips.Run,clips.CrouchWalk])a.time=phase*a.getClip().duration
 mixer.update(dt)
 // Keep the supporting ankle at shoe height during transitions.
 actor.children[0].position.y=.951*scale+footY-arc*bakedLift*leap
 if(!airborne&&stroll<.45){
  let bottom=Infinity
  for(const foot of ankles)bottom=Math.min(bottom,foot.getWorldPosition(point).y-.144*scale)
  if(Number.isFinite(bottom))actor.children[0].position.y+=clamp(footY-bottom,0,.16)
 }
 camLift=T.MathUtils.lerp(camLift,footY-arc*.16-crouched*.34,1-Math.exp(-dt*17))
 shadow.scale.setScalar(1-.22*arc)
 shadow.material.opacity=.52-.27*arc
}


const byId=id=>document.getElementById(id),closet=byId('closet')
const parts=JSON.parse(byId('catalog').textContent)
// Story actors can wear the reward before it enters the player's inventory.
const hiyoriLook={head:'pigtails',outfit:'sweater'}
const hiyoriParts=Object.fromEntries(Object.entries(hiyoriLook).map(([type,id])=>[type,parts[type].findIndex(item=>item.id===id)]))
let replayState=null
const collectionKey='kogei.earnedLooks.v1'
const collection={head:new Set(),outfit:new Set()}
try{
 const savedLooks=JSON.parse(gameStorage.getItem(collectionKey))
 for(const type of ['head','outfit']){
  if(Array.isArray(savedLooks?.[type]))collection[type]=new Set(savedLooks[type])
 }
}catch{}
function hasLook(type,index){
 return index===0||collection[type].has(parts[type][index]?.id)
}
function saveCollection(equipped){
 if(replayState)return true
 try{
  gameStorage.setItem(collectionKey,JSON.stringify({head:[...collection.head],outfit:[...collection.outfit]}))
  if(equipped)for(const type of ['head','outfit'])gameStorage.setItem(storageKey(type),equipped[type])
  return true
 }catch{persistent=false;return false}
}
function unlockHiyori(){
 for(const [type,id] of Object.entries(hiyoriLook))collection[type].add(id)
 const stored=saveCollection()
 refreshOwnedLooks()
 return stored
}
const active={outfit:0,head:0},tabs={outfit:byId('clothesTab'),head:byId('headsTab')}
let tab='outfit',pick=0,ready=false,timer
function storageKey(type){return 'kogei.'+type+'.v1'}
function outfitBonus(item){
 return item.mpMultiplier?'MP攻撃力 ×'+item.mpMultiplier:''
}
function displayPart(type,index){
 if(type==='outfit'&&dreamStage.poseDress){
  dreamStage.poseDress.visible=cast?.k===2
  if(dreamStage.poseDress.visible)index=-1
 }
 parts[type].forEach((item,i)=>item.mesh.visible=i===index)
}
function matchSakuraSkin(material,sourceRGB){
 // Representative unlit sRGB from the shrine outfit's exposed skin.
 // Scale albedo in linear space, before lighting, to keep blush and shading.
 const source=new T.Color(sourceRGB),target=new T.Color(0xfde6e6)
 const gain=new V(target.r/source.r,target.g/source.g,target.b/source.b)
 material.onBeforeCompile=shader=>{
  shader.uniforms.sakuraGain={value:gain}
  // Use bind-pose coordinates so the mask stays attached through gestures.
  shader.vertexShader='varying float skinZone;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float ax=abs(position.x);
   float upper=smoothstep(.735,.77,position.y)*(1.0-smoothstep(.225,.27,ax));
   skinZone=max(upper,max(smoothstep(.685,.74,ax),1.0-smoothstep(.21,.26,position.y)));
   #ifdef DREAM_ARM_SKIN
    // Extend the shoulder correction through the forearms to the hands.
    skinZone=max(skinZone,smoothstep(.18,.22,ax)*smoothstep(.65,.72,position.y));
   #endif
  `)
  shader.fragmentShader='varying float skinZone;\nuniform vec3 sakuraGain;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec3 c=diffuseColor.rgb;
   float skin=skinZone*smoothstep(.135,.20,c.r-c.g)*smoothstep(.18,.41,min(c.g,c.b));
   diffuseColor.rgb=mix(c,min(c*sakuraGain,vec3(1.0)),skin);
  `)
 }
}
async function loadClothes(model){
 model.scene.traverse(o=>{
  if(!o.isSkinnedMesh)return
  if(o.material.name==='Body Sakura')parts.outfit[0].mesh=o
  if(o.material.name==='Head Sakura')parts.head[0].mesh=o
 })
 for(const [type,items] of Object.entries(parts)){
  const base=items[0].mesh
  for(const item of items.slice(1)){
   const data=await modelData(type+'-'+item.id)
   const variant=await new GLTFLoader().parseAsync(data.buffer,'')
   let mesh
   variant.scene.traverse(o=>{if(o.isSkinnedMesh)mesh=o})
   const bones=base.skeleton.bones
   if(mesh.skeleton.bones.length!==bones.length||mesh.skeleton.bones.some((bone,i)=>bone.name!==bones[i].name))throw Error('Incompatible rig: '+item.id)
   if(type==='head'&&item.id==='twin')matchSakuraSkin(mesh.material,0xfdd6c3)
   if(type==='head'&&item.id==='wolfbob'){
    matchSakuraSkin(mesh.material,0xfdd3c3)
    // Soften the sharp shadow below the nose in the wardrobe's overhead light.
    const {position,normal}=mesh.geometry.attributes,n=new V(),front=new V(0,0,1)
    const smooth=T.MathUtils.smoothstep
    for(let i=0;i<normal.count;i++){
     const mask=(1-smooth(Math.abs(position.getX(i)),.053,.087))*
      (1-smooth(position.getY(i),.99,1.047))*smooth(position.getZ(i),.035,.076)
     if(mask>0){
      n.fromBufferAttribute(normal,i).lerp(front,.42*mask).normalize()
      normal.setXYZ(i,n.x,n.y,n.z)
     }
    }
   }
   if(type==='outfit'&&item.id==='offshoulder')matchSakuraSkin(mesh.material,0xfbddd8)
   mesh.bind(base.skeleton,base.bindMatrix)
   mesh.visible=false;mesh.frustumCulled=false
   mesh.material.transparent=true;mesh.material.side=T.FrontSide
   materials.push(mesh.material)
   base.parent.add(mesh)
   item.mesh=mesh
  }
  try{
   const saved=gameStorage.getItem(storageKey(type))
   const index=items.findIndex(o=>o.id===saved)
   active[type]=index>=0&&hasLook(type,index)?index:0
  }catch{}
 }
 makePortraits(model)
 for(const type of Object.keys(parts))displayPart(type,active[type])
 gestures=makeGestures();setupSlots()
 await loadStage(78,'タイトルを準備中');await initSpecial()
 await loadStage(100,'準備完了')
}
function makePortraits(model){
 const studio=new T.Scene()
 const light=new T.DirectionalLight(0xfff2e5,1.77);light.position.set(-2,4,4)
 const rim=new T.DirectionalLight(0xcfe5ff,1.65);rim.position.set(1,2,-4)
 studio.add(model.scene,light,rim,new T.HemisphereLight(0xfffaff,0xc2cbec,1.86))
 model.scene.rotation.y=-.20
 renderer.setPixelRatio(1)
 // Capture both views of the same character without running a second mixer.
 for(const type of ['outfit','head']){
  const close=type==='head'
  const h=close?.423:1.07,w=close?.30:.642,y=close?1.425:.91
  const lens=new T.OrthographicCamera(-w,w,h,-h,.1,10)
  lens.position.set(0,y,4);lens.lookAt(0,y,0)
  renderer.setSize(close?568:480,800,false)
  const other=type==='outfit'?'head':'outfit'
  parts[type].forEach((item,i)=>{
   displayPart(type,i)
   // Show the tied hair in the head preview, keeping outfit views frontal.
   model.scene.rotation.y=close&&item.id==='pony'?-.96:-.20
   item.views=parts[other].map((_,j)=>{
    displayPart(other,j)
    renderer.render(studio,lens)
    return renderer.domElement.toDataURL('image/webp',.95)
   })
  })
 }
 model.scene.rotation.y=0;actor.add(model.scene);onresize()
}
const pon=new Audio(soundPath('pon'))
pon.volume=.62
const smoke=new T.Group(),puffPlane=new T.PlaneGeometry(1,1)
scene.add(smoke)
const neckPos=new V(),at=new V()
const clouds=[]
function transformFX(type,target=null,sound=true,palette=null,start=performance.now()){
 if(sound){
 playCue('pon')}
 const head=type==='head'
 const skeleton=target?.sk||parts.head[0].mesh.skeleton
 const find=n=>skeleton.bones.find(o=>o.name===n)
 const names=head?['Head']:['Spine','Hips','ElbowL','ElbowR','ShinL','ShinR','FootL','FootR','ArmL','ArmR']
 clouds.push({target,start,head,fullBody:!!palette,neck:find('Head'),particles:Array.from({length:target?(head?17:36):head?32:66},(_,i)=>{
  const spark=i%4===3
  const mat=new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   uniforms:{fade:{value:1},tint:{value:new T.Color(spark?0xfff4fa:(palette||[0xff68b4,0xffb1d8,0xff89ca,0xffd5ec])[i%4])},cut:{value:0}},
   vertexShader:'varying vec2 coord;varying float wy;void main(){coord=uv*2.-1.;vec4 w=modelMatrix*vec4(position,1.);wy=w.y;gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:'varying vec2 coord;varying float wy;uniform float fade,cut;uniform vec3 tint;void main(){float d='+(spark?'pow(sqrt(abs(coord.x))+sqrt(abs(coord.y)),2.)':'length(coord)')+';float alpha=1.-smoothstep(0.42,1.,d);gl_FragColor=vec4(mix(tint,vec3(1.),0.22*(1.-min(d,1.))),alpha*fade*'+(head?'smoothstep(cut-.02,cut+.025,wy)':'(1.-smoothstep(cut-.06,cut,wy))')+');\n#include <colorspace_fragment>\n}'
  })
  const o=new T.Mesh(puffPlane,mat);o.renderOrder=20+(spark?1:0);smoke.add(o)
  const a=i*2.4
  return {o,spark,bone:find(names[i%names.length]),a,r:(spark?.4:.16)+Math.random()*.13,size:(spark ? .085 : palette ? .55 : .29)*(.8+.5*Math.random()),life:.44+.27*Math.random()}
 })})
}
function tickFX(now){
 for(let j=clouds.length-1;j>=0;j--){
  const c=clouds[j],age=c.target&&!c.target.live?1:Math.max(0,(now-c.start)/1000)
  c.neck.getWorldPosition(neckPos)
  for(const {o,bone,spark,a,r,size,life} of c.particles){
   if(age>.73){smoke.remove(o);o.material.dispose();continue}
   const t=Math.min(1,age/life),s=1-(1-t)**3
   bone.getWorldPosition(at)
   if(c.head)at.y+=.13
   const rad=r*(.12+.88*s)
   o.position.copy(at).addScaledVector(new V(Math.cos(a)*rad,Math.sin(a)*rad*.74,.19).applyQuaternion(cam.quaternion),1)
   o.position.y+=t*t*.13
   o.quaternion.copy(cam.quaternion)
   o.scale.setScalar(size*(.42+.75*s)*(spark?1-t*.65:1))
   o.material.uniforms.cut.value=c.fullBody?(c.head?-10:10):neckPos.y
   o.material.uniforms.fade.value=(1-t*t)*(spark?1:.84)
  }
  if(age>.73)clouds.splice(j,1)
 }
}

function equip(type,index){
 if(!hasLook(type,index))return false
 if(active[type]===index)return
 if(home.active&&type==='head')return false
 if(!home.active&&!atTitle&&!usePower(tuning.changeCost))return false
 if(!home.active&&!atTitle)transformFX(type)
 const item=parts[type][index]
 active[type]=index;displayPart(type,index);if(!atTitle&&!home.active)witnessChange(type)
 try{if(!replayState)gameStorage.setItem(storageKey(type),item.id)}catch{persistent=false}
 if(atTitle){const hero=cut.cast[0];hero[type]=index;dress(hero);return}
 const notice=byId('toast')
 notice.textContent=[type==='head'?'頭部':'衣装',item.label,outfitBonus(item)].filter(Boolean).join('　')
 notice.classList.add('show');clearTimeout(timer)
 timer=setTimeout(()=>notice.classList.remove('show'),1400)
}
let editLook=active
function availableLooks(type){
 return parts[type].map((_,i)=>i).filter(i=>hasLook(type,i))
}
function cycleLook(type,index,step){
 const owned=availableLooks(type)
 return owned[(owned.indexOf(index)+step+owned.length)%owned.length]
}
function switchTab(type){
 if(home.active)type='outfit'
 tab=type
 const other=type==='outfit'?'head':'outfit'
 tabs[type].setAttribute('aria-pressed','true')
 tabs[other].setAttribute('aria-pressed','false')
 const items=parts[type],list=byId('outfits')
 closet.dataset.part=type
 const owned=availableLooks(type)
 byId('owned').textContent='獲得済み   /   '+String(owned.length).padStart(2,'0')
 list.replaceChildren()
 owned.forEach((i,row)=>{
  const item=items[i]
  const button=document.createElement('button')
  button.className='kit'
  button.innerHTML='<img alt=""><div><small></small></div><span></span>'
  button.querySelector('img').src=item.views[editLook[other]]
  button.querySelector('small').textContent='NO. '+String(row+1).padStart(2,'0')+'　'+outfitBonus(item)
  button.querySelector('div').append(item.label)
  button.querySelector('span').textContent=editLook[type]===i?(type==='head'?'使用中':'着用中'):''
  button.onclick=()=>previewKit(i)
  button.ondblclick=()=>exitWardrobe(true)
  list.append(button)
 })
 previewKit(editLook[type])
}
function previewKit(index){
 const items=parts[tab],other=tab==='outfit'?'head':'outfit'
 const row=availableLooks(tab).indexOf(index)
 if(row<0)return
 pick=index
 const buttons=byId('outfits').children
 for(let i=0;i<buttons.length;i++)buttons[i].setAttribute('aria-pressed',i===row)
 byId('portrait').src=items[pick].views[editLook[other]]
 byId('portrait').alt=items[pick].label
 byId('apply').textContent=pick===editLook[tab]?(atTitle?'タイトルに戻る':'一覧に戻る'):tab==='head'?'この頭部に変更する':'この衣装に着替える'
 buttons[row].scrollIntoView({block:'nearest'})
}
function enterWardrobe(s){
 editLook=s
 byId('wardtitle').textContent=s===active?'主人公の外見':'分身 '+(squad.indexOf(s)+1)+' の外見'
 keys={};byId('toast').classList.remove('show')
 queued=false;closet.showModal();switchTab(tab)
 byId('apply').focus({preventScroll:true})
}
function exitWardrobe(confirm){
 if(!closet.open)return
 if(confirm&&changeLook(editLook,tab,pick)===false)return
 closet.close();keys={};last=start=performance.now();count=0
}
tabs.outfit.onclick=()=>switchTab('outfit')
tabs.head.onclick=()=>switchTab('head')
byId('apply').onclick=()=>exitWardrobe(true)
byId('closeBag').onclick=()=>exitWardrobe(false)
closet.oncancel=e=>{e.preventDefault();exitWardrobe(false)}
function outfitKey(e){
 if(!ready||e.altKey||e.ctrlKey||e.metaKey)return false
 const shortcut={KeyF:'outfit',KeyH:'head'}[e.code]
 if(closet.open){
  if(e.code==='Tab')return true
  e.preventDefault()
  if(e.repeat)return true
  if(['Escape','KeyI','KeyB'].includes(e.code))exitWardrobe(false)
  else if(['Enter','Space','NumpadEnter'].includes(e.code))exitWardrobe(document.activeElement!==byId('closeBag'))
  else if(e.code==='ArrowLeft'||e.code==='ArrowRight')switchTab(tab==='outfit'?'head':'outfit')
  else if(e.code==='ArrowUp')previewKit(cycleLook(tab,pick,-1))
  else if(e.code==='ArrowDown')previewKit(cycleLook(tab,pick,1))
  else if(shortcut){
   if(tab!==shortcut)switchTab(shortcut)
   previewKit(cycleLook(tab,pick,1))
  }
  if(closet.open&&(e.code.startsWith('Arrow')||shortcut))byId('apply').focus({preventScroll:true})
  return true
 }
 if(!shortcut)return false
 e.preventDefault()
 if(!e.repeat)changeLook(active,shortcut,cycleLook(shortcut,active[shortcut],1))
 return true
}

function poseTools(rig){
 const Q=T.Quaternion
 const pos=b=>b.getWorldPosition(new V()),rot=b=>b.getWorldQuaternion(new Q())
 const local=(b,q)=>b.quaternion.copy(rot(b.parent).invert().multiply(q))
 const turn=(b,x,y,z)=>local(b,new Q().setFromEuler(new T.Euler(x,y,z)).multiply(rot(b)))
 const aim=(b,child,to)=>local(b,new Q().setFromUnitVectors(pos(child).sub(pos(b)).normalize(),to.sub(pos(b)).normalize()).multiply(rot(b)))
 const frame=(a,b)=>{
  const y=a.normalize(),z=new V().crossVectors(b,y).normalize()
  return new Q().setFromRotationMatrix(new T.Matrix4().makeBasis(new V().crossVectors(y,z),y,z))
 }
 function arm(side,wrist,pole,direction,index){
  const a=rig['Arm'+side],e=rig['Elbow'+side],h=rig['Hand'+side]
  const finger=f=>pos(rig[f+'1'+side])
  const hand=frame(finger('Middle').sub(pos(h)),finger('Index').sub(finger('Little')))
  const target=frame(direction,index).multiply(hand.invert()).multiply(rot(h))
  const origin=pos(a),axis=wrist.clone().sub(origin)
  const l=pos(e).distanceTo(origin),r=pos(h).distanceTo(pos(e))
  const d=Math.min(axis.length(),l+r-.0001),along=(d*d+l*l-r*r)/(2*d)
  axis.normalize()
  pole.addScaledVector(axis,-pole.dot(axis)).normalize()
  aim(a,e,origin.addScaledVector(axis,along).addScaledVector(pole,Math.sqrt(Math.max(0,l*l-along*along))))
  aim(e,h,wrist)
  local(h,target)
  const silk=rig["Silk"+side]
  const hang=new V(0,1,0).applyQuaternion(rot(silk))
  local(silk,new Q().setFromUnitVectors(hang,new V(side==="L"?.28:-.28,-1,-.18).normalize()).multiply(rot(silk)))
  for(const f of ['Index','Middle','Ring','Little'])for(let i=1;i<=3;i++)
   rig[f+i+side].quaternion.slerp(new Q(),i===1?.12:.58)
 }
 return {pos,turn,arm,frame,rot,local}
}
/* Pose library generated from the live rig at idle. Each fighter has independent blend state. */
function makeGestures(){
 const Q=T.Quaternion, bones=parts.outfit[0].mesh.skeleton.bones
 const rig=Object.fromEntries(bones.map(b=>[b.name,b]))
 const model=actor.children[0], base=bones.map(b=>b.quaternion.clone())
 const old=actor.rotation.y
 actor.rotation.y=0
 const {pos,turn,arm}=poseTools(rig)
 function pose(kind,v){
  if(kind===1){
   turn(rig.Spine,.11-.17*v,.2-.44*v,.06-.11*v)
   turn(rig.Head,.03,-.17+.38*v,-.12+.18*v)
   arm('R',pos(rig.Head).add(new V(-.087,-.102,.169).lerp(new V(-.22,-.126,.397),v)),
       new V(-.36,-1,.22),new V(.53,.81,-.16).lerp(new V(.09,.21,1),v),new V(-1,.35,.06))
   turn(rig.ArmL,-.16,.02,.17+v*.16)
  }else if(kind===2){
   turn(rig.Spine,-.075,.13,.22+.055*v)
   turn(rig.Head,-.05,-.19,-.31)
   turn(rig.ThighL,-.64-.22*v,.18,.36)
   turn(rig.ShinL,1.66+.31*v,0,-.16)
   turn(rig.FootL,.27,0,0)
   for(const s of [-1,1])arm(s>0?'L':'R',pos(rig.Head).add(new V(.134*s,.103+.03*v,-.135)),
     new V(s,.22+.22*v,.18),new V(-s,.42,-.2),new V(0,1,0))
  }else{
   turn(rig.Spine,.17+.37*v,0,0)
   turn(rig.Head,-.12-.33*v,0,0)
   for(const s of [-1,1])arm(s>0?'L':'R',pos(rig.Head).add(new V((.117+.015*v)*s,-.103,.169+.012*v)),
     new V(.46*s,-1,.18),new V(-.59*s,.79,.11),new V(s,.61,.12))
  }
  const result=bones.map(b=>b.quaternion.clone())
  bones.forEach((b,i)=>b.quaternion.copy(base[i]))
  return result
 }
 const poses=[null,...[1,2,3].map(k=>[pose(k,0),pose(k,1)])]
 actor.rotation.y=old
 return gestureLayer(bones,poses)
}
function gestureLayer(bones,poses){
 const rig=Object.fromEntries(bones.map(b=>[b.name,b]))
 const saved=bones.map(()=>new T.Quaternion()),tmp=new T.Quaternion()
 let applied=false
 function restore(){
  if(applied)bones.forEach((b,i)=>b.quaternion.copy(saved[i]))
  applied=false
 }
 function play(k,t){
  restore()
  const [rise,start,end,hold,duration]=[null,[.19,.24,.43,.47,.69],[.35,.32,.65,.98,1.36],[.25,.25,.49,.71,1.05]][k]
  const weight=ease(t/rise)*ease((duration-t)/(duration-hold))
  const alpha=ease((t-start)/(end-start))
  const [a,b]=poses[k]
  bones.forEach((bone,i)=>{
   saved[i].copy(bone.quaternion)
   if(k!==2&&/^(Hips|Thigh|Shin|Foot)/.test(bone.name))return
   bone.quaternion.slerp(tmp.slerpQuaternions(a[i],b[i],alpha),weight)
  })
  applied=true
 }
 return {play,restore,rig,forSkeleton:sk=>gestureLayer(sk.bones,poses)}
}


const attackBar=Array.from(document.querySelectorAll('#attacks span'))
const attackKeys=['Digit1','Digit2','Digit3','Digit4','Digit9']
const rangeKeys=[null,'kissRange','poseRadius','breathRange','sealRange','dreamRadius']
const intervals=[0,.7,5,2,20,30],durations=[0,.69,1.36,1.05],releaseAt=[0,.375,.39,.32]
const cooldown=intervals.map(()=>0)
let gestures,selectedAttack=1,cast=null,queued=false
function extraAttackKey(){
 return config.map.KeyJ==='KeyJ'&&!Object.values(config.map).includes('KeyE')
}
function attackPrompt(){
 const range=(selectedAttack===2||selectedAttack===5?'　半径 ':'　射程 ')+tuning[rangeKeys[selectedAttack]]+'m'
 document.querySelector('#attacks div').textContent=(extraAttackKey()?'E / J':binding('KeyJ'))+' で攻撃'+range+'　妖力 '+tuning['castCost'+selectedAttack]
}
function chooseAttack(k){
 if(selectedAttack!==k)queued=false
 selectedAttack=k
 attackBar.forEach((s,i)=>s.classList.toggle('chosen',i+1===k))
 attackPrompt()
}
function attackKey(e){
 if(!ready||menu.open||closet.open||e.altKey||e.ctrlKey||e.metaKey)return false
 // Track the shortcut independently so releasing E never cancels a held J.
 if(e.code==='KeyJ'||(e.code==='KeyE'&&extraAttackKey())){
  e.preventDefault()
  // Recover a missed initial press during a run, but never retrigger a cut.
  const running=keys.ShiftLeft&&(keys.KeyW||keys.KeyS||keys.KeyA||keys.KeyD)
  if(!e.repeat||(running&&selectedAttack<=3&&!keys[e.code])){
   keys[e.code]=true
   beginCast()
  }
  return true
 }
 const skill=attackKeys.indexOf(e.code)+1
 if(!skill)return false
 if(!e.repeat)chooseAttack(skill)
 return true
}
function updateBar(){
 attackBar.forEach((s,i)=>{
  const left=cooldown[i+1],label=left?(Math.ceil(left*10)/10).toFixed(1):''
  if(s.lastChild.textContent!==label)s.lastChild.textContent=label
  if(left||s.dataset.running==='1'){
   s.style.setProperty('--left',100*left/intervals[i+1]+'%')
   s.dataset.running=left?'1':'0'
  }
 })
}
function beginCast(){
 if(ward.active)return wardCaught()
 const k=selectedAttack
 if(!ready||cooldown[k]||(k===2&&jumpTime>=0))return
 if(cast){if(k!==cast.k)queued=true;return}
 if(k>=4){startSpecial(k);return}
 if(!usePower(tuning['castCost'+k])){queued=false;return}
 queued=false;cast={k,time:0,fired:false}
 if(k===2){
  heroGroundSpeed=pace=stroll=0
  transformFX('outfit')
  displayPart('outfit',active.outfit)
 }
 cooldown[k]=intervals[k]
}
function advanceCast(dt){
 gestures.restore()
 for(let i=1;i<cooldown.length;i++)cooldown[i]=cooldown[i]<=dt+1e-8?0:cooldown[i]-dt
 if(cast){
  cast.time+=dt
  if(cast.time>=durations[cast.k])finishCast()
 }
 if(!cast&&(keys.KeyJ||keys.KeyE&&extraAttackKey()||queued))beginCast()
 updateBar()
}
function finishCast(showFX=true){
 const wasPose=cast?.k===2
 cast=null
 if(wasPose){
  if(showFX)transformFX('outfit')
  displayPart('outfit',active.outfit)
 }
}
function resetCast(){
 gestures?.restore();finishCast(life.down);queued=false
 cooldown.fill(0,0,4);chooseAttack(1);updateBar()
 for(const fx of bursts)recycle(fx)
 bursts.length=0
}
// Shared canvas sprites, generated once. Sizes and flight distances are in metres.
function stamp(kind){
 const c=document.createElement('canvas');c.width=c.height=128
 const g=c.getContext('2d')
 const glow=g.createRadialGradient(64,64,0,64,64,64)
 glow.addColorStop(0,'#fff7fb');glow.addColorStop(.46,'#ff8acbbc');glow.addColorStop(1,'#ff489400')
 g.fillStyle=glow;g.fillRect(0,0,128,128)
 if(kind==='heart'){
  const grad=g.createLinearGradient(0,20,0,111)
  grad.addColorStop(0,'#ffbbdc');grad.addColorStop(.46,'#ff428c');grad.addColorStop(1,'#d81565')
  g.fillStyle=grad;g.strokeStyle='#fff2fd';g.lineWidth=4
  g.beginPath();g.moveTo(64,109);g.bezierCurveTo(-40,38,37,-2,64,39);g.bezierCurveTo(91,-2,168,38,64,109);g.fill();g.stroke()
  g.beginPath();g.ellipse(35,40,10,5,-.8,0,7);g.fillStyle='white';g.fill()
 }else if(kind==='star'){
  g.beginPath();g.moveTo(64,1)
  for(let i=0;i<4;i++){g.quadraticCurveTo(65,63,127,64);g.translate(64,64);g.rotate(Math.PI/2);g.translate(-64,-64)}
  g.fillStyle='white';g.fill()
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 return tex
}
const stamps={heart:stamp('heart'),mist:stamp('mist'),star:stamp('star')}
const bursts=[],pool=[],circle=new T.RingGeometry(.987,1,128)
function particle(fx,type){
 let o
 if(type==='ring'){
  o=new T.Mesh(circle,new T.MeshBasicMaterial({color:0xff86bc,transparent:true,depthWrite:false,side:T.DoubleSide}))
  o.rotation.x=-Math.PI/2
 }else{
  o=pool.pop()||new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false,fog:false}))
  o.material.map=stamps[type];o.material.rotation=0
  o.material.color.set(type==='mist'?0xff82bf:0xffffff)
  o.renderOrder=type==='mist'?1:2
 }
 scene.add(o);fx.items.push(o)
 return o
}
function recycle(fx){
 for(const o of fx.items){
  scene.remove(o)
  if(o.isSprite)pool.push(o)
  else o.material.dispose()
 }
}
function sizeParticle(o,size,alpha){
 o.scale.setScalar(size)
 o.material.opacity=clamp(alpha,0,1)
 o.visible=alpha>0
}
const sight=new T.Ray(),contact=new V()
function reach(origin,direction,range){
 sight.set(origin,direction)
 for(const b of occluders){
  if(b.containsPoint(origin))return 0
  if(sight.intersectBox(b,contact))range=Math.min(range,contact.distanceTo(origin))
 }
 if(direction.y<0)range=Math.min(range,Math.max(0,-origin.y/direction.y))
 return range
}
// Choose in order of ground distance, skipping soldiers behind cover.
function exposedGuard(origin,range=Infinity){
 const candidates=[]
 for(const g of guards){
  if(!g.hp)continue
  const dx=g.pos.x-origin.x,dz=g.pos.z-origin.z,d2=dx*dx+dz*dz
  if(d2<=range*range)candidates.push({g,d2})
 }
 candidates.sort((a,b)=>a.d2-b.d2)
 for(const {g} of candidates)if(clearPath3(origin,g.pos.clone().setY(1.14)))return g
 return null
}
function outfitMp(caster){
 return parts.outfit[caster.outfit].mpMultiplier??1
}
function attackPower(fx){
 const [hp,mp]=attackDamage[fx.k]
 return [hp,mp*(fx.mpMultiplier??1)]
}
function resolveAttack(fx,prev){
 if(fx.k===1){
  if(fx.hit)return
  // Sweep just the travelled segment. Array order must not decide which
  // person blocks a shot when several are within the same frame.
  const start=Math.min(prev*fx.speed,fx.range),end=Math.min(fx.age*fx.speed,fx.range)
  const a=fx.origin.clone().addScaledVector(fx.dir,start)
  const ray=new T.Ray(a,fx.dir),bounds=new T.Box3(),hit=new V()
  let target=null,nearest=Infinity
  for(const g of guards.concat(citizens)){
   if(g.hp===0)continue
   const {x,z}=g.pos
   if(fx.firedFrom.distanceToSquared(g.pos)>fx.limit**2+1e-8)continue
   bounds.min.set(x-.38,0,z-.38);bounds.max.set(x+.38,1.87,z+.38)
   let d=start
   if(!bounds.containsPoint(a)){
    if(!ray.intersectBox(bounds,hit))continue
    d+=a.distanceTo(hit)
   }
   if(d<=end+.001&&d<nearest){target=g;nearest=d}
  }
  if(target){
   fx.range=Math.min(fx.range,nearest)
   fx.life=fx.age+.26
   target.damage(fx)
  }
  return
 }
 // A pose or breath lasts several frames, but hits each soldier only once.
 const victims=fx.victims??=new Set()
 for(const g of guards.concat(citizens)){
  if(g.hp===0||victims.has(g))continue
  if(fx.k===2){
   if(fx.origin.distanceToSquared(g.pos)>fx.range**2+1e-8)continue
  }else{
   let touched=false
   for(const src of fx.sources){
    if(!src)continue
    const u=(fx.age-src.delay)/.69
    if(u<0||prev>src.delay+.69)continue
    const x=g.pos.x-src.p.x,z=g.pos.z-src.p.z,d=x*src.v.x+z*src.v.z
    if(d<0||d>src.length+1e-8||d>src.length*Math.min(1,u)+.25)continue
    if(Math.abs(x*src.v.z-z*src.v.x)>.38+d*.21)continue
    if(clearPath3(src.p,g.pos.clone().setY(1.2))){touched=true;break}
   }
   if(!touched)continue
  }
  victims.add(g)
  g.damage({k:fx.k,clone:fx.clone,owner:fx.owner,firedFrom:fx.firedFrom,mpMultiplier:fx.mpMultiplier,hit:false})
 }
}
function breathOrigin(fx){
 if(fx.clone&&!fx.owner)return
 if(fx.owner){
  fx.owner.layer.rig.Head.getWorldPosition(fx.origin)
  fx.dir.subVectors(fx.aim,fx.origin).setY(0).normalize()
 }else{
  gestures.rig.Head.getWorldPosition(fx.origin)
  fx.dir.set(-Math.sin(yaw),0,-Math.cos(yaw))
 }
 fx.origin.y+=.04
 fx.origin.addScaledVector(fx.dir,.17)
 const caster=fx.owner?fx.owner.root.position:p
 const offset=(fx.origin.x-caster.x)*fx.dir.x+(fx.origin.z-caster.z)*fx.dir.z
 fx.range=reach(fx.origin,fx.dir,Math.max(0,fx.limit-offset))
}
// Lock once at release, within 11% of viewport height around the reticle.
function kissLock(fx){
 cam.updateMatrixWorld()
 let best=.22**2,target=null
 for(const g of guards){
  if(!g.hp||g.pos.distanceToSquared(fx.firedFrom)>fx.limit**2)continue
  const chest=g.pos.clone().setY(1.2),screen=chest.clone().project(cam)
  const score=(screen.x*cam.aspect)**2+screen.y**2
  if(Math.abs(screen.z)>1||score>=best)continue
  if(!clearPath3(cam.position,chest)||!clearPath3(fx.origin,chest))continue
  target=g;best=score
 }
 return target
}
function guideKiss(fx,prev){
 const g=fx.lock,d=prev*fx.speed
 if(!g||fx.hit||d>=fx.range)return
 const tip=fx.origin.clone().addScaledVector(fx.dir,d)
 const chest=g.pos.clone().setY(1.2)
 if(!g.hp||chest.distanceToSquared(fx.lastAim)>4||
    g.pos.distanceToSquared(fx.firedFrom)>fx.limit**2||!clearPath3(tip,chest)){
  fx.lock=null
  return
 }
 fx.lastAim.copy(chest)
 // Pivot the swept ray at the current tip, keeping cumulative travel and trail timing.
 if(tip.distanceToSquared(chest)<1e-8)return
 fx.dir.subVectors(chest,tip).normalize()
 fx.origin.copy(tip).addScaledVector(fx.dir,-d)
 fx.range=d+reach(tip,fx.dir,fx.limit-d)
 fx.life=fx.range/fx.speed+.26
}
function emitAttack(k,owner=null){
 const cue=['','kiss','pose','breath'][k]
 if(owner)playCloneSound(cue,owner)
 else playCue(cue)
 const fx={k,owner,clone:!!owner,age:0,items:[],origin:p.clone(),dir:cam.getWorldDirection(new V()),limit:tuning[rangeKeys[k]]}
 // The projectile may arrive after its caster moves or is dismissed.
 fx.firedFrom=(owner?owner.root.position:p).clone()
 fx.mpMultiplier=outfitMp(owner??active)
 if(owner)fx.aim=owner.enemy.pos.clone()
 const {HandR}=owner?owner.layer.rig:gestures.rig
 if(k===1){
  const aim=owner?fx.aim.setY(1.14):cam.position.clone().addScaledVector(fx.dir,reach(cam.position,fx.dir,Math.max(50,fx.limit+10)))
  HandR.getWorldPosition(fx.origin)
  if(!owner)fx.origin.addScaledVector(fx.dir,.1)
  if(!owner&&(fx.lock=kissLock(fx))){
   fx.lastAim=fx.lock.pos.clone().setY(1.2)
   aim.copy(fx.lastAim)
  }
  const line=aim.sub(fx.origin)
  if(owner||fx.lock||line.dot(fx.dir)>.1)fx.dir.copy(line).normalize()
  fx.range=reach(fx.origin,fx.dir,fx.limit)
  fx.speed=tuning.kissSpeed
  fx.life=fx.range/fx.speed+.26
  particle(fx,'heart')
  for(let i=0;i<15;i++)particle(fx,i%3?'star':'heart')
 }else if(k===2){
  fx.range=fx.limit
  fx.life=1.55
  particle(fx,'ring');particle(fx,'ring')
  for(let i=0;i<96;i++)particle(fx,i%3?'heart':'star')
 }else{
  breathOrigin(fx)
  fx.sources=[]
  fx.life=1.02
  for(let i=0;i<(owner?32:68);i++)particle(fx,i%6?'mist':'star')
 }
 bursts.push(fx)
}
function showAttack(fx){
 const {k,items,age:t,origin,dir,range}=fx
 if(k===3&&fx.sources.length<items.length)breathOrigin(fx)
 for(let i=0;i<items.length;i++){
  const o=items[i],a=i*2.39996
  const x=Math.cos(a),z=Math.sin(a)
  o.position.copy(origin)
  if(k===1){
   const after=Math.max(0,t-range/fx.speed),delay=i*.011
   const d=clamp((t-delay)*fx.speed,0,range)
   o.position.addScaledVector(dir,d)
   const r=i?(.06+.012*i+after*2):0
   o.position.x+=r*x;o.position.y+=r*z+after*.54
   o.material.rotation=.23*Math.sin(a+t*10)
   sizeParticle(o,i?.18-i*.006:.55+after*1.6,(t>=delay?1:0)*(1-after/.26)*(1-i*.05))
  }else if(k===2){
   if(i<2){
    const u=clamp((t-.14*i)/.83,0,1)
    o.position.y=.043
    sizeParticle(o,range*(1-(1-u)**2),.93*ease((1.44-t)/.54))
   }else{
    const ratio=Math.pow((i-1)/96,.69),r=range*ratio,u=clamp(t-ratio*.52,0,1)
    o.position.x+=x*r;o.position.z+=z*r;o.position.y=.09+u*(1.85+.6*x)
    o.material.rotation=.34*Math.sin(a+u*6)
    sizeParticle(o,(.32+.29*Math.abs(z))*ease(u*5),ease(u*7)*ease((1-u)*3)*ease((o.position.distanceTo(cam.position)-1.25)/1.85))
   }
  }else{
   const delay=i*(fx.clone?.0102:.0048),u=clamp((t-delay)/.69,0,1)
   if(t<delay){o.visible=false;continue}
   // Each wisp leaves the moving mouth, then travels independently.
   const src=fx.sources[i]??={p:origin.clone(),v:dir.clone(),length:fx.range,delay}
   const r=(.02+u*.182*src.length)*(.68+.32*Math.sin(17*i))
   o.position.copy(src.p).addScaledVector(src.v,src.length*u)
   o.position.x+=src.v.z*r*x;o.position.z-=src.v.x*r*x;o.position.y+=Math.min(1,r)*z+.22*u*u
   sizeParticle(o,i%6?(.21+1.68*u):.18+.12*u,(i%6?.46:1)*ease(u*9)*ease((1-u)*3))
  }
 }
}
function tickAttacks(dt){
 if(cast)gestures.play(cast.k,cast.time)
 for(let i=bursts.length-1;i>=0;i--){
  const fx=bursts[i]
  if(fx.lock)guideKiss(fx,fx.age)
  fx.age+=dt
  if(fx.age>=fx.life){recycle(fx);bursts.splice(i,1)}
  else {showAttack(fx);resolveAttack(fx,fx.age-dt)}
 }
 if(!cast)return
 if(!cast.fired&&cast.time>=releaseAt[cast.k]){
  cast.fired=true;emitAttack(cast.k);const fx=bursts.at(-1);showAttack(fx);resolveAttack(fx,0)
 }
}



const menu=byId('summon'),saveSlots='kogei.clones.v1'
let saved=[],persistent=true
try{saved=JSON.parse(gameStorage.getItem(saveSlots)||'[]')}catch{}
const squad=Array.from({length:4},(_,i)=>{
 const old=saved?.[i],slot={selected:old?.selected??(i===0),live:false}
 for(const key of ['head','outfit']){
  const idx=parts[key].findIndex(x=>x.id===old?.[key])
  slot[key]=Math.max(0,idx)
 }
 return slot
})
function remember(){
 try{if(!replayState)gameStorage.setItem(saveSlots,JSON.stringify(squad.map(s=>({selected:s.selected,head:parts.head[s.head].id,outfit:parts.outfit[s.outfit].id}))))}catch{persistent=false}
}
function createDouble(s,index){
 const mats=[]
 gestures.restore()
 const original=actor.children[0],body=original.clone(true),refs=new Map()
 function pair(src,dst){refs.set(src,dst);src.children.forEach((o,i)=>pair(o,dst.children[i]))}
 pair(original,body)
 // The temporary pose costume belongs only to the player.
 if(dreamStage.poseDress)refs.get(dreamStage.poseDress)?.removeFromParent()
 const ref=parts.head[0].mesh.skeleton
 const sk=new T.Skeleton(ref.bones.map(b=>refs.get(b)),ref.boneInverses)
 for(const key of ['head','outfit'])for(const item of parts[key]){
  const mesh=refs.get(item.mesh)
  mesh.bind(sk,item.mesh.bindMatrix)
  mesh.material=copyAppearanceMaterial(item.mesh.material)
  mats.push(mesh.material)
 }
 body.position.set(0,.951*scale,0)
 const root=new T.Group(),shade=shadow.clone()
 shade.material=shadow.material.clone();shade.material.opacity=.4;shade.scale.setScalar(.94);shade.position.set(0,.021,0)
 const ring=new T.Mesh(new T.RingGeometry(.371,.386,48),new T.MeshBasicMaterial({color:0xff90be,transparent:true,opacity:.87}))
 ring.rotation.x=-Math.PI/2;ring.position.y=.025
 root.add(body,shade,ring);scene.add(root)
 const anim=new T.AnimationMixer(body)
 const actions={}
 for(const name of ['Idle','Walk','Run','Crouch','CrouchWalk']){
  const action=actions[name]=anim.clipAction(clips[name].getClip())
  action.play().setEffectiveWeight(name==='Idle'?1:0)
  action.paused=!['Idle','Crouch'].includes(name)
 }
 anim.update(index*.69)
 Object.assign(s,{refs,root,anim,ring,sk,mats,actions,previous:new V(),bias:index%2?1:-1})
}
function dress(s){
 for(const key of ['head','outfit'])parts[key].forEach((item,i)=>s.refs.get(item.mesh).visible=i===s[key])
}
function place(pos,used){
 if(Math.max(Math.abs(pos.x),Math.abs(pos.z))>walkLimit-.09||used.some(v=>v.distanceTo(pos)<1.02))return false
 for(const b of walls){
  if(pos.x>b.min.x-.08&&pos.x<b.max.x+.08&&pos.z>b.min.z-.08&&pos.z<b.max.z+.08)return false
 }
 const path=new T.Ray(p,new V().subVectors(pos,p).normalize()),pt=new V()
 path.origin=p.clone();path.origin.y=.5
 return !walls.some(b=>b.containsPoint(path.origin)?false:path.intersectBox(b,pt)&&pt.distanceTo(path.origin)<p.distanceTo(pos))
}
function notifyClone(msg){
 const box=byId('toast');box.textContent=msg;clearTimeout(timer);box.classList.add('show')
 timer=setTimeout(()=>box.classList.remove('show'),1750)
}
function spawnSelected(one=null){
 if(ward.active)return wardCaught()
 const list=one?[one]:squad.filter(s=>s.selected&&!s.live)
 if(!list.length){notifyClone(squad.every(s=>s.live)?'召喚上限は 4 体です':'Shift＋分身キーで分身を選択してください');return}
 const used=squad.filter(s=>s.live).map(s=>s.root.position),targets=[]
 for(let i=0;i<list.length;i++){
  const spread=(i-(list.length-1)/2)*1.30
  const local=new V(spread+(list.length%2?.86:-.30),0,-2.15)
  const world=v=>v.applyAxisAngle(up,yaw).add(p)
  let pos=world(local)
  if(!place(pos,used)){
   pos=null
   for(const radius of [2.2,1.35,3.1,4.2]){
    for(let j=0;j<36;j++){
     const a=Math.ceil(j/2)*(j%2?-1:1)*Math.PI/18
     const v=world(new V(Math.sin(a)*radius,0,-Math.cos(a)*radius))
     if(place(v,used)){pos=v;break}
    }
    if(pos)break
   }
  }
  if(!pos){const msg='広い場所に移動してから召喚してください';if(menu.open)byId('sumStatus').textContent=msg;else notifyClone(msg);return}
  targets.push(pos);used.push(pos)
 }
 if(!usePower(tuning.summonCost*list.length))return
 list.forEach((s,i)=>{
  if(!s.root)createDouble(s,squad.indexOf(s))
  s.layer??=gestures.forSkeleton(s.sk)
  s.hp=tuning.cloneHP;s.attack=null;s.reuse={1:0,3:0}
  dress(s);s.live=true;s.root.visible=true;s.root.position.copy(targets[i])
  hurtVoices[squad.indexOf(s)+1].remaining=0
  s.root.rotation.y=yaw+Math.atan2(.55-(i-(list.length-1)/2)*1.3,5)
  s.age=s.phase=s.speed=s.squat=0
  transformFX("head",s,i===0);transformFX("outfit",s,false)
 })
 resetScatter();witnessSummon()
 closeSummon();syncSlots();notifyClone('分身を '+list.length+' 体召喚')
}
function removeSlot(s,sound=true,silent=false){
 if(!s.live)return
 if(!silent){
  // Freeze the last pose so immediate re-summons cannot move the puff.
  const bones=s.sk.bones.map(b=>{
   const anchor=new T.Object3D()
   anchor.name=b.name
   b.getWorldPosition(anchor.position)
   return anchor
  })
  const pose={live:true,sk:{bones}}
  transformFX('head',pose,sound)
  transformFX('outfit',pose,false)
 }
 s.layer.restore();s.attack=null;s.enemy=null
 for(const fx of bursts)if(fx.owner===s)fx.owner=null
 forgetAttacker(s)
 s.live=false;s.root.visible=false;resetScatter()
}
function clearSquad(silent=false){squad.filter(s=>s.live).forEach((s,i)=>removeSlot(s,i===0,silent));syncSlots()}
// Expanded building footprints are shared with the player. The perimeter is
// handled as one square so that gaps in decorative wall panels never count.
let following=true,scattering=false
const blocks=walls
let edgeLimit=walkLimit-.03,spacing=.92
function passable(a,b){
 if(Math.max(Math.abs(b.x),Math.abs(b.z))>walkLimit+.001)return false
 const dx=b.x-a.x,dz=b.z-a.z
 for(const box of blocks){
  const x0=box.min.x+.00001,x1=box.max.x-.00001,z0=box.min.z+.00001,z1=box.max.z-.00001
  if((a.x<=x0&&b.x<=x0)||(a.x>=x1&&b.x>=x1)||(a.z<=z0&&b.z<=z0)||(a.z>=z1&&b.z>=z1))continue
  let lo=0,hi=1
  if(dx!==0){
   lo=Math.max(lo,((dx>0?x0:x1)-a.x)/dx)
   hi=Math.min(hi,((dx>0?x1:x0)-a.x)/dx)
  }
  if(dz!==0){
   lo=Math.max(lo,((dz>0?z0:z1)-a.z)/dz)
   hi=Math.min(hi,((dz>0?z1:z0)-a.z)/dz)
  }
  if(lo<hi)return false
 }
 return true
}
let corners=[],routes,costs
function buildRoutes(){
 corners=[]
for(const box of blocks){
 for(const x of [box.min.x-.085,box.max.x+.085])for(const z of [box.min.z-.085,box.max.z+.085]){
  const v=new V(x,0,z)
  if(passable(v,v))corners.push(v)
 }
}
routes=corners.map(a=>corners.map(b=>passable(a,b)?a.distanceTo(b):Infinity))
for(let k=0;k<corners.length;k++)for(const row of routes)for(let j=0;j<row.length;j++)row[j]=Math.min(row[j],row[k]+routes[k][j])
costs=new Float64Array(corners.length)
 routeOrigin.set(Infinity,0,Infinity)
}
const routeOrigin=new V(99,0,99)
// Ground units can approach a raised target from any accessible side.
const routeEnds=[]
function updateRoutes(destination=p){
 if(routeOrigin.equals(destination))return
 routeOrigin.copy(destination);costs.fill(Infinity)
 routeEnds.length=0
 for(const wall of walls)if(wall.platform&&wall.containsPoint(destination)){
  for(const axis of ['x','z'])for(const side of [-1,1]){
   const q=destination.clone()
   q[axis]=(side<0?wall.min:wall.max)[axis]+side*.06
   if(passable(q,q))routeEnds.push(q)
  }
 }
 for(const goal of routeEnds.length?routeEnds:[destination])for(let k=0;k<corners.length;k++)if(passable(corners[k],goal)){
  const end=goal.distanceTo(corners[k])
  for(let j=0;j<costs.length;j++)costs[j]=Math.min(costs[j],routes[k][j]+end)
 }
}
function waypoint(pos,destination=p){
 if(passable(pos,destination))return destination
 let best=Infinity,goal=null
 for(const q of routeEnds){
  const d=q.distanceTo(pos)
  if(d<best&&passable(pos,q)){best=d;goal=q}
 }
 for(let i=0;i<costs.length;i++){
  const d=costs[i]+pos.distanceTo(corners[i])
  if(d<best&&passable(pos,corners[i])){best=d;goal=corners[i]}
 }
 return goal
}

function yieldSpace(leader,next,live,depth=0){
 if(depth>=live.length)return false
 const pos=leader.root.position
 for(const other of live){
  const v=other.root.position
  if(other===leader||next.distanceTo(v)>=spacing)continue
  if(other.rank<=leader.rank)return false
  const angle=Math.atan2(v.x-next.x,v.z-next.z)
  const amount=spacing-next.distanceTo(v)+.0002
  const push=new V()
  let ok=false
  for(const side of [0,1,-1,2,-2]){
   const dir=angle+side*.59,d=amount/Math.cos(side*.59)
   push.set(v.x+Math.sin(dir)*d,0,v.z+Math.cos(dir)*d)
   if(Math.max(Math.abs(push.x),Math.abs(push.z))>edgeLimit||blocks.some(b=>b.containsPoint(push))||!passable(v,push)||push.distanceTo(p)<.80||push.distanceTo(pos)<spacing)continue
   if(depth<2&&yieldSpace(other,push,live,depth+1)||live.every(t=>t===other||push.distanceTo(t.root.position)>=spacing)){
    v.copy(push);other.moved=true;ok=true;break
   }
  }
  if(!ok)return false
 }
 return live.every(o=>o===leader||next.distanceTo(o.root.position)>=spacing)
}
function moveFollower(s,dt,live,destination=p){
 const pos=s.root.position,goal=waypoint(pos,destination)
 if(!goal)return
 const dist=pos.distanceTo(goal),direct=goal===destination||routeEnds.includes(goal)
 const stop=destination===s.pursuit?Math.min(1.56,cloneReach()*.92):1.56
 const retreat=direct&&dist<Math.min(1.03,stop)
 const gap=direct?(retreat?Math.min(1.05,stop)-dist:dist-stop):dist
 if(gap<.018)return
 const desired=retreat?2.7:direct?Math.min(6.25,Math.max(.55,gap*3.65)):5.9
 const travel=Math.min(gap,dt*desired)
 const aim=Math.atan2(goal.x-pos.x,goal.z-pos.z)+(retreat?Math.PI:0)
 const next=new V()
 let best=-Infinity,bx=pos.x,bz=pos.z
 for(const step of [0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6]){
  const angle=aim+step*s.bias*.28
  next.set(pos.x+Math.sin(angle)*travel,0,pos.z+Math.cos(angle)*travel)
  if(destination!==p&&next.distanceTo(p)<Math.min(.8,pos.distanceTo(p)))continue
  if(blocks.some(b=>b.containsPoint(next)))continue; if(Math.max(Math.abs(next.x),Math.abs(next.z))>edgeLimit||!passable(pos,next))continue
  let score=Math.cos(step*.28)
  if(!direct&&!passable(next,goal))score-=.75
  for(const other of live){
   if(other===s)continue
   const there=other.root.position,d=next.distanceTo(there)
   if(d<spacing){score=-Infinity;break}
   if(d<1.2)score+=Math.min(1,(pos.distanceTo(there)-d)/travel)*(-.74*(1.2-d)/.28)
  }
  if(score>best){best=score;bx=next.x;bz=next.z}
  if(step===0&&score>=.999)break
 }
 if(best>.04)pos.set(bx,0,bz)
 else if(!retreat&&pos.distanceTo(p)>1.9){
  for(const turn of [0,.58,-.58,1.2,-1.2]){
   next.set(pos.x+Math.sin(aim+turn)*travel,0,pos.z+Math.cos(aim+turn)*travel)
   if(Math.max(Math.abs(next.x),Math.abs(next.z))<=edgeLimit&&!blocks.some(b=>b.containsPoint(next))&&passable(pos,next)&&yieldSpace(s,next,live)){pos.copy(next);break}
  }
 }
}
function stepGroup(live,dt){
 for(const s of live){
  const q=s.root.position,g=waypoint(q)
  s.moved=false
  s.rank=g?q.distanceTo(g)+(g===p||routeEnds.includes(g)?0:costs[corners.indexOf(g)]):Infinity
 }
 live.sort((a,b)=>a.rank-b.rank)
 for(const s of live)if(!s.moved&&s.age>.48)moveFollower(s,dt,live)
}
function face(s,angle,dt){
 const delta=angle-s.root.rotation.y
 s.root.rotation.y+=clamp(Math.atan2(Math.sin(delta),Math.cos(delta)),-dt*11,dt*11)
}
function animateDouble(s,dt){
 const {actions:a,root}=s
 const dx=root.position.x-s.previous.x,dz=root.position.z-s.previous.z
 const distance=Math.hypot(dx,dz),speed=distance/Math.max(.001,dt)
 if(distance>.0001&&!(autoAttack&&s.age>=.45&&cloneSight(s)))face(s,Math.atan2(dx,dz),dt)
 const smooth=1-Math.exp(-dt*15)
 s.speed+=(speed-s.speed)*smooth
 const run=clamp((s.speed-2.55)/1.85,0,1)
 const crouched=following&&s.speed<2.5?ease(low):0
 s.squat+=(crouched-s.squat)*smooth
 const pace=clamp(s.speed/.65,0,1)
 const stride=scale*T.MathUtils.lerp(T.MathUtils.lerp(.85/.52,1/.32,run),.5/.57,s.squat)
 s.phase=(s.phase+distance/stride)%1
 for(const action of [a.Walk,a.Run,a.CrouchWalk])action.time=s.phase*action.getClip().duration
 a.Idle.setEffectiveWeight((1-pace)*(1-s.squat))
 a.Walk.setEffectiveWeight(pace*(1-s.squat)*(1-run))
 a.Run.setEffectiveWeight(pace*(1-s.squat)*run)
 a.Crouch.setEffectiveWeight((1-pace)*s.squat)
 a.CrouchWalk.setEffectiveWeight(pace*s.squat)
 s.anim.update(dt)
}
const lastLeader=new V(99,0,99)
let quietTime=0
function tickSquad(dt){
 updateCloneSounds()
 const live=squad.filter(s=>s.live)
 if(!live.length)return
 if(lastLeader.distanceTo(p)>.02||live.some(s=>s.age<.5)){
  quietTime=0;lastLeader.copy(p)
 }
 const engaging=autoAttack&&guards.some(g=>g.hp>0)
 for(const s of live)s.enemy=engaging?exposedGuard(aimPoint(s,1.37),cloneReach()):null
 if(following&&!engaging)updateRoutes(p)
 for(const s of live){s.layer.restore();s.previous.copy(s.root.position);s.age+=dt}
 if(scattering&&dt>0)stepScatter(live,dt)
 // Small steps prevent crossing one another even on a slow frame.
 const steps=Math.max(1,Math.ceil(dt*90))
 if(following&&engaging&&dt>0)advanceToSight(live,steps,dt)
 else if(following&&dt>0&&quietTime<.38)for(let i=0;i<steps;i++){
  stepGroup(live,dt/steps)
 }
 if(live.every(s=>s.root.position.distanceTo(p)<3.65&&s.root.position.distanceTo(s.previous)<dt*.34))quietTime+=dt
 else quietTime=0
 const line=new V().subVectors(cam.position,p).setY(0),len=line.length()
 line.normalize()
 for(const s of live){
  animateDouble(s,dt)
  s.root.scale.setScalar(.04+.96*ease(s.age/.22))
  tickCloneCombat(s,dt)
  s.ring.scale.setScalar(1+.025*Math.sin(s.age*3))
  s.ring.material.color.setHex(scattering?0x60e6ea:following?0xff90be:0xffcb75)
  const rel=new V().subVectors(s.root.position,p)
  const between=rel.dot(line)
  const cross=Math.abs(rel.x*line.z-rel.z*line.x)
  const fade=between>.25&&between<len+.4?.16+.84*ease((cross-.22)/.55):1
  for(const m of s.mats)m.opacity=fade
 }
}
function flipScatter(){
 scattering=!scattering;following=!scattering
 quietTime=0;resetScatter();refreshHUD()
 notifyClone(scattering?'分身が散開します':'分身が再集合します')
}
function flipFollow(){
 quietTime=0;following=scattering?false:!following;scattering=false;resetScatter()
 refreshHUD()
 notifyClone(following?'分身が追従します':'分身はその場で待機します')
}
function refreshHUD(){
 const hud=byId('cloneHUD')
 hud.innerHTML='<div><b>'+binding('KeyB')+'</b>分身　'+squad.filter(s=>s.live).length+' / 4　　 '+(scattering?'散開中':following?'追従中':'待機中')+'</div><div class="tokens">'+squad.map((s,i)=>'<span class="'+(s.live?'here':s.selected?'queued':'')+'">'+binding('Digit'+(i+5))+(s.live?'<small>HP '+s.hp+'</small>':'')+'</span>').join('')+'</div><div class="order"><b>'+binding('KeyV')+'</b>自動攻撃　'+(autoAttack?'ON':'OFF')+'</div><div class="help"><b>'+binding('KeyG')+'</b>散開・再集合　<b>'+binding('KeyT')+'</b>追従・待機<br>Shift＋分身キーで選択・解除</div>'
}


function selectSlot(s){
 if(s.live)removeSlot(s)
 else s.selected=!s.selected
 remember();syncSlots()
}
function changeLook(s,key,index){
 if(!hasLook(key,index))return false
 if(s[key]===index)return
 if(s===active){
  if(ward.active){wardCaught();return false}
  if(equip(key,index)===false){syncSlots();powerWarning(tuning.changeCost);return false}
 }
 else{
  s[key]=index
  if(s.live&&key==='head')forgetAttacker(s,true)
  if(s.live)dress(s)
  remember()
 }
 syncSlots()
}
function setupSlots(){
 for(const [i,s] of [active,...squad].entries()){
  for(const key of ['head','outfit'])if(!hasLook(key,s[key]))s[key]=0
  const card=document.createElement('article')
  const hero=s===active,title=hero?'主人公':'分身 '+i
  card.setAttribute('aria-label',title)
  card.innerHTML=(hero?'<div class="heroName">主人公</div>':'<button class="choose"><em>分身 '+i+'</em><span></span></button>')+'<button class="shot"><img alt=""></button>'
  byId('squad').append(card)
  if(hero){
   card.id='heroCard'
   card.querySelector('.shot').ariaLabel='主人公の外見を拡大'
  }else s.card=card
  for(const button of card.querySelectorAll('button'))button.onclick=()=>hero?enterWardrobe(s):selectSlot(s)
  for(const key of ['head','outfit']){
   const label=document.createElement('label'),sel=document.createElement('select')
   label.textContent=key==='head'?'頭部':'衣装'
   if(key==='outfit'){
    const bonus=document.createElement('small')
    bonus.className='powerBonus';label.append(bonus)
   }
   sel.dataset.part=key
   sel.onchange=()=>changeLook(s,key,+sel.value)
   label.append(sel);card.append(label)
  }
  const detail=document.createElement('button')
  detail.className='detail';detail.textContent='拡大プレビュー'
  detail.setAttribute('aria-label',title+'の拡大プレビュー')
  detail.onclick=()=>enterWardrobe(s)
  card.append(detail)
 }
 refreshOwnedLooks()
}
function refreshOwnedLooks(){
 for(const sel of byId('squad').querySelectorAll('select[data-part]')){
  const key=sel.dataset.part
  sel.replaceChildren(...availableLooks(key).map(i=>new Option(parts[key][i].label,String(i))))
 }
 if(closet.open)switchTab(tab)
 syncSlots()
}
function toggleSquad(){
 const live=squad.some(s=>s.live)
 if(live&&(!menu.open||!squad.some(s=>s.selected&&!s.live))){
  clearSquad()
  if(!menu.open)notifyClone('分身を全解除')
 }else if(!menu.open||squad.some(s=>s.selected&&!s.live))spawnSelected()
}
function syncSlots(){
 const count=squad.filter(s=>s.live).length,n=squad.filter(s=>s.selected&&!s.live).length
 refreshHUD()
 byId('go').disabled=!n&&!count
 byId('go').textContent=n?n+' 体を'+(count?'追加':'')+'召喚　 '+binding('KeyQ'):count?'全解除　 '+binding('KeyQ'):'分身を選択'
 byId('allSlots').disabled=count===4
 byId('allSlots').textContent=n+count===4?'選択を外す':'全選択'
 byId('dismiss').hidden=!count||!n
 byId('sumStatus').textContent=persistent?'妖力 '+Math.floor(foxPower.value)+'　｜　変身 '+tuning.changeCost+'　召喚 '+tuning.summonCost+' / 体　｜　女性市民に近づき '+binding('KeyZ')+' で姿奪い':'保存できないため今回のみ有効'
 for(const [i,s] of [active,...squad].entries()){
  const c=s===active?byId('heroCard'):s.card
  if(!c)continue
  for(const sel of c.querySelectorAll('select'))sel.value=s[sel.dataset.part]
  c.querySelector('.powerBonus').textContent=outfitBonus(parts.outfit[s.outfit])
  const img=c.querySelector('img'),url=parts.outfit[s.outfit].views[s.head]
  if(img.getAttribute('src')!==url)img.src=url
  if(s===active)continue
  c.classList.toggle('selected',s.selected&&!s.live)
  c.querySelector('span').textContent=s.live?'HP '+s.hp+' × 解除':s.selected?'✓ 選択中':'＋ 選択'
  c.querySelector('span').classList.toggle('live',s.live)
  c.querySelector('.shot').ariaLabel='分身 '+i+(s.live?'を解除':'の選択切替')
 }
}
function openSummon(){
 if(!ready||closet.open)return
 keys={};byId('toast').classList.remove('show');syncSlots();queued=false;menu.showModal()
 byId('sumClose').focus({preventScroll:true});menu.scrollTop=0
}
function closeSummon(){
 if(!menu.open)return
 menu.close();keys={};count=0;start=last=performance.now()
}
byId('cloneHUD').onclick=openSummon
byId('go').onclick=toggleSquad
byId('sumClose').onclick=closeSummon
byId('returnGame').onclick=closeSummon
menu.oncancel=e=>{e.preventDefault();closeSummon()}
byId('dismiss').onclick=()=>clearSquad()
byId('allSlots').onclick=()=>{
 const value=squad.some(s=>!s.live&&!s.selected)
 for(const s of squad)if(!s.live)s.selected=value
 remember();syncSlots()
}
function squadKey(e){
 if(!ready||closet.open)return false
 if(e.code==='KeyI'&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
  e.preventDefault()
  if(!e.repeat)menu.open?closeSummon():openSummon()
  return true
 }
 if(menu.open&&e.target.tagName==='SELECT'&&!['KeyB','KeyQ','Digit1','Digit2','Digit3','Digit4'].includes(e.code))return true
 const slot=/^(?:Digit|Numpad)([5-8])$/.exec(e.code)
 if(!menu.open&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
  if(e.code==='KeyV'){if(!e.repeat)toggleCloneAttack();return true}
  if(e.code==='KeyG'){if(!e.repeat)flipScatter();return true}
  if(e.code==='KeyT'){if(!e.repeat)flipFollow();return true}
  if(slot){
   if(e.repeat)return true
   const i=+slot[1]-5,s=squad[i]
   if(e.shiftKey){
    s.selected=!s.selected;remember();syncSlots()
    notifyClone('分身 '+(i+1)+(s.selected?' を一斉召喚に追加':' を一斉召喚から除外'))
   }else if(s.live){
    removeSlot(s);syncSlots();notifyClone('分身 '+(i+1)+' を解除')
   }else spawnSelected(s)
   return true
  }
 }
 if(!menu.open&&(e.ctrlKey||e.metaKey||e.altKey||!['KeyB','KeyQ','Digit1','Digit2','Digit3','Digit4'].includes(e.code)))return false
 if(e.code==='Tab'||e.code==='Space'||e.code==='Enter')return menu.open
 e.preventDefault()
 if(e.repeat)return true
 if(e.code==='KeyB')menu.open?closeSummon():openSummon()
 else if(e.code==='Escape')closeSummon()
 else if(e.code==='KeyQ')toggleSquad()
 else if(menu.open&&/^Digit[1-4]$/.test(e.code))selectSlot(squad[+e.code.slice(-1)-1])
 return true
}





// Choose clear runs in world space. A clone holds its spot until approached.
function resetScatter(){
 for(const s of squad){
  s.scatterGoal=null
  s.scatterStall=0
  s.scatterRetry=0
 }
}
function scatterGoal(s,live){
 const pos=s.root.position
 const start=pos.distanceTo(p)
 const axis=Math.atan2(pos.x-p.x,pos.z-p.z)
 const test=new V()
 let best=-Infinity,goal=null
 for(let j=0;j<48;j++){
  const angle=axis+j*Math.PI/24,dx=Math.sin(angle),dz=Math.cos(angle)
  // A short first leg also lets a clone round a corner on its next run.
  for(let length=.6;length<=10;length+=.4){
   test.set(pos.x+dx*length,0,pos.z+dz*length)
   if(Math.max(Math.abs(test.x),Math.abs(test.z))>edgeLimit||!passable(pos,test))break
   const r=test.distanceTo(p)
   if(r<Math.min(.85,start))break
   let gap=8,obstructed=false
   for(const other of live){
    if(other===s)continue
    const q=other.root.position
    if(length<1.6&&test.distanceTo(q)<spacing){obstructed=true;break}
    gap=Math.min(gap,test.distanceTo(other.scatterGoal||q))
   }
   if(obstructed)break
   if(gap<1.15)continue
   const score=-2*Math.abs(7-r)+gap*.62-length*.24+Math.cos(angle-axis)*.6
   if(score>best){best=score;goal=test.clone()}
   if(r>=7.7)break
  }
 }
 return goal
}
function stepScatter(live,dt){
 if(dt<=0)return
 const steps=Math.ceil(dt*90)
 for(const s of live){
  if(s.age<.22)continue
  const pos=s.root.position
  if(s.scatterGoal&&s.scatterGoal.distanceTo(p)<4.8&&s.scatterOrigin.distanceTo(p)>.75)s.scatterGoal=null
  if(!s.scatterGoal){
   if(pos.distanceTo(p)>=5.4)continue
   s.scatterRetry=(s.scatterRetry||0)-dt
   if(s.scatterRetry>0)continue
   s.scatterGoal=scatterGoal(s,live)
   s.scatterOrigin=p.clone()
   s.scatterRetry=.22
   s.scatterStall=0
  }
 }
 const next=new V()
 for(let i=0;i<steps;i++)for(const s of live){
  const goal=s.scatterGoal
  if(!goal||s.age<.22)continue
  const pos=s.root.position,d=goal.distanceTo(pos)
  if(d<.07){s.scatterGoal=null;continue}
  const dist=Math.min(d,dt*5.25/steps),angle=Math.atan2(goal.x-pos.x,goal.z-pos.z)
  let moved=false
  for(const turn of [0,1,-1,2,-2,3,-3]){
   const a=angle+turn*.46*s.bias
   next.set(pos.x+Math.sin(a)*dist,0,pos.z+Math.cos(a)*dist)
   if(Math.max(Math.abs(next.x),Math.abs(next.z))>edgeLimit||!passable(pos,next))continue
   if(next.distanceTo(p)<Math.min(pos.distanceTo(p),.78))continue
   if(live.some(other=>other!==s&&next.distanceTo(other.root.position)<spacing))continue
   pos.copy(next);moved=true;break
  }
  s.scatterStall=moved?0:(s.scatterStall||0)+dt/steps
  if(s.scatterStall>.14)s.scatterGoal=null
 }
}

// Combat is an order separate from follow, hold and scatter.
let autoAttack=false
function toggleCloneAttack(){
 autoAttack=!autoAttack;quietTime=0
 if(!autoAttack)for(const s of squad)s.attack=null
 refreshHUD()
 notifyClone(autoAttack?'分身の自動攻撃 ON':'分身の自動攻撃 OFF')
}
function damageClone(s,amount){
 if(!s.live)return
 s.hp=Math.max(0,s.hp-amount)
 if(s.hp===0){
  removeSlot(s)
  notifyClone('分身 '+(squad.indexOf(s)+1)+' が消滅')
 }
 syncSlots()
}
function cloneReach(){
 return Math.max(tuning.kissRange,tuning.breathRange)
}
function cloneSight(s){
 return !!s.enemy?.hp
}
// Follow mode can take a detour around cover. Hold and scatter keep
// their own movement and engage only when the shot is clear.
function advanceToSight(live,steps,dt){
 const moving=[]
 for(const s of live){
  const q=s.root.position
  s.rank=Infinity
  for(const g of guards){
   if(!g.hp)continue
   const d=q.distanceTo(g.pos)
   if(d<s.rank){s.rank=d;s.pursuit=g.pos}
  }
  if(s.age>.48&&!cloneSight(s))moving.push(s)
 }
 moving.sort((a,b)=>a.rank-b.rank)
 for(const s of live)s.moved=false
 for(const s of moving){
  if(s.moved)continue
  updateRoutes(s.pursuit)
  for(let i=0;i<steps;i++)moveFollower(s,dt/steps,live,s.pursuit)
 }
 quietTime=0
}
function tickCloneCombat(s,dt){
 for(const k of [1,3])s.reuse[k]=Math.max(0,s.reuse[k]-dt)
 const canAim=autoAttack&&s.age>=.45&&cloneSight(s)
 const pos=s.root.position
 if(canAim){
  const guardPos=s.enemy.pos,distance=pos.distanceTo(guardPos)
  const dir=Math.atan2(guardPos.x-pos.x,guardPos.z-pos.z)
  face(s,dir,dt)
  const skill=distance<=tuning.breathRange?3:1
  if(s.attack&&!s.attack.fired&&s.attack.k!==skill)s.attack=null
  if(!s.attack&&!s.reuse[skill]&&Math.cos(dir-s.root.rotation.y)>.97){
   s.attack={k:skill,time:0,fired:false}
  }
 }
 const action=s.attack
 if(!action)return
 const k=action.k
 action.time+=dt
 if(action.time>=durations[k]||(!canAim&&!action.fired)){
  s.attack=null;return
 }
 s.layer.play(k,action.time)
 if(!action.fired&&action.time>=releaseAt[k]){
  const source=k===1?s.layer.rig.HandR:s.layer.rig.Head
  if(!clearPath3(aimPoint(s,1.37),source.getWorldPosition(new V()))){s.attack=null;return}
  action.fired=true
  s.reuse[k]=Math.max(0,intervals[k]-action.time)
  emitAttack(k,s)
 }
}

const prefs=byId('prefs'),prefBody=byId('prefBody'),prefMsg=byId('prefMsg')
const prefStorage='kogei.controls.v1'
const groupsKeys=[
 ['移動',{KeyW:'前進',KeyS:'後退',KeyA:'左移動',KeyD:'右移動',ShiftLeft:'走る',Space:'ジャンプ',KeyC:'しゃがむ'}],
 ['攻撃',{KeyJ:'攻撃',Digit1:'投げキス',Digit2:'ポーズ',Digit3:'息を吐く',Digit4:'特殊攻撃・花封じ',Digit9:'特殊攻撃・夢霞'}],
 ['分身',{KeyB:'外見・分身の編成',KeyT:'追従・待機',KeyG:'散開・再集合',KeyV:'自動攻撃の切替',KeyQ:'一斉召喚・全解除',Digit5:'分身 1',Digit6:'分身 2',Digit7:'分身 3',Digit8:'分身 4'}],
 ['外見・その他',{KeyL:'警備兵と話す',KeyZ:'姿奪い（女性市民の近く）',KeyI:'外見・分身の編成',KeyF:'着替え',KeyH:'頭部変更',KeyP:'設定'}],
 ['視点',{ArrowUp:'上を見る',ArrowDown:'下を見る',ArrowLeft:'左を見る',ArrowRight:'右を見る'}]]
const labels=Object.assign({},...groupsKeys.map(row=>row[1]))
const allowed=/^(Key[A-Z]|Digit[0-9]|ShiftLeft|Space|Arrow(Up|Down|Left|Right)|Minus|Equal|Comma|Period|Slash|Semicolon|Quote|BracketLeft|BracketRight|Backslash|Backquote)$/
const volumeLabels={master:'全体音量',cityMusic:'都市のBGM',sceneMusic:'タイトル・施設・物語のBGM',music:'術のBGM',voice:'攻撃音',steps:'主人公・市民の足音',motion:'ジャンプ・屈伸',enemy:'兵士の足音・武器',magic:'変身・分身',impact:'被弾・ダウン'}
const defaults=()=>({drawDistance:30,map:Object.fromEntries(Object.keys(labels).map(k=>[k,k])),vol:{master:80,cityMusic:42,sceneMusic:42,music:48,voice:78,steps:38,motion:55,enemy:55,magic:78,impact:70}})
let config=defaults(),draft,capturing=null,prefTab='keysTab'
try{
 const data=JSON.parse(gameStorage.getItem(prefStorage))
 if(data?.map){delete data.map.KeyX;delete data.map.KeyR}
 if(data?.map&&!data.map.KeyL){
  const used=new Set(Object.values(data.map))
  data.map.KeyL=Array.from('LYXNUOMKCABDFGHIPQRSTVWZ',c=>'Key'+c).find(k=>!used.has(k))
 }
 if(data?.map&&!data.map.KeyZ){
  const used=new Set(Object.values(data.map))
  data.map.KeyZ=Array.from('ZXYUNMLKOCABDFGHIPQRSTVW',c=>'Key'+c).find(k=>!used.has(k))
 }
 if(data?.vol){data.vol.cityMusic??=42;data.vol.sceneMusic??=data.vol.cityMusic;data.vol.music??=48;data.vol.motion??=55;data.vol.enemy??=55}
 if(data?.vol&&data.vol.impact===undefined)data.vol.impact=defaults().vol.impact
 if(data?.map&&!data.map.KeyG){
  const used=new Set(Object.values(data.map))
  data.map.KeyG=Array.from('GVEYULONKMZ').map(c=>'Key'+c).concat(['Digit4','Digit9','Digit0'],Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ').map(c=>'Key'+c)).find(k=>!used.has(k))
 }
 if(data?.map&&!data.map.Digit4){
  const used=new Set(Object.values(data.map))
  data.map.Digit4=['Digit4','Digit9','Digit0',...Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ',c=>'Key'+c),'Minus','Equal','Slash'].find(k=>!used.has(k))
 }
 if(data?.map&&!data.map.KeyV){
  const used=new Set(Object.values(data.map))
  data.map.KeyV=['KeyV',...Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ',c=>'Key'+c),...Array.from('0123456789',c=>'Digit'+c)].find(k=>!used.has(k))
 }
 if(data?.map&&!data.map.Digit9){
  const used=new Set(Object.values(data.map))
  data.map.Digit9=['Digit9','Digit0',...Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ',c=>'Key'+c),'Minus','Equal','Slash'].find(k=>!used.has(k))
 }
 if(data&&Object.keys(labels).every(k=>allowed.test(data.map[k]))&&new Set(Object.keys(labels).map(k=>data.map[k])).size===Object.keys(labels).length&&Object.keys(volumeLabels).every(k=>Number.isInteger(data.vol[k])&&data.vol[k]>=0&&data.vol[k]<=100))config=data
}catch{}
if(!Number.isInteger(config.drawDistance)||config.drawDistance<10||config.drawDistance>150)config.drawDistance=30
const keyName=k=>({ShiftLeft:'Shift',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Minus:'-',Comma:',',Period:'.',Slash:'/',Semicolon:';',BracketLeft:'[',BracketRight:']',Backslash:'\\'}[k]||k.replace(/^(Key|Digit)/,''))
const binding=k=>keyName(config.map[k])
const slotNames=()=>[5,6,7,8].map(i=>binding('Digit'+i)).join(' ')
function refreshBindings(){
 byId('prefsOpen').firstChild.textContent=binding('KeyP')
 document.querySelectorAll('#attacks kbd').forEach((el,i)=>el.textContent=binding(attackKeys[i]))
 attackPrompt()
 document.querySelector('#summon .tip').textContent='分身画像か1〜4で選択　｜　ゲーム中は '+slotNames()+' で召喚・解除'
 if(ready)syncSlots()
}
const normalizeCode=k=>k==='ShiftRight'?'ShiftLeft':k.replace(/^Numpad([0-9])$/,'Digit$1')
// A shifted letter can arrive as "E" with no physical code on some inputs.
function physicalKey(e){
 if(e.code&&e.code!=='Unidentified')return e.code
 if(/^[a-z]$/i.test(e.key||''))return 'Key'+e.key.toUpperCase()
 if(e.keyCode>=65&&e.keyCode<=90)return 'Key'+String.fromCharCode(e.keyCode)
 return e.key==='Shift'?'ShiftLeft':'Unidentified'
}
const testHeld=new Set()
function checkRunInput(e,down){
 if(!prefs.open||capturing||prefTab!=='keysTab')return
 const code=normalizeCode(physicalKey(e))
 const combo=['ShiftLeft','KeyW','KeyJ'].map(k=>draft.map[k])
 if(!combo.includes(code))return
 if(down)testHeld.add(code)
 else testHeld.delete(code)
 const held=combo.filter(k=>testHeld.has(k))
 prefMsg.textContent=held.length===3?'走行攻撃の同時入力 OK　'+held.map(keyName).join(' + '):
  held.length?'入力中　'+held.map(keyName).join(' + '):'同時入力テスト　'+combo.map(keyName).join(' + ')
}
function logicalKey(k){
 const key=normalizeCode(k)
 if(menu.open&&/^Digit[1-4]$/.test(key))return key
 if((menu.open||closet.open)&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(key))return key
 const action=Object.keys(labels).find(id=>config.map[id]===key)||(key in labels?'Unassigned':key)
 if(menu.open&&/^Digit[1-4]$/.test(action))return 'Unassigned'
 return action
}
function inputEvent(e){
 return {code:logicalKey(physicalKey(e)),target:e.target,repeat:e.repeat,preventDefault:()=>e.preventDefault(),shiftKey:e.shiftKey,ctrlKey:e.ctrlKey,altKey:e.altKey,metaKey:e.metaKey}
}
function settingsKey(e){
 if(!prefs.open){
  if(!ready||menu.open||closet.open||e.metaKey||e.ctrlKey||e.altKey||logicalKey(physicalKey(e))!=='KeyP')return false
  if(!e.repeat)openPrefs()
  e.preventDefault();return true
 }
 if(!capturing){
  checkRunInput(e,true)
  if(e.code==='Escape'){e.preventDefault();closePrefs(false)}
  return true
 }
 e.preventDefault()
 if(e.repeat)return true
 const key=normalizeCode(physicalKey(e))
 if(key==='Escape'){capturing=null;renderPrefs();return true}
 if((['KeyB','KeyI','KeyQ'].includes(capturing)&&/^Digit[1-4]$/.test(key))||
    (['KeyB','KeyQ','KeyF','KeyH','KeyI'].includes(capturing)&&/^(Space|Arrow)/.test(key))){
  prefMsg.textContent='メニュー内の操作と重なるため、別のキーを押してください。';return true
 }
 if(!allowed.test(key)||e.altKey||e.metaKey||e.ctrlKey||key==='ShiftLeft'&&capturing.startsWith('Digit')&&+capturing.slice(-1)>=5){
  prefMsg.textContent='このキーは使えません。別のキーを押してください。';return true
 }
 const other=Object.keys(labels).find(id=>draft.map[id]===key&&id!==capturing)
 if(other){prefMsg.textContent=keyName(key)+' は「'+labels[other]+'」で使用中です。別のキーを押してください。';return true}
 draft.map[capturing]=key;capturing=null;renderPrefs()
 return true
}
function openPrefs(){
 if(!ready||prefs.open||menu.open||closet.open)return
 keys={};queued=false;capturing=null;draft=structuredClone(config);beginDeveloperEdit()
 prefs.showModal();renderPrefs();prefBody.scrollTop=0
}
function closePrefs(save){
 let saved=true
 if(save){
  if(!validateDeveloperEdit())return
  config=draft
  applyDeveloper(config.dev)
  try{gameStorage.setItem(prefStorage,JSON.stringify(config))}catch{saved=false}
  refreshBindings()
 }
 if(!localeUI.finish(save))saved=false
 prefs.close();capturing=null;keys={};last=start=performance.now();count=0
 applyVolume()
 if(!saved)notifyClone('設定を保存できないため、今回のみ適用します')
}
function renderPrefs(){
 testHeld.clear()
 const scroll=prefBody.scrollTop
 prefBody.replaceChildren()
 for(const id of ['guideTab','keysTab','soundTab','graphicsTab','devTab'])byId(id).setAttribute('aria-pressed',prefTab===id)
 const audioTab=prefTab==='soundTab'
 byId('defaults').textContent=prefTab==='devTab'?'開発設定を初期化':'初期設定に戻す'
 if(prefTab==='devTab'){renderDeveloper();return}
 prefMsg.textContent=audioTab?'音量は試聴にすぐ反映されます。':'項目を選んで変更 ／ 走る＋前進＋攻撃で同時入力テスト'
 if(prefTab==='graphicsTab'){
  prefMsg.textContent='保存すると反映されます。範囲外でも移動や戦闘は続きます。'
  prefBody.innerHTML='<h3>主人公を中心とした表示範囲</h3><label>描画距離<input id="drawDistance" type="range" min="10" max="150" step="1"><output></output></label>'
  const slider=byId('drawDistance')
  slider.value=draft.drawDistance
  slider.oninput=()=>{draft.drawDistance=+slider.value;slider.nextElementSibling.value=slider.value+' m'}
  slider.oninput()
  return
 }

 if(prefTab==='guideTab'){
  prefMsg.textContent='操作キーは「キー割り当て」で変更できます。'
  for(const [title,group] of [...groupsKeys,['画面操作',{ホイール:'拡大・縮小',地図クリック:'地図の拡大・縮小','地図の − / ＋':'折りたたみ・展開',Esc:'ポーズ','Esc / Enter':'演出のスキップ'}]]){
   const label=document.createElement('h3'),grid=document.createElement('section')
   label.textContent=title;prefBody.append(label,grid)
   for(const [key,name] of Object.entries(group)){
    const row=document.createElement('div'),hotkey=document.createElement('kbd')
    row.style.cssText='display:flex;align-items:center;justify-content:space-between;padding:9px;background:#162638;border-radius:5px;font-size:12px'
    hotkey.style.color='#ffbd93';hotkey.textContent=draft.map[key]?keyName(draft.map[key]):key
    row.append(name,hotkey);grid.append(row)
   }
  }
  return
 }
 if(audioTab){
  for(const [k,title] of Object.entries(volumeLabels)){
   const row=document.createElement('label')
   row.innerHTML=title+'<input type="range" min="0" max="100" value="'+draft.vol[k]+'"><output>'+draft.vol[k]+'%</output>'
   row.querySelector('input').oninput=e=>{draft.vol[k]=+e.target.value;row.lastChild.value=e.target.value+'%';applyVolume()}
   prefBody.append(row)
  }
  prefBody.insertAdjacentHTML('beforeend','<h3>試聴</h3><div id="samples"></div>')
  for(const [name,title] of Object.entries({kiss:'投げキス',pose:'ポーズ',breath:'息を吐く',step0:'歩く',step2:'走る',pon:'変身',hit:'被弾',yelp:'被弾ボイス',down:'ダウン',jump:'ジャンプ',crouch:'しゃがむ',boot:'兵士・歩行',dash:'兵士・走行',swish:'警棒・振り',smack:'警棒・打撃',launch:'ランチャー',blast:'爆発'})){
   const btn=document.createElement('button');btn.textContent=title;btn.onclick=()=>playCue(name)
   byId('samples').append(btn)
  }
 }else{
  for(const [title,group] of groupsKeys){
   prefBody.insertAdjacentHTML('beforeend','<h3>'+title+'</h3>')
   const section=document.createElement('section')
   for(const [id,title] of Object.entries(group)){
    const btn=document.createElement('button');btn.className='bind';btn.dataset.action=id
    btn.innerHTML=title+'<kbd>'+keyName(draft.map[id])+'</kbd>'
    btn.onclick=()=>{
     if(capturing)renderPrefs()
     capturing=id
     const current=prefBody.querySelector('[data-action="'+id+'"]')
     current.classList.add('pending');current.lastChild.textContent='入力待ち'
     prefMsg.textContent='「'+title+'」の新しいキーを押してください。Esc で中止'
    }
    section.append(btn)
   }
   prefBody.append(section)
  }
  prefBody.insertAdjacentHTML('beforeend','<p>左右の Shift は共通、テンキーは数字と共通です。分身の一斉召喚対象は Shift ＋ 分身キーで選択できます。メニュー内の矢印・決定・Esc・分身番号は固定です。</p>')
 }
 prefBody.scrollTop=scroll
}
byId('prefsOpen').onclick=openPrefs
byId('savePrefs').onclick=()=>closePrefs(true)
byId('cancelPrefs').onclick=()=>closePrefs(false)
prefs.oncancel=e=>{e.preventDefault();closePrefs(false)}
byId('defaults').onclick=()=>{
 if(prefTab==='graphicsTab'){draft.drawDistance=30;renderPrefs();return}
 if(prefTab==='devTab'){
  draft.dev={...devDefaults,enabled:draft.dev.enabled}
  editHP=draft.dev.heroHP
  renderPrefs();prefMsg.textContent='開発設定を初期値にしました。保存すると適用されます。';return
 }
 draft={...defaults(),drawDistance:draft.drawDistance,dev:draft.dev};capturing=null;renderPrefs();applyVolume();prefMsg.textContent='キーと音量を初期値にしました。保存すると適用されます。'}
for(const id of ['guideTab','keysTab','soundTab','graphicsTab','devTab'])byId(id).onclick=()=>{prefTab=id;capturing=null;renderPrefs();prefBody.scrollTop=0}

const clipsFX={pon}
for(const name of ['kiss','pose','breath','step0','step1','step2','step3','hit','yelp','down','jump','crouch','boot','dash','embrace','vanish','grip','sealKiss','swish','smack','launch','blast']){
 clipsFX[name]=new Audio(soundPath('audio-'+name))
 clipsFX[name].preload='auto'
}
// Independent voices allow overlapping pops and cloth sounds in the cut.
for(let i=0;i<4;i++){
 const pop=clipsFX['bloom'+i]=pon.cloneNode()
 pop.preservesPitch=false
 pop.playbackRate=.91+.082*i
}
clipsFX.grip2=clipsFX.grip.cloneNode()
clipsFX.grip2.preservesPitch=false
clipsFX.grip2.playbackRate=.89
clipsFX.embrace2=clipsFX.embrace.cloneNode()
clipsFX.embrace2.preservesPitch=false
clipsFX.embrace2.playbackRate=1.13
// A single burst should not restart the cry on every bullet. Give each
// character a separate channel so simultaneous blast hits remain audible.
const hurtVoices=[actor,...squad].map((subject,i)=>{
 const clip=clipsFX['yelp'+i]=clipsFX.yelp.cloneNode()
 clip.preservesPitch=false
 clip.playbackRate=[.95,1.01,.92,1.05,.98][i]
 return {subject,clip,remaining:0}
})
function playHurtVoice(subject){
 const channel=hurtVoices.find(v=>v.subject===subject)
 if(!channel||channel.remaining>0)return
 const v=config.vol
 const gain=subject===actor?.9:.48/(1+.045*subject.root.position.distanceTo(p))
 const a=channel.clip
 a.volume=v.master*v.impact*gain/10000
 if(!a.volume)return
 channel.remaining=.36
 a.currentTime=0;a.play().catch(()=>{})
}
const weaponAudio={}
for(const name of ['swish','smack','launch','blast']){
 const pool=weaponAudio[name]=[clipsFX[name]]
 for(let i=1;i<3;i++)pool.push(clipsFX[name+i]=clipsFX[name].cloneNode())
}
// Cache two short reports. Overlapping bursts share the enemy gain setting.
const shotBuffers=new Map()
function fireReport(point,launcher,delay=0){
 const v=config.vol,level=v.master*v.enemy/10000/(1+.065*point.distanceTo(p))
 if(!level||!window.AudioContext)return
 const ctx=hearing.audio??=new AudioContext()
 if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 if(!shotBuffers.has(launcher)){
  const b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.46),ctx.sampleRate),out=b.getChannelData(0)
  let low=0
  for(let i=0;i<out.length;i++){
   const t=i/b.sampleRate,n=Math.random()*2-1
   low+=.12*(n-low)
   const thump=Math.sin(6.283*(launcher?67:112)*t+5*(1-Math.exp(-90*t)))
   out[i]=launcher?.76*thump*Math.exp(-14*t)+low*Math.exp(-10*t):.86*n*Math.exp(-62*t)+.46*thump*Math.exp(-29*t)+low*Math.exp(-11*t)
  }
  shotBuffers.set(launcher,b)
 }
 const src=ctx.createBufferSource(),gain=ctx.createGain()
 src.buffer=shotBuffers.get(launcher);src.playbackRate.value=.96+.08*Math.random()
 gain.gain.value=.58*level
 src.connect(gain).connect(ctx.destination);src.start(ctx.currentTime+delay)
}
function playWeapon(name,point){
 const pool=weaponAudio[name],a=pool.find(clip=>clip.paused)||pool[0]
 const v=config.vol,dist=point.distanceTo(p)
 const gain=(name==='blast'?.96:.83)/(1+.045*dist)
 const volume=v.master*v.enemy*gain/10000
 if(!volume||(!a.paused&&a.currentTime<.09&&a.volume>=volume))return
 a.volume=volume;a.currentTime=0;a.play().catch(()=>{})
}
// Story scenes and street patrols share a single crossfader. Choose by the
// current scene, not the saved checkpoint (which may already point ahead).
const cityScore={last:0,current:null,tracks:new Map()}
const sceneScores=new Set(['home','ward','lab','siege','boss','shrine','title'])
const labPhases=new Set(['cell','exit','jailer','breakout','escape','labFilm','lab'])
function currentScore(){
 if(stageLoading)return null
 if(atTitle)return soundUnlocked?'title':null
 if(overScreen.open||cut.active||parkFinale.active||risa.mode==='dream')return null
 if(episode.active){
  if(episode.phase==='title')return 'title'
  if(['intro','fight','after'].includes(episode.phase))return 'shrine'
 }
 if(life.down)return null
 if(fifth.mode==='epilogue'&&afterword.active&&afterword.sequence===foxHome)return afterword.cue==='fin'?'title':'shrine'
 if(visit.room)return visit.room.id==='hospital'?'ward':'lab'
 if(fifth.mode==='epilogue')return !afterword.active&&epilogue.index>=bulletins.length&&epilogue.index<bulletins.length+morningScenes.length?'home':null
 if(home.active&&['entry','visit','quiz','caught','leave','exit'].includes(hearing.mode))return 'lab'
 if(home.active||fifth.mode==='phone')return 'home'
 if(ward.active)return ward.mode==='siege'?'siege':'ward'
 if(wardFight.active)return wardFight.mode==='raid'?'ward':'siege'
 if(fifthFight.boss)return 'boss'
 if(blueStory.mode)return blueStory.realm?null:'lab'
 if(fifthFight.active||['lab','room','exit','fight','ivan'].includes(fifth.mode))return 'lab'
 if(episode.active)return labPhases.has(episode.phase)?'lab':null
 if(fifth.mode||pursuit.intro)return null
 return checkpoint==='city'||pursuit.active?commandNet.mode:null
}
// Browsers can reject playback until a trusted user interaction.
function resumeScoreOnInput(){
 const track=cityScore.tracks.get(cityScore.current)
 if(track?.clip.paused&&currentScore()===cityScore.current)track.clip.play().catch(()=>{})
}
for(const event of ['keydown','pointerdown','click'])window.addEventListener(event,resumeScoreOnInput,true)
function updateCityScore(now){
 const s=cityScore,dt=clamp((now-s.last)/1000,0,.1)
 s.last=now
 const mode=currentScore()
 const v=(prefs.open?draft:config).vol
 if(mode&&mode!==s.current){
  if(!s.tracks.has(mode)){
   const clip=new Audio(soundPath('audio-'+mode))
   clip.loop=true;clip.volume=0
   s.tracks.set(mode,{clip,mix:0})
  }
  s.tracks.get(mode).clip.play().catch(()=>{})
 }
 s.current=mode
 const fade=mode==='siege'||mode==='boss'?.36:mode==='attack'?.45:1.1
 for(const [key,t] of s.tracks){
  t.mix=mode?clamp(t.mix+(key===mode?1:-1)*dt/fade,0,1):0
  const level=sceneScores.has(key)?v.sceneMusic:v.cityMusic
  t.clip.volume=t.mix*v.master*level*.64/10000
  if(!t.mix&&key!==mode&&!t.clip.paused){
   t.clip.pause()
   // Resume the same musical phrase after a spell or a map load.
   if(!cut.active&&risa.mode!=='dream'&&!stageLoading)t.clip.currentTime=0
  }
 }
}
const spellMusic=new Audio(soundPath('audio-veil'))
const spellBell=new Audio(soundPath('audio-suzu'))
spellMusic.loop=true
function spellVolume(v){
 spellMusic.volume=v.master*v.music*.59/10000
 spellBell.volume=v.master*v.magic*.68/10000
}
function spellAudio(start){
 spellVolume(config.vol)
 for(const clip of [spellBell,spellMusic]){
  clip.pause();clip.currentTime=0
  if(start)clip.play().catch(()=>{})
 }
}
function applyVolume(){
 const v=(prefs.open?draft:config).vol
 spellVolume(v)
 for(const [name,clip] of Object.entries(clipsFX)){
  const volume=name.startsWith('bloom')?v.magic*.53:['pon','vanish'].includes(name)?v.magic:name.startsWith('embrace')?v.voice:name.startsWith('step')?v.steps:['jump','crouch'].includes(name)?v.motion:/^(boot|dash|swish|smack|launch|blast)/.test(name)?v.enemy:(name.startsWith('yelp')||name==='hit'||name==='down')?v.impact:v.voice
  clip.volume=v.master*volume/10000
 }
 updateCloneSounds()
}
function playCue(name,gain=1,rate=1){
 const a=clipsFX[name]
 if(name==='boot'||name==='dash'){
  const v=(prefs.open?draft:config).vol
  a.volume=v.master*v.enemy*gain/10000
  a.playbackRate=rate
 }
 if(!a.volume)return
 a.currentTime=0;a.play().catch(()=>{})
}
function nearbyGain(pos){
 const d2=pos.distanceToSquared(p)
 if(d2>18*18)return 0
 const open=clearPath3(pos.clone().setY(1.35),heroPoint(1.4))
 return .92/(1+d2/49)*(open?1:.35)
}
// Keep clone cues separate so distance changes never affect the player's voice.
const cloneSounds=['kiss','breath'].map(name=>({name,clip:clipsFX[name].cloneNode(),owner:null}))
function updateCloneSounds(){
 const v=(prefs.open?draft:config).vol
 for(const ch of cloneSounds){
  if(!ch.owner)continue
  const gain=ch.owner.live?nearbyGain(ch.owner.root.position):0
  ch.clip.volume=v.master*v.voice*gain/10000
  if(!gain||ch.clip.ended){ch.clip.pause();ch.owner=null}
 }
}
function playCloneSound(name,owner){
 const ch=cloneSounds.find(c=>c.name===name)
 const gain=nearbyGain(owner.root.position)
 if(!gain)return
 if(ch.owner&&!ch.clip.paused&&ch.clip.currentTime<.15&&nearbyGain(ch.owner.root.position)>=gain)return
 ch.owner=owner
 updateCloneSounds()
 if(!ch.clip.volume){ch.owner=null;return}
 ch.clip.currentTime=0
 ch.clip.play().catch(()=>{})
}
let lastBoot=-1000
function soldierStep(fast,left,guardPos){
 if(performance.now()-lastBoot<95)return
 const level=nearbyGain(guardPos)
 if(!level)return
 lastBoot=performance.now()
 playCue(fast?'dash':'boot',level,left?.965:1.035)
}
function footsteps(previous,travel){
 if(jumpTime>=0||travel<.0001)return
 // Walk, Run and CrouchWalk plant opposite feet at phase 0 and 0.5.
 const side=phase<.5?0:1
 if(side!==(previous<.5?0:1))playCue('step'+((stroll>.5&&low<.45?2:0)+side))
}
applyVolume()

// Keep the aura on the animated helmet. All sprites share the attack textures.
function makeGuardCharm(root,camera=cam){
 const aura=new T.Group()
 aura.visible=false
 root.add(aura)
 function sprite(kind,color,order){
  const material=new T.SpriteMaterial({map:stamps[kind],color,transparent:true,depthWrite:false,fog:false})
  const item=new T.Sprite(material)
  item.renderOrder=order
  aura.add(item)
  return item
 }
 const halo=sprite('mist',0xff64b7,3),blush=sprite('mist',0xff75c9,3)
 const crown=sprite('heart',0xffffff,5)
 const hearts=Array.from({length:3},()=>sprite('heart',0xffffff,4))
 const sparks=Array.from({length:5},()=>sprite('star',0xffe2f9,5))
 function hide(){aura.visible=false}
 function update(center,time,strength,compact=false){
  if(strength<=0)return hide()
  aura.visible=true
  aura.position.copy(center)
  const tau=2*Math.PI,pulse=.5+.5*Math.sin(time*tau*1.3)
  const grow=.65+.35*strength
  sizeParticle(halo,(.77+.10*pulse)*grow,.85*strength)
  crown.position.set(0,.37+.036*Math.sin(3.3*time),0)
  crown.material.rotation=.14*Math.sin(3.3*time)
  sizeParticle(crown,(.29+.045*pulse)*grow,strength)
  if(compact){
   // Large groups in the overhead shot only need the halo and one heart.
   blush.visible=false
   for(const h of hearts)h.visible=false
   for(const star of sparks)star.visible=false
   return
  }
  root.worldToLocal(blush.position.copy(camera.position)).sub(center).setLength(.17)
  sizeParticle(blush,(.47+.06*pulse)*grow,(.37+.12*pulse)*strength)
  for(let i=0;i<hearts.length;i++){
   const a=time*2.25+i*tau/hearts.length
   const radius=.265*grow
   const h=hearts[i]
   h.position.set(radius*Math.cos(a),.078+.065*Math.sin(a*2),radius*Math.sin(a))
   h.material.rotation=.29*Math.sin(a)
   sizeParticle(h,(.17+.022*Math.cos(2*a))*grow,strength)
  }
  for(let i=0;i<sparks.length;i++){
   const star=sparks[i],u=(time*.89+i/sparks.length)%1
   const a=i*2.4-1.36*time,r=(.18+.17*Math.sin(u*Math.PI))*grow
   star.position.set(r*Math.cos(a),-.13+.68*u,r*Math.sin(a))
   star.material.rotation=a
   sizeParticle(star,.13*grow*Math.sin(Math.PI*u),strength*Math.sin(Math.PI*u))
  }
 }
 return {update,hide}
}

// The skeleton is bound in the aimed pose. IK is evaluated relative to the
// soldier, or in chest space for the baton carry.
function makeGuardMotion(model,shade,guard){
 const guardRoot=guard.root,guardPos=guard.pos
 const Q=T.Quaternion,rot=(x=0,y=0,z=0)=>new Q().setFromEuler(new T.Euler(x,y,z,'YXZ'))
 const mix=T.MathUtils.lerp,pi=Math.PI
 const bones={}
 model.traverse(o=>{if(o.isBone)bones[o.name]=o})
 const {Pelvis,Chest,Helmet,Rifle}=bones
 const barrel=model.getObjectByName('Muzzle'),traceEnd=new V()
 const aura=makeGuardCharm(guardRoot,guard.portraitCamera)
 const rotor=model.getObjectByName('RotaryBarrels')
 let spin=0
 const rest=Rifle.position.clone()
 const localOrigin=new V(),localAxes=new Q()
 const limbs=[-1,1].map(s=>{
  const k=s===1?'L':'R'
  const pair=(a,b,c)=>[bones[a+k],bones[b+k],bones[c+k]]
  const arm=pair('Arm','Elbow','Grip'),leg=pair('Thigh','Shin','Boot')
  const grip=arm.reduce((v,b)=>v.add(b.position),new V()).sub(rest)
  return {s,arm,leg,grip}
 })
 const orient=(bone,parent,world)=>bone.quaternion.copy(parent).invert().multiply(world)
 const childPos=(origin,rotation,local)=>local.clone().applyQuaternion(rotation).add(origin)
 // Solve a two-link chain analytically, choosing the bend plane using the
 // pole. The boot stays level on contact and the glove rotates with the gun.
 function solve(chain,base,rotation,target,pole,endRot){
  const [upper,lower,tip]=chain
  const start=childPos(base,rotation,upper.position)
  const axis=target.clone().sub(start)
  const a=lower.position.length(),b=tip.position.length()
  const d=clamp(axis.length(),Math.abs(a-b)+.0001,a+b-.0001)
  axis.normalize()
  const along=(a*a-b*b+d*d)/(2*d)
  const joint=pole.addScaledVector(axis,-pole.dot(axis)).setLength(Math.sqrt(Math.max(0,a*a-along*along))).addScaledVector(axis,along)
  const qa=new Q().setFromUnitVectors(lower.position.clone().normalize(),joint.clone().normalize())
  // The weapon follows the reachable hand point even at full extension.
  const end=start.addScaledVector(axis,d)
  const qb=new Q().setFromUnitVectors(tip.position.clone().normalize(),axis.multiplyScalar(d).sub(joint).normalize())
  orient(upper,rotation,qa);orient(lower,qa,qb);orient(tip,qb,endRot)
  return end
 }
 let clock,phase,moving,run,back,side,aim,charmed,sinceHit,sinceShot,path
 function reset(){
  clock=phase=moving=run=back=side=aim=charmed=0
  spin=0;sinceHit=sinceShot=10;path=null
  aura.hide();tick(0,0,0)
 }
 function impact(){
  sinceHit=0;sinceShot=10
  if(!guard.hp){
   path=fallSpace(guardPos,guardRoot.rotation.y+pi)
   aura.hide()
  }
 }
 function shoot(target){
  traceEnd.copy(target);sinceShot=0
 }
 function tick(dt,dx,dz){
  clock+=dt;sinceHit+=dt;sinceShot+=dt
  const t=guard.deadTime,down=guard.state==='down',dazed=guard.state==='charm'
  const distance=Math.hypot(dx,dz),travel=distance>1e-6&&!down&&(!dazed||guard.charmWalk)
  const approach=(a,b,k)=>mix(a,b,1-Math.exp(-dt*k))
  // Dialogue pose only. Do not set a combat target or trigger the alarm.
  const warning=speaker===guard&&talkLines===shrineOutfitTalk['研究所']&&talkIndex<2
  const braced=warning||guard.state==='fight'||guard.state==='detect'
  if(rotor){
   spin=approach(spin,!down&&!dazed&&(sinceShot<.18||braced)?(sinceShot<.18?26:8):0,5)
   rotor.rotation.z=(rotor.rotation.z+dt*spin)%(2*pi)
  }
  moving=approach(moving,+travel,travel?17:12)
  aim=approach(aim,+braced,9)
  charmed=approach(charmed,+dazed,6)
  if(travel){
   const retreat=guard.charmWalk?guard.backing:guard.state==='fight'&&guard.backing
   const running=guard.state==='chase'||guard.state==='alert'
   run=approach(run,+running,14)
   back=approach(back,+retreat,15)
   const a=guardRoot.rotation.y
   side=approach(side,retreat?(dx*Math.cos(a)-dz*Math.sin(a))/distance:0,19)
   const left=phase<.5
   phase=(phase+distance/(retreat?1.51:running?2.14:1.31))%1
   if(left!==(phase<.5))soldierStep(retreat||running,left,guardPos)
  }
  const wave=phase*2*pi,beat=Math.sin(wave),breath=Math.sin(clock*2.7)
  const flinch=ease(sinceHit/.085)*(1-ease((sinceHit-.095)/.27))
  const kick=ease(sinceShot/.034)*Math.exp(-Math.max(0,sinceShot-.034)*23)
  const baton=guard.kind==='baton',launcher=guard.kind==='grenade'
  // Load the right shoulder, step forward, cross the target at 0.39 s,
  // then follow through and recover the guard by 0.85 s.
  const strikeTime=baton&&!down&&!dazed?(guard.swing??-1):-1
  const liftClub=ease(strikeTime/.24)
  const chop=ease((strikeTime-.24)/.15)
  const follow=ease((strikeTime-.39)/.13)
  const recover=ease((strikeTime-.52)/.33)
  const wind=liftClub*(1-chop),drive=chop*(1-recover),finish=follow*(1-recover)
  const step=ease((strikeTime-.13)/.25)*(1-ease((strikeTime-.56)/.29))
  const load=launcher&&!down&&!dazed?Math.max(ease((guard.windup??-1)/.58),1-ease((sinceShot-.11)/.42)):0
  const recoil=launcher?ease(sinceShot/.065)*(1-ease((sinceShot-.065)/.26)):0
  const sway=charmed*Math.sin(clock*3.55)
  const drop=ease((t-.15)/.65),flat=ease((t-.40)/.59)
  const bounce=Math.sin(pi*ease((t-.96)/.26))
  const bend=charmed*(.5+.5*Math.sin(clock*4.5))
  if(path&&down){
   const u=ease((t-.065)/.63)
   guardPos.lerpVectors(path.start,path.end,u)
   guardRoot.rotation.y=path.yaw-pi+path.turn*u
  }
  const gait=moving*(1-drop)
  const scan=(1-moving)*(1-aim)*(1-charmed)*(1-drop)
  const shift=scan*Math.sin(clock*1.64)
  const bob=-Math.cos(2*(wave-.24*pi))*(.024+.024*run+.01*back)
  const hipY=.901+(.006+.007*scan)*breath+gait*(bob-.055-.037*run)-.028*aim-.065*charmed-.051*bend-.046*flinch
  Pelvis.position.set(.028*beat*gait+.052*sway+.033*shift,mix(hipY,.18,drop),-.04-.08*flinch-.057*drop)
  Pelvis.position.y-=.04*wind+.06*step+.035*load
  Pelvis.position.z+=.155*step-.045*wind-.045*recoil
  Pelvis.quaternion.copy(rot(-1.17*flat,.115*Math.cos(wave)*gait,.044*beat*gait))
  const twist=baton?0:gait
  const bodyQ=rot(mix(.043+.023*breath+.12*aim+.25*run*gait-.05*back*gait-.36*flinch-.069*kick+.14*charmed+.12*bend,-1.64+.062*bounce,flat),
   -.11*Math.cos(wave)*twist*(1-aim*.9)+.19*flinch+.14*sway+.087*shift,.13*flinch+.17*sway-.04*beat*twist+.047*flat)
  if(baton)bodyQ.premultiply(rot(-.19*wind+.255*step,-.54*wind+.49*drive+.2*finish,.09*wind-.115*drive))
  if(launcher)bodyQ.premultiply(rot(-.082*load-.12*recoil,-.085*load,.052*recoil))
  orient(Chest,Pelvis.quaternion,bodyQ)
  const chest=childPos(Pelvis.position,Pelvis.quaternion,Chest.position)
  const headQ=rot(mix((.012+.047*scan)*breath+.11*aim+.06*run*gait-.53*flinch-.043*kick+.17*charmed+.14*bend,-1.66+.11*bounce,flat),
   (.19+.23*scan)*Math.sin(clock*1.34)*(1-aim)*(1-flat)-.22*flinch+.27*sway+.47*flat,.23*sway+.12*charmed+.16*flinch)
  orient(Helmet,bodyQ,headQ)
  if(dazed){
   const neck=childPos(chest,bodyQ,Helmet.position)
   aura.update(childPos(neck,headQ,new V(0,.148,.014)),clock,Math.min(1,charmed*3,guard.charm*6),guard.compactCharm)
  }else aura.hide()
  // Carry low on patrol, raise the stock to aim, and deliver a separate
  // recoil pulse for every round while the feet keep their own rhythm.
  const anchor=childPos(chest,bodyQ,rest)
  if(guard.kind==='rotary')anchor.z+=.066
  anchor.z-=.061*kick+.092*recoil
  anchor.y-=.075*(1-aim)+.105*charmed+.042*load
  const target=warning?heroPoint(1.18):guard.focus&&braced?aimPoint(guard.focus,1.12):null
  const elevation=target?Math.atan2(anchor.y-target.y,Math.max(1,guardPos.distanceTo(warning?p:subjectPos(guard.focus)))):.045
  const pitch=mix(.35+(.029+.049*scan)*breath+.18*run*gait+.037*beat*gait,elevation,aim)-.153*kick-.51*flinch+.44*charmed-.42*load-.22*recoil
  const gunQ=rot(pitch,-.122*(1-aim)+.088*beat*gait*(1-aim)+.17*sway+.11*shift,.053*beat*gait-.14*kick+.23*flinch+.27*sway)
  const lower=ease((t-.28)/.67)
  anchor.lerp(new V(-.303,.572+.035*bounce,-.414),lower)
  anchor.y+=.158*Math.sin(lower*pi)
  gunQ.slerp(rot(.058,1.37,-.66),lower)
  if(!baton){
   Rifle.position.copy(anchor).sub(chest).applyQuaternion(bodyQ.clone().invert())
   orient(Rifle,bodyQ,gunQ)
  }
  const toChest=baton?bodyQ.clone().invert():null
  for(const {s,arm,leg,grip} of limbs){
   if(baton){
    const right=s<0
    // Hands, elbow poles and weapon stay fixed to the chest for the entire
    // stride. Only explicit actions supply targets outside the carry pose.
    const hand=new V(s*.30,.105,.315)
    hand.y-=.19*charmed+.09*flinch
    hand.z-=.17*flinch
    const goal=(x,y,z)=>new V(x,y,z).sub(chest).applyQuaternion(toChest)
    if(right){
     hand.lerp(goal(-.43,1.70,.08),liftClub*(1-recover))
     hand.lerp(goal(-.04,1.19,.82),drive)
     hand.lerp(goal(.16,.94,.53),finish)
    }else{
     hand.lerp(goal(.13,1.36,.47),wind)
     hand.lerp(goal(.39,1.04,.31),drive)
     if(guard.unlock)hand.lerp(goal(.26,1.1,.44),guard.unlock)
    }
    hand.lerp(goal(s*.43,.17,-.45),lower)
    const wrist=right?rot(.32+.62*charmed,-.12,.32):rot(.41,-.34,-.4)
    const action=Math.max(wind+drive,lower)
    const pole=new V(s*.65,-1,.14)
    if(action>0){
     const pose=right?rot(.18-1.02*wind+1.47*drive+.95*finish,-.12+.22*drive,.32+.19*wind-.50*drive):rot(.41,-.34,-.4)
     pose.slerp(rot(-1.48,s*.56,0),lower)
     wrist.slerp(pose.premultiply(toChest),action)
     pole.lerp(new V(s*.9,-1+.84*wind+.77*lower,.14+.32*wind-(right?0:.93*drive)).applyQuaternion(toChest),action)
    }
    const gripPoint=solve(arm,localOrigin,localAxes,hand,pole,wrist)
    if(right){
     // The baton starts at GripR in the common weapon bone's bind frame.
     Rifle.position.copy(gripPoint).sub(grip.clone().applyQuaternion(wrist))
     Rifle.quaternion.copy(wrist)
    }
   }else if(guard.captive){
    const wrist=new V(s*.12,hipY+.06,-.21)
    solve(arm,chest,bodyQ,wrist,new V(s*.7,-.44,-1),rot(.12,-s*1.45,.1))
   }else{
    const hand=childPos(anchor,gunQ,grip)
    solve(arm,chest,bodyQ,hand,new V(s*.71,-1+.78*lower,.12+.29*lower),gunQ)
   }
   // Linear stance phase locks the boot against the moving ground. The
   // shorter support interval in a sprint creates a distinct flight phase.
   const u=(phase+(s>0?.5:0))%1
   const contact=.60-.23*run-.15*back
   const stride=1.31+.83*ease((run-.58)/.42)+.20*back
   const swing=clamp((u-contact)/(1-contact),0,1)
   const arc=Math.sin(swing*pi)
   const z=stride*(contact*.5-u+ease(swing))
   const lift=(.117+.181*run+.082*back)*arc
   const roll=(.31+.53*run)*arc*Math.cos(pi*swing)*gait
   const zMove=mix(z,-z*Math.sqrt(Math.max(0,1-side*side)),back)
   const foot=new V(s*mix(.175,.107,gait)+z*side*gait,
    .108+lift*gait,-.056+mix(s*.115*aim,zMove,gait))
   if(s>0){
    foot.z+=.24*step
    foot.y+=.066*Math.sin(step*pi)
   }
   const slide=ease((t-.24-(s>0?.07:0))/.75)
   foot.lerp(new V(s*.223,.114,.69+s*.048),slide)
   foot.y+=.032*Math.sin(pi*slide)
   const bootQ=rot(mix(roll,-1.32,slide),s*(.04+.26*slide),s*.14*slide)
   solve(leg,Pelvis.position,Pelvis.quaternion,foot,new V(s*(.13+.24*slide),slide,1-slide),bootQ)
  }
  shade.scale.y=1+1.35*flat
 }
 return {reset,impact,tick,shoot,traceEnd,muzzle:()=>barrel.getWorldPosition(new V())}
}

// Enemy state is separate from both the player and the clone mixers.
const guardRules={}
const attackDamage=[null,[100,10],[10,100],[100,100],[500,500],[500,500]]
function clearPath3(a,b){
 const line=b.clone().sub(a),d=line.length()
 return d<.001||reach(a,line.divideScalar(d),d)>=d-.001
}
function heroPoint(height){
 return p.clone().add(new V(0,height+footY-low*.34,0))
}
function subjectPos(subject){
 return subject===actor?p:subject.root.position
}
function aimPoint(subject,height){
 return subject===actor?heroPoint(height):subject.root.position.clone().setY(height-.34*(subject.squat??0))
}
function canSeeSubject(from,subject){
 const eye=from.clone().setY(1.63),target=aimPoint(subject,1.52)
 if(!clearPath3(eye,target))return false
 const crouched=subject===actor?low>=.5&&footY===0:subject.squat>=.5
 if(!crouched)return true
 const distance=eye.distanceToSquared(target)
 sight.set(eye,target.sub(eye).normalize())
 for(const box of lowCover){
  if(sight.intersectBox(box,contact)&&eye.distanceToSquared(contact)<distance)return false
 }
 return true
}
// Per bullet. Use displacement after collision, so pushing against a wall
// with Shift held gives no evasion bonus.
function shotChance(subject,distance,rotary=false){
 const base=T.MathUtils.lerp(rotary?guardRules.rotaryAim:guardRules.aimNear,rotary?guardRules.rotaryFar:guardRules.aimFar,clamp(distance/30,0,1))/100
 const speed=subject===actor?heroGroundSpeed:subject.speed||0
 const sprinting=subject===actor&&(keys.ShiftLeft||keys.ShiftRight)&&low<.45
 const walking=clamp(speed/(sprinting?Math.min(tuning.walkSpeed,tuning.runSpeed):tuning.walkSpeed),0,1)
 const threshold=Math.min(tuning.walkSpeed,tuning.runSpeed*.65)
 const running=subject===actor&&!sprinting?0:ease((speed-threshold)/(tuning.runSpeed-threshold))
 const stride=T.MathUtils.lerp(guardRules.aimWalk,guardRules.aimRun,running)
 return base*T.MathUtils.lerp(1,stride/100,walking)
}

const guards=[],patrols=[],soldierPool=[]
const soldierTemplates={},soldierLabels={rifle:'遠距離兵',baton:'近距離兵',grenade:'グレネード兵'}
function patrolKinds(){
 const kinds=Object.keys(soldierLabels)
 kinds.push(kinds[Math.floor(Math.random()*kinds.length)])
 for(let i=kinds.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[kinds[i],kinds[j]]=[kinds[j],kinds[i]]
 }
 return kinds
}
function equipTeam(group){
 const kinds=patrolKinds()
 group.forEach((g,i)=>g.equip(kinds[i]))
}
const commandNet={mode:'patrol',last:new V(),time:0,waves:[],searchers:[],losses:[],incoming:[],deployed:0,replacements:0}
function copySoldier(model){
 const clone=model.clone(true),refs=new Map()
 function pair(a,b){refs.set(a,b);a.children.forEach((c,i)=>pair(c,b.children[i]))}
 pair(model,clone)
 for(const [a,b] of refs)if(a.isSkinnedMesh){
  b.bind(new T.Skeleton(a.skeleton.bones.map(bone=>refs.get(bone)),a.skeleton.boneInverses),a.bindMatrix)
 }
 return clone
}
async function loadGuard(){
 await Promise.all(Object.keys(soldierLabels).map(async kind=>{
  const data=(await modelData(kind==='rifle'?'guardModel':kind+'Model'))
  const {scene:model}=await new GLTFLoader().parseAsync(data.buffer,'')
  soldierTemplates[kind]=model
 }))
 resizePatrols(guardRules.teamCount)
 resetGuard()
}
// Fixed posts participate in perception and damage, never squad logistics.
const postRadiusSq=15**2
const postGuards=[],inspectionDoor=new V(5.75,0,-69.8)
const postHint=document.createElement('div')
postHint.hidden=true
postHint.style.cssText='position:fixed;left:50%;bottom:32%;transform:translateX(-50%);padding:11px 18px;background:#0c1829ef;border-left:3px solid #ff9569;color:white;border-radius:6px;white-space:nowrap;pointer-events:none'
document.body.append(postHint)
const conversation=byId('conversation')
const hospitalStory=[
 'ここは今軍の指揮所になってるっす。お医者さんと看護師しか部外者は入れないっすよ。',
 '今研究所から危険生物が逃げ出してみんなピリピリしてるっす。',
 '人に化けられるとか何とかでとにかくやばいらしいっす。',
 '特に検問所には絶対近づかないでほしいっす。',
 '近づくものは問答無用で殺せって指示が出ているらしいっすよ'
]
const postReplies={
 '病院':{'なんで？':hospitalStory,'分かりました。':[]},
 '研究所':{
  'すみません！':['気いつけろよ。'],
  '何でですか！？':[
   '見ればわかるだろ。なんのために俺がいると思ってるんだ。',
   '白衣を着ている者以外は通すな。それが決まりだ。',
   'そもそも今は不要不急の外出禁止だろ。見学にでも来たつもりか？',
   '見せもんじゃねーんだ。とっとと家に帰んな！'
  ]
 }
}
let speaker=null,talkIndex=-1,talkLines=[]
let encounter=null
function startEncounter(g,lines,finish,replies=null){
 keys={};queued=false;speaker=g;talkIndex=0;talkLines=lines;encounter={finish,replies}
 conversation.showModal();showTalkLine()
}
const shrineOutfitTalk={
 '病院':[
  ['病院の警備兵','ん？　その白い着物に赤い袴……どっかで見た気がするんすよね。どこだったかなあ……。'],
  ['妖狐','ほら、軍が捜してる危険生物。こんな格好をしてるんでしょう？'],
  ['病院の警備兵','あっ！　そうっす、今朝の手配書！　……って、ええっ！？　知っててその格好してるんすか！？'],
  ['病院の警備兵','その格好はまずいっす！　お願いだから、すぐ着替えてください！　検問所の連中に見られたら、弁解する前に撃たれちまうっすよ！']
 ],
 '研究所':[
  ['研究所の警備兵','その装束……！　動くな！　両手を上げろ！'],
  ['妖狐','ま、待って！　ただのドッキリです！　びっくりするかなって……ごめんなさいっ！'],
  ['研究所の警備兵','……命が惜しくないのか、お前。今度やったらセクター120送りだぞ。'],
  ['妖狐','セクター120……？　そこって、どんな所なんですか？'],
  ['研究所の警備兵','この世の地獄だ。つい最近も、ここの地下で危険生物を逃がした看守が一人、あそこに送られた。'],
  ['妖狐','あ、あはは……。それは、その……お気の毒に。'],
  ['妖狐','（あの看守か……。さすがに、笑うに笑えないわね……）']
 ]
}
const closedClinic={lines:[
 ['妖狐','（あの事件のあと、軍の指揮所は研究所に移された。）'],
 ['妖狐','（病院のほうは、事件の捜査のために閉鎖されたまま。……もう、ここにアモノフはいないのね。）']
]}
const parkStatue={post:{label:'銅像'}}
const statueText=[
 ['銅像の銘板','東アジア連邦共和国　建国の父\nこの銅像は、東アジア連邦共和国の建国を導いた人物の功績をたたえ、その姿を後世に伝えるために建立された。'],
 ['妖狐','（東アジア……連邦共和国？　聞き慣れない名ね。神社に来る人たちは、この国を「日本」って呼んでいたはずだけど……）']
]
const ivanAdmission=[
 ['イワン','沢渡、お前を待っていたぞ。'],
 ['イワン','澤村所長が中で待ってる。早く入れ。']
]
function ivanDialogue(head,outfit){
 if(risa.state!=='complete'||!['','travel'].includes(fifth.state))return null
 if(head===surgeonLook.head&&outfit===surgeonLook.outfit)return fifthTravel()?ivanAdmission:[
  ['イワン','沢渡、何しに来た？　澤村所長から今日は休めと言われてるんだろう。'],
  ['イワン','だったら、言われたとおり休め。病院であんな目に遭ったばかりだろうが。']
 ]
 const lines=[]
 if(outfit===surgeonLook.outfit&&head!==surgeonLook.head)lines.push(
  ['イワン','待て。白衣を着たって駄目だ。お前、ここの研究員じゃないな。'],
  ['妖狐','えっ……どうして分かったの？'],
  ['イワン','ここの研究員の顔は全員、頭に入ってる。門番だからな。'])
 if(head===risaLook.head)lines.push(
  ['イワン','理沙、澤村所長がお前を捜してるぞ。さっきから研究所の中で、ずっとお前にメッセージを送り続けてる。'],
  ['妖狐','（えっ？　理沙のスマホ、確認してみよう……）'],
  ['理沙のスマホ','澤村　／　未読通知 99件'],
  ['妖狐','（……全部、あいつから？）'])
 return lines.length?lines:null
}
function talkToPost(){
 speaker=nearbyPost()
 if(!speaker)return
 if(speaker===visit.lab||speaker===visit.hospital){const site=speaker;speaker=null;postHint.hidden=true;return visitRoom(site===visit.lab?"lab":"hospital")}
 if(speaker===fifth||speaker.post?.label==='研究所'){
  const ivan=speaker===fifth?postGuards.find(g=>g.post.label==='研究所'&&g.hp&&!g.charm):speaker
  const lines=ivanDialogue(parts.head[active.head].id,parts.outfit[active.outfit].id)
  if(ivan&&lines){
   postHint.hidden=homeHint.hidden=true
   return startEncounter(ivan,lines,lines===ivanAdmission?()=>{if(fifthTravel()&&commandNet.mode!=='attack')enterFifth('lab')}:null)
  }
  if(speaker===fifth){speaker=null;postHint.hidden=homeHint.hidden=true;return void enterFifth('lab')}
 }
 if(speaker===closedClinic){postHint.hidden=true;return startEncounter(speaker,closedClinic.lines,null)}
 if(speaker===risa){postHint.hidden=true;return startEncounter(risa,risaRegret,null)}
 if(speaker.post?.label==='病院'&&risa.state==='done'){
  postHint.hidden=homeHint.hidden=true
  if(parts.outfit[active.outfit].id!==risaLook.outfit)return startEncounter(speaker,clinicDressCode,null)
  if(!wearingRisa())return startEncounter(speaker,clinicSuspicion,null)
  return startEncounter(speaker,clinicAdmission,enterHospital)
 }
 keys={};queued=false;talkIndex=-1;talkLines=[]
 const lines=speaker.resident?(speaker.look?(risa.state==='complete'?closedHospitalComplaint:active.head===0?wantedTalk:hospitalComplaint):speaker.seat===2?parkHistoryTalk:benchTalk):speaker===parkStatue?statueText:active.outfit===0&&shrineOutfitTalk[speaker.post.label]
 if(lines){
  talkLines=lines;talkIndex=0
  if(lines===shrineOutfitTalk['研究所'])hearingSound('latch')
 }
 if(!lines)byId('talkName').textContent=speaker.post.label+'警備兵'
 conversation.showModal()
 showTalkLine()
}
function showTalkLine(){
 if(speaker===blueStory)blueCue()
 if(fifth.mode)fifthCue()
 if(ward.active&&ward.mode==='siege')siegeCue()
 if(risa.mode)fourthCue()
 if(hearing.mode)hearingCue()
 const choice=encounter?encounter.replies:talkIndex<0&&postReplies[speaker.post.label]
 if(encounter||Array.isArray(talkLines[talkIndex])){
  const [name,line]=talkLines[talkIndex]
  byId('talkName').textContent=name;byId('talkLine').textContent=line
 }else byId('talkLine').textContent=talkIndex<0?speaker.post.line:talkLines[talkIndex]
 const row=byId('talkActions'),hint=document.createElement('span')
 hint.textContent=choice?'← → 選択　 Enter 決定':'Enter で進む'
 row.replaceChildren(hint)
 const end=talkIndex===talkLines.length-1
 for(const label of choice?Object.keys(choice):[end&&!hearing.mode?'会話を終える':'次へ　▶']){
  const button=document.createElement('button')
  button.textContent=speaker===blueStory?(end&&blueStory.mode==='return'?'二人で出る':'次へ　▶'):speaker===fifthFight?'自由散策に戻る':fifth.mode&&end?'次へ　▶':label
  if((speaker===blueStory&&blueStory.hold)||(fifth.mode&&fifth.hold)){button.disabled=true;button.textContent='……'}
  button.onclick=()=>{
   if(fifth.mode&&fifth.age<fifth.hold)return
   if(choice){
    const reply=choice[label]
    talkLines=typeof reply==='function'?reply():reply
    if(encounter){encounter.replies=null;talkIndex=-1}
   }
   if(talkIndex+1>=talkLines.length)return endTalk()
   talkIndex++;showTalkLine()
  }
  row.append(button)
 }
 row.querySelector('button').focus()
}
function endTalk(){
 const done=encounter;encounter=null
 conversation.close();speaker=null;keys={};queued=false
 last=start=performance.now();count=0
 done?.finish?.()
}
conversation.oncancel=e=>{e.preventDefault();cancelTalk()}
function cancelTalk(){
 if(fifth.mode)return
 if(fifthFight.active||wardFight.active||streetEnding.active||home.story||risa.mode||ward.active||talkLines===clinicAdmission||talkLines===ivanAdmission)return
 if(hearing.mode&&hearing.mode!=='search')return
 if(hearing.mode)hearing.reading=null
 endTalk()
}
function talkInput(e){
 if(e.ctrlKey||e.metaKey||e.altKey)return
 e.preventDefault()
 if(e.repeat)return
 const options=[...byId('talkActions').querySelectorAll('button')]
 if(e.code==='Escape')cancelTalk()
 else if(e.code.startsWith('Arrow')||e.code==='Tab'){
  const step=(hearing.mode==='quiz'||conversation.dataset.scene==='replay')&&['ArrowUp','ArrowDown'].includes(e.code)?2:1
  const sign=['ArrowLeft','ArrowUp'].includes(e.code)||e.shiftKey?-1:1
  options[(options.indexOf(document.activeElement)+sign*step+options.length)%options.length].focus()
 }
 else if(['Enter','NumpadEnter','Space'].includes(e.code)||logicalKey(physicalKey(e))==='KeyL'){
  const selected=options.includes(document.activeElement)?document.activeElement:options[0]
  selected.click()
 }
}
// Frame both participants without changing the guard's gameplay facing or sight.
function renderTalk(){
 if(streetEnding.active)return streetEndingFrame()
 if(fifthFight.active)return renderDistrict()
 if(wardFight.active)return wardFilmFrame()
 if(speaker===parkStatue||speaker===risa||speaker===closedClinic){renderDistrict();return}
 if(encounter&&episode.phase==='lab'&&speaker.pos.distanceToSquared(p)>12.25){
  const dir=p.clone().sub(speaker.pos).normalize()
  const target=speaker.pos.clone().setY(1.25)
  const eye=speaker.pos.clone().setY(1.58).addScaledVector(dir,2.45)
  speaker.root.rotation.y=Math.atan2(dir.x,dir.z)
  storyView(eye,target,43)
  renderDistrict()
  return
 }
 const mid=p.clone().lerp(speaker.pos,.5).setY(.72)
 const side=speaker.pos.clone().sub(p).setY(0).normalize()
 const radius=Math.max(3.25,2.8/cam.aspect)
 let best=-Infinity
 for(let i=0;i<16;i++){
  const a=i*Math.PI/8,v=new V(Math.sin(a),.38,Math.cos(a)).normalize()
  const eye=mid.clone().addScaledVector(v,radius)
  const score=reach(mid,v,radius)-2*Math.abs(side.dot(v))+.27*v.z
   +(clearPath3(eye,heroPoint(1.4))?3:0)+(clearPath3(eye,speaker.pos.clone().setY(1.4))?3:0)
  if(score>best){best=score;cam.position.copy(eye)}
 }
 const angle=actor.rotation.y,face=speaker.root.rotation.y,fov=cam.fov,visible=actor.visible
 actor.rotation.y=Math.atan2(side.x,side.z);if(!speaker.resident)speaker.root.rotation.y=actor.rotation.y+Math.PI
 actor.visible=true
 for(const m of materials)m.opacity=1
 cam.fov=45;cam.updateProjectionMatrix();cam.lookAt(mid)
 renderDistrict()
 actor.rotation.y=angle;speaker.root.rotation.y=face;actor.visible=visible
 cam.fov=fov;cam.updateProjectionMatrix()
}

function nearbyPost(){
 if(episode.active)return null
 if(cast||airborne||jumpTime>=0||commandNet.mode==='attack')return null
 const entry=visitEntrance();if(entry)return entry
 if(risa.state==='complete'&&checkpoint==='city'&&Math.abs(p.x-CLINIC.x-.55)<2.35&&p.z>CLINIC.z+5.3&&p.z<CLINIC.z+10.4)return closedClinic
 if(nearRisaDoor())return risa
 if(fifthTravel()&&nearFifthDoor())return fifth
 const seated=citizens.find(c=>c.resident&&!c.flee&&p.distanceToSquared(c.pos)<2.5**2&&(p.x-c.pos.x)*Math.sin(c.root.rotation.y)+(p.z-c.pos.z)*Math.cos(c.root.rotation.y)>.35)
 if(seated)return seated
 if(commandNet.mode!=='patrol')return null
 if(!pursuit.active&&Math.hypot(p.x-PARK.x,p.z-PARK.z+2.24)<=3.3)return parkStatue
 let best=null,distance=2.5**2
 for(const g of postGuards){
  if(!g.post.line||!g.hp||g.charm)continue
  const d=p.distanceToSquared(g.pos)+footY**2
  if(d<=distance&&clearPath3(heroPoint(1.45),g.pos.clone().setY(1.5))){
   best=g;distance=d
  }
 }
 return best
}
function updatePostHint(now){
 const g=ready&&!atTitle&&!life.down&&!cut.active&&!pausePanel.open&&!prefs.open&&!menu.open&&!closet.open&&nearbyPost()
 postHint.hidden=!g
 if(!g)return
 const text='['+binding('KeyL')+'] '+(g===visit.lab||g===visit.hospital?g.label+'に入る':g===fifth?'研究所に入る':g===closedClinic?(fifth.state==='storyClear'?'病院を調べる（入館にはナース服が必要）':'閉鎖された病院を調べる'):g===risa?'理沙の家の扉を調べる':g.resident?(g.look?'ベンチの女性と話す':'ベンチの男性と話す'):g===parkStatue?'銅像を調べる':g.post.label+'の警備兵と話す'+(g.post.label==='研究所'&&fifth.state==='storyClear'?'（入館には白衣が必要）':''))
 if(postHint.textContent!==text)postHint.textContent=text
}
function createPosts(){
 const sites=[
  ['病院','申し訳ないっす！ここは今使えないっす！',CLINIC,.55,7.55,'baton'],
  ['研究所','おい！ここは立ち入り禁止だぞ！',LAB,-4.3,8.74,'rifle'],
  ...[-6.8,-4.6,-2.8,.05].map((x,i)=>['検問所',null,inspectionDoor,x,1.56,i%2?'baton':'rifle'])
 ]
 for(const [label,line,site,x,z,kind] of sites){
  const g=createSoldier(1000+postGuards.length,copySoldier(soldierTemplates.rifle))
  const center=new V(site.x,0,site.z)
  g.post={label,line,center,home:center.clone().add(new V(x,0,z))}
  g.equip(kind)
  postGuards.push(g)
 }
}
function resizePatrols(count){
 if(!soldierTemplates.rifle)return
 clearGrenades()
 const total=count*4
 while(soldierPool.length<total){
  soldierPool.push(createSoldier(soldierPool.length,copySoldier(soldierTemplates.rifle)))
 }
 for(const g of soldierPool){
  if(g.id>=total)scene.remove(g.root,g.trace,g.flashMesh)
  else if(!g.root.parent)scene.add(g.root,g.trace,g.flashMesh)
 }
 if(!postGuards.length)createPosts()
 syncClinic()
 guards.splice(0,guards.length,...soldierPool.slice(0,total),...postGuards)
 patrols.splice(0,patrols.length,...Array.from({length:count},(_,id)=>({id,members:[]})))
}
function createSoldier(id,model,kind='rifle'){
 const guardRoot=new T.Group(),guardPos=guardRoot.position
 const guard={id,pos:guardPos,root:guardRoot,model,kind}
 // All variants share bone order and bind matrices. Keep the animated rig
 // and muzzle reference intact when this pool slot is assigned a new role.
 guard.equip=kind=>{
  if(guard.kind===kind)return
  const src=soldierTemplates[kind]
  const muzzle=model.getObjectByName('Muzzle'),tip=src.getObjectByName('Muzzle')
  const body=model.getObjectByProperty('isSkinnedMesh',true),skin=src.getObjectByProperty('isSkinnedMesh',true)
  body.geometry=skin.geometry;body.material=skin.material
  body.boundingSphere=body.boundingBox=null
  const gun=muzzle.parent,weapon=tip.parent
  gun.geometry=weapon.geometry;gun.material=weapon.material
  gun.position.copy(weapon.position);gun.quaternion.copy(weapon.quaternion);gun.scale.copy(weapon.scale)
  muzzle.position.copy(tip.position)
  guard.kind=kind
 }
 scene.add(guardRoot)
 const guardTrace=new T.Mesh(new T.CylinderGeometry(.012,.016,1,6),new T.MeshBasicMaterial({color:0xffd172,transparent:true,opacity:.93}))
 const guardFlash=new T.Mesh(new T.OctahedronGeometry(.098),new T.MeshBasicMaterial({color:0xfff5b9}))
 scene.add(guardTrace,guardFlash)

  guardRoot.add(model)
  const shade=shadow.clone()
  shade.position.set(0,.024,0);guardRoot.add(shade)
  guard.motion=makeGuardMotion(model,shade,guard)
  function fresh(pos,yaw){
  guardRoot.visible=true
  guardPos.copy(pos);guardRoot.rotation.set(0,yaw,0)
  Object.assign(guard,{hp:guardRules[guard.kind+'HP'],mp:guardRules[guard.kind+'MP'],state:'patrol',deadTime:0,charm:0,alert:0,recognized:false,focus:null,reaction:0,lastHit:null,
   escape:null,lastSeen:new V(),burst:0,cool:.55,flash:0,shotCount:0,hitTime:0,backing:false,searchYaw:0,searchPath:null,
   swing:-1,windup:-1,reload:0,cycle:0,lastDamage:0})
  guardTrace.visible=guardFlash.visible=false
  guard.motion?.reset()

  guard.checked=false;guard.subject=null;guard.searchSpot=null;guard.seesHero=false
  guard.reinforced=false;guard.previous=pos.clone()
 }
 function guardSight(subject=actor){
  const q=subjectPos(subject)
  const dx=q.x-guardPos.x,dz=q.z-guardPos.z,d=Math.hypot(dx,dz)
  const facing=(dx*Math.sin(guardRoot.rotation.y)+dz*Math.cos(guardRoot.rotation.y))/Math.max(.001,d)
  const clear=canSeeSubject(guardPos,subject)
  const inRange=clear&&guardRules.detection>0&&d<=guardRules.detection
  const angle=episode.phase==='lab'?labViewAngle:guardRules.viewAngle
  const visible=inRange&&facing+1e-8>=Math.cos(angle*Math.PI/360)
  return {d,clear,visible,near:inRange&&guardRules.expose>0&&d<=guardRules.expose}
 }
 // Keep a visible decoy until it is lost. Seeing the caster and
 // recognizing a decoy's face are independent observations.
 function chooseSubject(sight){
  if(sight.near||(sight.visible&&active.head===0))guard.recognized=true
  let best=null,distance=Infinity
  for(const clone of squad){
   if(!clone.live||(clone.head!==0&&!clone.exposed))continue
   const scan=guardSight(clone)
   if(!scan.visible&&!scan.near)continue
   if(guard.focus===clone)return clone
   if(scan.d<distance){best=clone;distance=scan.d}
  }
  return best||(guard.recognized&&(sight.visible||sight.near)?actor:null)
 }
 function detect(subject){
  const q=subjectPos(subject)
  if(guard.focus!==subject){
   guardState('detect')
   guard.focus=subject;guard.reaction=guardRules.reaction
   guard.flash=0;guard.cool=0
  }
  guard.lastSeen.copy(q)
  guardRoot.rotation.y=Math.atan2(q.x-guardPos.x,q.z-guardPos.z)
 }
 function guardState(state){
  guard.state=state
  if(state!=='alert'){guard.searchPath=null;guard.alert=0}
  if(['down','charm','alert','patrol'].includes(state)){
   guard.focus=null;guard.reaction=0;guard.flash=0
  }
  if(state!=='fight'){
   guard.swing=guard.windup=-1
   guard.burst=0;guard.cool=.45;guard.backing=false;guard.escape=null
  }
 }
 function noticeHero(){
  if(!guard.hp||guard.charm>0)return
  guard.recognized=true
  detect(chooseSubject(guardSight())||actor)
 }
 function investigate(){
  guardState('alert')
  guard.alert=guardRules.alert
  guard.searchYaw=guardRoot.rotation.y
  guard.searchPath=searchRoute()
 }
 // Freeze the destination at the last sighting. Other characters only
 // obstruct movement, never supply a new destination through cover.
 function searchRoute(){
  const people=[p,...squad.filter(s=>s.live).map(s=>s.root.position)]
  const clear=(a,b)=>{
   if(!passable(a,b))return false
   const dx=b.x-a.x,dz=b.z-a.z
   return people.every(q=>{
    const x=q.x-a.x,z=q.z-a.z,u=clamp((x*dx+z*dz)/(dx*dx+dz*dz||1),0,1)
    return (x-u*dx)**2+(z-u*dz)**2>=Math.min(.72**2,x*x+z*z)-1e-8
   })
  }
  const goal=guard.searchSpot||guard.lastSeen
  if(clear(guardPos,goal))return [goal]
  const nodes=[guardPos,goal,...corners]
  for(const q of people)for(let i=0;i<10;i++){
   const a=i*Math.PI/5,v=new V(q.x+.8*Math.sin(a),0,q.z+.8*Math.cos(a))
   if(passable(v,v))nodes.push(v)
  }
  // Find the closest reachable substitute if the remembered spot is occupied.
  const dist=nodes.map(()=>Infinity),prev=[],done=new Set()
  dist[0]=0
  let nearest=0
  while(true){
   let i=-1,best=Infinity
   for(let j=0;j<nodes.length;j++)if(!done.has(j)&&dist[j]<best){i=j;best=dist[j]}
   if(i<0)break
   done.add(i)
   if(nodes[i].distanceToSquared(goal)<nodes[nearest].distanceToSquared(goal))nearest=i
   if(i===1)break
   for(let j=1;j<nodes.length;j++){
    if(done.has(j))continue
    const d=best+nodes[i].distanceTo(nodes[j])
    if(d<dist[j]&&clear(nodes[i],nodes[j])){dist[j]=d;prev[j]=i}
   }
  }
  const path=[]
  for(let i=nearest;i;i=prev[i])path.unshift(nodes[i])
  return path
 }
 function searchGuard(dt){
  const path=guard.searchPath
  if(path){
   while(path.length&&guardPos.distanceTo(path[0])<.015)path.shift()
   if(path.length){
    const step=Math.min(guardRules.searchSpeed*dt,guardPos.distanceTo(path[0]))
    if(!moveGuard(path[0],step,false,true))guard.searchPath=searchRoute()
    return
   }
   // A temporary obstruction must not count as a completed inspection.
   if(guardPos.distanceTo(commandNet.last)>1.65){
    guard.searchPath=searchRoute()
    return
   }
   guard.searchPath=null
   guard.searchYaw=guardRoot.rotation.y
  }
  // The configured seconds belong to the sweep, irrespective of detour length.
  guard.alert=Math.max(0,guard.alert-dt)
  const phase=1-guard.alert/guardRules.alert
  guardRoot.rotation.y=guard.searchYaw+2.3*Math.sin(phase*2*Math.PI)
  if(guard.alert<1e-7){guard.checked=true;guard.alert=0}
 }
 function witnessChange(type){
  if(!guard.hp)return
  const sight=guardSight()
  if(!guard.charm&&(sight.visible||sight.near))noticeHero()
  else if(type==='head')guard.recognized=false
 }
 function hurtGuard(fx){
  if(guard.ally||fx.hit||!guard.hp)return
  fx.hit=true
  // The launch position survives dismissal, but a new summon never inherits blame.
  const attacker=fx.clone?(fx.owner?.live?fx.owner:null):actor
  const from=fx.firedFrom||(attacker&&subjectPos(attacker))
  if(from&&(guard.post||(guardRules.reportRadius>0&&from.distanceToSquared(guardPos)<=guardRules.reportRadius**2+1e-8))){
   const n=commandNet
   if(n.mode!=='attack')beginAssault(from,!fx.clone)
   if(guard.post&&!fx.clone){
    n.heroKnown=true
    for(const g of guards)if(g.hp)g.recognized=true
   }
   n.last.copy(from)
   n.reportUntil=Math.max(n.time+1.5,n.waves[0]?.at||0)
  }
  if(attacker===actor){
   if(guard.charm>0)guard.recognized=true
   else noticeHero()
  }else if(attacker){
   attacker.exposed=true
   if(!guard.charm)detect(attacker)
  }
  takeDamage(...attackPower(fx))
 }
 function takeDamage(hp,mp){
  if(!guard.hp||guard.ally)return
  guard.hp=Math.max(0,guard.hp-hp);guard.mp=Math.max(0,guard.mp-mp)
  if(!guard.hp){
   if(!episode.active)rollRecovery(guardPos)
   guardState('down');guard.charm=0;guard.deadTime=0;guard.subject=null;recordLoss(guard)
  }else if(!guard.mp&&!guard.charm){
   guardState('charm');guard.charm=guardRules.charm
  }
  guard.motion?.impact()
 }
 function moveGuard(target,step,back=false,straight=false){
  const q=guardPos
  const a=Math.atan2(target.x-q.x,target.z-q.z)+(back?Math.PI:0)
  const rush=guard.kind==='baton'&&guard.state==='chase'
  const offsets=rush?[0,.48,-.48,.93,-.93,1.36,-1.36,1.79,-1.79]:[0,.48,-.48,.93,-.93,1.36,-1.36]
  for(const offset of straight?[0]:offsets){
   const v=new V(q.x+Math.sin(a+offset)*step,0,q.z+Math.cos(a+offset)*step)
   if(guard.post&&guard.post.center.distanceToSquared(v)>postRadiusSq)continue
   if(!passable(q,v)||v.distanceTo(p)<Math.min(q.distanceTo(p),.72))continue
   if(squad.some(s=>s.live&&v.distanceTo(s.root.position)<Math.min(.72,q.distanceTo(s.root.position))))continue
   if(rush&&guards.some(g=>g!==guard&&g.hp&&g.kind==='baton'&&
    v.distanceToSquared(g.pos)<Math.min(.66**2,q.distanceToSquared(g.pos))))continue
   if(!back)guardRoot.rotation.y=a+offset
   q.copy(v);return true
  }
  return false
 }
 function retreatGuard(dt,d,subject,standOff){
  const enemyPos=subjectPos(subject)
  const step=Math.min(dt*guardRules.back,standOff-d)
  // Keep facing the target. Commit to a side exit instead of alternating
  // between two nearly identical directions against a wall.
  if(guard.escape){
   const v=guard.escape.clone().sub(guardPos)
   if(v.length()>.08&&passable(guardPos,guard.escape)){
    guardPos.addScaledVector(v.normalize(),step)
    return
   }
   guard.escape=null
  }
  const from=guardPos.clone()
  if(moveGuard(enemyPos,step,true)&&guardPos.distanceTo(enemyPos)>d+step*.4)return
  let score=-Infinity
  for(let i=0;i<32;i++){
   const angle=i*Math.PI/16
   const dir=new V(Math.sin(angle),0,Math.cos(angle))
   for(const len of [2.6,1.45,.75]){
    const end=from.clone().addScaledVector(dir,len)
    if(!passable(from,end)||end.distanceTo(enemyPos)<d+.1||!canSeeSubject(end,subject))continue
    const gain=end.distanceTo(enemyPos)-d
    if(gain>score){guard.escape=end;score=gain}
    break
   }
  }
 }
 function guardBeam(origin,target){
  const dir=target.clone().sub(origin)
  guardFlash.position.copy(origin);guardTrace.position.lerpVectors(origin,target,.5)
  guardTrace.scale.y=dir.length();guardTrace.quaternion.setFromUnitVectors(up,dir.normalize())
 }
 function fireGuard(){
  if(!guard.hp||!guard.focus||life.down)return false
  const origin=guard.motion.muzzle(),target=aimPoint(guard.focus,1.12)
  if(!clearPath3(guardPos.clone().setY(1.46),origin)||!clearPath3(origin,target))return false
  const chance=shotChance(guard.focus,guardPos.distanceTo(subjectPos(guard.focus)),guard.kind==='rotary')
  const hit=Math.random()<(guard.boss?chance+.38*(1-chance):chance)
  if(!hit){
   // Send the tracer past one shoulder, clipped by the first obstacle.
   const side=new V().subVectors(target,origin).cross(up).normalize()
   target.addScaledVector(side,(Math.random()<.5?-1:1)*(.68+Math.random()*.8))
   target.y+=Math.random()*.8-.4
   const direction=target.clone().sub(origin).normalize()
   target.copy(origin).addScaledVector(direction,reach(origin,direction,(guard.kind==='rotary'?guardRules.rotaryRange:guardRules.range)+2))
  }
  guard.motion.shoot(target);fireReport(origin,false)
  guardBeam(origin,target)
  guard.flash=.075;guard.shotCount++
  if(!hit)return true
  guard.hitTime=.19;guard.lastHit=guard.focus;guard.lastDamage=soldierDamage(guard.boss?leaderShot():guard.kind==='rotary'?guardRules.rotaryDamage:guardRules.shotDamage)
  showHit(guard.lastHit,target)
  if(guard.lastHit===actor)damageHero(guard.lastDamage)
  else damageClone(guard.lastHit,guard.lastDamage)
  return true
 }

 // Pick the nearest free opening in the front rank. Step around an
 // occupied slot at a wider radius before cutting in for the strike.
 function closeWithBaton(q,d,dt){
  const reach=guardRules.batonStart
  if(!guard.ally&&d<reach+1.53){
   const front=guards.filter(g=>g!==guard&&g.hp&&g.kind==='baton'&&g.pos.distanceToSquared(q)<(reach+.18)**2)
   if(front.length){
    const yaw=Math.atan2(guardPos.x-q.x,guardPos.z-q.z)
    const at=(angle,r)=>new V(q.x+Math.sin(angle)*r,0,q.z+Math.cos(angle)*r)
    for(let i=0;i<=40;i++){
     const turn=Math.ceil(i/2)*(i%2?1:-1)*Math.PI/20
     const slot=at(yaw+turn,reach-.09)
     if(front.some(g=>g.pos.distanceToSquared(slot)<.74**2)||!passable(q,slot))continue
     if(!i)break
     const goal=Math.abs(turn)>.36?at(yaw+Math.sign(turn)*.34,Math.max(reach+.72,d-.38)):slot
     if(!passable(guardPos,goal))continue
     if(moveGuard(goal,Math.min(guardRules.chase*dt,guardPos.distanceTo(goal)))){
      guardRoot.rotation.y=yaw+Math.PI
      return
     }
    }
   }
  }
  approachReport(guard,q,guardRules.chase,dt)
 }
 function batonAttack(subject,q,d,dt){
  if(guard.swing<0&&d>guardRules.batonStart+1e-8){
   if(guard.post&&guard.post.center.distanceToSquared(q)>postRadiusSq){guardState('fight');return}
   if(guard.state!=='chase')guardState('chase')
   closeWithBaton(q,d,dt)
   return
  }
  guardState('fight')
  if(guard.swing<0){
   if(guard.reload>1e-8)return
   guard.swing=0;guard.swingYaw=guardRoot.rotation.y
   guard.reload=guard.cycle=guardRules.batonInterval
  }
  // Commit to the swing direction. A sidestep or retreat can evade it.
  guardRoot.rotation.y=guard.swingYaw
  const prev=guard.swing
  guard.swing+=dt
  if(prev<.21&&guard.swing>=.21)playWeapon('swish',guardPos)
  if(prev<.39&&guard.swing>=.39){
   const hit=aimPoint(subject,1.06)
   const along=(q.x-guardPos.x)*Math.sin(guard.swingYaw)+(q.z-guardPos.z)*Math.cos(guard.swingYaw)
   if(d<=guardRules.batonRange+1e-8&&along+1e-8>=d*guardRules.batonFacing&&clearPath3(guardPos.clone().setY(1.27),hit)){
    guard.hitTime=.23;guard.lastHit=subject;guard.lastDamage=soldierDamage(guardRules.batonDamage)
    playWeapon('smack',hit)
    if(guard.ally)subject.takeDamage(guard.lastDamage,0)
    else{
     showHit(subject,hit)
     if(subject===actor)damageHero(guard.lastDamage)
     else damageClone(subject,guard.lastDamage)
    }
   }
  }
  if(guard.swing>=.85-1e-8)guard.swing=-1
 }
 function grenadeAttack(q,dt){
  if(guard.cool>0||guard.reload>=.65)return
  guard.windup=Math.min(.65-guard.reload,Math.max(0,guard.windup)+dt)
  if(guard.windup<.65-1e-8)return
  guard.windup=-1
  const origin=guard.motion.muzzle()
  if(!clearPath3(guardPos.clone().setY(1.46),origin)){guard.cool=.4;return}
  const point=q.clone().setY(0)
  launchGrenade(guard,origin,point)
  guard.motion.shoot(point);playWeapon('launch',origin);fireReport(origin,true)
  guard.shotCount++
  guard.reload=guard.cycle=guardRules.enabled?guardRules.grenadeInterval:5.15+Math.random()*.65
 }
 function combat(subject,dt){
  guard.reload=Math.max(0,guard.reload-dt)
  if(subject){
   detect(subject)
   if(guard.state==='detect'){
    guard.reaction=Math.max(0,guard.reaction-dt)
    if(guard.reaction>1e-7)return
    guard.reaction=0
   }
   const q=subjectPos(subject),distance=q.distanceTo(guardPos)
   if(guard.kind==='baton')return batonAttack(subject,q,distance,dt)
   const launcher=guard.kind==='grenade'
   const rotary=guard.kind==='rotary'
   const range=launcher?guardRules.grenadeRange:rotary?guardRules.rotaryRange:guardRules.range
   const standOff=launcher?guardRules.grenadeStandOff:rotary?Math.min(range,guardRules.rotaryBack):guardRules.standOff
   if(distance>range+1e-8){
    if(guard.post&&guard.post.center.distanceToSquared(q)>postRadiusSq){guardState('fight');return}
    guardState('chase')
    moveGuard(q,dt*(rotary?guardRules.rotarySpeed:guardRules.chase));return
   }
   guardState('fight')
   if(guard.post&&distance>4&&guard.post.center.distanceToSquared(q)<=postRadiusSq){
    moveGuard(q,Math.min(distance-4,guardRules.chase*dt))
   }
   if(!guard.post&&distance<standOff-.18)guard.backing=true
   if(distance>=standOff-.01){guard.backing=false;guard.escape=null}
   if(guard.backing&&guard.windup<0)retreatGuard(dt,distance,subject,standOff)
   guard.cool-=dt
   if(launcher)return grenadeAttack(q,dt)
   if(guard.cool<=0){
    if(!guard.burst)guard.burst=guard.boss?1:rotary?guardRules.rotaryCount:guardRules.burstSize
    const fired=fireGuard()
    if(guard.state!=='fight')return // A new target gets its own reaction time.
    if(fired)guard.burst--
    guard.cool=rotary?(guard.burst?guardRules.rotaryInterval:guardRules.rotaryDelay)+Math.max(-dt,guard.cool):guard.boss?.76:guard.burst?guardRules.roundDelay:guardRules.burstDelay
   }
   return
  }

 }
 function animate(dt){
  const dx=guardPos.x-guard.previous.x,dz=guardPos.z-guard.previous.z
  if(guardRoot.visible){
   guard.motion.tick(dt,dx,dz)
   if(guard.flash>0)guardBeam(guard.motion.muzzle(),guard.motion.traceEnd)
  }
  guardTrace.visible=guardFlash.visible=!life.down&&guard.flash>0&&guard.state==='fight'
 }
 Object.assign(guard,{fresh,takeDamage,damage:hurtGuard,sight:guardSight,choose:chooseSubject,move:moveGuard,combat,animate,
  stateTo:guardState,investigate,search:searchGuard,witness:witnessChange,trace:guardTrace,flashMesh:guardFlash})
 return guard
}
// Shared street intersections, with a two-by-two formation at each stop.
const streets=[]
for(const x of roadCenters)for(const z of roadCenters){
 if(x===LAB.x&&z===LAB.z)continue
 streets.push(new V(x,0,z))
}
// Bypass the guardhouse without narrowing the four-person formation.
streets.push(new V(0,0,-67.6),new V(18,0,-67.6))
const formation=[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]]
function slotAt(center,i){
 const [x,z]=formation[i]
 return new V(center.x+x,0,center.z+z)
}
const lanes=new Map(streets.map(a=>[a,streets.filter(b=>
 a!==b&&(a.x===b.x||a.z===b.z)&&a.distanceTo(b)<=20*gridScale&&formation.every((_,i)=>passable(slotAt(a,i),slotAt(b,i))))]))
function resetGuard(random=false){
 if(!guards.length)return
 syncClinic()
 if(!random)speaker=null
 for(const g of postGuards){
  if(!random||g.hp===undefined)g.fresh(g.post.home,0)
  else{
   g.recognized=false;g.subject=null
   if(g.hp&&!g.charm){g.stateTo('patrol');g.root.rotation.y=0}
  }
 }
 for(const s of squad)s.exposed=false
 Object.assign(commandNet,{mode:'patrol',heroKnown:false,time:0,reportUntil:0,waves:[],searchers:[],losses:[],incoming:[],deployed:0,replacements:0})
 commandNet.last.set(0,0,0)
 const used=[]
 for(const team of patrols){
  const sites=streets.filter(q=>q.distanceTo(p)>31.1&&!used.includes(q))
  const spaced=sites.filter(q=>used.every(v=>v.distanceTo(q)>18))
  const choices=spaced.length?spaced:sites
  const home=random?choices[Math.floor(Math.random()*choices.length)]:streets.find(q=>q.x===[-12,28,-28,28,-48,48,-28,12][team.id]*gridScale&&q.z===[0,-12,-28,28,28,-28,48,-48][team.id]*gridScale)
  used.push(home)
  team.node=home;team.previous=null;team.next=null;team.center=home.clone()
  team.members=guards.slice(4*team.id,4*team.id+4)
  equipTeam(team.members)
  const yaw=random?Math.random()*2*Math.PI:Math.PI/2
  team.members.forEach((g,i)=>{g.team=team;g.fresh(slotAt(home,i),yaw)})
 }
 byId('guardHit').textContent=''
 byId('sightAlert').hidden=true
 byId('incomingStatus').textContent=''
}
function patrol(team,dt){
 if(team.members.some(g=>g.hp&&(g.charm||g.subject||g.pos.distanceTo(team.center)>2)))return
 if(!team.next){
  const options=lanes.get(team.node).filter(q=>q!==team.previous&&!patrols.some(t=>t!==team&&t.next===q))
  team.next=options[Math.floor(Math.random()*options.length)]||team.previous||lanes.get(team.node)[0]
 }
 const d=team.center.distanceTo(team.next)
 team.center.lerp(team.next,Math.min(1,dt*guardRules.patrol/(d||1)))
 if(d<=dt*guardRules.patrol){team.previous=team.node;team.node=team.next;team.next=null}
}
function approachReport(g,dest,speed,dt){
 if(g.pos.distanceTo(dest)<.04)return
 let goal=dest
 if(!passable(g.pos,dest)){
  updateRoutes(dest);goal=waypoint(g.pos,dest)
 }
 if(goal)g.move(goal,Math.min(speed*dt,g.pos.distanceTo(goal)))
}
function witnessChange(type){
 for(const g of guards)g.witness(type)
 if(type==='head')commandNet.heroKnown=guards.some(g=>g.hp&&g.recognized)
}
function witnessSummon(){for(const g of guards)if(g.hp&&!g.charm&&g.sight().visible)g.witness('summon')}
function recordLoss(g){
 if(crossing.active||episode.active||wardFight.active||fifthFight.boss||g.post)return
 const n=commandNet
 if(n.mode!=='attack')return
 if(fifthFight.active){
  fifthFight.kills++
  if(fifthFight.kills>fifthFight.goal-guards.length)return
 }
 n.losses.push(g)
 if(n.losses.length===4){
  n.incoming.push({members:n.losses,remaining:guardRules.reinforcementDelay})
  // An earlier call can have a longer delay if settings changed mid-battle.
  n.incoming.sort((a,b)=>a.remaining-b.remaining)
  n.losses=[]
 }
}
function forgetAttacker(s,changedHead=false){
 if(changedHead&&s.exposed&&guards.some(g=>g.hp&&!g.charm&&g.sight(s).visible))return
 s.exposed=false
 for(const g of guards){
  if(g.focus===s){g.stateTo(fifthFight.active||crossing.active?'chase':'patrol');g.focus=null}
  if(g.subject===s)g.subject=null
 }
}
function beginAssault(center=p,heroKnown=true){
 if(episode.active)return
 if(conversation.open)endTalk()
 const n=commandNet
 n.heroKnown=heroKnown
 if(n.mode==='patrol')n.losses=[]
 n.mode='attack';n.time=0;n.reportUntil=0;n.deployed=0;n.searchers=[]
 for(const c of citizens)fleeCitizen(c)
 // Freeze each wave's original roster. Mixed losses can change team membership.
 n.waves=patrols.flatMap(team=>{
  const members=team.members.filter(g=>g.hp&&center.distanceTo(g.pos)>guardRules.warpRadius+1e-8)
  if(!members.length)return []
  const distance=members.reduce((d,g)=>d+center.distanceTo(g.pos),0)/members.length
  return [{members,distance}]
 }).sort((a,b)=>a.distance-b.distance)
 n.waveCount=n.waves.length
 let previous=-Infinity
 for(const w of n.waves){
  w.at=Math.max(previous+guardRules.waveGap,.35+w.distance/28)
  previous=w.at
 }
 for(const g of guards)if(g.hp){
  g.reinforced=false;g.recognized=heroKnown;g.checked=false
  if(!g.charm)g.stateTo('patrol')
 }
}
// Test complete, compact landing groups on a circle. Prefer clear fire lanes;
// if a courtyard has none the group takes the nearest navigable approach.
function land(group,replace=false,center=p,radius=guardRules.warpRadius){
 const occupied=guards.filter(g=>g.hp&&!group.includes(g)).map(g=>g.pos)
 occupied.push(p.clone().setY(0))
 for(const s of squad)if(s.live)occupied.push(s.root.position)
 const clear=q=>passable(q,q)&&occupied.every(x=>x.distanceToSquared(q)>.88**2)
 const start=Math.random()*Math.PI*2
 if(fifthFight.active)occupied.push(fifthFight.ally.pos)
 const point=a=>new V(center.x+Math.sin(a)*radius,0,center.z+Math.cos(a)*radius)
 const origin=center.clone().setY(1.52)
 let best=-1,chosen
 for(let k=0;k<180;k++){
  const a=start+k*2.39996323
  const slots=group.map((g,i)=>point(a+(i-(group.length-1)/2)*1.12/radius))
  if(!slots.every(clear))continue
  const score=slots.filter(q=>clearPath3(q.clone().setY(1.63),origin)).length
  if(score>best){best=score;chosen=slots}
  if(best===group.length)break
 }
 if(!chosen){
  chosen=[]
  // Crowded corners may not fit every squad on the same small circle.
  for(let ring=0;ring<20&&chosen.length<group.length;ring++,radius+=1.1){
   for(let k=0;k<720&&chosen.length<group.length;k++){
    const q=point(start+k*Math.PI/360)
    if(clear(q)&&chosen.every(v=>v.distanceTo(q)>1))chosen.push(q)
   }
  }
 }
 if(chosen.length<group.length)return false
 if(replace)equipTeam(group)
 group.forEach((g,i)=>{
  const q=chosen[i],yaw=Math.atan2(center.x-q.x,center.z-q.z)
  if(replace)g.fresh(q,yaw)
  else{
   g.pos.copy(q);g.previous.copy(q);g.root.rotation.y=yaw
   if(!g.charm)g.stateTo('patrol')
  }
  g.recognized=commandNet.heroKnown;g.subject=null;g.justLanded=true
 })
 return true
}
function sendWaves(seen){
 const n=commandNet
 while((seen||n.reportUntil>0)&&n.waves.length&&n.waves[0].at<=n.time){
  const w=n.waves[0],group=w.members.filter(g=>g.hp&&!g.reinforced)
  if(group.length&&!land(group,false,n.last))break
  n.waves.shift();n.deployed++
 }
}
function advanceReinforcements(dt){
 const n=commandNet
 // Reacquiring a target restarts the initial waves, never these timers.
 for(const wave of n.incoming)wave.remaining=Math.max(0,wave.remaining-dt)
 while(n.incoming.length&&n.incoming[0].remaining<=1e-8){
  const group=n.incoming[0].members
  const center=n.mode==='attack'&&n.heroKnown?p:n.last
  if(fifthFight.active){
   // Reuse a slot only once its previous occupant has disappeared.
   if(group.some(g=>g.state!=='absent'))break
   // A long city transfer radius may fall entirely outside the 35 m room.
   const far=Math.hypot(walkLimit+Math.abs(center.x),walkLimit+Math.abs(center.z))
   const range=Math.min(guardRules.warpRadius,far-2.5)
   if(!land(group,true,center,range)&&!land(group,true,center,14))break
   n.incoming.shift();n.replacements++
   for(const g of group){
    g.team={id:3+n.replacements}
    g.stateTo('chase');g.recognized=true
   }
   continue
  }
  if(!land(group,true,center))break
  n.incoming.shift();n.replacements++
  // Consolidate vacancies across squads without reviving any survivors.
  const team=group[0].team
  const displaced=team.members.filter(g=>!group.includes(g))
  for(const g of group)if(g.team!==team){
   const other=g.team,swap=displaced.pop()
   other.members[other.members.indexOf(g)]=swap;swap.team=other
  }
  const replacement={id:team.id,members:group,center:group[0].pos.clone(),node:null,previous:null,next:null}
  patrols[team.id]=replacement
  for(const g of group){g.team=replacement;g.reinforced=true}
 }
}
function assignSearch(){
 const n=commandNet
 n.searchers=n.searchers.filter(g=>g.hp)
 if(n.searchers.length===2)return
 const eligible=guards.filter(g=>!g.post&&g.hp&&!n.searchers.includes(g)).sort((a,b)=>a.pos.distanceTo(n.last)-b.pos.distanceTo(n.last))
 while(n.searchers.length<2&&eligible.length){
  const g=eligible.shift()
  g.checked=false;g.lastSeen.copy(n.last);g.searchSpot=n.last.clone()
  // Inspect the same location from separate positions, including at a wall.
  const other=n.searchers[0]
  if(other){
   const facing=Math.atan2(g.pos.x-n.last.x,g.pos.z-n.last.z)
   for(let i=0;i<24;i++){
    const a=facing+i*2.39996323
    const q=new V(n.last.x+.96*Math.sin(a),0,n.last.z+.96*Math.cos(a))
    if(passable(n.last,q)&&q.distanceTo(other.searchSpot)>.85){
     g.searchSpot=q;break
    }
   }
  }
  g.investigate()
  if(g.charm)g.state='charm'
  n.searchers.push(g)
 }
}
function beginSearch(){
 if(conversation.open)endTalk()
 const n=commandNet
 n.mode='alert';n.waves=[];n.searchers=[]
 for(const g of guards)if(g.hp&&!g.charm)g.stateTo('alert')
 assignSearch()
}
function scan(g){
 if(!g.hp||g.charm){g.subject=null;g.seesHero=false;return false}
 const sight=g.sight()
 // Visibility is independent of recognition and of which decoy is targeted.
 g.seesHero=sight.visible
 g.subject=g.choose(sight)
 return g.recognized&&(sight.visible||sight.near)
}
function tickGuard(dt){
 if(crossing.active)return tickCrossing(dt)
 if(fifthFight.active)return tickFifthFight(dt)
 if(wardFight.active)return tickWardFight(dt)
 if(episode.active)return tickShrineGuards(dt)
 const n=commandNet
 let seen=false,decoy=null
 for(const g of guards){
  g.previous.copy(g.pos);g.justLanded=false
  g.flash-=dt;g.hitTime-=dt
  if(!g.hp){
   g.deadTime+=dt
   if(g.deadTime>=guardRules.bodyTime){g.root.visible=false;g.state='absent'}
   if(n.mode==='patrol'&&g.deadTime>=guardRules.bodyTime+guardRules.respawnTime){
    g.fresh(g.post?g.post.home:slotAt(g.team.center,g.team.members.indexOf(g)),0)
   }
  }else if(g.charm){
   g.charm=Math.max(0,g.charm-dt)
   if(!g.charm){
    g.mp=guardRules[g.kind+'MP']
    g.stateTo('patrol')
    if(n.searchers.includes(g))g.investigate()
   }
  }
  if(g.post&&!g.post.line&&g.hp&&!g.charm&&(p.x-inspectionDoor.x)**2+(p.z-inspectionDoor.z)**2<=100){
   g.recognized=true
   for(const soldier of guards)if(soldier.hp)soldier.recognized=true
   n.heroKnown=true;g.subject=actor;seen=true
   g.seesHero=g.sight().visible
  }else if(scan(g))seen=true
  if(!g.subject)g.reload=Math.max(0,g.reload-dt)
  if(g.subject?.live&&g.subject.exposed)decoy=g.subject
 }
 if(seen)n.heroKnown=true
 // Observing an attacking clone relays its position, not the hidden player's.
 const contact=seen?actor:decoy
 seen=!!contact
 if(seen){
  if(!pursuit.active)n.reportUntil=0
  n.last.copy(subjectPos(contact))
  if(n.mode!=='attack')beginAssault(n.last,contact===actor)
 }
 if(n.mode==='attack'){
  n.time+=dt
  sendWaves(seen)
 }
 advanceReinforcements(dt)
 // Without a living searcher, an empty search would immediately reset
 // every squad. Wait for the next scheduled arrivals instead.
 const waitingForTeam=n.incoming.length>0&&!guards.some(g=>!g.post&&g.hp)
 if(n.mode==='attack'&&!waitingForTeam){
  if(!seen&&n.time>=n.reportUntil){
   const arrived=guards.filter(g=>g.justLanded)
   const heroSeen=arrived.some(g=>scan(g))
   const cloneSeen=arrived.find(g=>g.subject?.exposed)?.subject
   if(heroSeen){n.heroKnown=true;n.last.copy(p)}
   else if(cloneSeen)n.last.copy(subjectPos(cloneSeen))
   else beginSearch()
  }
 }
 if(n.mode==='alert')assignSearch()
 if(n.mode==='patrol')for(const t of patrols)patrol(t,dt)
 let engagingDecoy=false
 for(const g of guards){
  if(!g.hp||g.charm||life.down)continue
  if(g.justLanded)scan(g)
  if(g.subject&&(g.subject===actor||g.subject.live)){
   // A fox-faced double is a local target even if it has not attacked.
   // Do not report the disguised player or overwrite the search location.
   if(n.mode==='alert'&&g.subject.live)engagingDecoy=true
   g.combat(g.subject,dt)
  }else if(g.post){
   const pursue=n.mode==='attack'&&n.last.distanceToSquared(g.post.center)<=postRadiusSq
   const dest=pursue?n.last:g.post.home
   const state=pursue?'chase':'patrol'
   if(g.state!==state)g.stateTo(state)
   if(g.pos.distanceTo(dest)>.05)approachReport(g,dest,pursue?guardRules.chase:guardRules.patrol,dt)
   else if(!pursue)g.root.rotation.y=0
  }else if(n.mode==='alert'){
   if(n.searchers.includes(g)&&!g.checked){
    if(g.state!=='alert')g.investigate()
    g.search(dt)
   }else if(g.state!=='alert')g.stateTo('alert')
  }else if(n.mode==='attack'){
   if(g.state!=='chase'){g.stateTo('chase');g.focus=null;g.flash=0}
   if(!g.justLanded)approachReport(g,n.last,guardRules.chase,dt)
  }else{
   if(g.state!=='patrol')g.stateTo('patrol')
   const goal=slotAt(g.team.center,g.team.members.indexOf(g))
   approachReport(g,goal,g.pos.distanceTo(goal)>1?guardRules.chase:guardRules.patrol,dt)
  }
 }
 for(const g of guards)g.animate(dt)
 if(n.mode==='alert'&&!engagingDecoy&&!waitingForTeam&&n.searchers.every(g=>g.checked))resetGuard(true)
 updateGuardPanel()
}
function updateGuardPanel(){
 if(fifthFight.boss)return
 const n=commandNet,alive=guards.filter(g=>g.hp)
 const banner=byId('sightAlert')
 let viewers=0,exposed=false
 for(const guard of alive){
  if(!guard.seesHero||guard.charm)continue
  viewers++
  if(guard.recognized)exposed=true
 }
 const nearest=list=>list.reduce((a,b)=>a.pos.distanceToSquared(p)<b.pos.distanceToSquared(p)?a:b)
 const g=nearest(alive.length?alive:guards)
 const phase=n.mode==='attack'?(n.waves.length?'交戦　転送 '+n.deployed+'/'+n.waveCount:'交戦　増援 '+n.replacements):n.mode==='alert'?'警戒　確認 '+n.searchers.filter(x=>x.checked).length+'/'+n.searchers.length:'巡回中'
 const text=(id,t)=>{const el=byId(id);if(el.textContent!==t)el.textContent=t}
 text('sightCount',viewers+'人')
 text('sightState',exposed?'正体発覚':'未発覚')
 banner.classList.toggle('exposed',exposed)
 if(banner.hidden!==(viewers===0))banner.hidden=viewers===0
 text('netStatus',crossing.active?'攻撃態勢　接近中 '+alive.length+'人':fifthFight.active?'交戦中　撃破 '+fifthFight.kills+' / '+fifthFight.goal:(wardFight.active?'交戦中':episode.active?'交戦中':phase)+'　残り '+alive.length+'/'+guards.length)
 text('incomingStatus',fifthFight.active&&fifthFight.kills===fifthFight.goal?'制圧確認中':n.incoming.length?'増援待ち '+n.incoming.length+'隊　あと '+Math.ceil(n.incoming[0].remaining-1e-8)+' 秒':'')
 text('unitLabel',wardFight.active?'国家解放戦線':(episode.active?'襲撃部隊':g.post?g.post.label+'警備':'第'+(g.team.id+1)+'隊')+'　'+(g.kind==='rotary'?'ミニガン兵':soldierLabels[g.kind]))
 text('guardDist',g.pos.distanceTo(p).toFixed(1)+' m')
 const mode={patrol:'巡回',detect:'発覚',fight:g.backing?'後退射撃':'射撃',chase:'追撃',alert:n.searchers.includes(g)?g.checked?'確認済':g.searchPath?'捜索':'見回し':'待機',charm:'魅了',down:'ダウン',absent:'待機'}
 const status=byId('guardStatus')
 if(g.post){mode.patrol='警備';mode.fight='警戒'}
 if(g.kind==='baton')mode.fight=g.swing>=0?'警棒攻撃':'構え'
 if(g.kind==='grenade')mode.fight=g.windup>=0?'発射準備':g.backing?'後退':'装填'
 const detail=g.charm?g.charm.toFixed(1)+' 秒':g.focus===actor?'主人公':g.focus?'分身 '+(squad.indexOf(g.focus)+1):n.mode==='attack'&&n.waveCount?'転送 '+n.deployed+'/'+n.waveCount:''
 if(status.firstChild.textContent!==mode[g.state])status.firstChild.textContent=mode[g.state]
 if(status.lastChild.textContent!==detail)status.lastChild.textContent=detail
 const hit=guards.find(x=>x.hitTime>0)
 text('guardHit',hit?(hit.lastHit===actor?'被弾':'分身 '+(squad.indexOf(hit.lastHit)+1)+' 被弾')+' −'+hit.lastDamage:'')
 for(const stat of ['Hp','Mp']){
  const bar=byId('guard'+stat),value=g[stat.toLowerCase()],max=g.boss?leaderMax(stat.toLowerCase()):guardRules[g.kind+stat.toUpperCase()]
  if(bar.max!==max)bar.max=max
  if(bar.value!==value)bar.value=value
  if(bar.nextElementSibling.textContent!==String(value))bar.nextElementSibling.textContent=value
 }
}



// Flight is independent of its shooter. The warning and damage use the same
// stationary ground point, including when the original arc meets cover.
const grenades=[],grenadePool=[]
function grenadePoint(out,from,to,t,arc){
 out.lerpVectors(from,to,t)
 out.y+=arc*t*(1-t)
 return out
}
function grenadeLanding(from,target,arc){
 const point=target.clone().setY(0)
 // Intersect the horizontal path with each footprint. On that interval
 // the parabola's extreme heights occur at the two ends and its apex.
 const y=t=>from.y*(1-t)+arc*t*(1-t)
 const apex=.5-from.y/(2*arc)
 for(let attempt=0;attempt<8;attempt++){
  const dx=point.x-from.x,dz=point.z-from.z
  const length=Math.hypot(dx,dz)
  let first=Infinity
  for(const box of occluders){
   const x0=(box.min.x-from.x)/(dx||1e-10),x1=(box.max.x-from.x)/(dx||1e-10)
   const z0=(box.min.z-from.z)/(dz||1e-10),z1=(box.max.z-from.z)/(dz||1e-10)
   const a=Math.max(0,Math.min(x0,x1),Math.min(z0,z1))
   const b=Math.min(1,Math.max(x0,x1),Math.max(z0,z1))
   if(a>b||a>=first||Math.min(y(a),y(b))>box.max.y||y(clamp(apex,a,b))<box.min.y)continue
   first=a
  }
  if(first===Infinity)return point
  const fraction=Math.max(0,first-.16/Math.max(length,.001))
  point.set(from.x+dx*fraction,0,from.z+dz*fraction)
 }
 return from.clone().setY(0)
}
function grenadeWarningTexture(){
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d'),tau=Math.PI*2
 g.translate(256,256)
 const fill=g.createRadialGradient(0,0,0,0,0,252)
 fill.addColorStop(0,'#ff260d99');fill.addColorStop(.24,'#ff260d38')
 fill.addColorStop(.81,'#ff250f55');fill.addColorStop(1,'#ff380fb0')
 g.fillStyle=fill;g.beginPath();g.arc(0,0,252,0,tau);g.fill()
 function ring(radius,width,color){
  g.beginPath();g.arc(0,0,radius,0,tau);g.lineWidth=width;g.strokeStyle=color;g.stroke()
 }
 g.shadowColor='#ff2412';g.shadowBlur=12
 ring(247,14,'#ff3516');ring(249,5,'#fff2bc')
 g.shadowBlur=0
 g.setLineDash([13,10]);ring(230,7,'#ff974b');g.setLineDash([])
 ring(26,6,'#fff7be')
 g.fillStyle='#fff4ac'
 for(let i=0;i<4;i++){
  g.fillRect(-3,11,6,38)
  g.beginPath();g.moveTo(-14,222);g.lineTo(14,222);g.lineTo(0,202);g.closePath();g.fill()
  g.rotate(tau/4)
 }
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace
 return tex
}
const grenadeAssets={
 warning:grenadeWarningTexture(),plane:new T.PlaneGeometry(2,2),
 ring:new T.RingGeometry(.974,1,96),ball:new T.IcosahedronGeometry(.083,1),
 debris:new T.IcosahedronGeometry(1,0)
}
function createGrenade(){
 const root=new T.Group()
 function mesh(geometry,options){
  const item=new T.Mesh(geometry,new T.MeshBasicMaterial({transparent:true,depthWrite:false,...options}))
  root.add(item)
  return item
 }
 const warning=mesh(grenadeAssets.plane,{map:grenadeAssets.warning,fog:false})
 const timer=mesh(grenadeAssets.ring,{color:0xfff4a3,fog:false})
 warning.rotation.x=timer.rotation.x=-Math.PI/2
 warning.renderOrder=1;timer.renderOrder=2
 const ball=mesh(grenadeAssets.ball,{color:0xffbc3d})
 const glow=new T.Sprite(new T.SpriteMaterial({map:stamps.mist,color:0xff9e22,blending:T.AdditiveBlending,depthWrite:false}))
 glow.renderOrder=3;root.add(glow)
 // One draw call for the expanding fireball and the rising smoke.
 const plume=new T.InstancedMesh(grenadeAssets.debris,new T.MeshBasicMaterial({
  transparent:true,depthWrite:false
 }),14)
 plume.frustumCulled=false
 plume.instanceMatrix.setUsage(T.DynamicDrawUsage)
 root.add(plume)
 return {root,warning,timer,ball,glow,plume,age:0,origin:new V(),point:new V()}
}
function launchGrenade(g,origin,target){
 const fx=grenadePool.pop()||createGrenade()
 // Commit all settings at launch, including when reusing a pooled mesh.
 fx.flight=guardRules.grenadeFlight;fx.radius=guardRules.grenadeRadius
 fx.damage=soldierDamage(guardRules.grenadeDamage);fx.edge=guardRules.grenadeEdge/100
 // Stretch long test flights in time without sending the shell out of the city view.
 fx.arc=.5*9.81*Math.min(fx.flight,3)**2
 if(g.boss){fx.flight=1.65;fx.arc=6.4;fx.damage=Math.max(leaderShot()*2,fx.damage)}
 fx.age=0;fx.origin.copy(origin);fx.point.copy(grenadeLanding(origin,target,fx.arc))
 fx.warning.scale.setScalar(fx.radius)
 fx.warning.position.copy(fx.point).setY(.046)
 fx.timer.position.copy(fx.point).setY(.054)
 fx.warning.visible=fx.ball.visible=fx.timer.visible=true
 fx.plume.visible=false
 fx.glow.material.color.setHex(0xffa22a)
 drawGrenadeFlight(fx,0)
 scene.add(fx.root);grenades.push(fx)
}
function drawGrenadeFlight(fx,u){
 grenadePoint(fx.ball.position,fx.origin,fx.point,u,fx.arc)
 fx.glow.position.copy(fx.ball.position)
 fx.glow.scale.setScalar(.59);fx.glow.material.opacity=.98
 fx.timer.scale.setScalar(fx.radius*(.96-.85*u))
 fx.timer.material.opacity=1
 fx.warning.material.opacity=.88+.12*Math.cos(2*Math.PI*(2*u+3*u*u))
}
function detonateGrenade(fx){
 fx.warning.visible=fx.ball.visible=false
 fx.plume.visible=true
 playWeapon('blast',fx.point)
 if(life.down)return
 const center=fx.point.clone().setY(.34)
 function strike(subject){
  const q=subjectPos(subject),d=Math.hypot(q.x-center.x,q.z-center.z)
  if(d>fx.radius+1e-8)return
  const hit=aimPoint(subject,.91)
  if(!clearPath3(center,hit))return
  const damage=Math.round(fx.damage*T.MathUtils.lerp(1,fx.edge,Math.min(1,d/fx.radius)**2))
  showHit(subject,hit)
  if(subject===actor)damageHero(damage)
  else damageClone(subject,damage)
 }
 for(const s of squad)if(s.live)strike(s)
 if(!life.down)strike(actor)
}
const grenadeDummy=new T.Object3D(),grenadeColor=new T.Color(),grenadeFlash=new T.Color(0xfff2bf)
function drawGrenadeBlast(fx,t){
 const {plume,timer,glow,point}=fx,u=clamp(t/.32,0,1)
 timer.scale.setScalar(fx.radius*(1-(1-u)**3))
 timer.material.opacity=1-u
 glow.position.copy(point).setY(.61+t)
 glow.scale.setScalar(3.4+3.7*u);glow.material.opacity=1-u*u
 const expansion=1-Math.exp(-8*t)
 for(let i=0;i<plume.count;i++){
  const a=i*2.4,r=(.26+.46*(i%5))*expansion*fx.radius/3.5
  const smoke=i%3===0
  const rise=smoke?1.5+t*(.8+i%4*.25):.45+.14*(i%4)
  const size=expansion*(smoke?.68+.5*t:1.04*(1-.84*u))
  grenadeDummy.position.set(point.x+r*Math.cos(a),.14+rise*expansion,point.z+r*Math.sin(a))
  grenadeDummy.scale.setScalar(size);grenadeDummy.rotation.set(a,t*3,a+t*2)
  grenadeDummy.updateMatrix();plume.setMatrixAt(i,grenadeDummy.matrix)
  grenadeColor.setHex(smoke?0x534b54:i%2?0xff681a:0xffce45)
  grenadeColor.lerp(grenadeFlash,1-u)
  plume.setColorAt(i,grenadeColor)
 }
 plume.instanceMatrix.needsUpdate=true;plume.instanceColor.needsUpdate=true
 plume.material.opacity=.94*(1-ease((t-.12)/.68))
}
function recycleGrenade(i){
 const fx=grenades.splice(i,1)[0]
 scene.remove(fx.root);grenadePool.push(fx)
}
const blastAlert=byId('blastAlert')
function tickGrenades(dt){
 let remaining=Infinity
 for(let i=grenades.length-1;i>=0;i--){
  const fx=grenades[i],previous=fx.age
  fx.age+=dt
  if(fx.age<fx.flight-1e-8){
   drawGrenadeFlight(fx,fx.age/fx.flight)
   if(fx.point.distanceToSquared(p)<=(fx.radius+1e-8)**2&&
      clearPath3(fx.point.clone().setY(.34),aimPoint(actor,.91)))remaining=Math.min(remaining,fx.flight-fx.age)
   continue
  }
  if(previous<fx.flight-1e-8)detonateGrenade(fx)
  const elapsed=Math.max(0,fx.age-fx.flight)
  if(elapsed>=.8)recycleGrenade(i)
  else drawGrenadeBlast(fx,elapsed)
 }
 const alert=remaining<Infinity?'爆発範囲内　'+(Math.ceil(remaining*10)/10).toFixed(1)+' 秒':''
 if(blastAlert.textContent!==alert)blastAlert.textContent=alert
}
function clearGrenades(){
 while(grenades.length)recycleGrenade(grenades.length-1)
 blastAlert.textContent=''
}

// Ragdoll-like collapse sampled in actor space. Snapshot the actual interrupted
// frame before preparing a neutral skeleton, including mid-stride and midair hits.
let fallPose=null
function beginFall(){
 life.floor=surfaceY
 const body=actor.children[0],bones=parts.outfit[0].mesh.skeleton.bones
 const initial=bones.map(b=>[b.position.clone(),b.quaternion.clone()])
 const origin=body.position.clone()
 gestures.restore()
 resetMotion()
 body.position.set(0,.951*scale,0)
 const inv=actor.getWorldQuaternion(new T.Quaternion()).invert()
 const neutral=bones.map(b=>[b.position.clone(),b.quaternion.clone(),inv.clone().multiply(b.getWorldQuaternion(new T.Quaternion()))])
 fallPose={body,bones,initial,neutral,origin,rig:gestures.rig}
 poseFall(0)
}
function resetFall(){
 if(!fallPose)return
 const {body,bones,neutral}=fallPose
 body.position.set(0,.951*scale,0)
 bones.forEach((b,i)=>{b.position.copy(neutral[i][0]);b.quaternion.copy(neutral[i][1])})
 fallPose=null
}
function poseFall(t){
 if(!fallPose)return
 const {body,bones,initial,neutral,origin,rig:r}=fallPose
 const smooth=(a,b)=>ease((t-a)/(b-a))
 const blend=smooth(0,.29),recoil=1-smooth(.14,.42),kneel=smooth(.21,.73)
 const pitch=smooth(.76,1.405),prone=smooth(.88,1.4),settle=smooth(1.38,1.69)
 const bounce=Math.sin(Math.PI*smooth(1.38,1.63))
 const yaw=actor.getWorldQuaternion(new T.Quaternion())
 function turn(b,x,y=0,z=0){
  const target=new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'XYZ')).multiply(neutral[bones.indexOf(b)][2])
  b.quaternion.copy(b.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(yaw).multiply(target))
 }
 body.position.set(0,.951*scale,0)
 bones.forEach((b,i)=>{b.position.copy(neutral[i][0]);b.quaternion.copy(neutral[i][1])})
 turn(r.Hips,-.055*recoil+.06*kneel+1.39*prone,0,-.045*(1-prone))
 turn(r.Spine,-.31*recoil+.44*kneel+1.16*pitch-.08*bounce,.1*(1-prone),-.095+.14*prone)
 turn(r.Head,-.49*recoil+.65*kneel+.9*pitch-.15*bounce,1.06*prone-.1,.04)
 for(const s of [-1,1]){
  const side=s>0?'L':'R',k=smooth(s>0?.19:.26,s>0?.7:.754)
  turn(r['Thigh'+side],-.29*Math.sin(Math.PI*k)-.11*k+1.76*prone+s*.046,.045*s,.04*s)
  turn(r['Shin'+side],1.47*k-.085*prone+s*.042,.07*s,.02*s)
  turn(r['Foot'+side],2.12*k+.11*prone,.1*s,0)
  const reach=smooth(.79,1.35)
  turn(r['Arm'+side],.38*recoil-.22*kneel-1.10*reach+s*.055,0,s*(.24+.51*reach))
  turn(r['Elbow'+side],-.25-.35*recoil-.21*kneel- .69*reach,-.54*s*reach,s*(.22-.29*reach))
  turn(r['Hand'+side],-.52-.24*kneel-.89*reach,-.43*s,.21*s)
  turn(r['Silk'+side],-.28*kneel-1.12*reach,-.54*s,.22*s)
 }
 const at=b=>actor.worldToLocal(b.getWorldPosition(new V()))
 const correction=Math.max(...['L','R'].flatMap(s=>[
   .114-at(r['Foot'+s]).y,.078-at(r['Shin'+s]).y]),.137+.02*bounce-at(r.Hips).y)
 body.position.y+=correction+life.floor
 body.position.z=-.08*recoil+.25*kneel-.07*settle
 body.position.lerp(origin,1-blend)
 bones.forEach((b,i)=>{b.position.lerp(initial[i][0],1-blend);b.quaternion.slerp(initial[i][1],1-blend)})
}


const life={max:500,hp:500,down:false,time:0,flash:0}
const sparks=[],overScreen=byId('gameOver'),injury=byId('injury')
function healthHUD(){
 byId('healthValue').firstChild.nodeValue=life.hp
 byId('healthValue').lastChild.textContent=' / '+life.max
 byId('vitals').classList.toggle('low',life.hp<=life.max*.25)
 byId('healthTrack').firstChild.style.width=100*life.hp/life.max+'%'
}
function showHit(subject,point){
 playCue('hit')
 playHurtVoice(subject)
 if(subject===actor)life.flash=.32
 const fx={age:0,items:[],origin:point.clone(),rotation:cam.quaternion.clone()}
 const toward=cam.position.clone().sub(point)
 fx.origin.addScaledVector(toward.normalize(),.32)
 for(let i=0;i<10;i++){
  const o=particle(fx,'star')
  o.material.color.set(i===0?0xfff5d4:i%2?0xff562e:0xffbc5b)
 }
 sparks.push(fx)
}
function tickHits(dt){
 for(const v of hurtVoices)v.remaining=Math.max(0,v.remaining-dt)
 if(life.flash>0){
  life.flash=Math.max(0,life.flash-dt)
  injury.style.opacity=life.flash/.32
 }
 for(let j=sparks.length-1;j>=0;j--){
  const fx=sparks[j],t=(fx.age+=dt)/.26
  if(t>=1){recycle(fx);sparks.splice(j,1);continue}
  fx.items.forEach((o,i)=>{
   const angle=i*2.4,r=i?(.09+.54*(1-(1-t)**3))*(.75+i%3*.18):0
   o.position.set(Math.cos(angle)*r,Math.sin(angle)*r-.09*t*t,0).applyQuaternion(fx.rotation).add(fx.origin)
   sizeParticle(o,i?.36*(1-t):.8*(1-t)**2,1-t*t)
   o.material.rotation=angle
   if(i)o.scale.y*=.36
  })
 }
}
// A standing character fits in places where a prone one cannot. Find the
// shortest stagger and turn that leave room for both ends of the body.
function fallSpace(position=p,yaw=actor.rotation.y){
 const start=position.clone()
 let best=Infinity,end=start,turn=0
 for(const distance of [0,.24,.48,.72,.96,1.2]){
  if(distance>=best)break
  for(let i=0;i<(distance?16:1);i++){
   const center=start.clone().add(new V(Math.sin(i*Math.PI/8)*distance,0,Math.cos(i*Math.PI/8)*distance))
   if(!passable(start,center))continue
   for(let j=0;j<=24;j++){
    const delta=Math.ceil(j/2)*(j%2?1:-1)*Math.PI/24
    const cost=distance+Math.abs(delta)*.38
    if(cost>=best)break
    const forward=new V(Math.sin(yaw+delta),0,Math.cos(yaw+delta))
    if(!passable(center,center.clone().addScaledVector(forward,-.77))||
       !passable(center,center.clone().addScaledVector(forward,1.02)))continue
    end=center;turn=delta;best=cost;break
   }
  }
 }
 return {start,end,yaw,turn}
}
function damageHero(amount){
 if(life.down)return
 if(cast?.k===2)amount*=.5
 life.hp=Math.max(0,life.hp-amount);healthHUD()
 if(life.hp)return
 life.down=true;life.time=0
 keys={};queued=false
 document.body.classList.add('fallen')
 beginFall()
 resetCast()
 for(const g of guards)g.trace.visible=g.flashMesh.visible=false
 actor.visible=true
 for(const m of materials)m.opacity=1
 // Prefer a side view with room for the entire fall, even in narrow lanes.
 const path=life.path=fallSpace()
 let best=-1
 for(const h of [.66,1.6,3.8]){
  for(const a of [1.22,-1.22,1.95,-1.95,.57,-.57,2.65,-2.65,0,Math.PI]){
   const dir=new V(Math.sin(a),h,Math.cos(a)).applyAxisAngle(up,path.yaw+path.turn).normalize()
   const space=Math.min(reach(path.start.clone().setY(life.floor+.98),dir,3.15),reach(path.end.clone().setY(life.floor+.33),dir,3.15))
   if(space>best){best=space;life.angle=dir}
   if(best>=3.15)break
  }
  if(best>=3.15)break
 }
}
function tickFall(dt,now){
 const prev=life.time,t=life.time+=dt
 if(prev<1.14&&t>=1.14)playCue('down')
 const {start,end,yaw,turn}=life.path,stagger=ease(t/.69)
 p.lerpVectors(start,end,stagger)
 actor.rotation.y=yaw+turn*stagger
 shadow.position.copy(p).setY(life.floor+.024)
 shadow.rotation.set(-Math.PI/2,actor.rotation.y,0,'YXZ')
 shadow.scale.y=1+1.36*ease((t-.76)/.66)
 poseFall(t)
 const u=ease(t/1.65),at=p.clone().setY(life.floor+.98-.83*u)
 const dir=life.angle
 cam.position.copy(at).addScaledVector(dir,reach(at,dir,3.14-.28*u))
 cam.lookAt(at)
 cam.rotateX(-.052*u)
 tickGrenades(dt);tickHits(dt);tickFX(now)
 if(t>=1.9){if(episode.active)beginAftermath();else overScreen.showModal()}
}
function resetLife(){
 resetPower()
 for(const v of hurtVoices){v.clip.pause();v.remaining=0}
 resetFall()
 shadow.scale.y=1;shadow.rotation.set(-Math.PI/2,0,0)
 life.down=false;life.time=life.flash=0;life.hp=life.max
 healthHUD();injury.style.opacity=0
 for(const fx of sparks)recycle(fx)
 sparks.length=0
 document.body.classList.remove('fallen')
}
function retry(){if(overScreen.open)restartGame(false)}
function downKey(e){
 if(overScreen.open){
  if(e.code==='ArrowLeft'||e.code==='ArrowRight'){
   e.preventDefault()
   byId(e.code==='ArrowLeft'?'retry':'lostTitle').focus()
   return
  }
  if(e.code==='ArrowUp'||e.code==='ArrowDown')return moveMenuFocus(e,[byId('retry'),byId('lostTitle')])
  if(['Enter','NumpadEnter','Space'].includes(e.code)&&document.activeElement===byId('lostTitle'))return
  if(e.code==='Space')return
 }
 if(e.ctrlKey||e.altKey||e.metaKey||e.code==='Tab')return
 e.preventDefault()
 if(!e.repeat&&['Enter','NumpadEnter'].includes(e.code))retry()
}
overScreen.oncancel=e=>e.preventDefault()
byId('retry').onclick=retry

// Gameplay time only. Cutscenes, menus and paused frames never tick these timers.
const foxPower={value:0,wait:0,notice:'',ttl:0,short:false}
const recoveryItems=[],recoveryArt=new Map()
function powerHUD(){
 const f=foxPower,out=byId('powerValue'),state=byId('powerState')
 const amount=String(Math.floor(f.value+1e-8)),max=' / '+tuning.powerMax
 if(out.firstChild.nodeValue!==amount)out.firstChild.nodeValue=amount
 if(out.lastChild.textContent!==max)out.lastChild.textContent=max
 byId('powerTrack').firstChild.style.transform='scaleX('+(f.value/tuning.powerMax)+')'
 const msg=f.ttl>0?f.notice:f.value>=tuning.powerMax?'':!tuning.powerRate?'自動回復なし':
  f.wait>0?'回復まで '+(Math.ceil(f.wait*10)/10).toFixed(1)+'秒':'回復中'
 if(state.textContent!==msg)state.textContent=msg
 byId('vitals').classList.toggle('short',f.short&&f.ttl>0)
}
function refillPower(){
 Object.assign(foxPower,{value:tuning.powerMax,wait:0,ttl:0,short:false})
 powerHUD()
}
function resetPower(){
 refillPower()
 for(const item of recoveryItems)scene.remove(item.icon)
 recoveryItems.length=0
}
function powerWarning(cost){
 const msg='妖力不足　必要 '+cost
 if(menu.open)byId('sumStatus').textContent=msg+' ／ 現在 '+Math.floor(foxPower.value)
 if(closet.open)byId('apply').textContent=msg
 if(foxPower.short&&foxPower.ttl>0&&foxPower.notice===msg)return
 Object.assign(foxPower,{notice:msg,ttl:1,short:true})
 powerHUD()
}
function canSpendPower(cost){
 if(foxPower.value+1e-8>=cost)return true
 powerWarning(cost)
 return false
}
function usePower(cost){
 if(!cost)return true
 if(!canSpendPower(cost))return false
 Object.assign(foxPower,{value:Math.max(0,foxPower.value-cost),wait:tuning.powerDelay,ttl:0,short:false})
 powerHUD()
 return true
}
// Shared, depth-tested world markers. Distinct silhouettes even without color.
function recoveryMaterial(hp){
 if(recoveryArt.has(hp))return recoveryArt.get(hp)
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d'),color=hp?'#46f4bd':'#de92ff'
 const halo=ctx.createRadialGradient(64,64,25,64,64,64)
 halo.addColorStop(0,color);halo.addColorStop(1,color+'00')
 ctx.fillStyle=halo;ctx.fillRect(0,0,128,128)
 ctx.translate(64,64);ctx.beginPath()
 if(hp)ctx.arc(0,0,36,0,Math.PI*2)
 else{ctx.moveTo(0,-44);ctx.lineTo(36,0);ctx.lineTo(0,44);ctx.lineTo(-36,0);ctx.closePath()}
 ctx.fillStyle=hp?'#085449':'#562678';ctx.fill()
 ctx.lineWidth=5;ctx.strokeStyle=color;ctx.stroke()
 ctx.fillStyle='#fff'
 if(hp){ctx.fillRect(-21,-7,42,14);ctx.fillRect(-7,-21,14,42)}
 else{
  ctx.beginPath();ctx.moveTo(0,-27);ctx.bezierCurveTo(1,-10,28,-1,13,15)
  ctx.bezierCurveTo(5,23,-10,21,-15,10);ctx.quadraticCurveTo(-20,0,-10,-10)
  ctx.lineTo(-9,0);ctx.quadraticCurveTo(1,-12,0,-27);ctx.fill()
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 const material=new T.SpriteMaterial({map,depthWrite:false,transparent:true})
 recoveryArt.set(hp,material)
 return material
}
function rollRecovery(pos){
 if(Math.random()*100>=tuning.dropChance)return
 const hp=Math.random()<.5,icon=new T.Sprite(recoveryMaterial(hp))
 icon.position.copy(pos);icon.position.y=.74;icon.scale.setScalar(.86)
 scene.add(icon)
 recoveryItems.push({hp,icon,age:0})
}
function tickPower(dt){
 if(life.down)return
 const f=foxPower,old=f.value,oldWait=f.wait,oldTTL=f.ttl
 f.ttl=Math.max(0,f.ttl-dt)
 f.wait=Math.max(0,f.wait-dt)
 f.value=Math.min(tuning.powerMax,f.value+tuning.powerRate*Math.max(0,dt-oldWait))
 let hearts=0,energy=0
 for(let i=recoveryItems.length-1;i>=0;i--){
  const item=recoveryItems[i],{icon,hp}=item,q=icon.position
  item.age+=dt
  if(item.age<45){
   q.y=.74+.09*Math.sin(item.age*3.4)
   if(item.age>42)icon.scale.setScalar(.86*(45-item.age)/3)
   const current=hp?life.hp:f.value,max=hp?life.max:tuning.powerMax
   if(current>=max||footY>1.25||(p.x-q.x)**2+(p.z-q.z)**2>1.6**2||!clearPath3(heroPoint(.8),q))continue
   const gain=Math.min(max-current,Math.ceil(max*.25))
   if(hp){life.hp+=gain;hearts+=gain}
   else{f.value+=gain;energy+=gain}
  }
  scene.remove(icon);recoveryItems.splice(i,1)
 }
 if(hearts||energy){
  if(hearts)healthHUD()
  const notice=[hearts?'HP +'+hearts:'',energy?(energy<.1?'妖力 微回復':'妖力 +'+Number(energy.toFixed(1))):''].filter(Boolean).join('　')
  Object.assign(f,{ttl:1.25,short:false,notice})
 }
 if(old!==f.value||oldWait||oldTTL||hearts||energy)powerHUD()
}

// Build a sidewalk network from the same curbs and expanded obstacles used by
// the street painter and collision solver. Only marked links cross a roadway.
function pedestrianNetwork(){
 const nodes=[],edges=[],crossings=[]
 function point(x,z,lot){
  const pos=new V(x,0,z)
  if(!passable(pos,pos))return null
  const n={pos,lot,links:[],cost:Infinity}
  nodes.push(n)
  return n
 }
 function join(a,b){
  if(!a||!b||a===b||!passable(a.pos,b.pos))return false
  a.links.push(b);b.links.push(a);return true
 }
 for(const lot of pavements){
  const {x,z,w,d}=lot,left=x-w/2,right=x+w/2,top=z-d/2,bottom=z+d/2
  const nw=point(left+.77,top+.77,lot),ne=point(right-.77,top+.77,lot)
  const sw=point(left+.77,bottom-.77,lot),se=point(right-.77,bottom-.77,lot)
  function edge(axis,line,side,lo,hi,start,end){
   const along=axis==='x'?'z':'x',path=[start,end].filter(Boolean)
   const onWalk=(u,inset=.77)=>axis==='x'?new V(line-side*inset,0,u):new V(u,0,line-side*inset)
   const n=Math.ceil((hi-lo-1.54)/1.2)
   for(let i=1;i<n;i++){
    const u=lo+.77+(hi-lo-1.54)*i/n
    for(const inset of [.77,1.16,.43,1.58]){
     const q=onWalk(u,inset),v=point(q.x,q.z,lot)
     if(v){path.push(v);break}
    }
   }
   edges.push({lot,axis,along,line,side,lo,hi,path,onWalk})
  }
  edge('x',left,-1,top,bottom,nw,sw);edge('x',right,1,top,bottom,ne,se)
  edge('z',top,-1,left,right,nw,ne);edge('z',bottom,1,left,right,sw,se)
 }
 for(const a of edges)if(a.side===1)for(const b of edges){
  const gap=b.line-a.line
  if(b.axis!==a.axis||b.side!==-1||gap<4||gap>10)continue
  const lo=Math.max(a.lo,b.lo),hi=Math.min(a.hi,b.hi)
  if(hi-lo<5)continue
  // Prefer the intersection. Reject crossings through parked vehicles.
  for(let i=0;i<hi-lo-3;i++){
   const u=i%2?hi-2.15-Math.floor(i/2):lo+2.15+Math.floor(i/2)
   const v=a.onWalk(u),w=b.onWalk(u)
   if(!passable(v,w))continue
   function attach(edge,q){
    const nearby=edge.path.find(n=>n.pos.distanceToSquared(q)<.04)
    if(nearby)return nearby
    const node=point(q.x,q.z,edge.lot)
    edge.path.push(node);return node
   }
   const start=attach(a,v),end=attach(b,w)
   if(!join(start,end))continue
   crossings.push({start,end,axis:a.axis,u,from:a.line,gap})
   break
  }
 }
 for(const e of edges){
  const path=e.path.sort((a,b)=>a.pos[e.along]-b.pos[e.along])
  for(let i=1;i<path.length;i++)join(path[i-1],path[i])
 }
 // Exclude isolated fragments. A dead end is fine if it has a way back.
 const seen=new Set()
 let main=[]
 for(const v of nodes)if(!seen.has(v)&&v.links.length){
  const group=new Set([v])
  for(const n of group){seen.add(n);for(const m of n.links)group.add(m)}
  if(group.size>main.length)main=[...group]
 }
 return {nodes:main,crossings:crossings.filter(c=>c.start.links.includes(c.end))}
}
let sidewalks

// Reuse skeletons up to the highest requested population. Each appearance gets its own identity
// so an old attack's victim set cannot refer to a newly spawned pedestrian.
const citizens=[],citizenPool=[],exitOrigin=new V(Infinity,0,Infinity)
const spawnFrustum=new T.Frustum(),spawnMatrix=new T.Matrix4(),spawnBounds=new T.Box3()
let citizenModels,womanTemplate
const civilianLooks={head:['twin','pony','wolfbob'],outfit:['cardigan','offshoulder','office']}
function rollCitizenLook(){
 if(Math.random()>=.2)return null
 const pick=list=>list[Math.floor(Math.random()*list.length)]
 return {head:pick(civilianLooks.head),outfit:pick(civilianLooks.outfit)}
}
function civilianTemplate(){
 // Copy once before gameplay. Never inherit camera fade or later player changes.
 const source=actor.children[0],body=source.clone(true),refs=new Map()
 function pair(a,b){refs.set(a,b);a.children.forEach((o,i)=>pair(o,b.children[i]))}
 pair(source,body)
 refs.get(dreamStage.poseDress)?.removeFromParent()
 for(const [type,ids] of Object.entries(civilianLooks))for(const item of parts[type]){
  const mesh=refs.get(item.mesh)
  if(!ids.includes(item.id)){mesh.removeFromParent();continue}
  mesh.userData.civilianPart=type
  mesh.userData.civilianId=item.id
  mesh.material=copyAppearanceMaterial(item.mesh.material)
 }
 body.position.set(0,.951*scale,0)
 body.visible=true
 return body
}
function pedestrianRig(body,walkClip,runClip){
 const anim=new T.AnimationMixer(body)
 return {body,anim,walk:anim.clipAction(walkClip),run:anim.clipAction(runClip)}
}
function createWoman(){
 const body=womanTemplate.clone(true),bones=new Map(),meshes=[]
 body.traverse(o=>{
  if(o.isBone)bones.set(o.name,o)
  if(o.isSkinnedMesh)meshes.push(o)
 })
 const ref=parts.head[0].mesh.skeleton
 const sk=new T.Skeleton(ref.bones.map(b=>bones.get(b.name)),ref.boneInverses)
 for(const mesh of meshes)mesh.bind(sk,mesh.bindMatrix)
 return {...pedestrianRig(body,clips.Walk.getClip(),clips.Run.getClip()),meshes}
}
function setCitizenLook(slot,look){
 const rig=look?(slot.woman??=createWoman()):slot.man
 if(look)for(const mesh of rig.meshes){
  const {civilianPart,civilianId}=mesh.userData
  mesh.visible=!!civilianPart&&!!civilianId&&look[civilianPart]===civilianId
 }
 if(slot.body!==rig.body){
  slot.anim.stopAllAction()
  slot.root.remove(slot.body)
  slot.root.add(rig.body)
  Object.assign(slot,{body:rig.body,anim:rig.anim,walk:rig.walk,run:rig.run})
 }
}
const pedestrianSteps=Array.from({length:4},(_,i)=>clipsFX['step'+i].cloneNode())
let nextCitizen=0,pedestrianClock=0,lastCitizenStep=-1,lastReport=-10
async function loadCitizens(){
 womanTemplate=civilianTemplate()
 citizenModels=await Promise.all([1,2,3].map(async i=>{
  const bytes=(await modelData('citizen'+i))
  return new GLTFLoader().parseAsync(bytes.buffer,'')
 }))
 resizeCitizens()
}
function resizeCitizens(){
 if(!citizenModels)return
 exitOrigin.set(Infinity,0,Infinity)
 nextCitizen=0
 citizens.sort((a,b)=>a.pos.distanceToSquared(p)-b.pos.distanceToSquared(p))
 while(citizens.length&&(citizens.length>tuning.citizenLimit||citizens.at(-1).pos.distanceToSquared(p)>=tuning.citizenRadius**2)){
  citizens.pop().slot.root.visible=false
 }
 for(let i=citizenPool.length;i<tuning.citizenLimit;i++){
  const {scene:model,animations}=citizenModels[i%3]
  const root=new T.Group(),body=copySoldier(model)
  const clip=name=>T.AnimationClip.findByName(animations,name)
  const man=pedestrianRig(body,clip('Walk'),clip('Run'))
  body.traverse(o=>{if(o.isMesh)o.frustumCulled=false})
  const spot=new T.Mesh(shadow.geometry,shadow.material.clone())
  spot.rotation.x=-Math.PI/2
  spot.material.opacity=.52
  spot.scale.setScalar(.79);spot.position.set(0,.024,0)
  root.add(body,spot);root.visible=false;scene.add(root)
  citizenPool.push({root,man,...man,model:i%3+1,squat:0})
 }
}
const parkHistoryTalk=[
 ['ベンチの男性','あの銅像の向こうに、小さな石碑があったんだ。そこに何て彫ってあったと思う？'],
 ['妖狐','……何て？'],
 ['ベンチの男性','「日本」。昔はここも、日本っていう国だったんだよ。'],
 ['ベンチの男性','五十年ほど前かな。東アジア連邦と名乗る国が、一方的に日本を併合したんだ。俺たちの意向なんて、誰も聞きやしなかった。'],
 ['ベンチの男性','子どもの頃、ばあさんがよく言ってたよ。いざという時には、神社の狐たちが俺たちを守ってくれるって。'],
 ['妖狐','その狐たちは……どうなったの？'],
 ['ベンチの男性','連邦軍にはなすすべもなかったそうだ。あの一族は、みんな戦に敗れて……全滅したって話だよ。'],
 ['妖狐','（五十年前……。最後に神社を訪ねてきたあの人と、縁側でお茶を飲んだのを覚えてる。）'],
 ['妖狐','（軍が来るまで、あれが人間に会った最後だった。……ちょうど、五十年ほど前のことだわ。）']
]
const benchTalk=[
 ['ベンチの男性','朝、エンジンをかけようとしたら、うんともすんとも言わないんだ。昨日まであんなに元気に走ってたのにさ。'],
 ['ベンチの男性','フロントガラスを見たら、軍の接収通知だよ。戒厳令で、車を使ってこの区画から脱走する奴が出ないように、動かなくしたんだと。'],
 ['ベンチの男性','先週、ようやくローンを払い終えたんだぜ？　……せめて、満タンにしたガソリン代くらい返してくれよな。']
]
const wantedTalk=[
 ['ベンチの女性','あっ……その白い髪に、その耳。あなた、通りに貼ってある手配書の人でしょう？'],
 ['ベンチの女性','そんな顔しなくても大丈夫よ。軍に通報する気なんてないから。'],
 ['妖狐','……どうして？　私が誰だか、分かってるんでしょう？'],
 ['ベンチの女性','だって、あの手配書、隅まで読んでも賞金のことなんか一言も書いてないのよ。'],
 ['ベンチの女性','それに私、軍が大っ嫌いなの。タダであいつらの手伝いなんて、まっぴらだわ。']
]
const closedHospitalComplaint=[
 ['ベンチの女性','軍の指揮所が研究所に移ったって聞いて、今朝、病院に行ってみたのよ。'],
 ['ベンチの女性','そしたら今度は「事件の捜査のため閉鎖中」って張り紙一枚。再開の日も書いてないの。'],
 ['ベンチの女性','こっちはもう何週間も待ってるのよ。いったいいつになったら診てもらえるのかしら。']
]
const hospitalComplaint=[
 ['ベンチの女性','今日、やっと病院の予約が取れてたのよ。なのに、入口で追い返されちゃった。'],
 ['ベンチの女性','軍の指揮所にするから、患者は入れませんって。じゃあ、私たちはどこで診てもらえばいいのよ。']
]
const benchSlots=[]
let residentTaken=false
const officeLook={head:'pony',outfit:'office'}
function seatResident(index){
 const [x,z,turn]=parkSeats[index],pos=new V(PARK.x+x,0,PARK.z+z)
 if(!tuning.citizenLimit||pos.distanceToSquared(p)>=tuning.citizenRadius**2)return
 if(index===1&&residentTaken)return
 if(index===1&&!benchSlots[index]){
  const woman=createWoman(),root=new T.Group()
  const slot=benchSlots[index]={root,model:1,woman,...woman}
  setCitizenLook(slot,officeLook)
  const spot=shadow.clone();spot.position.set(0,.025,0);spot.scale.setScalar(.7)
  root.add(slot.body,spot);scene.add(root)
  poseSeated(slot.body,(.535-slot.body.position.y)/scale)
 }
 if(!benchSlots[index]){
  const number=index===2?1:2,model=citizenModels[number-1],body=copySoldier(model.scene),root=new T.Group()
  const clip=n=>T.AnimationClip.findByName(model.animations,n)
  poseSeated(body,.55)
  const spot=shadow.clone();spot.position.set(0,.025,0);spot.scale.setScalar(.77)
  root.add(body,spot);scene.add(root)
  benchSlots[index]={root,model:number,...pedestrianRig(body,clip('Walk'),clip('Run'))}
 }
 if(citizens.length>=tuning.citizenLimit){
  if(citizens.every(c=>c.resident))return
  const far=citizens.filter(c=>!c.resident).reduce((a,b)=>a.pos.distanceToSquared(p)>b.pos.distanceToSquared(p)?a:b)
  far.slot.root.visible=false;citizens.splice(citizens.indexOf(far),1)
 }
 const slot=benchSlots[index],{root}=slot
 slot.anim.stopAllAction()
 root.rotation.y=turn*Math.PI/2;root.position.copy(pos);root.visible=true
 const c={resident:true,seat:index,look:index===1?officeLook:null,slot,root,pos:root.position,pathPos:pos,phase:0,offset:0,damage:fx=>reportAttack(c,fx)}
 citizens.push(c)
}
function leaveBench(c){
 // Reach the gap in the south railing before joining the sidewalk network.
 const gate=new V(PARK.x+(c.seat ? .55 : -.55),0,PARK.z+7.3)
 const node=sidewalks.nodes.reduce((a,b)=>a.pos.distanceToSquared(gate)<b.pos.distanceToSquared(gate)?a:b)
 const via={pos:gate,links:[node],cost:1,lot:node.lot}
 c.from={lot:null};c.to=via
 if(c.seat===2){
  // Pass between the monument and the climbing frame.
  for(const [x,z] of [[-2.54,1.3],[-2.54,-3.45],[-4.6,-4.36]])c.to={pos:new V(PARK.x+x,0,PARK.z+z),links:[c.to],cost:c.to.cost+1,lot:null}
 }
 c.slot.run.fadeIn(.27)
}
function resetCitizens(){
 residentTaken=false
 for(const slot of benchSlots)if(slot)slot.root.visible=false
 for(const slot of citizenPool)slot.root.visible=false
 citizens.length=0
 nextCitizen=pedestrianClock=0;lastReport=-10;lastCitizenStep=-1
 exitOrigin.set(Infinity,0,Infinity)
 for(const a of pedestrianSteps)a.pause()
}
function placeCitizen(slot){
 const nodes=sidewalks.nodes,first=Math.floor(Math.random()*nodes.length)
 for(let i=0;i<nodes.length;i++){
  const from=nodes[(i+first)%nodes.length],q=from.pos,d=q.distanceToSquared(p)
  if(d>(tuning.citizenRadius*.925)**2||d<Math.min(9,tuning.citizenRadius*.225)**2||from.links.length<2)continue
  spawnBounds.min.set(q.x-.68,-.1,q.z-.68)
  spawnBounds.max.set(q.x+.68,2.1,q.z+.68)
  if(spawnFrustum.intersectsBox(spawnBounds))continue
  if(citizens.some(c=>c.pos.distanceToSquared(q)<3.5**2)||
     guards.some(g=>g.hp&&g.pos.distanceToSquared(q)<2)||
     squad.some(s=>s.live&&s.root.position.distanceToSquared(q)<2))continue
  const choices=from.links.filter(n=>n.lot===from.lot&&n.pos.distanceToSquared(p)<d)
  const list=choices.length?choices:from.links
  const to=list[Math.floor(Math.random()*list.length)]
  const look=rollCitizenLook()
  setCitizenLook(slot,look)
  const {root,anim,walk,run}=slot
  root.visible=true;root.position.copy(q);root.rotation.y=Math.atan2(to.pos.x-q.x,to.pos.z-q.z)
  const phase=Math.random()
  anim.stopAllAction();walk.reset().play();walk.time=phase*walk.getClip().duration;anim.update(0)
  const c={slot,look,pos:root.position,pathPos:q.clone(),offset:0,from,to,flee:false,phase,damage:fx=>reportAttack(c,fx)}
  citizens.push(c)
  return true
 }
 return false
}
function reportAttack(c,fx){
 if(fx.hit)return
 fx.hit=true
 const n=commandNet,clone=fx.clone&&fx.owner?.live?fx.owner:null
 const source=fx.clone?(clone?.root.position??fx.firedFrom??c.pos):p
 if(clone)clone.exposed=true
 if(n.mode!=='attack')beginAssault(source,!fx.clone)
 if(!fx.clone){
  n.heroKnown=true
  for(const g of guards)if(g.hp)g.recognized=true
 }
 n.last.copy(source)
 n.reportUntil=Math.max(n.reportUntil,n.time+2,n.waves.at(-1)?.at||0)
 if(pedestrianClock-lastReport>1.5){notifyClone('市民が軍に通報しました');lastReport=pedestrianClock}
}
function fleeCitizen(c){
 if(c.flee)return
 c.flee=true
 const {walk,run}=c.slot
 walk.fadeOut(.15);run.reset().fadeIn(.15).play();c.phase=0
 updateExits()
 if(c.resident)return leaveBench(c)
 // Reverse immediately when the other end leads out faster.
 if(c.from.cost+c.pos.distanceTo(c.from.pos)<c.to.cost+c.pos.distanceTo(c.to.pos)){
  const temp=c.to;c.to=c.from;c.from=temp
 }
}
// Shortest distance along sidewalks to any point outside the active circle.
// Share the field between runners and rebuild only after meaningful movement.
function updateExits(force=false){
 if(!force&&exitOrigin.distanceToSquared(p)<.75**2)return
 exitOrigin.copy(p)
 const queue=[]
 for(const n of sidewalks.nodes){
  n.cost=Infinity;n.pending=false
  if(n.pos.distanceToSquared(p)>=tuning.citizenRadius**2){n.cost=0;n.pending=true;queue.push(n)}
 }
 for(let i=0;i<queue.length;i++){
  const a=queue[i];a.pending=false
  for(const b of a.links){
   const cost=a.cost+a.pos.distanceTo(b.pos)
   if(cost+1e-6>=b.cost)continue
   b.cost=cost
   if(!b.pending){b.pending=true;queue.push(b)}
  }
 }
}
function nextWalk(c){
 const a=c.to
 let b
 if(c.flee){
  if(a.cost===0&&a.pos.distanceToSquared(p)<tuning.citizenRadius**2)updateExits(true)
  let best=Infinity
  for(const v of a.links){
   const cost=v.cost+v.pos.distanceTo(a.pos)
   if(cost<best){best=cost;b=v}
  }
 }else{
  const options=a.links.filter(v=>v!==c.from)
  b=options[Math.floor(Math.random()*options.length)]||c.from
 }
 c.from=a;c.to=b
}
function citizenStep(c){
 const dist=c.pos.distanceTo(p)
 if(dist>15||pedestrianClock-lastCitizenStep<.095)return
 const a=pedestrianSteps[(c.flee?2:0)+(c.phase<.5?0:1)],v=config.vol
 const open=clearPath3(c.pos.clone().setY(1.2),heroPoint(1.3))
 a.volume=v.master*v.steps/10000*(open?.6:.13)/(1+(dist/5)**2)
 if(!a.volume)return
 lastCitizenStep=pedestrianClock
 a.playbackRate=.89+.04*c.slot.model
 a.currentTime=0;a.play().catch(()=>{})
}
function advanceCitizen(c,dt){
 const {anim,run,walk,root}=c.slot
 const path=c.pathPos,dx=Math.sin(root.rotation.y),dz=Math.cos(root.rotation.y)
 let speed=c.flee?tuning.citizenRun:tuning.citizenWalk,desired=0
 for(const b of citizens)if(b!==c&&b.pathPos.distanceToSquared(path)<2.25){
  const ahead=dx*(b.pathPos.x-path.x)+dz*(b.pathPos.z-path.z)
  if(Math.cos(b.slot.root.rotation.y-root.rotation.y)<.25||c.flee!==b.flee){
   // Pass on opposite sides. The route itself stays on its original line.
   desired=c.flee&&!b.flee?-.34:.34
   if(Math.cos(b.slot.root.rotation.y-root.rotation.y)<.25)desired=.34
  }else if(ahead>0&&ahead<.95)speed*=.55
 }
 const cycle=c.flee?2.4:1.26
 let left=speed*dt
 for(let i=0;left>1e-6&&i<6;i++){
  const q=c.to.pos,dist=path.distanceTo(q)
  if(dist<1e-6){nextWalk(c);continue}
  const angle=Math.atan2(q.x-path.x,q.z-path.z),delta=angle-root.rotation.y
  root.rotation.y+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-dt*16))
  const d=Math.min(dist,left)
  path.lerp(q,d/dist);left-=d
  if(d>=dist)nextWalk(c)
 }
 c.offset+=clamp(desired-c.offset,-dt*2.2,dt*2.2)
 c.pos.set(path.x+dz*c.offset,0,path.z-dx*c.offset)
 const lot=c.from.lot
 if(lot&&c.from.lot===c.to.lot&&(Math.abs(c.pos.x-lot.x)>lot.w/2||Math.abs(c.pos.z-lot.z)>lot.d/2)||
    !passable(path,c.pos))c.pos.copy(path)
 const change=(speed*dt-left)/cycle,prev=c.phase
 c.phase=(c.phase+change)%1
 anim.update(change*(c.flee?run:walk).getClip().duration)
 if((prev<.5)!==(c.phase<.5))citizenStep(c)
}
function tickCitizens(dt){
 if(!citizenPool.length||life.down)return
 pedestrianClock+=dt
 if(residentTaken&&(commandNet.mode==='attack'||Math.hypot(p.x-PARK.x,p.z-PARK.z)>tuning.citizenRadius))residentTaken=false
 for(let i=0;i<Math.min(3,tuning.citizenLimit);i++){
  const resident=citizens.find(c=>c.seat===i)
  if(commandNet.mode==='patrol'&&(!resident||resident.flee)){
   if(resident){resident.root.visible=false;citizens.splice(citizens.indexOf(resident),1)}
   seatResident(i)
  }else if(resident&&commandNet.mode==='attack')fleeCitizen(resident)
 }
 if(citizens.some(c=>c.flee))updateExits()
 for(let i=citizens.length-1;i>=0;i--){
  const c=citizens[i]
  if((!c.resident||c.flee)&&c.pos.distanceToSquared(p)<tuning.citizenRadius**2)advanceCitizen(c,dt)
  if(c.pos.distanceToSquared(p)>=tuning.citizenRadius**2){
   c.slot.root.visible=false;citizens.splice(i,1)
   if(c.flee)departCitizen(c.pos)
  }
 }
 nextCitizen-=dt
 if(commandNet.mode==='attack'||nextCitizen>0||citizens.length>=tuning.citizenLimit)return
 nextCitizen=.32
 cam.updateMatrixWorld()
 spawnFrustum.setFromProjectionMatrix(spawnMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 for(const slot of citizenPool){
  if(citizens.length>=tuning.citizenLimit)break
  if(!slot.root.visible&&!placeCitizen(slot))break
 }
}
function departCitizen(pos){
 const fx={age:0,items:[],origin:pos.clone().setY(.89),rotation:cam.quaternion.clone()}
 for(let i=0;i<7;i++)particle(fx,'star').material.color.set(i%2?0xffc27b:0xff8447)
 sparks.push(fx)
}

const takeHint=document.createElement('div')
takeHint.hidden=true
takeHint.style.cssText='position:fixed;bottom:24%;left:50%;transform:translateX(-50%);background:#101929ed;border:1px solid #ff9fac;color:white;border-radius:7px;padding:10px 16px;font-weight:bold;pointer-events:none;white-space:nowrap'
document.body.append(takeHint)
function takeTarget(){
 if(cast||airborne||jumpTime>=0)return null
 let best=null,limit=2.5**2
 const origin=heroPoint(1.2)
 for(const c of citizens){
  if(!c.look)continue
  const point=c.pos.clone().setY(1.2),d=origin.distanceToSquared(point)
  if(d>limit||!clearPath3(origin,point))continue
  best=c;limit=d
 }
 return best
}
function updateTakePrompt(){
 const c=ready&&!atTitle&&!life.down&&!cut.active&&!pausePanel.open&&!prefs.open&&!menu.open&&!closet.open&&takeTarget()
 takeHint.style.bottom=c?.resident?'calc(32% - 52px)':'24%'
 takeHint.hidden=!c
 if(!c)return
 const names=['head','outfit'].map(k=>parts[k].find(item=>item.id===c.look[k]).label)
 const text='['+binding('KeyZ')+'] 姿奪い　'+names.join(' / ')
 if(text!==takeHint.textContent)takeHint.textContent=text
}
function tryTake(){
 const target=takeTarget()
 if(!target){notifyClone('姿奪い　女性市民の2.5m以内で使用');return}
 takeHint.hidden=true
 startTakeCut(target)
}
function completeTake(c){
 const i=citizens.indexOf(c)
 if(i<0)return
 if(c.seat===1)residentTaken=true
 // The live world is frozen for the cut. Test both ends before removing the target.
 const seen=guards.some(g=>g.hp&&!g.charm&&(g.sight().visible||g.sight(c.slot).visible))
 citizens.splice(i,1)
 c.slot.root.visible=false
 life.hp=life.max
 healthHUD()
 const acquired=[],changedHead=parts.head[active.head].id!==c.look.head
 for(const type of ['head','outfit']){
  const index=parts[type].findIndex(item=>item.id===c.look[type])
  if(!hasLook(type,index))acquired.push(parts[type][index].label)
  collection[type].add(c.look[type])
  active[type]=index
  displayPart(type,index)
  transformFX(type,null,type==='outfit')
 }
 saveCollection(c.look)
 refreshOwnedLooks()
 if(seen){
  const n=commandNet
  if(n.mode!=='attack')beginAssault(p,true)
  n.heroKnown=true;n.last.copy(p)
  n.reportUntil=Math.max(n.reportUntil,n.time+1.5)
  for(const g of guards)if(g.hp)g.recognized=true
 }else if(changedHead)witnessChange('head')
 notifyClone((acquired.length?'獲得　'+acquired.join(' / '):'姿を奪いました')+(seen?'　兵士に目撃された！':'')+(persistent?'':'　今回のみ有効'))
}

// Each entry defines the label, normal value, limits, step and display unit.
// Disabling the mode keeps the saved draft separate from the active rules.
const devGroups=[
 ['探知・射撃',[
  ['detection','探知距離',50,0,100,.1,'m'],
  ['range','遠距離兵の射程',30,1,100,.1,'m'],
  ['viewAngle','視野角',120,1,360,1,'°'],
  ['expose','変装がばれる距離',.1,0,10,.1,'m'],
  ['reaction','発覚後の猶予',1,0,15,.1,'秒'],
  ['standOff','遠距離兵の後退距離',7,0,30,.1,'m'],
  ['shotDamage','ライフルの攻撃力',20,0,9999,1,'/ 発'],
  ['burstSize','連射数',3,1,12,1,'発'],
  ['roundDelay','連射中の間隔',.135,.05,2,.001,'秒'],
  ['burstDelay','次の連射まで',1.55,.1,15,.01,'秒']
 ],'探知・視野・発覚・猶予は全兵種共通です。探知距離 0 で視認を停止します。'],
 ['近距離兵',[
  ['batonDamage','攻撃力',35,0,9999,1,'/ 撃'],
  ['batonRange','攻撃射程',1.65,.9,10,.05,'m'],
  ['batonInterval','攻撃間隔',1.35,.85,60,.05,'秒'],
  ['batonAngle','攻撃の横幅（角度）',94,10,180,1,'°'],
  ['batonApproach','振り始める距離（射程比）',80,50,100,1,'%']
 ],'攻撃間隔は振り始めから次の振り始めまで。約0.39秒後に正面の射程内にいると命中します。'],
 ['グレネード兵',[
  ['grenadeDamage','攻撃力（爆心）',80,0,9999,1,'/ 発'],
  ['grenadeEdge','外周での威力',35,0,100,1,'%'],
  ['grenadeRange','攻撃射程',30,1,100,.1,'m'],
  ['grenadeStandOff','後退の目標距離',7,0,30,.1,'m'],
  ['grenadeInterval','攻撃間隔',5.5,.7,60,.05,'秒'],
  ['grenadeFlight','着弾までの時間',1.65,.1,10,.05,'秒'],
  ['grenadeRadius','爆発範囲（半径）',3.5,.1,30,.1,'m']
 ],'攻撃間隔は発射から次の発射まで。飛行中の弾は発射時の設定を保ちます。'],
 ['ミニガン兵',[
  ['rotaryHP','最大HP',330,1,9999,1,'HP'],
  ['rotaryMP','最大MP',180,1,9999,1,'MP'],
  ['rotaryDamage','攻撃力',7,0,9999,1,'/ 発'],
  ['rotaryRange','射程',32,1,100,.1,'m'],
  ['rotaryBack','後退の目標距離',9,0,30,.1,'m'],
  ['rotarySpeed','追撃速度',2.45,.1,12,.05,'m/s'],
  ['rotaryAim','至近距離の命中率',50,0,100,1,'%'],
  ['rotaryFar','30m以遠の命中率',24,0,100,1,'%'],
  ['rotaryCount','連射数',18,1,100,1,'発'],
  ['rotaryInterval','連射中の間隔',.075,.05,2,.005,'秒'],
  ['rotaryDelay','次の連射まで',2.3,.1,20,.05,'秒']
 ],'最終話の検問所に出現します。移動中の命中率補正は通常の兵士と共通です。'],
 ['命中率・部隊',[
  ['aimNear','命中率・至近距離',65,0,100,1,'%'],
  ['aimFar','命中率・30m以遠',35,0,100,1,'%'],
  ['aimWalk','歩行時の倍率',70,0,100,1,'%'],
  ['aimRun','走行時の倍率',20,0,100,1,'%'],
  ['teamCount','巡回部隊数',4,1,8,1,'隊'],
  ['warpRadius','転送距離',30,5,50,.5,'m'],
  ['waveGap','転送の最短間隔',.68,.1,10,.01,'秒'],
  ['reinforcementDelay','増援到着まで',20,0,180,.1,'秒'],
  ['reportRadius','被弾時の通報半径',5,0,20,.1,'m']
 ],'部隊数変更で敵を再配置。発見時に転送距離以内なら転送せず、空きがなければ外側を使います。転送間隔は次の交戦から、増援の待ち時間は次の4人撃破分から適用。通報半径 0 で通報停止。'],
 ['兵士の能力',[
  ...Object.entries(soldierLabels).flatMap(([kind,label])=>[
   [kind+'HP',label+'の最大HP',100,1,9999,1,'HP'],
   [kind+'MP',label+'の最大MP',100,1,9999,1,'MP']
  ]),
  ['patrol','巡回速度',1.15,.1,10,.01,'m/s'],
  ['chase','追撃速度',3.35,.1,12,.01,'m/s'],
  ['back','後退速度',2.15,.1,10,.01,'m/s'],
  ['searchSpeed','捜索時の走行速度',3.35,.1,10,.01,'m/s'],
  ['alert','見回し時間',5,.1,60,.1,'秒'],
  ['charm','魅了時間',7,.1,60,.1,'秒'],
  ['bodyTime','ダウンから消失まで',3,1.3,60,.1,'秒'],
  ['respawnTime','巡回中の再出現待ち',5,.1,120,.1,'秒']
 ],'変更した兵種の該当項目だけ全回復します。ダウン中は再出現時、魅了中のMPは魅了解除時に回復します。'],
 ['主人公・分身',[
  ['heroHP','主人公の最大HP',500,1,9999,1,'HP'],
  ['currentHP','主人公の現在HP',500,1,9999,1,'HP'],
  ['cloneHP','分身の最大HP',100,1,9999,1,'HP'],
  ['walkSpeed','歩行速度',2.45,.1,12,.01,'m/s'],
  ['runSpeed','走行速度',5,.1,15,.01,'m/s'],
  ['sneakSpeed','しゃがみ移動速度',.94,.1,8,.01,'m/s'],
  ['jumpHeight','ジャンプの高さ',2,.1,5,.01,'m'],
  ['kissSpeed','投げキスの弾速',18,1,100,.5,'m/s'],
  ['kissRange','投げキスの射程',40,1,100,.5,'m'],
  ['poseRadius','ポーズの半径',10,1,100,.5,'m'],
  ['breathRange','息を吐く射程',5,1,100,.5,'m'],
  ['sealRange','花封じの射程',15,1,100,.5,'m'],
  ['dreamRadius','夢霞の半径',30,1,100,.5,'m']
 ],'最大HP変更で全回復。現在HPは今回のみ。高さは次のジャンプ、弾速と射程は次の発射から反映。投げキスと息の射程は分身にも適用します。ポーズと夢霞は遮蔽物の裏にも届きます。'],
 ['一般市民',[
  ['citizenLimit','最大人数',12,0,40,1,'人'],
  ['citizenRadius','出現・消失範囲',40,5,80,1,'m'],
  ['citizenWalk','歩行速度',1.2,.1,10,.1,'m/s'],
  ['citizenRun','逃走速度',4.3,.1,15,.1,'m/s']
 ],'主人公を中心とする半径です。人数を0にすると市民は出現しません。攻撃態勢中は新たな出現を停止し、警戒態勢に移ると再開します。'],
 ['妖力・回復',[
  ['powerMax','妖力の最大量',100,1,9999,1,''],
  ['powerRate','毎秒の回復量',8,0,999,.1,'/秒'],
  ['powerDelay','回復開始まで',3,0,60,.1,'秒'],
  ['dropChance','回復アイテムの出現率',35,0,100,1,'%'],
  ['summonCost','分身の召喚',12,0,9999,1,'/体'],
  ['changeCost','頭部・衣装の変更',5,0,9999,1,'/回'],
  ...['投げキス','ポーズ','息を吐く','花封じ','夢霞'].map((label,i)=>['castCost'+(i+1),label,[5,15,10,30,45][i],0,9999,1,'/回'])
 ],'主人公のみ消費。最大量の変更で全回復します。消費量が最大量を超える行動は使えません。敵を倒すと設定した確率で体力か妖力のどちらかが出現し、拾うと最大値の25％を回復します。'],
 ['技の威力',[
  ...['投げキス','ポーズ','息を吐く','花封じ','夢霞'].flatMap((title,i)=>{
   const n=i+1
   return [['damageHP'+n,title+' ／ HP',attackDamage[n][0],0,9999,1,''],['damageMP'+n,title+' ／ MP',attackDamage[n][1],0,9999,1,'']]
  })
 ],'命中時に減らすHPとMPです。投げキスと息の威力は分身にも適用されます。'],
 ['再使用時間',[
  ['delay1','投げキス',intervals[1],.7,60,.1,'秒'],
  ['delay2','ポーズ',intervals[2],1.4,60,.1,'秒'],
  ['delay3','息を吐く',intervals[3],1.1,60,.1,'秒'],
  ['delay4','花封じ',intervals[4],0,120,.1,'秒'],
  ['delay5','夢霞',intervals[5],0,120,.1,'秒']
 ],'通常攻撃は動作時間以上に設定できます。花封じと夢霞はそれぞれ演出終了から計測し、0 秒で連続使用できます。']
]
const devFields=devGroups.flatMap(g=>g[1])
const mapOptions={mapVision:'敵の視野',mapRange:'敵の探知範囲'}
const devDefaults={enabled:false,searchRun:true,mapVision:false,mapRange:false,...Object.fromEntries(devFields.filter(f=>f[0]!=='currentHP').map(([id,,value])=>[id,value]))}
function batonReach(v){
 return Math.max(.9,v.batonRange*v.batonApproach/100)
}
function validSetting(value,[,,,min,max,step]){
 return Number.isFinite(value)&&value>=min&&value<=max&&Math.abs(value/step-Math.round(value/step))<1e-6
}
function readDeveloper(data){
 const result={...devDefaults,enabled:data?.enabled===true}
 // Migrate the two shared limits without overwriting a per-type value.
 const saved={...data}
 for(const kind of Object.keys(soldierLabels)){
  saved[kind+'HP']??=data?.guardHP
  saved[kind+'MP']??=data?.guardMP
 }
 for(const key of Object.keys(mapOptions))result[key]=data?.[key]===true
 for(const field of devFields){
  const id=field[0]
  // Migrate the old automatic jog speed, retaining custom search speeds.
  if(id==='searchSpeed'&&!data?.searchRun&&data?.searchSpeed===1.55)continue
  if(id!=='currentHP'&&validSetting(saved[id],field))result[id]=saved[id]
 }
 return result
}
let tuning,editHP,devPage=0
function applyDeveloper(settings){
 const prev=tuning
 tuning=settings.enabled?settings:devDefaults
 const v=tuning
 Object.assign(guardRules,v)
 guardRules.standOff=Math.min(v.standOff,v.range,v.detection)
 guardRules.grenadeStandOff=Math.min(v.grenadeStandOff,v.grenadeRange,v.detection)
 guardRules.batonStart=batonReach(v)
 guardRules.batonFacing=Math.cos(v.batonAngle*Math.PI/360)
 byId('prefsOpen').classList.toggle('devActive',settings.enabled)
 life.max=v.heroHP
 if(!prev||prev.heroHP!==v.heroHP)life.hp=life.max
 if(settings.enabled&&editHP!==undefined)life.hp=editHP
 healthHUD()
 if(!prev||prev.powerMax!==v.powerMax)refillPower()
 else{
  if(foxPower.wait>0)foxPower.wait=Math.max(0,foxPower.wait+v.powerDelay-prev.powerDelay)
  powerHUD()
 }
 byId('healthTrack').classList.toggle('continuous',v.heroHP!==500||v.shotDamage!==20)
 for(let i=1;i<intervals.length;i++){
  attackDamage[i]=[v['damageHP'+i],v['damageMP'+i]]
  intervals[i]=v['delay'+i]
  cooldown[i]=Math.min(cooldown[i],intervals[i])
 }
 if(!prev)return
 if(prev.citizenLimit!==v.citizenLimit||prev.citizenRadius!==v.citizenRadius)resizeCitizens()
 for(const s of squad)if(s.live){
  if(prev.cloneHP!==v.cloneHP)s.hp=v.cloneHP
  for(const k of [1,3])s.reuse[k]=Math.min(s.reuse[k],intervals[k])
 }
 if(prev.teamCount!==v.teamCount&&!episode.active&&!wardFight.active&&!fifthFight.active&&!crossing.active){
  resizePatrols(v.teamCount)
  resetGuard(!atTitle)
  for(const s of squad){s.enemy=null;s.pursuit=null;s.attack=null}
  updateGuardPanel()
 }
 for(const guard of guards)if(guard.hp){
  const hpKey=guard.kind+'HP',mpKey=guard.kind+'MP'
  if(prev[hpKey]!==v[hpKey])guard.hp=guard.boss&&guard.cutKind==='sawa'?blueMax('hp'):guard.boss?leaderMax('hp'):v[hpKey]
  if(prev[mpKey]!==v[mpKey]&&!guard.charm)guard.mp=guard.boss&&guard.cutKind==='sawa'?blueMax('mp'):guard.boss?leaderMax('mp'):v[mpKey]
  if(prev.reaction!==v.reaction)guard.reaction=Math.max(0,guard.reaction+v.reaction-prev.reaction)
  if(guard.state==='alert')guard.alert*=v.alert/prev.alert
  if(guard.charm)guard.charm*=v.charm/prev.charm
  guard.burst=Math.min(guard.burst,guard.kind==='rotary'?v.rotaryCount:v.burstSize)
  if(guard.kind==='rotary'&&guard.state==='fight')guard.cool=Math.min(guard.cool,guard.burst?v.rotaryInterval:v.rotaryDelay)
  if(guard.kind==='rifle'&&guard.state==='fight')guard.cool=Math.min(guard.cool,guard.burst?v.roundDelay:v.burstDelay)
  if(guard.reload>0){
   const key=guard.kind==='baton'?'batonInterval':'grenadeInterval'
   if(prev[key]!==v[key]||prev.enabled!==v.enabled){
    guard.reload=Math.max(0,guard.reload+v[key]-guard.cycle)
    guard.cycle=v[key]
    if(guard.kind==='grenade'&&guard.reload>=.65)guard.windup=-1
   }
  }
 }else if(guard.state==='absent')guard.deadTime+=v.bodyTime-prev.bodyTime
 updateBar()
}
function beginDeveloperEdit(){
 editHP=undefined
}
function devValue(id){
 if(id!=='currentHP')return draft.dev[id]
 if(editHP!==undefined)return editHP
 return tuning.heroHP===draft.dev.heroHP?life.hp:draft.dev.heroHP
}
function validateDeveloperEdit(){
 if(draft.dev.enabled){
  for(const field of devFields){
   const [id,title,,min,max,step]=field
   const value=devValue(id),limit=id==='currentHP'?draft.dev.heroHP:max
   if(validSetting(value,field)&&value<=limit)continue
   prefTab='devTab';devPage=devGroups.findIndex(group=>group[1].includes(field))
   renderPrefs()
   const input=byId('dev-'+id)
   input.focus();input.setAttribute('aria-invalid','true')
   prefMsg.textContent=title+' は '+min+' 〜 '+limit+' の範囲で '+step+' 刻みで入力してください。'
   return false
  }
 }
 draft.dev=readDeveloper(draft.dev)
 return true
}
function renderDeveloper(){
 const enabled=draft.dev.enabled
 prefMsg.textContent='保存して戻ると反映されます。閉じると変更を破棄します。'
 const panel=document.createElement('div')
 panel.id='devPanel'
 panel.innerHTML='<div class="devTop"><label class="devSwitch"><input id="devEnabled" type="checkbox" role="switch"><span></span>開発者モード</label><small></small></div>'
 prefBody.append(panel)
 const toggle=byId('devEnabled')
 toggle.checked=enabled
 panel.querySelector('small').textContent=enabled?'ON':'OFF'
 toggle.onchange=()=>{
  draft.dev.enabled=toggle.checked;renderPrefs();prefBody.scrollTop=0;byId('devEnabled').focus()
 }
 if(!enabled){
  panel.insertAdjacentHTML('beforeend','<div class="devIntro"><small>PLAY TEST</small><h2>戦闘条件を調整する</h2><p>兵種別の攻撃力・射程・攻撃間隔、グレネードの爆発範囲、部隊数、主人公と分身のHPなどを変更できます。</p><p>オフで保存すると通常のルールに戻ります。調整した値は次回のために保持されます。</p></div>')
  return
 }
 const nav=document.createElement('nav')
 panel.append(nav)
 devGroups.forEach(([label],i)=>{
  const btn=document.createElement('button')
  btn.textContent=label;btn.setAttribute('aria-pressed',devPage===i)
  btn.onclick=()=>{devPage=i;renderPrefs();prefBody.scrollTop=0}
  nav.append(btn)
 })
 const [,fields,hint]=devGroups[devPage]
 if(devPage===0){
  const row=document.createElement('div')
  row.className='mapOptions'
  row.innerHTML='<strong>ミニマップ</strong>'
  for(const [key,title] of Object.entries(mapOptions)){
   const label=document.createElement('label')
   label.className='devSwitch'
   label.innerHTML='<input type="checkbox" role="switch" id="dev-'+key+'"><span></span>'+title
   const input=label.firstChild
   input.checked=draft.dev[key]
   input.onchange=()=>{draft.dev[key]=input.checked}
   row.append(label)
  }
  panel.append(row)
 }
 const info=document.createElement('p');info.textContent=hint;panel.append(info)
 function showLimit(){
  const v=draft.dev
  if(fields[0][0]==='batonDamage'||fields[0][0]==='grenadeDamage'){
   info.textContent=hint
   if(!fields.every(f=>validSetting(v[f[0]],f)))return
   if(fields[0][0]==='batonDamage'){
    info.textContent+='　振り始め '+batonReach(v).toFixed(2)+' m（最短 0.90 m）'
   }else{
    const retreat=Math.min(v.grenadeStandOff,v.grenadeRange,v.detection)
    info.textContent+='　外周のダメージ '+Math.round(v.grenadeDamage*v.grenadeEdge/100)+' ／ 後退目標 '+retreat+' m'
   }
   return
  }
  if(fields[0][0]==='aimNear'){
   const {aimNear,aimFar,aimWalk,aimRun,teamCount}=draft.dev
   const base=(aimNear+2*aimFar)/3
   info.textContent=hint
   if(fields.every(field=>validSetting(draft.dev[field[0]],field)))
    info.textContent+='　計'+(teamCount*4)+'人 ／ 20mで静止 '+base.toFixed(1)+'%・歩行 '+(base*aimWalk/100).toFixed(1)+'%・走行 '+(base*aimRun/100).toFixed(1)+'%'
   return
  }
  if(devPage!==0)return
  const {standOff,range,detection}=draft.dev
  info.textContent=hint
  if([standOff,range,detection].every(n=>Number.isFinite(n)&&n>=0)){
   const limit=Math.min(standOff,range,detection)
   info.textContent+='　実際の後退目標 '+limit+' m'+(limit<standOff?'（探知距離・射程で制限）':'')
  }
 }
 showLimit()
 const grid=document.createElement('div');grid.className='devGrid';panel.append(grid)
 for(const field of fields){
  const [id,title,base,min,max,step,unit]=field
  const label=document.createElement('label')
  label.innerHTML='<span>'+title+'<small></small></span><input type="number" id="dev-'+id+'" aria-label="'+title+'"><em>'+unit+'</em>'
  const input=label.querySelector('input')
  Object.assign(input,{min,max,step,value:devValue(id)??''})
  if(id==='currentHP')input.max=draft.dev.heroHP
  label.querySelector('small').textContent=min+' – '+input.max
  const help=()=>{prefMsg.textContent=title+'　'+min+' 〜 '+input.max+' '+unit+'　'+(id==='currentHP'?'今回のみ':'標準 '+base)}
  input.onfocus=help
  input.oninput=()=>{
   const n=input.valueAsNumber
   const value=Number.isFinite(n)?n:null
   if(id==='currentHP')editHP=value
   else draft.dev[id]=value
   if(id==='heroHP'&&input.validity.valid&&value!==null){
    editHP=value
    const hp=byId('dev-currentHP')
    hp.max=value;hp.value=value;hp.removeAttribute('aria-invalid')
    hp.parentElement.querySelector('small').textContent='1 – '+value
   }
   input.setAttribute('aria-invalid',!input.validity.valid||value===null)
   showLimit();help()
  }
  grid.append(label)
 }
}
config.dev=readDeveloper(config.dev)
applyDeveloper(config.dev)
refreshBindings()


// North is -Z. Canvas down is +Z, so local +Y rotated by -yaw faces forward.
const drawRadar=(()=>{
 const hud=byId('radar'),surface=byId('mapSurface'),ctx=surface.getContext('2d')
 const size=224,unit=104/mapHalf,coord=v=>112+v*unit
 const base=document.createElement('canvas')
 base.width=base.height=672
 const bg=base.getContext('2d')
 bg.scale(3,3)
 bg.fillStyle='#0b1727';bg.fillRect(0,0,size,size)
 bg.fillStyle='#253850';bg.fillRect(8,8,208,208)
 bg.strokeStyle='#59718c';bg.lineWidth=.55
 for(let k=-mapHalf;k<=mapHalf;k+=10){
  bg.beginPath();bg.moveTo(coord(k),8);bg.lineTo(coord(k),216)
  bg.moveTo(8,coord(k));bg.lineTo(216,coord(k));bg.stroke()
 }
 for(const b of walls){
  const x=coord(b.min.x+bodyRadius),z=coord(b.min.z+bodyRadius)
  const w=coord(b.max.x-bodyRadius)-x,d=coord(b.max.z-bodyRadius)-z
  bg.fillStyle='#101e30';bg.fillRect(x,z,w,d)
  bg.strokeStyle='#72849a';bg.strokeRect(x,z,w,d)
  bg.fillStyle='#3b4e64';bg.fillRect(x,z,w,Math.min(d,1.8))
 }
 bg.strokeStyle='#8093ae';bg.strokeRect(8,8,208,208)
 // Mark each site on the baked map. Keep the middle clear for moving units.
 const terrainImage=bg.getImageData(0,0,672,672)
 function labelSites(){
 bg.putImageData(terrainImage,0,0)
 for(const [site,label,color] of [[PARK,'公園','#9ae7bb'],[CLINIC,'病院','#ffb1ae'],[LAB,'研究所','#a7d6ff']]){
  const x=coord(site.x),y=coord(site.z),w=22.5*unit,h=(site===PARK?16.5:22.5)*unit
  bg.fillStyle=color+'26';bg.fillRect(x-w/2,y-h/2,w,h)
  bg.strokeStyle=color;bg.lineWidth=.75;bg.strokeRect(x-w/2,y-h/2,w,h)
  bg.font='bold 8px "Yu Gothic UI",sans-serif';bg.textAlign='center'
  bg.fillStyle='#081627';bg.fillRect(x-w/2,y-h/2,w,10)
  bg.fillStyle=color;bg.fillText(localeUI.translate(label),x,y-h/2+8,w-1)
 }
 }
 labelSites()
 document.addEventListener('kogeiLanguage',labelSites)
 const cover=occluders.filter(b=>b.min.y<=1.63&&b.max.y>=1.63)
 const crouchCover=cover.concat(lowCover)
 function rayLength(pos,dx,dz,limit){
  const rx=1/(dx||1e-10),rz=1/(dz||1e-10)
  for(const b of (low>=.5&&footY===0?crouchCover:cover)){
   const a=(b.min.x-pos.x)*rx,c=(b.max.x-pos.x)*rx
   const near=Math.min(a,c),far=Math.max(a,c)
   if(near>=limit||far<0)continue
   const u=(b.min.z-pos.z)*rz,v=(b.max.z-pos.z)*rz
   const d=Math.max(0,near,Math.min(u,v))
   if(d<limit&&d<=Math.min(far,Math.max(u,v)))limit=d
  }
  return limit
 }
 function fields(list){
  const {mapVision,mapRange,detection,viewAngle}=tuning
  const flags=[mapVision?'視野':'',mapRange?'探知 '+detection+'m':''].filter(Boolean).join(' / ')
  if(byId('mapFlags').textContent!==flags)byId('mapFlags').textContent=flags
  if(!detection||(!mapVision&&!mapRange))return
  ctx.save();ctx.beginPath();ctx.rect(8,8,208,208);ctx.clip()
  if(mapRange){
   ctx.strokeStyle='#ffb99188';ctx.lineWidth=.65;ctx.setLineDash([2.4,2.2]);ctx.beginPath()
   for(const g of list)if(!g.charm){
    const x=coord(g.pos.x),y=coord(g.pos.z),r=detection*unit
    ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,2*Math.PI)
   }
   ctx.stroke();ctx.setLineDash([])
  }
  if(mapVision){
   const angle=viewAngle*Math.PI/180,n=Math.ceil(viewAngle/2)
   ctx.beginPath()
   for(const g of list)if(!g.charm){
    const x=coord(g.pos.x),y=coord(g.pos.z)
    ctx.moveTo(x,y)
    for(let k=0;k<=n;k++){
     const a=g.root.rotation.y+(k/n-.5)*angle
     const dx=Math.sin(a),dz=Math.cos(a),d=unit*rayLength(g.pos,dx,dz,detection)
     ctx.lineTo(x+dx*d,y+dz*d)
    }
    ctx.closePath()
   }
   ctx.fillStyle='#ffad4757';ctx.fill()
   ctx.lineWidth=.45;ctx.strokeStyle='#ffc268ad';ctx.stroke()
  }
  ctx.restore()
 }
 let pointer=null
 surface.onpointermove=e=>{
  const b=surface.getBoundingClientRect()
  pointer={x:(e.clientX-b.left)*size/b.width,y:(e.clientY-b.top)*size/b.height}
 }
 surface.onpointerleave=()=>{pointer=null}
 function arrows(list){
  const marks=[],factor=hud.getAttribute('aria-expanded')==='true'?.63:1
  function add(root,color,r,guard=null){
   const x=coord(root.position.x),y=coord(root.position.z)
   marks.push({x,y,ax:x,ay:y,r:r*factor,color,angle:-root.rotation.y,guard})
  }
  add(actor,'#64ffe0',7.2)
  if(crossing.active&&!crossing.hold)add(crossing.ally.root,'#66adff',6)
  for(const s of squad)if(s.live)add(s.root,'#ff8bde',5.4)
  for(const g of list)add(g.root,'#ff7968',4.4,g)
  // Keep the player fixed and separate close markers.
  for(let pass=0;pass<8;pass++)for(let i=1;i<marks.length;i++){
   const a=marks[i]
   for(let j=0;j<i;j++){
    const b=marks[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy),gap=(a.r+b.r)*.93
    if(d>=gap)continue
    const u=d?dx/d:Math.cos(i*2.4),v=d?dy/d:Math.sin(i*2.4)
    const shift=(gap-d)*(j?.5:1)
    a.x+=u*shift;a.y+=v*shift
    if(j){b.x-=u*shift;b.y-=v*shift}
   }
   a.x=clamp(a.x,a.r+1,size-a.r-1);a.y=clamp(a.y,a.r+1,size-a.r-1)
  }
  let selected=null
  if(pointer&&factor<1&&(tuning.mapVision||tuning.mapRange)){
   let best=6
   for(const a of marks)if(a.guard){
    const d=Math.hypot(a.x-pointer.x,a.y-pointer.y)
    if(d<best){selected=a;best=d}
   }
  }
  fields(selected?[selected.guard]:list)
  ctx.lineWidth=.75
  for(const a of marks)if(Math.hypot(a.x-a.ax,a.y-a.ay)>a.r){
   ctx.strokeStyle=a.color;ctx.beginPath();ctx.moveTo(a.ax,a.ay);ctx.lineTo(a.x,a.y);ctx.stroke()
   ctx.fillStyle=a.color;ctx.beginPath();ctx.arc(a.ax,a.ay,.88*factor,0,2*Math.PI);ctx.fill()
  }
  ctx.lineJoin='round'
  for(const a of marks.reverse()){
   const r=a.r
   ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.angle)
   ctx.beginPath();ctx.moveTo(0,r);ctx.lineTo(-.75*r,-.85*r)
   ctx.lineTo(0,-.47*r);ctx.lineTo(.75*r,-.85*r);ctx.closePath()
   ctx.lineWidth=1.9*factor;ctx.strokeStyle=a===selected?'#fff':'#060d1b';ctx.stroke()
   ctx.fillStyle=a.color;ctx.fill();ctx.restore()
  }
 }
 const adjust=()=>hud.style.setProperty('--mapY',Math.ceil(byId('cloneHUD').getBoundingClientRect().bottom+12)+'px')
 new ResizeObserver(adjust).observe(byId('cloneHUD'))
 window.addEventListener('resize',adjust)
 let next=0
 const fold=byId('mapFold')
 function foldMap(value){
  hud.classList.toggle('folded',value)
  hud.setAttribute('aria-expanded','false')
  fold.setAttribute('aria-expanded',String(!value))
  fold.textContent=value?'＋':'−'
  fold.title=fold.ariaLabel=value?'ミニマップを開く':'ミニマップを折りたたむ'
  byId('mapNorth').textContent=value?'ミニマップ':'↑ N'
  next=0
 }
 foldMap(false)
 hud.onclick=e=>{
  if(e.target===fold||hud.classList.contains('folded')){
   foldMap(!hud.classList.contains('folded'));fold.blur();return
  }
  hud.setAttribute('aria-expanded',hud.getAttribute('aria-expanded')!=='true')
  byId('mapZoom').blur();next=0
 }
 return now=>{
  if(hud.classList.contains('folded')||now<next)return
  if(wardFight.active||fifthFight.active){next=now+50;return battleRadar(ctx)}
  if(episode.active){next=now+50;if(episode.phase==='lab')labRadar(ctx);else if(episode.phase==='escape')drawCellRadar(ctx);else drawShrineRadar(ctx);return}
  next=now+50
  const list=guards.filter(g=>g.hp>0&&g.root.visible)
  ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(base,0,0)
  ctx.setTransform(3,0,0,3,0,0)
  if(crossing.active){
   const x=coord(0),z=coord(-68)
   ctx.save();ctx.strokeStyle='#ffd57b';ctx.lineWidth=2
   ctx.beginPath();ctx.arc(x,z,8+Math.sin(now*.006),0,Math.PI*2);ctx.stroke()
   ctx.fillStyle='#ffe3a0';ctx.font='bold 10px sans-serif';ctx.fillText(localeUI.translate('検問所'),x+12,z+5);ctx.restore()
  }else if(pursuit.active){
   ctx.save();ctx.strokeStyle='#83ffcc';ctx.lineWidth=2;ctx.beginPath();ctx.arc(coord(PARK.x),coord(PARK.z),15+2*Math.sin(now*.005),0,Math.PI*2);ctx.stroke();ctx.restore()
  }else{
   // The pin touches the entrance and the label sits behind the player marker.
   const x=coord(HOME_FRONT.x),z=coord(HOME_FRONT.z)
   ctx.save();ctx.translate(x,z)
   ctx.fillStyle='#ffdb95';ctx.beginPath()
   ctx.moveTo(0,0);ctx.lineTo(4,8);ctx.lineTo(-4,8);ctx.fill()
   ctx.fillRect(-11,8,22,12)
   ctx.fillStyle='#302716';ctx.fillRect(-10,9,20,10)
   ctx.font='bold 8px "Yu Gothic UI",sans-serif';ctx.textAlign='center'
   ctx.fillStyle='#ffdb95';ctx.fillText(localeUI.translate('自宅'),0,17);ctx.restore()
  }
  if(risa.state==='done'&&!pursuit.active){
   ctx.save();ctx.strokeStyle='#ffd883';ctx.lineWidth=2
   ctx.beginPath();ctx.arc(coord(CLINIC.x+.55),coord(CLINIC.z+7.55),5+2*Math.sin(now*.006),0,Math.PI*2);ctx.stroke();ctx.restore()
  }
  if(fifthTravel()){
   ctx.save();ctx.strokeStyle='#ffd883';ctx.lineWidth=2
   ctx.beginPath();ctx.arc(coord(fifthDoor.x),coord(fifthDoor.z),5+2*Math.sin(now*.006),0,Math.PI*2);ctx.stroke();ctx.restore()
  }
  if(risaTravel()){
   ctx.save();ctx.translate(coord(risaFront.x),coord(risaFront.z))
   ctx.strokeStyle='#ffcb78';ctx.lineWidth=1.5;ctx.beginPath()
   ctx.arc(0,0,5+2*Math.sin(now*.005),0,Math.PI*2);ctx.stroke()
   ctx.fillStyle='#ffcb78';ctx.fillRect(-12,7,24,12)
   ctx.font='bold 9px sans-serif';ctx.textAlign='center';ctx.fillStyle='#281b14';ctx.fillText(localeUI.translate('理沙'),0,16)
   ctx.restore()
  }
  arrows(list)
 }
})()


const episode={active:false,phase:'city'}
// A pocket shrine drawn entirely in game space. All scenery is unlit so
// that the portrait lights can move independently of the horizon.
function moonGate(stage){
 let seed=131
 const rand=()=>((seed=seed*16807%2147483647)/2147483647),pi=Math.PI,tau=pi*2
 function paint(w,h,draw){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  draw(canvas.getContext('2d'),w,h)
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  return texture
 }
 function add(geo,props,x=0,y=0,z=0){
  const mesh=new T.Mesh(geo,new T.MeshBasicMaterial(props))
  mesh.position.set(x,y,z);stage.add(mesh);return mesh
 }
 const sky=paint(4096,1024,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,640)
  for(const [a,col] of [[0,'#080c24'],[.42,'#1a1b48'],[.64,'#4e3574'],[.80,'#ba6388'],[1,'#231631']])g.addColorStop(a,col)
  c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let i=0;i<2300;i++){
   c.fillStyle='rgba(255,234,227,'+rand()+')';c.fillRect(w*rand(),495*rand(),1.6,1.6)
  }
  for(let j=0;j<3;j++){
   c.fillStyle=['#643963','#412853','#251c40'][j]
   c.beginPath();c.moveTo(0,h)
   for(let i=0;i<=w;i+=4){
    const a=i*tau/w
    c.lineTo(i,455+j*29+Math.sin(14*a+j)*24+Math.sin(31*a+2*j)*13+Math.sin(63*a)*7+rand()*5)
   }
   c.lineTo(w,h);c.fill()
  }
  for(let j=0;j<470;j++){
   const x=rand()*w,y=515+rand()*26,sz=18+rand()*56
   c.fillStyle='#171835'
   for(let l=0;l<6;l++){
    const v=y-sz+l*sz*.15,r=sz*(.064+.027*l)
    c.beginPath();c.moveTo(x,v);c.lineTo(x-r,v+sz*.39);c.lineTo(x+r,v+sz*.39);c.fill()
   }
  }
 })
 add(new T.CylinderGeometry(48,48,75,104,1,true),{map:sky,side:T.BackSide})
 const glow=paint(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'#fff');g.addColorStop(.15,'#ffffffaf');g.addColorStop(.5,'#ffffff35');g.addColorStop(1,'#ffffff00')
  c.fillStyle=g;c.fillRect(0,0,128,128)
 })
 function halo(x,y,z,size,color,opacity){
  const sprite=new T.Sprite(new T.SpriteMaterial({map:glow,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  sprite.position.set(x,y,z);sprite.scale.set(size,size,1);stage.add(sprite)
 }
 add(new T.SphereGeometry(3.5,56,32),{color:0xffeada},-6.5,10,-35)
 halo(-6.5,10,-34,23,0xffc1ad,.63)
 const ground=paint(1024,1024,c=>{
  const g=c.createRadialGradient(512,512,0,512,512,505)
  g.addColorStop(0,'#5b345d');g.addColorStop(.29,'#342447');g.addColorStop(.78,'#171832');g.addColorStop(1,'#211737')
  c.fillStyle=g;c.fillRect(0,0,1024,1024)
  c.strokeStyle='#100d267a';c.lineWidth=1
  for(let y=0;y<1024;y+=16)for(let x=(y%32?0:-16);x<1024;x+=32)c.strokeRect(x,y,32,16)
  for(let i=0;i<3200;i++){
   c.fillStyle=i%2?'#e467942e':'#eee1fc16';c.fillRect(rand()*1024,rand()*1024,1+rand()*9,.7)
  }
 })
 add(new T.PlaneGeometry(64,64),{map:ground}).rotation.x=-pi/2
 const sigil=paint(1536,1536,c=>{
  c.translate(768,768)
  function stroke(col,n){c.strokeStyle=col;c.lineWidth=n;c.stroke()}
  function ring(r,col,n){c.beginPath();c.arc(0,0,r,0,tau);stroke(col,n)}
  const pink='#ff89b6',gold='#ffd196'
  c.shadowBlur=15;c.shadowColor='#ff409e'
  for(const r of [165,325,356,601,609,699,716])ring(r,r%2?gold:pink,r===716?6:2.4)
  for(let j=0;j<12;j++){
   c.beginPath();c.moveTo(0,100)
   c.bezierCurveTo(100,250,182,390,0,591)
   c.bezierCurveTo(-182,390,-100,250,0,100)
   stroke(pink,4)
   c.beginPath();c.moveTo(0,365);c.lineTo(38,454);c.lineTo(0,548);c.lineTo(-38,454);c.closePath();stroke(gold,3)
   c.rotate(tau/12)
  }
  c.shadowBlur=0
  for(let j=0;j<96;j++){
   c.beginPath();c.moveTo(0,618);c.lineTo(0,j%4?637:691);stroke(gold,3)
   c.save();c.translate(0,665);c.rotate(pi/4);c.strokeRect(-10,-10,20,20);c.restore();c.rotate(tau/96)
  }
 })
 sigil.anisotropy=4
 const seal=add(new T.PlaneGeometry(9.8,9.8),{map:sigil,transparent:true,depthWrite:false,opacity:.7,blending:T.AdditiveBlending},0,.008,0)
 seal.rotation.x=-pi/2;seal.renderOrder=-4
 const forms=[]
 function box(x,y,z,w,h,d,color,angle=0){
  const mat=new T.Matrix4().makeRotationZ(angle).scale(new V(w,h,d)).setPosition(x,y,z)
  forms.push([mat,new T.Color(color)])
 }
 const red=0xb03c47,black=0x211730,bronze=0xe59865
 for(const s of [-1,1]){
  box(s*2.5,2.1,-5,.35,4.2,.37,red,-s*.035)
  box(s*2.56,.37,-5,.42,.74,.44,black)
  for(const y of [.74,3.3,3.96])box(s*(2.575-y*.035),y,-5,.41,.063,.42,bronze)
  box(s*2.45,4.03,-5,.62,.21,.6,black)
  for(let i=0;i<6;i++){
   const x=s*(.33+i*.66),y=4.25+x*x*.024
   box(x,y,-5,.68,.32,.58,red,x*.048)
   box(x,y+.19,-5,.69,.15,.72,black,x*.048)
   box(x,y-.14,-5,.68,.039,.61,bronze,x*.048)
  }
 }
 box(0,3.4,-5,6.37,.23,.28,red)
 box(0,3.8,-5,.51,.71,.35,bronze)
 box(0,3.8,-5,.42,.62,.38,black)
 for(let j=0;j<22;j++){
  const a=(j+.5)*tau/22,r=6.3+1.2*Math.cos(a*4),x=Math.sin(a)*r,z=Math.cos(a)*r
  box(x,.36,z,.29,.72,.29,black)
  box(x,.72,z,.54,.1,.54,red)
  box(x,1.02,z,.37,.53,.37,0xffc78d)
  for(const u of [-.19,.19])for(const v of [-.19,.19])box(x+u,1,z+v,.032,.56,.032,black)
  box(x,1.33,z,.64,.12,.64,black)
  box(x,1.43,z,.38,.11,.38,red)
  box(x,1.55,z,.12,.15,.12,bronze)
  halo(x,1,z,2.3,0xff8a48,.66)
 }
 const architecture=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),forms.length)
 forms.forEach(([m,c],i)=>{architecture.setMatrixAt(i,m);architecture.setColorAt(i,c)})
 stage.add(architecture)
 const petals=new T.InstancedMesh(new T.SphereGeometry(1,6,4),new T.MeshBasicMaterial(),155)
 const flies=Array.from({length:155},(_,i)=>{
  petals.setColorAt(i,new T.Color(i%3?0xff81ac:0xffcfc9))
  return [rand()*14-7,rand()*7,rand()*14-7,.015+rand()*.033]
 })
 petals.frustumCulled=false;stage.add(petals)
 const dummy=new T.Object3D()
 return t=>{
  seal.rotation.z=t*.12
  seal.material.opacity=.62+.16*Math.sin(t*4)
  flies.forEach(([x,y,z,r],i)=>{
   dummy.position.set(x+.7*Math.sin(t+i),(y+70-t*.61)%7,z+.55*Math.cos(t*1.3+i))
   dummy.rotation.set(t*2+i,i+t,t*.5+i)
   dummy.scale.set(r,.48*r,.09*r);dummy.updateMatrix()
   petals.setMatrixAt(i,dummy.matrix)
  })
  petals.instanceMatrix.needsUpdate=true
 }
}

// Isolated cutscene cast. No live clone slots, AI targets or saved outfits are changed.
const cut={active:false,t:0,stage:new T.Scene(),lens:new T.PerspectiveCamera(42,1,.022,100),cast:[],effects:[]}
const sweep=(t,a,b)=>ease((t-a)/(b-a))
// 夢霞 uses the shrine, five cinematic rigs and a separate cast of soldiers.
// No cutscene mesh is registered as an inventory item or a gameplay target.
const dreamArrival=i=>1.4+i*.48
const dreamPose=4.12,dreamWide=7.62,dreamClose=9.16,dreamExhale=9.85,dreamVolley=10.7
const dreamImpact=11.52,dreamEnd=dreamImpact+1.99
const dreamCues=['pon','bloom0','bloom1','bloom2','bloom3'].map((cue,i)=>[dreamArrival(i),cue])
dreamCues.push([dreamPose+.3,'pose'],[dreamWide,'pon'],[dreamExhale,'breath'],
 [dreamImpact,'vanish'],[dreamImpact+.81,'down'],[dreamEnd-.54,'pon'])
const dreamStage={pool:[],soldiers:[],ring:new T.Group()}
async function initDream(){
 const data=(await modelData('dreamDress'))
 const model=await new GLTFLoader().parseAsync(data.buffer,'')
 const src=model.scene.getObjectByProperty('isSkinnedMesh',true)
 const base=parts.outfit[0].mesh
 const d=dreamStage
 cut.stage.add(d.ring)
 d.ring.visible=false
 d.wave=new T.Mesh(circle,new T.MeshBasicMaterial({color:0xffcbed,side:T.DoubleSide,
  transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 d.wave.rotation.x=-Math.PI/2;d.wave.position.y=.06;d.ring.add(d.wave)
 function makeDress(skeleton,parent){
  const dressMesh=src.clone()
  dressMesh.material=src.material.clone()
  dressMesh.material.transparent=true
  dressMesh.material.side=T.FrontSide
  dressMesh.material.defines={...dressMesh.material.defines,DREAM_ARM_SKIN:1}
  matchSakuraSkin(dressMesh.material,0xf7c6c5)
  dressMesh.bind(skeleton,base.bindMatrix)
  dressMesh.visible=false;dressMesh.frustumCulled=false
  parent.add(dressMesh)
  return dressMesh
 }
 // Separate visibility and camera fade from the cinematic actors.
 d.poseDress=makeDress(base.skeleton,base.parent)
 materials.push(d.poseDress.material)
 for(const s of cut.cast){
  s.dream=makeDress(s.sk,s.refs.get(base).parent)
  s.breath=gestures.forSkeleton(s.sk)
  s.mouth=new V()
  s.wristBind={}
  for(const side of ['L','R']){
   const hand=s.rig['Hand'+side]
   const inverse=bone=>s.sk.boneInverses[s.sk.bones.indexOf(bone)]
   const local=inverse(hand.parent).clone().multiply(inverse(hand).clone().invert())
   s.wristBind[side]=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().extractRotation(local)).invert()
  }
 }
}
function dreamSoldier(kind){
 const model=kind==='sawa'?makeSawaFox(false):kind==='leader'?new T.Group():copySoldier(kind==='front'?siege.men[0].body:soldierTemplates[kind]),root=new T.Group()
 const shade=shadow.clone()
 shade.material=shadow.material.clone()
 shade.material.opacity=.46;shade.position.set(0,.018,0);shade.scale.setScalar(.84)
 root.add(model,shade)
 const g={kind,root,pos:root.position,portraitCamera:cut.lens,helmet:model.getObjectByName('Helmet')}
 if(kind==='sawa'){
  g.helmet=root.getObjectByName('Head')
  g.motion={reset(){updateSawaFox(model,0,'idle')},impact(){},tick(dt){updateSawaFox(model,dt,g.state)}}
 }else if(kind==='leader'){g.motion=makeDoctorBoss(g);g.helmet=root.getObjectByName('Head')}
 else g.motion=makeGuardMotion(model,shade,g)
 dreamStage.pool.push(g)
 return g
}
function prepareDream(){
 const d=dreamStage,r=tuning.dreamRadius
 // Sort from the centre so a close-range report is processed before losses.
 cut.targets=guards.filter(g=>g.hp>0&&g.pos.distanceToSquared(p)<=r*r+1e-8)
  .sort((a,b)=>a.pos.distanceToSquared(p)-b.pos.distanceToSquared(p))
 if(!cut.targets.length){notifyClone('夢霞　半径'+r+'m以内に兵士がいません');return false}
 cut.target=null
 cut.enemy.visible=cut.enemyShade.visible=false
 d.ring.visible=true
 const count=cut.targets.length
 d.radius=count<=7?3.35:count<=18?4.13:4.75
 d.soldiers=cut.targets.map((target,i)=>{
  const kind=target.cutKind||target.kind
  const g=d.pool.find(o=>o.kind===kind&&!o.root.parent)||dreamSoldier(kind)
  // Keep a clear line down the centre for the opening close-up. Soldiers
  // on each ring stagger backwards towards the outside on impact.
  const k=i>17?3:i>6?2:i?1:0,first=[0,1,7,18][k]
  const slots=Math.min(count-first,[1,6,11,14][k])
  const a=2*Math.PI*(i-first)/slots+(k%2?.48:0),r=k?1.12*k+.24:0
  g.pos.set(r*Math.sin(a),0,r*Math.cos(a))
  g.anchor=g.pos.clone()
  g.compactCharm=count>7
  g.root.rotation.set(0,a,0)
  g.facing=i?a+Math.PI:0;g.state='patrol';g.deadTime=0;g.charm=0;g.hp=1;g.hit=false
  g.root.visible=true;d.ring.add(g.root);g.motion.reset()
  return g
 })
 for(const s of cut.cast){
  s.head=0;s.outfit=-1;dress(s)
  s.dream.visible=true
  s.root.children[0].position.y=.951*scale
  s.root.children[1].visible=false
  s.actions.Run.setEffectiveWeight(0)
  s.actions.Idle.setEffectiveWeight(1)
 }
 for(const o of cut.effects){o.material.depthTest=true;o.renderOrder=1}
 return true
}
function endDream(){
 const d=dreamStage
 d.ring.visible=false;cut.enemyShade.visible=true
 for(const g of d.soldiers)d.ring.remove(g.root)
 d.soldiers=[];cut.targets=[]
 cut.cast.forEach((s,i)=>{
  s.breath.restore()
  s.sk.bones.forEach((b,j)=>b.quaternion.copy(s.rest[j]))
  s.dream.visible=false
  s.root.children[1].visible=true
  const look=i?squad[i-1]:active
  s.head=look.head;s.outfit=look.outfit;dress(s)
  for(const m of s.mats)m.opacity=1
 })
 cut.effects.forEach((o,i)=>{
  o.material.map=i%3===0?stamps.heart:i%3===1?stamps.star:stamps.mist
  o.material.color.set(0xffffff);o.renderOrder=0;o.scale.setScalar(0)
 })
 cut.glow.intensity=0
}
// Both axes are evaluated in elbow space. Keep palm roll while gradually
// limiting the angle between the forearm and the middle metacarpal.
function relaxDreamWrist({rig,wristBind},side){
 const hand=rig['Hand'+side],forearm=hand.position.clone().normalize()
 const palm=rig['Middle1'+side].position.clone().normalize().applyQuaternion(hand.quaternion)
 const bend=palm.angleTo(forearm)
 if(bend>.28){
  const limit=.28+.21*Math.tanh((bend-.28)/.21)
  const axis=palm.cross(forearm).normalize()
  hand.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(axis,bend-limit))
 }
 // Share axial roll with the forearm so skin weights at the wrist do not
 // collapse when the palms turn towards the face during the exhale.
 const delta=hand.quaternion.clone().multiply(wristBind[side])
 const along=new V(delta.x,delta.y,delta.z).dot(forearm)
 const roll=2*Math.atan2(along*Math.sign(delta.w),Math.abs(delta.w))
 const turn=new T.Quaternion().setFromAxisAngle(forearm,.54*roll)
 hand.parent.quaternion.multiply(turn)
 hand.quaternion.premultiply(turn.invert())
}
// A mirrored fan gesture. Solve hands relative to the face before rotating
// each dancer into the circle. The final exhale uses the normal breath pose.
function danceDream(s,i,t,solo){
 const {root,rig,tools:{arm,turn,pos}}=s
 const d=dreamStage,a=Math.PI+i*2*Math.PI/5
 const arrival=dreamArrival(i)
 const appear=sweep(t,arrival,arrival+.35)*(1-sweep(t,dreamEnd-.61,dreamEnd-.13))
 root.visible=appear>0&&(!solo||i===0)
 if(!root.visible)return
 const sway=Math.sin(3.2*t)*.045
 const flourish=sweep(t,3.85,4.92),open=sweep(t,dreamWide+.06,dreamClose-.29)
 const amount=sweep(t,3.54,4.43)*(1-sweep(t,dreamClose-.22,dreamExhale-.08))
 const side=i%2?-1:1
 const y=.05*Math.sin(2.9*t)+.12+.26*(1-appear)
 const r=d.radius+.4*(1-appear)-.19*sweep(t,dreamExhale-.09,dreamVolley)
 root.position.set(Math.sin(a)*r,y,Math.cos(a)*r)
 root.rotation.y=0
 s.breath.restore()
 s.sk.bones.forEach((b,j)=>b.quaternion.copy(s.rest[j]))
 s.actions.Idle.time=t%s.actions.Idle.getClip().duration
 s.anim.update(0)
 s.sk.bones.forEach((b,j)=>s.rest[j].copy(b.quaternion))
 if(amount>0){
  turn(rig.Spine,-.09+sway,side*(.38-.22*open),side*(.2+sway))
  turn(rig.Head,.06-sway,-side*.31,-side*(.38+sway))
  turn(rig.ThighL,-.15,.09,.07)
  turn(rig.ShinL,.38,0,0)
  turn(rig.FootL,.24,0,0)
  const high=side>0?'L':'R',low=side>0?'R':'L'
  arm(high,pos(rig.Head).add(new V(side*(.43-.21*flourish),-.04+.25*flourish+sway*.52,.055)),
   new V(side,.78,-.12),new V(-side*(.28+.54*flourish),.95-.37*flourish,.08),new V(0,.1,1))
  arm(low,pos(rig.Head).add(new V(-side*(.084+.37*open),-.12-.062*open,.195+.076*open)),
   new V(-side,-1,.06),new V(side*(.76-1.6*open),.36,.15+.75*open),new V(0,.96,-.3))
  s.sk.bones.forEach((b,j)=>b.quaternion.slerp(s.rest[j],1-amount))
 }
 if(t>dreamClose&&t<dreamImpact+.89){
  const breath=.5*sweep(t,dreamClose,dreamExhale)+.55*sweep(t,dreamImpact+.1,dreamImpact+.89)
  s.breath.play(3,breath)
 }
 relaxDreamWrist(s,'L');relaxDreamWrist(s,'R')
 root.rotation.y=a+Math.PI+side*.9*(1-sweep(t,arrival,arrival+.64))
 for(const m of s.mats)m.opacity=appear
 s.dream.material.opacity=appear
 rig.Head.getWorldPosition(s.mouth)
 s.mouth.y+=.04;s.mouth.x-=Math.sin(a)*.16;s.mouth.z-=Math.cos(a)*.16
}
function animateCaptives(t,dt,solo){
 dreamStage.soldiers.forEach((g,i)=>{
  g.root.visible=!solo&&(t>=1.35||!i||g.pos.z<.21)
  if(!g.root.visible)return
  const dazed=sweep(t,dreamPose+.35,dreamWide)
  const recoil=!cut.targets[i].hp?sweep(t,dreamImpact,dreamImpact+.68):0
  g.pos.copy(g.anchor).multiplyScalar(1+.25*recoil)
  // Stagger and look around in confusion, then fall away from the centre.
  g.root.rotation.y=g.facing+(1-dazed)*(.83*Math.sin(t*5.1+i)+.24*Math.sin(t*9+i))+.29*recoil
  if(t<dreamImpact){
   g.state=t>=dreamPose+.88?'charm':'patrol'
   g.charm=g.state==='charm'?6:0
  }else{
   if(!g.hit){g.motion.impact();g.hit=true}
   const victim=cut.targets[i]
   g.state=!victim.hp?'down':victim.charm?'charm':'patrol'
   g.charm=victim.charm
   g.deadTime=g.state==='down'?t-dreamImpact:0
  }
  g.motion.tick(dt,0,0)
  g.helmet.rotateY((1-dazed)*.59*Math.sin(6*t+.8+i))
 })
}
function dreamLight(t){
 const d=dreamStage,impact=dreamImpact
 const burst=sweep(t,impact,impact+1.34)
 d.wave.scale.setScalar(.02+burst*d.radius*1.5)
 d.wave.material.opacity=.88*Math.sin(Math.PI*burst)
 cut.effects.forEach((o,i)=>{
  const m=o.material,s=cut.cast[i%5],j=Math.floor(i/5)
  const a=j*2.39996+i%5
  let opacity=0,size=0
  m.color.set(0xffffff)
  if(t<dreamPose){
   const arrival=dreamArrival(i%5)
   const u=sweep(t,arrival,arrival+.72),r=.23+.47*u
   o.position.copy(s.root.position)
   o.position.x+=r*Math.cos(a+u);o.position.z+=r*Math.sin(a+u)
   o.position.y+=.15+(j%7)*.21+u*.42
   m.map=j%3?stamps.mist:stamps.star
   m.color.set(j%3?0xff8bbc:0xffefbb)
   size=j%3?.84:.24;opacity=Math.sin(Math.PI*u)*.87
  }else if(t<dreamExhale){
   const u=(t*.56+j*.233)%1
   o.position.copy(s.root.position)
   const r=.56+.19*Math.sin(a+u*3)
   o.position.x+=r*Math.sin(a+u);o.position.z+=r*Math.cos(a+u)
   o.position.y+=.26+u*1.8
   m.map=j%4===0?stamps.heart:stamps.star
   size=j%4===0?.16:.08;opacity=(s.root.visible?1:0)*Math.sin(u*Math.PI)*(1-sweep(t,dreamClose-.25,dreamClose+.12))
  }else if(t<impact+.35){
   const u=clamp((t-dreamExhale-j*.081)/1.52,0,1),r=.032+u*.39
   o.position.copy(s.mouth).lerp(new V(0,1.04,0),u)
   const theta=i%5*2*Math.PI/5
   o.position.x+=Math.cos(theta)*r*Math.sin(a+u*4)
   o.position.z-=Math.sin(theta)*r*Math.sin(a+u*4)
   o.position.y+=r*Math.cos(a+u*4)
   const heart=j%5===3
   m.map=heart?stamps.heart:stamps.mist
   m.color.set(heart?0xffffff:j%2?0xffbce3:0xff569f)
   size=heart?.09+u*.18:.24+u*1.34
   opacity=(s.root.visible?1:0)*sweep(u,0,.065)*(1-sweep(t,impact,impact+.35))*(heart?1:.86)
  }else{
   const u=sweep(t,impact+.35,dreamEnd-.21),r=(.5+.5*Math.sin(i*8.2))*d.radius*(.62+u)
   o.position.set(r*Math.cos(i*2.4),.29+u*(1.22+.24*(i%7)),r*Math.sin(i*2.4))
   m.map=j%2?stamps.heart:stamps.star
   size=j%2?.21:.14;opacity=Math.sin(Math.PI*u)
  }
  m.rotation=.36*Math.sin(a+t*3)
  sizeParticle(o,size,opacity)
 })
}
function showDream(t,dt){
 const {stage,lens}=cut,d=dreamStage,r=d.radius
 const solo=t>=dreamPose&&t<dreamWide||t>=dreamClose&&t<dreamVolley
 const flash=(c,w)=>Math.exp(-(((t-c)/w)**2))
 cut.gate(t)
 cut.mark.style.opacity=sweep(t,0,.29)*(1-sweep(t,1.19,1.57))
 cut.flare.style.opacity=Math.min(1,.47*flash(1.35,.115)+.25*flash(dreamPose,.08)+.27*flash(dreamWide,.12)+.8*flash(dreamImpact,.15)+sweep(t,dreamEnd-.4,dreamEnd))
 cut.glow.position.set(0,2,solo?-r+1.35:0)
 cut.glow.intensity=.36+flash(1.53,.4)*1.5+flash(dreamImpact,.31)*4
 function shot(f,x,y,z,tx,ty,tz,roll=0){
  lens.aspect=cam.aspect
  lens.fov=f*clamp(1.56/cam.aspect,1,1.55)
  lens.position.set(x,y,z);lens.lookAt(tx,ty,tz);lens.rotateZ(roll);lens.updateProjectionMatrix()
 }
 function wide(angle,elevation,distance,look){
  shot(46,Math.sin(angle)*distance*r,elevation*r+1,Math.cos(angle)*distance*r,0,look,0)
 }
 if(t<1.35){
  const u=sweep(t,0,1.35)
  shot(38,.84-u*1.18,1.28+.57*u,2.55-u*.62,0,1.32,0,.07-.1*u)
 }else if(t<dreamPose){
  const u=sweep(t,1.35,dreamPose)
  wide(-.34+u*.55,3.34-.72*u,1.02+.78*u,.95)
 }else if(t<dreamWide){
  const u=sweep(t,dreamPose,dreamWide)
  shot(38,-.65+1.19*u,1.38+.38*u,-r+3.78-1.2*u,0,1.09+.3*u,-r,-.05+.08*u)
 }else if(t<dreamClose){
  const u=sweep(t,dreamWide,dreamClose)
  wide(.38-u*.6,1.18+.63*u,2.55,.94)
 }else if(t<dreamVolley){
  const u=sweep(t,dreamClose,dreamVolley)
  const focus=1.56+.145*(1-sweep(t,dreamClose+.22,dreamExhale-.08))
  shot(29,.54+.36*u,1.66-.04*u,-r+1.46+.07*u,0,focus,-r+.2+.24*u,.018-.034*u)
 }else if(t<dreamImpact+.4){
  const u=sweep(t,dreamVolley,dreamImpact+.4)
  wide(-.3+.75*u,2.03+u*1.07,2.18-1.19*u,.94)
 }else{
  const u=sweep(t,dreamImpact+.4,dreamEnd)
  wide(.17-.48*u,1.76+.57*u,1.84+.45*u,.71)
 }
 cut.cast.forEach((s,i)=>danceDream(s,i,t,solo))
 animateCaptives(t,dt,solo)
 dreamLight(t)
 renderer.render(stage,lens)
}

function lipstickStamp(){
 const c=document.createElement('canvas')
 c.width=384;c.height=256
 const g=c.getContext('2d')
 const upper=new Path2D('M25 122 C77 111 100 43 147 43 C169 42 178 59 192 59 C211 59 219 41 242 45 C284 51 309 108 359 119 C313 134 262 106 223 119 C200 126 188 129 164 120 C118 103 75 139 25 122 Z')
 const lower=new Path2D('M30 133 C88 151 129 117 160 133 Q191 147 224 133 C260 117 305 148 354 130 C311 155 290 211 199 214 C115 218 88 170 30 133 Z')
 const color=g.createLinearGradient(0,42,0,214)
 color.addColorStop(0,'#ff5274');color.addColorStop(.45,'#c40a48')
 color.addColorStop(.62,'#ff385f');color.addColorStop(1,'#d50048')
 g.lineJoin='round';g.strokeStyle='#fff3ed';g.lineWidth=7
 g.shadowColor='#ff2879';g.shadowBlur=20
 for(const lip of [upper,lower])g.stroke(lip)
 g.shadowBlur=0;g.fillStyle=color
 for(const lip of [upper,lower])g.fill(lip)
 // Lipstick ridges taper into the inner edge of each impression.
 g.save()
 const mask=new Path2D(upper);mask.addPath(lower);g.clip(mask)
 g.fillStyle='#ffd4d868'
 for(let i=0;i<35;i++){
  const x=61+i*7.8+Math.sin(12*i)*2
  const y=129+6*Math.cos(i*.38)
  for(const s of [-1,1]){
   const len=14+22*(.5+.5*Math.sin(i*8+s))
   g.beginPath();g.moveTo(x-2,y);g.lineTo(x+(x-192)*.067,y+s*len);g.lineTo(x+2,y);g.fill()
  }
 }
 g.restore()
 g.fillStyle='#ffb7bd'
 g.fill(new Path2D('M96 89 Q136 44 163 65 Q144 61 96 89 M114 165 Q150 185 185 184 Q149 200 114 165'))
 g.fillStyle='#fff6fa';g.beginPath();g.ellipse(142,65,10,4,-.35,0,Math.PI*2);g.fill()
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 return tex
}
async function loadBoundSoldiers(){
 await Promise.all(Object.keys(soldierLabels).map(async kind=>{
  const bytes=(await modelData(kind==='rifle'?'bound':kind+'Bound'))
  const model=(await new GLTFLoader().parseAsync(bytes.buffer,'')).scene
  model.name=kind;cut.enemy.add(model)
 }))
}
async function initSpecial(){
 cut.enemy=new T.Group()
 const stage=cut.stage
 cut.lips=lipstickStamp()
 cut.gate=moonGate(stage)
 const light=(x,y,z,c,power)=>{
  const l=new T.DirectionalLight(c,power)
  l.position.set(x,y,z);stage.add(l)
 }
 stage.add(cut.enemy,new T.HemisphereLight(0xffeeff,0xa985c8,1.58))
 light(-4,6,3,0xffdfd7,1.52);light(3,4,-5,0xffaacb,2.35)
 cut.glow=new T.PointLight(0xff549f,0,4);stage.add(cut.glow)
 const shade=shadow.clone()
 shade.position.y=.018;stage.add(shade);cut.enemyShade=shade
 for(let i=0;i<5;i++){
  const s={}
  createDouble(s,i)
  stage.add(s.root)
  s.rig=Object.fromEntries(s.sk.bones.map(b=>[b.name,b]))
  s.tools=poseTools(s.rig)
  s.rest=s.sk.bones.map(b=>b.quaternion.clone())
  s.ring.visible=false
  cut.cast.push(s)
 }
 for(let i=0;i<96;i++){
  const m=new T.SpriteMaterial({map:i%3===0?stamps.heart:i%3===1?stamps.star:stamps.mist,transparent:true,depthWrite:false,fog:false})
  const spr=new T.Sprite(m);stage.add(spr);cut.effects.push(spr)
 }
 cut.mark=document.querySelector('#cinema .mark')
 cut.flare=document.querySelector('#cinema .flare')
 await initDream()
}
function startSpecial(k=4){
 keys.KeyJ=keys.KeyE=false;queued=false
 if(cut.active||cooldown[k])return
 if(cast||jumpTime>=0){notifyClone('動作が終わってから発動してください');return}
 if(!guards.some(g=>g.hp)){notifyClone('兵士はダウン中です');return}
 const cost=tuning['castCost'+k]
 if(!canSpendPower(cost))return
 if(k===5){
  if(!prepareDream())return
 }else if(!prepareSeal())return
 usePower(cost)
 cut.k=k
 cut.mark.firstElementChild.textContent=k===5?'妖狐奥義　'+cut.targets.length+'人':'妖狐奥義'
 cut.mark.lastChild.textContent=k===5?'夢霞':'花封じ'
 for(const fx of bursts)recycle(fx)
 bursts.length=0
 // The cutscene pauses the world. Key releases still arrive via onkeyup.
 cut.active=true;cut.t=0;cut.strike={k,hit:false,mpMultiplier:outfitMp(active)}
 spellAudio(true)
 document.body.classList.add('inCut')
}
function prepareSeal(){
 const range=tuning.sealRange
 cut.target=exposedGuard(heroPoint(1.45),range)
 if(!cut.target){
  const near=guards.some(g=>g.hp&&g.pos.distanceToSquared(p)<=range*range)
  notifyClone(near?'兵士との間に障害物があります':'花封じ　射程外（'+range+'m以内）')
  return
 }
 for(const model of cut.enemy.children)model.visible=model.name===(cut.target.cutKind||cut.target.kind)
 // The lead is the player. Cast all four saved slots, including inactive ones.
 cut.cast.forEach((s,i)=>{
  const look=i===0?active:squad[i-1]
  s.head=look.head;s.outfit=look.outfit;dress(s)
 })
 return true
}
function resolveSpecial(){
 if(cut.strike.hit)return
 if(cut.k===4){cut.target.damage(cut.strike);return}
 // Each soldier consumes its own hit flag. Skipping after impact is a no-op.
 for(const g of cut.targets)g.damage({...cut.strike})
 cut.strike.hit=true
}
function finishSpecial(skipped){
 if(!cut.active)return
 spellAudio(false)
 if(blueStory.mode==='seal')return completeBlueSeal(skipped)
 if(cut.k===6){
  if(skipped)for(const [,cue] of takeCues)clipsFX[cue].pause()
  const civilian=cut.civilian
  cut.civilian=null;cut.active=false
  document.body.classList.remove('inCut')
  // Return the borrowed stage rig and particle materials before any other cut.
  const guest=cut.cast[1]
  guest.root.visible=false
  guest.sk.bones.forEach((b,i)=>b.quaternion.copy(guest.rest[i]))
  guest.root.children[1].visible=true
  for(const m of guest.mats)m.opacity=1
  guest.head=squad[0].head;guest.outfit=squad[0].outfit;dress(guest)
  cut.enemyShade.visible=true
  for(const [i,o] of cut.effects.entries()){
   o.material.map=[stamps.heart,stamps.star,stamps.mist][i%3]
   o.material.color.set(0xffffff);o.material.depthTest=true;o.renderOrder=0;o.visible=false
  }
  cut.glow.intensity=0
  if(parkFinale.active)return questionAtPark()
  if(ward.active&&ward.mode==='take')return witnessTheft()
  if(risa.mode==='take')return finishRisa()
  completeTake(civilian)
  renderDistrict()
  last=start=performance.now();count=0
  return
 }
 resolveSpecial()
 const dream=cut.k===5
 if(skipped){
  for(const [,cue] of dream?dreamCues:specialCues)clipsFX[cue].pause()
 }
 const name=dream?'夢霞　'+cut.targets.length+'人':'花封じ'
 if(dream)endDream()
 else cut.target.hitTime=0
 cut.active=false;cooldown[cut.k]=intervals[cut.k];updateBar()
 document.body.classList.remove('inCut')
 tickGuard(0)
 renderDistrict()
 const [hp,mp]=attackPower(cut.strike)
 notifyClone(name+'　 HP −'+hp+'　 MP −'+mp)
 last=start=performance.now();count=0
}
byId('skipCut').onclick=()=>finishSpecial(true)
function specialInput(e){
 if(e.ctrlKey||e.altKey||e.metaKey)return
 e.preventDefault()
 const code=logicalKey(e.code)
 if(['KeyW','KeyA','KeyS','KeyD','ShiftLeft','KeyC'].includes(code))keys[code]=true
 if(!e.repeat&&(e.code==='Escape'||e.code==='Enter'||e.code==='NumpadEnter'))finishSpecial(true)
}
const specialCues=[
 [1.23,'bloom0'],[1.37,'bloom1'],[1.51,'bloom2'],[1.65,'bloom3'],
 [2.95,'step2'],[3.26,'step3'],[3.88,'grip'],[4.06,'grip2'],[4.59,'step2'],[4.91,'step3'],
 [5.45,'embrace'],[5.63,'embrace2'],
 [6.28,'step2'],[6.68,'step3'],[7.13,'embrace'],[8.69,'sealKiss'],
 [9.29,'pon'],[9.33,'vanish']
]
function advanceSpecial(dt){
 const from=cut.t,t=cut.t+=dt
 if(cut.k===6){
  for(const [at,cue] of takeCues)if(from<at&&t>=at)playCue(cue)
  if(t>=5.76)return finishSpecial(false)
  return showTakeCut(t)
 }
 const dream=cut.k===5
 for(const [at,cue] of dream?dreamCues:specialCues)if(from<at&&t>=at)playCue(cue)
 if(t>=(dream?dreamImpact:8.88))resolveSpecial()
 if(t>=(dream?dreamEnd:10.65))return finishSpecial(false)
 if(dream)showDream(t,dt)
 else showSpecial(t)
}
// A two-person variation of the seal. Nothing is summoned in the live world.
const takeCues=[[1.32,'step2'],[2.06,'step3'],[2.88,'embrace'],[4.09,'sealKiss'],[4.67,'pon']]
function startTakeCut(c){
 if(cut.active||!c?.look)return false
 keys={};queued=false
 cut.active=true;cut.k=6;cut.t=0;cut.civilian=c
 cut.enemy.visible=cut.enemyShade.visible=false
 cut.cast.forEach((s,i)=>{
  s.root.visible=i<2
  if(i>=2)return
  for(const part of ['head','outfit'])s[part]=i?parts[part].findIndex(o=>o.id===c.look[part]):active[part]
  dress(s)
 })
 cut.mark.firstElementChild.textContent='妖狐の術'
 cut.mark.lastChild.textContent='姿奪い'
 if(!parkFinale.active&&risa.mode!=='take')spellAudio(true)
 document.body.classList.add('inCut')
 showTakeCut(0)
 return true
}
function showTakeCut(t){
 const {stage,lens,cast:[hero,guest]}=cut
 cut.gate(t)
 const approach=sweep(t,1.2,2.6),lean=sweep(t,3.04,4.2),fade=sweep(t,4.68,4.97)
 // Jump past the formation shots and reuse the lead's approach and embrace.
 const poseTime=t<1.2?t:Math.min(t+4.6,10.65)
 specialPose(hero,0,poseTime)
 hero.root.children[0].position.y=.951*scale
 hero.root.position.z-=.078*lean*(1-fade)
 // Idle with a small turn toward the approaching protagonist.
 specialPose(guest,0,5.35+t*.06)
 guest.root.position.set(0,0,0)
 guest.root.rotation.y=-.42*(1-approach)
 guest.tools.turn(guest.rig.Head,.08*lean,.19*(1-approach),-.14*lean)
 guest.root.visible=fade<1
 guest.root.children[1].visible=fade<.5
 for(const m of guest.mats)m.opacity=1-fade
 cut.mark.style.opacity=sweep(t,0,.24)*(1-sweep(t,.92,1.25))
 cut.flare.style.opacity=.36*Math.exp(-(((t-1.2)/.077)**2))+.64*Math.exp(-(((t-4.69)/.12)**2))+sweep(t,5.41,5.76)
 cut.glow.position.set(0,1.48,.2)
 cut.glow.intensity=1.32*Math.sin(Math.PI*sweep(t,3.93,5.32))
 lens.aspect=cam.aspect
 lens.fov=(t<1.2?30:t<2.98?39:t<4.67?32:43)*Math.max(1,Math.min(1.55,1.56/lens.aspect))
 if(t<1.2){
  lens.position.set(.43-.32*t,1.56,1.38+.46*t);lens.lookAt(.1,1.456,3.35)
 }else if(t<2.98){
  lens.position.set(4.25-2*approach,1.54+.4*approach,2.5-.9*approach)
  lens.lookAt(0,1.02+.24*approach,1.6-1.42*approach)
 }else if(t<4.67){
  lens.position.set(1.38-.42*lean,1.57,.36-.1*lean);lens.lookAt(0,1.48,.17)
 }else{
  const u=sweep(t,4.67,5.76)
  lens.position.set(2.58-.76*u,1.54+.5*u,-1.29-1.4*u);lens.lookAt(0,1.05,.38)
 }
 lens.updateProjectionMatrix()
 specialLight(poseTime)
 if(t<1.2)for(const o of cut.effects)o.visible=false
 if(t>=2.98&&t<4.67)cut.effects[0].position.y-=.09
 if(t>=4.67){
  // Pink full-body mist and glints expand from the civilian's silhouette.
  for(const [i,o] of cut.effects.entries()){
   const a=i*2.4,u=sweep(t,4.67+.008*(i%9),5.29+.024*(i%9))
   const r=(.13+.31*(i%8)/8)*(.42+1.12*u),spark=i%4===3
   o.material.depthTest=true;o.renderOrder=spark?21:20
   o.material.map=spark?stamps.star:stamps.mist
   o.material.color.set([0xff68b4,0xffb1d8,0xff89ca,0xfff4fa][i%4])
   o.position.set(Math.cos(a)*r,.08+(i%13)*.127+.39*u,Math.sin(a)*r)
   sizeParticle(o,spark?.125:.52+.26*u,sweep(u,0,.08)*(1-u*u))
  }
 }
 renderer.render(stage,lens)
}
// The cast faces -Z. Aim the local Y of each phalanx along the seal,
// then blend back to the open hand before the doubles appear.
function flowerSeal(rig,side,j,release){
 const q=new T.Quaternion(),rest=new T.Quaternion(),axis=new V(),up=new V(0,1,0)
 function curl(finger,angles,inset=0){
  for(let k=0;k<3;k++){
   const b=rig[finger+(k+1)+side],angle=angles[k]
   if(j>0)axis.set(inset,Math.cos(angle),Math.sin(angle))
   else axis.set(Math.cos(angle),0,Math.sin(angle))
   axis.normalize()
   axis.applyQuaternion(b.getWorldQuaternion(q).invert())
   b.quaternion.multiply(q.setFromUnitVectors(up,axis).slerp(rest,release))
  }
 }
 if(j>0){
  curl('Index',[0,.03,.05],-.05)
  curl('Middle',[0,.06,.12],.035)
  curl('Ring',[1.15,2.34,3.14])
  curl('Little',[1.17,2.35,3.16])
 }else{
  curl('Index',[.52,1.43,2.03])
  curl('Middle',[.49,1.42,2.04])
  curl('Ring',[.56,1.5,2.1])
  curl('Little',[.64,1.55,2.14])
 }
}
function specialPose(s,i,t){
 const {root,rig,tools:{arm,turn,pos},actions}=s
 const side=i%2?-1:1,hero=i===0,pin=i===1||i===2
 const spawn=hero?0:1.23+(i-1)*.14
 const enter=hero?5.82:pin?2.78+(i-1)*.18:4.14+(i-3)*.18
 const arrive=hero?7.18:pin?3.88+(i-1)*.18:5.5+(i-3)*.18
 const progress=sweep(t,enter,arrive),grab=sweep(t,arrive-.32,arrive+.21)
 const kiss=sweep(t,7.64,8.8),blast=sweep(t,9.27,9.92)
 const emerge=hero?1:sweep(t,spawn,spawn+.31)
 root.visible=emerge>0&&(hero||t<9.95)&&!(t>=7.58&&t<9.27&&!hero)&&!(t>=2.8&&t<4.28&&!pin)
 if(!root.visible)return
 const initial=hero?0:side*(pin?.83:1.67)
 const finish=hero?.025:side*(pin?.63:.244)
 const z=hero?3.35:pin?3.46:3.63
 const sawa=blueStory.mode==='seal'||cut.target?.cutKind==='sawa'
 const endZ=hero?.425:pin?.338:-.322
 const curve=hero?0:pin?.39:1.15
 const px=T.MathUtils.lerp(initial,finish,progress)+side*curve*Math.sin(Math.PI*progress)
 const pz=T.MathUtils.lerp(z,endZ,progress)
 root.position.set(px,0,pz-(hero?(sawa?.056:.039)*kiss:0)+blast*(hero?.57:.23))
 root.rotation.y=Math.PI+side*(pin?.24*progress:hero?0:2.52*sweep(t,enter+.47,arrive))
 root.children[0].position.y=.951*scale+(hero?.067*kiss*(1-blast):0)
 const run=sweep(t,enter,enter+.2)*(1-sweep(t,arrive-.28,arrive))
 s.sk.bones.forEach((b,j)=>b.quaternion.copy(s.rest[j]))
 actions.Idle.time=(t+i*.31)%actions.Idle.getClip().duration
 actions.Idle.setEffectiveWeight(1-run)
 actions.Run.time=((progress*(hero?1.24:pin?1.48:2.05))%1)*actions.Run.getClip().duration
 actions.Run.setEffectiveWeight(run)
 s.anim.update(0)
 s.sk.bones.forEach((b,j)=>s.rest[j].copy(b.quaternion))
 const reveal=sweep(t,.04,.32)*(1-sweep(t,2.25,2.8))
 const amount=(hero?Math.max(reveal,grab):grab)*(1-blast)
 for(const m of s.mats)m.opacity=emerge*(hero?1:1-blast)
 if(amount<=0)return
 const sign=hero?1:side
 const floating=Math.sin(t*3.8+i*1.7)*.014
 if(hero&&reveal>0){
  const open=sweep(t,.91,1.45)
  turn(rig.Spine,.036,.18*(1-open),-.07)
  turn(rig.Head,-.04,-.18*(1-open),.12)
  for(const j of [-1,1]){
   const side=j===1?'R':'L'
   const grip=j>0?new V(.049,-.192,-.22):new V(-.08,-.128,-.257)
   const wrist=pos(rig.Head).add(grip.lerp(new V(j*.5,-.09,-.24),open))
   const spread=new V(.41*j,.84,-.2),outward=new V(-j,.25,0)
   const pole=new V(j,-1,0)
   if(open===1){arm(side,wrist,pole,spread,outward);continue}
   const reach=j>0?new V(-.62,1,0):new V(1,.16,-.07)
   const index=j>0?new V(1,0,.22):new V(0,1,.17)
   arm(side,wrist,pole,reach,index)
   flowerSeal(rig,side,j,sweep(t,.91,1.18))
   // Rotate the entire hand as one frame so the thumb cannot flip
   // when the fingers change from pointing across to pointing out.
   const {frame,rot,local}=s.tools,hand=rig['Hand'+side]
   const gripFrame=frame(reach,index)
   const release=gripFrame.clone().slerp(frame(spread,outward),open)
   local(hand,release.multiply(gripFrame.invert()).multiply(rot(hand)))
  }
 }else{
  const lean=hero?.09+.176*kiss:pin?.18:.215
  turn(rig.Spine,hero||pin?-lean:lean,0,-sign*(hero?.025:pin?.08:.12))
  turn(rig.Head,hero?.17+kiss*.33:pin?-.06:.03,hero?-.06*kiss:side*.12,sign*(hero?.15*kiss:.12)+floating)
  for(const j of [-1,1]){
   const hand=j===1?'R':'L'
   let wrist,pole,direction,index
   if(hero){
    wrist=new V(j*.249,1.414+.104*kiss+floating,.057)
    pole=new V(j,-1,.35);direction=new V(-j*.6,.015,-1);index=new V(j,.7,.2)
   }else if(pin){
    const inner=side!==j
    wrist=new V(side*(inner?.506:.712),inner?1.20:1.017,inner?.047:.145)
    if(sawa)wrist.set(side*(inner?.486:.648),inner?1.215:1.094,inner?.096:.165)
    pole=new V(j,-1,.22);direction=new V(-side*.29,-.25,-1);index=new V(j,.8,0)
   }else{
    // The pair behind the soldier encircle the torso, below the shoulders.
    const outside=side!==j
    wrist=outside?new V(side*.223,1.242+floating,.045):new V(-side*.157,1.262+floating,-.214)
    pole=new V(side,-.78,-.28);direction=new V(-side,.12,.41);index=new V(side*.14,1,0)
   }
   arm(hand,wrist,pole,direction,index)
  }
 }
 s.sk.bones.forEach((b,j)=>b.quaternion.slerp(s.rest[j],1-amount))
}
function showSpecial(t){
 const {stage,lens,enemy,cast:players}=cut
 cut.gate(t)
 const flash=(c,w)=>Math.exp(-(((t-c)/w)**2))
 const kiss=sweep(t,7.64,8.8),burst=sweep(t,9.27,10.16)
 enemy.visible=t>=2.8
 // A short opposing pull as each wrist is caught, then a forward stagger.
 const pull=flash(3.92,.13)-flash(4.13,.15)
 enemy.rotation.z=.052*pull+.023*(flash(5.42,.16)-flash(5.63,.16))
 enemy.rotation.y=.084*pull+.034*Math.sin(12*t)*flash(4.58,.57)
 enemy.rotation.x=.046*kiss-1.53*burst+.032*flash(4.27,.26)+.062*flash(5.72,.22)
 enemy.position.set(0,.23*burst,-.72*burst)
 for(let i=0;i<5;i++)specialPose(players[i],i,t)
 cut.mark.style.opacity=sweep(t,0,.38)*(1-sweep(t,1.25,1.73))
 cut.flare.style.opacity=Math.min(1,.58*flash(1.26,.1)+.42*flash(2.8,.09)+.28*flash(4.28,.075)+.87*flash(9.26,.125)+sweep(t,10.22,10.65))
 cut.glow.position.set(0,1.55,t<2.8?3:.32)
 cut.glow.intensity=flash(1.29,.43)*1.25+flash(8.97,.35)*1.0
 const aspect=cam.aspect
 lens.aspect=aspect
 function shot(f,x,y,z,tx,ty,tz,roll=0){
  lens.fov=f*Math.max(1,Math.min(1.55,1.56/aspect))
  lens.position.set(x,y,z);lens.lookAt(tx,ty,tz);lens.rotateZ(roll);lens.updateProjectionMatrix()
 }
 if(t<1.3){
  shot(30,.43-.32*t,1.56,1.38+.46*t,.10,1.456,3.35,-.065+.05*t)
 }else if(t<2.8){
  const a=sweep(t,1.3,2.8)
  shot(41,.64-.95*a,1.04+.27*a,-.25-.74*a,0,1.05,3.4)
 }else if(t<4.28){
  const a=sweep(t,2.8,4.28)
  shot(44,1.42-a*1.8,1.92-.42*a,5.53-3.12*a,0,1.1,1.48-1.42*a,.085*(1-a))
 }else if(t<6.17){
  const a=sweep(t,4.28,5.86)
  shot(39,-2.46+2.93*a,2.04+.39*a,-2.97+.92*a,0,1.21,-.1,-.05+.13*a)
 }else if(t<7.58){
  const a=sweep(t,6.17,7.58)
  shot(36,3.9-2.39*a,1.42+.79*a,2.47+.39*a,0,1.11,1.55-1.39*a,.05-.085*a)
 }else if(t<9.27){
  const a=sweep(t,7.58,8.92)
  shot(32,1.34-.42*a,1.69-.061*a,.36-.1*a,0,1.59,.191,.06-.12*a)
 }else{
  const a=sweep(t,9.27,10.6)
  shot(44,-.85-1.34*a,2.33+1.9*a,3.48+1.35*a,0,.94-.55*a,0,-.075+a*.09)
 }
 specialLight(t)
 renderer.render(stage,lens)
}
function specialLight(t){
 for(let i=0;i<cut.effects.length;i++){
  const o=cut.effects[i],a=i*2.39996,side=i%2?1:-1
  const print=i%3===0&&t>=8.65
  if(i%3===0)o.material.map=print?cut.lips:stamps.heart
  if(i===0){
   o.material.depthTest=!print
   o.renderOrder=print?8:0
  }
  let size=0,alpha=0
  if(t<2.8){
   const n=1+i%4,u=(t-1.23-(n-1)*.14)/.87
   const r=.24+.39*u
   o.position.set((n%2?-1:1)*(n<3?.83:1.67)+r*Math.cos(a),.16+(i%11)*.148+u*.48,3.4+.31*Math.sin(a))
   alpha=sweep(u,0,.12)*(1-sweep(u,.24,1));size=i%3===2?.79:.21
  }else if(t<8.65){
   const n=i%4,u=(t-[3.67,3.85,5.3,5.5][n])/.95
   const r=.13+u*.55
   o.position.set(side*(n<2?.62:.22)+r*Math.sin(a),1.13+r*Math.cos(a)+u*.46,n<2?.18:-.27)
   alpha=.78*sweep(u,0,.12)*(1-sweep(u,.16,.88));size=i%3===2?.26:.108
  }else{
   const u=sweep(t,8.76,10.29)
   const r=(.11+u*3.2)*(.24+.76*(i%9)/8)
   o.position.set(.18+Math.sin(i*17)*r,1.61+r*Math.sin(a),.18+r*Math.cos(a))
   alpha=sweep(t,8.88,9.14)*(1-sweep(t,9.65,10.34))
   size=(.024+.44*u)*(i%3===2?1.8:1)
   if(i===0){
    const pop=sweep(t,8.72,8.9)
    o.position.set(.235,1.573+.017*pop,.195)
    size=.145*pop+.032*Math.sin(pop*Math.PI)+.033*sweep(t,8.93,9.24)
    alpha=sweep(t,8.70,8.8)*(1-sweep(t,9.15,9.27))
   }else alpha*=sweep(t,9.08,9.32)
  }
  o.material.rotation=print?(i===0?.22+.1*(1-sweep(t,8.72,8.94)):.55*Math.sin(i+t*3)):.24*Math.sin(i+t*3)
  sizeParticle(o,size,alpha)
  if(print)o.scale.y=size*2/3
 }
}

// Scene transitions use a top-layer dialog, even when the outgoing chapter
// card or the title menu is hiding the rest of the interface.
let stageLoading=false,districtReady=false
const stageScreen=document.createElement('dialog')
stageScreen.id='stageLoading'
stageScreen.setAttribute('aria-labelledby','stageDestination')
stageScreen.innerHTML=`<style>
 #stageLoading{position:fixed;inset:0;box-sizing:border-box;width:100vw;height:100vh;max-width:none;max-height:none;border:0;padding:0;margin:0;background:radial-gradient(ellipse at 50% 80%,#442238,#171527 61%,#0a0c16);color:#fff2e5;place-content:center;text-align:center}
 #stageLoading::backdrop{background:#0a0c16}
 #stageLoading small{font:600 12px monospace;letter-spacing:.34em;color:#ffb597}
 #stageLoading h2{font:700 clamp(23px,4vw,42px) "Yu Mincho",serif;letter-spacing:.16em;margin:1.4em 0}
 #stageLoading progress{width:min(65vw,360px);margin:0 auto;height:5px;accent-color:#ffb597}
 #stageLoading button{margin:20px auto;padding:.8em 2em;border:none;background:#ffb597;color:#191522;cursor:pointer}
</style><small>狐影　 /　 LOADING</small><h2 id="stageDestination" role="status"></h2><progress aria-label="読み込み中"></progress>`
document.body.append(stageScreen)
stageScreen.oncancel=ev=>ev.preventDefault()
async function stageLoad(label,task){
 if(stageLoading)return
 stageLoading=true
 keys={};queued=false
 byId('stageDestination').textContent=label
 stageScreen.style.setProperty('visibility','visible','important')
 stageScreen.style.setProperty('display','grid','important')
 stageScreen.showModal()
 try{
  // Give the browser an opportunity to paint before CPU-heavy map generation.
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
  const earliest=performance.now()+460
  const result=await task()
  if(earliest>performance.now())await new Promise(resolve=>setTimeout(resolve,earliest-performance.now()))
  return result
 }catch(error){
  console.error(error)
  byId('stageDestination').textContent='読み込みに失敗しました'
  const retry=document.createElement('button')
  retry.textContent='再読み込み'
  retry.onclick=()=>location.reload()
  stageScreen.querySelector('progress').replaceWith(retry)
  retry.focus()
  await new Promise(()=>{})
 }finally{
  stageScreen.close()
  stageScreen.removeAttribute('style')
  stageLoading=false
  keys={};last=start=performance.now();count=0
 }
}

let atTitle=true
const intro=byId('intro')
async function loadStage(value,label){
 intro.querySelector('progress').value=value
 byId('loading').querySelector('span').textContent=label+'　'+value+'%'
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
}
function showTitle(){
 const hero=cut.cast[0]
 hero.head=active.head;hero.outfit=active.outfit;dress(hero)
 cut.enemy.visible=false
 for(const s of cut.cast)s.root.visible=s===hero
 for(const fx of cut.effects)fx.scale.setScalar(0)
 hero.sk.bones.forEach((b,i)=>b.quaternion.copy(hero.rest[i]))
 hero.root.children[0].position.y=.951*scale
 hero.actions.Run.setEffectiveWeight(0)
 for(const m of hero.mats)m.opacity=1
 cut.glow.intensity=0
 hero.root.rotation.y=-.28
 hero.actions.Idle.setEffectiveWeight(1)
 hero.actions.Idle.paused=false
 refreshContinue()
 intro.classList.add('loaded')
 if(!ready)requestAnimationFrame(frame)
 ready=true
}
function titleFrame(now){
 if(!atTitle)return
 const hero=cut.cast[0],lens=cut.lens
 const t=now*.001
 hero.actions.Idle.time=t%hero.actions.Idle.getClip().duration
 hero.anim.update(0)
 cut.gate(t)
 lens.aspect=cam.aspect
 lens.fov=34+Math.max(0,1.2-cam.aspect)*26
 lens.position.set(0,1.42,2.64)
 lens.lookAt(0,1.15,0)
 lens.updateProjectionMatrix()
 hero.root.position.set(.33*cam.aspect,0,0)
 renderer.render(cut.stage,lens)
 requestAnimationFrame(frame)
}
byId('frontPrefs').onclick=openPrefs
const resetPrompt=byId('newStory')
byId('launch').onclick=()=>{
 if(!checkpoint&&!collection.head.size&&!collection.outfit.size)return launchGame(true)
 resetPrompt.returnValue='no';resetPrompt.showModal()
}
resetPrompt.onclose=()=>{if(resetPrompt.returnValue==='yes')launchGame(true)}
byId('freePlay').onclick=()=>launchGame(false)
async function launchGame(story){
 if(stageLoading||!ready||!atTitle||prefs.open)return
 if(!story&&!checkpoint)return
 if(story)clearProgress()
 const visiting=risa.state==='visit'
 const point=wardFightTitle()?'combat':risa.state==='hospitalDone'?'ward':visiting?'inside':checkpoint
 await stageLoad(wardFightTitle()||(risa.state==='hospitalDone'?'第四話　／　病院の出口へ':visiting?'第四話　／　佐藤理沙の家':chapters[point]),async()=>{
  if(!soldierTemplates.rifle)await Promise.all([loadGuard(),loadBoundSoldiers()])
  if(point==='city'){await prepareCity(true);setCityNight(freeNight);warmDistrict()}
  atTitle=false;intro.hidden=true
  cut.cast[0].actions.Idle.paused=true
  if(point==='combat')await openWardFight(risa.state)
  if(point==='ward')await setupWard()
  if(point==='intro')startEpisode()
  if(point==='cell'||point==='lab'){
   openShrine();setupShrineGuards()
   for(const g of guards)g.root.visible=false
   if(point==='cell'){
    if(!labSet)await loadResearcher()
    episode.phase='title';enterCell()
   }else setupLab(true)
  }
  if(point==='gate'||point==='park')await setupPursuit(true)
  if(['home','inside','hearing'].includes(point))await setupHome(point==='home')
  if(visiting)setRisaRoom()
  if(point==='city')reset(true)
 })
 if(point==='city'&&risa.state==='complete'&&crossingChapters.includes(fifth.state))return enterCrossing(fifth.state)
 if(point==='city'&&risa.state==='complete'&&['complete','ivanFight'].includes(fifth.state))return enterFinalLab(fifth.state==='ivanFight')
 if(point==='city'&&risa.state==='complete'&&blueTitles[fifth.state])return enterFifth('fight',fifth.state)
 if(point==='city'&&risa.state==='complete'&&['lab','room','locked','fight'].includes(fifth.state))return enterFifth(fifth.state==='locked'?'fight':fifth.state)
 if(visiting)return risaConversation()
 if(point==='gate')gateDialogue()
 if(point==='park')await startParkFinale()
 if(point==='home')homeDialogue()
 if(point==='hearing')resetHearing()
}
function titleKey(e){
 if(resetPrompt.open)return
 if(e.repeat){e.preventDefault();return}
 const buttons=[byId('launch'),byId('freePlay'),byId('frontPrefs'),byId('frontLook')].filter(b=>!b.disabled)
 if(['ArrowUp','ArrowDown'].includes(e.code)){
  moveMenuFocus(e,buttons)
 }else if((e.code==='Enter'||e.code==='Space')&&!buttons.includes(document.activeElement)){
  e.preventDefault();buttons[0].click()
 }
}
const pausePanel=byId('pausePanel')
let pausedSince=0
function pauseGame(){
 keys={};queued=false;pausedSince=performance.now()
 for(const clip of Object.values(clipsFX))clip.pause()
 pausePanel.showModal()
}
function resumeGame(){
 pausePanel.close()
 keys={};last=start=performance.now();count=0
 for(const c of clouds)c.start+=last-pausedSince
}
function restartGame(toTitle){
 if(visit.room)leaveVisit()
 if(toTitle&&crossing.active)leaveCrossing()
 if(fifthFight.active&&toTitle)closeFifthFight()
 if(wardFight.active&&toTitle)closeWardFight()
 if(ward.active){
  if(!toTitle){pausePanel.close();resetWard();return}
  leaveWard()
 }
 if(home.active){
  if(!toTitle){pausePanel.close();if(hearing.mode)resetHearing();else positionHome();return}
  detachHome()
 }
 if(pursuit.active&&toTitle)endPursuit()
 if(episode.active&&toTitle)leaveEpisode()
 if(overScreen.open)overScreen.close()
 if(pausePanel.open)pausePanel.close()
 for(const clip of Object.values(clipsFX))clip.pause()
 cooldown.fill(0,4)
 reset(true)
 tickFX(performance.now()+2000)
 byId('toast').classList.remove('show')
 last=start=performance.now();count=0
 if(toTitle){
  restoreReplay()
  atTitle=true;intro.hidden=false;showTitle()
  byId(checkpoint?'freePlay':'launch').focus()
 }
}
function moveMenuFocus(e,buttons){
 if(!['ArrowDown','ArrowUp'].includes(e.code))return
 e.preventDefault()
 const i=buttons.indexOf(document.activeElement)
 buttons[(Math.max(0,i)+(e.code==='ArrowDown'?1:-1)+buttons.length)%buttons.length].focus()
}
byId('frontLook').onclick=()=>enterWardrobe(active)
byId('resumeGame').onclick=resumeGame
byId('pausePrefs').onclick=openPrefs
byId('pauseRetry').onclick=()=>restartGame(false)
byId('pauseTitle').onclick=byId('lostTitle').onclick=()=>restartGame(true)
pausePanel.oncancel=e=>{e.preventDefault();resumeGame()}

// A freestanding 30m courtyard, local +Z points from the sanctuary to the gate.
// All scenery is static. Batch by primitive rather than by tree, shrine or lantern.
function buildShrine(){
 const root=new T.Group(),boxes=[],batches=new Map(),tau=2*Math.PI
 root.name='山の社'
 let seed=31881
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pick=a=>a[Math.floor(r()*a.length)]
 const tint=(c,v)=>new T.Color(c).multiplyScalar(v)
 const canvas=n=>{const el=document.createElement('canvas');el.width=el.height=n;return el.getContext('2d')}
 const texture=g=>{const t=new T.CanvasTexture(g.canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
 const leaf=canvas(256)
 // A loose, hand-shaped silhouette with graduated leaf sizes and two-tone blades.
 for(let i=0;i<510;i++){
  const a=r()*tau,d=106*Math.pow(r(),.72),x=128+Math.cos(a)*d,y=128+Math.sin(a)*d*.82
  leaf.save();leaf.translate(x,y);leaf.rotate(a+r()*2-1)
  const size=6+r()*12
  leaf.beginPath();leaf.moveTo(-size,0);leaf.quadraticCurveTo(0,-.96*size,size,0);leaf.quadraticCurveTo(0,size*.92,-size,0)
  const v=Math.floor(135+r()*84+(208-y)*.2)
  leaf.fillStyle='rgb('+v+','+v+','+v+')';leaf.fill()
  leaf.beginPath();leaf.moveTo(-size,0);leaf.quadraticCurveTo(0,-size*.86,size,0)
  leaf.fillStyle='#fff3';leaf.fill();leaf.restore()
 }
 const leafMat=new T.MeshBasicMaterial({map:texture(leaf),side:T.DoubleSide,alphaTest:.42})
 const grain=canvas(256)
 grain.fillStyle='#eee9df';grain.fillRect(0,0,256,256)
 for(let i=0;i<2200;i++){
  grain.fillStyle=pick(['#51402e0d','#47351f12','#ffffff70'])
  grain.fillRect(r()*256,r()*256-40,.4+r()*2,r()*130)
 }
 const woodMat=new T.MeshLambertMaterial({map:texture(grain)})
 const lit=new T.MeshLambertMaterial(),glow=new T.MeshBasicMaterial()
 const cube=new T.BoxGeometry(),timber=cube.clone(),plane=new T.PlaneGeometry(),stone=new T.DodecahedronGeometry(1),tube=new T.CylinderGeometry(1,1,1,10),log=new T.CylinderGeometry(.6,1,1,8),post=new T.CylinderGeometry(.82,1,1,20),cap=new T.CylinderGeometry(.4,1,1,8),lamp=cube.clone()
 const obj=new T.Object3D(),upright=new V(0,1,0)
 function put(shape,x,y,z,w,h,d,col,rot){
  let rows=batches.get(shape)
  if(!rows)batches.set(shape,rows=[])
  obj.position.set(x,y,z);obj.scale.set(w,h,d)
  if(rot?.isQuaternion)obj.quaternion.copy(rot)
  else obj.rotation.set(...(rot||[0,0,0]))
  obj.updateMatrix()
  rows.push([obj.matrix.clone(),col])
 }
 const box=(...a)=>put(cube,...a),board=(...a)=>put(timber,...a)
 function rod(a,b,w,c,shape=tube){
  const v=new V().subVectors(b,a),len=v.length(),mid=a.clone().lerp(b,.5)
  put(shape,mid.x,mid.y,mid.z,w,len,w,c,new T.Quaternion().setFromUnitVectors(upright,v.normalize()))
 }
 function beam(a,b,w,h,c){
  const v=new V().subVectors(b,a),len=v.length(),mid=a.clone().lerp(b,.5)
  put(cube,mid.x,mid.y,mid.z,w,h,len+.012,c,new T.Quaternion().setFromUnitVectors(new V(0,0,1),v.normalize()))
 }
 const ground=canvas(1536)
 ground.scale(48,48);ground.translate(16,16)
 function shade(x,z,w,h,c,angle=0){
  ground.save();ground.translate(x,z);ground.rotate(angle);ground.scale(w,h)
  const grad=ground.createRadialGradient(0,0,0,0,0,1)
  grad.addColorStop(0,c);grad.addColorStop(1,c.slice(0,7)+'00')
  ground.fillStyle=grad;ground.fillRect(-1,-1,2,2);ground.restore()
 }
 function block(x,z,w,d,h){
  boxes.push(new T.Box3(new V(x-w/2,0,z-d/2),new V(x+w/2,h,z+d/2)))
  shade(x,z,w*.82+.35,d*.82+.35,'#161209c9')
  shade(x+.22*h,z-.18*h,w*.64+.39*h,d*.62+.22*h,'#2c2b258c',-.63)
 }
 ground.fillStyle='#748043';ground.fillRect(-16,-16,32,32)
 for(let i=0;i<1400;i++)shade(r()*32-16,r()*32-16,.5+r()*2,.5+r()*2,pick(['#7183358a','#37442a85','#9e9c407c','#92a645aa']))
 for(let i=0;i<350;i++){
  const a=r()*tau,d=13*Math.sqrt(r())
  shade(1+Math.cos(a)*d*.84,-1+Math.sin(a)*d,1+r()*2,1+r()*2,pick(['#c1af82c3','#b89e76aa','#d8c598ba']))
 }
 for(let i=0;i<30000;i++){
  const x=r()*32-16,z=r()*32-16
  ground.fillStyle=pick(['#ffeea849','#52463351','#fcf3d858','#302a1e49'])
  ground.fillRect(x,z,.022+r()*.095,.025+r()*.062)
 }
 // Each stone is recessed along two edges to suggest a shallow bevel.
 for(let i=-13;i<25;i++){
  const z=i*.63,x0=i%2?-.38:0
  for(let j=-3;j<=3;j++){
   const x=j*.77+x0
   if(Math.abs(x)>((z<0&&z>-7.9)?2.46:1.67))continue
   const pts=[[-.37,-.302],[.36,-.302],[.364,.303],[-.364,.303]]
   ground.beginPath()
   for(const [dx,dz] of pts)ground.lineTo(x+dx+r()*.034,z+dz+r()*.031)
   ground.closePath();ground.strokeStyle='#534f40';ground.lineWidth=.055;ground.stroke()
   ground.fillStyle=pick(['#bfb8a2','#b6ae97','#aea989','#c5c0ae','#aaa895','#c1bca7'])
   ground.fill();ground.strokeStyle='#e7dfbf';ground.lineWidth=.016;ground.stroke()
   for(let k=0;k<50;k++){
    ground.fillStyle=pick(['#746d5b30','#605b4e1c','#efe7d632'])
    ground.fillRect(x+r()*.66-.35,z+r()*.54-.28,r()*.105,.035)
   }
  }
 }
 for(let i=0;i<630;i++){
  const x=r()*34-17,z=r()*34-17
  if(Math.abs(x)<3&&z>-7&&r()<.68)continue
  for(let k=0;k<27;k++){
   ground.beginPath();ground.ellipse(x+r()*2.5-1.25,z+r()*2-1,r()*.35+.08,r()*.17+.06,r()*tau,0,tau)
   ground.fillStyle=pick(['#18263118','#19242716','#14252623','#ffffcd16'])
   ground.fill()
  }
 }
 const wood=0x72432a,dark=0x432820,cedar=0x925b37,brass=0xd3a450,red=0xc84725,black=0x2a2d2e,granite=0x89877a
 // Main hall, stone foundation, wraparound gallery and stairs.
 block(0,-11.05,7.5,5.65,5.2);block(0,-7.34,3.75,1.73,1.27)
 box(0,.165,-11.05,7.58,.33,5.68,granite)
 for(let i=-5;i<=5;i++)board(i*.66,.63,-10.99,.33,.62,5.13,wood)
 for(let i=0;i<25;i++)box(0,.946,-13.71+i*.221,7.5,.146,.213,tint(cedar,.67+.29*r()))
 box(0,2.35,-11.41,6.08,2.66,3.84,dark)
 for(let i=-12;i<=12;i++)board(i*.236,2.38,-9.455,.225,2.66,.088,tint(wood,.83+r()*.33))
 for(const s of [-1,1]){
  for(let i=0;i<16;i++)board(s*3.05,2.38,-13.22+i*.24,.09,2.7,.23,tint(wood,.78+r()*.29))
  for(const z of [-13.3,-11.4,-9.48,-8.64]){
   board(s*3.05,2.35,z,.25,3.12,.25,dark)
   box(s*3.05,3.62,z,.54,.23,.63,wood)
   box(s*3.05,3.81,z,.64,.15,.77,black)
   box(s*3.05,3.54,z,.34,.07,.36,brass)
  }
  for(const z of [-13.55,-11.9,-10.16,-8.39]){
   board(s*3.63,1.45,z,.14,.94,.14,wood)
   put(post,s*3.63,1.97,z,.105,.14,.105,black)
  }
  for(const y of [1.22,1.75]){
   box(s*3.63,y,-10.98,.134,.12,5.4,wood)
   box(s*2.69,y,-8.39,2,.12,.14,cedar)
  }
  board(s*1.82,1.46,-8.4,.18,.97,.18,wood)
  put(stone,s*1.82,2,-8.4,.117,.18,.117,brass)
  // Paneled doors, bronze hinges and lattice sidelights.
  const x=.62*s
  board(x,2.32,-9.34,1.19,2.5,.15,cedar)
  for(let j=-2;j<=2;j++)board(x+j*.214,2.3,-9.25,.206,2.35,.06,tint(cedar,1+r()*.22))
  for(const y of [1.2,1.68,3.06,3.47]){
   box(x,y,-9.2,1.2,.081,.08,wood)
   box(s*1.09,y,-9.15,.27,.103,.04,black)
  }
  board(1.37*s,2.33,-9.25,.21,2.65,.22,dark)
  box(2.22*s,2.65,-9.32,1.32,1.29,.09,0x1d1917)
  for(let j=0;j<9;j++)board((1.61+j*.15)*s,2.65,-9.25,.03,1.28,.064,cedar)
  for(let j=0;j<6;j++)box(2.22*s,2.1+j*.22,-9.22,1.32,.037,.066,wood)
  put(tube,s*.186,2.09,-9.092,.068,.12,.068,brass,[Math.PI/2,0,0])
 }
 for(let i=0;i<5;i++){
  box(0,.102+.196*i,-6.64-.32*i,3.64,.207,.36,i===0?granite:wood)
  box(0,.189+.196*i,-6.68-.32*i,3.7,.062,.394,i===0?0xa39f90:cedar)
 }
 box(0,3.69,-8.66,7.75,.37,.35,wood)
 box(0,3.93,-8.66,8.23,.139,.48,dark)
 // Curved tile roof and linked ribs, including a swept-up rake at both ends.
 const roof=(x,t,s)=>new V(x,6.86-3.75*t+1.09*t*t+.38*t*Math.pow(Math.abs(x)/4.52,4),-11.12+s*t*3.84)
 for(const s of [-1,1]){
  for(let i=-18;i<=18;i++){
   const x=i*.243
   for(let j=0;j<10;j++){
    const a=roof(x,j/10,s),b=roof(x,(j+1)/10,s)
    beam(a,b,.257,.155,tint(pick([0x505b59,0x626961,0x5e665e,0x748071]),.86+r()*.29))
    if(i%2===0)rod(a.clone().add(new V(0,.074,0)),b.clone().add(new V(0,.074,0)),.048,0x79827a)
    if(Math.abs(i)===18){
     a.y-=.16;b.y-=.16
     beam(a,b,.28,.35,wood)
     beam(a.clone().add(new V(.001,.17,0)),b.clone().add(new V(.001,.17,0)),.31,.07,brass)
    }
   }
   const v=roof(x,1,s)
   box(x,v.y-.1,v.z,.249,.254,.2,black)
   if(i%2===0)box(x,v.y-.258,v.z-s*.47,.135,.165,.93,cedar,[-s*-.25,0,0])
  }
  for(let k=0;k<12;k++){
   const t=k/12
   for(const sign of [-1,1])board(s*3.03,4.05+(1-t)*1.22,-11.12+sign*t*2.68,.18,2.5*(1-t)+.2,.237,wood)
  }
 }
 box(0,6.9,-11.12,9.24,.35,.4,black)
 box(0,7.07,-11.12,9.36,.1,.5,0x777962)
 for(const x of [-4.53,4.53])box(x,7.1,-11.12,.23,.59,.57,black)
 // Offering box, braided rope, folded paper streamers and bell.
 board(0,1.275,-8.58,1.61,.51,.55,0xa66a3c)
 for(const y of [1.08,1.51])box(0,y,-8.58,1.75,.09,.61,wood)
 for(let i=-5;i<=5;i++)box(i*.144,1.58,-8.58,.09,.08,.55,dark)
 function cord(x){return new V(x,3.056+.47*(x/3)**2,-8.399)}
 for(let i=0;i<96;i++){
  const x=i/16-3
  rod(cord(x),cord(x+.0625),.078,i%3?0xd7b176:0xb0874e)
 }
 for(const x of [-2.41,-1.55,-.74,.74,1.55,2.41]){
  const y=cord(x).y
  for(let i=0;i<4;i++)box(x+(i%2?.056:0),y-.127-i*.103,-8.37,.108,.175,.017,0xf7eed4,[0,0,i%2?.39:-.26])
 }
 rod(new V(0,3.1,-8.39),new V(0,1.65,-8.39),.047,0xe0b556)
 put(cap,0,2.85,-8.37,.173,.26,.173,brass)
 put(cap,0,1.85,-8.37,.105,.31,.105,0xba4134)
 // Torii, metal footings and four-sided cap.
 for(const s of [-1,1]){
  const x=s*2.65
  block(x,5,.53,.56,5.56)
  put(post,x,2.84,5,.29,5.68,.29,red,[0,0,s*.033])
  put(tube,x+s*.083,.37,5,.309,.74,.309,black)
  put(tube,x+s*.083,.09,5,.407,.18,.407,granite)
  put(tube,x+s*.083,.735,5,.32,.061,.32,0x947458)
  box(x-s*.09,5.46,5,.74,.23,.72,0x832e1a)
  for(let i=0;i<16;i++){
   const t=(i+.5)/16,curve=Math.pow(t,4)
   const x=s*t*4.04,y=5.8+.423*curve,rot=[0,0,s*.42*t**3]
   box(x,y,5,.29,.41,.69,red,rot)
   box(x,y+.246,5,.296,.173,.8,black,rot)
  }
 }
 box(0,4.66,5,7.21,.332,.31,red)
 box(0,5.16,5,.47,.83,.3,0x9a2d1f)
 for(const z of [4.795,5.205]){
  box(0,5.13,z,.605,.95,.086,brass)
  box(0,5.13,z,.526,.86,.09,black)
  for(let k=0;k<9;k++){
   const a=k*tau/9
   box(.132*Math.sin(a),5.13+.132*Math.cos(a),z,.046,.115,.104,brass,[0,0,-a])
  }
  put(tube,0,5.13,z,.07,.107,.07,brass,[Math.PI/2,0,0])
 }
 // Sculpted stone lanterns.
 function lantern(x,z){
  block(x,z,.64,.64,1.94)
  for(const [y,w,h] of [[.105,.89,.21],[.265,.7,.14],[1.11,.65,.164],[1.223,.73,.096],[1.716,.65,.101]])
   box(x,y,z,w,h,w,granite)
  put(post,x,.685,z,.22,.72,.22,0x76776b)
  put(lamp,x,1.467,z,.336,.384,.336,0xffdf98)
  for(const a of [-1,1])for(const b of [-1,1])board(x+.207*a,1.471,z+.207*b,.111,.436,.111,0x63685e)
  put(cap,x,1.862,z,.576,.24,.576,0x646c5b)
  put(stone,x,2.081,z,.133,.17,.133,granite)
 }
 for(const s of [-1,1])for(const z of [-4.55,2.72,10.45])lantern(s*5.61,z)
 // Ema prayer board
 block(6.84,-8,3.15,.7,2.48)
 for(const s of [-1,1]){
  board(6.84+s*1.34,1.12,-8,.153,2.26,.175,wood)
  box(6.84,2.3,-8+s*.26,3.53,.117,.654,black,[s*.39,0,0])
 }
 for(let i=0;i<6;i++)box(6.84,1.01+.2*i,-8,2.61,.193,.07,wood)
 for(let j=0;j<2;j++)for(let i=0;i<5;i++){
  const x=5.84+i*.5,y=.98+j*.597+r()*.14
  box(x,y,-7.921,.369,.243,.041,pick([0xe1b881,0xd1a76a,0xe1c48f]),[0,0,r()*.26-.13])
  rod(new V(x,y+.13,-7.91),new V(x,y+.299,-7.956),.012,red)
  for(let k=0;k<3;k++)box(x-.12+k*.073,y,-7.897,.014,.07+r()*.068,.01,0x76462f)
 }
 // Encircling mossy dry stone wall with trees and a second layer of distant woodland.
 for(const s of [-1,1])for(let axis=0;axis<2;axis++){
  const at=(u,v)=>axis?[u,s*v]:[s*v,u]
  for(let i=0;i<32;i++){
   const [x,z]=at(i-15.5,15.35+r()*.18)
   for(let j=0;j<2;j++)put(stone,x,.235+j*.49,z,.817,.52,.829,tint(pick(j?[0x676c4b,0x858f59,0x76804e]:[0x727163,0x888376,0x696a5d]),.76+.38*r()),[0,r()*tau,0])
   if(i%2===0){
    const [u,v]=at(i-15,15.98)
    put(stone,u,1.45,v,2,.92+r()*.65,2,0x496337)
   }
  }
  for(let i=0;i<17;i++){
   const [x,z]=at((i-8)*2.52+r()*1.5,18+r()*9)
   const y=7+r()*9
   put(log,x,y/2,z,.58,y,.58,0x534d37,[.1-r()*.2,0,.1-r()*.2])
   put(stone,x,y,z,4.6,3.7,4.3,pick([0x55754a,0x587a3f,0x3f6641]))
   put(stone,x,2.5,z,3.2,2.53,3.7,0x44703b)
  }
 }
 function tree(x,z,h,w){
  block(x,z,w*1.74,w*1.74,h)
  const bark=pick([0x584433,0x453927,0x5f4933])
  const b=new V(x,0,z),fork=new V(x+r()-.5,h*.51,z+r()-.5)
  rod(b,fork,w,bark,log)
  for(let k=0;k<7;k++){
   const a=k*tau/7
   rod(b.clone().setY(.9+r()),new V(x+Math.sin(a)*w*2.3,-.16,z+Math.cos(a)*w*2.3),w*.44,bark,log)
  }
  for(let i=0;i<4;i++){
   const a=(i+r()*.69)*tau/4,dx=Math.sin(a),dz=Math.cos(a)
   const elbow=fork.clone().add(new V(dx*(1.3+r()),r()*2+.7,dz*1.8))
   const crown=new V(x+dx*(2+r()*1.7),h-.3+r(),z+dz*(2+r()*1.7))
   rod(fork,elbow,w*.53,bark,log);rod(elbow,crown,w*.35,bark,log)
   const c=pick([0x739941,0x538440,0x637d39,0x82a04d])
   put(stone,crown.x,crown.y,crown.z,3.17,1.89,3.18,tint(c,.71))
   for(let j=0;j<18;j++){
    const k=tau*r(),q=crown.clone().add(new V(Math.sin(k)*2.63,r()*2.5-1.47,Math.cos(k)*2.63))
    if(j%6===0)rod(elbow,q,w*.16,bark,log)
    const u=tint(c,(q.y-crown.y+2)*.38+.53)
    put(plane,q.x,q.y,q.z,2.4+r()*1.2,2.6+r(),1,u,[-.23-r()*1.2,k,0])
   }
  }
  shade(x+1,z-1,4.2,3.4,'#10232080')
 }
 for(const s of [-1,1]){
  for(const z of [-10,-5,.5,6,11.6])tree(s*(10+r()*3.22),z,7+r()*3,.43+r()*.36)
  tree(s*7.66,1.35,8.94,.67)
  tree(s*8.34,13.24,7.73,.38)
 }
 // Ground tufts and mixed leafy understory, well clear of the approach.
 const blades=[],colors=[]
 for(let i=0;i<1380;i++){
  const x=r()*30-15,z=r()*30-15
  if((Math.abs(x)<6.7&&Math.abs(z)<14)||(z<-5&&Math.abs(x)<8))continue
  const h=.1+r()*.33
  const base=pick([0x30582b,0x435b29,0x446c3a]),tip=pick([0x93b54a,0x829849,0xb2bd4f])
  for(let j=0;j<7;j++){
   const a=r()*tau,u=Math.sin(a),v=Math.cos(a)
   blades.push(x-.055*v,0,z+.055*u,x+.055*v,0,z-.055*u,x+u*.293,h*(.5+r()*.85),z+v*.293)
   colors.push(...new T.Color(base).toArray(),...new T.Color(base).toArray(),...new T.Color(tip).toArray())
  }
  if(Math.abs(x)>13&&r()<.45){
   put(plane,x,.425,z,2,1.56,1,pick([0x93b748,0x537e37,0x728d43]),[0,r()*tau,0])
   put(plane,x,.49,z,2,1.74,1,0x729f47,[-1,r()*tau,0])
  }
 }
 // Keep a layered treeline behind the boundary and between distant trunks.
 for(let i=0;i<130;i++){
  const a=tau*i/130,d=16.1/Math.max(Math.abs(Math.sin(a)),Math.abs(Math.cos(a)))
  const x=d*Math.sin(a),z=d*Math.cos(a)
  put(plane,x,1.83+r()*.83,z,4.6,3.2,1,pick([0x648735,0x648340,0x9cbf51,0x487f39]),[-.22,a,0])
  put(plane,x*1.12,6+r()*3,z*1.12,6,6.2,1,pick([0x507230,0x75964a,0x7d9d4b]),[-.48,a,0])
 }
 const turf=new T.BufferGeometry()
 turf.setAttribute('position',new T.Float32BufferAttribute(blades,3))
 turf.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 root.add(new T.Mesh(turf,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})))
 const floor=new T.Mesh(new T.PlaneGeometry(32,32),new T.MeshLambertMaterial({map:texture(ground)}))
 floor.rotation.x=-Math.PI/2
 root.add(floor)
 for(const [shape,rows] of batches){
  const mat=shape===plane?leafMat:shape===timber||shape===log?woodMat:shape===lamp?glow:lit
  const mesh=new T.InstancedMesh(shape,mat,rows.length)
  const c=new T.Color()
  rows.forEach(([m,col],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c.set(col))})
  root.add(mesh)
 }
 return {root,boxes}
}

// The six shrine slots are independent of city patrol rosters, posts and waves.
const shrineTeam={id:0,members:[]}
const shrineAdvance=6.25
const shrineEntry=[
 [-1.8,9.2],[1.8,9.2],[-.57,10.6],[-4.4,11],[4.4,11],[.69,12.8]
].map(([x,z])=>new V(x,0,z))
const shrineReserve=[]
for(const z of [13.7,12.1,10.5,9])for(let x=-4.8;x<=4.81;x+=1.6)shrineReserve.push(new V(x,0,z))
function setupShrineGuards(){
 const team=shrineTeam.members
 if(!team.length)for(let i=0;i<shrineEntry.length;i++){
  const g=createSoldier(2000+i,copySoldier(soldierTemplates.rifle))
  g.team=shrineTeam
  team.push(g)
 }
 guards.splice(0,guards.length,...team)
 Object.assign(commandNet,{mode:'attack',heroKnown:true,time:0,reportUntil:0,
  waves:[],searchers:[],losses:[],incoming:[],waveCount:0,deployed:0,replacements:0})
 commandNet.last.copy(p)
 // Guarantee a mix, with the remaining three roles and all slots randomized.
 const kinds=Object.keys(soldierLabels)
 const roles=[...kinds]
 while(roles.length<team.length)roles.push(kinds[Math.floor(Math.random()*kinds.length)])
 for(const [i,g] of team.entries()){
  if(!g.root.parent)scene.add(g.root,g.trace,g.flashMesh)
  g.equip(roles.splice(Math.floor(Math.random()*roles.length),1)[0])
  const q=shrineEntry[i]
  g.fresh(q,Math.atan2(p.x-q.x,p.z-q.z))
  g.recognized=true
 }
}
function replaceShrineGuard(g){
 // Never land a soldier on a character or a solid prop, even at the gate.
 let best=null,score=-Infinity
 for(const q of shrineReserve){
  if(!passable(q,q)||p.distanceToSquared(q)<2.25||
    guards.some(other=>other.hp&&other.pos.distanceToSquared(q)<1.44)||
    squad.some(s=>s.live&&s.root.position.distanceToSquared(q)<1.44))continue
  const weight=Math.min(8,q.distanceTo(p))+q.z*.2+Math.random()
  if(weight>score){score=weight;best=q}
 }
 if(!best)return
 const kinds=Object.keys(soldierLabels)
 g.equip(kinds[Math.floor(Math.random()*kinds.length)])
 g.fresh(best,Math.atan2(p.x-best.x,p.z-best.z))
 commandNet.replacements++
}
function tickShrineGuards(dt){
 if(life.down)return
 commandNet.time+=dt
 commandNet.last.copy(p)
 for(const [i,g] of guards.entries()){
  if(life.down)break
  g.previous.copy(g.pos)
  g.flash-=dt;g.hitTime-=dt;g.seesHero=false
  if(!g.hp){
   g.deadTime+=dt
   if(g.deadTime>=guardRules.bodyTime){g.root.visible=false;g.state='absent'}
   if(g.deadTime>=guardRules.bodyTime+.45+i*.12)replaceShrineGuard(g)
   if(!g.hp)continue
  }
  if(g.charm){
   g.charm=Math.max(0,g.charm-dt)
   if(g.charm)continue
   g.mp=guardRules[g.kind+'MP'];g.stateTo('patrol')
  }
  // The squad already knows its objective. Draw fire with a visible decoy
  // as usual, but losing visual contact here never ends the encounter.
  g.recognized=true
  const sight=g.sight()
  g.seesHero=sight.visible
  const subject=g.subject=g.choose(sight)||actor
  const target=subjectPos(subject)
  if(!canSeeSubject(g.pos,subject)){
   g.reload=Math.max(0,g.reload-dt)
   if(g.state!=='chase'){g.focus=null;g.stateTo('chase')}
   approachReport(g,target,guardRules.chase,dt)
   continue
  }
  g.combat(subject,dt)
 }
 for(const g of guards)g.animate(dt)
 updateGuardPanel()
}

const openingLines=[
 ['妖狐','やっぱり、ここの木陰がいちばん涼しいなあ。','grove'],
 ['妖狐','ふぁ……。風が気持ちいい。今日はもう、ここで昼寝にしようかな。','rest'],
 ['妖狐','……あれ？　さっきまで、あんなに鳴いてた蝉が……。','listen'],
 ['隊長','目標を確認。鳥居の奥だ。回り込め！','raid'],
 ['妖狐','ちょっと、そこは土足で上がるところじゃないんだけど。','fox'],
 ['隊長','両手を上げろ。抵抗しなければ、手荒な真似はしない。','lead'],
 ['妖狐','六人がかりでお迎え？　悪いけど、あんたたちと行く気はないよ。','fox'],
 ['隊長','逃がすな！　生け捕りにしろ！','wide']
]
const closingLines=[
 ['兵士','……動きません。隊長、これ、まさか……。'],
 ['隊長','息はある。気を失っているだけだ。銃を下ろせ。'],
 ['兵士','司令部へ。対象を確保。これより研究所へ移送します。'],
 ['隊長','何なんだこの生物は一体?']
]
function soldierDamage(base){return episode.active?base*3:base}
const cityTerrain=[walls,fixedWalls,occluders,platforms,lowCover]
function openShrine(){
 const e=episode
 e.map??=buildShrine()
 e.city={terrain:cityTerrain.map(arr=>arr.slice()),guards:guards.slice(),background:scene.background,fog:scene.fog,
  corners,routes,costs,look:{...active},heading:document.querySelector('header div').innerHTML}
 for(const arr of cityTerrain)arr.length=0
 for(const b of e.map.boxes){
  const solid=b.clone().expandByScalar(bodyRadius)
  walls.push(solid);fixedWalls.push(solid);occluders.push(b.clone().expandByScalar(.04))
 }
 walkLimit=15-bodyRadius;edgeLimit=walkLimit-.03
 buildRoutes()
 cityRoot.visible=false
 for(const g of guards)scene.remove(g.root,g.trace,g.flashMesh)
 scene.add(e.map.root)
 scene.background=new T.Color(0xa6d9ed)
 scene.fog=new T.Fog(0xc6dcd4,12,45)
 sun.position.set(-8,14,6);sun.intensity=1.85
 document.body.classList.add('inShrine')
 document.querySelector('header div').innerHTML='<small>EPISODE 01</small><br>木漏れ日の社'
 document.querySelector('aside').firstChild.nodeValue='30 × 30 m '
 byId('mapFlags').textContent=''
 e.active=true
}
function storyLocked(){return episode.active&&episode.phase!=='fight'&&episode.phase!=='escape'&&episode.phase!=='lab'}
function leaveEpisode(){
 if(episode.phase==='lab')closeLab()
 if(episode.phase==='escape')closeEscape()
 const e=episode,c=e.city
 if(conversation.open)conversation.close()
 byId('episodeCard').hidden=true
 document.body.classList.remove('epTitle','inShrine','fallen')
 for(const g of guards)scene.remove(g.root,g.trace,g.flashMesh)
 scene.remove(e.map.root);cityRoot.visible=true
 scene.background=c.background;scene.fog=c.fog
 sun.position.set(-5,10,3);sun.intensity=1.54
 cityTerrain.forEach((arr,i)=>arr.splice(0,arr.length,...c.terrain[i]))
 walkLimit=mapHalf-bodyRadius;edgeLimit=walkLimit-.03
 corners=c.corners;routes=c.routes;costs=c.costs;routeOrigin.set(Infinity,0,Infinity)
 guards.splice(0,guards.length,...c.guards)
 for(const g of guards)scene.add(g.root,g.trace,g.flashMesh)
 e.active=false;e.phase='city'
 if(patrols.length!==guardRules.teamCount)resizePatrols(guardRules.teamCount)
 document.querySelector('header div').innerHTML=c.heading
 document.querySelector('aside').firstChild.nodeValue='150 × 150 m '
 for(const k of ['head','outfit']){
  active[k]=c.look[k];displayPart(k,active[k])
 }
 e.city=null
}
function clearStoryEffects(){
 clearGrenades();clearSquad(true);resetCast();resetPower()
 tickFX(performance.now()+2000);tickHits(1)
 byId('toast').classList.remove('show')
}
function startEpisode(){
 if(!episode.active)openShrine()
 const e=episode
 e.phase='intro';e.time=0;e.index=0;e.elapsed=0
 clearStoryEffects()
 resetLife();resetCitizens();resetMotion()
 cooldown.fill(0);updateBar()
 keys={};queued=false;autoAttack=false;following=true;scattering=false
 for(const k of ['head','outfit']){active[k]=0;displayPart(k,0)}
 p.set(0,0,-5);actor.rotation.y=0;actor.visible=true
 shadow.position.set(0,.024,-5);shadow.visible=true
 for(const m of materials)m.opacity=1
 cam.fov=42;cam.updateProjectionMatrix()
 yaw=Math.PI;pitch=.07;dist=3.6;zoom=goal=1
 setupShrineGuards()
 for(const g of guards)g.root.visible=false
 byId('radar').setAttribute('aria-expanded','false')
 byId('guardHit').textContent=''
 presentStory()
}
function storyLines(){
 if(episode.phase==='jailer')return jailLines
 return episode.phase==='intro'?openingLines:episode.phase==='cell'?cellLines:closingLines
}
function presentStory(){
 const e=episode,opening=e.phase==='intro',lines=storyLines()
 const [name,line,shot]=lines[e.index]
 e.shot=shot;e.elapsed=0
 byId('talkName').textContent=name
 byId('talkLine').textContent=line
 const row=byId('talkActions'),hint=document.createElement('span'),button=document.createElement('button')
 hint.textContent='Enter / Space　次へ'
 button.textContent=e.index===lines.length-1?(opening?'戦闘開始　▶':e.phase==='jailer'?'ポーズ攻撃　▶':e.phase==='cell'?'次へ　▶':'第一話を終える'):'次へ　▶'
 button.onclick=advanceStory
 row.replaceChildren(hint,button)
 if(!conversation.open)conversation.showModal()
 button.focus({preventScroll:true})
 if(shot==='raid')playCue('boot')
}
function advanceStory(){
 const e=episode
 if(!conversation.open||!e.active)return
 const introScene=e.phase==='intro'
 if(e.phase==='exit')return meetJailer()
 if(++e.index<storyLines().length){presentStory();return}
 if(e.phase==='cell')return exitCell()
 if(e.phase==='jailer')return startBreakout()
 conversation.close()
 keys={};last=start=performance.now();count=0
 if(introScene){
  e.phase='fight'
  for(const [i,g] of guards.entries()){
   g.root.visible=true;g.pos.z=shrineEntry[i].z-shrineAdvance;g.previous.copy(g.pos)
  }
  resetMotion();actor.rotation.y=0
  notifyClone('襲撃部隊を迎え撃て　　'+binding('KeyJ')+' で攻撃')
 }else{
  savePoint('cell')
  e.phase='title';e.titleUntil=performance.now()+4500
  document.body.classList.add('epTitle')
  byId('episodeCard').hidden=false
  byId('toCell').focus({preventScroll:true})
 }
}
byId('toCell').onclick=startCell
function storyKey(ev){
 if(ev.ctrlKey||ev.altKey||ev.metaKey)return
 ev.preventDefault()

 if(ev.repeat)return
 if(['Enter','NumpadEnter','Space','KeyL'].includes(ev.code)){
  if(episode.phase==='labFilm')skipLab()
  else if(episode.phase==='breakout')finishBreakout()
  else if(episode.phase==='title')startCell()
  else advanceStory()
 }
}
function beginAftermath(){
 const e=episode
 e.phase='after';e.index=0;e.time=0
 document.body.classList.remove('fallen')
 clearStoryEffects()
 injury.style.opacity=0
 // Find a clear stretch next to the fallen player for the arrest shot.
 let best=-Infinity,angle=0
 for(let i=0;i<24;i++){
  const a=i*Math.PI/12,dir=new V(Math.sin(a),0,Math.cos(a)),side=new V(dir.z,0,-dir.x)
  const mid=p.clone().setY(.67)
  const eye=dir.clone().multiplyScalar(-3.3).addScaledVector(side,1.4).setY(1.65)
  let score=reach(mid,eye.clone().normalize(),eye.length())
  for(const sign of [-1,1]){
   const q=p.clone().addScaledVector(dir,1.6).addScaledVector(side,.72*sign)
   if(passable(p,q))score+=4
  }
  if(score>best){best=score;angle=a}
 }
 const dir=e.axis=new V(Math.sin(angle),0,Math.cos(angle)),side=e.side=new V(dir.z,0,-dir.x)
 for(const [i,g] of guards.entries()){
  g.root.visible=false;g.trace.visible=g.flashMesh.visible=false
  if(i>1)continue
  const q=p.clone().addScaledVector(dir,1.6).addScaledVector(side,i?-.72:.72)
  g.fresh(q,angle+Math.PI+(i?-.35:.35))
  g.previous.copy(q)
 }
 presentStory()
}
function storyView(eye,look,fov){
 cam.position.copy(eye);cam.lookAt(look)
 cam.fov=fov*Math.max(1,Math.min(1.6,1.43/cam.aspect))
 cam.updateProjectionMatrix()
}
function storyFrame(now){
 const e=episode,dt=clamp((now-last)/1000,0,.05)
 last=now;e.time+=dt;e.elapsed+=dt
 if(e.phase==='labFilm')return labFilmFrame(dt)
 if(e.phase==='title'){
  if(now>=e.titleUntil)startCell()
  return
 }
 if(['jailer','breakout'].includes(e.phase))return jailFrame(dt,now)
 if(e.phase==='cell'||e.phase==='exit')return cellFrame(dt)
 const t=e.time,u=ease(Math.min(1,e.elapsed/3.2))
 if(e.phase==='intro'){
  const shot=e.shot
  locomotion(dt,0,0)
  const head=gestures.rig.Head,savedHead=head.quaternion.clone()
  if(shot==='grove'){
   head.rotateZ(.07)
   storyView(new V(-3.34+u*.62,1.94+u*.12,13.8-1.38*u),new V(0,2.44,-3.1),56)
  }else if(shot==='rest'){
   // Blend just the hand-to-mouth part of the pose, without casting an attack.
   const yawn=ease((e.elapsed+.2)/.55)*(1-ease((e.elapsed-2.05)/.72))
   gestures.play(1,.19*yawn)
   gestures.rig.Spine.rotateX(-.10*yawn)
   head.rotateX(-.10*yawn+.035*Math.sin(t*1.4));head.rotateZ(.12)
   storyView(new V(1.5-u*.46,1.55,-1.25-u*.62),new V(-.12,1.05,-5.1),43)
  }else if(shot==='listen'){
   head.rotateY(.25*Math.sin(e.elapsed*2.5))
   storyView(new V(-.58,1.47,-2.9-u*.22),new V(.08,1.24,-5),38)
  }else{
   for(const [i,g] of guards.entries()){
    g.root.visible=true
    g.previous.copy(g.pos)
    const advance=shot==='raid'?ease(clamp((e.elapsed-.085*i)/1.6,0,1)):1
    g.pos.z=shrineEntry[i].z-advance*shrineAdvance
    g.state=advance<1?'chase':'detect'
    g.animate(dt)
   }
   const lead=guards[0].pos
   if(shot==='raid')storyView(new V(.15,1.03,-1.6),new V(0,1.05,6.5),53)
   if(shot==='fox')storyView(new V(1.08,1.38,-2.75-u*.24),new V(.08,1.18,-5),40)
   if(shot==='lead')storyView(lead.clone().add(new V(.45,1.51,-2.43+u*.28)),lead.clone().setY(1.24),38)
   if(shot==='wide')storyView(new V(1.22,1.7,-6.25),new V(.18,1.12,1),54)
  }
  renderer.render(scene,cam)
  if(shot==='rest')gestures.restore()
  head.quaternion.copy(savedHead)
 }else{
  for(const g of guards.slice(0,2))g.animate(dt)
  const eye=p.clone().addScaledVector(e.axis,-3.3+u*.18).addScaledVector(e.side,1.4).setY(2.32)
  storyView(eye,p.clone().addScaledVector(e.axis,.78).setY(-.18),53)
  renderer.render(scene,cam)
 }
}
function drawShrineRadar(ctx){
 ctx.setTransform(3,0,0,3,0,0)
 ctx.fillStyle='#102326';ctx.fillRect(0,0,224,224)
 ctx.fillStyle='#385447';ctx.fillRect(7,7,210,210)
 ctx.fillStyle='#8a8368';ctx.fillRect(95,58,34,159)
 const xy=x=>112+x*7
 for(const box of episode.map.boxes){
  ctx.fillStyle='#1b3232'
  ctx.fillRect(xy(box.min.x),xy(box.min.z),(box.max.x-box.min.x)*7,(box.max.z-box.min.z)*7)
 }
 ctx.fillStyle='#eb885b';ctx.fillRect(89,145,46,3)
 const mark=(root,color)=>{
  ctx.save();ctx.translate(xy(root.position.x),xy(root.position.z));ctx.rotate(-root.rotation.y)
  ctx.beginPath();ctx.moveTo(0,7);ctx.lineTo(-5,-5);ctx.lineTo(0,-3);ctx.lineTo(5,-5);ctx.closePath()
  ctx.fillStyle=color;ctx.strokeStyle='#0b151e';ctx.lineWidth=1;ctx.fill();ctx.stroke();ctx.restore()
 }
 for(const g of guards)if(g.hp)mark(g.root,'#ff7968')
 for(const s of squad)if(s.live)mark(s.root,'#ff8bde')
 mark(actor,'#64ffe0')
}

// Episode 2 is a small film set. Coordinates point from the cell (+Z) into the corridor.
let labSet
async function loadResearcher(){
 const data=(await modelData('researcher'))
 const {scene:body,animations}=await new GLTFLoader().parseAsync(data.buffer,'')
 const mixer=new T.AnimationMixer(body)
 const clip=name=>mixer.clipAction(T.AnimationClip.findByName(animations,name))
 body.traverse(o=>{if(o.isMesh)o.frustumCulled=false})
 labSet={body,mixer,idle:clip('Idle'),walk:clip('Walk')}
}
function buildCell(set=labSet){
 const stage=set.stage=new T.Scene()
 stage.background=new T.Color(0x182122)
 stage.fog=new T.Fog(0x192125,4,13)
 const iron=0x303739,black=0x171e22,steel=0x858b89,paint=0x596c62,cream=0xcac6b8
 const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,12),mats=new Map()
 function part(geo,x,y,z,w,h,d,c){
  if(!mats.has(c))mats.set(c,c.isMaterial?c:new T.MeshStandardMaterial({color:c,roughness:.81}))
  const o=new T.Mesh(geo,mats.get(c))
  o.position.set(x,y,z);o.scale.set(w,h,d);stage.add(o);return o
 }
 const box=(...v)=>part(cube,...v)
 function pipe(x,y,z,X,Y,Z,r,c){
  const delta=new V(X-x,Y-y,Z-z)
  const o=part(tube,(x+X)/2,(y+Y)/2,(z+Z)/2,r,delta.length(),r,c)
  o.quaternion.setFromUnitVectors(up,delta.normalize())
 }
 function surface(w,h,draw){
  const el=document.createElement('canvas');el.width=w;el.height=h
  draw(el.getContext('2d'),w,h)
  const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return new T.MeshStandardMaterial({map,roughness:.93})
 }
 function plaster(floor){
  return surface(1024,512,(ctx,w,h)=>{
   const colors=floor?['#696b67','#535751','#353b39']:['#76766e','#bab8a9','#93958a','#6a796b','#374640','#202e29']
   const grad=ctx.createLinearGradient(0,0,0,h)
   colors.forEach((c,i)=>grad.addColorStop((floor?[0,.5,1]:[0,.24,.579,.58,.92,1])[i],c))
   ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
   const r=Math.random
   for(let i=0;i<1200;i++){
    ctx.fillStyle='rgba(18,17,12,'+r()*.057+')'
    ctx.fillRect(r()*w,r()*h,1+r()*6,5+r()*108)
   }
   for(let x=0;x<w;x+=128){
    ctx.fillStyle='#0a161628';ctx.fillRect(x,0,2,h)
    if(floor)ctx.fillRect(0,x,w,2)
    else for(let y=45;y<h;y+=164){ctx.beginPath();ctx.arc(x+18,y,2.8,0,Math.PI*2);ctx.fill()}
   }
   const data=ctx.getImageData(0,0,w,h)
   for(let i=0;i<data.data.length;i+=4){
    const d=(r()+r()-1)*27
    for(let j=0;j<3;j++)data.data[i+j]+=d
   }
   ctx.putImageData(data,0,0)
  })
 }
 const panel=plaster(false),slab=plaster(true)
 box(0,-.09,-.14,9,.18,8.65,slab)
 box(0,3.38,-.15,9,.16,8.65,iron)
 for(const z of [-4.26,4.16])box(0,1.65,z,9,3.3,.24,panel)
 box(-4.38,1.65,0,.24,3.3,8.6,panel)
 for(const s of [-1,1]){
  box(s*2.5,1.65,-2.11,.21,3.3,4.22,panel)
  box(s*2.47,1.65,0,.39,3.3,.45,panel)
  box(s*3.54,1.65,0,1.8,3.3,.24,panel)
 }
 const door=set.door=new T.Group();stage.add(door)
 const firstBar=stage.children.length
 // Door frame, steel pickets, lock box and sliding track
 for(let i=-8;i<=8;i++)if(i!==0)pipe(i*.267,.03,0,i*.267,2.82,0,.024,iron)
 for(const x of [-2.27,-.8,.8,2.27])box(x,1.4,0,.086,2.8,.096,iron)
 for(const y of [.09,2.21,2.78])for(const x of [-1.54,0,1.54])box(x,y,0,1.54,.092,.11,iron)
 box(0,3.08,0,4.7,.47,.32,panel)
 for(const x of [-1.54,0,1.54])box(x,.81,0,1.51,.045,.062,iron)
 box(.765,1.05,0,.26,.34,.15,black);box(.765,1.05,-.079,.16,.2,.02,steel)
 pipe(.67,1.09,-.12,.85,1.09,-.12,.018,black)
 const nearBars=set.nearBars=new T.Group();stage.add(nearBars)
 for(const o of stage.children.slice(firstBar,-1))if(Math.abs(o.position.x)<.85&&o.position.y<2.9){
  o.position.z+=.125;door.add(o)
 }else if(o.position.x<-.85)nearBars.add(o)
 const lamp=new T.MeshBasicMaterial({color:0xff4830})
 set.lockLight=lamp
 door.add(box(.765,1.12,.209,.13,.046,.018,lamp))
 // Cot and bolted fixtures
 for(const x of [-2.17,-1.46])for(const z of [-3.58,-1.65])pipe(x,0,z,x,.71,z,.032,iron)
 for(const z of [-3.58,-1.65])pipe(-2.17,.71,z,-1.46,.71,z,.031,iron)
 box(-1.82,.34,-2.62,.83,.105,2.06,iron)
 box(-1.82,.47,-2.62,.785,.16,1.98,0x958d7d)
 box(-1.82,.59,-3.32,.62,.111,.39,cream)
 box(-1.82,.57,-2.12,.81,.092,1.01,0x525d59)
 box(2.13,.83,-3.45,.52,.2,.61,steel);pipe(2.12,0,-3.45,2.12,.76,-3.45,.053,iron)
 pipe(2.31,.92,-3.45,2.31,1.13,-3.45,.022,iron);pipe(2.31,1.13,-3.45,2.13,1.13,-3.45,.022,iron)
 for(const z of [-4,3.96]){
  for(const [i,c] of [iron,0x793c2d,iron].entries())pipe(-4.22,2.53+i*.106,z,4.4,2.53+i*.106,z,.043,c)
  for(let i=-4;i<5;i++)box(i,2.63,z,.055,.38,.15,black)
 }
 for(const x of [-3.1,1.8]){
  box(x,1.48,3.94,.62,.89,.17,iron);box(x,1.48,3.83,.55,.8,.085,0x727871)
  for(let i=0;i<5;i++)box(x,1.68+i*.033,3.776,.41,.013,.016,black)
  pipe(x,0,3.926,x,2.56,3.926,.045,iron)
 }
 for(const z of [-4.08,3.99]){
  box(0,.094,z,8.8,.175,.072,iron)
  box(0,3.12,z,8.8,.32,.57,iron)
 }
 for(let x=-4;x<4;x+=1.6)box(x,3.09,-.6,.075,.41,7.3,black)
 box(-1.42,2.19,-4.086,1.1,.42,.14,black)
 for(let i=0;i<7;i++)box(-1.42,2.014+i*.056,-3.996,1.05,.024,.044,steel)
 box(0,.006,.37,8.1,.012,.21,black)
 for(let i=-52;i<=52;i++)box(i*.076,.015,.37,.027,.016,.19,iron)
 function sign(x,y,z,w,h,text,bg,fg,back=false){
  const label=surface(512,160,(c,W,H)=>{
   c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle=fg;c.lineWidth=5;c.strokeRect(8,8,W-16,H-16)
   c.font='bold 88px sans-serif';c.fillStyle=fg;c.textAlign='center';c.fillText(text,256,112,462)
  })
  const plate=box(x,y,z,w,h,.025,label);plate.rotation.y=back?Math.PI:0;return plate
 }
 sign(-.5,1.96,4,1.97,.55,'B2  /  収容区画','#233533','#d8dcce',true)
 sign(1.38,1.74,-4.1,.96,.34,'B2 — '+(set.number||'07'),'#263532','#d7d5c1')
 sign(-1.58,1.87,0,.84,.28,set.number||'07','#7e3024','#fff2cd')
 // Concrete flight leads into a recessed stairwell.
 box(5.83,2.57,.73,5.8,5.2,.24,panel)
 box(5.83,2.57,3.56,5.8,5.2,.24,panel)
 box(8.5,2.58,2.16,.2,5.2,3,panel)
 for(let i=0;i<14;i++){
  const x=3.1+.32*i,h=(i+1)*.16
  box(x,h/2,2.13,.322,h,2.61,slab);box(x-.142,h,2.13,.042,.018,2.6,steel)
 }
 box(7.9,1.12,2.13,1.03,2.24,2.61,iron)
 for(const z of [1,3.28]){
  pipe(3,.98,z,7.3,3.13,z,.036,iron)
  for(let k=0;k<5;k++)pipe(3.1+k,.12+.5*k,z,3.1+k,1+.5*k,z,.022,iron)
 }
 box(7.37,3.94,2.12,.2,3.4,2.7,black)
 // Suspend the wayfinding sign over the stair centreline, clear of both jambs.
 for(const z of [1.69,2.57])pipe(2.36,2.75,z,2.36,3.32,z,.016,iron)
 box(2.36,2.55,2.13,.06,.42,1.31,iron)
 sign(2.318,2.55,2.13,1.25,.38,'↑  B1','#275041','#ece5d4').rotation.y=-Math.PI/2
 const glow=new T.MeshBasicMaterial({color:0xfff4d1})
 for(const [x,z] of [[0,-2.3],[0,1.66],[-3.32,2.07],[3.37,2.06]]){
  box(x,3.045,z,1.6,.14,.33,iron)
  for(const a of [-.08,.08])box(x,2.945,z+a,1.45,.066,.06,glow)
 }
 const light=(x,y,z,c,p,r)=>{const l=new T.PointLight(c,p,r,1.7);l.position.set(x,y,z);stage.add(l)}
 stage.add(new T.HemisphereLight(0xd4e7f1,0x756e63,.94))
 light(.4,2.76,-1.66,0xffebc9,5.65,5.3)
 light(-.3,2.72,.62,0xc0defa,4.2,5.6)
 light(4.66,3.32,2.05,0xfde0b7,6,4)
 const doc=set.doc=new T.Group()
 doc.add(set.body)
 const spot=shadow.clone();spot.position.set(0,.019,0);spot.scale.set(.9,.7,1);doc.add(spot)
 stage.add(doc)
}



const cellLines=[
 ['妖狐','……冷たい。ここ、石の床……？','wake'],
 ['妖狐','鉄格子……。ねえ、ここはどこ？　あんたたち、私をどうする気？','bars'],
 ['研究員','軍の研究所だ。ここの地下なら、君が誰に化けても外へは出られない。','group'],
 ['研究員','君を捕らえるのに、ずいぶん手を焼いたそうだね。だが、私が興味を持ったのは君の強さじゃない。','man'],
 ['研究員','たとえば、毎朝同じ時刻に門を通る将校がいる。その顔で、その制服で、いつものように歩いていく。','side'],
 ['妖狐','……ちょっと待って。急に何の話をしだすの？','fox'],
 ['研究員','門番は敬礼までして君を通すだろう。まさか、その将校が二人いるとは思わずにね。','man'],
 ['研究員','何百人の兵で攻めても落とせない要塞に、君ひとりで入れる。作戦会議にだって出席できる。','group'],
 ['研究員','明日どこを攻めるか、敵の口から直接聞けるんだ。これほど有用な能力はない。','man'],
 ['研究員','君の能力は世界の安全保障政策を覆すものだ。軍のために、その力を貸してくれ。','offer'],
 ['妖狐','お断り。あんたたち人間に、いいように利用されるなんて絶対に嫌。','refuse'],
 ['研究員','……そうか。では、話は終わりだ。','cold']
]
async function startCell(){
 if(stageLoading||episode.phase!=='title')return
 if(replayState?.number===1)return endReplay()
 await stageLoad('第二話　研究所地下',async()=>{
  if(!labSet)await loadResearcher()
  enterCell()
 })
}
function enterCell(){
 const e=episode,l=labSet
 if(e.phase!=='title')return
 if(!l.stage)buildCell()
 savePoint('cell')
 e.phase='cell';e.time=e.elapsed=e.index=0
 document.body.classList.remove('epTitle')
 document.body.classList.add('inCell')
 byId('episodeCard').hidden=true
 resetLife();resetMotion()
 for(const k of ['head','outfit']){active[k]=0;displayPart(k,0)}
 l.door.position.x=0; l.doc.visible=true
 l.stage.add(actor,shadow)
 actor.visible=shadow.visible=true
 actor.rotation.y=0;p.set(0,0,-1.55)
 for(const m of materials)m.opacity=1
 l.doc.position.set(0,0,1.24);l.doc.rotation.y=Math.PI
 l.mixer.stopAllAction();l.idle.reset().play();l.mixer.update(0)
 l.escorts=guards.slice(0,2)
 l.escorts.forEach((g,i)=>{
  g.equip('rifle')
  const s=i?1:-1
  g.fresh(new V(s*1.29,0,2.31),Math.PI+s*.29)
  l.stage.add(g.root)
 })
 beginFall()
 last=performance.now()
 presentStory()
}
function exitCell(){
 if(episode.phase!=='cell')return
 episode.phase='exit';episode.elapsed=0
 byId('talkName').textContent='研究所地下'
 byId('talkLine').textContent='研究員は背を向けた。遠ざかる靴音が、階段に響いている。'
 const button=byId('talkActions').querySelector('button')
 button.textContent='次へ　▶'
 button.onclick=meetJailer
 byId('talkActions').firstChild.textContent='Enter / Space　スキップ'
 labSet.step=-1
}
function endCell(){
 const l=labSet
 l.mixer.stopAllAction()
 scene.add(actor,shadow)
 for(const g of l.escorts)l.stage.remove(g.root)
 document.body.classList.remove('inCell')
}
function cellFrame(dt){
 const e=episode,l=labSet,exit=e.phase==='exit',shot=e.shot,t=e.elapsed
 if(exit&&t>7.4){meetJailer();return}
 const u=ease(t/3.8)
 if(shot==='wake'){
  const lift=ease((t-.55)/1.96)
  poseFall(1.38-.62*lift)
  shadow.position.copy(p).setY(.02)
  shadow.scale.y=2.24-lift
  storyView(new V(2.04,1.18+.31*lift,-.61),new V(0,.16+.62*lift,-1.31),50)
  renderer.render(l.stage,cam)
  return
 }
 if(fallPose){resetFall();resetMotion()}
 locomotion(dt,0,0)
 shadow.position.copy(p).setY(.02)
 const h=gestures.rig.Head,q=h.quaternion.clone()
 h.rotateX(-.074+.017*Math.sin(e.time*2))
 if(shot==='refuse'){
  h.rotateY(.37*Math.sin(8*t)*(1-ease((t-.8)/.65)))
  h.rotateX(.11*ease(t/.56))
 }
 h.rotateY(exit?-.03+ease(t/2.9)*1.04:shot==='bars'?.34*Math.sin(t*2):.018*Math.sin(e.time))
 if(exit){
  // The escort on the stair side moves first to open a path for the researcher.
  function leave(o,startX,startZ,delay,dir){
   const a=Math.max(0,t-delay),s=ease(a/.66),d=Math.max(0,a-.39)*1.38
   o.rotation.y=dir+(Math.PI/2-dir)*s
   const x=startX+d
   o.position.set(x,Math.max(0,(x-2.89)*.5),startZ+(2.12-startZ)*ease(d/1.65))
   o.visible=x<7.3
  }
  leave(l.doc,0,1.24,.36,Math.PI)
  if(t>.68&&!l.walk.isRunning()){
   l.walk.reset().setEffectiveTimeScale(1.38/1.26).play()
   l.idle.crossFadeTo(l.walk,.36,false)
  }
  const step=Math.floor(t/.46)
  if(step!==l.step&&step>0&&t<6.8){l.step=step;playCue('step'+step%2)}
 }
 l.mixer.update(dt)
 const head=l.body.getObjectByName('Head'),base=head.quaternion.clone()
 if(shot==='cold'){
  const glance=exit?1-ease(t/.63):ease((t-.6)/.54)

  head.rotateY(-.57*glance)
  head.rotateX(.13*glance)
 }
 l.escorts.forEach((g,i)=>{
  g.previous.copy(g.pos)
  const s=i?1:-1
  if(exit)leave(g.root,s*1.29,2.31,i?0:1.04,Math.PI+s*.29)
  g.animate(dt)
 })
 const view=(a,b,f)=>storyView(new V(...a),new V(...b),f)
 if(exit){
  const a=ease((t-.72)/4.95)
  view([-2.77+a*4.19,1.65+a*.4,.39+a*1.62],[.76+a*5.18,1.06+a*1.27,2],56)
 }else if(shot==='bars'){
  view([1.46,1.61,-3.26],[0,1.22,.6],55)
 }else if(shot==='group'){
  view([0,1.48,-.32-u*.04],[0,1.26,1.46],52)
 }else if(shot==='side'){
  view([-1.95,1.47,.195],[.18,1.19,-.15],62)
 }else if(shot==='offer'){
  view([.61,1.49,.16],[.02,1.43,1.22],42)
 }else if(shot==='man'||shot==='cold'){
  view([-.19,1.55,.16+u*.07],[0,1.54,1.24],shot==='cold'?35:41)
 }else if(shot==='refuse'){
  view([.21,1.43,-.34-u*.09],[0,1.44,-1.55],41)
 }else view([-.23,1.4,-.21],[0,1.35,-1.55],45)
 renderer.render(l.stage,cam)
 head.quaternion.copy(base)
 h.quaternion.copy(q)
}


const jailLines=[
 ['看守','……交代だ。ここは俺が見ておく。','arrival'],
 ['妖狐','ねえ、看守さん。こっちに来て。……もう少しだけ、近くに。','invite'],
 ['妖狐','私をここから出してくれたら、あなただけに、とっておきの秘密を教えてあげる。','soft'],
 ['看守','…………。','ignore'],
 ['妖狐','……聞こえてるくせに。ふん、もういい！','angry'],
 ['妖狐','そっちがその気なら、私の頼みを聞きたくて仕方なくしてあげる！','angry']
]
function meetJailer(){
 const l=labSet,e=episode
 if(e.phase!=='exit')return
 l.doc.visible=false;l.escorts[1].root.visible=false
 l.lockLight.color.set(0xff4830)
 const g=l.escorts[0]
 g.equip('baton');g.fresh(new V(6.6,1.85,2.07),-Math.PI/2)
 e.phase='jailer';e.index=e.elapsed=0
 l.stage.add(smoke)
 presentStory()
}
function startBreakout(){
 conversation.close()
 document.body.classList.add('breaking')
 episode.phase='breakout';episode.elapsed=0
 labSet.beat=0
 const g=labSet.escorts[0]
 g.fresh(new V(0,0,1.56),Math.PI)
 if(!labSet.magic){
  labSet.magic=Array.from({length:48},(_,i)=>{
   const o=new T.Sprite(new T.SpriteMaterial({map:stamps[i%3?'mist':'heart'],transparent:true,depthWrite:false,color:i%3?0xff89ca:0xffffff}))
   o.visible=false;labSet.stage.add(o);return o
  })
 }
}
function cellDress(on){
 dreamStage.poseDress.visible=on
 parts.outfit[0].mesh.visible=!on
 transformFX('outfit')
}
function finishBreakout(){
 const l=labSet
 if(episode.phase!=='breakout')return
 gestures.restore()
 if(dreamStage.poseDress.visible)cellDress(false)
 for(const o of l.magic)o.visible=false
 l.door.position.x=1.7
 l.nearBars.visible=true;l.escorts[0].unlock=0
 l.escorts[0].root.visible=false
 l.escorts[0].charmWalk=false
 openEscape()
}
function jailFrame(dt,now){
 const l=labSet,e=episode,t=e.elapsed,g=l.escorts[0]
 const view=(a,b,f)=>storyView(new V(...a),new V(...b),f)
 gestures.restore()
 {
  locomotion(dt,0,0)
  g.previous.copy(g.pos)
  if(e.phase==='jailer'){
   const arrive=e.shot==='arrival',d=arrive?Math.max(0,6.6-t*1.67):0
   g.pos.set(d,Math.max(0,(d-2.89)*.5),1.56+.51*ease(d/1.8))
   g.root.rotation.y=Math.PI+Math.PI/2*ease(d/.8)
   const h=gestures.rig.Head
   if(arrive)view([-2.92,1.64,.61],[1.2+d*.59,1.02+g.pos.y*.7,2],53)
   else if(e.shot==='ignore'){
    g.root.rotation.y=Math.PI+.85*ease(t/.76)
    view([-.26,1.46,.33],[0,1.34,1.56],45)
   }else if(e.shot==='invite')view([1.38,1.62,-3.31],[0,1.12,.48],52)
   else{
    const soft=e.shot==='soft'
    h.rotateZ(soft?.19:-.08);h.rotateX(soft?-.12:.08)
    gestures.rig.Spine.rotateX(soft?.18:.02)
    view([.23,1.41,-.27],[0,soft?1.28:1.36,-1.46],soft?46:42)
   }
  }else{
   const cue=(n,time,act)=>{if(l.beat===n&&t>=time){act();l.beat++}}
   cue(0,.16,()=>cellDress(true))
   cue(1,.75,()=>playCue('pose'))
   cue(2,1.52,()=>{g.state='charm';g.charm=10})
   cue(3,4.56,()=>{playCue('grip');l.lockLight.color.set(0x54ffac)})
   cue(4,5.04,()=>playCue('swish'))
   cue(5,6.94,()=>playCue('breath'))
   cue(6,7.83,()=>{
    g.charmWalk=false;g.hp=0;g.charm=0;g.state='down';g.motion.impact();playCue('hit')
   })
   cue(7,8.98,()=>playCue('down'))
   cue(8,10.04,()=>cellDress(false))
   if(t<3.7)gestures.play(2,Math.min(.64,Math.max(0,t-.35)*.75)+ease((t-3)/.69)*.72)
   if(t>6.46&&t<8.86)gestures.play(3,Math.min(.54,(t-6.46)*.82)+ease((t-8.2)/.65)*.51)
   const approach=ease((t-3.14)/1.15),open=ease((t-5)/1.18),back=ease((t-5.4)/1.25)
   l.door.position.x=1.7*open
   if(g.hp){
    g.unlock=ease((t-4)/.47)*(1-ease((t-4.67)/.35))
    g.pos.set(1.025*approach-1.425*back,0,1.56-.93*approach+1.02*back)
    g.charmWalk=true;g.backing=t>=5.4
    g.root.rotation.y=Math.PI-.83*ease((t-2.94)/.29)*(1-ease((t-4.04)/.3))-.94*ease((t-5.13)/.32)+1.06*ease((t-6.46)/.36)
   }else g.deadTime=t-7.83
   for(const [i,o] of l.magic.entries()){
    const a=i*2.4,u=(i*.618+t*.82)%1
    o.visible=false
    if(t>1&&t<3.7&&i%3===0){
     o.visible=true;o.position.set(.79*Math.cos(a+t),.22+u*1.94,-1.55+.52*Math.sin(a+t))
     sizeParticle(o,.12+.08*u,Math.sin(Math.PI*u))
    }
    if(t>6.99&&t<8.73){
     const v=(t-6.99-i*.019)/.81
     if(v<0||v>1)continue
     o.visible=true;o.position.set(-.37*v+Math.sin(a)*v*.48,1.25+.23*v+Math.cos(a)*v*.48,-1.08+3.32*v)
     sizeParticle(o,i%3?.52+v*.69:.16,Math.sin(Math.PI*v)*(i%3?.6:1))
    }
   }
   l.nearBars.visible=t<3.23||t>=9.67
   if(t<2.13)view([.16,1.45,-.19],[0,1.24,-1.55],49)
   else if(t>=9.67)view([.3,1.3,-.26],[0,1,-1.55],78)
   else if(t<3.23)view([.2,1.49,.3],[0,1.37,1.56],53)
   else if(t<5.1)view([-.55,1.41,.73],[.89,1.2,.36],52)
   else if(t<6.48)view([-1.91,1.51,1.29],[.46,1.07,.22],62)
   else if(t<9.67)view([-2.07,1.38,.16],[0,.98,.03],84)
   g.animate(dt)
   if(t>11.18)finishBreakout()
  }
  if(e.phase==='jailer')g.animate(dt)
 }
 tickFX(now);renderer.render(l.stage,cam)
}
// Run the normal game loop in the cell, with a continuous incline over the treads.
function openEscape(){
 const l=labSet
 episode.phase='escape'
 document.body.classList.remove('breaking')
 document.body.classList.add('escaping')
 document.querySelector('header div').innerHTML='<small>EPISODE 02</small><br>研究所地下'
 document.querySelector('aside').firstChild.nodeValue='B2　収容区画 '
 scene.remove(episode.map.root)
 l.lights=scene.children.filter(o=>o.isLight&&o.visible)
 for(const light of l.lights)light.visible=false
 for(const g of guards)scene.remove(g.root,g.trace,g.flashMesh)
 guards.length=0;byId('guardHit').textContent=''
 scene.add(l.stage,actor,shadow,smoke)
 scene.fog=l.stage.fog;scene.background=l.stage.background
 for(const a of cityTerrain)a.length=0
 function wall(x,z,X,Z,h=5){
  const raw=new T.Box3(new V(x,0,z),new V(X,h,Z))
  occluders.push(raw.clone().expandByScalar(.06))
  const solid=raw.expandByScalar(bodyRadius)
  fixedWalls.push(solid);walls.push(solid)
 }
 wall(-5,-5,8,-4.14);wall(-5,4.02,8,5)
 wall(-5,-5,-4.26,5);wall(-5,-5,-2.38,0);wall(2.38,-5,8,0)
 wall(-5,-.12,-.79,.16);wall(.79,-.12,8,.16)
 wall(-2.4,-3.74,-1.39,-1.57,.74);wall(1.85,-3.79,2.4,-3.14,1.12)
 wall(2.94,0,8,1);wall(2.94,3.28,8,4.2);wall(7.62,0,8,4.2)
 occluders.push(new T.Box3(new V(-5,2.91,-5),new V(4.47,3.5,5)))
 platforms.push({ramp:true,min:new V(2.89,0,1),max:new V(7.6,0,3.28),topAt:x=>(x-2.89)*.5})
 walkLimit=8;edgeLimit=7.97
 buildRoutes()
 resetEscape()
}
function resetEscape(){
 clearStoryEffects();resetLife();resetMotion()
 actor.visible=true;p.set(0,0,-1.55);actor.rotation.y=0
 yaw=Math.PI;pitch=.075;zoom=goal=1;dist=3.6;keys={}
 byId('radar').setAttribute('aria-expanded','false')
 last=start=performance.now();count=0
}
function closeEscape(){
 endCell()
 document.body.classList.remove('escaping')
 scene.remove(labSet.stage)
 for(const light of labSet.lights)light.visible=true
 keys={}
}
function drawCellRadar(ctx){
 ctx.setTransform(3,0,0,3,0,0)
 ctx.fillStyle='#0e1828';ctx.fillRect(0,0,224,224)
 const x=v=>85+v*16,z=v=>112+v*16
 ctx.fillStyle='#384858'
 ctx.fillRect(x(-2.38),z(-4.14),76,66)
 ctx.fillRect(x(-4.26),112,118,64)
 ctx.fillRect(x(3),z(1),70,36)
 ctx.fillStyle='#111b25'
 for(const b of occluders)if(b.min.y<0)ctx.fillRect(x(b.min.x),z(b.min.z),(b.max.x-b.min.x)*16,(b.max.z-b.min.z)*16)
 ctx.fillStyle='#ffe0a3'
 for(let i=0;i<14;i++)ctx.fillRect(x(3+i*.3),z(1.15),1,32)
 ctx.font='bold 11px sans-serif';ctx.fillText(localeUI.translate('階段 →'),152,120)
 function mark(o,c){
  ctx.save();ctx.translate(x(o.position.x),z(o.position.z));ctx.rotate(-o.rotation.y)
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,8);ctx.lineTo(-5,-6);ctx.lineTo(0,-3);ctx.lineTo(5,-6);ctx.closePath();ctx.fill();ctx.restore()
 }
 for(const s of squad)if(s.live)mark(s.root,'#ff8bde')
 mark(actor,'#64ffe0')
}


// Ground floor. The same footprints drive decor, baked contact shadows and stealth cover.
function buildLabArt(layout){
 const root=new T.Group(),pi=Math.PI,batches=new Map()
 root.name='研究所 1F'
 let seed=41592
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pick=a=>a[Math.floor(rand()*a.length)]
 const cream=0xc2c1b4,steel=0x828989,iron=0x3f474b,black=0x1f282d,
  sea=0x516666,red=0xb33e31,yellow=0xf2b747,mint=0x6dffbe
 function art(w,h,draw,bright=false){
  const c=document.createElement('canvas');c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return bright?new T.MeshBasicMaterial({map}):new T.MeshLambertMaterial({map})
 }
 function text(g,t,x,y,size,color,max){
  g.textAlign='center';g.textBaseline='middle';g.font='900 '+size+'px Arial,"Yu Gothic",sans-serif';g.fillStyle=color;g.fillText(t,x,y,max)
 }
 function grain(g,w,h,strength){
  const img=g.getImageData(0,0,w,h),a=img.data
  for(let i=0;i<a.length;i+=4){
   const d=(rand()+rand()-1)*strength
   a[i]+=d;a[i+1]+=d;a[i+2]+=d
  }
  g.putImageData(img,0,0)
 }
 const floorMat=art(2048,2048,(g,w,h)=>{
  g.fillStyle='#686963';g.fillRect(0,0,w,h)
  g.save();g.scale(w/50,h/50);g.translate(25,25)
  for(let a=-25;a<25;a+=2.5)for(let b=-25;b<25;b+=2.5){
   g.fillStyle=pick(['#181f2212','#ccd2d105','#dfdbb911','#44494b09'])
   g.fillRect(a,b,2.5,2.5);g.lineWidth=.018;g.strokeStyle='#161c1e66';g.strokeRect(a,b,2.5,2.5)
  }
  for(let i=0;i<1300;i++){
   const a=rand()*50-25,b=rand()*50-25
   g.fillStyle='#0c13180d';g.fillRect(a,b,rand()*.7,.015+rand()*.04)
  }
  for(let i=0;i<2;i++){
   for(const x of [-19.2,-6.4,6.4,19.2]){
    g.fillStyle='#22282a';g.fillRect(x-.13,-25,.26,50)
    g.fillStyle='#5b5e5f'
    for(let j=-25;j<25;j+=.081)g.fillRect(x-.12,j,.24,.034)
    g.fillStyle='#c9bb7b';g.fillRect(x+.24,-25,.047,50)
   }
   g.rotate(pi/2)
  }
  for(let x=-21;x<=21;x+=7)for(let z=-21;z<=21;z+=7){
   const f=g.createRadialGradient(x,z,.2,x,z,5.1)
   f.addColorStop(0,'#fff2ce43');f.addColorStop(1,'#dfedff00');g.fillStyle=f;g.fillRect(x-5,z-5,10,10)
  }
  for(const f of layout){
   const {x,z,w,d}=f
   g.fillStyle='#0d171a22'
   for(const r of [.38,.24,.15,.085,.05])g.fillRect(x-w/2-r,z-d/2-r,w+r*2,d+r*2)
   if(f.kind==='pillar'){g.lineWidth=.06;g.strokeStyle='#f5bd4aaa';g.strokeRect(x-w/2-.22,z-d/2-.22,w+.44,d+.44)}
  }
  for(let i=0;i<4;i++){
   const f=g.createLinearGradient(-25,0,-23.68,0);f.addColorStop(0,'#151c20cc');f.addColorStop(1,'#1b212400')
   g.fillStyle=f;g.fillRect(-25,-25,1.34,50);g.rotate(pi/2)
  }
  g.restore()
  g.save();g.translate(w/2,0)
  g.fillStyle='#4f9186';g.fillRect(-85,0,170,174)
  g.strokeStyle='#ddebd9';g.lineWidth=3;g.strokeRect(-84,0,168,174)
  text(g,'EXIT',0,137,47,'#e6f2df',136)
  for(let i=0;i<3;i++){const y=22+i*25;g.lineWidth=10;g.beginPath();g.moveTo(-39,y+19);g.lineTo(0,y);g.lineTo(39,y+19);g.stroke()}
  g.fillStyle='#dfa833';g.fillRect(-79,h-77,158,3)
  text(g,'STAIRS',0,h-36,28,'#efc776',143)
  g.restore()
  grain(g,w,h,18)
 })
 const plaster=art(512,512,(g,w,h)=>{
  const f=g.createLinearGradient(0,0,0,h)
  ;['#555855','#9a9b91','#b4b5ac','#a7a89c','#606d68','#5b6863','#3b4846','#272e2e'].forEach((c,i)=>f.addColorStop([0,.18,.38,.69,.692,.73,.94,1][i],c))
  g.fillStyle=f;g.fillRect(0,0,w,h)
  for(let i=0;i<2500;i++){
   g.fillStyle=pick(['#26231b06','#29251e05','#fff8da06'])
   g.fillRect(rand()*w,rand()*h,rand()*4,rand()*132)
  }
  for(let x=0;x<w;x+=128){
   g.fillStyle='#16191d72';g.fillRect(x,0,1.4,h)
   g.fillStyle='#edf2dc62';g.fillRect(x+1.4,0,1.5,h)
   for(let y=44;y<h;y+=126)for(const dx of [12,116]){
    g.fillStyle='#383b3a9e';g.beginPath();g.arc(x+dx,y,2.25,0,pi*2);g.fill()
   }
  }
  for(let y=139;y<h;y+=211){g.fillStyle='#191c1d38';g.fillRect(0,y,w,1.5)}
  grain(g,w,h,26)
 })
 const instrument=art(256,512,(g,w,h)=>{
  g.fillStyle='#39403e';g.fillRect(0,0,w,h)
  for(let i=0;i<5;i++){
   const y=4+i*101
   g.fillStyle=i===1?'#272f35':i%2?'#58625d':'#a9a99c';g.fillRect(5,y,246,97)
   g.fillStyle='#222a2b';g.fillRect(15,y+8,64,12)
   for(let j=0;j<3;j++){
    const x=16+j*79
    g.fillStyle='#22272a';g.fillRect(x,y+26,69,45)
    if(i===1){
     g.fillStyle='#7ec5c3';g.fillRect(x+4,y+30,60,35)
     g.strokeStyle='#143232';g.lineWidth=2;g.beginPath()
     for(let k=0;k<58;k++)g.lineTo(x+5+k,y+47+Math.sin(k*.2)*10*rand());g.stroke()
    }else{
     g.fillStyle='#d5d0b9';g.fillRect(x+4,y+29,61,24)
     g.strokeStyle='#ad3432';g.lineWidth=2;g.beginPath();g.moveTo(x+32,y+53);g.lineTo(x+6+rand()*44,y+32);g.stroke()
    }
    for(let q=0;q<5;q++){
     g.fillStyle=pick(['#373b38','#242627','#592921','#e79748','#68cfab'])
     g.beginPath();g.arc(x+7+q*14,y+82,5,0,pi*2);g.fill()
    }
   }
  }
 })
 const bars=art(512,64,(g,w,h)=>{
  g.fillStyle='#202625';g.fillRect(0,0,w,h)
  g.fillStyle='#ecb744'
  for(let i=-36;i<w;i+=64){g.beginPath();g.moveTo(i,h);g.lineTo(i+32,h);g.lineTo(i+64,0);g.lineTo(i+32,0);g.fill()}
  grain(g,w,h,26)
 })
 const notice=art(256,320,(g,w,h)=>{
  g.fillStyle='#ece3ce';g.fillRect(0,0,w,h);g.fillStyle='#ae3730';g.fillRect(0,0,w,69)
  text(g,'CAUTION',128,38,40,'#fff',228)
  g.fillStyle='#323636';g.beginPath();g.moveTo(128,71);g.lineTo(56,200);g.lineTo(200,200);g.fill()
  text(g,'!',128,154,94,'#ffd275',56)
  text(g,'取扱注意',128,236,36,'#343537',202)
  for(let j=0;j<3;j++)g.fillRect(30,269+12*j,188,4)
 })
 const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(1,1,1,10),plane=new T.PlaneGeometry()
 const lit=new T.MeshLambertMaterial(),full=new T.MeshBasicMaterial(),pivot=new T.Object3D(),obj=new T.Object3D()
 function frame(x=0,z=0,yaw=0){
  pivot.position.set(x,0,z);pivot.rotation.y=yaw;pivot.updateMatrix()
 }
 function put(mat,shape,x,y,z,w,h,d,c,rx=0,ry=0,rz=0){
  obj.position.set(x,y,z);obj.rotation.set(rx,ry,rz);obj.scale.set(w,h,d);obj.updateMatrix()
  const key=mat.id+':'+shape.id
  if(!batches.has(key))batches.set(key,{shape,mat,items:[]})
  batches.get(key).items.push([new T.Matrix4().multiplyMatrices(pivot.matrix,obj.matrix),c])
 }
 const box=(x,y,z,w,h,d,c,...rot)=>put(lit,cube,x,y,z,w,h,d,c,...rot)
 const bulb=(x,y,z,w,h,d,c)=>put(full,cube,x,y,z,w,h,d,c)
 const tube=(x,y,z,r,h,c,rx=0,rz=0)=>put(lit,cylinder,x,y,z,r,h,r,c,rx,0,rz)
 const card=(mat,x,y,z,w,h,flip=false)=>put(mat,plane,x,y,z,w,h,1,0xffffff,0,flip?pi:0)
 frame()
 put(floorMat,plane,0,0,0,50,50,1,0xffffff,-pi/2)
 box(0,4.87,0,50,.14,50,0x515858)
 for(let x=-21;x<=21;x+=7){
  box(x,4.6,0,.64,.36,50,0x7e8786)
  box(0,4.56,x,50,.43,.49,0x747b7b)
  for(let i=0;i<3;i++)tube(x+.53+i*.145,4.64,0,.048,50,i===1?0x80483b:black,pi/2)
  for(let z=-21;z<=21;z+=7){
   box(x,4.127,z,2.94,.11,.55,iron)
   for(const s of [-1,1]){
    box(x+s*1.2,4.25,z,.027,.24,.027,black)
    bulb(x,4.051,z+.123*s,2.78,.067,.108,0xfff8e4)
   }
   box(x,4.595,z+2.08,.67,.391,.074,iron)
  }
 }
 for(let i=0;i<4;i++){
  frame(0,0,i*pi/2)
  for(let k=-22.5;k<=22.5;k+=5){
   card(plaster,k,2.4,-25,5,4.8)
   box(k,3.715,-24.934,.06,.42,.09,black)
   if(Math.abs(k)>5){
    card(notice,k,1.65,-24.969,.41,.51)
    box(k+.91,2.75,-24.954,1.1,.48,.077,black)
    for(let j=0;j<5;j++)box(k+.91,2.59+j*.082,-24.905,1.04,.044,.058,steel)
   }
  }
  for(let j=0;j<3;j++)tube(0,3.59+j*.12,-24.936,.04,50,j===1?0x7e3f33:iron,0,pi/2)
  box(0,.102,-24.95,50,.201,.09,iron)
 }
 function gate(exit){
  frame(0,0,exit?0:pi)
  const sign=art(1024,192,(g,w,h)=>{
   g.fillStyle=exit?'#087458':'#455360';g.fillRect(0,0,w,h)
   g.strokeStyle='#d9ffed';g.lineWidth=6;g.strokeRect(8,8,w-16,h-16)
   text(g,exit?'↑  EXIT   非常口':'↓  B1    地下階段',512,102,134,'#f1fffb',950)
  },true)
  box(0,3.11,-24.948,3.82,.785,.082,black)
  card(sign,0,3.11,-24.893,3.71,.69)
  box(0,1.34,-24.954,4,2.68,.07,black)
  card(bars,0,2.61,-24.893,4,.17)
  for(const s of [-1,1]){
   box(.947*s,1.267,-24.91,1.855,2.493,.048,sea)
   box(.947*s,1.47,-24.879,1.402,1.77,.027,iron)
   card(bars,s*.947,.287,-24.875,1.81,.16)
   for(const a of [-1,1])box(.947*s,1.456,-24.856,1.93,.14,.036,steel,0,0,.88*a)
   box(.947*s,1.462,-24.825,.54,.456,.051,black)
   bulb(s*.947,1.465,-24.788,.35,.078,.03,exit?mint:yellow)
   bulb(s*1.938,1.27,-24.891,.048,2.447,.049,exit?mint:yellow)
   box(s*2.367,1.384,-24.94,.362,.519,.105,iron)
   bulb(s*2.367,1.47,-24.871,.244,.085,.045,exit?mint:yellow)
   card(notice,s*2.367,2.13,-24.937,.345,.445)
  }
 }
 gate(true);gate(false)
 const plate=tag=>art(256,128,(g,w,h)=>{
  g.fillStyle='#293b3f';g.fillRect(0,0,w,h);g.fillStyle='#eac057';g.fillRect(0,0,16,h)
  text(g,tag,135,66,78,'#e0e3d8',194)
 })
 const zones=['A-1','B-2','C-3','D-4','E-5','F-6'].map(plate)
 const band=[0x2b807b,0x4572a0,0xad6b3d,0x915450,0x667649,0x6b6284]
 function bottle(x,y,z,sz,k){
  const c=pick([0x599a9b,0x87582b,0xacc7c6,0x746759,0xe4ddd0])
  tube(x,y+.096*sz,z,.061*sz,.192*sz,c)
  tube(x,y+.212*sz,z,.038*sz,.051*sz,k%2?iron:0x954631)
  tube(x,y+.09*sz,z,.063*sz,.074*sz,cream)
 }
 for(const {x,z,w,d,h,kind} of layout){
  const a=Math.max(w,d),b=Math.min(w,d),f=b/2
  const section=(x<0?0:1)+(z<=-8?0:z>=8?4:2),zone=zones[section]
  frame(x,z,w>=d?0:pi/2)
  if(kind==='wall'||kind==='pillar'){
   put(plaster,cube,0,h/2,0,a,h,b,0xffffff)
   box(0,2.035,0,a+.012,.58,b+.014,band[section])
   box(0,.12,0,a+.025,.24,b+.025,iron)
   box(0,h-.29,0,a+.041,.57,b+.041,iron)
   for(const s of [-1,1]){
    card(zone,0,2.037,(f+.012)*s,Math.min(.99,a*.81),Math.min(.49,a*.41),s<0)
    if(kind==='pillar'){
     card(bars,0,.455,(f+.014)*s,a*.95,.14,s<0)
     tube(-.28*s,1.04,(f+.054)*s,.078,.452,red)
     box(-.28*s,1.29,(f+.05)*s,.168,.096,.09,black)
    }else{
     for(let j=0;j<2;j++)tube(0,3.17+j*.116,s*(f+.053),.043,a,j?iron:0x7d4339,0,pi/2)
     for(const side of [-1,1]){
      const u=(a*.5-.54)*side
      tube(u,1.63,s*(f+.043),.031,3.25,iron)
      box(u,1.372,s*(f+.047),.355,.593,.126,steel)
      card(notice,u,1.369,s*(f+.112),.313,.396,s<0)
     }
    }
   }
   continue
  }
  box(0,.12,0,a*.968,.24,b*.92,iron)
  if(kind==='rack'){
   box(0,h-.03,0,a,.105,b,band[section])
   const n=Math.max(1,Math.round(a/.875)),unit=a/n
   for(let i=0;i<n;i++){
    const u=unit*(i+.5)-a/2
    box(u,h*.54,0,unit-.036,h*.92,b-.08,pick([sea,0x78827b,0x868a79]))
    for(const s of [-1,1]){
     box(u,h*.55,s*(f-.024),unit*.863,h*.73,.048,black)
     card(instrument,u,h*.55,s*(f+.003),unit*.793,h*.711,s<0)
     bulb(u+unit*.24,h*.946,f*s,.12,.02,.013,i%3?mint:yellow)
     box(u,.292,s*(f-.02),unit*.728,.09,.057,iron)
    }
   }
   continue
  }
  const top=kind==='bench'?h:1.017
  box(0,top*.53,0,a-.1,top*.86,b-.176,0xb9baaf)
  box(0,top-.043,0,a,.086,b,iron)
  const drawers=Math.max(1,Math.round(a/.74))
  for(let i=0;i<drawers;i++){
   const wi=(a-.19)/drawers,u=wi*(i+.5)-a*.5+.095
   for(const s of [-1,1]){
    box(u,top*.542,(f-.072)*s,wi-.026,top*.686,.052,cream)
    box(u,top*.77,(f-.033)*s,.254,.034,.058,iron)
   }
  }
  if(kind==='hood'){
   box(0,1.7,0,a-.09,1.38,.096,steel)
   box(0,h-.189,0,a,.378,b,0xa7ada3)
   tube(0,(h+4.42)/2,0,.24,4.42-h,steel)
   for(const y of [h+.03,3.1,4.1])tube(0,y,0,.263,.074,iron)
   for(const u of [-1,0,1])box(u*(a*.5-.074),1.59,0,.137,1.187,b-.117,cream)
   for(const s of [-1,1]){
    const u=a*.235
    box(0,h-.23,s*(f-.006),a*.92,.137,.03,iron)
    card(notice,0,h-.197,s*(f+.014),.216,.279,s<0)
    for(const sign of [-1,1]){
     bulb(u*sign,2.06,s*.329,a*.4,.041,.177,0xe5ffff)
     box(sign*u,1.44,s*.088,a*.41,.77,.123,0x638687)
     for(let i=0;i<5;i++)bottle(sign*u-.645+i*.295,top,s*(.357+.17*rand()),.746+rand()*.97,i)
    }
   }
  }else{
   const side=rand()<.5?-1:1
   box(side*1.29,top+.216,0,.741,.432,.73,0x929b93)
   for(const s of [-1,1]){
    box(side*1.29,top+.243,s*.37,.492,.216,.028,black)
    bulb(side*1.29,top+.243,s*.39,.327,.128,.019,0x609b98)
    bulb(side*1.59,top+.178,s*.372,.035,.035,.025,mint)
   }
   box(-side*1.21,top+.051,0,1.54,.099,.762,steel)
   for(let j=0;j<8;j++)bottle(-side*1.21-.625+(j%4)*.375,top+.106,j<4?.187:-.187,.79+rand()*.767,j)
   for(const s of [-1,1]){tube(s*.25,top+.27,0,.041,.54,iron);tube(s*.25,top+.545,0,.038,.207,steel,pi/2)}
  }
 }
 const light=new T.DirectionalLight(0xfff1d6,1.06)
 light.position.set(-3,8,4)
 const back=new T.DirectionalLight(0xd3e9ff,.56)
 back.position.set(4,4,-3)
 const exitHalo=new T.PointLight(0x66ffcf,10,6,1.65)
 exitHalo.position.set(0,2,-23.76)
 root.add(new T.HemisphereLight(0xe7f4ff,0xa9a193,1.62),light,back,exitHalo)
 const c=new T.Color()
 for(const {shape,mat,items} of batches.values()){
  const mesh=new T.InstancedMesh(shape,mat,items.length)
  items.forEach(([m,color],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c.set(color))})
  mesh.computeBoundingSphere();root.add(mesh)
 }
 return root
}

// The same metre-based layout drives scenery, navigation, sight and the map.
const lab={exposure:0,posts:[],layout:[],entryLook:null}
function planLab(){
 const put=(kind,x,z,w,d,h)=>lab.layout.push({kind,x,z,w,d,h})
 for(const row of [-1,0,1])for(const side of [-1,1]){
  const z=row*16,c=side*12
  put('wall',c,z+(side===1?3:-3),7,.4,4.8)
  put('wall',side*17.9,z,.4,6.8,4.8)
  put('rack',side*8.2,z,3.6,1.3,2.4)
  put('hood',side*14.4,z-side*1.75,4.6,1.65,2.45)
  put('bench',side*12,z+side*.64,4.6,1.5,1.13)
  put('bench',side*8.4,z-side*3.18,4.6,1.5,1.13)
  for(const x of [6.2,18.1])put('pillar',side*x,z+side*3.55,.88,.88,4.8)
  // Each sector has independent paths and turning points along both aisles.
  const route=[[4,z+5.45],[12,z+5.45],[20.8,z+5.45],[20.8,z],[20.8,z-5.45],[12,z-5.45],[4,z-5.45],[4,z]].map(([x,y])=>new V(x*side,0,y))
  lab.posts.push(route)
 }
 for(const z of [-8,8]){
  for(const x of [-16,-5.7,5.7,16])put('wall',x,z,7,.4,4.8)
 }
 for(const z of [-15,0,16])put('rack',0,z,3.6,1.3,2.4)
 // Short screens break the long cross-aisle sight lines without closing the lanes.
 for(const [x,z] of [[3.16,13.2],[-3.16,2.85],[3.16,-2.85],[-3.16,-13.2]])put('wall',x,z,.4,3.65,4.8)
 for(const side of [-1,1]){
  put('wall',side*2.66,21.45,.4,6.6,4.8)
  put('hood',side*10,-23.7,4.6,1.65,2.45)
  put('bench',side*11,23.65,4.6,1.5,1.13)
 }
}
function labCollision(){
 for(const list of cityTerrain)list.length=0
 for(const {x,z,w,d,h,kind} of lab.layout){
  const raw=new T.Box3(new V(x-w/2,0,z-d/2),new V(x+w/2,h,z+d/2))
  occluders.push(raw.clone().expandByScalar(.045))
  if(kind==='bench')lowCover.push(raw.clone().expandByScalar(.12).expandByVector(new V(0,.34,0)))
  const b=raw.expandByScalar(bodyRadius)
  fixedWalls.push(b);walls.push(b)
 }
 for(const i of [-1,1])for(const axis of ['x','z']){
  const box=new T.Box3(new V(-26,0,-26),new V(26,5,26))
  if(i<0)box.max[axis]=-24.75
  else box.min[axis]=24.75
  occluders.push(box)
 }
 occluders.push(new T.Box3(new V(-25,4.16,-25),new V(25,5,25)))
 walkLimit=25-bodyRadius;edgeLimit=walkLimit-.03
 buildRoutes()
}
async function loadLab(){
 if(stageLoading||episode.phase!=='escape')return
 await stageLoad('研究所 1F　実験区画',async()=>{
  setupLab(false)
 })
}
function setupLab(resume){
  if(!lab.layout.length)planLab()
  lab.root??=buildLabArt(lab.layout)
  lab.entryLook=resume?{head:0,outfit:0}:{...active}
  if(resume){
   scene.remove(episode.map.root)
   guards.length=0
   lab.lights=scene.children.filter(o=>o.isLight&&o.visible)
  }else{
   closeEscape()
   lab.lights=labSet.lights
  }
  document.body.classList.remove('inShrine')
  document.body.classList.add('inLab','labFilm')
  document.querySelector('header div').innerHTML='<small>EPISODE 02</small><br>研究所・実験区画'
  document.querySelector('aside').firstChild.nodeValue='50 × 50 m '
  for(const o of lab.lights)o.visible=false
  scene.add(lab.root)
  scene.background=new T.Color(0x38444a)
  scene.fog=new T.Fog(0x38444a,13,52)
  labCollision()
  // Reuse the six existing animated soldier rigs, without squad or post logic.
  for(const g of shrineTeam.members){
   scene.add(g.root,g.trace,g.flashMesh);guards.push(g)
  }
  lab.oldLoss=overScreen.querySelector('small').textContent
  overScreen.querySelector('small').textContent='警備兵に発見された'
  resetLab(true)
  labShot(0)
  renderer.render(scene,cam)
  savePoint("lab")
}
function closeLab(){
 document.body.classList.remove('inLab','labFilm')
 scene.remove(lab.root)
 for(const o of lab.lights)o.visible=true
 overScreen.querySelector('small').textContent=lab.oldLoss
 for(const g of guards)g.team=shrineTeam
}
function resetLab(film=false){
 const e=episode
 e.phase=film?'labFilm':'lab';e.elapsed=0
 document.body.classList.toggle('labFilm',film)
 if(overScreen.open)overScreen.close()
 clearStoryEffects();resetLife();resetMotion()
 for(const k of ['head','outfit']){active[k]=lab.entryLook[k];displayPart(k,active[k])}
 cooldown.fill(0);updateBar()
 keys={};autoAttack=false;scattering=false;following=true;queued=false
 p.set(0,0,22);actor.visible=true;actor.rotation.y=Math.PI
 shadow.position.set(0,.024,22);shadow.visible=true
 for(const m of materials)m.opacity=1
 yaw=0;pitch=.069;zoom=goal=1;dist=2.55
 Object.assign(commandNet,{mode:'patrol',heroKnown:false,time:0,reportUntil:0,losses:[],incoming:[],waves:[],searchers:[]})
 guards.forEach((g,i)=>{
  g.equip(['rifle','baton','grenade'][i%3])
  g.team={id:i,members:[g]};g.charmWalk=false
  const route=lab.posts[i],j=[1,4,6,2,3,5][i]
  g.labStep=i%2?1:-1;g.labTarget=(j+g.labStep+8)%8
  const a=route[j],b=route[g.labTarget]
  g.fresh(a,Math.atan2(b.x-a.x,b.z-a.z));g.animate(0)
 })
 lab.exposure=0;labStatus(0)
 last=start=performance.now();count=0
}
function labShot(t){
 const u=ease(t/2.6),v=ease((t-7.25)/3.2),w=ease((t-10.45)/3.3)
 let text
 if(t<2.6){
  storyView(new V(-1.25+u*.8,2+u*.45,24.34),new V(.08,1.25,18),55)
  text='……ここが一階。'
 }else if(t<5.25){
  const a=ease((t-2.6)/2.65)
  storyView(new V(-10.2,1.62,-6.71+a*.4),new V(-4.1-a*3,1.02,-4.32),57)
  text='一人ずつ巡回してる。見つかる前に、物陰へ……。'
 }else if(t<7.25){
  const a=ease((t-5.25)/2)
  storyView(new V(-10.92-a*1.21,1.85,-2.36),new V(-13.04,1.37,.78),54)
  text='実験台の陰なら、身を隠せそう。'
 }else if(t<10.45){
  storyView(new V(1.44-v*1.1,1.46+v*.27,-16.8-v*3.35),new V(0,1.72,-24.96),55-6*v)
  text='あの扉の向こうが、外だ。'
 }else{
  storyView(new V(-.66+w*.37,1.46,19.62+w*.55),new V(0,1.24,22),42)
  text='もう誰にも、私の力は使わせない。\nここから抜け出して、あの神社に帰るんだ。'
 }
 const caption=byId('labCaption')
 if(caption.textContent!==text)caption.textContent=text
}
function labFilmFrame(dt){
 const t=episode.elapsed
 if(t>=14.65)return skipLab()
 locomotion(dt,0,0)
 const head=gestures.rig.Head,q=head.quaternion.clone()
 head.rotateY(t<3?Math.sin(t*2)*.31:.22*(1-ease((t-7)/1.6)))
 head.rotateX(t>10.45?.14-.21*ease((t-10.65)/1.7):0)
 for(const [i,g] of guards.entries()){
  g.previous.copy(g.pos)
  if(i===2)g.pos.x=-4-clamp(t-2.6,0,2.65)*1.15
  g.animate(dt)
 }
 labShot(t);renderer.render(scene,cam);head.quaternion.copy(q)
}
function skipLab(){
 if(episode.phase==='labFilm'&&!stageLoading)resetLab()
}
byId('skipLab').onclick=skipLab
function labStatus(count){
 const left=Math.max(0,2-lab.exposure)
 byId('labHud').classList.toggle('seen',count>0)
 byId('labGoal').textContent=count?'視認中　'+count+'人　　発見まで '+(Math.ceil(left*10)/10).toFixed(1)+' 秒':'北側の非常口へ　　'+Math.ceil(Math.hypot(p.x,p.z+24))+' m'
 byId('labHint').textContent=count?'遮蔽物の陰に隠れろ':'視認2秒 または 警備兵に0.5m以内まで接近で失敗'
 byId('labTimer').style.transform='scaleX('+lab.exposure/2+')'
}
function failLab(){
 life.down=true;keys={};queued=false
 document.body.classList.add('fallen')
 overScreen.showModal();byId('retry').focus()
}
const labViewAngle=60
function checkLabContact(){
 const g=guards.find(g=>g.hp>0&&g.pos.distanceToSquared(p)<=.25+1e-9)
 if(!g)return false
 labEncounter(g,true)
 return true
}
function labEncounter(g,near){
 startEncounter(g,[
  ['警備兵','おい、止まれ！　ここで何をしている？'],
  ['妖狐',near?'……しまった、近づきすぎた。':'……しまった、見つかった！'],
  ['警備兵','脱走したやつだ！　こちら実験区画、対象を発見！']
 ],failLab)
}
function labPatrol(dt,elapsed=dt){
 commandNet.time+=dt
 let seen=0
 for(const [i,g] of guards.entries()){
  g.previous.copy(g.pos)
  g.flash=0;g.seesHero=false
  if(!g.hp){
   g.deadTime+=dt
   if(g.deadTime>=guardRules.bodyTime)g.root.visible=false
  }else if(g.charm>0){
   g.charm=Math.max(0,g.charm-dt)
   if(!g.charm){g.mp=guardRules[g.kind+'MP'];g.stateTo('patrol')}
  }else{
   if(g.state!=='patrol')g.stateTo('patrol')
   const route=lab.posts[i],goal=route[g.labTarget]
   const distance=g.pos.distanceTo(goal)
   if(distance<.04){
    if(Math.random()<.12)g.labStep*=-1
    g.labTarget=(g.labTarget+g.labStep+8)%8
   }else{
    g.move(goal,Math.min(dt*guardRules.patrol,distance),false,true)
   }
   g.seesHero=g.sight().visible
   if(g.seesHero)seen++
  }
  g.animate(dt)
 }
 if(checkLabContact())return
 // Count uninterrupted exposure across all observers, never multiply by head count.
 lab.exposure=seen?Math.min(2,lab.exposure+(lab.exposure>0?elapsed:dt)):0
 labStatus(seen)
 if(lab.exposure>=2-1e-8){
  const nearest=guards.filter(g=>g.seesHero).sort((a,b)=>a.pos.distanceToSquared(p)-b.pos.distanceToSquared(p))[0]
  labEncounter(nearest,false)
 }else if(p.z<=-23.5&&Math.abs(p.x)<=1.94){
  keys={};queued=false
  void startPursuit()
 }
}
function labRadar(ctx){
 ctx.setTransform(3,0,0,3,0,0)
 ctx.fillStyle='#0d1826';ctx.fillRect(0,0,224,224)
 ctx.fillStyle='#354858';ctx.fillRect(7,7,210,210)
 const xy=x=>112+x*4.2
 ctx.save();ctx.beginPath();ctx.rect(7,7,210,210);ctx.clip()
 for(const o of lab.layout){
  ctx.fillStyle=o.kind==='bench'?'#789091':'#111d2b'
  ctx.fillRect(xy(o.x-o.w/2),xy(o.z-o.d/2),o.w*4.2,o.d*4.2)
 }
 const alive=guards.filter(g=>g.hp)
 for(const g of alive){
  if(g.charm)continue
  const x=xy(g.pos.x),z=xy(g.pos.z),angle=labViewAngle*Math.PI/180
  ctx.beginPath();ctx.moveTo(x,z)
  for(let j=0;j<=40;j++){
   const a=g.root.rotation.y+(j/40-.5)*angle
   const v=new V(Math.sin(a),0,Math.cos(a))
   const d=reach(g.pos.clone().setY(1.63),v,guardRules.detection)*4.2
   ctx.lineTo(x+v.x*d,z+v.z*d)
  }
  ctx.closePath()
  ctx.fillStyle=g.seesHero?'#ff474864':'#ffc57632';ctx.fill()
  if(tuning.mapRange){
   ctx.beginPath();ctx.arc(x,z,guardRules.detection*4.2,0,2*Math.PI);ctx.strokeStyle='#fda97077';ctx.stroke()
  }
 }
 ctx.restore()
 ctx.fillStyle='#75ffcb';ctx.fillRect(103,5,18,5)
 ctx.font='bold 10px monospace';ctx.fillText('EXIT',100,20)
 function mark(o,c){
  ctx.save();ctx.translate(xy(o.position.x),xy(o.position.z));ctx.rotate(-o.rotation.y)
  ctx.beginPath();ctx.moveTo(0,7);ctx.lineTo(-5,-5);ctx.lineTo(0,-3);ctx.lineTo(5,-5);ctx.closePath()
  ctx.fillStyle=c;ctx.strokeStyle='#0b151e';ctx.lineWidth=1;ctx.fill();ctx.stroke();ctx.restore()
 }
 for(const g of alive)mark(g.root,g.charm?'#ea90f4':'#ff7968')
 for(const s of squad)if(s.live)mark(s.root,'#ff8bde')
 mark(actor,'#64ffe0')
}

// Swap the atlas only for the night mission. The day atlas and all material
// colours remain recoverable; the draw-distance shader stays attached.
let nightCity=null
function makeNightAtlas(day){
 const g=cityCanvas(2048),random=cityRandom(9823)
 g.drawImage(day.image,0,0)
 g.globalCompositeOperation='multiply'
 g.fillStyle='#657ca5';g.fillRect(0,0,2048,2048)
 g.globalCompositeOperation='source-over'
 for(const i of [0,4,7,9,13,18,21]){
  const x=(i%8)*256,y=(i>>3)*256
  const w=[152,178,131][i>>3],h=i<16?129:145
  const cols=i<8?2:3,width=(w-12)/cols
  g.save();g.translate(x,y)
  g.beginPath();g.rect(1,1,254,254);g.clip()
  g.shadowColor='#ffa44ab0';g.shadowBlur=29
  g.fillStyle='#ffae6335';g.fillRect((256-w)/2,54,w,h)
  for(let j=0;j<cols;j++){
   const dx=(256-w)/2+8+j*width
   if(j&&random()<.23)continue
   const gradient=g.createLinearGradient(0,63,0,54+h)
   gradient.addColorStop(0,'#f4ac64')
   gradient.addColorStop(.39,i%2?'#fff4bc':'#ffdc9b')
   gradient.addColorStop(1,i%2?'#dba369':'#b87043')
   g.fillStyle=gradient;g.fillRect(dx,63,width-6,h-14)
   g.shadowBlur=0
   if(random()<.62){
    g.fillStyle='#75463455'
    for(let x=dx+4;x<dx+width-6;x+=7)g.fillRect(x,63,2,h-14)
   }
   g.fillStyle='#48382fce';g.fillRect(dx,100,width-6,3)
   g.fillStyle='#594335aa';g.fillRect(dx,63,width-6,5+random()*22)
  }
  g.restore()
 }
 return cityTexture(g.canvas)
}
function makeNightLights(){
 const group=new T.Group()
 const sources=placements.filter(o=>o.name==='lamp').map(o=>({
  x:o.x+Math.sin(o.angle)*1.49,z:o.z+Math.cos(o.angle)*1.49,y:5.83,a:o.angle
 }))
 for(const [x,z] of parkLamps)sources.push({x:PARK.x+x,z:PARK.z+z,y:3.86,a:0,park:true})
 function glow(stops){
  const g=cityCanvas(128),radial=g.createRadialGradient(64,64,0,64,64,64)
  for(const [u,c] of stops)radial.addColorStop(u,c)
  g.fillStyle=radial;g.fillRect(0,0,128,128)
  return new T.MeshBasicMaterial({map:cityTexture(g.canvas),transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false})
 }
 function batch(geometry,material,place){
  const mesh=new T.InstancedMesh(geometry,material,sources.length),obj=new T.Object3D()
  sources.forEach((s,i)=>{place(obj,s);obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix)})
  mesh.computeBoundingSphere();group.add(mesh)
 }
 batch(new T.SphereGeometry(1,10,7),new T.MeshBasicMaterial({color:0xffefb9,fog:false}),(o,s)=>{
  o.position.set(s.x,s.y,s.z);o.rotation.y=s.a
  if(s.park)o.scale.set(.206,.215,.206);else o.scale.set(.129,.072,.255)
 })
 const halo=glow([[0,'#fff3bcc0'],[.15,'#ffd48667'],[.42,'#ffaa4527'],[1,'#ff913800']])
 halo.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
    vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0.,0.,0.,1.);
    mvPosition.xy += position.xy;
    mvPosition.z += 0.24;
    gl_Position = projectionMatrix * mvPosition;`)
 }
 batch(new T.PlaneGeometry(2.85,2.85),halo,(o,s)=>o.position.set(s.x,s.y,s.z))
 const pool=glow([[0,'#ffca8259'],[.35,'#ffbb7546'],[.69,'#ffa76521'],[1,'#ff963000']])
 batch(new T.PlaneGeometry(),pool,(o,s)=>{
  const size=s.park?6.6:9.2
  o.rotation.x=-Math.PI/2;o.position.set(s.x,.029,s.z);o.scale.set(size,size,1)
 })
 return group
}
function setCityNight(on){
 if(!nightCity){
  if(!on)return
  const materials=new Map()
  let facade
  cityRoot.traverse(o=>{
   if(!o.material)return
   for(const m of [o.material].flat()){
    if(m.name==='District facade atlas')facade=m
    else if(m.isMeshBasicMaterial||m.isLineBasicMaterial)materials.set(m,m.color.clone())
   }
  })
  const lights=makeNightLights()
  cityRoot.add(lights)
  nightCity={materials,lights,facade,day:facade.map,night:makeNightAtlas(facade.map),active:false}
 }
 const n=nightCity
 if(n.active===on)return
 n.active=on;n.lights.visible=on
 cityRoot.getObjectByName('City sky').material.uniforms.nightSky.value=on
 n.facade.map=on?n.night:n.day
 const tint=new T.Color(0x7b91bb)
 for(const [mat,day] of n.materials){
  mat.color.copy(day)
  if(on)mat.color.multiply(tint)
 }
 if(on){
  n.background=scene.background;n.fog=scene.fog
  scene.background=new T.Color(0x192c4c);scene.fog=new T.FogExp2(0x213755,.024)
  const sky=scene.children.find(o=>o.isHemisphereLight)
  n.sky=sky;n.daylight=[sky.color.clone(),sky.groundColor.clone(),sky.intensity,sun.color.clone(),sun.intensity]
  sky.color.set(0xadc8ff);sky.groundColor.set(0x687ea9);sky.intensity=1.59
  sun.color.set(0xa9c9ff);sun.intensity=.96
 }else{
  scene.background=n.background;scene.fog=n.fog
  const [top,base,i,col,k]=n.daylight
  n.sky.color.copy(top);n.sky.groundColor.copy(base);n.sky.intensity=i
  sun.color.copy(col);sun.intensity=k
 }
}

const pursuit={active:false,intro:false,time:0}
async function prepareCity(withPeople){
 if(!districtReady){
  sidewalks=pedestrianNetwork()
  buildRoutes()
  await loadDistrict()
  districtReady=true
 }
 if(withPeople&&!citizenModels){
  await loadCitizens()
 }
}
async function startPursuit(){
 if(stageLoading||episode.phase!=='lab')return
 await stageLoad('第二話　研究所正門　／　夜間',async()=>{
  await setupPursuit(false)
 })
 gateDialogue()
}
async function setupPursuit(resume){
  pursuit.look=resume?{head:0,outfit:0}:{...active}
  if(!resume)leaveEpisode()
  pursuit.originalLook={...active}
  await prepareCity(false)
  pursuit.active=true
  setCityNight(true)
  // Local entrance light keeps the sentry legible against the steel doors.
  pursuit.entryLight??=new T.PointLight(0xffe0b8,7.8,6.4,1.8)
  pursuit.entryLight.position.set(LAB.x-3.68,2.83,LAB.z+10.32)
  scene.add(pursuit.entryLight)
  pursuit.heading=document.querySelector('header div').innerHTML
  document.querySelector('header div').innerHTML='<small>EPISODE 02　 /　 NIGHT</small><br>封鎖街区・逃走'
  pursuit.oldLoss=overScreen.querySelector('small').textContent
  overScreen.querySelector('small').textContent='逃走失敗　／　研究所正門から再開'
  document.body.classList.add('pursuit')
  resetPursuit(true)
  warmDistrict()
  if(!resume)savePoint('gate')
}
function gateDialogue(){
 startEncounter(pursuit.gate,[
  ['門番','止まれ！　……お前、地下にいたはずじゃ……！'],
  ['門番','本部、こちら研究所正門！　対象が逃走した！　至急、応援を頼む！'],
  ['妖狐','まずい、もう増援が来る……！'],
  ['妖狐','公園まで走ろう。木立の中なら追っ手をまける！']
 ],beginPursuit)
}
function resetPursuit(intro=false){
 pursuit.time=0;pursuit.intro=intro

 clearStoryEffects();resetLife();resetMotion();resetCitizens()
 cooldown.fill(0);updateBar()
 keys={};autoAttack=false;queued=false;following=true;scattering=false
 for(const k of ['head','outfit']){active[k]=pursuit.look[k];displayPart(k,active[k])}
 p.set(LAB.x-2.25,0,LAB.z+10.55)
 shadow.position.copy(p).setY(.024);actor.visible=shadow.visible=true
 for(const m of materials)m.opacity=1
 actor.rotation.y=-2.28
 resetGuard()
 const guard=pursuit.gate=postGuards.find(g=>g.post.label==='研究所')
 guard.root.rotation.y=Math.atan2(p.x-guard.pos.x,p.z-guard.pos.z)
 guard.stateTo('detect')
 guard.animate(0)
 byId('radar').setAttribute('aria-expanded','false')
 pursuit.signaled=false
 if(!intro)beginPursuit()
 last=start=performance.now();count=0
}
function signalGate(){
 if(pursuit.signaled)return
 pursuit.signaled=true
 const v=config.vol
 if(v.master*v.enemy&&window.AudioContext){
  const ctx=pursuit.audio??=new AudioContext()
  for(const [delay,freq] of [[0,980],[.12,1270]]){
   const a=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+delay
   a.frequency.value=freq;gain.gain.setValueAtTime(0,t)
   gain.gain.linearRampToValueAtTime(.1*v.master*v.enemy/10000,t+.008)
   gain.gain.linearRampToValueAtTime(0,t+.089)
   a.connect(gain).connect(ctx.destination);a.start(t);a.stop(t+.09)
  }
 }
 beginAssault(p,true)
 commandNet.last.copy(p)
 commandNet.reportUntil=commandNet.waves.at(-1)?.at||2
}
function beginPursuit(){
 if(!pursuit.active||stageLoading&&pursuit.intro)return
 signalGate()
 pursuit.intro=false
 document.body.classList.remove('labFilm')
 yaw=-1.73;pitch=.09;actor.rotation.y=yaw+Math.PI;zoom=goal=1;dist=3.6
 keys={};last=start=performance.now();count=0
 updateDestination()
}
function updateDestination(){
 const x=PARK.x-p.x,z=PARK.z-p.z
 const d=Math.hypot(Math.max(0,Math.abs(x)-9.9),Math.max(0,Math.abs(z)-7.65))
 const direction=Math.atan2(-x,-z)-yaw
 byId('parkArrow').style.transform='rotate('+(-direction)+'rad)'
 byId('parkRange').textContent=Math.ceil(d)+' m'
 if(!d&&!life.down){
  void startParkFinale()
 }
}
function endPursuit(){
 pursuit.active=pursuit.intro=false
 document.body.classList.remove('labFilm','pursuit')

 document.querySelector('header div').innerHTML=pursuit.heading
 overScreen.querySelector('small').textContent=pursuit.oldLoss
 for(const k of ['head','outfit']){active[k]=pursuit.originalLook[k];displayPart(k,active[k])}
 scene.remove(pursuit.entryLight)
 setCityNight(false)
}

// The search party is staged separately from the ordinary street patrols.
const parkFinale={active:false}
function offerContact(dad,dt,offer){
 dad.offer=clamp((dad.offer||0)+(offer?1:-1)*dt*2.4,0,1)
 const u=ease(dad.offer)
 dad.card.visible=u>.38
 if(!u)return
 const axis=new V(0,1,0)
 for(const [bone,x,y] of [[dad.arm,.32,-.72],[dad.elbow,.4,.02]]){
  const dir=new V(x,y,-1).normalize().applyQuaternion(bone.getWorldQuaternion(new T.Quaternion()).invert())
  bone.quaternion.multiply(new T.Quaternion().slerp(new T.Quaternion().setFromUnitVectors(axis,dir),u))
 }
}
const underTree=[
 ['妖狐','はあっ、はあっ……。足音が遠ざかってく。……まけた？','hide'],
 ['立花日和','あの……大丈夫ですか？　木の陰で、ずっと震えてたから……。','girl'],
 ['妖狐','っ……！　お願い、誰も呼ばないで。','fox'],
 ['立花日和','うん、わかった。……手、冷たいね。私の上着、貸そうか？','girl'],
 ['妖狐','（この子の姿なら、兵士の前を歩いても気づかれない。でも……）','fox'],
 ['立花日和','一人で帰れる？　よかったら、途中まで一緒に行こうよ。','girl'],
 ['妖狐','（私を助けようとしてくれたのに。……でも、もうあの檻には戻りたくない。）','fox'],
 ['妖狐','……ごめんね。','fox']
]
const stolenFace=[
 ['立花日和','えっ……？　公園は？　さっきまで、あの木の下に……。','wide'],
 ['立花日和','ここ、どこなの？　あなた、何をしたの？','girl'],
 ['妖狐','ここは私が見せている夢。私にはね、「姿奪い」っていう術があるの。','fox'],
 ['妖狐','ここで口づけをすると、その人の顔も、声も、着ている服も……全部、私のものになる。','fox'],
 ['立花日和','待ってよ。じゃあ……私はどうなるの？','girl'],
 ['妖狐','……ほかに逃げる方法が、思いつかないの。','fox']
]
const parkInquiry=[
 ['妖狐','（声まで、あの子の声だ……）','alone'],
 ['兵士','そこの君、ちょっといいか。……おい、そっちの茂みも見てくれ。','search'],
 ['兵士','白い髪で、頭に獣の耳が生えた女を見なかったか？','soldier'],
 ['妖狐','い、いいえ。誰も見てません。','fox'],
 ['兵士','そうか。後で事情を聞くかもしれない。念のため、名前を教えてくれるか？','soldier'],
 ['妖狐','…………。','fox'],
 ['妖狐','（しまった。姿は奪えても、記憶までは奪えない。この子の名前なんて……！）','fox'],
 ['兵士','……どうした？　自分の名前だぞ？','soldier'],
 ['父親','日和！　……日和、こんなところにいたのか！','arrival'],
 ['妖狐','（ひより……？　私のこと？）','fox'],
 ['父親','すみません。立花日和の父です。娘が何かしましたか？','father'],
 ['兵士','いえ。白髪で、獣のような耳のある女を捜しています。娘さんに見かけなかったか伺っただけです。','soldier'],
 ['父親','でしたら、こちらが私の連絡先です。……日和、手が冷えきってるじゃないか。','father'],
 ['父親','もう遅いですし、続きは明日、うちに来ていただけませんか。','father'],
 ['兵士','わかりました。……お二人とも、気をつけてお帰りください。','soldier'],
 ['父親','さあ、日和。帰ろう。','father'],
 ['妖狐','……うん。','fox']
]
function parkPoint(x,y,z){return new V(PARK.x-7+x,y,PARK.z+2.5+z)}
async function startParkFinale(){
 const f=parkFinale
 if(f.active)return
 f.active=true;savePoint('park')
 await stageLoad('第二話　公園　／　木陰',async()=>{
  clearGrenades();clearSquad(true);resetCast();resetMotion()
  tickFX(performance.now()+2000);tickHits(1)
  p.copy(parkPoint(0,0,0));actor.rotation.y=1.13
  for(const type of ['head','outfit'])displayPart(type,active[type]=0)
  for(const m of materials)m.opacity=1
  shadow.position.copy(p).setY(.024);actor.visible=shadow.visible=true
  resetGuard(true)
  f.pair=postGuards.slice(0,2)
  for(const g of f.pair)g.root.visible=false
  if(!f.girl){
   const girl=f.girl={...hiyoriParts}
   createDouble(girl,2);dress(girl);girl.ring.visible=false
   const model=await fatherModel()
   const body=model.create()
   f.dad=pedestrianRig(body,...['Walk','Run'].map(n=>T.AnimationClip.findByName(model.animations,n)))
   const dad=f.dad
   dad.arm=body.getObjectByName('ArmR');dad.elbow=body.getObjectByName('ElbowR')
   dad.card=new T.Mesh(new T.BoxGeometry(.14,.09,.009),new T.MeshBasicMaterial({color:0xfff4d9}))
   dad.card.position.y=.405;dad.elbow.add(dad.card)

   const shade=shadow.clone();shade.position.set(0,.025,0)
   f.dad.root=new T.Group();f.dad.root.add(body,shade)
   f.light=new T.PointLight(0xffdfbf,6,7,1.7)
   f.light.position.copy(parkPoint(1,2.7,1.9))
  }
  scene.add(f.light,f.dad.root,f.girl.root)
  f.dad.root.visible=f.girl.root.visible=false
  f.dad.walk.reset().play()
  f.girl.actions.Walk.paused=false
  f.time=f.age=0;f.mode='hide'
  f.girl.root.position.copy(parkPoint(3.4,0,.18))
  f.girl.root.rotation.y=-1.72
  f.dad.root.position.copy(parkPoint(4.9,0,0))
  f.dad.root.rotation.y=-1.52
 })
 startEncounter(f.pair[0],underTree,()=>{
  f.mode='dream';f.age=0;f.girl.root.visible=false;spellAudio(true)
  playCue('swish')
  cut.enemy.visible=cut.enemyShade.visible=false
  for(const o of cut.effects)o.visible=false
  cut.cast.forEach((s,i)=>{
   s.root.visible=i<2
   if(i<2){Object.assign(s,i?hiyoriParts:{head:0,outfit:0});dress(s)}
  })
  startEncounter(f.pair[0],stolenFace,()=>{
   f.mode='take'
   startTakeCut({look:hiyoriLook})
  })
 })
}
function questionAtPark(){
 const f=parkFinale
 f.mode='question';f.age=0
 life.hp=life.max
 for(const type of ['head','outfit'])displayPart(type,active[type]=hiyoriParts[type])
 transformFX('head',null,false);transformFX('outfit')
 f.pair.forEach((g,i)=>{
  g.fresh(parkPoint(4.5+i,0,-.94-i*.31),-Math.PI/2)
  g.root.visible=false
 })
 startEncounter(f.pair[0],parkInquiry,()=>{
  f.mode='leave';f.age=0
  dadDepartureStart(f)
  document.body.classList.add('parkLeaving')
 })
}
function dadDepartureStart(f){
 // Also start side by side when the questioning was skipped.
 f.dad.root.position.copy(parkPoint(.84,0,.36))
}
function finishParkFinale(){
 const f=parkFinale
 f.active=false;keys={}
 scene.remove(f.light,f.girl.root,f.dad.root)
 document.body.classList.remove('parkLeaving')
 cam.fov=62;cam.updateProjectionMatrix()
 endPursuit()
 if(replayState?.number===2)return endReplay()
 unlockHiyori()
 savePoint('home')
 void enterHome(true)
}
function dreamDialogueFrame(f,shot){
 cut.gate(f.time)
 for(const [i,s] of cut.cast.slice(0,2).entries()){
  specialPose(s,0,5.2+.35*Math.sin(f.time+i))
  s.root.position.set(i?.82:-.82,0,0)
  s.root.rotation.y=i?-1.36:1.36
  s.tools.turn(s.rig.Head,.06,i&&talkIndex===0?.57*Math.sin(f.age*3):0,.05*Math.sin(f.time))
 }
 const side=shot==='girl'?1:-1
 if(shot==='wide')storyView(new V(0,1.65,3.5),new V(0,.92,0),43)
 else storyView(new V(-.58*side,1.55,1.33),new V(.7*side,1.27,0),34)
 renderer.render(cut.stage,cam)
}
function parkFinaleFrame(now){
 const f=parkFinale,dt=clamp((now-last)/1000,0,.1)
 last=now;f.age+=dt;f.time+=dt;commandNet.time+=dt
 // Keep gameplay clocks and background patrols running without restarting combat.
 tickPower(dt);tickHits(dt);advanceCast(dt);tickFX(now)
 for(const team of patrols){
  patrol(team,dt)
  team.members.forEach((g,i)=>{
   g.previous.copy(g.pos)
   approachReport(g,slotAt(team.center,i),guardRules.patrol,dt)
   g.animate(dt)
  })
 }
 if(f.mode==='take')return advanceSpecial(dt)
 const shot=talkLines[talkIndex]?.[2]
 if(f.mode==='dream')return dreamDialogueFrame(f,shot)
 const {girl,dad,pair}=f,depart=f.mode==='leave',hide=f.mode==='hide'

 const view=(eye,look,fov)=>storyView(parkPoint(...eye),parkPoint(...look),fov)
 const walk=(root,x,speed)=>{
  const before=root.position.x
  root.position.x+=clamp(PARK.x-7+x-before,-dt*speed,dt*speed)
  const distance=Math.abs(before-root.position.x)
  if(distance>0&&(root===girl.root||root===dad.root||root===actor)){
   const father=root===dad.root
   const gait=father?dad:girl
   gait.stepLeft=(gait.stepLeft??.17)-distance
   if(gait.stepLeft<=0){
    gait.stepLeft+=father?.63:.56
    gait.side=1-(gait.side||0)
    const a=pedestrianSteps[(father?2:0)+gait.side],v=config.vol
    a.volume=v.master*v.steps*.8/10000
    a.playbackRate=father?.87:1.04
    if(a.volume){a.currentTime=0;a.play().catch(()=>{})}
   }
  }
  return distance
 }
 let travel=0
 if(hide){
  low=talkIndex===0?1:Math.max(0,low-dt*1.3)
  girl.root.visible=talkIndex>0
  const moving=girl.root.visible&&walk(girl.root,1.32,1.35)>.0001
  girl.actions.Walk.setEffectiveWeight(moving?1:0)
  girl.actions.Idle.setEffectiveWeight(moving?0:1)
  girl.anim.update(dt)
  if(shot==='hide')view([1.43,1.39,2.92],[-.34,.76,0],41)
  else if(shot==='girl'){
   const x=girl.root.position.x-PARK.x+7
   view([x-1.5,1.51,1.55],[x-.14,1.17,.18],37)
  }
 }else{
  low=0
  if(talkIndex>=1||depart)pair.forEach((g,i)=>{
   g.root.visible=true;g.previous.copy(g.pos)
   walk(g.root,i?3.35:1.98,2.1)
   g.root.rotation.y=i?-1.5+.74*Math.sin(f.time*1.8):-1.09
   g.animate(dt)
  })
  dad.root.visible=depart||talkIndex>=parkInquiry.findIndex(l=>l[2]==='arrival')
  if(dad.root.visible){
   const moving=walk(dad.root,depart?7:.84,depart?1.46:2.05)
   dad.root.position.z=PARK.z+2.5+.36*(depart?1:ease((PARK.x-4.1-dad.root.position.x)/2))
   dad.walk.setEffectiveTimeScale(moving>.0001?(depart?1.46:2.05)*dad.walk.getClip().duration/1.26:0)
   dad.walk.setEffectiveWeight(moving>.0001?1:Math.max(0,dad.walk.getEffectiveWeight()-dt*6))
   if(dad.base){dad.arm.quaternion.copy(dad.base[0]);dad.elbow.quaternion.copy(dad.base[1])}
   dad.anim.update(dt)
   dad.base=[dad.arm.quaternion.clone(),dad.elbow.quaternion.clone()]
   dad.root.rotation.y=depart?1.57: moving? -1.57:shot==='father'&&talkIndex<14?2.85:-2.04
   dad.body.rotation.x=.014*Math.sin(f.time*2)
   offerContact(dad,dt,!depart&&talkIndex===12)
  }
  if(depart){
   actor.rotation.y=1.57
   travel=walk(actor,6,1.47)
   shadow.position.copy(p).setY(.024)
   const x=p.x-PARK.x+7
   view([x-2.67,1.63,1.09],[x+.64,.94,.16],43)
   if(f.age>=3.96)return finishParkFinale()
  }else if(shot==='alone')view([2.13,1.4,1.23],[0,1.02,0],42)
  else if(shot==='search'||shot==='arrival')view([2.65,1.68,3.22],[1.72,1.06,0],66)
  else if(shot==='soldier'){
   const x=pair[0].pos.x-PARK.x+7
   view([x-1.55,1.61,-.31],[x-.1,1.36,-.94],38)
  }else if(shot==='father')view([3.2,1.56,1.31],[.85,1.25,.31],42)
 }
 if(!depart){
  actor.rotation.y=hide?1.29:dad.root.visible?1.12:2.02
  if(shot==='fox')view([1.49,1.54,hide?.77:-.48],[0,1.28-.38*low,0],39)
 }
 locomotion(dt,travel/(dt||1),travel)
 if(shot==='fox'&&!depart)gestures.rig.Head.rotateX(.14+.04*Math.sin(f.time*3))
 renderDistrict()
}

// Tachibana apartment. All solids are in metres, +Z faces the dining table.
function buildHomeArt(){
 const stage=new T.Scene(),blocks=[],bed=new V(-1.55,.51,-2.29),door=new V(1.84,0,-2.7)
 stage.background=new T.Color(0xe1c8ac)
 const walnut=0x754433,oak=0xa66d46,honey=0xc68e61,iron=0x463831,brass=0xc39864,
  cream=0xe8dbbf,teal=0x497574,red=0xa44737,linen=0xf6eee0,steel=0x898682,pi=Math.PI
 let seed=2081
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const batches=new Map(),obj=new T.Object3D(),cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,16),
  orb=new T.SphereGeometry(1,16,10),shade=new T.CylinderGeometry(.4,1,1,18)
 function put(shape,x,y,z,w,h,d,c,rx=0,ry=0,rz=0){
  obj.position.set(x,y,z);obj.rotation.set(rx,ry,rz);obj.scale.set(w,h,d);obj.updateMatrix()
  if(!batches.has(shape))batches.set(shape,[])
  batches.get(shape).push([obj.matrix.clone(),new T.Color(c)])
 }
 const box=(...args)=>put(cube,...args),ball=(...args)=>put(orb,...args)
 const tube=(x,y,z,r,h,c,rx=0,rz=0)=>put(cyl,x,y,z,r,h,r,c,rx,0,rz)
 function tex(w,h,draw,lit=false){
  const el=document.createElement('canvas');el.width=w;el.height=h
  const g=el.getContext('2d');draw(g,w,h)
  const image=g.getImageData(0,0,w,h)
  for(let i=0;i<image.data.length;i+=4){
   const n=(rnd()+rnd()-1)*18
   for(let j=0;j<3;j++)image.data[i+j]+=n
  }
  g.putImageData(image,0,0)
  const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return lit?new T.MeshBasicMaterial({map}):new T.MeshLambertMaterial({map})
 }
 const plane=new T.PlaneGeometry()
 function panel(x,y,z,w,h,m,ry=0,rx=0){
  const mesh=new T.Mesh(plane,m)
  mesh.position.set(x,y,z);mesh.rotation.set(rx,ry,0);mesh.scale.set(w,h,1)
  stage.add(mesh)
 }
 function fade(g,w,h){
  for(const grad of [g.createLinearGradient(0,0,0,h),g.createLinearGradient(0,0,w,0)]){
   for(const [k,c] of [[0,'#301a105f'],[.13,'#301a1000'],[.8,'#301a1000'],[1,'#20120688']])grad.addColorStop(k,c)
   g.fillStyle=grad;g.fillRect(0,0,w,h)
  }
 }
 const paper=tex(1536,576,(g,w,h)=>{
  g.fillStyle='#ebd6b5';g.fillRect(0,0,w,h)
  for(let y=0;y<=h;y+=36)for(let x=y%72?24:0;x<=w;x+=48){
   g.save();g.translate(x,y);g.beginPath()
   g.moveTo(0,-32);g.bezierCurveTo(4,-14,39,-7,0,32);g.bezierCurveTo(-39,-7,-4,-14,0,-32)
   g.lineWidth=2;g.strokeStyle='#be8e605e';g.stroke()
   g.fillStyle='#ba774733'
   for(let i=0;i<4;i++){g.rotate(pi/2);g.beginPath();g.ellipse(0,7,4,8,0,0,2*pi);g.fill()}
   g.restore()
  }
  fade(g,w,h)
 })
 panel(0,1.5,-3,8,3,paper);panel(0,1.5,3,8,3,paper,pi)
 for(const s of [-1,1]){
  panel(4*s,1.5,0,6,3,paper,-s*pi/2)
  for(const y of [.07,2.94]){
   const c=y<1?walnut:cream
   box(3.966*s,y,0,.069,.14,6,c);box(0,y,2.966*s,8,.14,.069,c)
  }
 }
 box(0,3.06,0,8,.12,6,cream)
 const rug=tex(512,384,(g,w,h)=>{
  g.fillStyle='#9e4940';g.fillRect(0,0,w,h)
  for(const k of [4,9,35,40,45]){
   g.strokeStyle=k===35?'#502f2d':'#ebbb83';g.lineWidth=3;g.strokeRect(k,k,w-2*k,h-2*k)
  }
  for(let x=22;x<w;x+=26)for(let y=22;y<h;y+=26){
   g.save();g.translate(x,y);g.rotate(pi/4);g.fillStyle=(x+y)%52===44?'#d79562':'#512c33'
   g.fillRect(-5,-5,10,10);g.restore()
  }
  fade(g,w,h)
 })
 panel(-1.22,.005,1.88,2.82,1.99,rug,0,-pi/2)
 panel(1.84,.005,-2.53,1.04,.59,rug,0,-pi/2)
 // Opaque ground glass, with diffuse light and condensation along the bottom.
 const panes=tex(512,384,(g,w,h)=>{
  const sky=g.createLinearGradient(0,0,0,h)
  sky.addColorStop(0,'#859097');sky.addColorStop(.39,'#bcc6c5');sky.addColorStop(1,'#728080')
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  for(let i=0;i<2400;i++){
   const x=rnd()*w,y=h-rnd()**2*h
   g.fillStyle='#40575d38';g.fillRect(x,y,1+rnd(),1+rnd()*4)
   g.fillStyle='#ffffff54';g.fillRect(x,y,1,1)
  }
  for(let x=0;x<w;x++)if(x<128||x>390){
   g.fillStyle='rgba(129,119,109,'+(.57+.27*Math.sin(x*.18))+')';g.fillRect(x,0,1,h)
  }
 },true)
 panel(-2.08,1.79,-2.958,2.16,1.43,panes)
 for(const x of [-3.16,-2.08,-1])box(x,1.79,-2.91,.064,1.5,.09,linen)
 for(const y of [1.08,2.14,2.5])box(-2.08,y,-2.91,2.24,.06,.09,linen)
 box(-2.08,1.055,-2.823,2.39,.075,.34,cream)
 tube(-2.08,2.61,-2.765,.028,2.7,walnut,0,pi/2)
 for(const s of [-1,1])for(let i=0;i<5;i++){
  const x=-2.08+s*(1.228-i*.065)
  box(x,1.863,-2.76+i%2*.036,.077,1.43,.049,i%2?0xdeceae:linen)
 }
 tube(-1.43,1.186,-2.752,.095,.19,red)
 tube(-1.43,1.26,-2.752,.108,.043,0xdf8b62)
 for(let i=0;i<11;i++)ball(-1.43+Math.cos(i*2.4)*.077,1.35+i*.013,-2.75+Math.sin(i*2.4)*.06,.05,.132,.024,i%2?0x698742:0x446946,.34,i*2.4,.87)
 // Iron bed with a tucked sheet, striped eiderdown and pillow.
 const bedBounds=[-2.62,-2.83,-.48,-1.75]
 blocks.push(bedBounds)
 box(-1.55,.316,-2.29,2.09,.108,1,iron)
 box(-1.55,.435,-2.29,2.04,.15,.99,cream)
 for(const s of [-1,1]){
  const x=-1.55+s*1.04,h=s<0?.91:.71
  for(const k of [-1,1]){
   tube(x,h*.5,-2.29+k*.49,.027,h,iron);ball(x,h,-2.29+k*.49,.036,.036,.036,brass)
  }
  tube(x,h-.03,-2.29,.024,.99,iron,pi/2)
  for(let i=-2;i<=2;i++)tube(x,(h+.32)/2,-2.29+i*.16,.013,h-.32,iron)
 }
 ball(-2.286,.556,-2.29,.294,.094,.43,linen,0,.02,-.125)
 box(-.977,.528,-2.29,.867,.066,1.003,0xb98263)
 box(-.977,.403,-1.785,.87,.268,.027,0xad735a)
 for(let i=0;i<4;i++){
  const x=-1.38+i*.23
  box(x,.565,-2.29,.046,.01,1.025,cream);box(x,.416,-1.766,.046,.28,.012,cream)
 }
 ball(-1.386,.595,-2.29,.119,.067,.545,0xe3c9ab,0,-.047)
 // Family calendar, framed mountain print and coat hooks beside the door.
 const print=tex(256,180,(g,w,h)=>{
  g.fillStyle='#ebb994';g.fillRect(0,0,w,h)
  g.fillStyle='#fff2ba';g.beginPath();g.arc(175,55,32,0,7);g.fill()
  for(let k=0;k<4;k++){
   g.fillStyle=['#96758a','#6b7185','#43596b','#293640'][k]
   g.beginPath();g.moveTo(0,h)
   for(let i=0;i<=w;i++)g.lineTo(i,87+k*23+Math.sin(i*.029+k)*19+rnd()*7)
   g.lineTo(w,h);g.fill()
  }
 })
 for(const [x,y,w,h] of [[.45,1.736,.83,.58],[-1.9,1.7,1.5,.88]]){
  const back=x<0,z=back?2.94:-2.94
  box(x,y,z,w+.138,h+.138,.09,walnut)
  box(x,y,z*.984,w+.084,h+.084,.016,cream)
  panel(x,y,z*.98,w,h,print,back?pi:0)
 }
 const calendar=tex(192,256,(g,w,h)=>{
  g.fillStyle='#fff7dd';g.fillRect(0,0,w,h)
  g.fillStyle='#a04631';g.fillRect(0,0,w,21);g.font='bold 56px serif';g.fillText('11',66,79)
  g.font='16px serif'
  for(let i=0;i<30;i++){g.fillStyle=i%7?'#362620':'#a3442c';g.fillText(i+1,10+i%7*25,118+26*Math.floor(i/7))}
 })
 panel(-.52,1.629,-2.987,.4,.55,calendar)
 box(1.84,1.1,-2.929,1.18,2.2,.136,walnut)
 box(1.84,1.063,-2.857,1.023,2.09,.012,0x181a20)
 const hinge=new T.Group()
 hinge.position.set(2.35,0,-2.808)
 stage.add(hinge)
 const doorStart=batches.get(cube).length,knobStart=batches.get(cyl).length
 box(1.84,1.063,-2.846,1.023,2.09,.052,oak)
 for(let i=0;i<8;i++)box(1.395+i*.127,1.066,-2.815,.118,2.06,.014,i%2?0x986040:0x9c6645)
 tube(1.84,1.523,-2.795,.024,.04,brass,pi/2)
 box(1.45,1,-2.779,.08,.212,.05,iron);box(1.51,1.037,-2.723,.207,.037,.045,brass)
 // Keep the door leaf batched separately so it can pivot around its right jamb.
 const local=new T.Matrix4().makeTranslation(-hinge.position.x,0,-hinge.position.z)
 for(const [shape,start] of [[cube,doorStart],[cyl,knobStart]]){
  const items=batches.get(shape).splice(start)
  const leaf=new T.InstancedMesh(shape,new T.MeshLambertMaterial(),items.length)
  items.forEach(([m,c],i)=>{leaf.setMatrixAt(i,m.premultiply(local));leaf.setColorAt(i,c)})
  hinge.add(leaf)
 }
 box(2.875,1.79,-2.904,.735,.104,.12,walnut)
 for(const x of [2.65,2.88,3.11])tube(x,1.8,-2.811,.018,.14,brass,pi/2)
 ball(2.65,1.41,-2.81,.116,.389,.067,teal)
 // Kitchen along right wall.
 blocks.push([3.2,-2.88,4,.98])
 box(3.65,.439,-1.362,.682,.867,2.95,cream)
 box(3.62,.895,-1.362,.746,.062,3.02,steel)
 for(let i=0;i<5;i++){
  const z=-2.535+i*.586
  for(const y of [.466,1.965]){
   const x=y<1?3.287:3.57
   if(y>1)box(3.788,y,z,.412,.75,.59,oak)
   box(x,y,z,.05,.733,.572,cream);box(x-.045,y+.192,z+.219,.04,.157,.025,iron)
  }
 }
 for(let i=0;i<15;i++)for(let j=0;j<4;j++)box(3.986,1.015+j*.178,-2.752+i*.198,.025,.171,.191,(i+j)%6?linen:0xb2c4b6)
 box(3.64,.929,-2.22,.492,.018,.714,iron)
 tube(3.85,1.068,-2.22,.019,.282,steel);tube(3.734,1.208,-2.22,.018,.257,steel,0,pi/2)
 box(3.25,.46,-.777,.05,.486,.585,iron);box(3.218,.724,-.777,.04,.036,.57,brass)
 for(const z of [-1.02,-.78,-.54])tube(3.219,.814,z,.031,.06,iron,0,pi/2)
 for(const z of [-.962,-.598])tube(3.572,.94,z,.147,.029,iron)
 ball(3.57,1.037,-.958,.135,.118,.135,cream)
 tube(3.57,1.159,-.958,.04,.04,walnut);tube(3.57,1.067,-1.092,.034,.167,cream,-.9)
 box(3.6,.835,.585,.703,1.66,.76,0xd2c5a7)
 for(const [y,h] of [[.6,1.081],[1.407,.478]]){
  box(3.231,y,.585,.093,h,.751,linen);box(3.161,y+.094,.337,.045,.047,.215,steel)
 }
 box(3.176,1.326,.712,.021,.16,.147,0xf5deb2,.12);ball(3.161,1.371,.72,.013,.023,.023,red)
 // Bookcase with a radio, clock and coloured clothbound books.
 blocks.push([-4,-2.84,-3.394,-.47])
 box(-3.904,1.075,-1.67,.137,2.13,2.31,walnut)
 for(let i=0;i<3;i++){
  const z=-2.421+.75*i
  for(const y of [.37,1.857])box(-3.642,y,z,.467,.602,.737,oak)
  for(const y of [.538,1.673])ball(-3.391,y,z+.269,.029,.029,.029,brass)
  for(let j=0;j<9;j++){
   const h=.189+rnd()*.157,Z=z-.314+.077*j
   box(-3.635,1.145+h/2,Z,.283,h,.069,[teal,red,honey,walnut,cream][(i+j)%5])
   box(-3.49,1.211,Z,.01,.013,.071,brass)
  }
 }
 for(const z of [-2.812,-.528])box(-3.652,1.1,z,.516,2.17,.054,walnut)
 for(const y of [.685,1.115,1.532,2.173])box(-3.651,y,-1.67,.566,.055,2.34,walnut)
 box(-3.646,.878,-1.607,.328,.336,.59,oak)
 box(-3.476,.887,-1.611,.027,.192,.43,iron)
 for(const z of [-1.756,-1.49])tube(-3.45,.89,z,.05,.047,brass,0,pi/2)
 // Low dining table and chairs.
 blocks.push([-2.499,1.28,.073,2.49])
 const seat=new V(.29,0,1.88),seatYaw=-2.71
 blocks.push([-.04,1.56,.62,2.2])
 box(-1.22,.74,1.88,1.62,.082,.944,honey)
 for(const s of [-1,1]){
  const angle=s>0?seatYaw+pi/2:0
  function chair(dx,y,dz,w,h,d,c){
   const pos=new V(dx,y,dz).applyAxisAngle(up,angle)
   box((s>0?seat.x:-2.25)+pos.x,y,1.88+pos.z,w,h,d,c,0,angle)
  }
  for(const k of [-1,1]){
   box(-1.22+s*.69,.356,1.88+k*.374,.066,.72,.066,walnut)
   for(const j of [-1,1])chair(j*.187,.216,k*.19,.033,.43,.033,walnut)
  }
  chair(0,.448,0,.48,.062,.48,oak);chair(s*.213,.712,0,.05,.501,.44,walnut)
  tube(-1.22+s*.429,.854,1.88,.071,.14,linen)
  tube(-1.22+s*.429,.926,1.88,.061,.003,walnut)
 }
 ball(-1.29,.863,1.881,.129,.104,.129,teal)
 tube(-1.29,.973,1.881,.031,.044,brass)
 tube(-1.159,.912,1.881,.032,.18,teal,0,-.785)
 tube(-1.22,2.718,1.88,.009,.565,iron)
 put(shade,-1.22,2.34,1.88,.246,.202,.246,honey)
 ball(-1.22,2.228,1.88,.078,.079,.078,linen)
 // Warm parquet and contact shadows baked once, no shadow passes.
 panel(0,0,0,8,6,tex(1536,1152,(g,w,h)=>{
  g.fillStyle='#653727';g.fillRect(0,0,w,h)
  g.save();g.rotate(-pi/4)
  for(let i=-11;i<12;i++)for(let j=-42;j<48;j++){
   const x=i*192+j*24,y=i*192-j*24
   for(let k=0;k<2;k++){
    g.save();g.translate(x+(k?216:0),y);if(k)g.rotate(pi/2)
    g.fillStyle=['#b57c52','#c68f61','#cf9868','#b98661'][Math.floor(rnd()*4)];g.fillRect(0,0,191.5,23.5)
    for(let m=0;m<10;m++){g.fillStyle='#63301527';g.fillRect(rnd()*85,rnd()*23,rnd()*106,.7)}
    g.restore()
   }
  }
  g.restore()
  for(const [x,z,X,Z] of blocks){
   g.shadowColor='#2d180e';g.shadowBlur=47;g.fillStyle='#22160c80'
   g.fillRect((x+4)*192,(z+3)*192,(X-x)*192,(Z-z)*192)
  }
  g.shadowBlur=0;fade(g,w,h)
  g.transform(1,0,.38,1,0,0)
  for(let k=0;k<2;k++){g.fillStyle='#dbe7eb10';g.fillRect(305+k*124,289,114,261)}
 }),0,-pi/2)
 const mat=new T.MeshLambertMaterial()
 for(const [geometry,items] of batches){
  const mesh=new T.InstancedMesh(geometry,mat,items.length)
  items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
  mesh.computeBoundingSphere();stage.add(mesh)
 }
 const sun=new T.DirectionalLight(0xd5dfed,.48),windowLight=new T.PointLight(0xc8dbeb,1.85,5.4,1.7)
 sun.position.set(-4,6,-5);windowLight.position.set(-1.88,2.28,-2.32)
 const pendant=new T.PointLight(0xffc78e,2.65,5.2,1.5)
 pendant.position.set(-1.22,2.112,1.88)
 stage.add(new T.HemisphereLight(0xe3e6ef,0xc5a894,.78),sun,windowLight,pendant)
 function setNight(night){
  panes.color.set(night?0x425781:0xffffff)
  sun.intensity=night?.09:.48
  windowLight.intensity=night?.22:1.85
  pendant.intensity=night?3.3:2.65
 }
 return {stage,blocks,door,bed,bedBounds,seat,seatYaw,setNight,hinge}
}

const chapters={
 intro:'第一話　木漏れ日の社',cell:'第二話　研究所地下',lab:'第二話　研究所一階',
 gate:'第二話　研究所正門',park:'第二話　夜の公園',home:'閑話　立花家の昼下がり',
 ward:'第四話　病院・医療品の配達',inside:'立花家　自宅',city:'自由散策　立花家の前',hearing:'第三話　事情聴取の準備'
}
const progressKey='kogei.chapter.v1'
const nightKey='kogei.freeNight.v1'
let freeNight=false
// Existing saves predate chapter checkpoints. Only the park ending awarded both items.
let checkpoint=hasLook('head',hiyoriParts.head)&&hasLook('outfit',hiyoriParts.outfit)?'home':
 (collection.head.size||collection.outfit.size?'intro':null)
try{
 const saved=gameStorage.getItem(progressKey)
 if(Object.hasOwn(chapters,saved))checkpoint=saved
 freeNight=['inside','city','hearing','ward'].includes(checkpoint)&&gameStorage.getItem(nightKey)==='1'
}catch{persistent=false}
function savePoint(name){
 checkpoint=name
 try{if(!replayState)gameStorage.setItem(progressKey,name)}catch{persistent=false}
}
function refreshContinue(){
 const button=byId('freePlay')
 button.disabled=!checkpoint
 button.textContent='続きから'
 const status=document.createElement('small')
 status.textContent=fifthTitle()||wardFightTitle()||(risa.state==='hospitalDone'?'第四話　病院・出口へ':risa.state==='visit'?'第四話　佐藤理沙の家':risa.state==='travel'&&checkpoint==='city'?'第四話　理沙の家へ':chapters[checkpoint]||'記録なし')
 button.append(status)
}
function clearProgress(){
 markHearingClear(false);saveRisa('');saveFifth('')
 saveNight(false)
 setCityNight(false)
 for(const type of ['head','outfit']){
  collection[type].clear()
  displayPart(type,active[type]=0)
 }
 for(const [i,s] of squad.entries())Object.assign(s,{selected:!i,head:0,outfit:0,exposed:false})
 remember();saveCollection({head:parts.head[0].id,outfit:parts.outfit[0].id})
 refreshOwnedLooks();savePoint('intro')
}
const home={active:false,room:null}
const homeHint=document.createElement('div')
homeHint.id='homeHint';homeHint.hidden=true;document.body.append(homeHint)
const afternoon=[
 ['父親','日和、起きてるか？　……卵、もう一つ焼くぞ。'],
 ['妖狐','ん……。まぶしい……。ここ、どこ……？'],
 ['父親','おいおい、自分の家だろう。昼をとっくに過ぎてるぞ。よく寝たなあ。'],
 ['妖狐','（そうだ。昨日、あの子のお父さんに連れられて、ここへ……）'],
 ['妖狐','お昼過ぎ！？　……あの、お父さん、仕事は？'],
 ['父親','行けないんだ。朝から軍の車が回ってきて、何度も放送してたよ。'],
 ['父親','危険生物に対処するために、軍が戒厳令を出した。セクター７は丸ごと封鎖だそうだ。'],
 ['妖狐','……昨日、公園で兵隊さんが捜してた、あの……？'],
 ['父親','ああ。検問所を越えられないから、父さんは職場に行けない。お前も学校には行けないよ。'],
 ['妖狐','じゃあ、今日はずっと家にいるの？'],
 ['父親','今日だけじゃないさ。外出自粛令が出てる間は、ずっとここにいるよ。'],
 ['父親','……そんなに心細かったのか？　ほら、父さんの分もやるから、温かいうちに食べな。'],
 ['妖狐','……ありがとう、お父さん。'],
 ['妖狐','（この人の前では、日和の顔でいなくちゃ。……まずは外の様子を探ろう。）']
]
function nearHome(){
 return checkpoint==='city'&&!atTitle&&!home.active&&!pursuit.active&&!episode.active&&
  !life.down&&!cut.active&&!cast&&!airborne&&p.distanceToSquared(HOME_FRONT)<=1.8**2
}
function tryHome(){
 if(commandNet.mode==='attack')return notifyClone('攻撃態勢中は家に入れません。追手を振り切ってください')
 if(active.head!==hiyoriParts.head)return notifyClone('二つ結びの姿でないと家に入れません')
 void enterHome(false)
}
async function enterHome(first){
 await stageLoad(chapters[first?'home':'inside'],()=>setupHome(first,!first))
 if(first)homeDialogue()
}
async function setupHome(first,returning=false){
 const room=home.room??=buildHomeArt()
 if(first)saveNight(false)
 room.setNight(freeNight)
 if(!home.dad){
  const model=await fatherModel()
  home.dad=model.create()
  // Keep both feet planted. The pedestrian's walking clip starts mid-stride.
  home.neck=home.dad.getObjectByName('Head')
  home.rest=home.neck.quaternion.clone()
  const spot=shadow.clone();spot.position.set(0,.025,0);spot.scale.setScalar(.83)
  home.dad.add(spot);room.stage.add(home.dad)
  home.dad.position.set(.49,0,-.55)
  home.seated=model.create(true)
  room.stage.add(home.seated)
  seatFather(home.seated,room)
 }
 home.dad.visible=first;home.seated.visible=!first
 home.returning=returning
 if(returning){
  clearSquad(true);clearGrenades();resetCast()
  tickFX(performance.now()+2000);tickHits(1)
 }else{
  clearStoryEffects();resetLife();resetCitizens()
 }
 home.active=true;home.story=first;home.time=0
 if(!hasLook('head',hiyoriParts.head)||!hasLook('outfit',hiyoriParts.outfit))unlockHiyori()
 active.head=hiyoriParts.head
 if(first)active.outfit=hiyoriParts.outfit
 for(const type of ['head','outfit'])displayPart(type,active[type])
 saveCollection({head:hiyoriLook.head,outfit:parts.outfit[active.outfit].id})
 if(!first&&checkpoint!=='hearing')savePoint('inside')
 room.stage.add(actor,shadow)
 document.body.classList.add('atHome')
 actor.visible=shadow.visible=true
 for(const m of materials)m.opacity=1
 positionHome()
}
function positionHome(){
 resetMotion();keys={};queued=false;yaw=0;pitch=.25;goal=zoom=1
 p.copy(home.room.door);p.z+=1.21;actor.rotation.set(0,Math.PI,0,'XYZ')
 shadow.position.copy(p).setY(.025)
 home.dad.rotation.y=1.8
}
function detachHome(){
 if(hearing.mode)stopHearing()
 home.active=home.story=false;homeHint.hidden=true
 document.body.classList.remove('atHome')
 scene.add(actor,shadow)
 actor.rotation.set(0,0,0,'XYZ');shadow.visible=true
 cam.fov=62;cam.updateProjectionMatrix()
}
async function outsideHome(){
 await stageLoad(chapters.city,async()=>{
  detachHome()
  await prepareCity(true)
  setCityNight(freeNight)
  if(home.returning){
   resetMotion();p.copy(HOME_FRONT);resetGuard();shadow.position.copy(p).setY(.024)
   actor.rotation.y=yaw=HOME_FACING;pitch=.075;dist=3.6;goal=zoom=1
  }else reset(true)
  warmDistrict();savePoint('city')
 })
 notifyClone(fifthTravel()?'第五話　／　国立研究所へ':risaTravel()?'第四話　／　南西の団地へ':persistent?'自由散策　／　立花家の前':'保存できないため今回のみ有効です')
}
function homeDialogue(){
 startEncounter(home.dad,afternoon,()=>void outsideHome())
}
// Rest the arms beside the jacket, with a small forward bend at the elbows.
let fatherAsset
async function fatherModel(){
 if(!fatherAsset){
  const source=citizenModels?.[2]||await new GLTFLoader().parseAsync(
   (await modelData('citizen3')).buffer,'')
  fatherAsset={animations:source.animations,create(seated=false){
   const body=copySoldier(source.scene)
   if(!seated)relaxFather(body)
   return body
  }}
 }
 return fatherAsset
}
function relaxFather(dad){
 for(const side of [-1,1]){
  const suffix=side>0?'L':'R'
  for(const [name,x,z] of [['Arm',.21,-.045],['Elbow',.035,side>0?.24:.31]]){
   const joint=dad.getObjectByName(name+suffix)
   const dir=new V(side*x,-1,z).normalize().applyQuaternion(joint.getWorldQuaternion(new T.Quaternion()).invert())
   joint.quaternion.multiply(new T.Quaternion().setFromUnitVectors(up,dir))
  }
 }
}
function seatFather(dad,room){
 dad.position.copy(room.seat);dad.rotation.y=room.seatYaw
 poseSeated(dad,.573)
 const bone=name=>dad.getObjectByName(name)
 home.face=bone('Head');home.back=bone('Spine')
 home.tears=new T.Group()
 const glint=new T.MeshBasicMaterial({color:0xcdeaff,transparent:true,opacity:.75,depthWrite:false})
 for(const side of [-1,1]){
  const drop=new T.Mesh(new T.SphereGeometry(.005,10,8),glint)
  drop.position.set(.041*side,.092,.107)
  drop.scale.set(.84,1.4,.78)
  home.tears.add(drop)
 }
 home.tears.visible=false;home.face.add(home.tears)
 home.faceRest=home.face.quaternion.clone();home.backRest=home.back.quaternion.clone()
 const spot=shadow.clone()
 spot.material=shadow.material.clone();spot.material.opacity=.32
 spot.position.set(0,.022,.24);spot.scale.set(.82,1.18,1);dad.add(spot)
}
function poseSeated(dad,height){
 const bone=name=>dad.getObjectByName(name)
 bone('Hips').position.set(0,height,-.045)
 // Preserve the boots' bind orientation as the thighs and knees bend.
 const q=new T.Quaternion()
 function aim(b,x,y,z){
  const dir=new V(x,y,z).normalize().applyQuaternion(dad.quaternion)
  dir.applyQuaternion(b.getWorldQuaternion(q).invert())
  b.quaternion.multiply(q.setFromUnitVectors(up,dir))
 }
 for(const s of [-1,1]){
  const joint=name=>bone(name+(s>0?'L':'R'))
  const foot=joint('Foot'),flat=foot.getWorldQuaternion(new T.Quaternion())
  aim(joint('Thigh'),s*.17,-.13,1)
  aim(joint('Shin'),s*.05,-1,.15)
  foot.quaternion.copy(foot.parent.getWorldQuaternion(q).invert().multiply(flat))
  aim(joint('Arm'),s*.15,-1,.3)
  aim(joint('Elbow'),-s*.29,-.49,1)
 }

}
const outfitTalk={
 swimsuit:[
  ['父親','日和！　なんだその格好は、破廉恥な！　今すぐ着替えてきなさい！'],
  ['妖狐','（ワンピースの水着くらいで、大げさだなあ……。）'],
  ['妖狐','じゃあ、この格好で……どうだ、強そうでしょ！','flex'],
  ['父親','こらっ、日和！　誰がポーズを取れと言った！　今すぐ着替えなさいっ！','angry']
 ],
 nurse:[
  ['父親','日和、その格好、一体どうしたんだ？　まさか看護婦に成りすまして、医薬品をくすねようとか考えてないだろうな。'],
  ['妖狐','や、やだなあ、お父さん。お薬を盗んだりするわけないでしょ！'],
  ['妖狐','（……当たらずとも遠からず、ね。欲しいのはお薬じゃなくて、軍の情報だもの。）']
 ],
 coat:[
  ['父親','日和、お前、研究者になりたかったのか？'],
  ['妖狐','えっ？　ああ……うん。まあ、そんなところ、かな。'],
  ['父親','そうか。……何はともあれ、早く終わってほしいな、この戒厳令も。']
 ],
 sakura:[
  ['父親','日和、その格好……軍が捜してる危険生物と同じじゃないか！　見間違えられたらどうする。今すぐ着替えなさい。'],
  ['妖狐','（見間違いじゃないんだけど……。自分の好きな格好くらい、自由にさせてよね。）']
 ],
 cardigan:[
  ['父親','あれ？　その制服、よその学校のだろう。どうして日和が持ってるんだ？'],
  ['妖狐','あっ、これ？　友達に借りたの。お互いの制服、着てみたいねって話になって……。']
 ],
 offshoulder:[
  ['父親','そんなに肩を出して……。父さんは、ちょっとはしたないと思うぞ。その格好はやめなさい。'],
  ['妖狐','へえ、肩が見えただけで大騒ぎ？　じゃあ、明日はもっとびっくりさせちゃおうかな。']
 ],
 office:[
  ['父親','……そのリボン、懐かしいな。亡くなった母さんも、よくそんな格好で仕事に出かけてたよ。'],
  ['父親','玄関で「行ってきます」って笑ってさ。……ごめんな、ちょっと目が……。','tear'],
  ['妖狐','えっ、お父さん……！　ご、ごめんね。すぐ着替えてくるから！']
 ],
 sweater:[
  ['父親','よく似合ってるよ。……毎朝、その姿で学校へ行くのを見送ってたのにな。'],
  ['父親','学校に行かせてやれなくて、ごめんな、日和。'],
  ['妖狐','お父さんのせいじゃないよ。また行ける日がきっと来るから。その時は、いつもみたいに送り出してね。']
 ]
}
function nearFather(){return p.distanceToSquared(home.room.seat)<2.08**2}
// Only reachable after the park and the interlude. Later milestones are
// inferred from the existing save, including saves from before replay mode.
function replayLimit(){
 if(fifth.state==='storyClear')return 6
 if(['complete','ivanFight',...crossingChapters].includes(fifth.state))return 5
 if(risa.state==='complete')return 4
 return hearing.clear?3:2
}
const replayTitles=['第一話　神社','第二話　研究所からの脱出','第三話　事情聴取','第四話　病院の事件','第五話　罠','最終話　セクター７脱出']
function selectReplay(){
 const choices={}
 let selected=0
 replayTitles.slice(0,replayLimit()).forEach((label,i)=>{
  choices[label]=()=>{selected=i+1;return []}
 })
 choices['戻る']=()=>[]
 conversation.dataset.scene='replay'
 startEncounter(home.seated,[['父親','どの話にするんだ？']],()=>{
  delete conversation.dataset.scene
  if(selected)startReplay(selected)
  else talkToFather()
 },choices)
}
function startReplay(number){
 if(replayState||number>replayLimit())return
 replayState={number,checkpoint,freeNight,active:{...active},risa:risa.state,fifth:fifth.state,clear:hearing.clear,
  head:new Set(collection.head),outfit:new Set(collection.outfit),
  slots:squad.map(({head,outfit,selected})=>({head,outfit,selected}))}
 if(number===3)return beginHearing()
 if(number===4){saveRisa('');return receiveMail()}
 if(number===5){saveFifth('');return startFifth()}
 detachHome()
 if(number===6){
  savePoint('city');saveFifth('complete')
 }else{
  savePoint(number===1?'intro':'cell')
  saveRisa('');saveFifth('')
 }
 atTitle=true
 return launchGame(false)
}
function restoreReplay(){
 const saved=replayState
 if(!saved)return
 checkpoint=saved.checkpoint;freeNight=saved.freeNight
 saveRisa(saved.risa);saveFifth(saved.fifth);hearing.clear=saved.clear
 for(const type of ['head','outfit']){
  collection[type]=saved[type]
  displayPart(type,active[type]=saved.active[type])
 }
 squad.forEach((s,i)=>Object.assign(s,saved.slots[i]))
 refreshOwnedLooks()
 setCityNight(freeNight)
 replayState=null
}
function endReplay(){
 restartGame(true)
 checkpoint='inside'
 void launchGame(false)
}
function talkToFather(){
 if(hearing.mode==='search')return browseEvidence('father')
 const replies={'なんでもない。':[['父親','そうか...']]}
 const lines=outfitTalk[parts.outfit[active.outfit].id]
 if(lines)replies['この服どう？']=lines
 let begin=null
 if(!replayState)replies['クリアした話を遊ぶ']=()=>{begin=selectReplay;return []}
 if(!replayState&&!hearing.clear)replies['第三話　事情聴取を始める']=()=>{begin=beginHearing;return []}
 else if(!replayState&&!risa.state)replies['第四話　久しぶりの誘いを始める']=()=>{begin=receiveMail;return []}
 else if(!replayState&&risa.state==='complete'&&replayLimit()<5){
  replies[fifth.state==='travel'?'第五話　研究所へ向かう':'第五話「罠」を始める']=()=>{begin=fifth.state==='travel'?fifthOutside:startFifth;return []}
 }
 const d=home.room.seat.clone().sub(p)
 home.previousYaw=actor.rotation.y
 actor.rotation.y=Math.atan2(d.x,d.z)
 startEncounter(home.seated,[['父親','どうしたんだ日和？']],()=>{
  actor.rotation.y=home.previousYaw
  begin?.()
 },replies)
}
function fatherFrame(dt){
 const dad=home.seated,seat=dad.position
 const angle=Math.atan2(p.x-seat.x,p.z-seat.z)-dad.rotation.y
 const turn=nearFather()?clamp(Math.atan2(Math.sin(angle),Math.cos(angle)),-1.32,1.32):0
 const tear=encounter&&talkLines[talkIndex][2]==='tear'
 home.tears.visible=!!tear
 home.tears.position.y=-.004*(1+Math.sin(home.time*2))
 home.look=T.MathUtils.lerp(home.look||0,turn,1-Math.exp(-dt*6))
 home.nod=T.MathUtils.lerp(home.nod||0,tear?.39:nearFather()?-.23:0,1-Math.exp(-dt*6))
 home.back.quaternion.copy(home.backRest)
 home.back.rotateY(home.look*.31);home.back.rotateX(.06+.012*Math.sin(home.time*2))
 home.face.quaternion.copy(home.faceRest)
 home.face.rotateY(home.look*.69);home.face.rotateX(home.nod+.025*Math.sin(home.time*4))
 if(!encounter)return
 locomotion(dt,0,0)
 if(talkLines[talkIndex][2]==='angry')home.face.rotateY(.16*Math.sin(home.time*13))
 const father=talkLines[talkIndex][0]==='父親'
 const target=home.face.getWorldPosition(new V())
 target.y-=tear?0:.13
 const eye=new V(-.64,1.42,.25)
 if(father){
  if(p.x<.38)eye.set(1.04,1.49,.31)
  if(tear)eye.lerp(target,.37)
  storyView(eye,target,tear?32:39)
 }else{
  const front=seat.clone().sub(p).normalize()
  const pos=p.clone().addScaledVector(front,1.55).setY(1.47)
  pos.z=Math.min(2.8,pos.z)
  if(pos.distanceToSquared(dad.position.clone().setY(1.47))<.55**2||pos.distanceToSquared(p.clone().setY(1.47))<1.2){
   const side=new V(front.z,0,-front.x)
   if(side.z>0)side.negate()
   pos.copy(p).addScaledVector(front,1.19).addScaledVector(side,1.02).setY(1.47)
   pos.z=Math.min(2.8,pos.z)
  }
  storyView(pos,p.clone().setY(1.27),talkLines[talkIndex][2]==='flex'?47:39)
 }
}
function saveNight(night){
 freeNight=night
 try{if(!replayState)gameStorage.setItem(nightKey,night?'1':'0')}catch{persistent=false}
}
function nearBed(){
 const [x,z,X,Z]=home.room.bedBounds
 return Math.hypot(p.x-clamp(p.x,x,X),p.z-clamp(p.z,z,Z))<1.02
}
function askRest(){
 const until=freeNight?'昼':'夜'
 startEncounter(home.room.bed,[['立花家　／　ベッド',until+'まで休みますか？　HPと妖力が全回復します。']],null,{
  '休む':()=>{
   life.hp=life.max;healthHUD();refillPower()
   saveNight(!freeNight)
   home.room.setNight(freeNight)
   renderer.domElement.animate([{filter:'brightness(.08)'},{filter:'brightness(1)'}],{duration:950,easing:'ease-in-out'})
   return [['立花家　／　'+until,'HP '+life.hp+' ／ '+life.max+'　　 妖力 '+foxPower.value+' ／ '+tuning.powerMax+'　　全回復しました。']]
  },
  '休まない':[]
 })
}
function homeKey(e){
 if(e.ctrlKey||e.metaKey||e.altKey)return
 e.preventDefault()
 if(closet.open)return outfitKey(e)
 if(e.code==='KeyI'&&!e.repeat){tab='outfit';return enterWardrobe(active)}
 if(e.code==='KeyF')return outfitKey(e)
 if(hearing.mode==='search'&&e.code==='KeyL'&&!e.repeat){
  if(nearShelf())return browseEvidence('shelf')
  if(nearFather())return talkToFather()
  if(p.distanceTo(home.room.door)<1.67)return blockHearingExit()
  if(nearBed())return hearingTalk([['妖狐','（寝ている場合じゃない。日和のことを調べなきゃ。）','fox']])
 }
 if(e.code==='KeyL'&&!e.repeat&&nearBed())return askRest()
 if(e.code==='KeyL'&&!e.repeat&&nearFather())return talkToFather()
 if(e.code==='KeyL'&&!e.repeat&&p.distanceTo(home.room.door)<1.67)return void outsideHome()
 if(['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))keys[e.code]=true
}
function homeFrame(now){
 if(pausePanel.open||prefs.open||closet.open)return
 const dt=clamp((now-last)/1000,0,.06)
 last=now;home.time+=dt
 if(risa.mode)return fourthFrame(dt)
 const {room,dad,time}=home
 dad.rotation.x=.012*Math.sin(time*2)
 home.neck.quaternion.copy(home.rest)
 home.neck.rotateX(.045+(home.story&&afternoon[talkIndex]?.[0]==='父親'?.047:.012)*Math.sin(time*4))
 if(hearing.mode&&hearingFrame(dt)){
  renderer.render(room.stage,cam)
  return
 }
 if(home.story){
  const wake=talkIndex<2
  shadow.visible=!wake
  locomotion(dt,0,0)
  if(wake){
   const turn=talkIndex===1?.14*ease((time-1)/1.2):0
   actor.rotation.set(0,Math.PI/2,Math.PI/2-turn,'ZYX')
   p.copy(room.bed).add(new V(.81,.105-.25*turn,0))
   storyView(new V(-2.67,1.56,-.64),room.bed.clone().add(new V(-.51,.11,0)),33)
  }else{
   p.set(-1.46,0,-1.14);actor.rotation.set(0,1.26,0,'XYZ')
   shadow.position.copy(p).setY(.024)
   if(talkIndex===2||talkIndex===13)storyView(new V(.19,1.85,2.61),new V(-.49,.91,-1.09),53)
   else if(afternoon[talkIndex][0]==='父親')storyView(new V(-1.23,1.51,.76),new V(.4,1.29,-.58),36)
   else storyView(new V(.28,1.47,-.07),new V(-1.37,1.22,-1.14),36)
  }
  dad.rotation.y=-1.86
 }else if(encounter&&speaker===room.bed){
  locomotion(dt,0,0)
  storyView(new V(.41,1.92,.67),new V(-1.48,.94,-1.93),51)
 }else if(encounter){
  fatherFrame(dt)
 }else{
  yaw+=(key('ArrowLeft')-key('ArrowRight'))*dt*2
  pitch=clamp(pitch+(key('ArrowDown')-key('ArrowUp'))*dt,-.15,.7)
  move.set(key('KeyD')-key('KeyA'),0,key('KeyS')-key('KeyW')).normalize().applyAxisAngle(up,yaw).multiplyScalar(dt*1.86)
  const prev=p.clone(),oldPhase=phase
  for(const axis of ['x','z']){
   const limit=axis==='x'?3.67:2.67
   p[axis]=clamp(p[axis]+move[axis],-limit,limit)
   if(p.distanceToSquared(room.seat)<.81**2||room.blocks.some(([x,z,X,Z])=>
    p.x>x-.27&&p.x<X+.27&&p.z>z-.27&&p.z<Z+.27))p[axis]=prev[axis]
  }
  const d=p.distanceTo(prev)
  animateHero(dt,p.x-prev.x,p.z-prev.z,d);footsteps(oldPhase,d)
  shadow.position.copy(p).setY(.025)
  const target=p.clone().setY(1.12)
  zoom+=(goal-zoom)*(1-Math.exp(-dt*12))
  const eye=target.clone().add(new V(0,Math.sin(pitch),Math.cos(pitch)).applyAxisAngle(up,yaw).multiplyScalar(2.65*zoom))
  eye.clamp(new V(-3.86,.78,-2.84),new V(3.86,2.8,2.84))
  if(eye.distanceTo(target)<1.35)eye.y=2.76
  storyView(eye,target,58)
  fatherFrame(dt)
  homeHint.hidden=false
  const action=nearBed()?'ベッドで休む':nearFather()?'父親と話す':p.distanceTo(room.door)<1.67?'外に出る':''
  homeHint.textContent='立花家　'+(freeNight?'夜':'昼')+'　／　'+(action?'['+binding('KeyL')+'] '+action:'玄関から外へ')+'　　['+binding('KeyI')+'] 衣装'
  if(hearing.mode==='search')searchHint()
 }
 const flex=encounter&&speaker===home.seated&&talkLines[talkIndex]?.[2]==='flex'
 home.flexTime=flex?Math.min(.78,(home.flexTime||0)+dt):0
 // Reuse the attack animation without casting. Hold until the next line.
 if(flex)gestures.play(2,home.flexTime)
 renderer.render(room.stage,cam)
 if(flex)gestures.restore()
}

const hearingIntro=[
 ['父親','ん？　携帯に通知だ。……軍から？','father'],
 ['軍からの通知','立花様。本通知の到着から３０分後、事情聴取のためご自宅を訪問します。ご家族全員、決して外に出ないでください。','father'],
 ['父親','日和、公園の件だ。あと３０分で軍の人が来る。絶対に家から出るなってさ。','father'],
 ['父親','学生証、出しておきなさい。聞かれそうなことも、今のうちに思い出しておくんだぞ。','father'],
 ['妖狐','う、うん。準備しておくね。','fox'],
 ['妖狐','（顔も声も日和なのに、この子のこと、名前しか知らない……。家族のことを聞かれたら、どうしよう。）','fox'],
 ['妖狐','（本棚に手がかりがあるかも。お父さんにも、さりげなく聞き出してみよう。）','fox']
]

const hearingNotes=[
 {title:'学生証',source:'shelf',lines:[
  ['学生証','学籍番号　24-E-576　　氏名　立花日和','shelf'],
  ['学生証','所属　第9セクター第3国立高校普通科　　生年月日　新暦45年9月14日','shelf'],
  ['妖狐','（住んでるのは第７セクターだけど、学校は第９。間違えないようにしなきゃ。）','shelf']
 ]},
 {title:'家族のアルバム',source:'shelf',lines:[
  ['写真の裏書き','日和、初めての海。波が怖くて、父さんの背中にしがみついたまま。','shelf'],
  ['写真の裏書き','左から、父・立花修一、日和、母・立花千夏。撮影はおばあちゃん。','shelf'],
  ['妖狐','（この人がお母さんか。笑うと目元が日和にそっくり。）','shelf']
 ]},
 {title:'母の料理ノート',source:'shelf',lines:[
  ['千夏のメモ','うちの卵焼き。卵は二つ、お砂糖は小さじ一杯。日和の分だけ、仕上げに蜂蜜を少し。','shelf'],
  ['修一の書き込み','蜂蜜は火を止めてから。千夏、やっと日和に「お母さんの味だ」って言ってもらえたよ。','shelf']
 ]},
 {title:'母の思い出',source:'father',lines:[
  ['妖狐','ねえ、お父さん。私、お母さんと最後に何を話したのかな。どうしても、そこだけ思い出せなくて。','fox'],
  ['父親','「帰りにプリンを買ってきて」だったよ。母さんが仕事帰りに乗ったバスが、事故に遭ってな……。','father'],
  ['父親','あの事故で母さんを亡くしたとき、お前はまだ６歳だ。思い出せなくたっていいんだよ。','father'],
  ['妖狐','……そっか。教えてくれて、ありがとう。','fox']
 ]},
 {title:'父の日の贈り物',source:'father',lines:[
  ['妖狐','ねえ、今まで私があげたもので、一番うれしかったのって何？','fox'],
  ['父親','そりゃあ、初めて父の日にくれた黄色い傘だよ。父さんがいつも傘をなくすから、目立つ色にしたんだろ？','father'],
  ['父親','あの傘だけは一度もなくしてないぞ。今でも雨の日は、あれで仕事に行くんだ。','father']
 ]}
]

const hearingVisit=[
 ['澤村','軍の研究所から参りました、澤村と申します。こちらは助手です。少々お時間をいただきますよ。','group'],
 ['妖狐','（あの声……！　地下の牢に来た男だ。どうしてここまで……。）','fox'],
 ['澤村','立花さん。奥様に先立たれてから、男手ひとつでよくここまで娘さんを育てられましたね。いや、実に感服しました。','sawa'],
 ['父親','はあ……。あの、公園のことでいらしたんですよね？','father'],
 ['澤村','かつて、この地に日本という国があった。日本政府は解体され、今や日本は東アジア連邦の一自治共和国です。','sawa'],
 ['澤村','当時の出生率は、目を覆うほど低かった。それでも独り身こそ自由で賢い生き方だと、独身者を持ち上げた。堕落の極みですよ。','sawa'],
 ['父親','……すみません。うちの娘と、何の関係が……？','father'],
 ['澤村','そんな国で信仰されていた神道も、つくづくくだらない。石や木にまで神が宿るそうじゃないですか。','sawa'],
 ['澤村','神社など、古びた木箱に縄をかけただけのものだ。あんな所に頭を下げて、いったい何になる？','sawa'],
 ['妖狐','（……あの社を、木箱だと？　駄目。爪が手のひらに食い込む。……息を吸って。声を、震わせるな。）','fox'],
 ['妖狐','……取り消しなさ……っ。……あそこにはね、「この子が無事に生まれました」って、雨の中、何百段も上ってくる人がいるんです。','fox'],
 ['妖狐','その人たちが、どんな思いで手を合わせたか……何も、知らないくせに。……笑わないで、ください。','fox'],
 ['父親','日和……お前、そんなに信仰熱心だったのか？','father'],
 ['妖狐','あっ……。ううん、ただ、そういう人もいるかなって……。','fox'],
 ['澤村','立花さん、カッコウの托卵をご存じですか。他の鳥の巣に卵を産みつけ、ひなを育てさせるんです。','sawa'],
 ['澤村','親鳥は、我が子がもう巣にいないことにも気づかない。……あなたも、偽物を娘だと信じているのでは？','sawa'],
 ['父親','何を馬鹿な！　日和は私の娘だ。いい加減にしてください！','father'],
 ['澤村','お二人とも、そこを動かないでください。','guns'],
 ['澤村','玄関の外にも、すでに兵を配置してあります。これから娘さんを尋問します。返答次第では、この場で身柄を拘束します。','sawa'],
 ['澤村','お父さんは口を挟まないように。娘さんの答えが間違っていれば、あなたの顔を見ればわかりますから。','sawa']
]

// The first option is the answer key. Shuffle the options for presentation.
const hearingQuestions=[
 ['君の学生証に記載された学籍番号は？','24-E-576','24-E-567','24-F-576','42-E-576'],
 ['通っている学校と学科を答えなさい。','第9セクター第3国立高校普通科','第7セクター第3国立高校普通科','第9セクター第3国立高校理数科','第9セクター第2国立高校普通科'],
 ['君の生年月日は？','新暦45年9月14日','新暦45年9月4日','新暦45年4月19日','新暦44年9月14日'],
 ['お父さんのフルネームは？','立花修一','立花秀一','立花修司','立花浩一'],
 ['亡くなったお母さんの名前は？','千夏','千春','千秋','千穂'],
 ['お母さんは、君の卵焼きにだけ、仕上げに何を加えていた？','蜂蜜','牛乳','みりん','バター'],
 ['お母さんが亡くなった事故で、乗っていたのは？','バス','電車','タクシー','自転車'],
 ['お母さんを亡くしたとき、君は何歳だった？','６歳','４歳','８歳','１０歳'],
 ['初めて父の日に贈ったものは？','黄色い傘','青い傘','黄色いネクタイ','青いネクタイ']
]
const hearingLeave=[
 ['澤村','おめでとう全部正解だ。クソが。','sawa'],
 ['澤村','……いずれ尻尾をつかんでやる。女狐が。','sawa']
]
const hearingAfter=[
 ['父親','……行ったか。怖かったな、日和。','father'],
 ['父親','お前が偽物なわけがない。母さんがいなくなってから、ずっと二人でいたんだ。父さんにはわかるよ。','father'],
 ['妖狐','……うん。','fox'],
 ['妖狐','（あんなに信じてくれてるのに。……ごめんね、お父さん。）','fox']
]

// A separate cast for the interview. No positions, AI or damage from the street
// patrols are involved. The two guards use the regular rifle IK and gait.
let interviewCast
async function prepareVisitors(){
 if(interviewCast){hideVisitors();return}
 const group=new T.Group()
 function stand(body){
  const root=new T.Group(),shade=shadow.clone()
  shade.position.set(0,.022,0);shade.scale.setScalar(.85)
  shade.material=shadow.material.clone();shade.material.opacity=.34
  body.traverse(o=>{if(o.isMesh)o.frustumCulled=false})
  root.add(body,shade);group.add(root)
  return {root,shade}
 }
 function escort(target){
  const body=copySoldier(soldierTemplates.rifle)
  const soldier=stand(body)
  Object.assign(soldier,{kind:'rifle',hp:100,deadTime:0,state:'patrol',focus:target,pos:soldier.root.position})
  soldier.motion=makeGuardMotion(body,soldier.shade,soldier)
  return soldier
 }
 const model=labSet?{scene:labSet.body,animations:[labSet.idle.getClip(),labSet.walk.getClip()]}:
  await new GLTFLoader().parseAsync((await modelData('researcher')).buffer,'')
 const body=copySoldier(model.scene),doctor=stand(body)
 doctor.anim=new T.AnimationMixer(body)
 doctor.actions={}
 for(const name of ['Walk','Idle']){
  const clip=T.AnimationClip.findByName(model.animations,name)
  const a=doctor.actions[name]=doctor.anim.clipAction(clip).play()
  a.paused=name==='Walk'
 }
 const assistant={head:parts.head.findIndex(o=>o.id==='buns'),outfit:parts.outfit.findIndex(o=>o.id==='coat')}
 createDouble(assistant,1);dress(assistant)
 assistant.ring.visible=false
 group.add(assistant.root)
 const entries=[
  [escort({root:home.dad,squat:0}),2.27,.13,.15,1.93,home.dad],
  [escort(actor),.085,-1.94,.61,1.85,actor],
  [doctor,1.03,-1.14,1.06,2.16,home.dad],
  [assistant,1.92,-1.59,1.55,2.28,actor]
 ]
 for(const [person] of entries){
  person.headBone=person.root.getObjectByName('Head')
  person.stride=0
 }
 home.room.stage.add(group)
 interviewCast={group,entries,doctor,assistant}
 hideVisitors()
}
function hideVisitors(){
 if(!interviewCast)return
 const c=interviewCast
 c.group.visible=false;c.time=0

 home.room.hinge.rotation.y=0
 for(const [person] of c.entries){
  person.root.visible=false;person.stride=0
  if(person.motion){person.state='patrol';person.motion.reset()}
 }
}
function visitorFrame(dt,shot,aim,elapsed){
 const c=interviewCast
 if(!c)return
 c.group.visible=true;c.time+=dt

 const entering=shot==='entry',leaving=shot==='exit'
 // Reverse the door queue on departure, but turn everyone to walk forward.
 const t=entering?elapsed:leaving?2.5-elapsed:2.5
 home.room.hinge.rotation.y=1.8*ease(t/.21)*ease((2.5-t)/.22)
 for(const [person,x,z,start,stop,focus] of c.entries){
  const {root,motion,anim,actions}=person
  const visible=root.visible
  root.visible=t>=start
  if(!root.visible)continue
  const u=clamp((t-start)/(stop-start),0,1)
  const q=root.position,prev=q.clone()
  q.set(1.83+(x-1.83)*u,0,-3.03+(z+3.03)*u)
  if(!visible||prev.distanceToSquared(q)>.25)prev.copy(q)
  const dx=q.x-prev.x,dz=q.z-prev.z,d=Math.hypot(dx,dz)
  const watch=person===c.doctor&&aim?actor:focus
  const face=Math.atan2(watch.position.x-x,watch.position.z-z)
  const step=Math.atan2(x-1.83,z+3.03)+(leaving?Math.PI:0)
  const turn=ease((u-.84)/.16)
  const yaw=step+Math.atan2(Math.sin(face-step),Math.cos(face-step))*turn
  if(!visible||entering)root.rotation.y=yaw
  else{
   const shift=yaw-root.rotation.y
   root.rotation.y+=Math.atan2(Math.sin(shift),Math.cos(shift))*(1-Math.exp(-dt*23))
  }
  if(motion){
   person.state=aim&&!leaving?'fight':'patrol'
   motion.tick(dt,dx,dz)
  }else{
   const moving=1-ease((u-.85)/.15)
   person.stride=(person.stride+d/(person===c.doctor?1.26:1.29))%1
   actions.Walk.time=actions.Walk.getClip().duration*person.stride
   actions.Walk.setEffectiveWeight(moving)
   actions.Idle.setEffectiveWeight(1-moving)
   if(person.posture)person.headBone.quaternion.copy(person.posture)
   anim.update(dt)
   if(person.headBone){
    person.posture??=new T.Quaternion()
    person.posture.copy(person.headBone.quaternion)
    person.headBone.rotateX(.04*Math.sin(c.time*3.6))
    person.headBone.rotateY((person===c.doctor?.11:.18)*Math.sin(c.time*1.7))
   }
  }
 }
 if(shot==='family')return
 const view=(eye,target,fov)=>storyView(new V(...eye),new V(...target),fov)
 if(entering||leaving)view([1.49,1.68,1.92],[1.25,1.07,-1.41],49)
 else if(shot==='sawa')view([-.27,1.61,-.57],[1.04,1.42,-1.14],38)
 else if(shot==='guns')view([-2.04,1.78,1.3],[.97,.96,-.97],55)
 else view([-.66,1.65,2.8],[.67,.93,-1],56)
}

const hearing={mode:'',found:new Set(),clear:false}
const hearingKey='kogei.interview.v1'
const studentCard=byId('identity').content.firstElementChild.cloneNode(true)
const militarySMS=byId('noticeTemplate').content.firstElementChild.cloneNode(true)
conversation.prepend(studentCard,militarySMS)
try{hearing.clear=gameStorage.getItem(hearingKey)==='clear'}catch{}
function markHearingClear(value){
 hearing.clear=value
 try{if(!replayState)gameStorage.setItem(hearingKey,value?'clear':'')}catch{persistent=false}
}
// Short mechanical and wood transients, mixed through the existing volume controls.
function hearingSound(kind){
 const vol=config.vol,level=vol.master*vol[kind==='latch'?'enemy':'motion']/10000
 if(!window.AudioContext||!level)return
 const ctx=hearing.audio??=new AudioContext()
 if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 function hit(delay,hz,duration,amp,noise=false){
  const t=ctx.currentTime+delay,g=ctx.createGain()
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level*amp,t+.003)
  g.gain.exponentialRampToValueAtTime(.0001,t+duration)
  g.connect(ctx.destination)
  let src
  if(noise){
   const b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate)
   const data=b.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=2*Math.random()-1
   src=ctx.createBufferSource();src.buffer=b
   const f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=hz
   src.connect(f).connect(g)
  }else{
   src=ctx.createOscillator();src.frequency.value=hz;src.connect(g)
  }
  src.start(t);src.stop(t+duration)
 }
 if(kind==='shutter'){
  hit(0,87,1.5,.21);hit(0,360,1.5,.42,true)
  for(let i=0;i<14;i++)hit(.085*i,750-i*21,.09,.19,true)
  hit(1.2,62,.45,.55);hit(1.2,280,.44,.8,true)
 }else if(kind==='radio'){
  hit(0,2100,.23,.6,true);hit(.04,1140,.086,.14);hit(.135,1580,.12,.12);hit(.21,1280,.45,.14,true)
 }else if(kind==='phone'){
  hit(0,986,.22,.14);hit(.13,1478,.4,.1)
 }else if(kind==='knock'){
  for(const t of [0,.23,.53]){
   hit(t,171,.24,.52);hit(t,345,.13,.23);hit(t,820,.1,.72,true)
  }
 }else{
  for(const t of [0,.21]){
   hit(t,4700,.09,.72,true);hit(t+.078,1750,.12,.93,true)
   hit(t+.078,740,.065,.28);hit(t+.09,3680,.13,.12)
  }
 }
}
function hearingMode(mode){
 hearing.mode=mode;hearing.elapsed=0
 document.body.classList.toggle('inquiry',mode==='search')
 homeHint.hidden=true
 keys={};queued=false
}
function hearingTalk(lines,done,replies){
 startEncounter(home.seated,lines,()=>{
  studentCard.hidden=true
  militarySMS.hidden=true
  delete conversation.dataset.scene
  done?.()
 },replies)
}
function hearingCue(){
 const h=hearing
 h.shot=talkLines[talkIndex][2]
 conversation.dataset.scene=h.mode
 studentCard.hidden=h.reading?.title!=='学生証'
 militarySMS.hidden=h.mode!=='opening'||talkIndex!==1
 if(h.shot==='guns'&&!h.aim){
  h.aim=true;hearingSound('latch')
 }
}
function beginHearing(){
 hearingMode('opening')
 savePoint('hearing')
 hearingSound('phone')
 hearingTalk(hearingIntro,resetHearing)
}
function restoreFamily(){
 hideVisitors()
 home.dad.visible=false;home.seated.visible=true
 home.dad.position.set(.49,0,-.55)
 home.tears.visible=false
 hearing.aim=false;hearing.reading=null
 overScreen.close()
 if(hearing.oldLoss!==undefined){
  overScreen.querySelector('small').textContent=hearing.oldLoss
  delete hearing.oldLoss
 }
}
function resetHearing(){
 restoreFamily()
 hearingMode('search')
 hearing.found.clear()
 positionHome()
 p.set(-.96,0,.25);actor.rotation.y=-2.15;yaw=.88
 shadow.position.copy(p).setY(.025)
 studentCard.querySelector('img').src=parts.head[hiyoriParts.head].views[hiyoriParts.outfit]
 updateFindings()
}
function stopHearing(){
 restoreFamily()
 hearingMode('')
}
function updateFindings(){
 const spans=byId('hearingDesk').querySelectorAll('span')
 for(const [i,source] of ['shelf','father'].entries()){
  const entries=hearingNotes.filter(note=>note.source===source)
  const n=entries.filter(note=>hearing.found.has(note)).length
  spans[i].innerHTML=(i?'父親':'本棚')+'　'+(n===entries.length?'<em>✓ 完了</em>':n+' / '+entries.length)
 }
}
function nearShelf(){
 return p.x< -2.13&&p.z<.09&&p.z> -2.82
}
function searchHint(){
 const action=nearShelf()?'本棚を調べる':nearFather()?'父親に聞く':
  p.distanceTo(home.room.door)<1.67?'外に出る':''
 homeHint.textContent=action?'['+binding('KeyL')+'] '+action:'窓の左の本棚を調べ、食卓の父親に話を聞こう'
}
function browseEvidence(source){
 const shelf=source==='shelf',h=hearing
 const choices={}
 const oldYaw=actor.rotation.y
 actor.rotation.y=shelf?-Math.PI/2:Math.atan2(home.room.seat.x-p.x,home.room.seat.z-p.z)
 for(const note of hearingNotes.filter(n=>n.source===source)){
  choices[(h.found.has(note)?'✓　':'')+note.title]=()=>{
   h.reading=note
   return note.lines
  }
 }
 choices['戻る']=[]
 hearingTalk([shelf?['本棚','どれを調べよう？','shelf']:['父親','どうした、日和。何か気になることでもあるのか？','father']],()=>{
  actor.rotation.y=oldYaw
  if(!h.reading)return
  h.found.add(h.reading);h.reading=null
  updateFindings()
  if(h.found.size===hearingNotes.length)void arriveForInterview()
 },choices)
}
function blockHearingExit(){
 hearingTalk([['父親','日和、待ちなさい！　軍の人が来るまで、絶対に家を出るなって言われただろう。','father']])
}
async function arriveForInterview(){
 hearingMode('knock')
 hearingSound('knock')
 await stageLoad('第三話　／　３０分後　　誰かが扉を叩いている',prepareVisitors)
 home.seated.visible=false;home.dad.visible=true
 home.dad.position.set(.1,0,-.06);home.dad.rotation.y=2.42
 resetMotion();p.set(-1.35,0,-.42);actor.rotation.y=1.92
 shadow.position.copy(p).setY(.025)
 hearingMode('entry')
}
function shuffled(items){
 const copy=items.slice()
 for(let i=copy.length-1;i>0;i--){
  const k=Math.floor(Math.random()*(i+1))
  ;[copy[i],copy[k]]=[copy[k],copy[i]]
 }
 return copy
}
function beginQuestions(){
 hearing.quiz=shuffled(hearingQuestions).slice(0,3)
 hearing.index=0
 nextQuestion()
}
function nextQuestion(){
 const h=hearing
 hearingMode('quiz')
 const [line,...answers]=h.quiz[h.index]
 let right=false
 const choices={}
 shuffled(answers).forEach(answer=>{
  choices[answer]=()=>{right=answer===answers[0];return []}
 })
 hearingTalk([['澤村　／　尋問　'+(h.index+1)+'・３',line,'sawa']],()=>{
  if(!right){
   hearingMode('caught')
   hearingTalk([['澤村','見つけた','sawa']],hearingFailure)
  }else if(++h.index===3){
   hearingMode('leave')
   hearingTalk(hearingLeave,()=>{
    h.aim=false;hearingMode('exit')
   })
  }else nextQuestion()
 },choices)
 byId('talkActions').querySelector('span').textContent='矢印キーで選択　Enter で回答　／　一度でも誤ると拘束されます'
 byId('talkActions').querySelectorAll('button').forEach((b,i)=>b.dataset.option='ABCD'[i])
}
function hearingFailure(){
 hearingMode('lost')
 const title=overScreen.querySelector('small')
 hearing.oldLoss=title.textContent
 title.textContent='正体が発覚した　／　調査から再開'
 overScreen.showModal();byId('retry').focus()
}
function afterHearing(){
 hideVisitors()
 home.dad.rotation.y=-1.84;actor.rotation.y=1.3
 hearingMode('after')
 hearingTalk(hearingAfter,()=>{
  markHearingClear(true);savePoint('inside')
  hearingMode('clear')
  hearingTalk([['EPISODE 03　／　CLEAR','第三話　事情聴取　　了','family']],()=>{
   stopHearing();positionHome()
   if(replayState?.number===3)return endReplay()
  })
 })
}
function hearingFrame(dt){
 const h=hearing
 h.elapsed+=dt
 if(h.mode==='search'&&!encounter)return false
 if(h.mode==='opening'||h.mode==='search'){
  if(h.shot==='shelf'){
   locomotion(dt,0,0)
   storyView(new V(-2.12,1.55,.14),new V(-3.52,1.25,-1.46),49)
  }else{
   fatherFrame(dt)
   if(!militarySMS.hidden)storyView(new V(-.74,1.59,.43),new V(.29,1.11,1.88),44)
  }
  return true
 }
 locomotion(dt,0,0)
 const moving=h.mode==='entry'||h.mode==='exit'
 const shot=moving?h.mode:h.shot
 const family=['fox','father','family'].includes(shot)
 if(h.mode!=='after'&&h.mode!=='clear')visitorFrame(dt,family?'family':shot,h.aim,h.elapsed)
 if(shot==='fox')storyView(new V(-.24,1.5,-1.25),new V(-1.35,1.31,-.42),42)
 if(shot==='father')storyView(h.mode==='after'?new V(-1.23,1.58,.8):new V(.88,1.58,-1.32),new V(.1,1.33,-.06),40)
 if(shot==='family')storyView(new V(-.48,1.7,2.1),new V(-.6,1,-.26),51)
 if(moving&&h.elapsed>=2.5){
  if(h.mode==='entry'){
   hearingMode('visit');hearingTalk(hearingVisit,beginQuestions)
  }else afterHearing()
 }
 return true
}

// Episode 4 is an overlay on the existing city/inside checkpoints.
const risaKey='kogei.risa.v1'
const risa={mode:'',state:'',time:0,age:0,guest:null,door:null}
const risaLook={head:'jirai',outfit:'nurse'}
const risaFront=new V(-HOME_FRONT.x,0,HOME_FRONT.z)
try{risa.state=gameStorage.getItem(risaKey)||''}catch{}
function saveRisa(state){
 risa.state=state
 if(risa.door)risa.door.visible=!!state
 try{if(!replayState)gameStorage.setItem(risaKey,state)}catch{persistent=false}
}
const letter=militarySMS.cloneNode(false)
letter.id='risaMail'
letter.innerHTML='<small>受信メール　／　佐藤 理沙</small><strong>久しぶりにまた会わない？</strong>今日はお休みなの。よかったら、うちにおいでよ。<br>いつもの南西の団地、２０３号室ね。'
conversation.prepend(letter)
const mailLines=[
 ['第四話　／　久しぶりの誘い','（検問所には兵士、街には私の手配書。……どうやってここを抜け出せばいいの？）'],
 ['妖狐','……ん？　日和の携帯、光ってる。'],
 ['妖狐','（佐藤理沙……「久しぶりにまた会わない？」か。日和の友達、なのかな。）'],
 ['妖狐','（あの子の記憶があれば、こんなに悩まずに済むのに。……でも、この街に詳しい人なら、抜け道の一つくらい知ってるかもしれない。）'],
 ['妖狐','「うん、今から行くね」……送信。日和の顔で会いに行こう。']
]
const risaLines=[
 ['佐藤理沙','日和、こっちこっち。……ねえ、いきなりで悪いけど、尋問、大丈夫だった？','wide'],
 ['妖狐','えっ……どうして、そのこと知ってるの？','fox'],
 ['佐藤理沙','澤村から聞いたの。「先日、立花さんのお宅にね」って。あいつ、得意げに話すんだもん。'],
 ['妖狐','澤村って……理沙、あの人と知り合いなの？','fox'],
 ['佐藤理沙','向こうが勝手に話しかけてくるだけ。病院で顔を合わせるたびによ。'],
 ['妖狐','病院に入れるの？　軍の指揮所になったんじゃ……。','fox'],
 ['佐藤理沙','うん、今は医療関係者しか通してくれないよ。でも私、看護師でしょ？　職員は特別に入れるの。'],
 ['妖狐','（病院なら、封鎖のことも、兵士の配置も分かるかもしれない……）','fox'],
 ['佐藤理沙','それより聞いてよ。あの人、「ちょっといいかな」って呼び止めて、結論にたどり着くまでに私の昼休みが終わるのよ。'],
 ['佐藤理沙','「要するに」って三回も言うの。ちっとも要約してないくせに！','wide'],
 ['妖狐','ふふっ……分かる。途中で何の話だったか忘れそうになったわ。','fox'],
 ['佐藤理沙','でもあれで国立研究所の所長だからね。下手に逆らえないのよ。'],
 ['佐藤理沙','そんな男が家にまで来たんでしょ。怖かったよね。……少しでも日和を元気づけたくて、今日、呼んだんだ。'],
 ['妖狐','……じゃあ、一つだけお願い、聞いてくれる？','fox'],
 ['佐藤理沙','もちろん。私にできることなら。'],
 ['妖狐','理沙のナース服姿、見てみたいな。仕事してる理沙を見たら、私も元気が出そうで。','fox'],
 ['佐藤理沙','……それで元気になるの？　変な日和。まあいいや、ちょっと待ってて。','wide']
]
const beyondLines=[
 ['佐藤理沙','えっ……？　ここ、どこ？　さっきまで私の部屋に……。','girl'],
 ['佐藤理沙','日和？　ねえ、何が起きてるの？','wide'],
 ['妖狐','……私は、日和じゃない。','fox'],
 ['佐藤理沙','……え？　じゃあ、あなた、誰なの……？','girl'],
 ['妖狐','あなたは、ただ友達を心配してくれただけなのに。……ごめんなさい、理沙。','fox']
]
function fourthTalk(mode,lines,done){
 risa.mode=mode;risa.age=0;homeHint.hidden=true
 startEncounter(home.room,lines,done)
}
function fourthCue(){
 if(risa.mode!=='mail')return
 letter.hidden=talkIndex<1||talkIndex>2
 if(talkIndex===1)hearingSound('phone')
}
function receiveMail(){
 saveFifth('')
 risa.time=0
 savePoint('inside')
 p.set(-1.34,0,-.42);actor.rotation.y=1.15
 shadow.position.copy(p).setY(.024)
 fourthTalk('mail',mailLines,()=>{
  letter.hidden=true;risa.mode=''
  saveRisa('travel')
  void outsideHome()
 })
}
const risaRegret=[
 ['妖狐','（「少しでも日和を元気づけたくて」……そう言って、私をここに招いてくれたのに。）'],
 ['妖狐','（あのとき、ただ「ありがとう」って言って帰ればよかった。……ごめんね、理沙。）']
]
function nearRisaDoor(){
 return (risa.state==='done'||risa.state==='hospitalDone'||risa.state==='complete')&&checkpoint==='city'&&!home.active&&!pursuit.active&&p.distanceToSquared(risaFront)<=1.8**2
}
function risaTravel(){
 return risa.state==='travel'&&checkpoint==='city'&&!home.active&&!atTitle&&!pursuit.active&&!episode.active
}
function risaDestination(){
 if(!risaTravel()||life.down||cast||cut.active||airborne||encounter||conversation.open||pausePanel.open||prefs.open||menu.open||closet.open)return false
 const d=p.distanceTo(risaFront)
 homeHint.hidden=false
 const wrong=active.head!==hiyoriParts.head
 homeHint.textContent='第四話　／　南西の理沙の家へ　'+Math.ceil(d)+' m'+(wrong?'　・　二つ結びで訪問':'')
 if(d>1.75||p.z>=risaFront.z+1.35)return false
 if(wrong){homeHint.textContent='（日和の顔で会わなきゃ）　['+binding('KeyH')+'] 二つ結びに変更';return false}
 void visitRisa()
 return true
}
async function visitRisa(){
 saveRisa('visit')
 await stageLoad('第四話　／　佐藤理沙の家',async()=>{
  await setupHome(false,true)
  setRisaRoom()
 })
 risaConversation()
}
function setRisaRoom(){
 home.seated.visible=home.dad.visible=false
 p.set(-1.35,0,-.42);actor.rotation.y=1.55;shadow.position.copy(p).setY(.024)
 const guest=risa.guest??={}
 if(!guest.root){
  createDouble(guest,1);guest.ring.visible=false
  home.room.stage.add(guest.root)
 }
 guest.head=parts.head.findIndex(o=>o.id===risaLook.head)
 guest.outfit=parts.outfit.findIndex(o=>o.id==='offshoulder')
 guest.root.visible=true;guest.root.position.set(.28,0,-.42);guest.root.rotation.y=-1.55
 dress(guest);risa.time=0
}
function risaConversation(){
 fourthTalk('visit',risaLines,()=>{
  risa.mode='change';risa.age=0;keys={}
 })
}
function enterRisaDream(){
 risa.guest.root.visible=false
 spellAudio(true)
 cut.enemy.visible=cut.enemyShade.visible=false
 for(const o of cut.effects)o.visible=false
 cut.cast.forEach((s,i)=>{
  s.root.visible=i<2
  if(i<2){s.head=i?risa.guest.head:active.head;s.outfit=i?risa.guest.outfit:active.outfit;dress(s)}
 })
 fourthTalk('dream',beyondLines,()=>{
  risa.mode='take'
  startTakeCut({look:risaLook})
 })
}
function finishRisa(){
 risa.mode='reveal';risa.age=0;risa.timeFX=performance.now()
 home.room.stage.add(smoke)
 const purple=[0x8c42ea,0xc594ff,0xa45ce8,0xdebaff]
 transformFX('head',null,false,purple,risa.timeFX)
 transformFX('outfit',null,true,purple,risa.timeFX)
}
function adoptRisa(){
 for(const type of ['head','outfit']){
  collection[type].add(risaLook[type])
  active[type]=parts[type].findIndex(o=>o.id===risaLook[type])
  displayPart(type,active[type])
 }
 life.hp=life.max;healthHUD()
 saveCollection(risaLook);refreshOwnedLooks()
 saveRisa('done');savePoint('city')
}
function afterRisaReveal(){
 scene.add(smoke)
 fourthTalk('end',[
  ['妖狐','（……理沙の声だ。私を励まそうとしてくれたのに……。軍が何を企んでいるのか、この姿で病院に行って探ろう。）','fox'],
  ['第四話　／　姿奪い','「地雷系」の頭部と「ナース服」が使えるようになりました。','wide']
 ],async()=>{
  risa.mode=''
  await stageLoad('自由散策　／　南西の団地',async()=>{
   detachHome();await prepareCity(true);setCityNight(freeNight)
   resetMotion();p.copy(risaFront);shadow.position.copy(p).setY(.024)
   actor.rotation.y=yaw=HOME_FACING;pitch=.075;dist=3.6;goal=zoom=1
   resetGuard();resetCitizens();warmDistrict()
  })
 })
}
function fourthFrame(dt){
 risa.time+=dt;risa.age+=dt
 const mode=risa.mode
 if(mode==='take')return advanceSpecial(dt)
 if(mode==='dream')return dreamDialogueFrame(risa,talkLines[talkIndex][2])
 locomotion(dt,0,0)
 const guest=risa.guest
 if(guest?.root.visible)guest.anim.update(dt)
 let shot=talkLines[talkIndex]?.[2]
 if(mode==='mail')shot='fox'
 if(mode==='reveal'){
  if(risa.age>=.2&&risa.state==='visit')adoptRisa()
  storyView(new V(.78,1.16,.47),new V(-1.35,.91,-.42),49)
  tickFX(risa.timeFX+risa.age*1000)
  renderer.render(home.room.stage,cam)
  if(risa.age>=1.35)afterRisaReveal()
  return
 }
 if(mode==='change'){
  shot='fox'
  guest.root.visible=false
  if(risa.age>1.2){
   guest.outfit=parts.outfit.findIndex(o=>o.id===risaLook.outfit)
   dress(guest);guest.root.visible=true
   fourthTalk('uniform',[
    ['佐藤理沙','お待たせ。……ほら、これでいい？　なんだか家で着ると落ち着かないな。','wide'],
    ['佐藤理沙','日和？　どうしたの、そんな顔して。'],
    ['妖狐','……理沙。ちょっとだけ、目を閉じて。','fox']
   ],enterRisaDream)
  }
 }
 if(shot==='fox')storyView(new V(-.24,1.5,-1.25),new V(-1.35,1.31,-.42),42)
 else if(shot==='wide')storyView(new V(-.48,1.51,2.32),new V(-.55,.9,-.42),48)
 else storyView(new V(-1.03,1.48,.6),new V(.28,1.23,-.42),39)
 renderer.render(home.room.stage,cam)
}

const wardBedX=16,wardGoalZ=-13.6
// Sector 7 clinic. All footprints (metres) are also used for navigation and the radar.
function buildWardArt(freeVisit=false){
 const stage=new T.Scene(),layout=[],staff=[],pi=Math.PI
 stage.name='軍臨時指揮所　／　第一病棟'
 stage.background=new T.Color(0x9caaa6)
 stage.fog=new T.Fog(0xb2c2bb,15,48)
 let seed=4321
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pale=0xe4decb,steel=0x859696,iron=0x424e54,black=0x273338,sea=0x38716e,
  moss=0x668786,mint=0x98ebcc,red=0xaf4435,gold=0xe0a247
 const batches=new Map(),cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,10)
 const plane=new T.PlaneGeometry(),solid=new T.MeshLambertMaterial(),glow=new T.MeshBasicMaterial()
 const tf=new T.Object3D()
 function inst(shape,mat,x,y,z,w,h,d,color,ry=0,rz=0,rx=0){
  let group=batches.get(mat)
  if(!group)batches.set(mat,group=new Map())
  if(!group.has(shape))group.set(shape,[])
  tf.position.set(x,y,z);tf.scale.set(w,h,d);tf.rotation.set(rx,ry,rz,'YXZ');tf.updateMatrix()
  group.get(shape).push([tf.matrix.clone(),color])
 }
 const box=(x,y,z,w,h,d,c,mat=solid)=>inst(cube,mat,x,y,z,w,h,d,c)
 const cyl=(x,y,z,r,h,c,angle=0)=>inst(rod,solid,x,y,z,r,h,r,c,0,angle)
 const block=(kind,x,z,w,d,h)=>layout.push({kind,x,z,w,d,h})
 const card=(mat,x,y,z,w,h,a=0)=>inst(plane,mat,x,y,z,w,h,1,0xffffff,a)
 function art(w,h,draw,bright=false){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const g=c.getContext('2d');draw(g,w,h)
  const pixels=g.getImageData(0,0,w,h),data=pixels.data
  for(let i=0;i<data.length;i+=4){const v=(random()-random())*17;data[i]+=v;data[i+1]+=v;data[i+2]+=v}
  g.putImageData(pixels,0,0)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return bright?new T.MeshBasicMaterial({map}):new T.MeshLambertMaterial({map})
 }
 function text(g,value,x,y,size,color,max){
  g.fillStyle=color;g.font='bold '+size+'px "Yu Gothic UI", sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(value,x,y,max)
 }
 const signs=new Map()
 function sign(x,y,z,t,sub,w=2.4,reverse=false,color='#246561'){
  if(!signs.has(t))signs.set(t,art(640,144,g=>{
   g.fillStyle='#d7d9c8';g.fillRect(0,0,640,144);g.fillStyle=color;g.fillRect(5,5,630,134)
   text(g,t,320,53,69,'#fffdec',604);text(g,sub,320,113,29,'#cde3dc',594)
  },true))
  box(x,y,z,w+.06,w*.225+.05,.064,iron)
  card(signs.get(t),x,y,z+(reverse?-.035:.035),w,w*.225,reverse?pi:0)
 }
 const plaster=art(256,384,(g,w,h)=>{
  const f=g.createLinearGradient(0,0,0,h)
  ;[[0,'#8e9086'],[.18,'#c7c5b7'],[.53,'#dbd9c9'],[.68,'#c3c3b0'],[.681,'#6e928c'],[.94,'#61807d'],[1,'#395453']].forEach(([n,c])=>f.addColorStop(n,c))
  g.fillStyle=f;g.fillRect(0,0,w,h)
  for(let i=0;i<920;i++){g.fillStyle=i%2?'#64321509':'#fffffe0a';g.fillRect(random()*w,random()*h,random()*7,random()*62)}
  for(let y=261;y<h;y+=32){g.fillStyle='#23352d55';g.fillRect(0,y,w,1)}
  for(let x=0;x<w;x+=32)g.fillRect(x,261,1,123)
 })
 const curtainMat=art(256,256,(g,w,h)=>{
  for(let i=0;i<w;i++){const n=12*Math.sin(i*.2)+7*Math.sin(i*.41);g.fillStyle='rgb('+(126+n)+','+(173+n)+','+(168+n)+')';g.fillRect(i,0,1,h)}
  g.fillStyle='#ffffed55';g.fillRect(0,0,w,6);g.fillRect(0,222,w,4)
 })
 const ecg=art(256,192,(g,w,h)=>{
  g.fillStyle='#111e21';g.fillRect(0,0,w,h)
  for(let j=0;j<3;j++){
   const y=32+j*63,c=['#74ffbc','#8fcffa','#ffce89'][j]
   g.strokeStyle=c;g.lineWidth=3;g.beginPath()
   for(let x=10;x<183;x++){const p=x%52;g.lineTo(x,y+(j?7*Math.sin(x*.12+j):p===25?-25:p===28?13:p>40?4:0))}
   g.stroke();text(g,['72','98','123'][j],219,y,36,c,63)
  }
 },true)
 const chart=art(256,344,(g,w,h)=>{
  g.fillStyle='#825e40';g.fillRect(0,0,w,h)
  for(let j=0;j<6;j++){
   const x=9+122*(j%2),y=8+112*Math.floor(j/2)
   g.fillStyle=j===2?'#e6ca88':'#eee7d6';g.fillRect(x,y,112,103)
   g.fillStyle=j===4?'#af4935':'#45555d';g.fillRect(x+9,y+12,88,8)
   for(let i=0;i<8;i++)g.fillRect(x+9,y+27+8*i,40+random()*53,3)
  }
 })
 function wall(x,z,w,d){
  block('wall',x,z,w,d,3.8)
  const along=w>d,len=Math.max(w,d),count=Math.ceil(len/3.65)
  for(let j=0;j<count;j++){
   const k=((j+.5)/count-.5)*len
   box(x+(along?k:0),1.9,z+(along?0:k),along?w/count:w,3.8,along?d:d/count,0xffffff,plaster)
  }
  for(const [y,h,r,c] of [[.08,.16,.046,iron],[1.03,.08,.085,steel],[1.24,.047,.027,pale],[3.69,.2,.09,steel]])
   box(x,y,z,w+r,h,d+r,c)
 }
 for(const s of [-1,1]){
  wall(0,s*20,40,.3);wall(s*20,0,.3,40)
  wall(s*6.35,-11,6.3,.24)
  wall(s*15.95,-11,8.1,.24)
  box(s*10.7,3.3,-11,2.4,1,.24,pale)
  for(const x of [9.5,11.9])box(s*x,1.42,-11,.083,2.84,.31,steel)
  wall(s*5.5,-15.5,.22,9)
  wall(s*3.44,1.5,.22,8.3)
  wall(s*7.22,1.55,7.6,.22)
  wall(s*10.95,-.65,.22,4.6)
  wall(s*10.95,5.46,.22,2.9)
  wall(s*15.45,1.5,.22,8.5)
  wall(s*11.5,11.6,2.5,.24)
  wall(s*3.67,16.8,.24,5.9)
  wall(s*18.65,11.6,2.7,.24)
  for(const z of [-8.92,10.72]){
   box(s*3.58,1.9,z,.54,3.8,.54,0xb9b9aa);block('pillar',s*3.58,z,.54,.54,3.8)
   box(s*3.58,.58,z,.58,1.16,.58,moss)
  }
 }
 // The centre passage is uninterrupted; the header is overhead only.
 box(0,3.31,-11,6.22,.98,.27,pale)
 for(const s of [-1,1]){
  box(3.12*s,1.41,-11,.17,2.82,.35,iron)
  box(3.30*s,2.39,-10.81,.22,.18,.1,mint,glow)
  box(s*1.09,1.37,19.77,2.16,2.74,.14,steel)
  box(s*1.09,1.63,19.68,1.55,.93,.055,iron)
  box(s*1.09,1.63,19.64,1.42,.82,.024,0x76918e)
  box(s*.2,1.11,19.59,.09,.5,.11,pale)
 }
 sign(10.7,3,-10.79,'特別病室　 01','RESTRICTED   /   WARD 01',3.36,false,'#943c2f')
 sign(0,3.05,19.62,'出　口','EXIT',1.95,true)
 for(const z of [10.5,-3.75]){
  for(const x of [-1,1])box(x,3.48,z,.025,.57,.025,iron)
  sign(0,2.9,z,z>0?'↑　特別病室　01':'特別病室　01　→',z>0?'WARD 01    /    STRAIGHT AHEAD':'WARD 01    /    TURN RIGHT',2.68)
 }
 function windowPane(x,z){
  box(x,2,z,2.86,1.81,.14,iron);box(x,2,z+.084,2.71,1.67,.05,0xb1c6c5,glow)
  for(let i=0;i<9;i++)box(x,2.71-.137*i,z+.135,2.7,.056,.09,steel)
  box(x,2,z+.165,.07,1.72,.07,iron);box(x,1.08,z+.04,3,.11,.33,pale)
 }
 for(const x of [-17,-12,-8,-3.5,0,3.5,8,12,17])windowPane(x,-19.77)
 function bottle(x,y,z,i){
  const h=.13+random()*.12
  cyl(x,y+h/2,z,.064,h,i%3?0xe8e4d3:0x875336)
  cyl(x,y+h+.015,z,.053,.034,i%2?sea:red)
  cyl(x,y+h*.48,z,.065,.066,i%2?0x8cbbb5:0xe5b67a)
 }
 function cupboard(x,z){
  block('cabinet',x,z,2.18,.72,2.3)
  box(x,1.15,z-.27,2.18,2.3,.18,moss)
  for(const s of [-1,1]){
   box(x+s*1.055,1.15,z,.07,2.3,.72,pale)
   box(x+s*.502,.45,z,1,.83,.65,0xb2baae)
   box(x+s*.103,.54,z+.35,.04,.18,.052,iron)
  }
  for(let i=0;i<5;i++){
   const y=.89+i*.345
   box(x,y,z,2.14,.05,.72,pale)
   if(i===4)break
   if(i%2)for(let j=0;j<6;j++){
    const k=x-.835+j*.333
    box(k,y+.16,z,.29,.262,.44,j%2?pale:steel)
    box(k,y+.19,z+.225,.23,.07,.018,j%2?sea:red)
   }else for(let j=0;j<9;j++)bottle(x-.86+j*.213,y+.026,z+.12,j+i)
  }
 }
 function monitor(x,y,z){
  box(x,y+.27,z,.67,.54,.26,iron)
  card(ecg,x,y+.28,z+.131,.59,.435)
  box(x,y+.071,z+.147,.04,.021,.021,mint,glow)
 }
 function desk(x,z,reception=false){
  const w=reception?4.6:2.75
  block('desk',x,z,w,1,1.44)
  box(x,.46,z,w-.1,.92,.88,moss)
  box(x,.925,z,w,.09,1,pale)
  for(let j=-1;j<=1;j++){
   box(x+j*w*.304,.48,z+.451,w*.285,.75,.036,0xc3c7b6)
   box(x+j*w*.304,.72,z+.494,.24,.035,.058,iron)
  }
  monitor(x-.45,.98,z-.11)
  box(x-.45,.995,z+.28,.6,.04,.21,steel)
  for(let i=0;i<4;i++)bottle(x+.2+i*.23,.974,z+.06,i)
  box(x+.58,.989,z+.32,.54,.03,.27,0xe7e6d7)
  if(reception){
   box(x,.825,z+.61,w,1.16,.14,sea)
   box(x,1.41,z+.62,w+.18,.081,.43,pale)
   sign(x,.89,z+.73,'受　付','RECEPTION',1.68)
  }
 }
 function chairs(x,z){
  block('seat',x,z,3.63,.68,1.03)
  box(x,.33,z,3.55,.08,.12,iron)
  for(const s of [-1,1])box(x+s*1.31,.19,z,.08,.38,.53,steel)
  for(let i=-2;i<=2;i++){
   box(x+i*.72,.438,z,.66,.123,.625,moss)
   box(x+i*.72,.77,z-.28,.66,.59,.11,sea)
  }
 }
 function bed(x,z,special=false){
  block('bed',x,z,1.05,2.26,.72)
  for(const s of [-1,1]){
   for(const q of [-1,1]){
    cyl(x+s*.415,.336,z+q*.94,.032,.55,steel)
    cyl(x+s*.415,.095,z+q*.94,.093,.061,iron,pi/2)
   }
   box(x,.7,z+s*1.095,1.05,.44,.076,steel)
   box(x,.739,z+s*1.095,.88,.274,.089,0xabc2b7)
   box(x,.564,z+s*1.095,.99,.07,.081,iron)
  }
  box(x,.3,z,.9,.08,1.94,iron)
  box(x,.548,z,1.04,.075,2.2,steel)
  box(x,.655,z,1.015,.13,2.108,0xe6e5db)
  box(x,.758,z-.76,.77,.086,.43,0xf7f1da)
  if(!special)box(x,.697,z+.29,1.025,.103,1.42,0x699491)
  // Drip stand, trolley with vital signs monitor.
  const u=x-.8
  block('cart',x-1.27,z-.56,1.31,1.07,1.85)
  cyl(u,.94,z-.48,.022,1.8,steel);cyl(u,1.84,z-.48,.019,.39,iron,pi/2)
  box(u-.12,1.66,z-.48,.162,.33,.089,0xb7d6d5)
  box(u-.12,1.69,z-.43,.11,.08,.02,pale)
  box(u-.12,1.21,z-.48,.009,.6,.009,steel)
  box(u,.055,z-.48,.35,.062,.36,iron)
  box(x-1.48,.58,z-.73,.74,1,.64,steel)
  for(let i=0;i<4;i++){
   box(x-1.48,.25+i*.21,z-.386,.69,.19,.055,pale)
   box(x-1.48,.25+i*.21,z-.343,.25,.033,.045,iron)
  }
  monitor(x-1.48,1.1,z-.74)
  if(!special){
   box(x+1,1.54,z,.055,2.35,2.72,0xffffff,curtainMat)
   box(x+1,2.78,z,.09,.06,2.83,iron)
   block('screen',x+1,z,.07,2.72,2.73)
   for(const q of [-1,1])cyl(x+1,3.28,z+q*1.2,.017,1.04,iron)
  }
 }
 bed(wardBedX,-16,true)
 bed(-2,-16.7);bed(2,-16.7)
 for(const s of [-1,1]){
  cupboard(s*4.06,-18.84)
  for(const n of (s>0?[8.35]:[8.35,12.58,17.15]))bed(s*n,-16.7)
  desk(s*7.3,2.26)
  cupboard(s*4.91,2.18)
  desk(s*7.32,-1.72)
  cupboard(s*17.26,-1.25)
  desk(s*17.59,3.5)
  staff.push([s*7.3,3.29,pi],[s*17.41,4.54,pi])
  chairs(s*14.85,17.2);chairs(s*14.85,14.9)
  for(const x of [5.1,8.82,17])card(chart,s*x,1.78,-10.87,.83,1.11)
  sign(s*7.21,2.62,1.73,s<0?'薬 剤 室':'処 置 室',s<0?'PHARMACY':'TREATMENT')
  sign(s*14.75,2.7,-10.83,s<0?'病 区　A':'病 区　B',s<0?'WARD  A':'WARD  B')
 }
 desk(7.4,13.97,true);staff.push([7.4,12.86,0])
 desk(-7.43,12.61);staff.push([-7.43,13.69,pi])
 chairs(-7.23,16.61)
 cupboard(9.9,17.59);cupboard(7.66,17.59)
 // Suspended theatre light and two tall oxygen cylinders.
 for(const x of [wardBedX,-7.3,7.3]){
  const z=x===wardBedX?-16:-1.49
  cyl(x,3.37,z,.05,.86,steel);cyl(x,2.93,z,.57,.16,iron);cyl(x,2.83,z,.536,.06,pale)
  for(let j=0;j<6;j++)cyl(x+.32*Math.sin(j*pi/3),2.788,z+.32*Math.cos(j*pi/3),.118,.048,0xfcf8da)
 }
 for(const x of [18.5,18.86]){
  cyl(x,.66,-16.5,.168,1.26,sea);cyl(x,1.32,-16.5,.056,.135,iron);cyl(x,1.43,-16.5,.093,.049,gold)
  cyl(x,.97,-16.5,.169,.19,pale);block('oxygen',x,-16.5,.34,.34,1.41)
 }
 // Fluorescents, service conduits and ceiling grid.
 box(0,3.89,0,40,.18,40,0xb0b7ac)
 for(let i=-19;i<=19;i+=2){
  box(i,3.79,0,.021,.022,40,steel);box(0,3.79,i,40,.022,.021,steel)
 }
 for(const x of [-17,-13,-7,0,7,13,17])for(const z of [-17,-12.8,-6,0,5,9.5,15.6]){
  if(z===-17||z===0&&Math.abs(x)===7||z===9.5&&!x)continue
  box(x,3.68,z,2,.16,.5,iron)
  for(const s of [-1,1])box(x,3.582,z+s*.11,1.84,.056,.126,0xe7f5ff,glow)
 }
 for(const s of [-1,1]){
  for(const y of [3.2,3.32,3.44])box(0,y,19.72,39.6,.054,.064,y===3.32?red:iron)
  box(2.54*s,3.56,0,.32,.32,39.55,steel)
  for(let i=-18;i<=18;i+=2)box(2.54*s,3.56,i,.344,.344,.07,iron)
 }
 const floor=art(2048,2048,(g,w,h)=>{
  g.fillStyle='#929f97';g.fillRect(0,0,w,h)
  g.save();g.scale(w/40,h/40);g.translate(20,20)
  for(let i=-20;i<20;i++)for(let j=-20;j<20;j++){
   g.fillStyle=random()>.5?'#eee8c919':'#1d393e0c';g.fillRect(i,j,1,1)
   g.strokeStyle='#37433f4d';g.lineWidth=.018;g.strokeRect(i,j,1,1)
  }
  for(let j=-18;j<20;j+=5){
   const glow=g.createRadialGradient(0,j,.1,0,j,3.75)
   glow.addColorStop(0,'#fcf4db5c');glow.addColorStop(1,'#fffefe00');g.fillStyle=glow;g.fillRect(-4,j-4,8,8)
  }
  for(const {x,z,w,d} of layout){
   g.fillStyle='#1220271f'
   for(const r of [.36,.24,.14,.09,.05])g.fillRect(x-w/2-r,z-d/2-r,w+r*2,d+r*2)
  }
  if(!freeVisit)drawWardTrail(g,false)
  g.restore()
 })
 function drawWardTrail(g,back){
  const path=[[0,18.75],[0,-6],[10.7,-6],[10.7,wardGoalZ],[wardBedX,wardGoalZ]]
  if(back)path.reverse()
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],dx=path[i][0]-x,dz=path[i][1]-z,len=Math.hypot(dx,dz)
   g.save();g.translate(x,z);g.rotate(Math.atan2(dx,-dz))
   g.fillStyle=back?'#8c5421':'#206361';g.fillRect(-.39,-len-.39,.78,len+.78)
   for(let j=1;j<len-.6;j+=2.5){
    g.strokeStyle='#ebefd6';g.lineWidth=.088;g.beginPath();g.moveTo(-.26,.24-j);g.lineTo(0,-j);g.lineTo(.26,.24-j);g.stroke()
   }
   g.restore()
  }
  if(!back)text(g,'01',wardBedX,wardGoalZ,.39,'#f3ecd3',.59)
 }
 function wardTrail(back){
  const g=floor.map.image.getContext('2d');g.save();g.scale(2048/40,2048/40);g.translate(20,20)
  drawWardTrail(g,back);g.restore();floor.map.needsUpdate=true
 }
 inst(plane,floor,0,0,0,40,40,1,0xffffff,0,0,-pi/2)
 for(const [material,shapes] of batches)for(const [shape,items] of shapes){
  const mesh=new T.InstancedMesh(shape,material,items.length),tint=new T.Color()
  for(const [i,[matrix,c]] of items.entries()){mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,tint.set(c))}
  mesh.computeBoundingSphere();stage.add(mesh)
 }
 const key=new T.DirectionalLight(0xfff3de,1.12);key.position.set(3,8,4)
 const rim=new T.DirectionalLight(0xb0d2ee,.71);rim.position.set(-6,5,-5)
 stage.add(new T.HemisphereLight(0xf0f5ff,0xb6b8ac,1.65),key,rim)
 return {stage,layout,staff,wardTrail}
}

const ward={active:false,mode:'',stage:null,patrol:[],staffActors:[],time:0}
const surgeonLook={head:'buns',outfit:'coat'}
const clinicDressCode=[
 ['病院の警備兵','あっ、すみません！　今は看護師さんでも、ナース服を着てないと中に入れない決まりなんすよ。'],
 ['病院の警備兵','その格好じゃ通せないっす。お手数っすけど、着替えてからもう一度来てください。'],
 ['妖狐','（理沙の顔に、ナース服。両方そろえて出直さなきゃ。）']
]
const clinicSuspicion=[
 ['病院の警備兵','あれ？　うちの看護婦さんっすか？　見かけない顔っすね。ちょっと名簿を確認するんで、お名前、いいっすか？'],
 ['妖狐','ええと、私は……その……。'],
 ['妖狐','（この顔で「佐藤理沙です」なんて言えないし……。ほかの看護婦の名前なんて、知らないわよ！）'],
 ['病院の警備兵','……自分の名前が言えないんすか？　まさか、看護婦に成りすまして医薬品をくすねに来たコソ泥じゃないっすよね？'],
 ['病院の警備兵','ナース服を着ていても、本人だと確認できないと通せないっす。今すぐその服、着替えてきてください。'],
 ['妖狐','ち、違います！　……失礼しましたっ！']
]
const clinicAdmission=[
 ['病院の警備兵','あっ、佐藤さん！　お疲れさまっす。今日はお休みじゃなかったんすか？'],
 ['妖狐','ちょっと病棟に用があって。……通ってもいい？'],
 ['病院の警備兵','もちろんっす！　お通りください、理沙さん。'],
 ['妖狐','（うまくいった。軍がここを指揮所にしてるなら、封鎖を抜ける糸口があるはず……）']
]
const supplyRequest=[
 ['医師','佐藤さん！　ちょうどよかった。この医療箱を奥の病室まで届けてくれないか。'],
 ['医師','滅菌ガーゼと点滴の交換分が入ってる。床の矢印に沿って北東の角の特別病室まで行って、中の先生に直接渡してくれ。'],
 ['妖狐','はい、お預かりします。','fox'],
 ['妖狐','（中まで兵士が巡回してる。近くで顔を見られたらまずい。術も使わずに通り抜けよう。）','fox']
]
const bedsideTalk=[
 ['妖狐','失礼します。頼まれていた医療品をお届けに来ました。','wide'],
 ['澤村の助手','ありがとう、佐藤さん。ちょうどガーゼを替えるところだったの。そこに置いてくれる？'],
 ['妖狐','（この人……澤村と一緒に、日和の家に来た人だ。）','fox'],
 ['妖狐','あの……その方、ずいぶんひどいお怪我ですね。','fox'],
 ['澤村の助手','この前のセクター57のテロ、覚えてる？　この人、あのとき巻き込まれたの。','patient'],
 ['澤村の助手','まだ痛む？　……無理にしゃべらなくていいからね。','wide'],
 ['妖狐','でも、どうして研究所の方が手当てを？　病院の先生は……。','fox'],
 ['澤村の助手','……声を落として。あの事件を起こした組織の一員が、医者に成りすましているかもしれないの。'],
 ['澤村の助手','誰が紛れ込んでいるか分からないうちは、民間の先生にうかつに治療を任せられない。特に、現場を見たこの人はね。'],
 ['澤村の助手','だから、私が診てるの。研究所では所長の助手だけど、ちゃんと国家試験に受かって医師免許も持ってるのよ。'],
 ['妖狐','（成りすまし、か……。よりによって私に、そんな話を。）','fox'],
 ['澤村の助手','そうだ、佐藤さん。澤村所長、またあなたを呼び止めて長話してるでしょう。'],
 ['澤村の助手','この間も、お昼を食べ損ねてたじゃない。つらかったら、いつでも私を頼って。私から所長に言うから。'],
 ['妖狐','……じゃあ、今、頼ってもいいですか？','fox'],
 ['澤村の助手','今？　ええ、もちろん。どうしたの？'],
 ['妖狐','ほんの少しだけ、目をつむっていてほしいんです。','fox'],
 ['澤村の助手','目を？　……ふふ、変なお願いね。こうでいいのかしら。','eyes']
]
function wearingRisa(){
 return parts.head[active.head].id===risaLook.head&&parts.outfit[active.outfit].id===risaLook.outfit
}
function hospitalGuide(){
 if(risa.state!=='done'||checkpoint!=='city'||atTitle||episode.active||pursuit.active||home.active||!homeHint.hidden||cut.active||life.down||conversation.open||menu.open||prefs.open||pausePanel.open||closet.open)return
 const d=Math.hypot(p.x-CLINIC.x-.55,p.z-CLINIC.z-7.55)
 homeHint.hidden=false
 homeHint.textContent='第四話　／　病院で軍の情報を探る　'+Math.ceil(d)+' m　・　'+(wearingRisa()?'入口の警備兵と話す':'地雷系 ＋ ナース服で訪問')
}
function wardMode(mode){
 ward.mode=mode;ward.age=0;keys={};queued=false
 document.body.classList.toggle('delivering',mode==='deliver')
}
function wardTalk(mode,lines,done){
 wardMode(mode)
 startEncounter(ward,lines,done)
}
function wardLook(look){
 for(const key of ['head','outfit']){
  active[key]=parts[key].findIndex(o=>o.id===look[key])
  displayPart(key,active[key])
 }
}
async function enterHospital(){
 await stageLoad(chapters.ward,setupWard)
 wardTalk('doctor',supplyRequest,()=>wardMode('deliver'))
}
async function setupWard(){
 if(!ward.stage)await createWard()
 await loadSiege()
 ward.active=true
 savePoint('ward')
 document.body.classList.add('inWard')
 homeHint.hidden=postHint.hidden=takeHint.hidden=true
 clearStoryEffects();resetCitizens()
 ward.oldLoss=overScreen.querySelector('small').textContent
 ward.stage.add(actor,shadow,smoke)
 resetWard()
}
function resetWard(){
 if(overScreen.open)overScreen.close()
 ward.returning=risa.state==='hospitalDone'
 resetMotion();resetLife();wardLook(risaLook)
 p.set(0,0,17.65);actor.rotation.set(0,Math.PI,0);shadow.position.copy(p).setY(.022)
 actor.visible=shadow.visible=true
 for(const m of materials)m.opacity=1
 ward.time=0;ward.alertGuard=null
 yaw=0;pitch=.11;dist=2.05;goal=zoom=1
 for(const g of ward.patrol){
  g.pos.copy(g.route[0]);g.target=1;g.root.rotation.y=Math.atan2(g.route[1].x-g.pos.x,g.route[1].z-g.pos.z);g.motion.reset()
 }
 ward.assistant.root.visible=true;ward.assistant.root.rotation.y=-1.49
 ward.patient.deadTime=1.4;ward.patient.motion.tick(0,0,0)
 wardMode('deliver')
 overScreen.querySelector('small').textContent='正体が発覚した　／　医療品の配達から再開'
 if(ward.returning)startExitWalk()
 else setWardGuide(false)
 last=performance.now()
}
function leaveWard(){
 clearSiege()
 if(overScreen.open)overScreen.close()
 overScreen.querySelector('small').textContent=ward.oldLoss
 actor.remove(ward.box);ward.box.visible=false
 gestures.restore();tickFX(performance.now()+1000)
 scene.add(actor,shadow,smoke)
 document.body.classList.remove('inWard','delivering')
 ward.active=false;wardMode('')
 cam.fov=62;cam.updateProjectionMatrix()
}
function wardCaught(g){
 if(ward.mode!=='deliver')return
 if(menu.open)closeSummon()
 if(closet.open)exitWardrobe(false)
 ward.alertGuard=g||ward.patrol.reduce((a,b)=>a.pos.distanceToSquared(p)<b.pos.distanceToSquared(p)?a:b)
 wardTalk('caught',[['警備兵','例の女狐を見つけた']],()=>{
  wardMode('lost');overScreen.showModal();byId('retry').focus()
 })
}
function wardGuard(x,z,stage,model=soldierTemplates.rifle){
 const body=copySoldier(model),root=new T.Group(),shade=shadow.clone()
 shade.position.set(0,.018,0);shade.material=shadow.material.clone()
 root.add(body,shade);stage.add(root);root.position.set(x,0,z)
 const g={root,body,shade,pos:root.position,kind:'rifle',state:'patrol',hp:100,deadTime:0}
 g.motion=makeGuardMotion(body,shade,g);g.motion.reset()
 return g
}
function wardWoman(head,outfit,x,z,angle){
 const person={head:parts.head.findIndex(o=>o.id===head),outfit:parts.outfit.findIndex(o=>o.id===outfit)}
 createDouble(person,1);dress(person)
 person.ring.visible=false
 ward.stage.add(person.root)
 person.root.position.set(x,0,z);person.root.rotation.y=angle
 person.bones=Object.fromEntries(person.sk.bones.map(b=>[b.name,b]))
 return person
}
function wardSupplyBox(){
 const kit=new T.Group()
 function slab(w,h,d,y,z,color){
  const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color}))
  mesh.position.set(0,y,z);kit.add(mesh)
 }
 slab(.388,.225,.282,0,0,0xc7d6ca);slab(.40,.047,.29,.09,0,0x347572)
 slab(.12,.032,.29,-.016,0,0xb83733);slab(.032,.12,.291,-.016,0,0xb83733)
 return kit
}
async function createWard(){
 const src=(await modelData('doctorModel'))
 const doctor=await new GLTFLoader().parseAsync(src.buffer,'')
 ward.doctorClips=doctor.animations
 Object.assign(ward,buildWardArt())
 const {stage}=ward
 ward.box=wardSupplyBox()
 const trolley=new T.Mesh(new T.BoxGeometry(.67,.055,.53),new T.MeshLambertMaterial({color:0xafc4c6}))
 trolley.position.set(wardBedX-2,.89,-15.57);stage.add(trolley)
 for(const side of [-1,1]){
  const leg=new T.Mesh(new T.BoxGeometry(.044,.89,.43),trolley.material)
  leg.position.set(wardBedX-2+.276*side,.45,-15.57);stage.add(leg)
 }

 const box=(x,z,w,d,h)=>new T.Box3(new V(x-w/2,0,z-d/2),new V(x+w/2,h,z+d/2))
 ward.obstacles=ward.layout.map(({x,z,w,d,h})=>box(x,z,w,d,h))
 ward.walls=ward.obstacles.map(o=>o.clone().expandByScalar(bodyRadius))
 ward.walls.push(box(wardBedX-2,-15.57,1.45,1.31,1))
 function physician(x,z,angle,working){
  const root=copySoldier(doctor.scene),anim=new T.AnimationMixer(root)
  const clip=T.AnimationClip.findByName(doctor.animations,working?'Working':'Idle')||doctor.animations[0]
  if(clip)anim.clipAction(clip).play()
  root.position.set(x,0,z);root.rotation.y=angle
  const ground=shadow.clone();ground.position.set(x,.022,z);ground.scale.setScalar(.86)
  stage.add(root,ground)
  return {root,anim,ground}
 }
 ward.doctor=physician(1,15,-.38,false)
 ward.staffActors=ward.staff.map(([x,z,yaw],i)=>i%2?physician(x,z,yaw,true):wardWoman(['pony','twin','wolfbob'][i/2],'nurse',x,z,yaw))
 for(const s of [ward.doctor,...ward.staffActors]){
  const {x,z}=s.root.position
  ward.walls.push(box(x,z,1.13,1.13,1.8))
 }
 ward.assistant=wardWoman('buns','coat',wardBedX+1.18,-16,-1.49)
 const patient=ward.patient=wardGuard(wardBedX,-16,stage)
 patient.shade.visible=false;patient.body.getObjectByName('Rifle').scale.setScalar(.0001)
 patient.root.position.y=.73;patient.state='down';patient.deadTime=1.4
 patient.motion.tick(0,0,0)
 // The cover drapes over the bent knees and down to the mattress.
 const cloth=new T.BoxGeometry(.98,.42,1.17,32,3,32),vertices=cloth.attributes.position
 for(let i=0;i<vertices.count;i++){
  const x=vertices.getX(i),z=vertices.getZ(i),v=(vertices.getY(i)+.21)/.42
  const ridge=.094*Math.exp(-((z+.12)**2)/.055)
  const edge=1-.66*Math.pow(Math.abs(x)/.49,5)
  const tuck=.11*ease((z-.24)/.34)
  const fold=.009*Math.cos(38*z+4*x)+.008*Math.sin(23*x+2*z)
  vertices.setY(i,v*((.423+ridge-tuck)*edge+fold))
 }
 cloth.computeVertexNormals()
 const wrap=new T.Mesh(cloth,new T.MeshLambertMaterial({color:0x84aba5}))
 wrap.position.set(wardBedX,.72,-15.57);stage.add(wrap)
 ward.mist=Array.from({length:28},()=>{
  const s=new T.Sprite(new T.SpriteMaterial({map:stamps.mist,color:0xffa6da,transparent:true,depthWrite:false}))
  s.visible=false;stage.add(s);return s
 })
 // Separate out-and-back beats along the aisles, with a turn at each junction.
 const routes=[
  [[-5,9],[-13,9],[-13,3.1]], [[13,3.1],[13,9],[5,9]],
  [[-13,0],[-13,-6],[-5,-6]], [[5,-6],[13,-6],[13,0]],
  [[-3.2,9],[0,9],[0,3.1]], [[3.2,-6],[0,-6],[0,0]]
 ]
 for(const [a,corner,b] of routes){
  const g=wardGuard(0,0,stage)
  g.route=[a,corner,b,corner].map(([x,z])=>new V(x,0,z))
  ward.patrol.push(g)
 }

}
function wardStaff(dt){
 ward.doctor.anim.update(dt)
 for(const [i,s] of [...ward.staffActors,ward.assistant].entries()){
  const a=s.bones
  if(!a){s.anim.update(dt);continue}
  const joints=[a.Head,a.Spine,a.ArmL,a.ArmR,a.ElbowL,a.ElbowR]
  if(s.restPose)joints.forEach((b,i)=>b.quaternion.copy(s.restPose[i]))
  s.anim.update(dt)
  s.restPose=joints.map(b=>b.quaternion.clone())
  const wave=Math.sin(ward.time*2+i)
  if(s!==ward.assistant||['doctor','deliver','caught'].includes(ward.mode)){
   a.Spine.rotateX(.18+.05*wave);a.Head.rotateX(.23)
   a.ArmL.rotateX(-.31);a.ArmR.rotateX(-.41)
   a.ElbowL.rotateX(-.79+.12*wave);a.ElbowR.rotateX(-.64-.2*wave)
  }else if(ward.mode==='bed'&&talkLines[talkIndex]?.[2]==='eyes'){
   a.Head.rotateX(.36)
   const v=poseTools(a),vec=(x,y,z)=>new V(x,y,z).applyQuaternion(s.root.quaternion)
   v.arm('R',v.pos(a.Head).add(vec(-.061,.021,.173)),vec(-.65,-1,.22),vec(1,.05,-.12),vec(0,1,0))
  }else a.Head.rotateX(.07*wave)
 }
}
function wardGuards(dt){
 for(const g of ward.patrol){
  const goal=g.route[g.target],d=g.pos.distanceTo(goal),before=g.pos.clone()
  if(d===0)g.target=(g.target+1)%g.route.length
  else{
   const angle=Math.atan2(goal.x-before.x,goal.z-before.z)-g.root.rotation.y
   const turn=Math.atan2(Math.sin(angle),Math.cos(angle)),step=dt*5
   g.root.rotation.y+=clamp(turn,-step,step)
   if(Math.abs(turn)<=step)g.pos.lerp(goal,Math.min(1,dt*guardRules.patrol/d))
  }
  g.motion.tick(dt,g.pos.x-before.x,g.pos.z-before.z)
  if(ward.mode==='deliver'&&g.pos.distanceToSquared(p)<=.25)wardCaught(g)
 }
}
function wardContact(){
 const g=ward.patrol.find(g=>g.pos.distanceToSquared(p)<=.25)
 if(g){wardCaught(g);return true}
 return false
}
function wardDistance(){return Math.hypot(p.x-wardBedX,p.z-wardGoalZ)}
function wardMap(){
 const c=byId('wardPlan').getContext('2d')
 c.setTransform(10,0,0,10,220,220)
 c.fillStyle='#1f383f';c.fillRect(-22,-22,44,44)
 for(const o of ward.layout){
  c.fillStyle=o.h>2?'#82989b':'#45636b'
  c.fillRect(o.x-o.w/2,o.z-o.d/2,Math.max(o.w,.28),Math.max(o.d,.28))
 }
 if(ward.returning)drawExitPath(c)
 c.save();c.translate(ward.returning?0:wardBedX,ward.returning?18:wardGoalZ);c.rotate(.785);c.fillStyle='#ffdb84';c.fillRect(-.84,-.84,1.68,1.68);c.restore()
 let distance=Infinity
 for(const g of ward.patrol){
  distance=Math.min(distance,g.pos.distanceTo(p))
  c.fillStyle='#ff8968';c.beginPath();c.arc(g.pos.x,g.pos.z,.77,0,Math.PI*2);c.fill()
 }
 c.translate(p.x,p.z);c.rotate(-yaw);c.fillStyle='#78ffe7'
 c.beginPath();c.moveTo(0,-1.44);c.lineTo(.99,.96);c.lineTo(0,.6);c.lineTo(-.99,.96);c.fill()
 const range=byId('wardRange')
 range.style.color=distance<2?'#ff9572':''
 range.textContent=(ward.returning?'出口まで ':'特別病室 01 まで ')+Math.ceil(ward.returning?Math.hypot(p.x,p.z-18):wardDistance())+' m　／　兵士まで '+distance.toFixed(1)+' m'
}
function carrySupplies(){
 const kit=ward.box,tools=poseTools(gestures.rig)
 if(kit.parent!==actor)actor.add(kit)
 kit.visible=true
 kit.position.set(0,.97+footY-low*.27+Math.sin(phase*Math.PI*4)*.014,.32)
 kit.rotation.set(0,0,0)
 const rot=(x,y,z)=>new V(x,y,z).applyQuaternion(actor.quaternion)
 for(const s of [-1,1]){
  const wrist=kit.getWorldPosition(new V()).add(rot(.21*s,-.06,-.064))
  tools.arm(s>0?'L':'R',wrist,rot(s*.6,-1,-.3),rot(-.2*s,.2,1),rot(0,1,0))
 }
}
function wardMove(dt){
 yaw+=(key('ArrowLeft')-key('ArrowRight'))*dt*2
 pitch=clamp(pitch+(key('ArrowDown')-key('ArrowUp'))*dt*2,-.42,.88)
 move.set(key('KeyD')-key('KeyA'),0,key('KeyS')-key('KeyW')).normalize().applyAxisAngle(up,yaw).multiplyScalar(dt*speedLimit(dt))
 const x=p.x,z=p.z,prev=phase
 stepHero(dt,move.x,move.z)
 if(ward.mode!=='deliver')return
 const travel=Math.hypot(p.x-x,p.z-z)
 animateHero(dt,p.x-x,p.z-z,travel);footsteps(prev,travel)
 shadow.position.copy(p).setY(.024)
 if(ward.returning){
  if(p.z>=16.4&&Math.abs(p.x)<3.5){startSiege();return}
 }else{
  carrySupplies()
  if(wardDistance()<=1.45){deliverSupplies();return}
 }
 zoom+=(goal-zoom)*(1-Math.exp(-dt*14))
 const radius=2.7*zoom
 ray.origin.copy(p).setY(Math.min(3.25,1.43+camLift))
 offset.set(.38,radius*Math.sin(pitch),radius*Math.cos(pitch)).applyAxisAngle(up,yaw)
 ray.direction.copy(offset).normalize()
 let limit=offset.length()
 for(const b of ward.obstacles)if(ray.intersectBox(b,hit))limit=Math.min(limit,Math.max(.04,hit.distanceTo(ray.origin)-.17))
 dist=Math.min(limit,dist+dt*6)
 cam.position.copy(ray.origin).addScaledVector(ray.direction,dist);cam.position.y=clamp(cam.position.y,.22,3.38)
 cam.rotation.set(-pitch,yaw,0,'YXZ');cam.fov=62;cam.updateProjectionMatrix()
 actor.visible=dist>.42
 for(const m of materials)m.opacity=clamp((dist-.42)/.79,0,1)
 wardMap()
}
function deliverSupplies(){
 resetMotion();p.set(wardBedX-1.22,0,-15.27);actor.rotation.y=1.86
 shadow.position.copy(p).setY(.022)
 actor.visible=true;for(const m of materials)m.opacity=1
 ward.assistant.root.rotation.y=-1.3
 wardTalk('bed',bedsideTalk,()=>{
  ward.assistant.root.visible=false
  wardMode('take')
  startTakeCut({look:surgeonLook})
 })
}
function witnessTheft(){
 wardLook(surgeonLook)
 transformFX('head',null,false);transformFX('outfit')
 wardTalk('witness',[
  ['負傷兵','……先生？　今、二人……おい、あんた、先生に何をした！','patient'],
  ['負傷兵','誰か！　警備を……！　こちら特別病室、侵入者が……','patient'],
  ['妖狐','しっ。傷が開くわ。……少しだけ、眠っていて。','fox']
 ],()=>{wardMode('sleep');playCue('breath')})
}
function wardSleep(dt){
 const t=ward.age
 gestures.play(3,Math.min(.54,t*1.6)+ease((t-1.52)/.74)*.53)
 const patient=ward.patient
 patient.deadTime=.70+.7*sweep(t,.55,1.74);patient.motion.tick(dt,0,0)
 for(const [i,s] of ward.mist.entries()){
  const u=(t-.23-i*.036)/.87
  s.visible=u>0&&u<1
  if(!s.visible)continue
  const a=2.4*i
  s.position.set(wardBedX-1.01+1.07*u,1.32-.23*u+.18*Math.sin(a)*u,-15.58-1.06*u+.28*Math.cos(a)*u)
  s.scale.setScalar(.18+.59*u);s.material.opacity=.53*Math.sin(u*Math.PI)
 }
 if(t>2.3){
  gestures.restore()
  wardLook(risaLook);transformFX('head',null,false);transformFX('outfit')
  for(const key of ['head','outfit'])collection[key].add(surgeonLook[key])
  saveCollection(risaLook);refreshOwnedLooks()
  saveRisa('hospitalDone');savePoint('ward')
  wardTalk('end',[
   ['妖狐','（……眠ったみたい。今はまだ、理沙の姿に戻っておこう。）','wide'],
   ['第四話　／　特別病室 01','「二つ団子結び」の頭部と「白衣」が使えるようになりました。','fox'],
   ['妖狐','（白衣も手に入った。あの兵士が目を覚ます前に、正面の出口から病院を出よう。）','fox']
  ],startExitWalk)
 }
}
function wardFrame(now){
 if(pausePanel.open||prefs.open||closet.open||menu.open||ward.mode==='lost')return
 const dt=clamp((now-last)/1000,0,.06);last=now
 ward.time+=dt;ward.age+=dt
 if(ward.mode==='siege')return siegeFrame(dt)
 if(ward.mode==='take')return advanceSpecial(dt)
 wardStaff(dt)
 if(ward.mode!=='caught')wardGuards(dt)
 if(ward.mode==='deliver')wardMove(dt)
 if(ward.mode==='siege')return siegeFrame(0)
 if(ward.mode!=='deliver'){
  const shot=talkLines[talkIndex]?.[2],mode=ward.mode
  const local=([x,y,z])=>new V(x+(mode==='doctor'?0:wardBedX),y,z)
  const view=(a,b,fov)=>storyView(local(a),local(b),fov)
  if(mode!=='caught')locomotion(dt,0,0)
  if(mode==='caught'){
   const g=ward.alertGuard
   const forward=new V(Math.sin(g.root.rotation.y),0,Math.cos(g.root.rotation.y))
   actor.visible=false
   storyView(g.pos.clone().addScaledVector(forward,1.74).setY(1.61),g.pos.clone().setY(1.39),41)
  }else if(mode==='doctor'){
   if(shot==='fox')view([1.5,1.52,16.14],[0,1.22,17.65],39)
   else view([-.44,1.54,16.97],[1,1.32,15],38)
  }else{
   if(mode==='bed'&&talkIndex===0)carrySupplies()
   else if(ward.box.parent===actor){
    ward.stage.add(ward.box);ward.box.position.set(wardBedX-2,1.03,-15.57);ward.box.rotation.y=.23
   }
   if(mode==='witness'){
    ward.patient.deadTime=1.4-.7*sweep(ward.age,0,.51);ward.patient.motion.tick(dt,0,0)
   }
   if(mode==='sleep'){
    wardSleep(dt);view([1.67,2.18,-14.53],[-.55,1.13,-16.07],43)
   }else if(shot==='fox')view([.32,1.59,-15.52],[-1.22,1.31,-15.27],39)
   else if(shot==='patient')view([1.5,2.16,-15.13],[0,mode==='witness'?1.34:1.06,-16.43],42)
   else if(shot==='wide')view([-.13,1.94,-12.55],[0,.79,-15.9],44)
   else view([-.65,1.61,-15.05],[1.18,1.29,-16],37)
  }
 }
 tickFX(now);renderer.render(ward.stage,cam)
}

// Capture once per actor. The same local posture can then be staged at any yaw.
const captiveStates=new WeakMap()
function releaseCaptive(root){
 const state=captiveStates.get(root)
 if(!state)return
 state.apply(state.saved)
 captiveStates.delete(root)
}
function captivePose(root,soldier=false,standing=false){
 const old=captiveStates.get(root)
 if(old&&old.standing===standing){old.apply(old.pose);return}
 if(old)releaseCaptive(root)
 const rig={},bones=[]
 root.traverse(o=>{if(o.isBone){rig[o.name]=o;bones.push(o)}})
 const snapshot=()=>bones.map(b=>[b.position.clone(),b.quaternion.clone()])
 const apply=data=>bones.forEach((b,i)=>{b.position.copy(data[i][0]);b.quaternion.copy(data[i][1])})
 const saved=snapshot(),{pos,rot,local,arm}=poseTools(rig)
 const orientation=rot(root),v=(x,y,z)=>new V(x,y,z).applyQuaternion(orientation)
 const orient=(bone,x,y=0,z=0)=>local(bone,orientation.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(x,y,z))))
 const aim=(bone,next,direction)=>{
  const r=new T.Quaternion().setFromUnitVectors(pos(next).sub(pos(bone)).normalize(),direction.normalize())
  local(bone,r.multiply(rot(bone)))
 }
 const hips=soldier?rig.Pelvis:rig.Hips,spine=soldier?rig.Chest:rig.Spine,head=soldier?rig.Helmet:rig.Head
 if(!standing){
  orient(hips,0)
  hips.position.copy(hips.parent.worldToLocal(root.localToWorld(new V(0,soldier ? .510 : .388,-.065))))
  for(const s of [-1,1]){
   const side=s>0?'L':'R',thigh=rig['Thigh'+side],shin=rig['Shin'+side],ankle=rig[(soldier?'Boot':'Foot')+side]
   if(soldier){orient(thigh,0);orient(shin,0);orient(ankle,0)}
   const foot=rot(ankle)
   aim(thigh,shin,v(s*.045,-1,.26))
   aim(shin,ankle,v(-s*.12,soldier ? .36 : .395,-1))
   local(ankle,new T.Quaternion().setFromAxisAngle(v(1,0,0),1.79).multiply(foot))
  }
 }
 orient(spine,.085)
 orient(head,.18)
 for(const s of [-1,1]){
  const side=s>0?'L':'R'
  const pole=v(s,.47,.41)
  if(!soldier){
   const wrist=pos(head).add(standing?v(.135*s,.176,-.045):v(.139*s,.089,-.121))
   arm(side,wrist,pole,standing?v(-s,.62,-.15):v(-s,.29,-.25),standing?v(0,0,1):v(0,1,0))
  }else{
   const upper=rig['Arm'+side],lower=rig['Elbow'+side],hand=rig['Grip'+side]
   orient(upper,0);orient(lower,0)
   const origin=pos(upper),goal=pos(head).add(standing?v(.11*s,.26,0):v(.108*s,.105,-.155))
   const axis=goal.clone().sub(origin),d=axis.length(),a=origin.distanceTo(pos(lower)),b=pos(lower).distanceTo(pos(hand))
   const along=(d*d+a*a-b*b)/(2*d)
   axis.normalize()
   pole.addScaledVector(axis,-axis.dot(pole)).setLength(Math.sqrt(Math.max(0,a*a-along*along)))
   aim(upper,lower,pole.addScaledVector(axis,along))
   aim(lower,hand,goal.sub(pos(lower)))
   orient(hand,-.23,-s*1.58)
  }
 }
 captiveStates.set(root,{standing,saved,apply,pose:snapshot()})
}

// A cue is applied once when a line opens, even when the player advances quickly.
const siegeLines=[
 ['妖狐','……っ！　今の、銃声？','crack'],
 ['医師','振り向くな。両手を頭の上に置け。ゆっくりだ。','pistol'],
 ['妖狐','先生……？　さっき私に医療箱を渡した……。','hands'],
 ['医師','そうだ。手はそのまま。目だけで周りを見てみろ。','pistolUp'],
 ['妖狐','（廊下を巡回していた兵士が……みんな倒れてる！）','fallen'],
 ['武装した男','東西の通路、確保。正面も押さえた。これで病院は俺たちのものだ。','occupied'],
 ['武装した男','外にいた門番を連れてきた。','escort'],
 ['門番','佐藤さん……すみません。俺、ここの守りを任されてたのに……。病院、守れなかったっす。','gate'],
 ['医師','看護師も全員、中央の廊下へ。膝をついて、両手は頭の後ろだ。撮影を始める。','order'],
 ['武装した男','……回ってるぞ。','slate'],
 ['医師','我々は、国家解放戦線。東アジア連邦政府に告げる。','record'],
 ['医師','連邦は他国の主権を踏みにじり、軍を送り込み、幾つもの国を一方的に併合した。','record'],
 ['医師','我々の故郷も、今では地図の上に番号しか残っていない。この病院の占拠は、連邦への抗議だ。','record'],
 ['医師','一週間以内に、セクター１２０に囚われている我々の同志を全員解放せよ。','record'],
 ['医師','期限までに要求が受け入れられなければ、ここに映っている人質を全員殺す。','record'],
 ['医師','……撮影を止めろ。門番と、そこの看護師は奥の病室へ連れていけ。','cut'],
 ['戦線の男','ここだ。ベッドの前まで歩け。','march'],
 ['戦線の男','そこに膝をつけ。手は頭の後ろに戻せ。','kneel'],
 ['負傷兵','……う……。お前、その顔……覚えてるぞ。','wake'],
 ['負傷兵','セクター５７でテロを起こした連中だ！　よくも、俺の仲間を……！','rise'],
 ['負傷兵','あいつらの仇を……！','aim'],
 ['妖狐','……っ！','shot'],
 ['戦線の男','お前らもああなりたくなかったら、おとなしくしていろ。','warning'],
 ['妖狐','……セクター５７のテロ、あなたたちが起こしたの？','ask'],
 ['戦線の男','テロじゃない。解放のための抵抗だ。俺たちはセクター５５から８０までを、一つの独立国家にする。','answer'],
 ['戦線の男','５７じゃ、連邦の役人に逆らえば、その晩に家族ごと連れていかれた。','answer'],
 ['戦線の男','学校で故郷の言葉を話すなと命じられた。祭りも禁じられた。祖父の墓に刻んだ名前まで削られたんだ。','answer'],
 ['戦線の男','あれが連邦の言う「統合」だ。俺たちにしてみりゃ、文化浄化だよ。','answer'],
 ['妖狐','……それで、あの兵士たちと戦ったのね。','ask'],
 ['戦線の男','ああ。軍との銃撃戦で仲間が何人も捕まった。みんな、セクター１２０に移された。……もう質問は終わりだ。','answer'],
 ['妖狐','（小声で）……ねえ。あの人たち、仲間を取り戻したいのよね。なんとか話し合いで切り抜けられない？','whisper'],
 ['門番','（小声で）無理っすよ。あいつら、話の通じる連中じゃない。……軍だって、要求をのむわけがないっす。','despair'],
 ['門番','最後は俺たち人質ごと、ここを制圧するんすよ。……俺、何のために軍に入ったんだろ。','despair'],
 ['妖狐','……どうして、兵士になったの？','whisper'],
 ['門番','俺、こことは別の自治共和国の出なんす。セクター９８に、お袋を一人残してきてて。','despair'],
 ['門番','連邦軍なら、毎月ちゃんと仕送りできる。お袋を食わせていけるって思って、志願したんすよ。','despair'],
 ['門番','……せめて最後にもう一回くらい、母さんに会いたかったなぁ。','mother'],
 ['妖狐','……最後にすることないわ。私に、考えがあるの。','whisper'],
 ['妖狐','私、佐藤理沙じゃない。あなたたちが捜してる、あの白い耳の妖狐よ。','secret'],
 ['門番','は……？　あの、手配書の……！？　だ、だって、どう見ても佐藤さんじゃ……。','despair'],
 ['妖狐','しっ。……人に化けられるの。私があいつらを引きつける。その間に、あなたが人質を全員逃がして。','whisper'],
 ['門番','そんな、急に妖狐だなんて……。本当に一人で、あいつらを？','despair'],
 ['妖狐','あなたはみんなを連れて、ここから出るの。それで……お母さんに会いに帰りなさい。','secret'],
 ['門番','……正直、まだ信じられないっす。でも、ほかに手もない。……分かりました。みんな、俺が逃がすっす。','whisper'],
 ['戦線の男','おい、そこの二人！　さっきから何をぼそぼそ話してる！','suspicion'],
 ['妖狐','（……もう、誰かの顔を借りて隠れるのはここまで。今度は、私がみんなを逃がす番よ。）','resolve']
]

// Only the armed physician swaps the open hand for the curved fingers.
function fitPhysicianHand(doc,armed){
 const body=doc.getObjectByProperty('isSkinnedMesh',true)
 if(!body.openPalm){
  body.openPalm=body.geometry
  body.closedPalm=body.geometry.clone()
  const pos=body.closedPalm.attributes.position
  for(let i=0;i<pos.count;i++){
   const t=T.MathUtils.smoothstep(-pos.getX(i),.613,.675)
   if(t)pos.setXYZ(i,T.MathUtils.lerp(pos.getX(i),-.65,t),T.MathUtils.lerp(pos.getY(i),1.098,t),T.MathUtils.lerp(pos.getZ(i),.023,t))
  }
 }
 body.geometry=armed?body.closedPalm:body.openPalm
}
// Each grip is one mesh in weapon space. The cuffs overlap the animated wrists.
function weaponGrip(pistol){
 const geo=new T.SphereGeometry(1,10,7),v=new V(),q=new T.Quaternion(),coords=[],index=[]
 function pad(x,y,z,w,h,d,rx=0,ry=0,rz=0){
  const offset=coords.length/3
  q.setFromEuler(new T.Euler(rx,ry,rz))
  for(let i=0;i<geo.attributes.position.count;i++){
   v.fromBufferAttribute(geo.attributes.position,i).multiply(new V(w,h,d)).applyQuaternion(q)
   if(pistol)coords.push(-(z+v.z)/.235,(y+v.y)/.235,(x+v.x)/.235)
   else coords.push(x+v.x,y+v.y-1.396,z+v.z-.12)
  }
  for(const n of geo.index.array)index.push(n+offset)
 }
 const y=pistol?-.033:1.306,z=pistol?-.070:.309
 pad(-.032,y,z-.021,.036,.043,.053,-.2,.33)
 pad(-.026,y+.004,z,.017,.043,.036)
 pad(.018,y+.024,z+.004,.016,.015,.049,-.19)
 for(let i=0;i<4;i++){
  const h=y+.031-i*.019,front=z+(i===0?.052:.035)-i*.004
  pad(-.031,h,(z+front)/2,.015,.010,(front-z)/2+.012)
  pad(-.007,h,front,.034,.010,.013,0,-.13)
  pad(.017,h,front-.009,.011,.01,.016)
 }
 if(!pistol){
  pad(.047,1.349,.516,.042,.042,.065,-.32,-.22)
  pad(.018,1.366,.557,.052,.025,.054)
  pad(.036,1.398,.546,.015,.019,.057,-.29)
  for(let i=0;i<4;i++){
   const a=.592-i*.021
   pad(-.009,1.365,a,.032,.014,.012)
   pad(-.032,1.386,a,.013,.029,.011,.03,0,-.16)
   pad(-.028,1.409,a-.002,.012,.016,.011)
  }
 }
 geo.dispose()
 const shape=new T.BufferGeometry()
 shape.setAttribute('position',new T.Float32BufferAttribute(coords,3));shape.setIndex(index);shape.computeVertexNormals()
 return new T.Mesh(shape,new T.MeshLambertMaterial({color:pistol?0xd7ad91:0x453931}))
}

// Hospital return and occupation. The cast is loaded once with the ward.
const siege={group:null}
function setWardGuide(back){
 const hud=byId('wardHUD')
 hud.querySelector('strong').textContent=back?'正面の出口から病院を出る':'北東の角の特別病室へ医療品を届ける'
 hud.querySelector('aside').lastChild.textContent=back?'　 ◆ 出口':'　 ◆ 病室'
 ward.wardTrail(back)
}
function drawExitPath(c){
 c.strokeStyle='#e9bf76';c.lineWidth=.36;c.beginPath()
 c.moveTo(16,wardGoalZ);c.lineTo(10.7,wardGoalZ);c.lineTo(10.7,-6);c.lineTo(0,-6);c.lineTo(0,18);c.stroke()
}
function startExitWalk(){
 ward.returning=true;wardMode('deliver');resetMotion();setWardGuide(true)
 ward.assistant.root.visible=false
 ward.stage.add(ward.box);ward.box.visible=true;ward.box.position.set(wardBedX-2,1.03,-15.57);ward.box.rotation.y=.23
 p.set(15.8,0,wardGoalZ);yaw=Math.PI/2;actor.rotation.y=-yaw;pitch=.14;dist=2.4
 shadow.position.copy(p).setY(.024)
 overScreen.querySelector('small').textContent='正体が発覚した　／　病室から出口へ'
 last=performance.now()
}
async function loadSiege(){
 if(siege.group)return
 const model=async id=>(await new GLTFLoader().parseAsync((await modelData(id)).buffer,'')).scene
 const [front,pistol]=await Promise.all([model('frontModel'),model('sidearmModel')])
 const group=new T.Group();group.visible=false;ward.stage.add(group)
 front.getObjectByName('Rifle').add(weaponGrip(false))
 pistol.add(weaponGrip(true))
 const men=Array.from({length:4},()=>wardGuard(0,0,group,front))
 const gate=wardGuard(0,0,group,soldierTemplates.baton)
 gate.captive=true
 gate.body.getObjectByName('Rifle').scale.setScalar(.00001)
 const nurses=ward.staffActors.filter(s=>s.bones)
 const doc=copySoldier(ward.doctor.root)
 group.add(doc,pistol)
 pistol.scale.setScalar(.235);pistol.rotation.y=Math.PI/2
 const flash=new T.PointLight(0xffcb80,0,4)
 group.add(flash)
 const rig={},bind={}
 doc.traverse(o=>{
  if(o.isBone)rig[o.name]=o
  if(o.isSkinnedMesh)o.skeleton.bones.forEach((bone,i)=>{
   const m=o.skeleton.boneInverses[i].clone().invert()
   bind[bone.name]=new T.Quaternion().setFromRotationMatrix(m.extractRotation(m))
  })
 })
 const stamp=document.createElement('div')
 stamp.id='siegeRec';stamp.hidden=true;conversation.prepend(stamp)
 Object.assign(siege,{group,gate,men,nurses,doc,rig,bind,pistol,flash,stamp})
}
function putSiege(o,x,z,a=0){
 o.visible=true;o.position.set(x,0,z);o.rotation.y=a
 if(o===actor)shadow.position.copy(p).setY(.024)
}
function stagePhysician(x,z,aim){
 const {doc,rig,bind,pistol}=siege
 putSiege(doc,x,z)
 fitPhysicianHand(doc,aim)
 const bend=(bone,from,to)=>{
  const q=new T.Quaternion().setFromUnitVectors(from.normalize(),to.normalize())
  bone.quaternion.copy(bone.parent.getWorldQuaternion(new T.Quaternion()).invert()).multiply(q).multiply(bind[bone.name])
 }
 // The physician's forearm mesh extends past the last joint into the palm.
 for(const s of [-1,1]){
  const side=s>0?'L':'R',arm=rig['Arm'+side],elbow=rig['Elbow'+side],up=s<0&&aim
  bend(arm,new V(s*.223,-.135,-.004),up?new V(.02,-.18,1):new V(.2*s,-1,-.12))
  bend(elbow,new V(s*.208,-.109,.025),up?new V(0,.25,1):new V(-.1*s,-1,.42))
 }
 const grip=rig['ElbowR'].getWorldPosition(new V())
 pistol.visible=aim
 pistol.position.copy(grip).add(new V(.018,.106,.391))
}
function showWardStaff(show){
 for(const s of [ward.doctor,...ward.staffActors]){
  s.root.visible=show
  if(s.ground)s.ground.visible=show
 }
}
function startSiege(){
 const {group,nurses,gate,men}=siege
 siege.seats=nurses.map(n=>[n.root.position.clone(),n.root.rotation.y])
 showWardStaff(false)
 group.visible=true;gate.root.visible=false
 actor.visible=shadow.visible=true
 for(const m of materials)m.opacity=1
 resetMotion();putSiege(actor,0,16.45)
 stagePhysician(.18,15.58,false)
 for(const [i,g] of ward.patrol.entries()){
  const [x,z]=[[-2,7],[1.8,6],[-1.5,3],[2,1],[-2,-2],[1,-4]][i]
  putSiege(g.root,x,z,i%2?1.4:-1.4)
  g.state='down';g.deadTime=1.4;g.motion.tick(0,0,0)
 }
 for(const [i,g] of men.entries()){
  putSiege(g.root,i%2?2.65:-2.65,i<2?10:2,i%2?-.48:.48)
  g.state='fight';g.motion.tick(.7,0,0)
 }
 wardTalk('siege',siegeLines,finishSiege)
}
function siegeCue(){
 const {stamp,men,gate,nurses,doc,pistol}=siege
 const cue=siege.cue=siegeLines[talkIndex][2]
 ward.age=0
 stamp.hidden=cue!=='record'&&cue!=='slate'
 if(cue==='crack'){
  pistol.visible=false
  for(const delay of [0,.09,.18,.27, .62,.7,.78, 1.14,1.23,1.32,1.41,1.5])fireReport(p,false,delay)
 }
 if(cue==='pistol')stagePhysician(.18,15.58,true)
 if(cue==='hands')captivePose(actor,false,true)
 if(cue==='escort'||cue==='gate'){
  actor.visible=shadow.visible=doc.visible=pistol.visible=false
  for(const [i,g] of [gate,men[0],men[1]].entries()){
   putSiege(g.root,[0,-.86,.86][i],cue==='escort'?19.28:17.85,Math.PI)
   g.state='patrol';g.motion.reset()
  }
 }
 if(cue==='slate'){
  siege.recTime=0;shadow.visible=true
  siege.docRest=siege.rig.Head.quaternion.clone()
  stagePhysician(-.46,.35,false)
  for(const g of ward.patrol)g.root.visible=false
  men.forEach((g,i)=>{putSiege(g.root,[-2.56,-1.55,.99,2.23][i],.35);g.state='patrol'})
  const row=[nurses[0].root,actor,gate.root,...nurses.slice(1).map(n=>n.root)]
  row.forEach((root,i)=>{
   putSiege(root,(i-(row.length-1)/2)*1.19,1.67)
   captivePose(root,root===gate.root)
  })
 }
 if(cue==='march'){
  doc.visible=pistol.visible=false; siege.rig.Head.quaternion.copy(siege.docRest)
  for(const n of nurses)n.root.visible=false
  for(const g of men)g.root.visible=false
  releaseCaptive(actor);releaseCaptive(gate.root)
  resetMotion();gate.motion.reset()
  putSiege(actor,12,-13.78,Math.PI/2);putSiege(gate.root,11,-12.85,Math.PI/2)
  putSiege(men[0].root,9.72,-13.12,Math.PI/2)
  men[0].state='patrol';men[0].motion.reset()
 }
 if(cue==='kneel'){
  resetMotion()
  putSiege(actor,15.55,-13.48,-.17);putSiege(gate.root,16.84,-13.48,-.32)
  captivePose(actor);captivePose(gate.root,true)
  putSiege(men[0].root,13.18,-13.02,2.25)
 }
 if(cue==='rise'||cue==='aim'){
  men[0].state='fight';men[0].root.rotation.y=2.42
 }
 if(cue==='shot'){
  fireReport(men[0].pos,false);men[0].motion.shoot(ward.patient.pos)
  siege.flash.position.set(13.85,1.27,-13.9)
 }
 if(cue==='warning'){
  ward.patient.deadTime=1.4;men[0].root.rotation.y=1.74
 }
 if(cue==='whisper'||cue==='despair'||cue==='secret'||cue==='mother'){
  men[0].state='patrol';men[0].root.rotation.y=-1.46
  actor.rotation.y=.61;gate.root.rotation.y=-.64
 }
 if(cue==='suspicion'){
  men[0].state='fight';men[0].root.rotation.y=1.74
  actor.rotation.y=-.38;gate.root.rotation.y=-.47
 }
}
function siegeFrame(dt){
 const {cue,men,gate,stamp,flash}=siege,t=ward.age
 const view=(eye,target,fov)=>storyView(new V(...eye),new V(...target),fov)
 const walk=(g,x,z)=>{
  const dx=x-g.pos.x,dz=z-g.pos.z
  g.pos.set(x,0,z);g.motion.tick(dt,dx,dz)
 }
 const escort=cue==='escort',march=cue==='march'
 if(escort){
  for(const g of [gate,men[0],men[1]])walk(g,g.pos.x,19.28-1.43*sweep(t,0,1.25))
 }else if(march){
  const x=12+3.6*sweep(t,0,2.7)
  locomotion(dt,t<2.7?1.6:0,Math.abs(x-p.x));putSiege(actor,x,-13.78,Math.PI/2)
  walk(gate,x-1,-12.85);walk(men[0],x-2.28,-13.12)
 }
 for(const [i,g] of men.entries()){
  if(g.root.visible&&!(escort&&i<2)&&!(march&&i===0))g.motion.tick(dt,0,0)
 }
 flash.intensity=cue==='shot'?7*Math.exp(-t*17):0
 const patient=ward.patient
 if(['wake','rise','aim','shot','warning'].includes(cue)){
  patient.deadTime=cue==='wake'?1.4-.61*sweep(t,0,.6):cue==='rise'||cue==='aim'?.72:cue==='shot'?.72+.68*sweep(t,0,.54):1.4
  patient.motion.tick(dt,0,0)
 }
 if(!stamp.hidden){
  siege.recTime+=dt
  siege.rig.Head.quaternion.copy(siege.docRest)
  siege.rig.Head.rotateX(.044*Math.sin(siege.recTime*3.8))
  siege.rig.Head.rotateY(.09*Math.sin(siege.recTime*1.3))
  const n=Math.floor(siege.recTime),two=i=>String(i).padStart(2,'0')
  stamp.textContent='● REC   '+two(Math.floor(n/60))+':'+two(n%60)+':'+two(Math.floor(siege.recTime*25)%25)
 }
 const pan=sweep(t,0,3)
 switch(cue){
  case 'crack': view([-.62,1.49,17.82],[0,1.33,16.45],36+5*Math.exp(-t*8));break
  case 'pistol':case 'pistolUp':view([-1.72,1.54,16.29],[0,1.27,15.96],39);break
  case 'hands':view([1.27,1.53,18.13],[0,1.23,16.4],44);break
  case 'fallen':view([.2,3.4,9.75-pan*1.1],[0,-1.42,3-pan*3.4],57);break
  case 'occupied':view([.28,1.47,13.34],[2.46,1,9.9],39);break
  case 'escort':view([.04,1.42,16.24-.45*pan],[0,1.07,19.28-1.43*sweep(t,0,1.25)],53);break
  case 'gate':case 'order':view([.38,1.52,16.32],[0,1.29,17.85],49);break
  case 'slate':case 'record':case 'cut':view([0,1.52,7.7],[0,.25,1],34);break
  case 'march':view([p.x-.4,1.56,-11.19],[p.x-1.03,.78,-13.35],58);break
  case 'kneel':view([15.28,1.65,-11.19],[15.99,.23,-13.98],57);break
  case 'wake':case 'rise':view([17.32,2.01,-15.16],[16,1,-16.48],41);break
  case 'aim':case 'shot':view([12.05,1.8,-12.92],[14.72,1.03,-15.28],45);break
  case 'answer':case 'warning':case 'suspicion':view([14.95,1.48,-12.35],[13.18,1.22,-13],42);break
  case 'ask':view([14.32,1.09,-12.24],[15.63,.77,-13.5],41);break
  case 'despair':case 'mother':view([16.05,1.1,-12.27],[16.82,1.06,-13.47],cue==='mother'?40:44);break
  case 'secret':case 'resolve':view([15.72,1.06,-12.02-.25*pan],[15.55,.83,-13.48],37);break
  default:view([16.25,1.26,-11.55],[16.18,.86,-13.48],48)
 }
 renderer.render(ward.stage,cam)
}
function clearSiege(){
 if(!siege.group?.visible)return
 siege.group.visible=false;siege.stamp.hidden=true
 releaseCaptive(actor);releaseCaptive(siege.gate.root)
 siege.nurses.forEach((n,i)=>{
  releaseCaptive(n.root)
  const [pos,angle]=siege.seats[i]
  n.root.position.copy(pos);n.root.rotation.y=angle
 })
 showWardStaff(true)
 for(const g of ward.patrol){g.root.visible=true;g.state='patrol';g.deadTime=0}
}
async function finishSiege(){
 await stageLoad('第四話　／　人質を逃がす',()=>openWardFight('siegeDone'))
}

// The physician keeps his authored gait. Only his upper body is overridden
// in model space so that advancing and backing off share one aiming pose.
function makeDoctorBoss(g){
 const doc=copySoldier(ward.doctor.root),gun=siege.pistol.clone(true)
 fitPhysicianHand(doc,true)
 doc.visible=gun.visible=true
 doc.position.set(0,0,0);doc.rotation.set(0,0,0)
 g.root.add(doc)
 const ball=new T.Mesh(new T.SphereGeometry(.051,10,8),new T.MeshLambertMaterial({color:0x586442}))
 const cap=new T.Mesh(new T.CylinderGeometry(.021,.025,.033,8),new T.MeshLambertMaterial({color:0x343430}))
 cap.position.y=.055;ball.add(cap);doc.add(ball,gun)
 const Q=T.Quaternion,rig={},bind={},traceEnd=new V()
 doc.traverse(o=>{
  if(o.isBone)rig[o.name]=o
  if(o.isSkinnedMesh)o.skeleton.bones.forEach((b,i)=>{
   const m=o.skeleton.boneInverses[i].clone().invert()
   bind[b.name]=new Q().setFromRotationMatrix(new T.Matrix4().extractRotation(m))
  })
 })
 const mixer=new T.AnimationMixer(doc)
 const action=name=>mixer.clipAction(T.AnimationClip.findByName(ward.doctorClips,name)).play()
 const idle=action('Idle'),walk=action('Walk')
 walk.paused=true
 const aura=makeGuardCharm(g.root)
 const armAxis=new V(-.223,-.135,-.004).normalize(),elbowAxis=new V(-.208,-.109,.047).normalize()
 const yawGun=new Q().setFromAxisAngle(up,Math.PI/2)
 let time,pace,phase,sinceHit,sinceShot,daze
 function reset(){
  time=pace=phase=daze=0
  sinceHit=sinceShot=5
  idle.reset().play();walk.reset().play();walk.paused=true
  aura.hide();tick(0,0,0)
 }
 function tick(dt,dx=0,dz=0){
  time+=dt;sinceHit+=dt;sinceShot+=dt
  const down=g.state==='down',charmed=!down&&g.charm>0
  const fall=down?sweep(g.deadTime,.12,.88):0
  const travel=down||charmed?0:Math.hypot(dx,dz)
  const facing=g.root.rotation.y
  phase+=travel*(dx*Math.sin(facing)+dz*Math.cos(facing)<0?-1:1)/1.26
  pace+=((travel>.00001?1:0)-pace)*(1-Math.exp(-dt*17))
  daze+=(+charmed-daze)*(1-Math.exp(-dt*9))
  walk.time=(phase-Math.floor(phase))*walk.getClip().duration
  walk.setEffectiveWeight(pace);idle.setEffectiveWeight(1-pace)
  mixer.update(dt)
  const t=down||charmed?-1:g.throwTime??-1
  const wind=sweep(t,0,.36),send=sweep(t,.36,.68),finish=sweep(t,.68,1.1)
  const recoil=sweep(sinceShot,0,.043)*(1-sweep(sinceShot,.043,.24))
  const flinch=sweep(sinceHit,0,.06)*(1-sweep(sinceHit,.06,.33))
  const lower=Math.max(daze,fall,wind-finish)
  const tilt=fall*Math.PI/2
  doc.rotation.x=-tilt
  doc.position.set(0,.162*fall,.84*Math.sin(tilt))
  rig.Spine.rotateX(.16*daze-.1*recoil-.18*flinch)
  rig.Spine.rotateY(.31*(wind-send)-.12*(send-finish))
  rig.Head.rotateX(-.42*daze+.08*recoil)
  rig.Head.rotateZ(.22*daze*Math.sin(2.5*time))
  const docQ=doc.getWorldQuaternion(new Q())
  const point=b=>doc.worldToLocal(b.getWorldPosition(new V()))
  function segment(b,axis,dir){
   const q=new Q().setFromUnitVectors(axis,dir.normalize())
   b.quaternion.copy(b.parent.getWorldQuaternion(new Q()).invert()).multiply(docQ).multiply(q).multiply(bind[b.name])
  }
  // The doctor model has no wrist joint. Track each palm along the
  // forearm and rotate the pistol about its grip instead of its centre.
  const pitch=1.3*lower-.24*recoil-.18*flinch
  const right=new V(-.08,-.18-.25*recoil,1).lerp(new V(-.31,-1,.02),lower)
  const aim=new V(0,-Math.sin(pitch),Math.cos(pitch))
  segment(rig.ArmR,armAxis,right)
  segment(rig.ElbowR,elbowAxis,aim)
  gun.quaternion.setFromAxisAngle(new V(1,0,0),pitch).multiply(yawGun)
  gun.position.copy(point(rig.ElbowR)).addScaledVector(aim,.306)
   .add(new V(-.079,.036,.018).applyQuaternion(gun.quaternion))
  const left=new V(.24,-1,-.08).lerp(new V(.63,.24,-.63),wind)
   .lerp(new V(.24,.12,1),send).lerp(new V(.24,-1,-.08),finish)
  const fore=new V(-.085,-1,.49).lerp(new V(.18,1,-.37),wind)
   .lerp(new V(-.2,.13,1),send).lerp(new V(-.085,-1,.49),finish)
  segment(rig.ArmL,armAxis.clone().setX(-armAxis.x),left)
  segment(rig.ElbowL,elbowAxis.clone().setX(-elbowAxis.x),fore)
  ball.visible=t>=0&&t<.6
  ball.position.copy(point(rig.ElbowL)).addScaledVector(fore,.313)
  if(charmed)aura.update(point(rig.Head).add(new V(0,.14,.02)),time,daze)
  else aura.hide()
 }
 reset()
 return {tick,reset,traceEnd,shoot(target){sinceShot=0;traceEnd.copy(target)},impact(){sinceHit=0},
  muzzle:()=>gun.localToWorld(new V(-.5,.212,0)),hand:()=>ball.getWorldPosition(new V())}
}

// Episode 4 reuses the normal controls and soldier simulation in the ward.
const wardFight={active:false,mode:'',squad:[],raid:[],saved:null}
function wardFightTitle(){
 return ({siegeDone:'第四話　病院・人質を逃がす',leader:'第四話　国家解放戦線の指揮官'})[risa.state]
}
function leaderMax(stat){return guardRules['rifle'+stat.toUpperCase()]*(stat==='hp'?12:4)}
function leaderShot(){return Math.max(guardRules.shotDamage+1,Math.ceil(guardRules.shotDamage*1.75))}
function syncClinic(){
 if(!postGuards.length)return
 const f=wardFight,closed=risa.state==='complete'
 const guard=f.post??=postGuards.find(g=>g.post.label==='病院')
 if(!f.sign){
  const canvas=document.createElement('canvas');canvas.width=768;canvas.height=256
  const c=canvas.getContext('2d')
  c.fillStyle='#292932';c.fillRect(0,0,768,256)
  c.fillStyle='#f5bb59'
  for(let i=-1;i<=16;i++)for(const y of [0,230]){
   c.beginPath();c.moveTo(i*56,y);c.lineTo(i*56+28,y);c.lineTo(i*56+50,y+26);c.lineTo(i*56+22,y+26);c.fill()
  }
  c.font='bold 90px "Yu Gothic UI"';c.textAlign='center';c.fillStyle='#ffede1';c.fillText('病 院 閉 鎖',384,136)
  c.font='bold 35px monospace';c.fillStyle='#f5bb59';c.fillText('立入禁止    /    NO ENTRY',384,201)
  f.sign=new T.Mesh(new T.PlaneGeometry(2.6,.86),new T.MeshBasicMaterial({map:cityTexture(canvas)}))
  f.sign.position.set(CLINIC.x+.55,1.63,CLINIC.z+5.52);cityRoot.add(f.sign)
 }
 f.sign.visible=closed
 if(closed){
  for(const list of [postGuards,guards])if(list.includes(guard))list.splice(list.indexOf(guard),1)
  scene.remove(guard.root,guard.trace,guard.flashMesh)
 }else if(!postGuards.includes(guard)){
  postGuards.unshift(guard);guards.splice(guards.length-postGuards.length+1,0,guard)
  scene.add(guard.root,guard.trace,guard.flashMesh)
 }
}
const wardSpawn=[[12,-13.3],[11,-7.4],[6,-5.4],[-6,-5.8],[.5,-7.4],[-12,-6.3],
 [13,1],[-13,2],[1,4],[-2,8.7],[12.7,9],[-12,9.1]]
async function openWardFight(state){
 const f=wardFight
 if(!ward.stage)await createWard()
 await loadSiege()
 if(ward.active)leaveWard()
 f.saved={terrain:cityTerrain.map(a=>a.slice()),guards:guards.slice(),corners,routes,costs,
  heading:document.querySelector('header div').innerHTML,lights:scene.children.filter(o=>o.isLight&&o.visible),
  background:scene.background,fog:scene.fog,loss:overScreen.querySelector('small').textContent}
 for(const o of f.saved.lights)o.visible=false
 for(const g of guards)scene.remove(g.root,g.trace,g.flashMesh)
 for(const a of cityTerrain)a.length=0
 // Hospital staff evacuate with the gatekeeper. Only furniture remains solid.
 const solids=ward.walls.slice(0,ward.obstacles.length+1)
 fixedWalls.push(...solids);walls.push(...solids)
 occluders.push(...ward.obstacles,new T.Box3(new V(-20,3.6,-20),new V(20,4,20)))
 walkLimit=19.46;edgeLimit=walkLimit-.03;buildRoutes()
 cityRoot.visible=false;scene.add(ward.stage)
 scene.background=ward.stage.background;scene.fog=ward.stage.fog
 for(const g of ward.patrol)g.root.visible=false
 ward.assistant.root.visible=false;showWardStaff(false)
 ward.box.visible=false;ward.wardTrail(false)
 if(!f.squad.length){
  const source=(await modelData('frontBound'))
  const bound=(await new GLTFLoader().parseAsync(source.buffer,'')).scene
  bound.name='front';bound.visible=false
  const restrained=copySoldier(ward.doctor.root)
  restrained.name='leader';restrained.visible=false
  restrained.position.set(0,0,0);restrained.rotation.set(0,0,0)
  for(const s of [-1,1]){
   const suffix=s>0?'L':'R'
   const lift=(part,axis,target)=>{
    const b=restrained.getObjectByName(part+suffix)
    const q=new T.Quaternion().setFromUnitVectors(axis.normalize(),target.normalize())
    b.quaternion.copy(b.parent.getWorldQuaternion(new T.Quaternion()).invert()).multiply(q).multiply(siege.bind[b.name])
   }
   lift('Arm',new V(s*.223,-.135,-.004),new V(s,-.3,0))
   lift('Elbow',new V(s*.208,-.109,.047),new V(s,.11,.08))
  }
  cut.enemy.add(bound,restrained)
  f.squad=wardSpawn.map((_,i)=>createSoldier(4000+i,copySoldier(siege.men[0].body)))
  const boss=f.leader=createSoldier(4012,copySoldier(soldierTemplates.rifle))
  boss.boss=true;boss.model.visible=false;boss.motion=makeDoctorBoss(boss)
  f.raid=Array.from({length:4},()=>wardGuard(0,0,ward.stage))
 }
 f.active=true
 saveRisa(state);savePoint('ward')
 resetWardFight()
}
function closeWardFight(){
 const f=wardFight,s=f.saved
 clearStoryEffects()
 for(const g of [...f.squad,f.leader])scene.remove(g.root,g.trace,g.flashMesh)
 for(const g of f.raid)g.root.visible=false
 for(const g of ward.patrol)g.root.visible=true
 showWardStaff(true)
 if(f.director)f.director.visible=false
 scene.remove(ward.stage);cityRoot.visible=true
 scene.background=s.background;scene.fog=s.fog
 for(const light of s.lights)light.visible=true
 cityTerrain.forEach((a,i)=>a.splice(0,a.length,...s.terrain[i]))
 corners=s.corners;routes=s.routes;costs=s.costs;routeOrigin.set(Infinity,0,Infinity)
 walkLimit=mapHalf-bodyRadius;edgeLimit=walkLimit-.03
 guards.splice(0,guards.length,...s.guards)
 for(const g of guards)scene.add(g.root,g.trace,g.flashMesh)
 f.active=false;f.mode='';f.saved=null
 if(patrols.length!==guardRules.teamCount)resizePatrols(guardRules.teamCount)
 document.body.classList.remove('leaderFight','wardFilm')
 document.querySelector('header div').innerHTML=s.heading
 document.querySelector('aside').firstChild.nodeValue='150 × 150 m '
 overScreen.querySelector('small').textContent=s.loss
 byId('raidCaption').hidden=true
}
function resetWardFight(){
 const f=wardFight,boss=risa.state==='leader'
 f.mode=boss?'leader':'squad'
 document.body.classList.remove('wardFilm')
 document.body.classList.toggle('leaderFight',boss)
 document.querySelector('header div').innerHTML='<small>EPISODE 04　 /　 病院</small><br>'+(boss?'指揮官を倒す':'人質を逃がす')
 document.querySelector('aside').firstChild.nodeValue='40 × 40 m '
 overScreen.querySelector('small').textContent=boss?'指揮官との戦闘から再開':'病院内の戦闘から再開'
 if(overScreen.open)overScreen.close()
 clearStoryEffects();resetLife();resetCitizens();resetMotion();cooldown.fill(0);updateBar()
 keys={};following=true;autoAttack=scattering=false
 wardLook({head:'fox',outfit:'sakura'})
 actor.visible=shadow.visible=true
 for(const m of materials)m.opacity=1
 if(boss)putSiege(actor,0,8,Math.PI)
 else putSiege(actor,15.55,-13.48,-Math.PI/2)
 yaw=boss?0:Math.PI/2;pitch=.1;dist=2.55;goal=zoom=1
 for(const g of [...f.squad,f.leader])scene.remove(g.root,g.trace,g.flashMesh)
 for(const g of f.raid)g.root.visible=false
 guards.splice(0,guards.length,...(boss?[f.leader]:f.squad))
 Object.assign(commandNet,{mode:'attack',heroKnown:true,waves:[],incoming:[],losses:[],searchers:[],waveCount:0,time:0,reportUntil:0})
 commandNet.last.copy(p)
 for(const [i,g] of guards.entries()){
  scene.add(g.root,g.trace,g.flashMesh)
  const [x,z]=boss?[0,-3.8]:wardSpawn[i]
  g.throwTime=-1;g.nextThrow=3.2
  g.fresh(new V(x,0,z),Math.atan2(p.x-x,p.z-z))
  g.recognized=true;g.cutKind=boss?'leader':'front'
  if(boss){g.hp=leaderMax('hp');g.mp=leaderMax('mp')}
 }
 updateGuardPanel();showLeaderBars()
 notifyClone(boss?'指揮官のHPをゼロにしろ':'国家解放戦線の戦闘員を倒せ　残り12人')
 last=start=performance.now()
}
function showLeaderBars(){
 if(wardFight.mode!=='leader')return
 for(const [i,stat] of ['hp','mp'].entries()){
  const row=byId('leaderHud').querySelectorAll('label')[i],v=wardFight.leader[stat],max=leaderMax(stat)
  row.querySelector('i').style.width=100*v/max+'%'
  row.querySelector('output').textContent=v+' / '+max
 }
}
function battleRadar(c){
 const half=fifthFight.final?26:fifthFight.active?18.5:22,unit=c.canvas.width/(half*2)
 c.setTransform(unit,0,0,unit,half*unit,half*unit)
 c.fillStyle='#132538';c.fillRect(-half,-half,2*half,2*half)
 if(fifthFight.active&&!fifthFight.final){
  c.strokeStyle='#819aaf';c.lineWidth=.36;c.strokeRect(-17.5,-17.5,35,35)
 }
 else for(const o of fifthFight.final?lab.layout:ward.layout){
  c.fillStyle=o.h>2?'#8698a6':'#405369'
  c.fillRect(o.x-o.w/2,o.z-o.d/2,Math.max(.3,o.w),Math.max(.3,o.d))
 }
 const mark=(root,color,r)=>{
  c.save();c.translate(root.position.x,root.position.z);c.rotate(-root.rotation.y);c.scale(r,r)
  c.beginPath();c.moveTo(0,1.25);c.lineTo(-.81,-.86);c.lineTo(0,-.5);c.lineTo(.81,-.86);c.closePath()
  c.fillStyle=color;c.strokeStyle='#101827';c.lineWidth=.16;c.fill();c.stroke();c.restore()
 }
 for(const g of guards)if(g.hp)mark(g.root,g.charm?'#ffadde':g.boss?'#ffac47':'#ff7565',g.boss?1.6:1)
 for(const s of squad)if(s.live)mark(s.root,'#ff80da',1)
 if(fifthFight.active&&!fifthFight.boss)mark(fifthFight.ally.root,'#49a6ff',1.26)
 mark(actor,'#79ffdd',1.3)
}
function leaderThrows(g,subject,dt){
 g.nextThrow-=dt
 const q=subjectPos(subject)
 if(g.throwTime<0){
  if(g.nextThrow>0||g.state!=='fight'||!canSeeSubject(g.pos,subject))return false
  g.throwTime=0;g.throwTarget=q.clone();g.flash=0
 }
 const t=g.throwTime
 g.throwTime+=dt
 if(t<.6&&g.throwTime>=.6){
  launchGrenade(g,g.motion.hand(),g.throwTarget)
  playWeapon('swish',g.pos)
 }
 if(g.throwTime>=1.1){g.throwTime=-1;g.nextThrow=4.5+Math.random()*2;g.cool=.55}
 return true
}
function tickWardFight(dt){
 if(life.down)return
 const f=wardFight
 if(f.mode!=='leader'&&f.mode!=='squad')return
 commandNet.time+=dt;commandNet.last.copy(p)
 for(const g of guards){
  if(life.down)break
  g.previous.copy(g.pos);g.flash-=dt;g.hitTime-=dt;g.seesHero=false
  if(!g.hp){
   g.deadTime+=dt
   if(!g.boss&&g.deadTime>=guardRules.bodyTime){g.root.visible=false;g.state='absent'}
   continue
  }
  if(g.charm>0){
   g.throwTime=-1
   g.charm=Math.max(0,g.charm-dt)
   if(g.charm)continue
   g.mp=g.boss?leaderMax('mp'):guardRules.rifleMP;g.stateTo('patrol')
  }
  g.recognized=true
  const seen=g.sight(),subject=g.subject=g.choose(seen)||actor
  g.seesHero=seen.visible
  if(g.boss&&leaderThrows(g,subject,dt))continue
  if(!canSeeSubject(g.pos,subject)){
   if(g.state!=='chase'){g.focus=null;g.stateTo('chase')}
   approachReport(g,subjectPos(subject),guardRules.chase,dt)
  }else g.combat(subject,dt)
 }
 for(const g of guards)g.animate(dt)
 updateGuardPanel();showLeaderBars()
 if(life.down||guards.some(g=>g.hp>0))return
 clearGrenades()
 if(guards.some(g=>g.deadTime<3))return
 if(f.mode==='leader')startRaid()
 else startLeaderTalk()
}

const leaderTalk=[
 ['医師','……応答しろ。誰か、聞こえないのか？　……まさか、十二人全員を、お前ひとりで……？','wide'],
 ['医師','その白い髪、その耳……。お前が、軍の言っていた女狐なのか？','doctor'],
 ['妖狐','ええ。あの手配書、もう少し可愛く描いてほしかったけどね。','fox'],
 ['医師','お前も軍に追われているはずだ。なぜ我々の邪魔をする！','doctor'],
 ['妖狐','私、あなたたちのやり方が気に入らないの。','fox'],
 ['妖狐','仲間を助けたいなら、どうして病室であの人を撃ったの？　あの人にだって、帰りを待ってる人がいたかもしれないのに。','fox'],
 ['医師','そうか、味方にならないのならば死ね。','aim']
]
function wardFilmReset(){
 clearStoryEffects();resetMotion();keys={};queued=false
 actor.visible=shadow.visible=true
 for(const m of materials)m.opacity=1
 for(const g of guards)g.trace.visible=g.flashMesh.visible=false
 document.body.classList.add('wardFilm')
}
function startLeaderTalk(){
 wardFilmReset()
 wardFight.mode='talk'
 wardLook({head:'fox',outfit:'sakura'})
 putSiege(actor,0,4.1,Math.PI)
 for(const g of guards)g.root.visible=false
 siege.group.visible=true
 siege.gate.root.visible=false
 for(const g of siege.men)g.root.visible=false
 stagePhysician(0,1.3,false)
 startEncounter(wardFight,leaderTalk,()=>{
  siege.group.visible=false
  saveRisa('leader');resetWardFight()
 })
}
function wardFilmFrame(){
 const dt=clamp((performance.now()-last)/1000,0,.055);last=performance.now()
 locomotion(dt,0,0)
 const cue=leaderTalk[talkIndex][2]
 if(cue==='aim'&&!siege.pistol.visible){stagePhysician(0,1.3,true);hearingSound('latch')}
 if(cue==='wide')storyView(new V(2.9,1.49,3.55),new V(0,.92,2.76),49)
 else if(cue==='fox')storyView(new V(-.53,1.41,2.55),new V(0,1.14,4.1),38)
 else storyView(new V(.55,1.53,3.05),new V(0,1.24,1.32),cue==='aim'?35:39)
 renderer.render(scene,cam)
}
function startRaid(){
 const f=wardFight
 wardFilmReset()
 f.mode='raid';f.time=0;f.changed=false
 f.leader.root.visible=false
 putSiege(actor,1.3,7,0)
 for(const [i,g] of f.raid.entries()){
  putSiege(g.root,i%2?.82:-.82,18.5+Math.floor(i/2)*.94,Math.PI)
  g.state='chase';g.motion.reset()
 }
 byId('raidCaption').hidden=false
}
function raidFrame(now){
 const dt=clamp((now-last)/1000,0,.065),f=wardFight,t=f.time+=dt
 last=now
 const caption=byId('raidCaption').querySelector('span')
 const line=t<2.8?'突入部隊「銃声はこっちだ！　病院内を確保しろ！」':t<6?'妖狐（もう軍が来たの！？　隠れなきゃ……！）':t<8.4?'妖狐（……今のうちに、あの助手の姿で……）':'妖狐（門番の彼は……？　外で合流しよう。）'
 if(caption.textContent!==line)caption.textContent=line
 for(const [i,g] of f.raid.entries()){
  const step=g.pos.z-Math.max(-4+i*1.65,18.5+Math.floor(i/2)*.94-2.95*t)
  g.pos.z-=step;g.motion.tick(dt,0,-step)
 }
 function run(x,z,a,crouch=0){
  const d=Math.hypot(x-p.x,z-p.z)
  low=crouch;putSiege(actor,x,z,a)
  const previous=phase
  locomotion(dt,d>.6?0:d/Math.max(.001,dt),d>.6?0:d)
  if(d>0&&d<=.6)footsteps(previous,d)
 }
 const view=(eye,target,fov)=>storyView(new V(...eye),new V(...target),fov)
 if(t<2){
  view([2.66,1.53,10.82-2.68*t],[0,.87,18-2.95*t],43)
 }else if(t<6.1){
  const a=clamp((t-2)/.86,0,1),b=clamp((t-2.86)/.85,0,1)
  run(1.3+3.12*a,7-2.48*b,a<1?Math.PI/2:b<1?Math.PI:-.89,sweep(t,3.58,4.17))
  view([6.13,1.94,8.31],[2.8,.74,4.76],53)
 }else if(t<8.4){
  if(!f.changed){
   f.changed=true;wardLook(surgeonLook);transformFX('head',null,false);transformFX('outfit')
  }
  run(4.42,4.52,-.25,1-sweep(t,6.24,6.75))
  view([5.42,1.43,6.96],[4.42,.99,4.52],44)
 }else if(t<10.7){
  const a=clamp((t-8.4)/.55,0,1),b=clamp((t-8.95)/1.75,0,1)
  run(4.42-4.1*b,4.52+2.12*a+4.66*b,-.72*sweep(t,8.8,9.15))
  view([-.86,1.78,13.67],[p.x,.96,p.z],41)
 }else{
  const z=11.3+3.42*(t-10.7)
  run(.32,z,0)
  view([-1.51,1.58,z-2.82],[.25,.87,z+.4],44)
 }
 tickFX(now);renderer.render(scene,cam)
 if(t>=12.99)void finishRaid()
}
async function finishRaid(){
 const f=wardFight
 if(f.mode!=='raid')return
 f.mode='leaving'
 await stageLoad('第四話　／　病院前',async()=>{
  closeWardFight()
  await prepareCity(true);setCityNight(freeNight);reset(true)
  for(const g of guards)g.root.visible=g.trace.visible=g.flashMesh.visible=false
  await setupStreetEnding()
 })
 startStreetEnding(()=>{
  if(replayState?.number===4)return endReplay()
  saveRisa('complete');savePoint('city');saveCollection(surgeonLook)
  reset(true);p.copy(forecourt(.55,9.6));shadow.position.copy(p).setY(.024)
  yaw=0;actor.rotation.y=Math.PI
  notifyClone('第四話　了　／　病院は閉鎖されました')
 })
}

// The hospital forecourt is a cutscene. Its cast never joins a city patrol.
const streetEnding={active:false}
const streetEndingLines=[
 ['門番','あっ、先生！　ご無事だったんすね。中に戻るのは、まだ危ないっすよ。','pair'],
 ['妖狐','……私よ。さっき病室で、あなたに人質を頼んだ妖狐。','fox'],
 ['門番','えっ……！？　あんた、さっきまで佐藤さんの顔で……。声まで、先生とそっくりじゃないっすか！','gate'],
 ['妖狐','ねえ、みんなは？　ちゃんと外に出られたの？','fox'],
 ['門番','はい！　看護師さんも患者さんも、全員無事っす。今は軍が保護してます。','gate'],
 ['妖狐','そう……。よかった……。','fox'],
 ['？？？','正確には一名を除いてだ。','arrive'],
 ['澤村','沢渡、理沙ちゃんを見てない？','sawa'],
 ['妖狐','（沢渡……？　私を見てる。そうか、あの助手の名前だわ。）','aside'],
 ['妖狐','……いいえ。私も、外に出てからは見ていません。','aside'],
 ['澤村','おい、そこの……。','turn'],
 ['澤村','……あいつの名前、何？','escort'],
 ['護衛兵','エルジャン・アモノフ一等兵です。','escort'],
 ['澤村','アモノフ、お前、理沙ちゃん見てない？','sawa'],
 ['アモノフ','い、いえ！　自分も、見てないっす！','gate'],
 ['澤村','……チッ。お前たち、もう一度病院の中を捜索しろ。','order'],
 ['護衛兵','はっ！','search'],
 ['澤村','ところで、アモノフ。どうやってあれだけの人質を逃がしたんだ？','sawa'],
 ['アモノフ','それは……その、自分は、言われたとおりに……。','gate'],
 ['澤村','……誰に？','sawa'],
 ['妖狐','あの、私も見ました。テロリストたちが仲間割れを始めたんです。','aside'],
 ['妖狐','廊下で銃声がして、見張りが病室を出ていって……。その隙に、彼がみんなを誘導してくれました。','aside'],
 ['アモノフ','そ、そうっす！　先生に「今だ」って言われて、それで自分が先頭に立って……！','gate'],
 ['澤村','ふ～ん。……そういうことか。','sawa'],
 ['澤村','沢渡。とりあえず、今日はもう休め。','sawa'],
 ['妖狐','……はい。お疲れさまです。','depart'],
 ['アモノフ','……行った。ああ、心臓が止まるかと思ったっす……。','pair'],
 ['アモノフ','あの、俺……病室じゃ、もう母さんには会えないって、本気で思ってたんす。','gate'],
 ['妖狐','帰ったら、ちゃんと顔を見せてあげてね。','fox'],
 ['アモノフ','はい。……俺の命、救ってくれて、本当にありがとうございました。','thanks'],
 ['第四話　／　了','病院からの脱出','pair']
]
const streetBeats=Object.fromEntries(['arrive','search','depart'].map(cue=>[cue,streetEndingLines.findIndex(l=>l[2]===cue)]))
function forecourt(x,z,y=0){return new V(CLINIC.x+x,y,CLINIC.z+z)}
async function setupStreetEnding(){
 const s=streetEnding
 if(!s.group){
  if(!labSet)await loadResearcher()
  const group=s.group=new T.Group()
  const soldier=()=>wardGuard(0,0,group)
  s.gate=wardGuard(0,0,group,soldierTemplates.baton);s.gate.kind='baton';s.escorts=[soldier(),soldier()]
  const body=copySoldier(labSet.body),doc=s.doc=new T.Group(),shade=shadow.clone()
  shade.material=shadow.material.clone();shade.material.opacity=.35;shade.scale.setScalar(.86);shade.position.set(0,.02,0)
  doc.add(body,shade);group.add(doc)
  s.anim=new T.AnimationMixer(body)
  s.idle=s.anim.clipAction(labSet.idle.getClip()).play()
  s.walk=s.anim.clipAction(labSet.walk.getClip()).play()
  s.walk.paused=true
 }
 scene.add(s.group,actor,shadow)
 s.group.visible=true
 resetMotion();wardLook(surgeonLook)
 actor.visible=shadow.visible=true
 for(const m of materials)m.opacity=1
 p.copy(forecourt(.55,9.6));shadow.position.copy(p).setY(.024)
 actor.rotation.set(0,-Math.PI/2,0)
 s.gate.pos.copy(forecourt(-1.41,9.58));s.gate.root.rotation.y=Math.PI/2
 s.doc.position.copy(forecourt(5.7,10.32));s.doc.rotation.y=-Math.PI/2
 s.escorts.forEach((g,i)=>{
  g.pos.copy(forecourt(6.84,8.22+i*1.12));g.root.rotation.y=-Math.PI/2;g.root.visible=false
 })
 for(const g of [s.gate,...s.escorts])g.motion.reset()
 s.doc.visible=false;s.stride=0;s.index=-1;s.elapsed=0
 s.arrival=s.search=s.depart=-10
}
function startStreetEnding(done){
 const s=streetEnding
 s.active=true;s.last=performance.now()
 startEncounter(s,streetEndingLines,()=>{
  s.active=false;s.group.removeFromParent()
  cam.fov=62;cam.updateProjectionMatrix()
  done()
 })
}
function streetEndingFrame(){
 const s=streetEnding,now=performance.now(),dt=clamp((now-s.last)/1000,0,.06)
 s.last=now;s.elapsed+=dt
 const cue=streetEndingLines[talkIndex][2]
 if(s.index!==talkIndex){
  s.index=talkIndex;s.age=0
  if(cue==='arrive')s.arrival=s.elapsed
  if(cue==='search')s.search=s.elapsed
  if(cue==='depart')s.depart=s.elapsed
 }
 s.age+=dt
 const turn=(root,yaw)=>{
  const a=yaw-root.rotation.y
  root.rotation.y+=clamp(Math.atan2(Math.sin(a),Math.cos(a)),-dt*7,dt*7)
 }
 const {arrive:arrival,search,depart}=streetBeats
 const together=talkIndex>=arrival&&talkIndex<=depart
 turn(actor,together?1.25:-Math.PI/2)
 turn(s.gate.root,together?1.43:Math.PI/2)
 locomotion(dt,0,0)
 s.gate.motion.tick(dt,0,0)
 if(cue==='thanks')s.gate.body.getObjectByName('Chest').rotateX(.28*Math.sin(Math.PI*clamp(s.age/2,0,1)))
 if(talkIndex>=arrival){
  const entering=clamp((s.elapsed-s.arrival)/1.82,0,1)
  const leaving=talkIndex>=depart?clamp((s.elapsed-s.depart)/2.65,0,1):0
  const q=s.doc.position,prev=q.clone()
  q.copy(forecourt(5.7-3.08*entering+5.2*leaving,10.32+.36*leaving))
  s.doc.visible=talkIndex<=depart&&leaving<1
  const side=cue==='escort'||cue==='order'
  turn(s.doc,leaving?1.5:side?2.47:-1.82)
  const distance=prev.distanceTo(q),weight=clamp(distance/Math.max(.0001,dt*1.5),0,1)
  const stride=s.stride
  s.stride=(stride+distance/1.26)%1
  if(distance<.3&&(stride<.5)!==(s.stride<.5))playCue('step'+(stride<.5?0:1),.36)
  s.walk.time=s.stride*s.walk.getClip().duration
  s.walk.setEffectiveWeight(weight);s.idle.setEffectiveWeight(1-weight)
  s.anim.update(dt)
  s.escorts.forEach((g,i)=>{
   const prev=g.pos.clone(),x=6.84-(3.61-i*.56)*entering,z=8.22+i*1.12
   const u=talkIndex>=search?clamp((s.elapsed-s.search-i*.58)/2.1,0,1):0
   g.root.visible=talkIndex<=search&&u<1
   const tz=z+(5.88-z)*u
   g.pos.copy(forecourt(x+(.55-x)*u,tz,.26*ease((7.09-tz)/.36)))
   turn(g.root,u?Math.atan2(.55-x,5.88-z):side&&i===1?-.95:-1.51)
   g.motion.tick(dt,g.pos.x-prev.x,g.pos.z-prev.z)
  })
 }
 const view=(x,z,y,a,b,h,fov)=>storyView(forecourt(x,z,y),forecourt(a,b,h),fov)
 switch(cue){
 case 'fox':view(-.66,10.88,1.54,.55,9.6,1.36,41);break
 case 'gate':case 'thanks':view(.13,10.86,1.61,-1.41,9.58,1.32,41);break
 case 'aside':view(1.71,10.58,1.5,.55,9.6,1.32,38);break
 case 'arrive':view(1.46,14.48,1.83,2.17,9.75,.89,50);break
 case 'sawa':case 'turn':view(1.14,11.42,1.65,s.doc.position.x-CLINIC.x,10.32,1.38,37);break
 case 'order':case 'escort':view(1.48,9.15,1.65,3.32,9.7,1.28,47);break
 case 'search':view(2.71,11.42,2.22,1.37,7.26,1.14,46);break
 case 'depart':view(2.9,14.43,1.8,3.18,9.93,.9,50);break
 default:view(-.42,13.22,1.57,-.42,9.6,1.04,45)
 }
 renderDistrict()
}

// Episode 5. The uninterrupted floor ends at ±17.5 m. The gate slides up
// behind the reinforced lintel so that no slats protrude through the ceiling.
function buildFifthRoom(){
 const stage=new T.Scene(),shutter=new T.Group(),pi=Math.PI
 stage.name='国立研究所　／　地下隔離区画'
 stage.background=new T.Color(0x263744)
 stage.fog=new T.Fog(0x526677,9,57)
 const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry(),tf=new T.Object3D()
 const matte=new T.MeshLambertMaterial(),lit=new T.MeshBasicMaterial()
 const iron=0x202930,steel=0x525f67,trim=0x819099,white=0xe8faff
 const batches=new Map()
 function place(material,shape,x,y,z,w,h,d,color,ry=0,rx=0){
  if(!batches.has(material))batches.set(material,new Map())
  const batch=batches.get(material)
  if(!batch.has(shape))batch.set(shape,[])
  tf.position.set(x,y,z);tf.scale.set(w,h,d);tf.rotation.set(rx,ry,0,'YXZ');tf.updateMatrix()
  batch.get(shape).push([tf.matrix.clone(),color])
 }
 const box=(x,y,z,w,h,d,c,mat=matte)=>place(mat,cube,x,y,z,w,h,d,c)
 const card=(mat,x,y,z,w,h,ry=0,rx=0)=>place(mat,plane,x,y,z,w,h,1,0xffffff,ry,rx)
 let seed=5037
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function surface(w,h,draw,grain=0,bright=false){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const g=c.getContext('2d')
  draw(g,w,h)
  if(grain){
   const pixels=g.getImageData(0,0,w,h),b=pixels.data
   for(let i=0;i<b.length;i+=4){
    const n=grain*(rand()-rand())
    b[i]+=n;b[i+1]+=n;b[i+2]+=n
   }
   g.putImageData(pixels,0,0)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return bright?new T.MeshBasicMaterial({map}):new T.MeshLambertMaterial({map})
 }
 function pool(g,x,y,r,c){
  const m=g.createRadialGradient(x,y,0,x,y,r)
  m.addColorStop(0,c);m.addColorStop(1,'#bbecff00')
  g.fillStyle=m;g.fillRect(x-r,y-r,r*2,r*2)
 }
 function text(g,txt,x,y,size,color){
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=color
  g.font='bold '+size+'px "Yu Gothic UI",sans-serif';g.fillText(txt,x,y)
 }
 const wallArt=surface(640,768,(g,w,h)=>{
  const m=g.createLinearGradient(0,0,0,h)
  for(const [p,c] of [[0,'#343f49'],[.21,'#74818c'],[.72,'#818b8f'],[.73,'#818b8f'],[.731,'#3b5a62'],[.757,'#3b5a62'],[.76,'#acc1c4'],[.767,'#95a6a9'],[.77,'#40535e'],[1,'#232f35']])m.addColorStop(p,c)
  g.fillStyle=m;g.fillRect(0,0,w,h)
  pool(g,320,98,420,'#d9f4ff40')
  for(let i=0;i<1600;i++){
   g.fillStyle=rand()>.5?'#20262a0a':'#e5e3ce08'
   g.fillRect(rand()*640,rand()*750,rand()*8,rand()*108)
  }
  for(const x of [0,320])for(const y of [0,256,512]){
   g.fillStyle='#1b273283';g.fillRect(x,y,2,256);g.fillRect(x,y,320,2)
   g.fillStyle='#ffffff29';g.fillRect(x+2,y,1,256);g.fillRect(x,y+2,320,1)
   for(const u of [36,284])for(const v of [34,222]){
    for(const offset of [1.5,0]){
     g.fillStyle=offset?'#d7e5ec5c':'#1c2e3990'
     g.beginPath();g.arc(x+u,y+v+offset,3.3,0,pi*2);g.fill()
    }
   }
  }
 },20)
 const floor=surface(2048,2048,(g,w,h)=>{
  g.scale(w/35,h/35);g.translate(17.5,17.5)
  g.fillStyle='#485864';g.fillRect(-17.5,-17.5,35,35)
  for(let i=-17.5;i<17.5;i+=2.5)for(let j=-17.5;j<17.5;j+=2.5){
   g.fillStyle=rand()<.5?'#16253413':'#c2cbd90d';g.fillRect(i,j,2.5,2.5)
   g.fillStyle='#101921a1';g.fillRect(i,j,.018,2.5);g.fillRect(i,j,2.5,.018)
  }
  for(let x=-15;x<=15;x+=10)for(let z=-15;z<=15;z+=10){
   pool(g,x,z,6.2,'#d4eeff55')
   g.save();g.translate(x,z);g.scale(1,.23);pool(g,0,0,2.15,'#daf5ff27');g.restore()
  }
  for(let i=0;i<4;i++){
   g.rotate(pi/2)
   const grad=g.createLinearGradient(0,-17.5,0,-15.7)
   grad.addColorStop(0,'#0a131dc9');grad.addColorStop(1,'#0a131d00')
   g.fillStyle=grad;g.fillRect(-17.5,-17.5,35,2)
   g.fillStyle='#b1cbd07f';g.fillRect(-16.7,-16.7,33.4,.05)
  }
  g.fillStyle='#e7b164';g.fillRect(-2.42,-16.73,4.84,.08)
  for(let i=-2.4;i<2.4;i+=.3){
   g.beginPath();g.moveTo(i,-16.84);g.lineTo(i+.13,-16.84)
   g.lineTo(i+.34,-17.17);g.lineTo(i+.21,-17.17);g.fill()
  }
  for(let i=0;i<20000;i++){
   g.fillStyle=rand()<.5?'#16161622':'#aabba71d'
   g.fillRect(rand()*35-17.5,rand()*35-17.5,.013+rand()*.06,.012+rand()*.04)
  }
 },13)
 card(floor,0,0,0,35,35,0,-pi/2)
 box(0,5.86,0,35,.12,35,0x414e56)
 for(let i=-17.5;i<=17.5;i+=5){
  box(i,5.72,0,.12,.16,35,iron)
  box(0,5.72,i,35,.16,.12,iron)
 }
 function lamp(x,z,y){
  box(x,y,z,3.38,.16,.62,iron)
  for(const s of [-1,1])box(x,y-.083,z+s*.13,3.2,.032,.18,white,lit)
 }
 for(let x=-15;x<=15;x+=10)for(let z=-15;z<=15;z+=10)lamp(x,z,5.54)
 for(const s of [-1,1]){
  for(let i=0;i<7;i++)card(wallArt,17.5*s,2.9,-15+i*5,5,5.8,-s*pi/2)
  for(let i=0;i<4;i++)card(wallArt,s*(3.9375+i*3.875),2.9,-17.5,3.875,5.8)
 }
 for(let i=0;i<7;i++)card(wallArt,-15+i*5,2.9,17.5,5,5.8,pi)
 card(wallArt,0,4.6,-17.5,4,2.4)
 for(const side of [-1,1]){
  for(const y of [.09,4.86,5.05]){
   box(side*17.46,y,0,.08,.09,35,iron)
   if(side===1)box(0,y,17.46,35,.09,.08,iron)
   if(y<.1)box(side*9.75,y,-17.46,15.5,.09,.08,iron)
   else if(side===1)box(0,y,-17.46,35,.09,.08,iron)
  }
  for(let i=-15;i<=15;i+=10){
   box(side*17.44,3.14,i,.095,.26,2.4,iron)
   box(side*17.38,3.14,i,.025,.093,2.26,white,lit)
   if(i!==0){
    box(i,3.14,side*17.44,2.4,.26,.095,iron)
    box(i,3.14,side*17.38,2.26,.093,.025,white,lit)
   }
  }
 }
 // The threshold looks into a short, darker access passage.
 box(0,-.06,-22.5,4,.12,10,steel)
 box(0,3.49,-22.5,4,.18,10,iron)
 box(0,1.7,-27.5,4,3.4,.16,0x1b2832)
 for(const s of [-1,1]){
  box(2.08*s,1.7,-22.5,.16,3.4,10,0x45535e)
  box(1.993*s,1,-22.5,.012,.15,10,0x22303b)
  for(let i=1;i<5;i++)box(1.96*s,1.7,-17.5-2*i,.065,3.4,.08,iron)
 }
 for(const z of [-19,-22.5,-26])lamp(0,z,3.3)
 const hazard=surface(64,1024,g=>{
  g.fillStyle='#212225';g.fillRect(0,0,64,1024)
  g.fillStyle='#dca85b'
  for(let y=-64;y<1088;y+=128){
   g.beginPath();g.moveTo(0,y);g.lineTo(64,y+48);g.lineTo(64,y+112);g.lineTo(0,y+64);g.fill()
  }
 },14)
 const id=surface(384,240,g=>{
  g.fillStyle='#25333f';g.fillRect(0,0,384,240)
  text(g,'B 3',192,91,151,'#e5efed')
  text(g,'地下隔離区画',192,201,41,'#9db1bd')
 },9)
 for(const s of [-1,1]){
  box(s*2.17,1.76,-17.41,.34,3.52,.18,iron)
  box(s*2.06,1.7,-17.3,.07,3.4,.06,trim)
  card(hazard,s*2.205,1.7,-17.313,.177,3.4)
  box(s*2.38,2.29,-17.47,.055,4.58,.06,steel)
  box(s*2.85,1.43,-17.44,.37,.59,.12,iron)
  box(s*2.85,1.48,-17.37,.3,.41,.06,steel)
  for(let j=0;j<4;j++)box(s*2.85,1.48-j*.047,-17.33,.23,.018,.045,iron)
 }
 card(id,-3.43,2.52,-17.489,1.37,.856)
 box(0,3.65,-17.39,4.74,.5,.41,iron)
 box(0,3.67,-17.17,4.54,.34,.055,steel)
 const badge=on=>surface(800,100,g=>{
  g.fillStyle=on?'#52131b':'#123c3c';g.fillRect(0,0,800,100)
  text(g,on?'施 錠   /   LOCKED':'開 放   /   OPEN',400,51,68,on?'#ff8a76':'#8bf9d3')
 },0,true)
 const open=badge(false),locked=badge(true)
 const screen=new T.Mesh(plane,open)
 screen.position.set(0,3.67,-17.136);screen.scale.set(2.4,.3,1);stage.add(screen)
 const lampMat=new T.MeshBasicMaterial()
 for(const s of [-1,1]){
  box(s*1.8,3.67,-17.126,.74,.14,.045,0xffffff,lampMat)
  box(s*2.85,1.6,-17.33,.23,.042,.045,0xffffff,lampMat)
 }
 const slats=surface(1024,1024,(g,w,h)=>{
  const m=g.createLinearGradient(0,0,w,0)
  for(const [p,c] of [[0,'#28343a'],[.04,'#535e64'],[.49,'#87959d'],[.97,'#55616a'],[1,'#273138']])m.addColorStop(p,c)
  g.fillStyle=m;g.fillRect(0,0,w,h)
  for(let i=0;i<16;i++){
   const y=i*64
   g.fillStyle='#0e1318b0';g.fillRect(0,y,w,6)
   g.fillStyle='#ebf6ff55';g.fillRect(0,y+7,w,4)
   g.fillStyle='#141c2444';g.fillRect(0,y+50,w,14)
   for(const x of [44,980]){g.fillStyle='#263338';g.fillRect(x,y+25,8,8)}
  }
 },16)
 const steelDoor=new T.Mesh(cube,slats);steelDoor.position.set(0,1.7,-17.6);steelDoor.scale.set(4,3.4,.14)
 const seal=new T.Mesh(cube,new T.MeshLambertMaterial({color:iron}))
 seal.position.set(0,.065,-17.593);seal.scale.set(4,.13,.18)
 shutter.add(steelDoor,seal);shutter.position.y=3.4;stage.add(shutter)
 for(const [mat,shapes] of batches)for(const [shape,items] of shapes){
  const mesh=new T.InstancedMesh(shape,mat,items.length),tint=new T.Color()
  items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,tint.set(color))})
  mesh.computeBoundingSphere();stage.add(mesh)
 }
 const key=new T.DirectionalLight(0xf3faff,1.22),rim=new T.DirectionalLight(0xa1d9ff,1.05)
 key.position.set(-4,8,5);rim.position.set(5,6,-6)
 const alarm=new T.PointLight(0xff341c,0,7)
 alarm.position.set(0,3.1,-15.9)
 stage.add(key,rim,new T.HemisphereLight(0xdceaff,0x899296,1.53),alarm)
 function setLock(on){
  screen.material=on?locked:open
  lampMat.color.setHex(on?0xff4936:0x61ffd3)
  alarm.intensity=on?10:0
 }
 setLock(false)
 return {stage,shutter,setLock}
}

// Episode 5 keeps the hospital's completed state, including its closed entrance.
const fifth={state:'',mode:'',age:0,hold:0,key:'kogei.fifth.v1'}
const fifthDoor=new V(LAB.x-3.8,0,LAB.z+9)
try{if(risa.state==='complete')fifth.state=gameStorage.getItem(fifth.key)||''}catch{persistent=false}
// Saves made before the confrontation ended at the gate itself.
if(fifth.state==='escaped')fifth.state='gateWin'
if(['finalClear','epilogueClear'].includes(fifth.state))fifth.state='epilogue'
function grantEndOutfit(){
 if(collection.outfit.has('swimsuit'))return
 collection.outfit.add('swimsuit')
 saveCollection()
 if(ready)refreshOwnedLooks()
}
if(fifth.state==='storyClear')grantEndOutfit()
function saveFifth(value){
 fifth.state=value
 try{if(!replayState)gameStorage.setItem(fifth.key,value)}catch{persistent=false}
}
function fifthTitle(){
 if(risa.state!=='complete'||checkpoint!=='city')return ''
 return blueTitles[fifth.state]||({epFamily:'エピローグ　新しい暮らし',epShrine:'エピローグ　木漏れ日の社',epilogue:'エピローグ　立花家の朝',ivanClear:'最終話　研究所からの脱出',gateRun:'最終話　北検問所へ',gateArrival:'最終話　制御室',gateHold:'最終話　ゲート防衛',gateWin:'最終話　ゲート開放',complete:'最終話　研究所の包囲網',ivanFight:'最終話　研究所一階の戦闘',travel:'第五話　国立研究所へ',lab:'第五話　研究所一階',room:'第五話　地下隔離区画',locked:'第五話　地下戦闘',fight:'第五話　地下戦闘'})[fifth.state]||''
}
function fifthTravel(){
 return fifth.state==='travel'&&risa.state==='complete'&&checkpoint==='city'&&!home.active&&!atTitle&&!episode.active&&!pursuit.active
}
function nearFifthDoor(){
 return p.z>LAB.z+8&&p.distanceToSquared(fifthDoor)<2.65**2
}
function fifthGuide(){
 if(!fifthTravel()||life.down||cast||cut.active||encounter||conversation.open||pausePanel.open||prefs.open||menu.open||closet.open||nearHome())return
 homeHint.hidden=false
 homeHint.textContent=commandNet.mode==='attack'?'第五話　／　追手を振り切って研究所へ':'第五話　／　国立研究所の正面入口へ　'+Math.ceil(p.distanceTo(fifthDoor))+' m'
}
const fifthPhone=[
 ['第五話　／　罠','（この音……沢渡の携帯？　よりによって、あいつからだ。）'],
 ['澤村　／　通話','沢渡？　病院の件、もう少し詳しく聞いておきたいんだ。今から研究所まで来てくれないか。'],
 ['妖狐','……報告なら、ここでもできますけど。'],
 ['澤村　／　通話','電話じゃ、ちょっとね。正面の入口で待ってるよ。'],
 ['妖狐','……分かりました。すぐに伺います。'],
 ['妖狐','（行きたくない。あの男と、また顔を合わせるなんて……。）'],
 ['妖狐','（でも、断ったら十中八九、疑われる。……仕方ない。外に出たら沢渡に化けて、研究所へ行こう。）']
]
const fifthLobby=[
 ['澤村','やあ、沢渡。わざわざ悪かったね。','doc'],
 ['妖狐','病院の件ですよね。何からお話しすれば……。','fox'],
 ['澤村','ああ、ここじゃないんだ。ちょっと場所を変えよう。僕が案内するよ。','guide'],
 ['妖狐','（地下……？　私が閉じ込められてた牢とは、違う方へ降りていく……。）','stairs']
]
const fifthTrap=[
 ['妖狐','（何、この部屋……。四人ずつ、四部隊。私一人に、十六人も……？）','wide'],
 ['澤村','……構え。','aim'],
 ['妖狐','ちょっと……！　どういうことですか、澤村所長！？','fox'],
 ['アモノフ','……すんません。','escort'],
 ['妖狐','アモノフ！？　なんで、あなたがここに……！','pair'],
 ['アモノフ','俺、最後までしらを切ったんすよ。でも……もう、全部ばれてたんす。ごめんなさい。','amon'],
 ['澤村','彼を責めないでやってくれ。君が立花日和に化けたんじゃないかと目星をつけたのは、あの家に事情聴取に行く前だ。','doc','visit'],
 ['妖狐','……あのときから？','fox'],
 ['澤村','父親の前で、僕が神道や神社をさんざんこき下ろしたのを覚えてるかい？　あれはね、カマをかけたんだ。','doc','shrine'],
 ['澤村','歯を食いしばって、それでもひと言、言い返さずにはいられなかった。あの顔を見て確信したよ。','fox','hiyori'],
 ['澤村','けど、腹を立てたってだけじゃ証拠にならない。だから理沙ちゃんに頼んだんだ。日和を呼び出して、少し探ってくれないかって。','doc','friend'],
 ['妖狐','（「久しぶりにまた会わない？」……あのメールは、それで……。）','fox','risa'],
 ['妖狐','じゃあ、病院が襲われたのも……あなたが仕組んだの？','pair'],
 ['澤村','まさか。あれは完全に想定外だったよ。……ただ、おかげで決め手が手に入った。','doc'],
 ['澤村','「仲間割れをした」。病院の前で、君はそう言ったね？','line','lie'],
 ['澤村','国家解放戦線は、同志一人を救うためならどんな非道にも手を染める。あの連中が仲間割れ？　あり得ないね。','doc','front'],
 ['澤村','アモノフをかばって、沢渡の顔で嘘をついた。……あの瞬間、ようやく裏が取れたよ。','pair','aside'],
 ['妖狐','……今度は、どこの檻に入れるつもり？','fox'],
 ['澤村','もう生け捕りになんかしない。僕が誰よりも愛していた理沙を、君は奪ったんだ。','doc'],
 ['澤村','ここで殺す。','close'],
 ['澤村','それから、アモノフ一等兵。女狐の正体を知りながら報告しなかったな。国家に対する反逆だ。','judge'],
 ['澤村','お前もこいつと一緒に、ここで処刑する。セクター９８にいる母親は、セクター１２０送りだ。','amon'],
 ['アモノフ','待ってください！　俺のことはいいっすから……お袋は、何も知らないんすよ！','amon'],
 ['妖狐','あの人のお母さんまで巻き込む気！？　待ちなさい、澤村！','pair'],
 ['澤村','全部隊、攻撃開始。……二人とも、この部屋から出すな。','order']
]
const fifthCall=document.createElement('div')
fifthCall.style.cssText='position:fixed;top:5vh;right:4vw;padding:14px 24px;border-left:3px solid #87ecd6;border-radius:4px;background:#101e2ded;color:#fff;box-shadow:0 5px 25px #03091055;font-size:clamp(14px,2vw,21px);line-height:1.7'
function startFifth(){
 savePoint('inside')
 p.set(-1.34,0,-.42);actor.rotation.y=1.15;shadow.position.copy(p).setY(.024)
 fifth.mode='phone'
 conversation.prepend(fifthCall)
 hearingSound('phone')
 startEncounter(fifth,fifthPhone,fifthOutside)
}
async function fifthOutside(){
 fifthCall.remove();fifth.mode=''
 savePoint('city')
 saveFifth('travel')
 await outsideHome()
 wardLook(surgeonLook);saveCollection(surgeonLook)
 transformFX('head',null,false);transformFX('outfit')
}
// Still frames taken from the original interview, Risa visit and hospital sequence.
const fifthMemories={
 visit:'第三話　立花家',shrine:'第三話　事情聴取',hiyori:'第三話　事情聴取',
 friend:'第四話　理沙の家',risa:'第四話　理沙の家',
 front:'第四話　病院占拠',lie:'第四話　病院前',aside:'第四話　病院前'
}
async function loadFifthMemories(){
 const screen=document.createElement('canvas'),label=document.createElement('div')
 screen.width=1440;screen.height=810
 screen.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;background:#070707;object-fit:contain;pointer-events:none;filter:grayscale(1) contrast(1.08) brightness(1.1)'
 label.style.cssText='position:fixed;top:4vh;left:3vw;letter-spacing:.16em;padding:.52em 1.12em;font-size:clamp(12px,1.6vw,20px);border-left:2px solid white;background:#111b;color:white;pointer-events:none'
 const images={}
 await Promise.all(Object.keys(fifthMemories).map(async key=>{
  const img=images[key]=new Image()
  img.src='./recall-'+key.toLowerCase()+'.jpg'
  await img.decode()
 }))
 return {screen,label,images}
}
function fifthMemory(key){
 const f=fifth
 f.memory=key
 if(!f.stills)return
 const {screen,label,images}=f.stills
 if(!key){screen.remove();label.remove();return}
 const ctx=screen.getContext('2d')
 ctx.drawImage(images[key],0,0)
 const fade=ctx.createRadialGradient(720,350,230,720,350,835)
 fade.addColorStop(0,'transparent');fade.addColorStop(1,'#000a')
 ctx.fillStyle=fade;ctx.fillRect(0,0,1440,810)
 label.textContent='回想　／　'+fifthMemories[key]
 document.body.append(screen)
 conversation.prepend(label)
}
function fifthCue(){
 const f=fifth
 f.age=0;f.hold=0;f.cue=talkLines[talkIndex][2]
 if(f.mode==='epilogue')return
 if(f.mode==='crossing')return crossingCue()
 if(f.mode==='ivan'){
  if(f.cue==='circle')f.hold=2.24
  if(f.cue.startsWith('radio'))hearingSound('radio')
  return
 }
 fifthMemory(talkLines[talkIndex][3])
 if(f.mode==='phone'){
  if(talkIndex>4)return fifthCall.remove()
  fifthCall.innerHTML='<small style="color:#8fdecf;letter-spacing:.14em">沢渡の携帯　／　'+(talkIndex?'通話中':'着信')+'</small><br>澤村　<span style="font-size:.7em">国立研究所</span>'
 }
 if(f.cue==='aim'){
  for(const g of f.line)g.state='fight'
  hearingSound('latch');f.hold=.55
 }
 if(f.cue==='escort'){
  f.amon.root.visible=f.escort.root.visible=true
  f.hold=3.4
 }
}
async function enterFifth(mode,resume=''){ 
 const f=fifth
 await stageLoad(mode==='lab'?'第五話　／　国立研究所 一階':'第五話　／　地下隔離区画',async()=>{
  if(!labSet)await loadResearcher()
  if(!f.doc){
   const body=copySoldier(labSet.body),shade=shadow.clone()
   shade.material=shadow.material.clone();shade.material.opacity=.36;shade.scale.setScalar(.86);shade.position.set(0,.02,0)
   f.doc=new T.Group();f.doc.add(body,shade)
   f.anim=new T.AnimationMixer(body)
   f.idle=f.anim.clipAction(labSet.idle.getClip()).play()
   f.walk=f.anim.clipAction(labSet.walk.getClip()).play();f.walk.paused=true
   // Retarget rotations only. Keep the researcher's own neck and limb lengths.
   const runner=citizenModels[0],run=T.AnimationClip.findByName(runner.animations,'Run').clone()
   run.tracks=run.tracks.filter(track=>track.name.endsWith('.quaternion')||track.name==='Hips.position')
   const hips=run.tracks.find(track=>track.name==='Hips.position')
   if(hips){
    const delta=body.getObjectByName('Hips').position.clone().sub(runner.scene.getObjectByName('Hips').position)
    for(let i=0;i<hips.values.length;i+=3)delta.clone().fromArray(hips.values,i).add(delta).toArray(hips.values,i)
   }
   f.run=f.anim.clipAction(run).play();f.run.paused=true
  }
  document.body.classList.add('wardFilm')
  if(mode==='lab'){
   clearSquad(true);clearGrenades();resetCast()
   if(!lab.layout.length)planLab()
   lab.root??=buildLabArt(lab.layout)
   f.stage=new T.Scene();f.stage.background=new T.Color(0x38444a);f.stage.fog=new T.Fog(0x38444a,13,52)
   f.stage.add(lab.root)
   putSiege(actor,-.48,-22.55,.48);putSiege(f.doc,.64,-20.43,-2.66)
  }else{
   if(mode==='room')f.stills??=await loadFifthMemories()
   if(!f.room){
    f.room=buildFifthRoom()
    // Two ranks beside the gate, with a squad on either flank.
    // Keep the centre aisle and the gap on the left clear for the two walks.
    f.teams=[-1,1,-1,1].map((side,team)=>patrolKinds().map((kind,i)=>{
     const flank=team>=2
     const x=side*(flank?6.98+.38*i:1.42+1.12*i)
     const z=flank?-10.15+1.34*i:-12.15
     const soldier=wardGuard(x,z,f.room.stage,soldierTemplates[kind])
     soldier.kind=kind
     return soldier
    }))
    f.line=f.teams.flat()
    f.amon=wardGuard(0,0,f.room.stage,soldierTemplates.baton);f.amon.captive=true
    f.amon.body.getObjectByName('Rifle').scale.setScalar(.00001)
    f.escort=wardGuard(0,0,f.room.stage)
   }
   f.stage=f.room.stage;f.room.shutter.position.y=3.4;f.room.setLock(false)
   for(const g of f.line){
    g.root.visible=true;g.state='patrol';g.swing=-1;g.root.rotation.y=Math.atan2(-g.pos.x,-5.5-g.pos.z);g.motion.reset();g.motion.tick(.3,0,0)
   }
   for(const [i,g] of [f.amon,f.escort].entries()){
    putSiege(g.root,i*.57,-15.1-i*1.16);g.root.visible=false;g.motion.reset()
   }
   putSiege(actor,0,-5.5);putSiege(f.doc,-3,-8.2,.84)
  }
  f.stage.add(f.doc,actor,shadow);shadow.visible=true
  faceFifthDoctor()
  resetMotion();wardLook(surgeonLook);saveCollection(surgeonLook)
  for(const m of materials)m.opacity=1
  f.stride=0;f.mode=mode;saveFifth(resume||mode)
 })
 last=performance.now()
 if(mode==='fight')return openFifthFight(resume)
 if(mode==='lab')startEncounter(f,fifthLobby,()=>void enterFifth('room'))
 else startEncounter(f,fifthTrap,()=>{f.mode='exit';f.age=0;f.cue='exit'})
}

function faceFifthDoctor(){
 const q=fifth.doc.position
 actor.rotation.y=Math.atan2(q.x-p.x,q.z-p.z)
}
function fifthTurn(o,angle,dt){
 const diff=angle-o.rotation.y
 o.rotation.y+=clamp(Math.atan2(Math.sin(diff),Math.cos(diff)),-6*dt,6*dt)
}
function fifthMove(dt){
 const f=fifth,t=f.age,c=f.cue,doc=f.doc,q=doc.position,prev=q.clone()
 if(f.mode==='lab'){
  if(c==='guide'||c==='stairs'){
   fifthTurn(doc,.32,dt)
   q.z=Math.min(-17.6,q.z+dt*1.48);q.x=.64+.33*(q.z+20.43)
   if(c==='stairs'&&dt>0){
    const step=Math.min(dt*1.45,-20.42-p.z)
    putSiege(actor,p.x+.38*step,p.z+step,.36);locomotion(dt,step/dt||0,step)
   }
  }
 }else{
  for(const g of f.line){
   if(g.kind==='baton'&&g.state==='fight')g.swing=c==='aim'?Math.min(t,.19):.19
   g.motion.tick(dt,0,0)
  }
  for(const [i,g] of [f.amon,f.escort].entries()){
   if(!g.root.visible)continue
   const old=g.pos.clone()
   if(c==='escort'){
    const u=clamp(t/3.4,0,1)
    g.pos.z=-15.1-1.16*i+u*(6.48+.25*i)
    g.pos.x=i*.57+(1.54+.11*i)*sweep(u,.48,1)
   }
   const diff=g.pos.clone().sub(old)
   fifthTurn(g.root,diff.lengthSq()>.000001?Math.atan2(diff.x,diff.z):i?-.23:c==='amon'&&talkIndex>15?-1.5:-.48,dt)
   g.motion.tick(dt,diff.x,diff.z)
  }
  if(c==='exit'){
   // Pass outside the rifle line, then turn into the open passage.
   const path=[[-3,-8.2],[-5.86,-10.35],[-5.86,-13.2],[0,-16.07],[0,-19.6]]
   let distance=t*2.76
   for(let i=1;i<path.length;i++){
    const [x,z]=path[i-1],[a,b]=path[i],len=Math.hypot(a-x,b-z),u=Math.min(1,distance/len)
    q.set(x+(a-x)*u,0,z+(b-z)*u)
    if(distance<=len)break
    distance-=len
   }
   if(prev.distanceToSquared(q)>.000001)fifthTurn(doc,Math.atan2(q.x-prev.x,q.z-prev.z),dt)
   if(t>=6.1&&!f.closing){f.closing=true;hearingSound('shutter')}
   f.room.shutter.position.y=3.4*(1-sweep(t,6.1,7.3))
   if(t>=7.35&&!f.locked){f.locked=true;f.room.setLock(true);hearingSound('latch')}
   if(t>=8.1)f.mode='fight'
  }else if(c!=='locked'){
   fifthTurn(doc,c==='judge'||c==='amon'&&talkIndex>15?1.66:.84,dt)
  }
 }
 faceFifthDoctor()
 const distance=prev.distanceTo(q),stride=f.stride,weight=clamp(distance/Math.max(.0001,dt*1.4),0,1)
 const running=c==="exit"
 f.stride=(stride+distance/(running?2.48:1.26))%1
 if((stride<.5)!==(f.stride<.5))playCue('step'+(stride<.5?0:1),running?.58:.36,running?1.16:1)
 f.walk.time=f.stride*f.walk.getClip().duration
 f.run.time=f.stride*f.run.getClip().duration
 f.run.setEffectiveWeight(running?weight:0);f.walk.setEffectiveWeight(running?0:weight);f.idle.setEffectiveWeight(1-weight);f.anim.update(dt)
}
function fifthView(){
 const f=fifth,c=f.cue,t=f.age,push=sweep(t,0,4)
 const offset=f.mode==="lab"||f.mode==="phone"?0:7.5
 const shot=(x,y,z,a,b,d,fov)=>storyView(new V(x,y,z+offset),new V(a,b,d+offset),fov)
 if(f.mode==='phone')return shot(-.24,1.5,-1.25,-1.35,1.31,-.42,42)
 if(f.mode==='lab'){
  if(c==='fox')return shot(.54,1.5,-21.33,-.48,1.32,-22.55,40)
  if(c==='doc')return shot(-1.42,1.54,-23.48,.49,1.07,-20.56,38)
  return shot(-2.52,1.83,-23.2,.25,1.06,-20.65,48)
 }
 if(c==='exit'||c==='locked'){
  if(c==='exit'&&t<2.16)return shot(-1.2,1.62,-14.5,-4.55,1.03,-16.1-t*1.62,41)
  if(c==='exit'&&t<4.67){
   // Track from behind the line so the front squad never obscures the exit.
   const pan=sweep(t,2.16,4.67)
   return shot(-8.7+5.2*pan,1.65,-19.94-.94*pan,f.doc.position.x,1.08,f.doc.position.z-offset,46)
  }
  return shot(.48,1.52,-19.75,0,1.76,-25,53)
 }
 switch(c){
  case 'wide':return shot(.42,5.24,-3.25-push*.4,0,-.91,-15.4,52)
  case 'line':case 'aim':return shot(-.31,1.93,-13.58-push*.25,0,.94,-19.65,57)
  case 'fox':return shot(-1.27,1.55,-14.37+push*.19,0,1.3,-13,39)
  case 'escort':return shot(-.42,1.49,-14.8,f.amon.pos.x,1.05,f.amon.pos.z-offset,40)
  case 'amon':return shot(.47,1.61,-14.36,1.55,1.34,-16.12,38)
  case 'pair':return shot(-5.35,1.65,-14.53,-1.3,.92,-14.97,46)
  case 'judge':return shot(-4.69,1.68,-14.16,-.75,1.08,-15.91,39)
  case 'close':return shot(-2.15,1.61,-14.86-push*.09,-3,1.48,-15.7,36)
  case 'order':return shot(-3.45,5.06,-3.44,-.44,-.62,-16.28,53)
  default:return shot(-1.4,1.56,-14.55-push*.25,-3,1.34,-15.7,38)
 }
}
function fifthFrame(now){
 if(fifth.mode==='epilogue')return epilogueFrame(now)
 const f=fifth,dt=clamp((now-last)/1000,0,.06)
 last=now;f.age+=dt*(f.cue==="exit"&&f.age<6.1?1.65:1)
 if(f.hold&&f.age>=f.hold){
  f.hold=0
  const button=byId('talkActions').querySelector('button')
  button.disabled=false;button.textContent='次へ　▶';button.focus()
 }
 if(f.mode==='crossing')return crossingFrame(dt)
 if(f.mode==='ivan')return finalLabFrame(dt)
 if(f.memory)return
 if(f.cue!=='stairs')locomotion(dt,0,0)
 if(f.mode!=='phone')fifthMove(dt)
 if(f.mode==='fight')return openFifthFight()
 fifthView()
 renderer.render(f.mode==='phone'?home.room.stage:f.stage,cam)
}
function finishFifth(){
 saveFifth('complete')
 const f=fifth
 f.mode='';f.closing=f.locked=false;f.cue=''
 fifthMemory(null);f.stills=null
 scene.add(actor,shadow);document.body.classList.remove('wardFilm')
 closeFifthFight();savePoint('city');reset(true)
 if(replayState?.number===5)return endReplay()
 void enterFinalLab()
}

// The four squads from the film are replaced by four combat squads in
// exactly the same positions. Only the first sixteen losses call reserves.
const fifthFight={active:false,enemies:[],ally:null,kills:0}
function amonovTag(){
 const c=document.createElement('canvas')
 c.width=384;c.height=84
 const ctx=c.getContext('2d')
 ctx.font='bold 60px "Yu Gothic UI",sans-serif'
 ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.lineWidth=11;ctx.lineJoin='round';ctx.strokeStyle='#061327'
 ctx.strokeText('アモノフ',192,44)
 ctx.fillStyle='#54b5ff';ctx.fillText(localeUI.translate('アモノフ'),192,44,360)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 const tag=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,sizeAttenuation:false,fog:false}))
 tag.position.y=2.08;tag.scale.set(.24,.0525,1)
 return tag
}
function openFifthFight(resume='',final=false){
 const f=fifthFight,room=fifth.room
 f.final=final;f.goal=final?24:32
 fifth.mode='';fifth.cue='';fifth.closing=fifth.locked=false
 fifth.stills=null
 document.body.classList.remove('wardFilm')
 if(!final){
  room.shutter.position.y=0;room.setLock(true)
  for(const g of [...fifth.line,fifth.amon,fifth.escort])g.root.visible=false
  fifth.doc.visible=false
 }
 f.city={guards:guards.slice(),terrain:cityTerrain.map(a=>a.slice()),corners,routes,costs,
  lights:scene.children.filter(o=>o.isLight&&o.visible),fog:scene.fog,background:scene.background,
  heading:document.querySelector('header div').innerHTML,loss:overScreen.querySelector('small').textContent}
 for(const light of f.city.lights)light.visible=false
 for(const g of guards)scene.remove(g.root,g.trace,g.flashMesh)
 cityRoot.visible=false
 if(final){
  scene.add(lab.root,actor,shadow)
  scene.background=new T.Color(0x38444a);scene.fog=new T.Fog(0x38444a,13,52)
  labCollision()
 }else{
  scene.add(room.stage,actor,shadow)
  scene.background=room.stage.background;scene.fog=room.stage.fog
  for(const a of cityTerrain)a.length=0
  walkLimit=17.5-bodyRadius;edgeLimit=walkLimit-.03;buildRoutes()
  for(const s of [-1,1]){
   const x=s*17.5
   occluders.push(new T.Box3(new V(x-.16,0,-17.5),new V(x+.16,6,17.5)),
    new T.Box3(new V(-17.5,0,x-.16),new V(17.5,6,x+.16)))
  }
  occluders.push(new T.Box3(new V(-17.5,5.45,-17.5),new V(17.5,6,17.5)))
 }
 if(!f.ally){
  const soldier=id=>createSoldier(id,copySoldier(soldierTemplates.rifle))
  f.enemies=Array.from({length:16},(_,i)=>soldier(5000+i))
  const a=f.ally=soldier(5100)
  a.equip('baton');a.ally=true;a.tag=amonovTag();a.root.add(a.tag)
 }
 for(const g of [...f.enemies,f.ally])scene.add(g.root,g.trace,g.flashMesh)
 // Only hostiles enter the targeting list, including for area attacks and cutscenes.
 guards.splice(0,guards.length,...f.enemies)
 f.active=true;byId('amonovKey').hidden=false
 savePoint('city')
 if(resume)return beginBlueChapter(resume)
 if(!final)saveFifth('fight')
 resetFifthFight()
}
function resetFifthFight(){
 if(fifthFight.boss)return startBlueFight()
 const f=fifthFight,a=f.ally
 if(overScreen.open)overScreen.close()
 clearStoryEffects();resetLife();resetCitizens();resetMotion()
 keys={};following=true;autoAttack=scattering=false;cooldown.fill(0);updateBar()
 wardLook(f.final?risaLook:surgeonLook)
 putSiege(actor,f.final ? .52 : 0,f.final?20.55:-5.5,Math.PI);shadow.visible=true
 for(const m of materials)m.opacity=1
 yaw=0;pitch=.12;dist=3.6;goal=zoom=1
 f.kills=0
 document.querySelector('header div').innerHTML=f.final?'<small>最終話　 /　 研究所一階</small><br>敵兵を24人倒せ':'<small>EPISODE 05　 /　 地下隔離区画</small><br>敵兵を32人倒せ'
 document.querySelector('aside').firstChild.nodeValue=f.final?'50 × 50 m ':'35 × 35 m '
 overScreen.querySelector('small').textContent='アモノフとの共闘から再開'
 Object.assign(commandNet,{mode:'attack',heroKnown:true,time:0,reportUntil:0,waves:[],incoming:[],losses:[],searchers:[],deployed:0,replacements:0,waveCount:0})
 commandNet.last.copy(p)
 const kinds=f.final?[...Array(8).fill('rifle'),...patrolKinds(),...patrolKinds()]:null
 for(const [i,g] of guards.entries()){
  g.team={id:Math.floor(i/4)}
  if(f.final){
   const [x,z]=finalPosts[i]
   g.equip(kinds[i]);g.fresh(new V(x,0,z),Math.atan2(p.x-x,p.z-z))
  }else{
   const start=fifth.line[i]
   g.equip(start.kind);g.fresh(start.pos,start.root.rotation.y)
  }
  g.recognized=true;g.stateTo('chase')
 }
 a.tag.visible=true
 a.fresh(f.final?new V(-.76,0,20.83):new V(1.54,0,-8.62),Math.PI);a.hp=Infinity;a.returning=false;a.stateTo('fight')
 updateGuardPanel()
 notifyClone('アモノフと共に敵兵を'+f.goal+'人倒せ')
 last=start=performance.now();count=0
}
function closeFifthFight(){
 leaveBlueChapter()
 const f=fifthFight,s=f.city
 clearStoryEffects()
 for(const g of [...f.enemies,f.ally])scene.remove(g.root,g.trace,g.flashMesh)
 scene.remove(f.final?lab.root:fifth.room.stage);f.final=false;cityRoot.visible=true
 scene.background=s.background;scene.fog=s.fog
 for(const light of s.lights)light.visible=true
 cityTerrain.forEach((a,i)=>a.splice(0,a.length,...s.terrain[i]))
 corners=s.corners;routes=s.routes;costs=s.costs;routeOrigin.set(Infinity,0,Infinity)
 walkLimit=mapHalf-bodyRadius;edgeLimit=walkLimit-.03
 guards.splice(0,guards.length,...s.guards)
 for(const g of guards)scene.add(g.root,g.trace,g.flashMesh)
 f.active=false;f.city=null;byId('amonovKey').hidden=true
 if(patrols.length!==guardRules.teamCount)resizePatrols(guardRules.teamCount)
 document.querySelector('header div').innerHTML=s.heading
 document.querySelector('aside').firstChild.nodeValue='150 × 150 m '
 overScreen.querySelector('small').textContent=s.loss
}
function tickAmonov(dt,a=fifthFight.ally){
 const d=a.pos.distanceTo(p)
 a.previous.copy(a.pos)
 if(d>8)a.returning=true
 else if(d<2.2)a.returning=false
 let target=null,best=Infinity
 if(!a.returning){
  for(const g of guards){
   if(!g.hp||g.pos.distanceToSquared(p)>7.5**2||(crossing.active||fifthFight.final)&&!passable(a.pos,g.pos))continue
   const cost=g.pos.distanceTo(a.pos)-(g===a.focus?(a.swing>=0?3:.45):0)
   if(cost<best){best=cost;target=g}
  }
 }
 if(target){
  a.combat(target,dt)
 }else{
  a.focus=null;a.reaction=0;a.reload=Math.max(0,a.reload-dt)
  if(d>1.65){
   a.stateTo('chase')
   const speed=d>4?Math.max(guardRules.chase,heroGroundSpeed+1):guardRules.chase
   if(crossing.active||fifthFight.final)approachReport(a,p,speed,dt)
   else a.move(p,Math.min(d-1.5,speed*dt))
  }else{
   a.stateTo('fight');a.swing=-1
   if(d<.98)a.move(p,Math.min(.98-d,guardRules.back*dt),true)
   fifthTurn(a.root,actor.rotation.y,dt)
  }
 }
 a.animate(dt)
}
function tickFifthFight(dt){
 if(fifthFight.boss){blueStory.world.tick(dt);return tickBlueBoss(dt)}
 if(life.down)return
 const f=fifthFight,n=commandNet
 n.time+=dt;n.mode='attack';n.heroKnown=true;n.last.copy(p)
 tickAmonov(dt)
 tickPursuingEnemies(dt,f.final)
 if(life.down)return
 advanceReinforcements(dt)
 for(const g of guards)g.animate(dt)
 updateGuardPanel()
 if(f.kills===f.goal){
  clearGrenades()
  if(!encounter&&guards.every(g=>g.state==='absent')){
   if(f.final)return clearFinalLab()
   void beginBlueChapter('reveal')
  }
 }
}
function tickPursuingEnemies(dt,indoor){
 for(const g of guards){
  if(life.down)break
  g.previous.copy(g.pos);g.flash-=dt;g.hitTime-=dt;g.seesHero=false
  if(!g.hp){
   g.deadTime+=dt
   if(g.deadTime>=guardRules.bodyTime){g.root.visible=false;g.state='absent'}
   continue
  }
  if(g.charm>0){
   g.focus=null
   g.charm=Math.max(0,g.charm-dt)
   if(g.charm)continue
   g.mp=guardRules[g.kind+'MP'];g.stateTo('chase')
  }
  g.recognized=true
  const seen=g.sight()
  g.seesHero=seen.visible
  g.subject=g.choose(seen)||actor
  if(indoor&&(!canSeeSubject(g.pos,g.subject)||g.kind==='baton'&&!passable(g.pos,subjectPos(g.subject)))){
   g.focus=null;g.stateTo('chase')
   approachReport(g,subjectPos(g.subject),g.kind==='rotary'?guardRules.rotarySpeed:guardRules.chase,dt)
  }else g.combat(g.subject,dt)
 }
}

let sawaModel
async function loadSawaFox(){
 if(sawaModel)return
 const bytes=(await modelData('sawaModel'))
 sawaModel=await new GLTFLoader().parseAsync(bytes.buffer,'')
 const bound=makeSawaFox(false)
 bound.name='sawa';bound.visible=false
 cut.enemy.add(bound)
 updateSawaFox(bound,.03,'bound')
}
function makeSawaFox(withShade=true){
 const body=copySoldier(sawaModel.scene),root=new T.Group(),bones={}
 root.add(body)
 if(withShade){
  const s=shadow.clone();s.position.set(0,.022,0);root.add(s)
 }
 body.traverse(o=>{if(o.isBone)bones[o.name]=o;if(o.isMesh)o.frustumCulled=false})
 const mixer=new T.AnimationMixer(body)
 const clips=Object.fromEntries(sawaModel.animations.map(c=>[c.name,mixer.clipAction(c).play()]))
 root.sawa={mixer,clips,bones,body,pose:'',age:0,clock:0,base:[]}
 updateSawaFox(root,0,'idle')
 return root
}
function updateSawaFox(root,dt,pose='idle',speed=0){
 const s=root.sawa,{mixer,body,bones:b,clips}=s
 if(s.pose!==pose){s.pose=pose;s.age=0}
 s.age+=dt;s.clock+=dt
 for(const [bone,q] of s.base)bone.quaternion.copy(q)
 s.base.length=0
 const moving=pose==='run',walk=moving&&speed>0&&speed<2
 for(const [name,action] of Object.entries(clips)){
  action.setEffectiveWeight(+(name===(moving?walk?'Walk':'Run':'Idle')))
  action.timeScale=moving&&speed?speed/(walk?1.26:4):1
 }
 mixer.update(dt)
 const t=s.age,u=pose==='bound'?1:sweep(t,0,.16)
 body.rotation.x=0;body.position.y=0
 if(!moving&&pose!=='idle'){
  for(const bone of Object.values(b))s.base.push([bone,bone.quaternion.clone()])
  const lean=(x,y=0,z=0)=>{
   b.Spine.rotateX(u*x);b.Spine.rotateY(u*y);b.Spine.rotateZ(u*z)
   b.Head.rotateX(-u*x*.56)
  }
  if(pose==='breath')lean(.55)
  if(pose==='reach')lean(.38)
  if(pose==='throw')lean(.13,-.26)
  if(pose==='hit')lean(-.29,0,.18)
  if(pose==='charm'||pose==='spent')lean(.43,0,.08*Math.sin(t*4))
  if(pose==='rage')lean(.21,.06*Math.sin(t*35),.032*Math.sin(t*44))
  if(pose==='down'){body.rotation.x=-1.53*sweep(t,0,.82);body.position.y=.19*sweep(t,0,.82)}
  // Aim each limb in the parent's local space without changing bone lengths.
  for(const side of [-1,1]){
   const k=side>0?'L':'R',upper=b['Arm'+k],lower=b['Elbow'+k]
   let a,h
   if(pose==='bound'){a=[side*.86,-.51,.08];h=[side*.8,-.56,.24]}
   if(pose==='ring'||pose==='summon'){a=[side,.26,.14];h=[side*.54,.78,.4]}
   if(pose==='breath'){a=[side*.68,-.55,.46];h=[-side*.64,.68,.45]}
   if((pose==='throw'&&side<0)||pose==='reach'){a=[side*.24,-.26,1];h=[-.08*side,.19,1]}
   if(!a)continue
   const point=(bone,dir,axis)=>{
    const parent=bone.parent.getWorldQuaternion(new T.Quaternion()).invert()
    const goal=new V(...dir).normalize().applyQuaternion(root.getWorldQuaternion(new T.Quaternion())).applyQuaternion(parent)
    const turn=new T.Quaternion().setFromUnitVectors(axis.normalize().applyQuaternion(bone.quaternion),goal)
    bone.quaternion.slerp(bone.quaternion.clone().premultiply(turn),u)
   }
   point(upper,a,lower.position.clone());point(lower,h,new V(0,1,0))
  }
 }
}

const blueReveal=[
 ['アモノフ','……三十二人。これで、全員っすよね？','gate'],
 ['妖狐','待って。……また、開く。','arrival'],
 ['澤村','三十二人がかりで、たった一匹も殺せないのか。……無能どもが。','doctor'],
 ['澤村','何をぼさっとしてる。今度はお前たちの番だ。撃て！','aim'],
 ['通信　／　セクター１','全隊員に告ぐ。発信元、セクター１。緊急命令を伝達する。','radio'],
 ['アモノフ','……俺の無線にも？　みんな、同じのを聞いてる……？','amon'],
 ['通信　／　セクター１','国立研究所所長、澤村は、上層部の許可なく兵を動員し、独断で妖狐の殺害を命じた。','radio'],
 ['通信　／　セクター１','澤村の発した命令はすべて無効とする。現時刻をもって、同人の所長職を解く。','doctor'],
 ['通信　／　セクター１','現場の兵士は、澤村ならびに妖狐を直ちに捕縛せよ。繰り返す。両名を、生きたまま確保せよ。','turn'],
 ['澤村','おい、どこを狙ってる？　捕まえるのはあの女狐だけだ！　銃を下ろせ！','cross'],
 ['兵士','聞こえたはずだ。両手を上げろ、澤村。','cross'],
 ['澤村','……は、ははっ。あっははははは！　僕に向かって、両手を上げろ、か……！','laugh'],
 ['兵士','なっ……天井が……！　ここはどこだ！？','realm'],
 ['妖狐','（この匂い……狐火！？）　アモノフ、動かないで！','warn'],
 ['兵士','うわあっ！　火が……消えない！　誰か……！','fire'],
 ['アモノフ','っ……！　あれ……熱く、ない……？　この光、いったい……。','shield'],
 ['妖狐','結界よ。……あと少し遅かったら、あなたも焼かれてた。','two'],
 ['妖狐','人間にこんな真似ができるはずがない。……お前、何者？','fox'],
 ['澤村','やっと気づいたか。だったら、この顔にもう用はないね。','reveal'],
 ['澤村','君と同じだよ。僕も、妖狐だ。','male'],
 ['アモノフ','しょ、所長まで……？　じゃあ軍はずっと、妖狐の命令で妖狐を追ってたんすか！？','amon'],
 ['妖狐','同じ妖狐なのに……どうしてこんなことをするの？','fox'],
 ['澤村','あの家で話した、昔の日本のことも、神道のことも、全部が嘘だったわけじゃない。','male'],
 ['澤村','僕は昔から同族が大嫌いだった。何百年も神社に閉じこもって、里の人間が運んでくる貢ぎ物をむさぼって暮らす。','profile'],
 ['澤村','そんな怠け者をありがたがって、神様と呼んで拝むんだ。平和ぼけした当時の日本人が、僕にはひどく愚かに見えたよ。','male'],
 ['澤村','だから、東アジア連邦が日本を併合するのに手を貸した。人間も妖狐も、まとめて根性をたたき直してやろうと思ってね。','profile'],
 ['アモノフ','……勝手なこと言うなよ。俺の故郷だって、併合されたんだ。','amon'],
 ['アモノフ','その先にあるのは、永遠の隷属だけだ。立ち上がろうにも、今度は故郷に残した家族を盾にされる。……二度と立ち上がれないんだよ！','shield'],
 ['澤村','なら、日本人もそこまでの連中だったってことだ。滅びればいい。','male'],
 ['妖狐','……それで？　私まで神社からさらって、何をさせるつもりだったの。','fox'],
 ['澤村','君は同族の中で一番若い。洗脳して、僕の協力者に仕立てるにはうってつけだった。','male'],
 ['澤村','君が誰にでも化けられるなら、いずれ連邦の首脳部を一人ずつ消せる。最後には僕が、連邦の実権を握るはずだった。','profile'],
 ['妖狐','……だったらどうして、私を殺そうとしたの？','fox'],
 ['澤村','……理沙だよ。','male'],
 ['澤村','同族にさえ疎まれてきた僕に、あの子だけが「それで、どうしたんですか」って、続きを聞いてくれたんだ。','profile'],
 ['澤村','君はその理沙を、姿奪いで消した。あの子の声で、あの子の顔で、僕の前に立った！','rage'],
 ['澤村','あの日、計画は全部捨てた。……そして今度は所長の椅子まで。君のせいで、僕は何もかも失ったんだ！','rage'],
 ['妖狐','アモノフ、結界から出ないで。ここからは私がやる。','two'],
 ['澤村','女狐も、そこの兵士も……二人とも、跡形もなく焼き尽くしてやる！','challenge']
]
const blueAfter=[
 ['澤村','……僕が……お前なんかに……。','spent'],
 ['妖狐','……あなたに、ひとつ言っておかなきゃいけないことがあるの。','change'],
 ['妖狐　／　理沙の姿','理沙はね、病院であなたに呼び止められるのを、うんざりしてた。','fox'],
 ['妖狐　／　理沙の姿','「あいつ、回りくどい話を延々とするの。研究所の所長だから、下手に逆らえないし」……私にそう、こぼしてたわ。','fox'],
 ['澤村','……やめろ。理沙の声で、そんなことを言うな……。','spent'],
 ['妖狐　／　理沙の姿','優しくしてくれたのは、理沙が優しい人だったから。……好きだったのは、あなただけよ。','fox'],
 ['澤村','黙れ……黙れ、黙れッ！　その顔で僕を見るな！！','lunge'],
 ['妖狐　／　理沙の姿','せめて最後くらいは、好きだった人の口づけで死になさい。','last']
]
const blueReturn=[
 ['アモノフ','……研究所だ。あの青い火も、結界も……全部、消えた……。','return'],
 ['妖狐　／　理沙の姿','……終わったわ。','fox'],
 ['妖狐','アモノフ、早く。次の部隊が来る前に、ここから逃げましょう。','hurry'],
 ['アモノフ','…………。','hesitate'],
 ['アモノフ','さっき、澤村が言ってたこと……理沙さんを殺したって、本当なんすか。','soldier'],
 ['妖狐','…………。','silence'],
 ['妖狐','……本当よ。','admit'],
 ['妖狐','理沙だけじゃない。澤村の助手の沢渡も……それから、ある人の、たった一人の娘も。','admit'],
 ['妖狐','……日和っていうの。あの子のお父さんは、今でも私を娘だと思ってる。','distance'],
 ['妖狐','三人とも、私が殺した。姿を奪うために。','admit'],
 ['妖狐','……私が憎い？','question'],
 ['アモノフ','憎くないって言ったら、嘘になるっす。','soldier'],
 ['アモノフ','でも、俺にあんたを責める資格なんかない。','distance'],
 ['アモノフ','連邦軍に入ってから、いくつも戦場を回りました。何の罪もない人を、俺が撃ち殺したこともある。','soldier'],
 ['アモノフ','給料が出るたびに母さんに仕送りして……ああ、これで今月も食わせてやれるって。','aside'],
 ['アモノフ','家族を養うためだ、仕方なかったんだって。そうやって、ずっと自分に言い訳してきたんすよ。','aside'],
 ['アモノフ','……俺だって、決して善人じゃない。','soldier'],
 ['妖狐','……ねえ、アモノフ。あなたはこれから、どうしたい？','question'],
 ['アモノフ','母さんを迎えに行きたい。セクター９８まで。','soldier'],
 ['アモノフ','もう連邦のどこにも、俺の居場所はないっすから。母さんと二人で、外国に亡命したいんです。','distance'],
 ['アモノフ','そのためには、まずこのセクターを出なきゃいけない。俺一人じゃ、検問所は抜けられない。','soldier'],
 ['アモノフ','……あんたの力が必要なんです。俺に、力を貸してくれませんか。','soldier'],
 ['妖狐','ええ。……一緒に、このセクターを出ましょう。','promise']
]

// Episode 5. The four shrine approaches lie beyond the walkable square.
function buildBlueWorld(){
 const stage=new T.Scene(),pi=Math.PI,tau=pi*2
 stage.name='月下の結界'
 stage.background=new T.Color(0x081438)
 stage.fog=new T.Fog(0x3685bd,26,81)
 const key=new T.DirectionalLight(0xffefed,1.42),rim=new T.DirectionalLight(0x77deff,2.1)
 key.position.set(-4,7,4);rim.position.set(3,4,-6)
 stage.add(key,rim,new T.HemisphereLight(0xd6ebff,0x8493ce,1.6))
 let seed=513
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function paint(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  return map
 }
 const additive={transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}
 function mesh(geo,props,x=0,y=0,z=0){
  const obj=new T.Mesh(geo,new T.MeshBasicMaterial(props))
  obj.position.set(x,y,z);stage.add(obj);return obj
 }
 const plane=new T.PlaneGeometry()
 function disc(map,d,y,opacity){
  const obj=mesh(plane,{map,...additive,opacity},0,y,0)
  obj.rotation.x=-pi/2;obj.scale.setScalar(d);obj.renderOrder=-4
  return obj
 }
 function pool(c,x,y,r,col){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
 }
 const sky=paint(4096,1536,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,870)
  for(const [p,col] of [[0,'#020724'],[.46,'#0a1550'],[.68,'#183b91'],[.79,'#257ec8'],[.89,'#90f2ff'],[1,'#132351']])g.addColorStop(p,col)
  c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let i=0;i<3800;i++){
   const x=w*rand(),y=rand()*693,s=.45+rand()*1.7
   if(i%29===0)pool(c,x,y,10,'#83eaff99')
   c.fillStyle=i%3?'#ccfcffbb':'#d2dbff6b';c.fillRect(x,y,s,s)
  }
  for(let i=0;i<120;i++){
   c.save();c.translate(160+rand()*(w-320),510+rand()*244);c.scale(1,.08+rand()*.16)
   pool(c,0,0,rand()*150,'#cffaff35');c.restore()
  }
  for(let j=0;j<4;j++){
   c.fillStyle=['#4194cd','#3168ad','#234786','#142d60'][j]
   c.beginPath();c.moveTo(0,h)
   for(let x=0;x<=w;x+=4){
    const a=x*tau/w
    c.lineTo(x,713+j*26+Math.sin(12*a+j*6.9)*32+Math.sin(29*a+j*2)*12+Math.sin(58*a)*7+rand()*6)
   }
   c.lineTo(w,h);c.fill()
  }
  c.fillStyle='#102356'
  for(let i=0;i<660;i++){
   const x=w*rand(),y=801+rand()*30,s=40+rand()*78
   for(let k=0;k<6;k++){
    const r=s*(.056+.027*k),v=y-s+k*s*.15
    c.beginPath();c.moveTo(x,v);c.lineTo(x-r,v+s*.39);c.lineTo(x+r,v+s*.39);c.fill()
   }
  }
 })
 mesh(new T.SphereGeometry(74,112,48),{map:sky,side:T.BackSide,fog:false})
 const moon=paint(768,768,c=>{
  pool(c,384,384,384,'#89dbff63');pool(c,384,384,240,'#72eaffb3')
  c.beginPath();c.arc(384,384,122,0,tau);c.fillStyle='#ecffff';c.fill();c.clip()
  for(let i=0;i<90;i++)pool(c,264+rand()*240,264+rand()*240,11+rand()*40,'#57cfff25')
 })
 const luna=new T.Sprite(new T.SpriteMaterial({map:moon,transparent:true,depthWrite:false,fog:false}))
 luna.position.set(-7,18,-56);luna.scale.set(34,34,1);luna.renderOrder=-8;stage.add(luna)
 const floor=paint(2048,2048,(c,w,h)=>{
  c.fillStyle='#102551';c.fillRect(0,0,w,h)
  pool(c,1024,1024,1220,'#356bad')
  for(let y=0;y<h;y+=64)for(let x=y%128?-64:0;x<w;x+=128){
   c.fillStyle=rand()>.5?'#03092616':'#82e7ff0d';c.fillRect(x,y,128,64)
   c.strokeStyle='#000d289e';c.lineWidth=1.7;c.strokeRect(x,y,128,64)
   c.fillStyle='#96ebff38';c.fillRect(x,y+1,128,1)
  }
  for(let i=0;i<17500;i++){
   c.fillStyle=i%2?'#85dfff25':'#0f184d33';c.fillRect(w*rand(),h*rand(),12*rand(),1.6)
  }
  c.translate(1024,1024)
  for(let i=0;i<4;i++){
   c.rotate(pi/2)
   for(let j=-3;j<=3;j++)pool(c,300*j,-1060,242,'#32ddff81')
   c.shadowBlur=18;c.shadowColor='#00dfff'
   for(const x of [972,999,1010]){
    c.fillStyle=x===999?'#aeffff':'#5abde1'
    c.fillRect(-x,-x,x*2,x===999?5:2)
   }
   c.shadowBlur=0
   for(let j=-12;j<=12;j++){
    c.save();c.translate(j*76,-986);c.rotate(pi/4)
    c.strokeStyle='#8eeaff';c.strokeRect(-8,-8,16,16);c.restore()
   }
  }
 })
 floor.anisotropy=4
 const ground=mesh(plane,{map:floor})
 ground.rotation.x=-pi/2;ground.scale.setScalar(35)
 const beyond=mesh(plane,{color:0x123875},0,-.12,0)
 beyond.rotation.x=-pi/2;beyond.scale.setScalar(148)
 const flower=paint(1536,1536,c=>{
  c.translate(768,768)
  function stroke(col,n){c.strokeStyle=col;c.lineWidth=n;c.stroke()}
  const ice='#76ecff',silver='#daeeff',gold='#ffd794'
  c.shadowBlur=12;c.shadowColor='#168bff'
  for(const r of [126,256,273,432,597,612,691,712]){
   c.beginPath();c.arc(0,0,r,0,tau);stroke(r%2?silver:ice,r===712?6:3)
  }
  for(let i=0;i<12;i++){
   c.beginPath();c.moveTo(0,85)
   c.bezierCurveTo(169,268,148,405,0,587)
   c.bezierCurveTo(-148,405,-169,268,0,85);stroke(ice,5)
   c.beginPath();c.moveTo(0,284);c.lineTo(44,403);c.lineTo(0,517);c.lineTo(-44,403);c.closePath();stroke(silver,3)
   c.beginPath();c.arc(0,403,13,0,tau);stroke(gold,5)
   c.rotate(tau/12)
  }
  c.shadowBlur=0
  for(let i=0;i<96;i++){
   c.beginPath();c.moveTo(0,618);c.lineTo(0,i%4?638:675);stroke(ice,4)
   c.save();c.translate(0,662);c.rotate(pi/4);c.strokeStyle=gold;c.strokeRect(-9,-9,18,18);c.restore()
   c.rotate(tau/96)
  }
 })
 flower.anisotropy=4
 const seal=disc(flower,34.7,.008,.58)
 const halo=paint(128,128,c=>{
  pool(c,64,64,64,'#ffffff69');pool(c,64,64,31,'#ffffffb8');pool(c,64,64,12,'#ffffff')
 })
 const forms=[],lamps=[],dummy=new T.Object3D()
 for(let i=0;i<4;i++){
  const angle=i*pi/2,rot=new T.Matrix4().makeRotationY(angle)
  function box(x,y,z,w,h,d,color,rz=0){
   dummy.position.set(x,y,z);dummy.rotation.set(0,0,rz);dummy.scale.set(w,h,d);dummy.updateMatrix()
   forms.push([dummy.matrix.clone().premultiply(rot),color])
  }
  const ink=0x0d163a,lacquer=0x2e54a0,gold=0xffd493,aqua=0x76faff
  for(const s of [-1,1]){
   box(s*5,4.3,-25,.77,9,.8,lacquer,s*.034)
   box(s*5.12,.68,-25,.92,1.65,.96,ink)
   for(const y of [1.53,6.62,7.3,8.42])box(s*(5.15-y*.034),y,-25,.91,.125,.95,gold)
   box(s*4.87,8.52,-25,1.38,.44,1.25,ink)
   for(let j=0;j<9;j++){
    const x=s*(j+.5)*.91,y=8.98+x*x*.016
    box(x,y,-25,.94,.56,1.16,lacquer,x*.032)
    box(x,y+.39,-25,.96,.28,1.45,ink,x*.032)
    box(x,y-.26,-25,.95,.068,1.26,aqua,x*.032)
   }
  }
  box(0,7,-25,13,.46,.6,lacquer)
  box(0,7.94,-25,1.1,1.68,.8,gold)
  box(0,7.94,-25,.94,1.5,.85,ink)
  box(0,7.94,-25,.43,.43,.9,aqua,pi/4)
  for(let j=-13;j<=13;j++){
   const x=j*.36,y=5.93+x*x*.037
   box(x,y,-25,.39,.105,.12,gold,x*.074)
   if(!(j%3))for(let k=0;k<4;k++)box(x+.05*(k%2),y-.12-k*.17,-25,.15,.26,.045,0xe0faff,k%2?-.58:.58)
  }
  for(let j=-3;j<=3;j++){
   const x=j*5.1,z=-19.6
   if(!j)continue
   box(x,.06,z,.94,.36,.94,ink);box(x,.72,z,.43,1.24,.43,lacquer)
   box(x,1.28,z,.91,.18,.91,ink);box(x,1.71,z,.64,.74,.64,0xbfffff)
   for(const u of [-.32,.32])for(const v of [-.32,.32])box(x+u,1.7,z+v,.05,.78,.05,ink)
   box(x,2.08,z,1.15,.1,1.15,gold)
   for(let k=0;k<4;k++)box(x,2.2+.1*k,z,1.19-.26*k,.13,1.19-.26*k,ink)
   box(x,2.62,z,.15,.26,.15,gold)
   lamps.push(new V(x,1.72,z).applyMatrix4(rot))
  }
 }
 const arches=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial({emissive:0x091126}),forms.length)
 forms.forEach(([m,color],i)=>{arches.setMatrixAt(i,m);arches.setColorAt(i,new T.Color(color))})
 stage.add(arches)
 // All lights and fire are view-facing quads. One batch per effect keeps
 // simultaneous ignitions independent of the number of scene lights.
 const clock={value:0}
 function sprites(count,fire){
  const material=new T.ShaderMaterial({
   ...additive,uniforms:{time:clock,glow:{value:halo}},
   vertexShader:`
    varying vec2 st;
    varying float phase;
    void main(){
     st=uv;
     vec4 origin=instanceMatrix[3];
     phase=dot(origin.xyz,vec3(2.4,1.2,3.6));
     vec4 eye=modelViewMatrix*origin;
     eye.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y)*smoothstep(.15,1.8,-eye.z);
     gl_Position=projectionMatrix*eye;
    }`,
   fragmentShader:`
    uniform sampler2D glow;
    uniform float time;
    varying vec2 st;
    varying float phase;
    void main(){
     ${fire?`
     float t=time*7.0+phase;
     float y=st.y;
     float x=st.x-.5+y*(.097*sin(t-7.0*y)+.044*sin(2.1*t-14.0*y));
     float d=length(vec2(x*(2.8+5.8*y),1.6*(y-.36)));
     float tip=y+.075*sin(12.0*x+t)+.035*sin(t*2.6);
     float a=smoothstep(0.,.18,y)*(1.-smoothstep(.78,1.,tip))*(1.-smoothstep(.6,1.08,d));
     vec3 col=mix(vec3(.03,.23,1.),vec3(.56,.97,1.),1.-smoothstep(.23,.81,d));
     gl_FragColor=vec4(col,a*.83);`:`
     float a=texture2D(glow,st).a;
     gl_FragColor=vec4(.32,.82,1.,a*.84);`}
    }`
  })
  const batch=new T.InstancedMesh(plane,material,count)
  batch.frustumCulled=false;batch.count=0;batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
  stage.add(batch)
  return batch
 }
 const motes=Array.from({length:390},()=>[38*rand()-19,rand()*9,38*rand()-19,.04+rand()*.14])
 const embers=sprites(motes.length+lamps.length*2,false),wisps=sprites(lamps.length,true)
 const mat=new T.Matrix4()
 function sprite(batch,x,y,z,w,h=w){
  mat.makeScale(w,h,1).setPosition(x,y,z)
  batch.setMatrixAt(batch.count++,mat)
 }
 const burns=[],plumes=sprites(32*15,true),flashes=sprites(32*2,false)
 function burn(pos,t=0){
  burns.push({pos:pos.clone(),age:t})
 }
 const ward=new T.Mesh(new T.SphereGeometry(1,56,32),new T.ShaderMaterial({
  ...additive,uniforms:{time:clock},
  vertexShader:`
   varying vec3 n,p;
   void main(){
    vec4 eye=modelViewMatrix*vec4(position,1.);
    n=normalMatrix*normal;p=eye.xyz;
    gl_Position=projectionMatrix*eye;
   }`,
  fragmentShader:`
   uniform float time;
   varying vec3 n,p;
   void main(){
    float edge=pow(max(0.,1.-abs(dot(normalize(n),normalize(p)))),2.);
    gl_FragColor=vec4(.45,1.,.94,.065+edge*(.87+.08*sin(time*5.)));
   }`
 }))
 const crest=disc(flower,2.55,.02,.89),hoops=[]
 const hoopShape=new T.TorusGeometry(1,.007,5,96)
 for(let j=0;j<3;j++)hoops.push(mesh(hoopShape,{...additive,color:j===2?0xffe4aa:0x78ffff,opacity:.75}))
 const shell=new T.Group()
 shell.add(ward,...hoops)
 stage.add(shell)
 let age=0
 function shield(pos,t=0){
  age=t;shell.visible=crest.visible=true
  shell.position.copy(pos);shell.position.y+=1
  crest.position.copy(pos);crest.position.y+=.018
 }
 function deflect(){
  burns.push({pos:shell.position.clone(),age:0,warded:true})
 }
 function clearFX(){
  burns.length=plumes.count=flashes.count=0
  shell.visible=crest.visible=false
 }
 function tick(dt){
  const t=clock.value+=dt
  seal.rotation.z=.038*t;seal.material.opacity=.56+.09*Math.sin(t*2)
  wisps.count=embers.count=plumes.count=flashes.count=0
  lamps.forEach(({x,y,z},i)=>{
   const u=t*2+i*4,v=y+1.49+.13*Math.sin(u)
   sprite(embers,x,y,z,3.75)
   sprite(embers,x,v,z,2+.32*Math.sin(u*3))
   sprite(wisps,x,v,z,1.12,1.52+.19*Math.cos(u*2))
  })
  motes.forEach(([x,y,z,r],i)=>{
   const h=(y+t*(.23+r))%9
   const size=r*(1+.5*Math.sin(i+2*t))*Math.min(h,9-h,1)
   sprite(embers,x+.67*Math.sin(t*.6+i),h,z+.76*Math.cos(t*.4+i),size)
  })
  for(let i=burns.length-1;i>=0;i--){
   const fx=burns[i],u=fx.age+=dt
   if(u>=1.6){burns.splice(i,1);continue}
   if(plumes.count>=plumes.instanceMatrix.count)continue
   const {x,y,z}=fx.pos,k=Math.min(1,.18+u*4,(1.6-u)*2.25)
   if(fx.warded){
    // Split around the outside of the shield, then dissipate outwards.
    const r=1.12+u*.92
    for(let j=0;j<15;j++){
     const a=j/14*Math.PI+.29+u*.32
     sprite(plumes,x+r*Math.cos(a),y-.52+.72*u+.48*Math.sin(j*4),z-r*Math.sin(a),.55*k,1.35*k)
    }
    continue
   }
   sprite(flashes,x,y+.8,z,3*k,4.5*k)
   sprite(flashes,x,y+.16,z,2.85*k,k)
   for(let j=0;j<15;j++){
    const a=j*2.4+u*1.5,r=.32+.14*Math.sin(j+u*6)
    const rise=(u*1.14+j*.342)%1
    const h=(1.3+.58*Math.cos(j*4+u*8))*k
    sprite(plumes,x+r*Math.cos(a),y+h*.4+rise*rise*1.76+Math.max(0,u-1)*1.6,z+r*Math.sin(a),(.7+.26*rise)*k,h)
   }
  }
  for(const batch of [embers,wisps,plumes,flashes])batch.instanceMatrix.needsUpdate=true
  if(shell.visible){
   age+=dt
   const k=Math.min(1,.1+age*3.5)+.014*Math.sin(age*5)
   shell.scale.set(.99*k,1.31*k,.99*k)
   crest.rotation.z=-age*.53
   hoops.forEach((o,i)=>o.rotation.set(.62+i*.89,age*.92+i*pi/3,0,'YXZ'))
  }
 }
 clearFX();tick(0)
 return {stage,tick,burn,shield,deflect,clearFX}
}

// Episode 5. The body and both echoes are normal combat targets. Only
// the first target owns the shared boss HUD and decides the outcome.
const blueBattle={pool:[],shots:[],bursts:[],time:0,won:false}
function blueMax(stat){
 return stat==='hp'?guardRules.rifleHP*48:guardRules.rifleMP*12
}
const blueSpells={
 throw:{name:'狐火',wind:.74,hold:.24,damage:48},
 breath:{name:'蒼炎の息',wind:.96,hold:.89,damage:64,radius:6.6,angleWidth:.56},
 ring:{name:'蒼炎陣',wind:1.34,hold:.74,damage:84,radius:5.4},
 summon:{name:'分身',wind:.83,hold:.32}
}
// A single draw call for the cores, curling tongues, embers and trails.
// Centres live in world space so the camera can turn and zoom mid-cast.
function makeBlueFire(){
 const geo=new T.InstancedBufferGeometry(),quad=new T.PlaneGeometry()
 geo.index=quad.index
 geo.setAttribute('position',quad.attributes.position)
 const buffer=name=>{
  const a=new T.InstancedBufferAttribute(new Float32Array(512*4),4)
  a.setUsage(T.DynamicDrawUsage);geo.setAttribute(name,a)
  return a
 }
 const centers=buffer('source'),sizes=buffer('shape')
 const uniforms={time:{value:0}}
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms,
  vertexShader:`
   attribute vec4 source,shape;
   varying vec2 coord;
   varying vec3 params;
   void main(){
    coord=position.xy*2.;
    vec4 center=modelViewMatrix*vec4(source.xyz,1.);
    params=vec3(shape.z,shape.w*smoothstep(.24,1.08,-center.z),source.w);
    center.xy+=position.xy*shape.xy;
    gl_Position=projectionMatrix*center;
   }`,
  fragmentShader:`
   uniform float time;
   varying vec2 coord;
   varying vec3 params;
   void main(){
    vec2 q=coord;
    float phase=params.z-time*10.;
    float r=length(q);
    float heat=1.-r;
    if(params.x<.5){
     float h=q.y*.5+.5;
     q.x+=h*(.23*sin(phase+8.*h)+.085*sin(phase*1.62+19.*h));
     q.y+=.23;
     r=length(q*vec2(1.+h*h*2.25,1.31-.54*h));
     heat=1.-r+.082*sin(phase+10.*q.y+q.x*8.);
    }
    float core=smoothstep(.29,.86,heat);
    vec3 col=mix(vec3(.025,.035,1.),vec3(.012,.52,1.),smoothstep(.03,.47,heat));
    col=mix(col,vec3(.83,1.,1.),core);
    float a=smoothstep(.01,.35,heat);
    if(params.x>1.5){a=pow(max(0.,1.-r),2.2);col=vec3(.018,.24,1.);}
    gl_FragColor=vec4(col,a*params.y);
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.Mesh(geo,mat)
 mesh.frustumCulled=false;mesh.renderOrder=4
 geo.instanceCount=0
 function draw(x,y,z,w,h,alpha,kind=0,phase=0){
  if(geo.instanceCount>=centers.count||alpha<=0||w<=0||h<=0)return
  const i=geo.instanceCount++
  centers.setXYZW(i,x,y,z,phase);sizes.setXYZW(i,w,h,kind,alpha)
 }
 return {mesh,draw,begin(){geo.instanceCount=0},end(){
  centers.needsUpdate=sizes.needsUpdate=true;uniforms.time.value=blueBattle.time
 }}
}
// The floor projection uses the same angle, radius and fixed heading
// as the attack. The inner band reaches its border on the release frame.
function makeBlueSeal(){
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{
  arc:{value:0},progress:{value:0},flash:{value:0}
 },vertexShader:`
  varying vec2 q;
  void main(){
   q=vec2(position.x,-position.y);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(q.x,0.,q.y,1.);
  }`,
 fragmentShader:`
  varying vec2 q;
  uniform float arc,progress,flash;
  float line(float d,float w){return 1.-smoothstep(w,w+.009,abs(d));}
  void main(){
   float r=length(q),a=atan(q.x,q.y+.0001);
   float edge=0.,tick=0.;
   if(arc<0.){
    r=q.y*.5+.5;
    edge=line(abs(q.x)-.94,.046);
    tick=line(fract(9.*r-progress*2.+.24*abs(q.x))-.5,.077);
   }else{
    if(r>1.||abs(a)>arc)discard;
    edge=max(line(r-.987,.011),.65*line(r-.918,.004));
    if(arc<3.)edge=max(edge,line((arc-abs(a))*r,.009));
    float tooth=abs(fract(a*10.185916+.5)-.5);
    tick=step(.86,r)*step(r,.97)*line(tooth,.041);
    tick+=line(abs(r-.81)+abs(fract(a*2.54648+.5)-.5)*.47-.047,.004);
   }
   float front=line(r-progress,.013);
   float k=clamp(edge+.72*tick+front,0.,1.);
   vec3 base=mix(vec3(.012,.04,.87),vec3(.019,.55,1.),progress*.6+flash*.4);
   gl_FragColor=vec4(mix(base,vec3(.55,.97,1.),k),min(1.,.2+.18*progress+.68*k+.17*flash));
   #include <colorspace_fragment>
  }`
 })
 const seal=new T.Mesh(new T.PlaneGeometry(2,2),mat)
 seal.renderOrder=2;seal.visible=false
 return seal
}
function bluePulse(pos,size=1){
 blueBattle.bursts.push({pos:pos.clone(),age:0,size})
}
function drawBlueBursts(dt){
 const {draw}=blueBattle.fire
 for(let i=blueBattle.bursts.length-1;i>=0;i--){
  const fx=blueBattle.bursts[i],u=(fx.age+=dt)/.52,{size:s,pos:q}=fx
  if(u>=1){blueBattle.bursts.splice(i,1);continue}
  draw(q.x,q.y,q.z,4*s,4*s,.83*(1-u),2)
  for(let j=0;j<17;j++){
   const a=j*2.4,r=s*(.12+.78*(1-(1-u)**3))*(.6+.12*(j%5))
   const w=s*(j%3?.18:.53)*(1-u)
   draw(q.x+Math.sin(a)*r,q.y+s*u*(.3+j%6*.31-.6*u),q.z+Math.cos(a)*r,w,2*w,1-u*u,0,a)
  }
 }
}
function makeBlueFighter(index){
 const g=createSoldier(5200+index,copySoldier(soldierTemplates.rifle))
 g.boss=!index;g.cutKind='sawa';g.team={id:0}
 g.model.visible=false
 g.fox=makeSawaFox(false)
 if(index){
  // Tint copies without modifying a shared skin on the original rig.
  const tint=m=>{
   const copy=m.clone()
   copy.color?.lerp(new T.Color(0x3b9aee),.41)
   copy.emissive?.setHex(0x09225e)
   return copy
  }
  g.fox.traverse(o=>{
   if(o.isMesh)o.material=Array.isArray(o.material)?o.material.map(tint):tint(o.material)
  })
  g.root.scale.setScalar(.93)
 }
 g.root.add(g.fox)
 g.hearts=makeGuardCharm(g.root)
 g.seal=makeBlueSeal()
 g.motion={
  reset(){
   g.stagger=0;g.hearts.hide();g.seal.visible=false
   updateSawaFox(g.fox,0,'idle',0)
  },
  impact(){g.stagger=.17}
 }
 return g
}
function placeBlueFighter(index,pos,delay){
 const g=blueBattle.pool[index]??=makeBlueFighter(index)
 g.fresh(pos,Math.atan2(p.x-pos.x,p.z-pos.z))
 g.recognized=true;g.stateTo('chase')
 if(g.boss){g.hp=blueMax('hp');g.mp=blueMax('mp')}
 Object.assign(g,{spell:null,wait:delay,lifetime:11,lastSpell:'',nextSummon:5.3,firstSummon:true,fallen:false})
 scene.add(g.root,g.seal)
 scene.remove(g.trace,g.flashMesh)
 guards.push(g)
 return g
}
function removeBlueFighter(g){
 scene.remove(g.root,g.trace,g.flashMesh,g.seal)
 const i=guards.indexOf(g)
 if(i>=0)guards.splice(i,1)
 g.hp=0;g.spell=null;g.seal.visible=false
}
function clearBlueBoss(){
 const b=blueBattle
 for(const g of b.pool)removeBlueFighter(g)
 if(b.fire)scene.remove(b.fire.mesh)
 b.shots.length=b.bursts.length=0
 if(b.hud){
  const {title,note,oldTitle,oldNote}=b.hud
  title.textContent=oldTitle;note.textContent=oldNote
  document.body.classList.remove('leaderFight')
  b.hud=null
 }
 b.leader=null
}
function resetBlueBoss(){
 const b=blueBattle
 if(b.leader)clearBlueBoss()
 for(const g of [...fifthFight.enemies,fifthFight.ally])if(g)scene.remove(g.root,g.trace,g.flashMesh)
 guards.length=0
 Object.assign(commandNet,{mode:'attack',heroKnown:true,time:0,reportUntil:0,waves:[],incoming:[],losses:[],searchers:[],deployed:0,replacements:0,waveCount:0})
 commandNet.last.copy(p)
 b.fire??=makeBlueFire()
 b.fire.begin();b.fire.end();scene.add(b.fire.mesh)
 b.time=0;b.won=false
 b.leader=placeBlueFighter(0,new V(0,0,-6),.65)
 const hud=byId('leaderHud'),title=hud.querySelector('strong'),note=hud.querySelector('small')
 b.hud={title,note,oldTitle:title.textContent,oldNote:note.textContent,rows:hud.querySelectorAll('label')}
 title.textContent='妖狐　／　澤村'
 document.body.classList.add('leaderFight')
 blueBars()
}
function blueBars(){
 const {leader:g,hud}=blueBattle
 const spell=g.spell
 let state='異空間'
 if(!g.hp)state='撃破'
 else if(g.charm>0)state='魅了 '+g.charm.toFixed(1)+'秒'
 else if(spell){
  const t=spell.wind-spell.age
  state=spell.name+(t>0?' '+(Math.ceil(10*t)/10).toFixed(1)+'秒':'')
 }else if(guards.length>1)state='分身　×'+(guards.length-1)
 if(hud.note.textContent!==state)hud.note.textContent=state
 for(const [i,key] of ['hp','mp'].entries()){
  const row=hud.rows[i],v=g[key],max=blueMax(key),output=row.querySelector('output')
  const label=v+' / '+max
  if(output.textContent!==label){
   row.querySelector('i').style.width=100*v/max+'%'
   output.textContent=label
  }
 }
}
function blueHit(s,damage){
 if(life.down)return
 const point=aimPoint(s,.91)
 bluePulse(point,.66);showHit(s,point)
 if(s===actor)damageHero(damage)
 else damageClone(s,damage)
}
function blueOrb(x,y,z,size){
 const {draw}=blueBattle.fire,t=blueBattle.time
 draw(x,y,z,size*3.8,size*3.8,.94,2)
 for(let i=0;i<5;i++){
  const a=i*1.257+t*5,r=.36*size
  draw(x+r*Math.cos(a),y+.3*size,z+r*Math.sin(a),size*.66,size*(1.27+.41*Math.sin(a*3)),.83,0,i*3.6)
 }
 draw(x,y,z,size,size,1,1)
}
function advanceBlueShots(dt,targets){
 const {shots,fire}=blueBattle
 for(let i=shots.length-1;i>=0;i--){
  const shot=shots[i],{pos:q,x,z,size}=shot
  // Test the entire segment, choosing the first body along its path.
  let nearest=dt*shot.speed,victim=null
  for(const s of targets){
   if(s!==actor&&!s.live||s===actor&&footY>q.y+size*.5)continue
   const at=subjectPos(s),dx=at.x-q.x,dz=at.z-q.z
   const along=dx*x+dz*z,side=dx*z-dz*x
   const h2=(.34+size*.5)**2-side*side
   if(h2<0)continue
   const h=Math.sqrt(h2)
   if(along+h<0||along-h>nearest)continue
   nearest=Math.max(0,along-h);victim=s
  }
  q.x+=x*nearest;q.z+=z*nearest;shot.travel+=nearest
  if(victim||Math.max(Math.abs(q.x),Math.abs(q.z))>=17.5){
   if(victim)blueHit(victim,shot.damage)
   else bluePulse(q,.79)
   shots.splice(i,1)
   continue
  }
  for(let j=14;j>0;j--){
   const u=j/15,d=u*2
   if(d>shot.travel)continue
   const w=size*(1-u),y=q.y+.14*u+.08*Math.sin(blueBattle.time*24+j)
   fire.draw(q.x-x*d,y,q.z-z*d,w,1.4*w,.86-u*.6,0,j)
  }
  blueOrb(q.x,q.y,q.z,size)
 }
}
function summonBlueEchoes(g){
 const a=g.root.rotation.y
 for(const i of [1,2]){
  for(let j=0;j<12;j++){
   const angle=a+(i===1?1:-1)*(1.19+j*.52)
   const q=g.pos.clone().add(new V(Math.sin(angle)*4,0,Math.cos(angle)*4))
   if(!passable(q,q)||guards.some(o=>o.pos.distanceTo(q)<2)||q.distanceTo(p)<1.3)continue
   placeBlueFighter(i,q,i*.62)
   bluePulse(q.clone().setY(.4),1.45)
   break
  }
 }
 g.nextSummon=blueBattle.time+15
 g.firstSummon=false
}
function castBlueSpell(g,target,kind){
 const angle=g.root.rotation.y,dx=Math.sin(angle),dz=Math.cos(angle)
 const s=g.spell={...blueSpells[kind],kind,angle,dx,dz,age:0,hit:new Set()}
 if(!g.boss)s.damage=26
 const seal=g.seal
 seal.rotation.y=angle;seal.position.copy(g.pos).setY(.052)
 seal.visible=kind!=='summon'
 if(kind==='throw'){
  const length=Math.min(50,(17.5-Math.sign(dx)*g.pos.x)/(Math.abs(dx)||1e-6),
   (17.5-Math.sign(dz)*g.pos.z)/(Math.abs(dz)||1e-6))
  seal.position.x+=dx*length/2;seal.position.z+=dz*length/2
  seal.scale.set(g.boss?.69:.57,1,length/2)
 }else if(s.radius)seal.scale.set(s.radius,1,s.radius)
 seal.material.uniforms.arc.value=kind==='throw'?-1:s.angleWidth??Math.PI
 g.focus=target;g.stateTo('fight')
 playWeapon('swish',g.pos)
}
function releaseBlueSpell(g,s){
 const q=g.pos
 if(s.kind==='throw'){
  const pos=new V(q.x+s.dx*.52,1.06,q.z+s.dz*.52)
  blueBattle.shots.push({pos,x:s.dx,z:s.dz,damage:s.damage,size:g.boss?.72:.48,speed:g.boss?12.8:10.6,travel:0})
  playWeapon('launch',pos)
 }else if(s.kind==='summon'){
  summonBlueEchoes(g);playCue('vanish')
 }else playWeapon(s.kind==='ring'?'blast':'launch',q)
}
function blueArea(g,s,t,targets){
 const {draw}=blueBattle.fire,q=g.pos,ring=s.kind==='ring'
 const progress=clamp(t/(ring?.42:.28),0,1)
 const radius=s.radius*progress,fade=clamp((s.hold-t)/.23,0,1)
 if(ring){
  for(let i=0;i<70;i++){
   const a=i*2.39996+t*.32,r=radius*(1-.044*(i%5))
   const h=(1.73+.62*Math.sin(i*4+t*18))*fade
   draw(q.x+r*Math.sin(a),h*.39,q.z+r*Math.cos(a),.82,h,.89*fade,0,i)
   const y=.72+((t*1.7+i*.27)%1)*1.6
   draw(q.x+r*Math.sin(a),y,q.z+r*Math.cos(a),.066,.24,fade,1)
  }
 }else{
  for(let i=0;i<68;i++){
   const u=(t*2.73+i*.618)%1
   if(u>progress)continue
   const a=s.angle+s.angleWidth*Math.sin(i*7.25+t*3.8)
   const r=.36+(s.radius-.36)*u,w=(.44+.91*u)*fade
   const y=1.5-.86*u+.37*u*Math.sin(i*4+t*24)
   const x=q.x+Math.sin(a)*r,z=q.z+Math.cos(a)*r
   draw(x,y,z,w,1.8*w,.81*fade,0,i*1.6)
   draw(x,y+u,z,.07,.19,fade,1)
  }
 }
 // A wave passes each target only once, even if it is jumped over.
 for(const subject of targets){
  if(s.hit.has(subject)||subject!==actor&&!subject.live)continue
  const at=subjectPos(subject),x=at.x-q.x,z=at.z-q.z,r=Math.hypot(x,z)
  if(r>radius)continue
  if(ring){
   if(t>.47||r<radius-1)continue
   s.hit.add(subject)
   if(subject===actor&&footY>1.02)continue
  }else{
   if(t>s.hold-.13||x*s.dx+z*s.dz<r*Math.cos(s.angleWidth))continue
   if(subject===actor&&footY>1.45)continue
   s.hit.add(subject)
  }
  blueHit(subject,s.damage)
 }
}
function tickBlueSpell(g,dt,targets){
 const s=g.spell,q=g.pos,seal=g.seal
 // Incoming attacks may change a soldier's focus. Keep the promised
 // heading even when a decoy hits from behind or disappears mid-cast.
 g.root.rotation.y=s.angle
 s.age+=dt
 const t=s.age-s.wind,u=Math.min(1,s.age/s.wind)
 if(t>=0&&!s.released){
  s.released=true;releaseBlueSpell(g,s)
 }
 seal.material.uniforms.progress.value=t<0?u:clamp(t/.42,0,1)
 seal.material.uniforms.flash.value=t<0?0:1
 if(t<0){
  if(s.kind==='throw'||s.kind==='breath'){
   const side=s.kind==='throw'?-.25:0
   blueOrb(q.x+s.dx*.63+s.dz*side,1.45,q.z+s.dz*.63-s.dx*side,.19+.45*u)
  }else for(const j of [-1,1]){
   blueOrb(q.x+.8*s.dz*j,1.72,q.z-.8*s.dx*j,.21+.35*u)
  }
 }else if(s.radius){
  blueArea(g,s,t,targets)
  seal.visible=t<s.hold-.21
 }else seal.visible=false
 if(t>=s.hold){
  g.lastSpell=s.kind;g.spell=null;seal.visible=false
  g.wait=g.boss?(g.hp<blueMax('hp')*.5?.77:1.02):1.88
 }
}
function tickBlueFighter(g,dt,targets){
 const b=blueBattle
 g.previous.copy(g.pos);g.stagger=Math.max(0,g.stagger-dt)
 if(!g.boss&&(!g.hp||(g.lifetime-=dt)<=0)){
  bluePulse(g.pos.clone().setY(.86),1.2)
  removeBlueFighter(g);return
 }
 if(!g.hp||g.charm>0){
  g.seal.visible=false;g.spell=null
  if(!g.hp){
   g.hearts.hide();g.deadTime+=dt
   updateSawaFox(g.fox,dt,'down',0)
   return
  }
  g.charm=Math.max(0,g.charm-dt)
  if(g.charm){
   g.hearts.update(new V(0,1.72,.19),b.time,1)
   updateSawaFox(g.fox,dt,'charm',0)
   return
  }
  g.hearts.hide();g.mp=g.boss?blueMax('mp'):guardRules.rifleMP
  g.stateTo('chase');g.wait=.48
 }
 if(!g.spell){
  const target=g.subject=g.choose(g.sight())||actor
  const at=subjectPos(target),d=g.pos.distanceTo(at)
  g.wait-=dt
  if(g.wait>0){
   g.stateTo('chase')
   if(d>(g.boss?3.5:8))g.move(at,Math.min(d-.94,guardRules.chase*dt))
   else if(d<1.25)g.move(at,guardRules.back*dt,true)
  }
  const facing=Math.atan2(at.x-g.pos.x,at.z-g.pos.z)
  fifthTurn(g.root,facing,dt)
  if(g.wait<=0&&Math.cos(g.root.rotation.y-facing)>.998){
   g.root.rotation.y=facing
   const summon=g.boss&&guards.length===1&&(b.time>=g.nextSummon||g.firstSummon&&g.hp<=blueMax('hp')*.7)
   const kind=summon?'summon':!g.boss?'throw':d<5.2&&g.lastSpell!=='ring'?'ring':d<=blueSpells.breath.radius?'breath':'throw'
   castBlueSpell(g,target,kind)
  }
 }
 if(g.spell)tickBlueSpell(g,dt,targets)
 const speed=g.pos.distanceTo(g.previous)/(dt||1)
 const pose=g.spell?.kind||(g.stagger?'hit':speed>.01?'run':'idle')
 updateSawaFox(g.fox,dt,pose,speed)
}
function tickBlueBoss(dt){
 const b=blueBattle,g=b.leader
 if(life.down||!g||b.won)return
 b.time+=dt;commandNet.time+=dt;commandNet.last.copy(p)
 b.fire.begin()
 const targets=[actor,...squad.filter(s=>s.live)]
 if(!g.hp){
  if(!g.fallen){
   g.fallen=true;playCue('down');bluePulse(g.pos.clone().setY(.89),1.43)
   b.shots.length=0
   for(const echo of guards.slice(1))removeBlueFighter(echo)
  }
  tickBlueFighter(g,dt,targets)
 }else{
  for(const fighter of guards.slice()){
   tickBlueFighter(fighter,dt,targets)
   if(life.down)break
  }
  if(!life.down)advanceBlueShots(dt,targets)
 }
 drawBlueBursts(dt);b.fire.end();blueBars()
 if(!g.hp&&g.deadTime>=1.22){
  b.won=true
  onBlueVictory()
 }
}

// The old "won" checkpoint was the end of the squad battle.
const blueTitles={resolved:'第五話　地下隔離区画・二人の約束',won:'第五話　セクター１からの通信',reveal:'第五話　セクター１からの通信',duel:'第五話　澤村との決戦',verdict:'第五話　最後の花封じ',return:'第五話　地下隔離区画への帰還'}
const blueStory={mode:'',world:null,guards:[],realm:false}
function setBlueRealm(on){
 const b=blueStory,world=b.world
 b.realm=on
 const here=on?world.stage:fifth.room.stage,away=on?fifth.room.stage:world.stage
 scene.remove(away);scene.add(here)
 scene.background=here.background;scene.fog=here.fog
}
function blueFilmReset(){
 const b=blueStory
 clearStoryEffects();resetMotion()
 keys={};queued=false
 actor.visible=shadow.visible=true
 for(const m of materials)m.opacity=1
 for(const g of [...fifthFight.enemies,fifthFight.ally])scene.remove(g.root,g.trace,g.flashMesh)
 guards.length=0
 document.body.classList.add('wardFilm')
 byId('amonovKey').hidden=true
 b.world.clearFX()
 b.amon.root.visible=true;b.amon.motion.reset()
 putSiege(b.amon.root,-1.59,-6.61,2.75);b.amon.state='patrol'
 putSiege(actor,.57,-5.77,-3.02)
 putSiege(fifth.doc,0,-10.4,0)
 putSiege(b.male,0,-10.4,.12)
 b.male.visible=fifth.doc.visible=false
 for(const g of b.guards){
  g.state='patrol';g.hp=100;g.deadTime=0;g.motion.reset();g.root.visible=false
 }
 b.cast.visible=true
 b.veil.style.opacity='0';b.cross=b.radio=b.shieldHit=false
 last=performance.now()
}
async function beginBlueChapter(resume){
 const b=blueStory
 const part=resume==='won'?'reveal':resume==='resolved'?'return':resume
 saveFifth(part)
 await stageLoad(blueTitles[part],async()=>{
  await loadSawaFox()
  if(!b.world){
   b.world=buildBlueWorld()
   b.cast=new T.Group()
   b.male=makeSawaFox();b.cast.add(b.male)
   b.amon=wardGuard(0,0,b.cast,soldierTemplates.baton);b.amon.kind='baton'
   b.guards=Array.from({length:4},()=>wardGuard(0,0,b.cast))
   b.veil=document.createElement('div')
   b.veil.style.cssText='position:fixed;inset:0;background:radial-gradient(ellipse,#efffff,#68c5ff);pointer-events:none;opacity:0'
  }
  scene.add(b.cast);b.cast.add(fifth.doc)
  blueFilmReset()
 })
 if(part==='return')return backFromBlueRealm()
 if(part==='duel')return startBlueFight()
 if(part==='verdict')return onBlueVictory()
 setBlueRealm(false)
 wardLook(surgeonLook)
 b.mode='reveal'
 startEncounter(b,blueReveal,startBlueFight)
}
function startBlueFight(){
 const b=blueStory
 b.mode='';b.cast.visible=false;fifth.doc.visible=false
 b.veil.remove();b.world.clearFX()
 if(overScreen.open)overScreen.close()
 clearStoryEffects();clearBlueBoss()
 setBlueRealm(true)
 fifthFight.boss=true
 document.querySelector('aside').firstChild.nodeValue='35 × 35 m '
 resetLife();resetCitizens();resetMotion();cooldown.fill(0);updateBar()
 keys={};following=true;autoAttack=scattering=false
 document.body.classList.remove('wardFilm')
 document.querySelector('header div').innerHTML='<small>EPISODE 05　 /　 異空間</small><br>澤村を倒せ'
 overScreen.querySelector('small').textContent='澤村との決戦から再開'
 byId('radar').setAttribute('aria-expanded','false')
 wardLook({head:'fox',outfit:'sakura'})
 putSiege(actor,0,6,Math.PI);shadow.visible=true
 for(const m of materials)m.opacity=1
 yaw=0;pitch=.11;dist=3.6;goal=zoom=1
 resetBlueBoss();saveFifth('duel')
 last=start=performance.now();count=0
}
function onBlueVictory(){
 const b=blueStory
 saveFifth('verdict')
 clearBlueBoss();fifthFight.boss=false
 setBlueRealm(true);blueFilmReset()
 wardLook({head:'fox',outfit:'sakura'})
 b.mode='verdict';b.male.visible=true;b.amon.root.visible=false
 startEncounter(b,blueAfter,startBlueSeal)
}
function startBlueSeal(){
 const b=blueStory
 b.mode='seal';b.veil.remove()
 document.body.classList.remove('wardFilm')
 cut.active=true;cut.t=0;cut.k=4
 cut.target=null;cut.strike={hit:true}
 cut.enemyShade.visible=true
 for(const o of cut.enemy.children)o.visible=o.name==='sawa'
 for(const s of cut.cast){
  s.head=active.head;s.outfit=active.outfit;dress(s)
 }
 cut.mark.firstElementChild.textContent='妖狐奥義'
 cut.mark.lastChild.textContent='花封じ'
 spellAudio(true);document.body.classList.add('inCut')
 showSpecial(0)
}
function completeBlueSeal(skipped){
 if(skipped)for(const [,name] of specialCues)clipsFX[name].pause()
 cut.active=false;cut.enemy.visible=false
 document.body.classList.remove('inCut')
 backFromBlueRealm()
}
function backFromBlueRealm(){
 const b=blueStory
 blueFilmReset();setBlueRealm(false)
 fifth.room.shutter.position.y=3.4;fifth.room.setLock(false)
 wardLook(risaLook);saveCollection(risaLook)
 b.mode='return';saveFifth('return')
 startEncounter(b,blueReturn,departFifth)
}
function leaveBlueChapter(){
 const b=blueStory
 if(!b.world)return
 clearBlueBoss();b.mode='';b.realm=false;fifthFight.boss=false
 scene.remove(b.world.stage,b.cast);fifth.room.stage.add(fifth.doc)
 fifth.doc.visible=false;b.veil.remove();b.world.clearFX()
 document.body.classList.remove('wardFilm')
}
function blueCue(){
 const b=blueStory
 b.cue=talkLines[talkIndex][2];b.t=0;b.triggered=false
 b.hold=({arrival:3.6,aim:.57,turn:.85,realm:1.15,fire:3.45,reveal:1.36,change:.96,lunge:.93,return:1,hesitate:1.4,silence:1.6})[b.cue]||0
 b.veil.style.opacity='0'
 conversation.prepend(b.veil)
 switch(b.cue){
 case 'arrival':
  hearingSound('shutter')
  fifth.room.setLock(false);break
 case 'aim':
  hearingSound('latch');for(const g of b.guards)g.state='fight';break
 case 'radio':if(!b.radio){hearingSound('phone');b.radio=true}break
 case 'turn':hearingSound('latch');b.cross=true;break
 case 'realm':playCue('vanish');break
 case 'fire':playCue('bloom0');break
 case 'reveal':playCue('pon');break
 case 'change':transformFX('head',null,false);transformFX('outfit');break
 case 'lunge':playCue('swish');break
 case 'return':playCue('vanish');break
 }
}
function blueEntrance(dt){
 const b=blueStory,t=b.t
 const doc=fifth.doc,q=doc.position
 fifth.room.shutter.position.y=3.4*sweep(t,0,1.16)
 if(t<.69)return
 const before=doc.visible?q.z:-18.9
 const z=Math.min(-10.4,-18.9+(t-.69)*3.1)
 putSiege(doc,0,z,.12)
 const d=Math.abs(z-before)
 const stride=fifth.stride
 fifth.stride=(stride+d/2.4)%1
 if((stride<.5)!==(fifth.stride<.5))playCue('step'+(stride<.5?0:1))
 fifth.run.time=fifth.stride*fifth.run.getClip().duration
 fifth.run.setEffectiveWeight(d>0?1:0);fifth.walk.setEffectiveWeight(0)
 fifth.idle.setEffectiveWeight(d>0?0:1);fifth.anim.update(dt)
 for(const [i,g] of b.guards.entries()){
  const side=i%2?1:-1,first=i<2
  const u=clamp((t-(first?.71:1.1))/(first?2.65:2.42),0,1)
  const x=side*(1.03+(first?2.45:1.41)*sweep(u,.14,.91)),z=-18.56+u*(first?10.24:7.68)
  const dx=g.root.visible?x-g.pos.x:0,dz=g.root.visible?z-g.pos.z:0
  if(!u)continue
  putSiege(g.root,x,z,Math.atan2(dx,dz))
  g.state='chase';g.motion.tick(dt,dx,dz)
 }
}
function blueFireFilm(dt){
 const b=blueStory,t=b.t
 if(!b.triggered&&t>.45){
  b.triggered=true;b.world.shield(b.amon.pos);playCue('grip')
 }
 if(t>.67&&!b.shieldHit){
  b.shieldHit=true;b.world.deflect();playCue('blast')
 }
 for(const [i,g] of b.guards.entries()){
  const age=t-[.04,1.14,.39,1.65][i]
  if(age<0||g.state==='down')continue
  b.world.burn(g.pos);g.hp=0;g.state='down'
  g.motion.impact();g.deadTime=0;playCue('blast')
 }
}
function blueMorph(dt){
 const b=blueStory,t=b.t
 if(!b.triggered){
  b.triggered=true
  const proxy={live:true,sk:{bones:Object.values(b.male.sawa.bones)}}
  // Use the same transformation mist on a different skeleton.
  for(let i=0;i<3;i++)transformFX('outfit',proxy,false,[0x2154cc,0x83f5ff,0x496df7,0xcaefff],performance.now()+i*145)
 }
 b.veil.style.opacity=.59*Math.exp(-(((t-.37)/.17)**2))
 if(t>=.37){fifth.doc.visible=false;b.male.visible=true}
}
function blueView(){
 const b=blueStory,t=b.t,push=sweep(t,0,5)
 const shot=(x,y,z,a,h,d,fov)=>storyView(new V(x,y,z),new V(a,h,d),fov)
 switch(b.cue){
 case 'soldier':case 'hesitate':return shot( .17,1.55,-7.03+push*.12,-1.59,1.34,-6.61,38)
 case 'aside':return shot(-1.25,1.56,-8.48,-1.59,1.31,-6.61,39)
 case 'admit':case 'silence':case 'question':return shot(-.77,1.55,-6.97+push*.13,.57,1.31,-5.77,38)
 case 'hurry':case 'distance':case 'promise':return shot(.46,1.62,-9.57+push*.36,-.5,1.05,-6.18,42)
 case 'arrival':return shot(-1.5,2.13,-9.2+4.8*sweep(t,.88,3.6),0,.85,fifth.doc.visible?fifth.doc.position.z:-17.4,48)
 case 'aim':case 'radio':case 'turn':case 'cross':return shot(.6,2.57,-2.91-push*.34,0,.61,-9.9,47)
 case 'realm':case 'fire':case 'return':return shot(2.16,3.25,-1.28,0,.67,-8.66,51)
 case 'gate':case 'amon':case 'shield':return shot(-.63,1.61,-8.51+push*.13,-1.59,1.29,-6.61,39)
 case 'two':return shot(.34,1.6,-9.29,-.47,1.05,-6.12,42)
 case 'change':return shot(-.53,1.54,-8.38,.57,1.06,-5.77,42)
 case 'fox':case 'warn':return shot(-.31,1.51,-7.28+push*.08,.57,1.32,-5.77,39)
 case 'reveal':case 'challenge':return shot(-.58,1.48,-6.93-push*.3,0,.98,-10.4,42)
 case 'profile':return shot(2.2,1.56,-9.05-push*.31,0,1.32,-10.4,37)
 case 'lunge':return shot(3.63,1.72,-7.7,.28,1,-8.01+sweep(t,0,1)*1.36,48)
 case 'last':return shot(-1.29,1.64,-5.85,.28,1.34,-6.22,42)
 case 'spent':return shot(-1.27,1.37,-8.62-push*.2,0,1.22,-10.19,40)
 default:return shot(1.08,1.55,-8.71-push*.1,0,1.36,-10.4,b.cue==='rage'?34:39)
 }
}
function blueFrame(now){
 const b=blueStory,c=b.cue,dt=clamp((now-last)/1000,0,.06)
 last=now
 if(b.mode==='seal')return advanceSpecial(dt)
 const t=b.t+=dt
 if(b.mode==='departure')return fifthDepartureFrame(dt,t)
 if(b.hold&&t>=b.hold){
  b.hold=0
  const button=byId('talkActions').querySelector('button')
  button.disabled=false;button.textContent='次へ　▶';button.focus()
 }
 locomotion(dt,0,0)
 if(b.mode==='return'&&talkIndex>=2){
  const q=b.amon.pos,angle=Math.atan2(q.x-p.x,q.z-p.z)
  fifthTurn(actor,angle,dt)
  fifthTurn(b.amon.root,c==='aside'?2.2:angle+Math.PI,dt)
 }
 if(c==='arrival')blueEntrance(dt)
 else if(fifth.doc.visible){
  fifth.run.setEffectiveWeight(0);fifth.walk.setEffectiveWeight(0)
  fifth.idle.setEffectiveWeight(1);fifth.anim.update(dt)
  fifth.doc.rotation.x=c==='laugh'?-.055+.025*Math.sin(t*23):0
 }
 if(c==='realm'){
  b.veil.style.opacity=Math.exp(-(((t-.43)/.22)**2))
  if(t>.43&&!b.realm)setBlueRealm(true)
 }
 if(c==='fire')blueFireFilm(dt)
 if(c==='return')b.veil.style.opacity=1-sweep(t,0,.91)
 if(c==='reveal')blueMorph(dt)
 if(c==='change'&&t>.32&&!b.triggered){b.triggered=true;wardLook(risaLook)}
 if(c==='lunge') {
  const u=sweep(t,.1,.86)
  b.male.position.set(.44*u,.16*Math.sin(Math.PI*u),-10.4+3.64*u)
 }
 if(b.male.visible)updateSawaFox(b.male,dt,({spent:'spent',rage:'rage',challenge:'throw',lunge:t<.23?'rage':t<.58?'run':'reach',last:'reach'})[c],5.5)
 if(c!=='arrival')for(const [i,g] of b.guards.entries()){
  if(!g.root.visible)continue
  if(g.state==='down'){
   g.deadTime+=dt
   if(g.deadTime>1.7)g.root.visible=false
  }else{
   const target=b.cross&&i>=2?fifth.doc.position:p
   fifthTurn(g.root,Math.atan2(target.x-g.pos.x,target.z-g.pos.z),dt)
  }
  g.motion.tick(dt,0,0)
 }
 b.amon.motion.tick(dt,0,0)
 if(b.realm)b.world.tick(dt)
 tickFX(now);blueView();renderer.render(scene,cam)
}

function departFifth(){
 const b=blueStory
 b.mode='departure';b.t=0
 b.amon.state='chase'
 const card=b.endCard=document.createElement('div')
 card.id='fifthEnd'
 card.style.cssText='position:fixed;inset:0;display:grid;place-items:center;background:#080e18;color:#f7e7cc;opacity:0;pointer-events:none;font:600 clamp(22px,4vh,48px) "Yu Mincho",serif;letter-spacing:.28em'
 card.textContent='第五話　完'
 document.body.append(card)
}
function fifthDepartureFrame(dt,t){
 const b=blueStory,g=b.amon,oldPhase=phase
 const walkOut=(root,x,z,side,time)=>{
  const q=root.position,d=Math.max(0,time)*3.38
  const nx=x+(side*.65-x)*sweep(d,0,8),nz=z-d
  const dx=nx-q.x,dz=nz-q.z
  fifthTurn(root,d?Math.atan2(dx,dz):Math.PI,dt)
  q.set(nx,0,nz)
  if(root===actor){
   const travel=Math.hypot(dx,dz)
   locomotion(dt,travel/(dt||1),travel);footsteps(oldPhase,travel)
   shadow.position.copy(q).setY(.024)
  }else g.motion.tick(dt,dx,dz)
 }
 walkOut(actor,.57,-5.77,1,t-.36)
 walkOut(g.root,-1.59,-6.61,-1,t-.63)
 const follow=Math.max(-13.7,p.z+4.6)
 storyView(new V(1.06,1.87,follow),new V(0,1.09,p.z-.47),43)
 renderer.render(scene,cam)
 b.endCard.style.opacity=sweep(t,4.22,5.15)
 if(t>=6.52){
  b.endCard.remove();b.endCard=null
  finishFifth()
 }
}

// The first eight are the cordon. Two mixed squads cover the other aisles.
const finalPosts=[[0,17.65],[-1.71,17.57],[1.71,17.57],[-1.94,20.13],[1.94,20.13],[-1.67,23.91],[0,24.13],[1.67,23.91],
 [-6,10.6],[-8,10.6],[-10,10.6],[-12,10.6],[6,10.6],[8,10.6],[10,10.6],[12,10.6]]
const finalLines=[
 ['研究所の門番','そこまでだ。二人とも、動くな。','circle'],
 ['アモノフ','……イワン軍曹！？　待ってください、撃たないで！','amon'],
 ['アモノフ','澤村は人間じゃなかった。こいつと同じ、妖狐だったんです。','pair'],
 ['アモノフ','もう澤村はいません。俺たちが戦う理由なんて、もうないでしょう？','amon'],
 ['アモノフ','ただ、このセクターを出たいだけなんです。……頼むから、通してください。','wide'],
 ['イワン','澤村が妖狐だって？　そんなことは、ずっと前から知ってたさ。','ivan'],
 ['妖狐','知ってた……？　じゃあ、どうしてずっと研究所の門番なんか……。','hero'],
 ['イワン','門を通る人間は、出るときも入るときも俺の前を通る。所長だって例外じゃない。','line'],
 ['イワン','俺はセクター１から、澤村を監視するために派遣された。今回の独断専行を上に通報したのも俺だ。','ivan'],
 ['アモノフ','じゃあ、あの捕縛命令は……。','amon'],
 ['イワン','アモノフ。軍の無線を聞いてみろ。共通回線だ。','line'],
 ['軍用無線　／　東部方面司令部','緊急。セクター５５から８０の全域で武装蜂起が発生。繰り返す、セクター５５から８０で――','radio1'],
 ['軍用無線　／　情報部','国家解放戦線が犯行声明を発表。各地の蜂起は自分たちの指揮によるものだと……','radio2'],
 ['軍用無線　／　セクター１２０','こちらセクター１２０！　強制収容所で集団脱走が発生！　外周の封鎖が間に合わない、至急応援を――','radio3'],
 ['軍用無線　／　統合司令部','全軍に告ぐ。先ほど中央アジア連合が、我が東アジア連邦に対し宣戦を布告した。総員、直ちに戦時配置に就け。','radio4'],
 ['アモノフ','宣戦布告……？　母さんのいるセクター９８は、どうなるんだ……。','amon'],
 ['妖狐','……なぜ今になって、私も澤村も生け捕りにしろなんて命令が出たの？','hero'],
 ['イワン','この国の崩壊が近いからだ。内側からは蜂起、外からは戦争。上の連中にも、もう余裕がない。','ivan'],
 ['イワン','誰にでも化けられる妖狐が二人。今さらになって、両方とも手元に置いておきたくなったんだろうよ。','line'],
 ['アモノフ','イワン軍曹……それでも、俺たちを止めるんすか。','pair'],
 ['イワン','ああ。俺の持ち場はこの門だ。……この研究所を出たければ、俺たちを倒していけ。','ivan'],
 ['妖狐','……わかったわ。アモノフ、私の背中をお願い。','hero'],
 ['アモノフ','任せてください。……一緒に出るって、約束したっすから。','amon'],
 ['妖狐','ええ。ここを突破するわ！','pair']
]
async function enterFinalLab(resume=false){
 saveFifth(resume?'ivanFight':'complete')
 await stageLoad('最終話　／　国立研究所 一階',async()=>{
  if(!lab.layout.length)planLab()
  lab.root??=buildLabArt(lab.layout)
  openFifthFight('',true)
  if(!resume){
   fifth.mode='ivan'
   fifthFight.ally.tag.visible=false
   document.body.classList.add('wardFilm')
   for(const g of guards)g.stateTo('patrol')
   putSiege(actor,.52,23.1,Math.PI)
   putSiege(fifthFight.ally.root,-.76,23.55,Math.PI)
  }
 })
 if(!resume)startEncounter(fifth,finalLines,()=>{
  fifth.mode=''
  document.body.classList.remove('wardFilm')
  saveFifth('ivanFight')
  resetFifthFight()
 })
}
function finalLabFrame(dt){
 const t=fifth.age,c=fifth.cue,a=fifthFight.ally
 const u=sweep(t,0,4)
 if(c==='circle'){
  const old=phase,z=p.z,az=a.pos.z
  p.z=23.1-2.55*clamp(t/1.41,0,1)
  a.pos.z=23.55-2.72*clamp(t/1.55,0,1)
  shadow.position.z=p.z
  locomotion(dt,(z-p.z)/(dt||1),z-p.z);footsteps(old,z-p.z)
  a.motion.tick(dt,0,a.pos.z-az)
  if(t>=1.18&&guards[0].state!=='fight'){
   hearingSound('latch')
   for(const g of guards.slice(0,8)){g.stateTo('fight');g.focus=actor}
  }
 }else{locomotion(dt,0,0);a.motion.tick(dt,0,0)}
 for(const g of guards){
  const mark=g===guards[0]?a.pos:p
  g.root.rotation.y=Math.atan2(mark.x-g.pos.x,mark.z-g.pos.z)
  g.motion.tick(dt,0,0)
 }
 const shot=(x,y,z,tx,ty,tz,f)=>storyView(new V(x,y,z),new V(tx,ty,tz),f)
 switch(c){
 case 'circle':shot(.1,4.06,24.66,0,.65,20.56,67);break
 case 'wide':shot(-.18,3.87,16.84,0,.62,20.38,66);break
 case 'ivan':shot(.57,1.62,19.49-u*.14,0,1.33,17.65,40);break
 case 'line':case 'radio3':shot(-.37,1.9,20.09,0,1.2,17.65,55);break
 case 'hero':case 'radio2':shot(-.16,1.57,18.96+u*.08,.52,1.31,20.55,40);break
 case 'amon':case 'radio1':shot(.04,1.59,19.1+u*.1,-.76,1.34,20.83,39);break
 default:shot(-.34,1.74,18.37+u*.09,-.1,1.21,20.67,44)
 }
 renderer.render(scene,cam)
}
function clearFinalLab(){
 saveFifth('ivanClear')
 closeFifthFight();reset(true)
 void enterCrossing('ivanClear')
}

// The civilian rig ends at the elbows. The closed hand and the pistol share
// one pivot at the end of the right sleeve, including when the muzzle drops.
async function makeGateFather(){
 const [model,sidearm]=await Promise.all([
  fatherModel(),
  new GLTFLoader().parseAsync((await modelData('sidearmModel')).buffer,'')
 ])
 const root=new T.Group(),body=model.create(),gun=sidearm.scene
 const shade=shadow.clone()
 shade.position.set(0,.025,0);shade.visible=true
 gun.add(weaponGrip(true));gun.scale.setScalar(.235)
 root.add(body,shade,gun)
 const bone=name=>body.getObjectByName(name)
 const spine=bone('Spine'),head=bone('Head'),arm=bone('ArmR'),elbow=bone('ElbowR')
 const mesh=body.getObjectByProperty('isSkinnedMesh',true)
 const e=mesh.skeleton.bones.indexOf(elbow)
 const toElbow=mesh.skeleton.boneInverses[e].clone().multiply(mesh.bindMatrix)
 const toBody=toElbow.clone().invert(),v=new V()
 // Fold just this copy's open fingers inside the curled hand. Leave the
 // original geometry available to other episodes and city pedestrians.
 mesh.geometry=mesh.geometry.clone()
 const {position,skinIndex,skinWeight}=mesh.geometry.attributes
 for(let i=0;i<position.count;i++){
  if(skinIndex.getX(i)!==e&&skinIndex.getY(i)!==e&&skinIndex.getZ(i)!==e&&skinIndex.getW(i)!==e)continue
  v.fromBufferAttribute(position,i).applyMatrix4(toElbow)
  if(v.y<.223)continue
  let weight=0
  for(let k=0;k<4;k++)if(skinIndex.array[i*4+k]===e)weight+=skinWeight.array[i*4+k]
  if(weight<.7)continue
  const fold=T.MathUtils.smoothstep(v.y,.223,.265)
  v.multiplyScalar(1-fold);v.y+=.263*fold
  v.applyMatrix4(toBody);position.setXYZ(i,v.x,v.y,v.z)
 }
 const Q=T.Quaternion,rest=[spine,head,arm,elbow].map(b=>b.quaternion.clone())
 const yawGun=new Q().setFromAxisAngle(up,Math.PI/2),axisX=new V(1,0,0)
 const dir=new V(),q=new Q(),parentQ=new Q()
 function point(joint,x,y,z){
  dir.set(x,y,z).normalize().applyQuaternion(parentQ)
  dir.applyQuaternion(joint.getWorldQuaternion(q).invert())
  joint.quaternion.multiply(q.setFromUnitVectors(up,dir))
 }
 function pose(aim,emotion,time){
  const breath=Math.sin(time*2.8),shake=aim*(.008*Math.sin(time*23)+.005*Math.sin(time*31))
  root.getWorldQuaternion(parentQ)
  spine.quaternion.copy(rest[0]);spine.rotateX(.025+.057*emotion+.008*breath)
  spine.rotateY(.17*aim)
  head.quaternion.copy(rest[1]);head.rotateY(-.17*aim+.018*Math.sin(time*1.9))
  head.rotateX(.25*emotion-.035*aim+.01*breath)
  arm.quaternion.copy(rest[2]);elbow.quaternion.copy(rest[3])
  const pitch=1.31*(1-aim)+shake
  const reach=1.24*(1-aim)+.195
  point(arm,-.27+.31*aim,-Math.sin(reach),Math.cos(reach))
  point(elbow,0,-Math.sin(pitch),Math.cos(pitch))
  gun.quaternion.setFromAxisAngle(axisX,pitch).multiply(yawGun)
  gun.position.copy(root.worldToLocal(elbow.getWorldPosition(v)))
   .add(v.set(-.358,.032,.026).applyQuaternion(gun.quaternion))
 }
 pose(1,0,0)
 return {root,pose}
}

// The north gate is z=-75. Shots below use metres from its threshold (+z is inside).
const lastGateLines=[
 ['妖狐','はあっ、はあっ……。これで、追っ手は片づいたわ。','fallen'],
 ['アモノフ　／　無線','ロック解除！　開きますよ！','open'],
 ['アモノフ','こっちは誰もいません！　早く、こっちへ！','ahead'],
 ['男の声','……そこを動くな。','halt'],
 ['妖狐','……お父さん？','turn'],
 ['日和の父','その声で、俺をそう呼ぶな！','aim'],
 ['日和の父','軍の放送で聞いたぞ。お前が日和を殺して、あの子の姿を奪ったってな。','accuse'],
 ['日和の父','あの日、公園から連れて帰ったのは……娘の仇だったんだな。','aim'],
 ['日和の父','日和の仇は、俺がここで討つ。','accuse'],
 ['妖狐','銃を下ろして。お願い……あなたまで殺したくないの。','plead'],
 ['日和の父','お前が言うな！　あいつは俺のたった一人の娘だったんだぞ！','aim'],
 ['日和の父','「ずっと二人でいたから分かる」……俺はそう言ったよな。お前に。','grief'],
 ['日和の父','何が分かるもんか。毎日、同じ食卓を囲んで……偽物だって、見抜けもしなかった。','grief'],
 ['日和の父','……なんて馬鹿な親父だ。','grief'],
 ['日和の父','お前を殺して、俺も死ぬ。','resolve'],
 ['アモノフ','増援が来ます！　もうすぐそこまで来てるんすよ！　早く逃げてください！','warning'],
 ['妖狐','…………。','silence'],
 ['妖狐','……日和は、生きてるわ。','promise'],
 ['日和の父','ふざけたことをぬかすな！','aim'],
 ['妖狐','今、見せてあげる。そこで待ってて。','hide'],
 ['妖狐','（……ごめんなさい。もう一度だけ、あなたを騙す。）','double'],
 ['妖狐','……ほら。あなたの娘よ。','returnPair'],
 ['日和の父','ひ……日和なのか？','recognize'],
 ['日和','お父さん……！　助けて、お願い。お父さんと、おうちに帰りたいよ……！','daughter'],
 ['妖狐','……あなたに日和を返すわ。さあ、お父さんのところへ。','release'],
 ['日和の父','日和……！　もう大丈夫だ。父さんがいる。','family'],
 ['連邦軍兵士','北検問所、ゲートが開いている！　いたぞ、女狐だ！','pursuit'],
 ['アモノフ','今です、走って！','dash'],
 ['妖狐','行こう、アモノフ！','escape']
]
const lastGate={active:false}
const gatePoint=(x,y,z)=>new V(x,y,z-75)
async function stageLastGate(){
 const s=lastGate
 await prepareEpilogue()
 if(!s.father){
  s.father=await makeGateFather()
  s.girl=epilogue.girl
  s.troops=Array.from({length:4},(_,i)=>createSoldier(7120+i,copySoldier(soldierTemplates.rifle)))
 }
 s.look={head:parts.head[active.head].id,outfit:parts.outfit[active.outfit].id}
 s.active=true;s.clock=0;s.dejected=0;s.aim=1;s.girl.live=true
 scene.add(s.father.root,s.girl.root)
 putSiege(s.father.root,0,-66.3,Math.PI)
 s.father.root.visible=s.girl.root.visible=false
 wardLook({head:'fox',outfit:'sakura'})
 putSiege(actor,-.54,-71.4,0)
 shadow.visible=actor.visible=true
 crossing.ally.root.visible=false
 for(const [i,g] of s.troops.entries()){
  attachFighter(g)
  g.fresh(gatePoint([-1.9,1.6,-.68,.83][i],0,[6.8,7.7,9.3,10.4][i]),Math.PI)
  g.state='down';g.deadTime=.22+i*.12
 }
}
function leaveLastGate(){
 const s=lastGate
 if(!s.active)return
 // Avoid dropping an undisguised player directly into the patrol at home.
 wardLook(s.look.head==='fox'?hiyoriLook:s.look)
 s.active=s.girl.live=false
 scene.remove(s.father.root,s.girl.root)
 for(const g of s.troops)detachFighter(g)
}
function lastGateCue(c){
 const s=lastGate,a=crossing.ally
 fifth.hold=({fallen:1.28,open:2.64,ahead:4.1,halt:.64,turn:.54,resolve:.66,silence:1.9,hide:3.94,double:2.76,returnPair:3.86,recognize:.85,release:2.5,pursuit:1.72,dash:2.25,escape:3.4})[c]||0
 if(c==='open'){
  for(const g of s.troops)g.root.visible=false
  hearingSound('shutter')
 }
 if(c==='ahead'){
  setFinalGate(1)
  a.fresh(gatePoint(4.92,0,7.28),-Math.PI/2);a.stateTo('chase')
  a.tag.visible=false
 }
 if(c==='halt'){
  s.father.root.visible=true
  hearingSound('latch')
 }
 if(c==='double'){
  s.spawned=s.changed=false
  const girl=s.girl
  Object.assign(girl,{head:active.head,outfit:active.outfit})
  dress(girl)
  putSiege(girl.root,3.84,-80.12,-1.02)
  girl.root.visible=false
 }
 if(c==='pursuit'){
  hearingSound('radio')
  for(const [i,g] of s.troops.entries()){
   g.fresh(gatePoint((i-1.5)*1.23,0,21+(i%2)*1.9),Math.PI)
   g.stateTo('chase')
  }
 }
}
function lastGateFrame(dt){
 const s=lastGate,c=fifth.cue,t=fifth.age,a=crossing.ally,d=s.father.root,girl=s.girl,h=girl.root
 s.clock+=dt
 const prior=p.clone(),old=phase,prev=a.pos.clone(),before=h.position.clone()
 const view=(eye,focus,fov)=>storyView(gatePoint(...eye),gatePoint(...focus),fov)
 const move=(o,path,age=t)=>{
  for(let i=1;i<path.length;i++){
   const [start,x,z]=path[i-1],[end,X,Z]=path[i]
   if(age<start)return
   const u=clamp((age-start)/(end-start),0,1)
   o.position.set(x+(X-x)*u,0,z+(Z-z)*u-75)
   if(age<end){fifthTurn(o,Math.atan2(X-x,Z-z),dt);return}
  }
 }
 const settle=(v,k)=>v+(k-v)*(1-Math.exp(-dt*4))
 s.aim=settle(s.aim,['recognize','daughter','release','family','pursuit','dash','escape'].includes(c)?0:c==='grief'?.69:1)
 s.dejected=settle(s.dejected,c==='grief'?1:['family','pursuit','dash','escape'].includes(c)?.55:0)
 if(d.visible){
  const target=s.aim<.5?h.position:p
  fifthTurn(d,Math.atan2(target.x-d.position.x,target.z-d.position.z),dt)
  s.father.pose(s.aim,s.dejected,s.clock)
 }
 switch(c){
 case 'fallen':
  for(const g of s.troops){g.deadTime+=dt;g.motion.tick(dt,0,0)}
  view([-3.1,1.69,1.8],[-.22,.86,5.4],47);break
 case 'open':
  setFinalGate(sweep(t,.23,2.6))
  fifthTurn(actor,Math.PI,dt)
  view([.24,1.66,6.53-2.3*sweep(t,0,3)],[0,1.24,0],47);break
 case 'ahead':
  move(a.root,[[0,4.92,7.28],[1.35,.84,4.75],[3.73,-1.23,-5.7]])
  if(t>=3.73)fifthTurn(a.root,.12,dt)
  if(t<1.72)view([-.2,1.8,9.3],[a.pos.x,1.11,a.pos.z+75],45)
  else view([.81,1.49,-8.16],[-.71,1.24,-4.26],43)
  break
 case 'halt':view([1.18,1.52,1.35],[0,1.24,6.4],37);break
 case 'turn':fifthTurn(actor,.1,dt);view([.22,1.5,5.06],[-.54,1.35,3.6],34);break
 case 'aim':case 'resolve':view([-.64,1.56,6.96],[0,1.35,8.63],c==='aim'?36:30);break
 case 'accuse':view([-1.47,1.55,3.15],[0,1.29,8.64],27);break
 case 'grief':view([1.12,1.64,7.31+.15*sweep(t,0,4)],[0,1.38,8.64],34);break
 case 'plead':view([.63,1.54,5.26],[-.54,1.32,3.6],38);break
 case 'warning':view([-.55,1.53,-3.66],[-1.23,1.31,-5.7],36);break
 case 'silence':case 'promise':
  view([-.9,1.51,5.05-(c==='promise'?.24:.24*sweep(t,0,1.9))],[-.54,1.42,3.6],32);break
 case 'hide':
  move(actor,[[.51,-.54,3.6],[2.96,1.9,-3.58],[3.66,3.43,-3.99]])
  if(t>=3.66)fifthTurn(actor,-2.37,dt)
  view([.28,1.64,8.05],[1.24,1.25,-1.16],32);break
 case 'double':
  fifthTurn(actor,-2.37,dt)
  if(t>.36&&!s.spawned){
   s.spawned=true;h.visible=true
   transformFX('outfit',girl,true,[0xff96c4,0xffcce1,0xff89ba,0xffd5ec])
  }
  if(t>1.47&&!s.changed){
   s.changed=true;Object.assign(girl,hiyoriParts);dress(girl)
   transformFX('outfit',girl,true,[0xff96c4,0xffcce1,0xff89ba,0xffd5ec])
  }
  view([1.97,1.48,-4.5+.09*sweep(t,0,3)],[3.58,1.21,-4.54],47);break
 case 'returnPair':
  move(actor,[[0,3.43,-3.99],[.81,1.81,-3.26],[3.55,.74,3.57]])
  move(h,[[0,3.84,-5.12],[1.21,.47,-3.64],[3.57,-.55,3.61]])
  if(t>3.55)fifthTurn(actor,-.14,dt)
  if(t>3.57)fifthTurn(h,.11,dt)
  view([.28,1.55,7.74],[.17,1.16,p.z+75],35);break
 case 'recognize':view([-.57,1.51,7],[0,1.31,8.7],38);break
 case 'daughter':view([-1.05,1.48,5.38],[-.55,1.35,3.61],36);break
 case 'release':
  move(h,[[.25,-.55,3.61],[2.03,-.31,7.85]])
  if(t>2.03)fifthTurn(h,.35,dt)
  fifthTurn(actor,-.26,dt)
  view([-4.32,1.64,5.14],[.1,1.03,6.04],49);break
 case 'family':
  view([1.87,1.54,7.28],[-.12,1.28,8.26],36);break
 case 'pursuit':
  for(const g of s.troops){
   const dz=-Math.min(dt*4.55,Math.max(0,g.pos.z+63.5-Math.abs(g.pos.x)*.62))
   g.pos.z+=dz;g.motion.tick(dt,0,dz)
  }
  view([1.17,1.52,7.61],[.35,1.01,15.8],38);break
 case 'dash':
  move(actor,[[.29,.74,3.57],[2.12,.51,-5.02]])
  for(const g of s.troops){g.state='fight';g.motion.tick(dt,0,0)}
  view([2.07,1.53,-7.41],[.51,1.03,p.z+75],44);break
 case 'escape':{
  if(t>=4.4){endTalk();return}
  const u=t
  move(actor,[[0,.51,-5.02],[4.4,.44,-24.8]])
  move(a.root,[[0,-1.23,-5.7],[4.4,-.86,-25.4]])
  view([.1,1.48,-.65-u*3.22],[-.18,.74,p.z+74.3],40);break
 }
 }
 const travel=p.distanceTo(prior)
 locomotion(dt,travel/(dt||1),travel);footsteps(old,travel)
 shadow.position.copy(p).setY(.024)
 if(a.root.visible)a.motion.tick(dt,a.pos.x-prev.x,a.pos.z-prev.z)
 if(h.visible){
  const stride=h.position.distanceTo(before),speed=stride/(dt||1)
  girl.actions.Walk.setEffectiveWeight(speed>.1?1:0)
  girl.actions.Idle.setEffectiveWeight(speed>.1?0:1)
  girl.anim.update(dt*clamp(speed/1.64,1,1.6))
  if(stride>0&&(s.step=(s.step||0)-stride)<=0){
   s.step=.56;s.side=1-(s.side||0)
   const sound=pedestrianSteps[s.side]
   sound.volume=config.vol.master*config.vol.steps*.8/10000
   if(sound.volume){sound.currentTime=0;sound.play().catch(()=>{})}
  }
 }
 // Apply the reaction on top of idle for this render only.
 const tilt=c==='silence'?.28*sweep(t,0,1.16):c==='promise'?.28*(1-sweep(t,0,.72)):c==='daughter'?-.12+.028*Math.sin(t*7):0
 const neck=tilt&&(c==='daughter'?girl.sk:parts.head[0].mesh.skeleton).getBoneByName('Head')
 const base=neck&&neck.quaternion.clone()
 if(neck)neck.rotateX(tilt)
 tickFX(performance.now())
 renderer.render(scene,cam)
 if(neck)neck.quaternion.copy(base)
}

const bulletins=[
 {shot:'independence',duration:7,topic:'国際',where:'独立地域　／　概略図',headline:'新タジキスタン共和国が発足',
  text:'セクター55から80までの26地区が東アジア連邦から独立し、\n新タジキスタン共和国が誕生しました。'},
 {shot:'camp',duration:6.5,topic:'社会',where:'セクター120　／　資料映像',headline:'集団脱走を受け　セクター120廃止',
  text:'強制収容所での集団脱走を受け、東アジア連邦政府は\nセクター120を廃止したと発表しました。'},
 {shot:'ceasefire',duration:9,topic:'国際',where:'割譲地域　／　概略図',headline:'停戦交渉で合意　11地区を割譲へ',
  text:'中央アジア連合と東アジア連邦は停戦交渉に応じ、セクター100から\n110までを東アジア連邦が中央アジア連合に割譲することで合意しました。'},
 {shot:'lab',duration:6.5,topic:'国内',where:'セクター７　／　国立研究所',headline:'国立研究所を廃止　戒厳令も解除',
  text:'一方、セクター７では国立研究所が廃止され、\n一帯に敷かれていた戒厳令も解除されました。'},
 {shot:'wanted',duration:8,topic:'捜査',where:'連邦軍　／　提供資料',headline:'危険生物と脱走を手助けした兵士を指名手配',
  text:'連邦当局は、研究所から逃げた危険生物と、その脱走を手助けした\nエルジャン・アモノフ一等兵を連邦全域に指名手配しました。'},
 {shot:'last',duration:8,topic:'捜査',where:'セクター98　／　検問所付近',headline:'セクター98を最後に消息不明',
  text:'セクター98で一緒にいるところを目撃されたのを最後に、\n両者の消息は途絶えています。以上、連邦ニュースでした。'}
]
const bulletinTV=document.createElement('div')
bulletinTV.id='bulletin'
bulletinTV.hidden=true
document.body.append(bulletinTV)
const bulletinStyle=document.createElement('style')
bulletinStyle.textContent=`
#bulletin{position:fixed;inset:0;z-index:99;pointer-events:none;overflow:hidden;background:linear-gradient(#04172dbb,transparent 23%,transparent 51%,#04172dc4 73%,#04172d);font:700 min(1.8vw,3.2vh)/1.38 "Yu Gothic","Meiryo",sans-serif;color:white;letter-spacing:.015em}
#bulletin[hidden]{display:none!important}
#bulletin *{box-sizing:border-box}
#bulletin .bn-map{position:absolute;inset:0;width:100%;height:100%;background:radial-gradient(ellipse at 39% 40%,#1c4462,#05172b 72%)}
#bulletin .bn-top{position:absolute;left:4%;right:4%;top:5%;display:flex;align-items:center;filter:drop-shadow(0 .12em .3em #06192b80)}
#bulletin .bn-logo{background:#c5212b;display:flex;align-items:center;height:1.8em;padding:0 .55em;font:italic 900 1.16em Arial,sans-serif;letter-spacing:-.04em}
#bulletin .bn-logo svg{margin-right:.32em;height:.92em}
#bulletin .bn-station,#bulletin .bn-place{display:flex;align-items:center;background:#071e38ed;height:2.32em;font-size:.9em;padding:0 .84em;letter-spacing:.07em}
#bulletin .bn-place{margin-left:auto;font-size:.88em;border-left:.2em solid #86e1fd}
#bulletin .bn-id{position:absolute;bottom:40%;width:29%;transform:translateX(-50%);text-align:center;background:#091a33df;padding:.34em .1em;border-top:2px solid #f24d41}
#bulletin .bn-flags{position:absolute;top:12%;left:53%;display:flex;gap:1.2em}
#bulletin .bn-flags figure{margin:0;display:flex;flex-direction:column;gap:.34em;align-items:center;font-size:.86em;text-shadow:0 1px 4px #000}
#bulletin .bn-flags svg{height:7.8vh;border:1px solid #ffffff99;box-shadow:0 2px 9px #00162d}
#bulletin .bn-raster{position:absolute;inset:0;background:repeating-linear-gradient(0deg,#0010260d 0 1px,transparent 1px 4px)}
#bulletin .bn-mark{animation:bn-mark 2.3s ease-in-out infinite}
@keyframes bn-mark{50%{opacity:.65}}
`
document.head.append(bulletinStyle)
// Schematic broadcast graphic. All borders refer to the game's fictional sectors.
function bulletinMap(transfer){
 const outline=transfer?'M155 208L205 154L250 153L284 174L307 153L361 182L407 177L429 214L404 254L341 259L286 296L254 273L213 285L176 250Z':'M145 189L164 152L218 142L243 115L302 138L329 172L367 162L390 188L437 184L426 224L400 238L387 272L338 298L309 292L284 335L230 314L227 287L189 268L202 230L162 223Z'
 const tint=transfer?'#ffb73b':'#fe6c49'
 return `<svg class="bn-map" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid meet">
 <defs>
 <pattern id="bn-grid" width="37" height="37" patternUnits="userSpaceOnUse"><path d="M37 0H0V37" fill="none" stroke="#d8efff" opacity=".18"/></pattern>
 <pattern id="bn-border" width="118" height="93" patternUnits="userSpaceOnUse" patternTransform="rotate(-19)"><path d="M0 0L22 20L20 68L0 93M22 20L71 10L81 34L118 0M20 68L56 61L81 34M56 61L83 83L71 103M83 83L118 93" fill="none" stroke="#092442" stroke-width="1.4" opacity=".58"/></pattern>
 </defs>
 <g class="bn-pan">
 <path fill="#275676" stroke="#88b1c4" stroke-width="2" d="M-210 -35H535L462 87L486 124L431 144L437 184L426 224L400 238L387 272L412 282L362 345L310 362L270 419L-210 432Z"/>
 <path fill="#366987" d="M-110 102L100 71L145 189L202 230L189 268L227 287L230 314L205 361L-210 334Z"/>
 <path class="bn-mark" d="${outline}" fill="${tint}"/>
 <path fill="url(#bn-border)" d="${outline}"/>
 <path d="${outline}" fill="none" stroke="#ffebc6" stroke-width="2"/>
 <path d="M311 215H439L484 175H527" stroke="white" stroke-width="2" fill="none"/>
 <circle cx="311" cy="215" r="15" stroke="#fff" stroke-width="2" fill="none"/><circle cx="311" cy="215" r="6" fill="#fff"/>
 </g>
 <rect x="-300" y="-80" width="1600" height="720" fill="url(#bn-grid)"/>
 <g font-size="20" fill="white">
 <text x="530" y="171" fill="${tint}" letter-spacing="3">セクター ${transfer?'100 – 110':'55 – 80'}</text>
 <text x="530" y="220" font-size="35">${transfer?'中央アジア連合へ':'新タジキスタン共和国'}</text>
 <path d="M530 244H928" stroke="#82aac0"/>
 <text x="530" y="281" fill="#cdedff">${transfer?'東アジア連邦の11地区を割譲':'東アジア連邦から26地区が独立'}</text>
 </g></svg>`
}
// Original fictional national emblems, drawn in the same 3:2 frame.
function bulletinFlags(shot){
 const designs=[
  ['新タジキスタン共和国','<path fill="#058575" d="M0 0h150v100H0z"/><path fill="#fff" d="M0 29h150v42H0z"/><path fill="#c73342" d="M0 0h150v29H0z"/><path fill="#dc981b" d="M51 40l14 10 10-16 10 16 14-10-8 21H59zM59 63h32v4H59z"/>'],
  ['中央アジア連合','<path fill="#037aab" d="M0 0h150v100H0z"/><path fill="#fff" d="M0 74l33-21 18 12 24-17 28 19 17-12 30 19v5H0z"/><circle cx="75" cy="34" r="13" fill="#ffd35a"/><path stroke="#ffd35a" stroke-width="4" d="M0 86h150"/>'],
  ['東アジア連邦','<path fill="#ab192e" d="M0 0h150v100H0z"/><path fill="#142749" d="M0 0h39v100H0z"/><path fill="#ffc95a" d="M39 0h5v100h-5zM94 14l8 25h26l-21 16 8 25-21-15-21 15 8-25-21-16h26z"/>']
 ]
 const ids=shot==='independence'?[0]:shot==='ceasefire'?[1,2]:[]
 return '<div class="bn-flags">'+ids.map(i=>'<figure><svg viewBox="0 0 150 100">'+designs[i][1]+'</svg><figcaption>'+designs[i][0]+'</figcaption></figure>').join('')+'</div>'
}
let bulletinIndex=-1
function showBulletin(index,seconds){
 const b=bulletins[index]
 if(index!==bulletinIndex){
  bulletinIndex=index
  const map=b.shot==='independence'||b.shot==='ceasefire'
  bulletinTV.innerHTML=`${map?bulletinMap(b.shot==='ceasefire'):''}
   <div class="bn-raster"></div>
   <div class="bn-top">
    <div class="bn-logo"><svg viewBox="0 0 34 24"><path fill="#fff" d="M8 0H34L32 6H6ZM5 9H28L26 15H3ZM2 18H19L17 24H0Z"/></svg>EFN</div>
    <div class="bn-station">連邦ニュース</div><div class="bn-place">${b.where}</div>
   </div>
   ${b.shot==='wanted'?'<div class="bn-id" style="left:32%">危険生物　妖狐</div><div class="bn-id" style="left:68%">エルジャン・アモノフ</div>':''}
   ${bulletinFlags(b.shot)}`
  bulletinTV.hidden=false
 }
 const progress=Math.min(1,seconds/b.duration)
 const pan=bulletinTV.querySelector('.bn-pan')
 if(pan)pan.setAttribute('transform',`translate(500 175) scale(${.955+.068*progress}) translate(-500 -175)`)
}
function hideBulletin(){
 bulletinTV.hidden=true
 bulletinTV.replaceChildren()
 bulletinIndex=-1
}


// New Tajikistan. The characters stand on the near edge of the kilim.
function buildNewFlat(){
 const stage=new T.Scene(),pi=Math.PI,half=pi/2
 stage.background=new T.Color(0xe5d6b4)
 let seed=1958
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry(),paint=new Map()
 const oak=0x774430,pine=0xba8251,brass=0xcb9a59,ivory=0xf0e3c8
 function texture(w,h,draw,lit=false){
  const el=document.createElement('canvas');el.width=w;el.height=h
  const g=el.getContext('2d');draw(g,w,h)
  const data=g.getImageData(0,0,w,h)
  for(let i=0;i<data.data.length;i+=4){
   const n=(rnd()+rnd()-1)*17
   for(let j=0;j<3;j++)data.data[i+j]+=n
  }
  g.putImageData(data,0,0)
  const map=new T.CanvasTexture(el)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return lit?new T.MeshBasicMaterial({map}):new T.MeshLambertMaterial({map})
 }
 function put(shape,x,y,z,w,h,d,c,rx=0,ry=0,rz=0,parent=stage){
  if(typeof c==='number'){
   if(!paint.has(c))paint.set(c,new T.MeshLambertMaterial({color:c}))
   c=paint.get(c)
  }
  const obj=new T.Mesh(shape,c)
  obj.scale.set(w,h,d);obj.position.set(x,y,z);obj.rotation.set(rx,ry,rz);parent.add(obj)
  return obj
 }
 const box=(...args)=>put(cube,...args)
 const panel=(x,y,z,w,h,m,...args)=>put(plane,x,y,z,w,h,1,m,...args)
 const plaster=texture(1024,448,(g,w,h)=>{
  g.fillStyle='#efe1bd';g.fillRect(0,0,w,h)
  g.fillStyle='#638781';g.fillRect(0,328,w,120)
  for(let i=0;i<10;i++){
   g.fillStyle='#7d5c3612';g.fillRect(i,i,w-2*i,2);g.fillRect(i,0,2,h);g.fillRect(w-i,0,2,h)
  }
  const grad=g.createLinearGradient(0,0,0,h)
  grad.addColorStop(0,'#582e1855'); grad.addColorStop(.2,'#65462500');grad.addColorStop(.64,'#65462500');grad.addColorStop(1,'#270f0e88')
  g.fillStyle=grad;g.fillRect(0,0,w,h)
 })
 for(let i=0;i<4;i++){
  const a=i*half,x=-Math.sin(a),z=-Math.cos(a)
  panel(4*x,1.75,4*z,8,3.5,plaster,0,a)
  for(const [y,h,c] of [[.06,.12,oak],[.94,.064,pine],[3.41,.18,ivory]])
   box(3.97*x,y,3.97*z,8,h,.06,c,0,a)
 }
 box(0,3.53,0,8,.06,8,ivory)
 panel(0,0,0,8,8,texture(1024,1024,(g,w,h)=>{
  g.fillStyle='#583325';g.fillRect(0,0,w,h)
  for(let y=0;y<h;y+=32)for(let x=-rnd()*270;x<w;x+=270){
   g.fillStyle=['#bd8a60','#b27e52','#b88559','#ac754c'][Math.floor(4*rnd())]
   g.fillRect(x,y,269,31)
   for(let j=0;j<60;j++){
    g.fillStyle='#63301917';g.fillRect(x+rnd()*144,y+rnd()*31,rnd()*110,.65)
   }
  }
  const shadow=g.createRadialGradient(485,490,154,485,490,580)
  shadow.addColorStop(0,'#41231800');shadow.addColorStop(1,'#38221999')
  g.fillStyle=shadow;g.fillRect(0,0,w,h)
  g.transform(1,0,.51,1,0,0)
  for(let j=0;j<3;j++)for(let i=0;i<2;i++){
   g.fillStyle='#ffecac48';g.fillRect(168+j*94,167+i*98,87,92)
  }
 }),-half)
 const weave=texture(512,768,(g,w,h)=>{
  const navy='#263b45',ruby='#a43127',sand='#efd19a',amber='#dc873a',sea='#4e8980'
  function diamond(x,y,r,c){
   g.fillStyle=c;g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.lineTo(x-r,y);g.fill()
  }
  for(const [i,c] of [[0,navy],[9,sand],[14,ruby],[41,amber],[46,navy],[61,sand],[66,ruby]]){
   g.fillStyle=c;g.fillRect(i,i,w-2*i,h-2*i)
  }
  for(let j=0;j<2;j++){
   for(let y=27;y<h-14;y+=26)diamond(j?w-27:27,y,11,sand)
   for(let x=53;x<w-40;x+=26)diamond(x,j?h-27:27,11,sand)
  }
  for(const y of [176,384,592])for(const x of [161,351]){
   for(const [r,c] of [[96,navy],[89,sand],[82,navy],[65,sea],[51,sand],[41,ruby],[27,amber],[17,navy],[7,sand]])diamond(x,y,r,c)
   for(const dx of [-1,1])for(const dy of [-1,1]){
    diamond(x+dx*52,y+dy*52,16,navy)
    diamond(x+dx*52,y+dy*52,8,sand)
    diamond(x+dx*74,y+dy*76,17,amber)
   }
  }
  for(let i=0;i<h;i+=3){g.fillStyle='#2b140c38';g.fillRect(0,i,w,1)}
 })
 panel(.03,.007,-.2,3,4.5,weave,-half,0,half)
 panel(2.01,1.98,-3.93,1.4,2.1,weave)
 box(2.01,3.04,-3.9,1.65,.043,.055,oak)
 box(2.01,.94,-3.9,1.4,.045,.054,oak)
 panel(-3.97,1.87,.96,1.44,2.16,weave,0,half)
 const sky=texture(600,480,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,0,h)
  grad.addColorStop(0,'#9acde4');grad.addColorStop(.68,'#fff1c9')
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  for(let i=0;i<3;i++){
   for(let x=-90;x<w;x+=70+rnd()*140){
    const y=76+i*120+rnd()*94
    g.fillStyle=['#b2c6d0','#90aeb7','#839fa1'][i]
    g.beginPath();g.moveTo(x-360,y+353);g.lineTo(x,y);g.lineTo(x+420,y+353);g.fill()
    if(i<2){
     g.fillStyle='#fff8e6';g.beginPath();g.moveTo(x-74,y+72);g.lineTo(x,y);g.lineTo(x+95,y+80)
     for(let j=0;j<9;j++)g.lineTo(x+72-17*j,y+24+rnd()*42)
     g.fill()
    }
   }
  }
  g.fillStyle='#ffedc55c';g.fillRect(0,0,w,h)
 },true)
 panel(-1.61,1.99,-3.91,2.48,1.93,sky)
 for(let i=0;i<4;i++)box(-2.86+.833*i,2,-3.86,i===0||i===3?.112:.052,2.02,.13,ivory)
 for(const y of [1.02,2.36,2.98])box(-1.61,y,-3.862,2.58,.072,.135,ivory)
 box(-1.61,.993,-3.78,2.8,.082,.42,ivory)
 box(-1.61,3.16,-3.63,3.25,.045,.045,oak)
 const cloth=texture(192,512,(g,w,h)=>{
  g.fillStyle='#d9b079';g.fillRect(0,0,w,h)
  for(let i=0;i<w;i++){
   g.fillStyle='rgba(83,26,8,'+(.16+.14*Math.sin(i*.157))+')';g.fillRect(i,0,1,h)
  }
  for(let j=0;j<4;j++){
   g.fillStyle=j%2?'#7f3222':'#30504f';g.fillRect(0,440+j*9,w,5)
  }
 })
 for(const x of [-2.94,-.28])panel(x,1.82,-3.63,.54,2.65,cloth)
 const crates=new Map()
 function carton(x,y,z,w,h,a,label,opened=false){
  const root=new T.Group()
  root.position.set(x,y,z);root.rotation.y=a;stage.add(root)
  if(!crates.has(label))crates.set(label,texture(384,256,(g,w,h)=>{
   g.fillStyle='#c19260';g.fillRect(0,0,w,h)
   g.fillStyle='#926339';g.fillRect(163,0,56,61)
   g.fillStyle='#deba82';g.fillRect(164,0,3,60)
   g.fillStyle='#523620';g.font='bold 24px sans-serif';g.fillText('↑↑',307,203)
   g.strokeStyle='#523620';g.lineWidth=3;g.strokeRect(295,171,58,46)
   g.fillStyle='#f4e3c8';g.fillRect(22,46,136,81)
   g.fillStyle='#343531';g.font='bold 18px sans-serif';g.fillText(label,30,69)
   for(let i=0;i<110;i+=2+3*rnd())g.fillRect(32+i,88,1+2*rnd(),21)
   g.fillStyle='#422416';g.fillRect(157,93,70,16)
   for(let j=0;j<13;j++){g.fillStyle='#49270909';g.fillRect(j,j,w-2*j,1);g.fillRect(j,h-j,w-2*j,1)}
  }))
  const d=.78*w
  const piece=(X,Y,Z,W,H,D,C,A=0,B=0)=>box(X,Y,Z,W,H,D,C,A,B,0,root)
  for(const s of [-1,1]){
   piece(0,h/2,s*d*.5,w,h,.012,0xb58655)
   piece(s*(w-.013)*.5,h/2,0,.012,h,d,0xaa794d)
   panel(0,h/2,s*(d*.5+.007),w,h,crates.get(label),0,s===1?0:pi,0,root)
   if(opened)piece(0,h+.069,s*(d*.5+.106),w,.011,.252,0xd8ab7a,-s*.58)
  }
  if(!opened){
   piece(0,h,0,w,.01,d,0xcca16d)
   piece(0,h+.007,0,.146*w,.006,d,0x967047)
  }else piece(0,.06,0,w,.01,d,0x432b1e)
  piece(0,.003,0,w+.035,.006,d+.032,0x63442c)
 }
 const labels=['КИТОБ','ЛИБОС','ЗАРФ','ОИЛА']
 for(const [x,z,w,n,angle] of [[-.55,-2.54,.83,2,.04],[.37,-2.58,.88,3,-.12],[1.32,-2.47,.79,2,.11],[-2.97,-1.73,.87,2,-.30],[3.02,-1.31,.85,2,.23],[-3.4,.68,.65,1,.29],[3.55,1.33,.71,3,-.23]]){
  let y=.005
  for(let j=0;j<n;j++){
   const size=w-.035*j,h=size*.62
   carton(x,y,z,size,h,angle+rnd()*.11,labels[(j+n)%4])
   y+=h+.012
  }
 }
 carton(-.03,.013,-1.56,.79,.46,-.24,'ЗАРФ',true)
 carton(2.61,.005,-2.83,.83,.6,.09,'ОИЛА',true)
 const sun=new T.DirectionalLight(0xffeccb,1.1)
 sun.position.set(-2,4,3)
 const glow=new T.PointLight(0xffdfaa,6.6,6,1.8)
 glow.position.set(-1.62,2.36,-2.81)
 stage.add(new T.HemisphereLight(0xfff6ef,0xe3bea1,1.18),sun,glow)
 return stage
}

// Epilogue, second half. Each shot either waits for the conversation control
// or runs to the end of a short piece of action without a text box.
const afterword={active:false}
const amonovHome=[
 ['unpack','アモノフ','母さん。その箱は俺がやるよ。……割れ物、入ってるだろ。'],
 ['china','母親','ふふっ。あんたが小さい頃から使ってたお茶碗だよ。ちゃんと持ってきたんだ。'],
 ['sorry','アモノフ','……ごめんな、母さん。'],
 ['regret','アモノフ','楽をさせたくて軍に入ったのに、家も、友達も、みんな置いてこさせて……。つらい思いをさせて、本当にすまなかった。'],
 ['mother','母親','エルジャン。あんたからの手紙が届くたびに、私が最初にどこを見てたか、知ってるかい？'],
 ['listen','アモノフ','……どこ？'],
 ['letter','母親','日付だよ。ああ、この日まで、あの子は生きてたんだって。'],
 ['relief','母親','何も持って帰らなくたってよかった。お前ひとり、無事に生きて帰ってくれた。それだけで、母さんは嬉しいんだよ。'],
 ['memory','アモノフ　／　回想','あのあと、俺たちはセクター98にたどり着いた。母さんを連れ出せたのは、連邦軍が家に踏み込む、ほんの少し前だった。'],
 ['farewell','アモノフ　／　回想','母さんを助け出したあと、あの人とはそこで別れた。'],
 ['part','妖狐　／　回想','ほら、お母さんが待ってる。今度こそ、手を離しちゃだめよ。'],
 ['away','アモノフ　／　回想','一度だけ振り返ったら、もう、あの人の姿はなかった。'],
 ['resettle','アモノフ　／　回想','俺と母さんは、独立したばかりの新タジキスタン共和国に亡命した。'],
 ['tea','アモノフ　／　回想','ここはセクター98と文化が近い。市場で聞こえる言葉も、朝、通りに漂うパンの匂いも、故郷とよく似ていた。'],
 ['debt','アモノフ','（病院で一度。研究所の地下で、もう一度。あの人には、二度も命を救ってもらった。）'],
 ['thanks','アモノフ','（それなのに俺は、何ひとつ恩返しできなかったな……。）'],
 ['stay','アモノフ','……母さん。これからは、ずっと一緒に暮らそう。'],
 ['together',2.7]
]
const foxHome=[
 ['summer',2.9],
 ['breeze','妖狐','ああ、涼しい……。やっぱり、ここの木陰がいちばんね。'],
 ['ward','妖狐','今度は前よりずっと厳重に、何重にも結界を張っておいたし。もう大丈夫でしょ。'],
 ['holiday','妖狐','ふぁ……。今日はもう、ここでお昼寝しちゃおうかな。'],
 ['friend','妖狐','……アモノフ、お母さんと元気にやってるかしら。'],
 ['visit','妖狐','今度、機会があったら会いにでも行こうかな。'],
 ['steps',3.65],
 ['unit','中央アジア連合兵','いたぞ。……失礼する。我々は中央アジア連合の者だ。'],
 ['what','妖狐','……ちょっと待って。結界、張り直したばっかりなんだけど。'],
 ['ask','中央アジア連合兵','東アジア連邦と戦うために、君の力を貸してほしい。同行を要請する。'],
 ['refuse','妖狐','……嫌だ、って言ったら？'],
 ['threat','中央アジア連合兵','従わなければ、力ずくでも連れていく。'],
 ['sigh',5.6],['fin',5.3]
]
async function prepareAfterword(){
 const s=afterword
 if(s.son)return
 const read=async id=>new GLTFLoader().parseAsync((await modelData(id)).buffer,'')
 const cast=async id=>{
  const data=await read(id),root=new T.Group(),model=data.scene
  const spot=shadow.clone()
  spot.position.set(0,.023,0);spot.scale.setScalar(.76);spot.visible=true
  root.add(model,spot)
  const mixer=new T.AnimationMixer(model)
  const idle=T.AnimationClip.findByName(data.animations,'Idle')
  if(idle)mixer.clipAction(idle).play()
  return {root,model,mixer,head:model.getObjectByName('Head'),spine:model.getObjectByName('Spine')}
 }
 const [son,mum,unit]=await Promise.all([cast('civilAmonov'),cast('amonovMama'),read('frontModel')])
 Object.assign(s,{son,mum,unit:unit.scene})
 s.unit.getObjectByName('Rifle').add(weaponGrip(false))
}
function prepareSanctuary(){
 const s=afterword
 if(s.shrine)return
 const stage=s.shrine=new T.Scene()
 stage.background=new T.Color(0xa6d9ed);stage.fog=new T.Fog(0xc6dcd4,12,45)
 const light=new T.DirectionalLight(0xffefcb,1.85)
 light.position.set(-8,14,6)
 const map=episode.map??=buildShrine()
 stage.add(map.root,light,new T.HemisphereLight(0xf7fcff,0xe0c8b2,1.7))
 s.guests=[0,-1.22,1.22].map((x,i)=>{
  const g=wardGuard(x,9+i,stage,s.unit)
  g.shade.visible=true;g.root.rotation.y=Math.PI
  return g
 })
 // Light on the boundary briefly traces the triple seal at the torii.
 const pen=document.createElement('canvas');pen.width=pen.height=512
 const ctx=pen.getContext('2d')
 ctx.translate(256,256);ctx.strokeStyle='#ffdeb1';ctx.lineWidth=3
 for(const r of [179,209,222]){
  ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke()
 }
 for(let i=0;i<24;i++){
  ctx.rotate(Math.PI/12)
  ctx.beginPath();ctx.moveTo(0,171);ctx.lineTo(7,193);ctx.lineTo(0,205);ctx.lineTo(-7,193);ctx.closePath();ctx.stroke()
  if(i%3===0){ctx.beginPath();ctx.moveTo(0,-167);ctx.lineTo(119,119);ctx.lineTo(-167,0);ctx.lineTo(119,-119);ctx.lineTo(0,167);ctx.stroke()}
 }
 const tex=new T.CanvasTexture(pen);tex.colorSpace=T.SRGBColorSpace
 const seal=s.seal=new T.Group()
 for(let i=0;i<3;i++){
  const m=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,transparent:true,depthWrite:false,color:i===1?0xffabcc:0xffeead})
  const ring=new T.Mesh(new T.PlaneGeometry(4.9,4.9),m)
  ring.position.z=i*1.25;seal.add(ring)
 }
 seal.position.set(0,2.29,4.8);stage.add(seal)
 const petals=new T.BufferGeometry(),points=[]
 for(let i=0;i<160;i++)points.push(Math.sin(i*113.1)*8,1+Math.cos(i*14.66)*3,Math.sin(i*6.12)*8-2)
 petals.setAttribute('position',new T.Float32BufferAttribute(points,3))
 s.motes=new T.Points(petals,new T.PointsMaterial({color:0xffedb2,size:.024,transparent:true,opacity:.72}))
 stage.add(s.motes)
}
function beginAfterword(chapter){
 const s=afterword
 s.active=true;s.clock=0;s.sequence=chapter==='epFamily'?amonovHome:foxHome;s.index=-1
 saveFifth(chapter)
 epScreen.hidden=false
 epScreen.querySelector('.epShade').style.opacity=0
 epilogue.girl.live=false;epilogue.girl.root.visible=false
 if(chapter==='epFamily'){
  s.flat??=buildNewFlat()
  putSiege(s.son.root,-.95,0,1.05);putSiege(s.mum.root,.95,0,-1.06)
  s.flat.add(s.son.root,s.mum.root)
 }else{
  prepareSanctuary()
  wardLook({head:'fox',outfit:'sakura'})
  resetMotion()
  putSiege(actor,.68,-7.14,0)
  s.shrine.add(actor,shadow)
  shadow.visible=true;shadow.position.set(.68,.623,-7.245)
  for(const g of s.guests){g.root.visible=false;g.motion.reset()}
 }
 advanceAfterword()
}
function advanceAfterword(){
 const s=afterword
 const row=s.sequence[++s.index]
 if(!row){
  if(s.sequence===amonovHome)return beginAfterword('epShrine')
  s.active=false
  s.shrine.remove(episode.map.root)
  resetMotion();shadow.scale.setScalar(1)
  finishEpilogue()
  return
 }
 const [cue,speakerName,words]=row
 s.cue=cue;s.age=0;s.duration=words?0:speakerName;s.sound=false
 const recall=['memory','farewell','part','away'].includes(cue)
 renderer.domElement.style.filter=recall?'sepia(.42) saturate(.36) contrast(1.08)':''
 const location=epScreen.querySelector('.epLocation')
 location.classList.remove('epSigh')
 location.textContent=({unpack:'新タジキスタン共和国',memory:'回想　／　セクター98',summer:'木漏れ日の社'})[cue]||''
 location.hidden=!location.textContent
 if(cue==='memory'){
  scene.add(s.son.root,s.mum.root,actor,shadow)
  putSiege(s.son.root,-.57,-84,1.06)
  putSiege(s.mum.root,.65,-84,-1.03)
  wardLook({head:'fox',outfit:'sakura'})
  putSiege(actor,-2.12,-85,.7)
  shadow.visible=true
 }
 if(cue==='farewell'){
  putSiege(s.son.root,-.85,-84,1.23);putSiege(s.mum.root,-1.88,-84.64,1.09)
  putSiege(actor,1.38,-84,-1.19)
 }
 if(cue==='away')actor.visible=shadow.visible=false
 if(cue==='resettle'){
  s.flat.add(s.son.root,s.mum.root)
  putSiege(s.son.root,-.95,0,1.05);putSiege(s.mum.root,.95,0,-1.06)
 }
 if(words)startEncounter(epilogue,[[speakerName,words,'epTalk']],advanceAfterword)
}
function afterwordFrame(dt){
 const s=afterword,c=s.cue,t=s.age+=dt,u=sweep(t,0,4)
 s.clock+=dt
 if(c==='fin'){
  const card=epScreen.querySelector('.storyFin')
  card.hidden=false
  card.style.opacity=sweep(t,0,.8)*(1-sweep(t,4.6,5.3))
  card.lastElementChild.style.opacity=sweep(t,1.06,1.87)
  if(t>=s.duration){card.hidden=true;advanceAfterword()}
  return
 }
 if(s.duration&&t>=s.duration)return advanceAfterword()
 const view=(eye,target,fov)=>storyView(new V(...eye),new V(...target),fov)
 let fade=0
 if(s.sequence===amonovHome){
  const recall=['memory','farewell','part','away'].includes(c)
  const focus=['china','mother','letter','relief'].includes(c)
  const restore=[]
  for(const [i,person] of [s.son,s.mum].entries()){
   person.mixer.update(dt)
   const speaks=Boolean(i)===focus&&!recall&&c!=='together'
   const bow=!i&&['sorry','regret','debt','thanks'].includes(c)
   for(const bone of [person.head,person.spine]){
    if(!bone)continue
    restore.push([bone,bone.quaternion.clone()])
    const head=bone===person.head
    bone.rotateX((head?1:.38)*((bow?.21:.02)+(speaks?.038:.015)*Math.sin(s.clock*3.5)))
    if(i&&head&&c==='together')bone.rotateX(.19*Math.sin(Math.PI*sweep(t,.11,1.28)))
    if(head)bone.rotateY((i?-1:1)*(bow?.1:.32))
   }
  }
  switch(c){
   case 'unpack':case 'resettle':case 'together':
    view([.29-.5*u,1.62,3.69-u*.28],[0,1.15,0],45)
    fade=c==='together'?sweep(t,1.37,2.68):0;break
   case 'memory':view([1.21,1.71,-79.71],[-.5,1.1,-84.12],44-u*3);break
   case 'farewell':view([.1,1.54,-80.36],[0,1.13,-84],42);break
   case 'part':view([-.31,1.47,-83.17],[1.38,1.32,-84],36-u*3);break
   case 'away':view([.83,1.69,-85.41+u*.34],[-.69,1.35,-84],39);break
   case 'tea':view([-2.83,1.41,1.84],[.54,1.24,-.44],47);break
   case 'stay':case 'listen':case 'regret':view([1.27,1.68,1.08],[-.96,1.41,0],34);break
   default:
    if(focus)view([-1.03,1.54,1.13-u*.17],[.95,1.29,0],35)
    else view([.36,1.58,1.39-.18*u],[-.95,1.41,0],37)
  }
  if(recall)locomotion(dt,0,0)
  renderer.render(recall?scene:s.flat,cam)
  for(const [bone,q] of restore)bone.quaternion.copy(q)
 }else{
  const visit=s.sequence.findIndex(l=>l[0]==='steps')
  for(const [i,g] of s.guests.entries()){
   g.root.visible=s.index>=visit
   if(!g.root.visible)continue
   const elapsed=c==='steps'?t:4,prev=g.pos.z
   const z=9+i*.67-(7.7-i*.35)*clamp((elapsed-i*.23)/2.93,0,1)
   g.pos.z=z
   g.state=elapsed<3.5?'chase':c==='threat'?'fight':'patrol'
   g.motion.tick(dt,0,Math.abs(z-prev)<1?z-prev:0)
  }
  const reveal=c==='ward'
  s.seal.visible=reveal
  if(reveal)for(const [i,ring] of s.seal.children.entries()){
   ring.rotation.z=s.clock*(i===1?-.21:.16)
   ring.material.opacity=.53+.22*Math.sin(s.clock*2+i)
  }
  s.motes.position.y=1+Math.sin(s.clock*.73)*.6;s.motes.position.x=Math.sin(s.clock*.31)
  locomotion(dt,0,0)
  shadow.scale.set(.67,.32,1)
  const bones=parts.head[0].mesh.skeleton.bones
  const base=bones.map(b=>b.quaternion.clone()),hips=gestures.rig.Hips,origin=hips.position.clone()
  const body=actor.children[0]
  poseSeated(body,(.735-body.position.y)/scale)
  const head=gestures.rig.Head,spine=gestures.rig.Spine
  const sigh=c==='sigh'
  if(sigh){
   const caption=epScreen.querySelector('.epLocation')
   caption.classList.add('epSigh');caption.textContent='はぁぁぁ……'
   caption.hidden=t<1.25||t>3.85
  }
  const inhale=sigh?sweep(t,.24,1.21)*(1-sweep(t,1.24,2.08)):0
  const exhale=sigh?sweep(t,1.23,2.37):0
  spine.rotateX(-.085-.13*inhale+.36*exhale)
  head.rotateX((s.index<visit?-.13:.03)-.15*inhale+.28*exhale)
  head.rotateZ(.05*Math.sin(s.clock*1.42))
  if(c==='holiday')head.rotateX(-.24*Math.sin(Math.PI*sweep(t,0,2.9)))
  if(sigh&&t>1.23&&!s.sound){
   s.sound=true
   const sound=clipsFX.breath.cloneNode()
   sound.volume=clipsFX.breath.volume*.62;sound.playbackRate=.84
   if(sound.volume)sound.play().catch(()=>{})
  }
  switch(c){
   case 'summer':
    fade=1-sweep(t,0,1);view([-3.7+.7*u,2.08,12.9-1.8*u],[.12,2.4,-4],55);break
   case 'ward':view([-1.8,1.59,-.15],[0,2.19,5.51],58);break
   case 'steps':view([.4,1.07,-2.39],[0,1.48,4],51);break
   case 'unit':case 'ask':case 'threat':
    view([.4,1.63,-1.56+u*.29],[0,1.3,1.36],c==='threat'?29:35);break
   case 'friend':case 'visit':case 'refuse':
    view([-.65,1.43,-5.83],[.68,1.23,-7.14],39);break
   case 'sigh':
    view([1.01,1.38,-5.41-u*.19],[.68,1.23,-7.14],38)
    fade=sweep(t,3.47,5.24);break
   default:view([1.84-u*.27,1.58,-4.63],[.68,.99,-7.14],40)
  }
  renderer.render(s.shrine,cam)
  hips.position.copy(origin)
  bones.forEach((bone,i)=>bone.quaternion.copy(base[i]))
 }
 epScreen.querySelector('.epShade').style.opacity=fade
}

// The clone who stayed at the gate is the only girl on the apartment set.
const epilogue={index:0,time:0,waiting:false}
const morningScenes=[
 ['breakfast',4.8,'父親','日和、やっとだな。今日から父さんは仕事、お前は学校だ。'],
 ['smile',4.6,'父親','二人そろって朝から大忙しだ。こんな当たり前のことが、嬉しいもんだなあ。'],
 ['goodbye',0,'父親','じゃあ、父さんは先に出てるぞ。鍵、忘れるなよ。'],
 ['first',3.7],
 ['quiet',2.2],
 ['think',5.9],
 ['call',4.6,'父親　／　玄関の外','日和！　どうした？　遅れるぞ！'],
 ['restore',1.35],
 ['answer',2.9,'日和','……うん！　今、行くね。'],
 ['leave',6.2]
]
const epScreen=document.createElement('div')
epScreen.id='epilogue'
epScreen.hidden=true
epScreen.innerHTML='<div class="chapterEnd" hidden><span>最終話</span><b>完</b></div><div class="epLocation">立花家　／　朝</div><div class="epShade"></div><div class="storyFin" hidden><span>狐影</span><b>完</b></div>'
document.body.append(epScreen)
const epStyle=document.createElement('style')
epStyle.textContent=`
#epilogue{position:fixed;inset:0;z-index:110;pointer-events:none;color:#fff;box-shadow:inset 0 0 10vw #34180038;font:600 clamp(14px,2.24vh,34px)/1.65 "Yu Gothic",Meiryo,sans-serif}
#epilogue[hidden],#epilogue [hidden]{display:none!important}
#epilogue .epLocation{position:absolute;left:6%;top:10%;letter-spacing:.22em;border-left:3px solid #ffbb86;padding:.3em 1em;background:linear-gradient(90deg,#181820da,transparent);text-shadow:0 1px 4px #23170e}
#epilogue .epLocation.epSigh{inset:auto 0 11%;text-align:center;font:600 clamp(20px,3.4vh,36px) "Yu Mincho",serif;color:white;text-shadow:0 1px 4px black,0 1px 10px #402310;background:none;border:0}
body.wardFilm #conversation[data-scene="news"]{bottom:1.5vh;background:linear-gradient(115deg,#081931fa,#112b45fa);padding:1.7vh 3vw;border-top:2px solid #85defe}
#conversation[data-scene="news"] #talkName{font-size:min(2.1vw,3.2vh);color:#a4deff}
#conversation[data-scene="news"] #talkLine{font-size:min(2.2vw,3.4vh);min-height:0;margin:1vh 0;line-height:1.46}
#conversation[data-scene="news"] button{padding:1vh 3vw;font-size:min(2.3vw,3.3vh)}
#conversation[data-scene="news"] #talkActions{font-size:min(2vw,3vh)}
#epilogue .chapterEnd,#epilogue .storyFin{position:absolute;inset:0;background:radial-gradient(ellipse at center,#211a24,#08080c 73%);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:6vh;font-family:"Yu Mincho","Hiragino Mincho ProN",serif;color:#fff5e2}
#epilogue .chapterEnd span{font-size:clamp(42px,min(12vh,18vw),140px);letter-spacing:.24em;text-indent:.24em}
#epilogue .storyFin span{font-size:clamp(62px,15vh,180px);letter-spacing:.22em;text-indent:.22em;text-shadow:0 0 .5em #ffb8844a}
#epilogue .chapterEnd b,#epilogue .storyFin b{font-size:clamp(28px,6vh,78px);border:3px double #dc6451;color:#ff8169;line-height:1;padding:.18em;transform:rotate(-5deg)}
#epilogue .epShade{position:absolute;inset:0;background:#08080c;opacity:0}
`
document.head.append(epStyle)
async function prepareEpilogue(){
 const e=epilogue
 if(e.ready)return
 const [model]=await Promise.all([fatherModel(),prepareAfterword()])
 const girl=e.girl={...hiyoriParts}
 createDouble(girl,0);dress(girl);girl.ring.visible=false;girl.root.visible=false
 girl.actions.Walk.paused=girl.actions.Run.paused=false
 const dad=e.dad=pedestrianRig(model.create(),...['Walk','Run'].map(n=>T.AnimationClip.findByName(model.animations,n)))
 dad.head=dad.body.getObjectByName('Head')
 dad.rest=dad.head.quaternion.clone()
 const shade=shadow.clone()
 shade.position.set(0,.025,0);shade.visible=true;dad.body.add(shade)
 const portraits=e.portraits=new T.Scene()
 portraits.background=new T.Color(0x304356)
 const key=new T.DirectionalLight(0xffeee2,1.8)
 key.position.set(-1,3,4)
 portraits.add(new T.HemisphereLight(0xe2efff,0xb3b2b0,1.78),key)
 e.ready=true
}
function startEpilogue(part='epilogue',showChapterEnd=false){
 const e=epilogue
 saveFifth(part)
 fifth.mode='epilogue';fifth.hold=0
 document.body.classList.add('wardFilm')
 if(lastGate.active)leaveLastGate()
 e.look={head:parts.head[active.head].id,outfit:parts.outfit[active.outfit].id}
 e.index=-1;e.time=0;e.waiting=false
 actor.visible=shadow.visible=crossing.ally.root.visible=false
 setCityNight(false);setFinalGate(1)
 const card=epScreen.querySelector('.chapterEnd')
 card.hidden=true
 if(part==='epilogue'&&showChapterEnd){
  epScreen.hidden=false
  epScreen.querySelector('.epLocation').hidden=true
  epScreen.querySelector('.storyFin').hidden=true
  card.hidden=false
  epScreen.querySelector('.epShade').style.opacity=1
  card.style.zIndex='1'
  card.style.opacity=0
 }else if(part==='epilogue')nextEpShot()
 else beginAfterword(part)
 last=performance.now()
}
function epTalk(name,words){
 epilogue.waiting=true
 startEncounter(epilogue,[[name,words,'epTalk']],()=>{
  epilogue.waiting=false
  nextEpShot()
 })
}
function newsReel(b,t,dt){
 const e=epilogue,u=clamp(t/b.duration,0,1)
 showBulletin(e.index,t)
 switch(b.shot){
 case 'camp':{
  if(!e.camp){
   const jail=e.camp={body:new T.Group(),number:'120'}
   buildCell(jail)
   jail.doc.visible=false;jail.door.position.x=1.45
  }
  storyView(new V(-2.95+1.3*u,1.52,1.85),new V(.22,1.17,-.96),54)
  renderer.render(e.camp.stage,cam);break
 }
 case 'lab':
  storyView(new V(-13+u*5,5.4+u*1.2,17),new V(-.5,4.7,1.6),48)
  renderer.render(scene,cam);break
 case 'wanted':{
  const a=afterword.son
  if(actor.parent!==e.portraits){
   wardLook({head:'fox',outfit:'sakura'})
   e.portraits.add(actor,a.root)
   a.root.rotation.y=-.1;a.root.visible=true;a.mixer?.update(0)
   actor.visible=true;actor.rotation.y=.12
   locomotion(0,0,0)
  }
  storyView(new V(0,1.335,2.1),new V(0,1.335,0),31)
  const x=.36*cam.aspect*2.1*Math.tan(cam.fov*Math.PI/360)
  p.set(-x,0,0);a.root.position.set(x,-.047,0)
  renderer.render(e.portraits,cam);break
 }
 case 'last':
  // Frame the anonymous stretch of road past the checkpoint.
  storyView(new V(-.86,1.86,-74.1-u*4.6),new V(1.2,1.53,-99),36)
  renderer.render(scene,cam);break
 }
}
function epStep(person,d,male){
 if(!d)return
 person.stride=(person.stride||0)+d
 person.left=(person.left??.18)-d
 if(person.left>0)return
 person.left+=male?.63:.56;person.side=1-(person.side||0)
 const step=pedestrianSteps[person.side+(male?2:0)]
 step.volume=config.vol.master*config.vol.steps*.76/10000
 step.playbackRate=male?.87:1.04
 if(step.volume){step.currentTime=0;step.play().catch(()=>{})}
}
function apartmentMorning(){
 const e=epilogue,{girl,dad}=e
 const r=e.room??=buildHomeArt()
 if(!e.sun){
  e.sun=new T.DirectionalLight(0xffdfb6,1.05)
  e.sun.position.set(-2,2,-3)
  const glow=new T.Mesh(new T.PlaneGeometry(1.01,2.08),new T.MeshBasicMaterial({color:0xffecc6}))
  glow.position.set(1.84,1.062,-2.85)
  r.stage.add(glow,e.sun)
 }
 r.hinge.rotation.y=0;r.stage.add(girl.root,dad.body,smoke)
 dad.walk.reset().play().setEffectiveWeight(0);dad.walk.paused=true
 putSiege(dad.body,1.48,-1.32,-.91)
 putSiege(girl.root,-.23,.06,2.25)
 girl.live=true;Object.assign(girl,hiyoriParts);dress(girl)
 girl.actions.Walk.paused=true
 girl.actions.Idle.setEffectiveWeight(1)
 girl.actions.Run.setEffectiveWeight(0);girl.actions.Walk.setEffectiveWeight(0)
 e.change=false;e.head=girl.sk.getBoneByName('Head')
 epScreen.hidden=false
}
function nextEpShot(){
 const e=epilogue
 e.index++;e.time=0
 const b=bulletins[e.index]
 if(b){
  conversation.dataset.scene='news'
  newsReel(b,0,0)
  epTalk('連邦ニュース　／　'+b.headline,b.text.replace('\n',''))
  return
 }
 if(e.index===bulletins.length){delete conversation.dataset.scene;hideBulletin();apartmentMorning()}
 const line=morningScenes[e.index-bulletins.length]
 if(!line)return beginAfterword('epFamily')
 const [shot,,name,words]=line
 e.latch=false;e.close=false
 epScreen.querySelector('.epLocation').hidden=shot!=='breakfast'
 if(name)epTalk(name,words)
}
function finishEpilogue(){
 const e=epilogue
 epScreen.hidden=true
 renderer.clear()
 scene.add(actor,shadow,smoke,crossing.ally.root)
 actor.visible=shadow.visible=true
 wardLook(e.look.head==='fox'?hiyoriLook:e.look)
 setCityNight(freeNight)
 fifth.mode='crossing'
 showCrossingClear()
}
function morningFrame(shot,t,dt,now){
 const e=epilogue,{girl,dad,room}=e,h=girl.root,d=dad.body
 const look=(eye,focus,fov)=>storyView(new V(...eye),new V(...focus),fov)
 let fade=0,nod=0,yaw=0
 const exit=(person,male,start,x,z,duration)=>{
  const o=male?d:h,origin=o.position.clone()
  const u=clamp((t-start)/duration,0,1)
  if(t>start-.4)fifthTurn(o,u>.64?Math.PI:Math.atan2(1.82-x,-2.97-z),dt)
  o.position.set(x+(1.82-x)*Math.min(1,u/.73),0,z+(-3.12-z)*u)
  const distance=o.position.distanceTo(origin)
  epStep(person,distance,male)
  const walk=male?person.walk:person.actions.Walk
  const weight=sweep(u,0,.1)
  walk.setEffectiveWeight(weight);walk.time=((person.stride||0)/(male?1.26:1.32)%1)*walk.getClip().duration
  if(!male)girl.actions.Idle.setEffectiveWeight(1-weight)
  o.visible=o.position.z> -2.89
  const swing=t-start-duration*.52
  if(swing>0&&!e.latch){e.latch=true;hearingSound('latch')}
  if(swing>duration*.48+.32&&!e.close){e.close=true;hearingSound('knock')}
  room.hinge.rotation.y=1.67*sweep(swing,0,.49)*(1-sweep(swing,duration*.48+.03,duration*.48+.45))
 }
 switch(shot){
 case 'breakfast':
  fade=1-sweep(t,0,.9)
  look([.92,1.51,2.72-.25*sweep(t,0,4)], [.52,1.08,-.49],45);break
 case 'smile':
  look([.15,1.48,-.13],[1.48,1.35,-1.32],37);break
 case 'goodbye':
 case 'first':
  if(shot==='first')exit(dad,true,.5,1.48,-1.32,1.69)
  look([.32,1.57,1.54],[1.72,1.12,-1.94],40);break
 case 'quiet':
  look([1.16,1.49,-1.69],[-.23,1.17,.06],42)
  nod=.18*sweep(t,.47,2.18);break
 case 'think':
 case 'restore':
 case 'call':{
  const think=shot==='think',age=think?t:5.9+t
  const m=sweep(age,0,5.8)
  look([.92-.22*m,1.52,-1.44+.28*m],[-.23,1.36,.06],36)
  if((think&&!e.change&&t>.51)||(shot==='restore'&&e.change&&t>.28)){
   e.change=think
   girl.head=think?parts.head.findIndex(k=>k.id==='fox'):hiyoriParts.head
   dress(girl);transformFX('head',girl)
  }
  nod=think?.18+.13*sweep(t,1.56,4.1):.31-.39*sweep(t,.1,.6)+.08*sweep(t,1.23,2.4)
  if(shot==='restore')nod=0
  yaw=think?-.22*sweep(t,1.5,3.4):-.22+.39*sweep(t,.18,.68)
  break
 }
 case 'answer':
  look([1.65,1.45,-1.55],[-.23,1.26,.06],31)
  nod=.14*Math.sin(Math.PI*sweep(t,0,.72));break
 case 'leave':
  exit(girl,false,.4,-.23,.06,2.59)
  look([.2,1.42,2.12],[1.28+.5*sweep(t,0,3),1.06,-1.53],43)
  fade=sweep(t,4.32,6.06);break
 }
 epScreen.querySelector('.epShade').style.opacity=fade
 if(d.visible){
  dad.head.quaternion.copy(dad.rest)
  dad.anim.update(dt)
  if(shot!=='first'||t<.43)dad.head.rotateX(.055*Math.sin(t*3))
 }
 girl.anim.update(dt)
 const rest=e.head.quaternion.clone()
 e.head.rotateX(nod);e.head.rotateY(yaw)
 tickFX(now)
 renderer.render(room.stage,cam)
 e.head.quaternion.copy(rest)
}
function epilogueFrame(now){
 const e=epilogue,dt=Math.min(.12,Math.max(0,(now-last)/1000))
 last=now
 if(afterword.active)return afterwordFrame(dt)
 const item=bulletins[e.index]
 e.time+=dt
 if(e.index===-1){
  const card=epScreen.querySelector('.chapterEnd')
  card.style.opacity=sweep(e.time,0,.55)*(1-sweep(e.time,2.55,3.1))
  if(e.time>=3.1){card.hidden=true;epScreen.hidden=true;epScreen.querySelector('.epShade').style.opacity=0;nextEpShot()}
  return
 }
 if(item)return newsReel(item,e.time,dt)
 const line=morningScenes[e.index-bulletins.length]
 if(!e.waiting&&e.time>=line[1]){nextEpShot();return}
 morningFrame(line[0],e.time,dt,now)
}

// Final mission. Keep the city navigation mesh, but not its patrol and post logic.
const epilogueParts=['epilogue','epFamily','epShrine']
const crossingChapters=['ivanClear','gateRun','gateArrival','gateHold','gateWin',...epilogueParts]
const crossing={active:false,hold:false,heavies:[],duration:120}
const crossingIntro=[
 ['妖狐','外に出られた……！　アモノフ、検問所はどっち？','lab'],
 ['アモノフ','北です。あの無線のあと、応援要請ばかりで指揮系統はめちゃくちゃっす。','friend'],
 ['妖狐','軍が混乱している今なら、検問所を抜けられるかもしれない。','lead'],
 ['アモノフ','母さん、逃げるときも、俺からの手紙を全部持っていこうとするんだろうな……。','friend'],
 ['妖狐','なら、手紙も一緒に持ってあげましょう。一刻も早く、お母さんを助けに行くわよ！','lab']
]
const crossingArrival=[
 ['アモノフ','……誰もいない。門を守る連中まで、よそに駆り出されたんすね。','empty'],
 ['妖狐','でもゲートは閉まってる。アモノフ、あの制御室に行って、ロックを解除してくれる？','door'],
 ['アモノフ','任せてください。手動に切り替えて……二分くらいかかります！','console'],
 ['軍用無線','北検問所に対象を確認！　全部隊、北へ急げ！　女狐を逃がすな、生け捕りにしろ！','incoming'],
 ['妖狐','もう追いついたの……！　アモノフ、こっちは私に任せて。二分、持ちこたえてみせる。','stand']
]
async function loadRotary(){
 if(soldierTemplates.rotary)return
 const parse=async id=>{
  const bytes=(await modelData(id))
  return (await new GLTFLoader().parseAsync(bytes.buffer,'')).scene
 }
 const [body,bound]=await Promise.all([parse('rotaryModel'),parse('rotaryBound')])
 soldierTemplates.rotary=body
 bound.name='rotary';bound.visible=false;cut.enemy.add(bound)
}
function detachFighter(g){
 scene.remove(g.root,g.trace,g.flashMesh)
}
function attachFighter(g){
 scene.add(g.root,g.trace,g.flashMesh)
}
async function enterCrossing(part){
 const b=crossing
 saveFifth(part)
 await stageLoad(fifthTitle(),async()=>{
  if(part==='gateArrival'||part==='gateHold')await loadRotary()
  if(!b.active){
   b.active=true;b.original=guards.slice()
   b.heading=document.querySelector('header div').innerHTML
   b.loss=overScreen.querySelector('small').textContent
   for(const g of b.original)detachFighter(g)
   guards.length=0
   if(!b.ally){
    const a=b.ally=createSoldier(6800,copySoldier(soldierTemplates.rifle))
    a.equip('baton');a.ally=true;a.tag=amonovTag();a.root.add(a.tag)
   }
  }
  b.hold=part==='gateHold'||part==='gateArrival'||part==='gateWin'||epilogueParts.includes(part)
  resetCrossing(part)
  if(part==='gateWin')await stageLastGate()
  if(epilogueParts.includes(part))await prepareEpilogue()
 })
 if(part==='ivanClear')crossingFilm(crossingIntro,()=>beginCrossingPlay(false))
 if(part==='gateArrival')crossingFilm(crossingArrival,()=>beginCrossingPlay(true))
 if(part==='gateWin')crossingFilm(lastGateLines,()=>startEpilogue('epilogue',true))
 if(epilogueParts.includes(part))startEpilogue(part)
}
function resetCrossing(part=''){
 const b=crossing,a=b.ally
 clearStoryEffects();resetCitizens();resetMotion();resetLife()
 for(const g of guards)detachFighter(g)
 guards.length=0;detachFighter(a);attachFighter(a)
 setFinalGate(0)
 cooldown.fill(0);updateBar()
 keys={};queued=false;autoAttack=scattering=false;following=true
 for(const m of materials)m.opacity=1
 if(!b.hold)wardLook(risaLook)
 putSiege(actor,b.hold?-.65:-2.25,b.hold?-67.65:10.55,b.hold?Math.PI:Math.PI/2)
 a.fresh(b.hold?new V(.92,0,-67.5):new V(-.57,0,10.6),b.hold?Math.PI:-Math.PI/2)
 a.hp=Infinity;a.returning=false;a.tag.visible=false;a.stateTo('patrol')
 byId('amonovKey').hidden=true
 byId('sightAlert').hidden=true
 Object.assign(commandNet,{mode:'attack',heroKnown:true,time:0,reportUntil:0,waves:[],incoming:[],losses:[],searchers:[],deployed:0,replacements:0,waveCount:0})
 commandNet.last.copy(p)
 if(part==='gateArrival'||part==='ivanClear'||part==='gateWin'||epilogueParts.includes(part))return
 beginCrossingPlay(b.hold)
}
function crossingFilm(lines,finish){
 fifth.mode='crossing'
 document.body.classList.add('wardFilm')
 startEncounter(crossing,lines,finish)
}
function beginCrossingPlay(hold){
 const b=crossing,a=b.ally
 fifth.mode='';document.body.classList.remove('wardFilm')
 saveFifth(hold?'gateHold':'gateRun')
 b.left=b.duration;b.lastSecond=-1;b.navFrom=null
 document.querySelector('header div').innerHTML='<small>最終話　 /　 SECTOR 07</small><br>'+(hold?'ゲート解除まで生き残れ':'北検問所に向かえ')
 overScreen.querySelector('small').textContent=hold?'検問所の防衛から再開':'研究所前から再開'
 if(hold)detachFighter(a)
 else{a.tag.visible=true;a.stateTo('fight')}
 byId('amonovKey').hidden=hold
 byId('radar').setAttribute('aria-expanded','false')
 byId('gateTask').hidden=false
 yaw=hold?Math.PI:Math.PI/2;actor.rotation.y=yaw+Math.PI
 pitch=.13;dist=3.6;goal=zoom=1
 if(!guards.length)prepareCrossingTeam(hold)
 for(const g of guards)g.previous.copy(g.pos)
 updateGuardPanel();advanceCrossing(0)
 last=start=performance.now();count=0
}
function prepareCrossingTeam(hold){
 const b=crossing,teams=patrols.length
 for(let i=0;i<teams;i++){
  const group=soldierPool.slice(i*4,i*4+4)
  equipTeam(group)
  if(hold&&i%2===0){
   const slot=group.findIndex(g=>group.some(h=>h!==g&&h.kind===g.kind))
   const heavy=b.heavies[i]??=createSoldier(6900+i,copySoldier(soldierTemplates.rotary),'rotary')
   group[slot]=heavy
  }
  for(const g of group){
   g.team={id:i};g.hp=0;g.root.visible=false;g.state='absent'
   guards.push(g);attachFighter(g)
  }
 }
 for(const [i,g] of guards.entries())deployCrossing(g,i)
}
function deployCrossing(g,index=-1){
 const b=crossing
 const open=q=>passable(q,q)&&q.distanceToSquared(p)>100&&
  (b.hold||q.z>-55)&&guards.every(h=>!h.hp||h.pos.distanceToSquared(q)>1.35)
 let spawn
 if(index>=0){
  const team=Math.floor(index/4)
  if(b.hold){
   const x=[-1.95,-.65,.65,1.95][index%4]
   spawn=new V(x,0,-48+team*2.7)
  }else{
   const [x,z]=[[-18,18],[18,18],[-18,0],[18,-18],[-18,-18],[0,42],[42,0],[-42,18]][team]
   spawn=slotAt(new V(x,0,z),index%4)
  }
 }
 if(!spawn||!open(spawn)){
  spawn=null
  const seed=Math.random()*Math.PI*2
  for(let i=0;i<120;i++){
   const radius=20+(i%13),angle=seed+i*2.39996
   const q=new V(p.x+radius*Math.sin(angle),0,p.z+radius*Math.cos(angle))
   if(!open(q))continue
   spawn=q
   if(clearPath3(q.clone().setY(1.6),heroPoint(1.4)))break
  }
  if(!spawn)spawn=streets.find(open)
 }
 if(!spawn)return
 g.fresh(spawn,Math.atan2(p.x-spawn.x,p.z-spawn.z))
 g.recognized=true;g.stateTo('chase')
}
function tickCrossing(dt){
 const b=crossing,n=commandNet
 if(life.down||fifth.mode)return
 n.mode='attack';n.heroKnown=true;n.time+=dt;n.last.copy(p)
 if(!b.hold)tickAmonov(dt,b.ally)
 tickPursuingEnemies(dt,true)
 if(life.down)return
 for(const g of guards){
  if(g.state==='absent')deployCrossing(g)
  g.animate(dt)
 }
 updateGuardPanel()
}
function advanceCrossing(elapsed){
 const b=crossing
 if(b.hold){
  b.left-=Math.min(elapsed,.25)
  if(b.left<1e-8)b.left=0
  const sec=Math.ceil(b.left)
  if(sec!==b.lastSecond){
   b.lastSecond=sec
   byId('gateTask').classList.toggle('urgent',sec<=15)
   byId('gateTask').innerHTML='<span>ゲート解除まで</span><strong>'+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')+'</strong>'
  }
  if(b.left>0)return false
  byId('gateTask').hidden=true
  void enterCrossing('gateWin')
  return true
 }
 const dx=-p.x,dz=-68-p.z,d=Math.hypot(dx,dz)
 if(d<=5.4&&Math.abs(p.x)<5.4){
  byId('gateTask').hidden=true
  void enterCrossing('gateArrival')
  return true
 }
 const meters=Math.ceil(d)
 if(meters!==b.lastSecond){
  b.lastSecond=meters
  byId('gateTask').classList.remove('urgent')
  byId('gateTask').innerHTML='<b id="gateWay">↑</b>北検問所まで <strong>'+meters+' m</strong>'
 }
 // Point along a walkable street, keeping the distance to the gate as the crow flies.
 if(!b.navFrom||b.navFrom.distanceToSquared(p)>.16||b.navTo.distanceToSquared(p)<.16){
  const gate=new V(0,0,-68)
  b.navFrom=p.clone()
  updateRoutes(gate)
  b.navTo=waypoint(p,gate)||gate
 }
 byId('gateWay').style.transform='rotate('+(yaw-Math.atan2(p.x-b.navTo.x,p.z-b.navTo.z))+'rad)'
 return false
}
function leaveCrossing(){
 const b=crossing
 leaveLastGate()
 b.active=false;b.hold=false;fifth.mode=''
 document.body.classList.remove('wardFilm')
 byId('gateTask').hidden=byId('amonovKey').hidden=true
 setFinalGate(0)
 clearStoryEffects()
 for(const g of guards)detachFighter(g)
 detachFighter(b.ally)
 guards.splice(0,guards.length,...b.original)
 for(const g of guards)attachFighter(g)
 if(patrols.length!==guardRules.teamCount)resizePatrols(guardRules.teamCount)
 document.querySelector('header div').innerHTML=b.heading
 overScreen.querySelector('small').textContent=b.loss
}

function crossingCue(){
 const f=fifth,c=f.cue
 if(lastGate.active)return lastGateCue(c)
 f.hold=({empty:1.22,console:2.61,incoming:2.2})[c]||0
 if(c==='incoming'){
  hearingSound('radio')
  prepareCrossingTeam(true)
  for(const g of guards){
   g.endZ=g.pos.z
   const start=g.pos.clone();start.z+=6.07
   if(passable(g.pos,start))g.pos.z=start.z
  }
 }
 if(c==='console')crossing.doorSound=false
}
function crossingFrame(dt){
 if(byId('gateClear').open)return
 if(lastGate.active)return lastGateFrame(dt)
 const b=crossing,a=b.ally,c=fifth.cue,t=fifth.age,u=sweep(t,0,3.5)
 const ax=a.pos.x,az=a.pos.z,px=p.x,pz=p.z,old=phase
 const shot=(x,y,z,tx,ty,tz,fov)=>storyView(new V(x,y,z),new V(tx,ty,tz),fov)
 switch(c){
 case 'lab':shot(-1.56,1.75,13.62,-1.43,1.08,10.55,43);break
 case 'friend':shot(-1.98,1.62,11.83-u*.19,-.57,1.32,10.6,39);break
 case 'lead':shot(-.98,1.54,11.74,-2.25,1.27,10.55,38);break
 case 'empty':shot(-.5,2.95,-61.93-u*1.24,1.5,1.06,-71,52);break
 case 'door':
  fifthTurn(actor,1.48,dt);fifthTurn(a.root,-1.69,dt)
  shot(.08,1.62,-64.96,.1,1.17,-67.58,47);break
 case 'console':{
  const q=sweep(t,.15,2.58)
  if(t>2.32&&!b.doorSound){b.doorSound=true;hearingSound('latch')}
  a.state='chase'
  a.pos.set(.92+4.85*q,0,-67.5-1.79*q*q*q)
  fifthTurn(a.root,1.57+1.56*sweep(t,1.65,2.48),dt)
  shot(1.3+2.48*q,1.71,-64.42-q*.55,a.pos.x+.95-.64*q,1.15,a.pos.z-.26,49)
  break
 }
 case 'incoming':
  a.root.visible=false
  fifthTurn(actor,0,dt)
  for(const g of guards){
   const z=g.pos.z
   g.pos.z=Math.max(g.endZ,z-dt*3.3)
   g.motion.tick(dt,0,g.pos.z-z)
  }
  shot(-1.06,1.88,-54.77-1.4*u,0,1.16,-47,37);break
 case 'stand':shot(.41,1.49,-65.95-u*.18,-.65,1.3,-67.65,38);break
 }
 const travel=Math.hypot(p.x-px,p.z-pz)
 locomotion(dt,travel/(dt||1),travel);footsteps(old,travel)
 if(a.root.visible)a.motion.tick(dt,a.pos.x-ax,a.pos.z-az)
 renderer.render(scene,cam)
}
function showCrossingClear(){
 saveFifth('storyClear')
 grantEndOutfit()
 const card=byId('gateClear')
 card.showModal()
 byId('gateFree').focus()
}
function completeCrossing(title){
 byId('gateClear').close()
 leaveCrossing()
 if(replayState&&!title)return endReplay()
 if(title)restartGame(true)
 else reset(true)
}
byId('gateFree').onclick=()=>completeCrossing(false)
byId('gateTitle').onclick=()=>completeCrossing(true)
byId('gateClear').oncancel=e=>e.preventDefault()


const visit={room:null,cache:{},hospital:{label:'病院'},lab:{label:'研究所'}}
function visitEntrance(){
 if(fifth.state!=='storyClear'||checkpoint!=='city'||replayState||atTitle||life.down||commandNet.mode!=='patrol')return
 const outfit=parts.outfit[active.outfit].id
 if(outfit===surgeonLook.outfit&&nearFifthDoor())return visit.lab
 if(outfit===risaLook.outfit&&Math.abs(p.x-CLINIC.x-.55)<2.35&&p.z>CLINIC.z+5.3&&p.z<CLINIC.z+10.4)return visit.hospital
}
function makeVisitRoom(id){
 let stage,layout=[],size,ceiling
 const boxes=[]
 const box=(x,z,X,Z,h=5)=>boxes.push(new T.Box3(new V(x,0,z),new V(X,h,Z)))
 if(id==='hospital'){
  const art=buildWardArt(true)
  stage=art.stage;layout=art.layout;size=20;ceiling=3.45
 }else if(id==='lab'){
  if(!lab.layout.length)planLab()
  stage=new T.Scene();stage.background=new T.Color(0x38444a)
  stage.add(buildLabArt(lab.layout));layout=lab.layout;size=25;ceiling=4.1
 }else if(id==='cell'){
  const set={body:new T.Group()}
  buildCell(set);stage=set.stage;set.doc.visible=false;set.door.position.x=1.7
  size=8;ceiling=4.8
  box(-5,-5,8,-4.14);box(-5,4.02,8,5)
  box(-5,-5,-4.26,5);box(-5,-5,-2.38,0);box(2.38,-5,8,0)
  box(-5,-.12,-.79,.16);box(.79,-.12,8,.16)
  box(-2.4,-3.74,-1.39,-1.57,.74);box(1.85,-3.79,2.4,-3.14,1.12)
  box(2.94,0,8,1);box(2.94,3.28,8,4.2);box(7.62,0,8,4.2)
 }else{
  const room=buildFifthRoom()
  stage=room.stage;room.shutter.position.y=3.4;room.setLock(false);size=17.5;ceiling=5.45
 }
 for(const {x,z,w,d,h} of layout)box(x-w/2,z-d/2,x+w/2,z+d/2,h)
 for(const s of [-1,1]){
  box(s*size-.08,-size,s*size+.08,size)
  box(-size,s*size-.08,size,s*size+.08)
 }
 const solid=boxes.map(b=>b.clone().expandByScalar(bodyRadius))
 boxes.push(new T.Box3(new V(-size,ceiling,-size),new V(size,8,size)))
 if(id==='cell')boxes.push(new T.Box3(new V(-5,2.91,-5),new V(4.47,3.5,5)))
 return {id,stage,solid,boxes}
}
function visitRoom(id){
 const room=visit.cache[id]??=makeVisitRoom(id)
 const returning=!!visit.room
 if(!returning){
  visit.outside={pos:p.clone(),yaw,pitch,angle:actor.rotation.y}
  document.body.classList.add('atHome')
 }
 visit.room=room
 room.stage.add(actor,shadow)
 const [x,z,a]=id==='hospital'?[0,17,0]:id==='cell'?[2.55,2.1,Math.PI/2]:id==='basement'?[0,-14,Math.PI]:returning?[0,21,0]:[0,-21,Math.PI]
 resetMotion();keys={};queued=false;p.set(x,0,z);yaw=a;actor.rotation.y=a+Math.PI;pitch=.12;dist=3
 last=performance.now()
}
function leaveVisit(){
 const o=visit.outside
 visit.room=null;scene.add(actor,shadow);resetMotion();p.copy(o.pos)
 shadow.position.set(p.x,.024,p.z);actor.visible=true
 for(const m of materials)m.opacity=1
 yaw=o.yaw;pitch=o.pitch;actor.rotation.y=o.angle;keys={};homeHint.hidden=true
 document.body.classList.remove('atHome');last=performance.now()
}
function visitRoute(){
 const id=visit.room.id
 if(id==='lab'&&Math.abs(p.x)<2.2&&p.z>21)return p.x<0?'cell':'basement'
 if((id==='cell'&&p.x>2.8)||(id==='basement'&&Math.abs(p.x)<2.4&&p.z< -14.8))return 'lab'
 if(Math.abs(p.x)<2.35&&((id==='hospital'&&p.z>16.5)||(id==='lab'&&p.z< -21.5)))return 'city'
}
function visitKey(e){
 e.preventDefault()
 if(e.code==='KeyL'&&!e.repeat){
  const route=visitRoute()
  if(route==='city')leaveVisit()
  else if(route)visitRoom(route)
 }else keys[e.code]=true
}
function visitFrame(now){
 const room=visit.room,dt=clamp((now-last)/1000,0,.05);last=now
 if(pausePanel.open||prefs.open)return
 yaw+=(key('ArrowLeft')-key('ArrowRight'))*dt*2
 pitch=clamp(pitch+(key('ArrowDown')-key('ArrowUp'))*dt,-.68,1.05)
 move.set(key('KeyD')-key('KeyA'),0,key('KeyS')-key('KeyW')).normalize().applyAxisAngle(up,yaw).multiplyScalar(dt*speedLimit(dt))
 const x=p.x,z=p.z,prev=phase
 for(const axis of ['x','z']){
  const other=axis==='x'?'z':'x'
  let v=p[axis]+move[axis]
  for(const b of room.solid)if(p[other]>b.min[other]&&p[other]<b.max[other]&&v>b.min[axis]&&v<b.max[axis])v=move[axis]>0?b.min[axis]:b.max[axis]
  p[axis]=v
 }
 footY=surfaceY=room.id==='cell'?Math.max(0,(p.x-2.89)*.5):0
 const travel=Math.hypot(p.x-x,p.z-z)
 animateHero(dt,p.x-x,p.z-z,travel);footsteps(prev,travel)
 shadow.position.set(p.x,surfaceY+.024,p.z)
 ray.origin.copy(p);ray.origin.y=1.49+camLift
 ray.direction.set(0,0,1).applyEuler(new T.Euler(-pitch,yaw,0,'YXZ'))
 let limit=3.6*goal
 for(const b of room.boxes)if(ray.intersectBox(b,hit))limit=Math.min(limit,hit.distanceTo(ray.origin)-.12)
 if(ray.direction.y<0)limit=Math.min(limit,(ray.origin.y-footY-.16)/-ray.direction.y)
 dist=clamp(limit,.06,dist+dt*7)
 cam.position.copy(ray.origin).addScaledVector(ray.direction,dist);cam.rotation.set(-pitch,yaw,0,'YXZ')
 actor.visible=dist>.42
 for(const m of materials)m.opacity=clamp((dist-.42)/.75,0,1)
 const route=visitRoute()
 const labels={city:'街に戻る',lab:'研究所1階へ戻る',cell:'地下牢へ',basement:'地下室へ'}
 const tips={lab:'研究所 1階　／　北端：出口　南端の階段：西側は地下牢・東側は地下室',hospital:'病院　／　南端の正面玄関から退館',cell:'地下牢　／　東の階段から1階へ',basement:'地下室　／　北のシャッターから1階へ'}
 homeHint.hidden=false
 homeHint.textContent=route?'['+binding('KeyL')+'] '+labels[route]+(route==='cell'||route==='basement'?'　／　階段の左右で行き先を変更':''):tips[room.id]
 renderer.render(room.stage,cam)
}

const shadow=new T.Mesh(new T.CircleGeometry(.43,24),new T.MeshBasicMaterial({color:0x101522,transparent:true,opacity:.52}))
shadow.rotation.x=-Math.PI/2;scene.add(shadow)
let yaw,pitch,dist,keys={}
let zoom=1,goal=1
function reset(retrying=false){
 if(crossing.active)return resetCrossing()
 if(fifthFight.active)return resetFifthFight()
 if(wardFight.active)return resetWardFight()
 if(pursuit.active)return resetPursuit()
 if(episode.phase==='lab')return resetLab()
 if(episode.phase==='escape')return resetEscape()
 if(episode.active)return startEpisode()
 byId('radar').setAttribute('aria-expanded','false');clearGrenades();resetLife();resetCast()
 resetCitizens()
 autoAttack=false;scattering=false;following=true
 clearSquad(retrying)
 actor.rotation.y=Math.PI;zoom=goal=1;resetMotion()
 p.copy(HOME_FRONT);resetGuard();actor.rotation.y=HOME_FACING;yaw=HOME_FACING;pitch=.075;dist=3.6;keys={}
}
reset()
window.addEventListener('keydown',raw=>{if(stageLoading)return; if(byId('gateClear').open){moveMenuFocus(raw,[byId('gateFree'),byId('gateTitle')]);return} if(wardFight.mode==='raid'){raw.preventDefault();if(!raw.repeat&&['Escape','Enter','NumpadEnter'].includes(raw.code))void finishRaid();return} if(encounter)return talkInput(raw);if(blueStory.mode)return cut.active?specialInput(raw):raw.preventDefault();if(fifth.mode)return raw.preventDefault();if(ward.active&&ward.mode!=='deliver')return ward.mode==='lost'?downKey(raw):cut.active?specialInput(raw):raw.preventDefault();if(risa.mode)return cut.active?specialInput(raw):raw.preventDefault();if(hearing.mode==='lost')return downKey(raw);if(hearing.mode&&hearing.mode!=='search'){raw.preventDefault();return}if(parkFinale.active)return cut.active?specialInput(raw):raw.preventDefault();if(storyLocked())return storyKey(raw);if(conversation.open)return talkInput(raw);if(life.down)return downKey(raw);if(cut.active)return specialInput(raw);if(settingsKey(raw))return;
 if(atTitle)return closet.open?outfitKey(inputEvent(raw)):titleKey(raw)
 if(pausePanel.open){
  if(raw.code==='Escape'){raw.preventDefault();if(!raw.repeat)resumeGame()}
  else moveMenuFocus(raw,[...pausePanel.querySelectorAll('button')])
  return
 }
 if(raw.code==='Escape'&&!menu.open&&!closet.open){raw.preventDefault();if(!raw.repeat)pauseGame();return}
 const e=inputEvent(raw)
 if(visit.room)return visitKey(e)
 if(home.active)return homeKey(e)
 if(ward.active&&!menu.open&&!closet.open){
  if(e.code==='KeyL')return
  if(e.code==='KeyZ'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();if(!e.repeat)wardCaught();return}
 }
 if(e.code==='KeyL'&&!closet.open&&!menu.open&&nearHome()){e.preventDefault();if(!e.repeat)tryHome();return}
 if(e.code==='KeyL'&&!menu.open&&!closet.open&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
  e.preventDefault()
  if(ready&&!e.repeat)talkToPost()
  return
 }
 if(e.code==='KeyZ'&&!menu.open&&!closet.open&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
  e.preventDefault()
  if(ready&&!e.repeat)tryTake()
  return
 }
 if(attackKey(e)||squadKey(e)||outfitKey(e))return
 if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&['KeyW','KeyA','KeyS','KeyD'].includes(e.code))e.preventDefault()
 command(e);keys[e.code]=true
},true)
window.addEventListener('keyup',e=>{
 checkRunInput(e,false)
 keys[logicalKey(physicalKey(e))]=false
},true)
onblur=()=>{keys={};queued=false;testHeld.clear()}
const canvas=renderer.domElement
canvas.addEventListener('wheel',e=>{
 if(stageLoading||blueStory.mode||fifth.mode||pursuit.intro||storyLocked()||conversation.open||pausePanel.open||atTitle||life.down||cut.active||e.ctrlKey||!e.deltaY)return
 e.preventDefault()
 const delta=e.deltaY*(e.deltaMode===1?24:e.deltaMode===2?400:1)
 goal=clamp(goal*Math.exp(clamp(delta,-500,500)*.0013),.42,1.8)
},{passive:false})
const clamp=T.MathUtils.clamp
const ray=new T.Ray(),hit=new V(),offset=new V(),up=new V(0,1,0),move=new V()
function supportAt(x,z){
 if(ward.active)return null
 let top=null
 for(const b of platforms){
  if(x<=b.min.x||x>=b.max.x||z<=b.min.z||z>=b.max.z)continue
  if(!top||b.topAt(x,z)>top.topAt(x,z))top=b
 }
 return top
}
function walk(axis,delta){
 if(!delta)return
 let v=clamp(p[axis]+delta,-walkLimit,walkLimit),other=axis==='x'?'z':'x'
 for(const b of (ward.active?ward.walls:fixedWalls))if(p[other]>b.min[other]&&p[other]<b.max[other]&&v>b.min[axis]&&v<b.max[axis])v=delta>0?b.min[axis]:b.max[axis]
 const x=axis==='x'?v:p.x,z=axis==='z'?v:p.z
 const b=supportAt(x,z)
 if(b&&!b.ramp&&b!==standingOn&&b.topAt(x,z)>footY+apexTolerance){
  // Stop at the side, or on a rising windscreen while still in flight.
  if(p[axis]<=b.min[axis])v=b.min[axis]
  else if(p[axis]>=b.max[axis])v=b.max[axis]
  else return
 }
 p[axis]=v
}
function stepHero(dt,dx,dz){
 // Short steps keep even a 15 m/s sprint from skipping a narrow barrier.
 const steps=Math.max(1,Math.ceil(dt*physicsHz)),h=dt/steps
 for(let i=0;i<steps;i++){
  let flight=h
  if(!airborne&&jumpTime>=0){
   const before=jumpTime
   jumpTime+=h
   if(before<.06&&jumpTime>=.06)playCue('jump')
   if(before<.2&&jumpTime>=.2){
    flight=jumpTime-.2
    airborne=true;standingOn=null
    verticalSpeed=launchSpeed=Math.sqrt(2*gravity*jumpHeight)
   }else if(jumpTime>=34/30)jumpTime=-1
  }
  if(airborne){
   footY+=flight*(verticalSpeed-.5*gravity*flight)
   verticalSpeed-=gravity*flight
   // Retime the airborne part of the authored clip around the actual apex.
   jumpTime=(16-10*clamp(verticalSpeed/launchSpeed,-.98,1))/30
  }
  dropBlend=Math.min(1,dropBlend+h*8)
  walk('x',dx/steps);walk('z',dz/steps)
  if(ward.active&&wardContact())return
  if(episode.phase==="lab"&&checkLabContact())return
  const floor=supportAt(p.x,p.z)
  surfaceY=floor?floor.topAt(p.x,p.z):0
  if(!airborne&&standingOn!==floor&&footY>surfaceY+.01){
   // Leaving a ledge starts a fall without another jump impulse.
   standingOn=null;airborne=true;verticalSpeed=0;dropBlend=0
   launchSpeed=Math.sqrt(2*gravity*(footY-surfaceY))
   jumpTime=16/30
  }
  if(airborne&&verticalSpeed<=0&&footY<=surfaceY+1e-6){
   airborne=false;verticalSpeed=0;jumpTime=26/30
   playCue('step3')
  }
  if(!airborne){standingOn=floor;footY=surfaceY}
 }
}
let last=performance.now(),start=last,count=0
const key=k=>keys[k]?1:0
function frame(now){
 updateCityScore(now)
 if(stageLoading){requestAnimationFrame(frame);return}
 if(blueStory.mode){blueFrame(now);requestAnimationFrame(frame);return}
 if(fifth.mode){fifthFrame(now);requestAnimationFrame(frame);return}
 if(wardFight.mode==='raid'){raidFrame(now);requestAnimationFrame(frame);return}
 if(ward.active){wardFrame(now);requestAnimationFrame(frame);return}
 if(visit.room){visitFrame(now);requestAnimationFrame(frame);return}
 if(home.active){homeFrame(now);requestAnimationFrame(frame);return}
 homeHint.hidden=!nearHome()||conversation.open||pausePanel.open||prefs.open||menu.open||closet.open
 if(!homeHint.hidden)homeHint.textContent=commandNet.mode==='attack'?'立花家　／　攻撃態勢中は入れません':active.head===hiyoriParts.head?'['+binding('KeyL')+'] 立花家に入る':'立花家　／　二つ結びの姿で入れます'
 hospitalGuide()
 fifthGuide()
 if(risaDestination()){requestAnimationFrame(frame);return}
 if(parkFinale.active){parkFinaleFrame(now);requestAnimationFrame(frame);return}
 if(encounter){renderTalk();requestAnimationFrame(frame);return}
 if(storyLocked()){storyFrame(now);requestAnimationFrame(frame);return}
 if(conversation.open&&((commandNet.mode!=='patrol'&&!speaker?.resident)||commandNet.mode==='attack'||life.down))endTalk()
 updatePostHint(now)
 updateTakePrompt()
 if(atTitle)return titleFrame(now)
 if(pausePanel.open){requestAnimationFrame(frame);return}
 if(prefs.open||closet.open||menu.open){
 if(clouds.length){tickFX(now);renderDistrict()}
 requestAnimationFrame(frame);return}
 const elapsed=Math.max(0,(now-last)/1000),dt=Math.min(elapsed,.05);last=now
 if(life.down){
  if(!overScreen.open)tickFall(dt,now)
  renderDistrict();requestAnimationFrame(frame);return
 }
 if(cut.active){advanceSpecial(dt);requestAnimationFrame(frame);return}
 yaw+=(key('ArrowLeft')-key('ArrowRight'))*dt*2
 pitch=clamp(pitch+(key('ArrowDown')-key('ArrowUp'))*dt,-.68,1.05)
 advanceCast(dt)
 if(cut.active){advanceSpecial(0);requestAnimationFrame(frame);return}
 move.set(key('KeyD')-key('KeyA'),0,key('KeyS')-key('KeyW')).normalize().applyAxisAngle(up,yaw).multiplyScalar(dt*speedLimit(dt))
 const x=p.x,z=p.z
 stepHero(dt,move.x,move.z)
 if(encounter){renderTalk();requestAnimationFrame(frame);return}
 if(episode.phase==='escape'&&p.x>=7.1){loadLab();requestAnimationFrame(frame);return}
 const travel=Math.hypot(p.x-x,p.z-z)
 const previousPhase=phase
 animateHero(dt,p.x-x,p.z-z,travel)
 footsteps(previousPhase,travel)
 shadow.position.set(p.x,surfaceY+.024,p.z)
 ray.origin.copy(p);ray.origin.y=1.49+camLift
 zoom+=(goal-zoom)*(1-Math.exp(-dt*16))
 const radius=3.6*zoom
 const fov=62+10*(zoom-1)
 if(Math.abs(cam.fov-fov)>.001){cam.fov=fov;cam.updateProjectionMatrix()}
 offset.set(.55*Math.sqrt(zoom),radius*Math.sin(pitch),radius*Math.cos(pitch)).applyAxisAngle(up,yaw)
 let limit=offset.length()
 ray.direction.copy(offset).normalize()
 if(ray.direction.y<0)limit=Math.min(limit,(ray.origin.y-.19)/-ray.direction.y)
 for(const b of occluders)if(ray.intersectBox(b,hit))limit=Math.min(limit,hit.distanceTo(ray.origin))
 dist=Math.min(limit,dist+dt*6)
 cam.position.copy(ray.origin).addScaledVector(ray.direction,dist)
 cam.rotation.set(-pitch,yaw,0,'YXZ')
 actor.visible=dist>.4
 for(const m of materials)m.opacity=clamp((dist-.4)/.85,0,1)
 // In the narrow stairwell, offset the camera along the corridor when
 // the side wall pushes it against the player. Keep the input yaw intact.
 if(episode.phase==='escape'&&p.x>2&&Math.abs(Math.cos(yaw))>.52&&dist<1.95){
  const blend=ease((p.x-2)/.96)*ease((1.95-dist)/.75)*ease((Math.abs(Math.cos(yaw))-.52)/.36)
  const eye=new V(p.x-2.62*zoom,Math.min(2.63,1.94+surfaceY*.36),2.12)
  cam.position.lerp(eye,blend)
  const facing=cam.quaternion.clone()
  cam.lookAt(p.x+.4,surfaceY+1.04,p.z)
  cam.quaternion.slerp(facing,1-blend)
  actor.visible=true
  for(const m of materials)m.opacity=Math.max(m.opacity,blend)
 }
 if(pursuit.active){updateDestination();if(parkFinale.active){requestAnimationFrame(frame);return}}
 if(crossing.active&&advanceCrossing(elapsed)){requestAnimationFrame(frame);return}
 tickSquad(dt);if(!crossing.active&&!episode.active&&!pursuit.active&&!wardFight.active&&!fifthFight.active)tickCitizens(dt);tickAttacks(dt)
 if(episode.phase==='lab')labPatrol(dt,elapsed)
 else if(episode.phase!=='escape')tickGuard(dt)
 if(stageLoading||blueStory.mode||(wardFight.active||fifthFight.active)&&encounter){requestAnimationFrame(frame);return}
 tickGrenades(dt);tickPower(dt);drawRadar(now);tickHits(dt);tickFX(now)
 if(!encounter&&conversation.open&&(life.down||nearbyPost()!==speaker))endTalk()
 if(conversation.open)renderTalk();else renderDistrict()
 count++
 if(now-start>=1000){document.querySelector('#fps').textContent=Math.round(count*1000/(now-start))+' FPS';start=now;count=0}
 requestAnimationFrame(frame)
}
loadHero().catch(e=>{console.error(e);byId('loading').innerHTML='<p>読み込みに失敗しました</p><button onclick="location.reload()">再試行</button>'})





}
