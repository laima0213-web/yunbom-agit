/* ===== 🎧 윤·봄 영어 듣기 — 아지트 안 영어 듣기방 =====
   확정 시안(work/agit-listening-mockup.png) 그대로.
   저장은 잎 경로만 쓴다 (기존 용돈·사자성어·영단어·어휘·수학퀴즈·쿠폰 기록과 겹치지 않는다).
     k1/listening/items/<storyId>   { n: 들은 횟수, last: 'YYYY-MM-DD', log: ['YYYY-MM-DD', ...] }
     k1/listening/time/<date>       그날 들은 시간(초, 숫자)
     k1/listening/goal              이번 주 목표 분 (기본 100)
   윤 = k1, 봄 = k2. 아이마다 완전히 따로 저장된다. */
'use strict';
(function () {
  var WC = ['일', '월', '화', '수', '목', '금', '토'];
  var COLORS = ['c-butter', 'c-sky', 'c-rose', 'c-green', 'c-aqua', 'c-coral', 'c-lav', 'c-mint', 'c-peach', 'c-plum', 'c-lime', 'c-blue'];

  /* ---------- 수록 이야기 (봄 12편 · 윤 12편 = 총 24편) ---------- */
  var STORIES = {
    /* 윤 (초5) — 학교·일상 회화 6편 + 모험·미스터리 6편 (각 10~12문장, 대화문 포함) */
    k1: [
      {
        id: 'y-dialog-new-student', emoji: '🏫', title: 'A New Student', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: '"Good morning, everyone. We have a new student today," says Ms. Kim.', ko: '"좋은 아침이에요, 여러분. 오늘 새 친구가 왔어요,"라고 김 선생님이 말해요.' },
          { en: '"Hello! My name is Leo. I\'m from Busan," says the new boy.', ko: '"안녕! 내 이름은 레오야. 부산에서 왔어,"라고 새 친구가 말해요.' },
          { en: '"Welcome, Leo! Please sit next to Yun," says Ms. Kim.', ko: '"레오, 환영해! 윤이 옆에 앉아 줘,"라고 김 선생님이 말해요.' },
          { en: '"Hi, Leo. I\'m Yun. Nice to meet you," I say.', ko: '"안녕, 레오. 나는 윤이야. 만나서 반가워,"라고 내가 말해요.' },
          { en: '"Nice to meet you, too. Can you show me around the school?" Leo asks.', ko: '"나도 반가워. 학교를 좀 구경시켜 줄 수 있어?"라고 레오가 물어요.' },
          { en: '"Sure! Our classroom is on the second floor," I say.', ko: '"그럼! 우리 교실은 2층에 있어,"라고 내가 말해요.' },
          { en: '"Where is the library?" Leo asks.', ko: '"도서관은 어디에 있어?"라고 레오가 물어요.' },
          { en: '"It\'s next to the music room. We go there every Thursday," I tell him.', ko: '"음악실 옆에 있어. 우리는 매주 목요일에 거기에 가,"라고 내가 알려 줘요.' },
          { en: 'At lunch, Leo sits with me and my friends.', ko: '점심시간에 레오는 나와 친구들 옆에 앉아요.' },
          { en: '"Do you like Korean food?" Minho asks.', ko: '"한국 음식 좋아해?"라고 민호가 물어요.' },
          { en: '"Yes! I love kimchi and bibimbap," Leo says with a smile.', ko: '"응! 김치랑 비빔밥을 정말 좋아해,"라고 레오가 웃으며 말해요.' },
          { en: 'By the end of the day, Leo is not new anymore. He is our friend!', ko: '하루가 끝날 무렵, 레오는 더 이상 새 친구가 아니에요. 우리의 친구가 됐어요!' }
        ]
      },
      {
        id: 'y-dialog-lunchtime', emoji: '🍱', title: 'Lunchtime Talk', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: 'The bell rings. It is lunchtime!', ko: '종이 울려요. 점심시간이에요!' },
          { en: '"Let\'s eat together," says Jina, holding her lunch box.', ko: '"같이 먹자,"라고 지나는 도시락을 들고 말해요.' },
          { en: '"What did you bring today?" I ask.', ko: '"오늘 뭐 가져왔어?"라고 내가 물어요.' },
          { en: '"I have rice, egg rolls, and strawberries," Jina says.', ko: '"나 밥이랑 달걀말이, 딸기 가져왔어,"라고 지나가 말해요.' },
          { en: '"Sounds yummy! I have kimchi fried rice," I say.', ko: '"맛있겠다! 나는 김치볶음밥 가져왔어,"라고 내가 말해요.' },
          { en: '"Can I try a little?" Jina asks.', ko: '"조금만 먹어 봐도 돼?"라고 지나가 물어요.' },
          { en: '"Sure, but you have to give me a strawberry," I joke.', ko: '"그럼, 대신 딸기 하나 줘야 해,"라고 내가 농담해요.' },
          { en: 'Jina laughs and gives me two strawberries.', ko: '지나는 웃으며 딸기 두 개를 줘요.' },
          { en: '"Mmm, this fried rice is so good!" she says.', ko: '"음, 이 볶음밥 진짜 맛있다!"라고 지나가 말해요.' },
          { en: '"Your strawberries are sweet too," I say.', ko: '"네 딸기도 달콤해,"라고 내가 말해요.' },
          { en: 'We finish our lunch and clean our desks.', ko: '우리는 점심을 다 먹고 책상을 깨끗이 정리해요.' },
          { en: '"Next time, I\'ll bring my mom\'s gimbap," Jina says.', ko: '"다음엔 우리 엄마가 만든 김밥 가져올게,"라고 지나가 말해요.' }
        ]
      },
      {
        id: 'y-dialog-school-day', emoji: '🎒', title: 'My School Day', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: 'I get to school at eight thirty.', ko: '나는 8시 30분에 학교에 도착해요.' },
          { en: 'First, we have Korean class.', ko: '먼저 국어 수업이 있어요.' },
          { en: '"Please open your books to page thirty," says our teacher.', ko: '"책 30쪽을 펴세요,"라고 선생님이 말씀하세요.' },
          { en: 'We read a story about a brave turtle.', ko: '우리는 용감한 거북이에 관한 이야기를 읽어요.' },
          { en: 'Next is math. Fractions are a little hard for me.', ko: '다음은 수학이에요. 분수는 나에게 조금 어려워요.' },
          { en: '"Don\'t worry. Let\'s solve it together," says my friend Hyun.', ko: '"걱정 마. 같이 풀어 보자,"라고 친구 현이가 말해요.' },
          { en: 'After math, we have P.E. in the gym.', ko: '수학이 끝나고 체육 시간에 체육관에 가요.' },
          { en: 'We play dodgeball, and my team wins!', ko: '우리는 피구를 하고, 우리 팀이 이겼어요!' },
          { en: '"Good game, everyone!" shouts the P.E. teacher.', ko: '"다들 수고했어!"라고 체육 선생님이 외쳐요.' },
          { en: 'Finally, we clean the classroom and go home.', ko: '마지막으로 교실을 청소하고 집에 가요.' },
          { en: '"See you tomorrow, Yun!" my friends say at the school gate.', ko: '"내일 봐, 윤아!"라고 친구들이 학교 문에서 말해요.' }
        ]
      },
      {
        id: 'y-dialog-library-day', emoji: '📚', title: 'Library Day', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: 'Every Friday, our class goes to the school library.', ko: '매주 금요일, 우리 반은 학교 도서관에 가요.' },
          { en: '"What kind of book do you want to borrow today?" asks the librarian.', ko: '"오늘은 어떤 책을 빌리고 싶니?"라고 사서 선생님이 물어요.' },
          { en: '"I want a mystery book," I say.', ko: '"미스터리 책을 빌리고 싶어요,"라고 내가 말해요.' },
          { en: '"How about this one? It\'s about a missing key," she says.', ko: '"이 책은 어때? 사라진 열쇠에 관한 이야기란다,"라고 선생님이 말해요.' },
          { en: '"That sounds exciting!" I say.', ko: '"재미있겠어요!"라고 내가 말해요.' },
          { en: 'My friend Sora chooses a book about space.', ko: '내 친구 소라는 우주에 관한 책을 골라요.' },
          { en: '"Did you know that Jupiter is the biggest planet?" she asks.', ko: '"목성이 가장 큰 행성이라는 거 알고 있었어?"라고 소라가 물어요.' },
          { en: '"No, I didn\'t. Tell me more!" I say.', ko: '"아니, 몰랐어. 더 알려 줘!"라고 내가 말해요.' },
          { en: 'We sit quietly and read for twenty minutes.', ko: '우리는 조용히 앉아서 20분 동안 책을 읽어요.' },
          { en: '"Lunch is in five minutes," says our teacher.', ko: '"점심시간까지 5분 남았어요,"라고 선생님이 말해요.' },
          { en: '"Can we borrow these books?" Sora and I ask.', ko: '"이 책들 빌려 가도 돼요?"라고 소라와 내가 물어요.' },
          { en: '"Of course. Just return them next Friday," says the librarian.', ko: '"그럼. 다음 주 금요일에 돌려주렴,"이라고 사서 선생님이 말해요.' }
        ]
      },
      {
        id: 'y-dialog-soccer', emoji: '⚽', title: 'After-School Soccer', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: '"Do you want to play soccer after school?" asks Junho.', ko: '"방과 후에 축구할래?"라고 준호가 물어요.' },
          { en: '"Sure! But I have to finish my homework first," I say.', ko: '"좋아! 그런데 숙제를 먼저 끝내야 해,"라고 내가 말해요.' },
          { en: '"Okay, I\'ll wait for you at the field," Junho says.', ko: '"그래, 운동장에서 기다릴게,"라고 준호가 말해요.' },
          { en: 'After homework, I run to the school field.', ko: '숙제를 끝내고 나는 학교 운동장으로 달려가요.' },
          { en: '"Yun, over here! You are on my team," shouts Junho.', ko: '"윤아, 이쪽이야! 너는 우리 팀이야,"라고 준호가 외쳐요.' },
          { en: '"Pass the ball!" I yell.', ko: '"공 이리 줘!"라고 내가 소리쳐요.' },
          { en: 'Junho kicks the ball to me, and I run fast.', ko: '준호가 나에게 공을 차 주고, 나는 빠르게 달려요.' },
          { en: '"Goal!" everyone shouts.', ko: '"골!"이라고 모두가 외쳐요.' },
          { en: '"Great shot, Yun!" says Junho with a high five.', ko: '"멋진 슛이야, 윤아!"라고 준호가 하이파이브를 하며 말해요.' },
          { en: 'The other team scores two goals after that.', ko: '그 뒤로 상대 팀이 두 골을 넣어요.' },
          { en: '"Good game! We\'ll win next time," I say.', ko: '"좋은 경기였어! 다음엔 우리가 이길 거야,"라고 내가 말해요.' },
          { en: 'We walk home together, tired but happy.', ko: '우리는 지쳤지만 행복한 마음으로 함께 집에 걸어가요.' }
        ]
      },
      {
        id: 'y-dialog-stationery', emoji: '🛍️', title: 'At the Stationery Shop', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: '"Mom, can I buy some notebooks?" I ask.', ko: '"엄마, 공책 좀 사도 돼요?"라고 내가 물어요.' },
          { en: '"Yes, but remember your budget is five thousand won," Mom says.', ko: '"그래, 하지만 용돈은 5천 원만 써야 해,"라고 엄마가 말해요.' },
          { en: 'I go to the stationery shop near our school.', ko: '나는 학교 근처 문구점에 가요.' },
          { en: '"Hello! Can I help you?" asks the shop owner.', ko: '"안녕! 뭘 찾으시니?"라고 문구점 주인이 물어요.' },
          { en: '"I need two notebooks and a pencil case," I say.', ko: '"공책 두 개와 필통이 필요해요,"라고 내가 말해요.' },
          { en: '"These notebooks are one thousand won each," she says.', ko: '"이 공책은 한 권에 천 원이란다,"라고 주인이 말해요.' },
          { en: '"Then I have three thousand won left," I think.', ko: '"그럼 3천 원이 남았네,"라고 나는 생각해요.' },
          { en: '"How much is this yellow pencil case?" I ask.', ko: '"이 노란 필통은 얼마예요?"라고 내가 물어요.' },
          { en: '"It\'s two thousand five hundred won," she says.', ko: '"2천 5백 원이란다,"라고 주인이 말해요.' },
          { en: '"I\'ll take it! Here is my money," I say.', ko: '"이걸로 살게요! 여기 돈이요,"라고 내가 말해요.' },
          { en: '"Thank you. Here is your change," says the shop owner.', ko: '"고맙다. 여기 거스름돈이란다,"라고 문구점 주인이 말해요.' },
          { en: 'I walk home with a big smile on my face.', ko: '나는 활짝 웃으며 집으로 걸어가요.' }
        ]
      },
      {
        id: 'y-story-lost-backpack', emoji: '🎒', title: 'The Lost Backpack', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: '"Hey, my backpack is gone!" shouts Mina after school.', ko: '"어머, 내 가방이 없어졌어!"라고 미나가 방과 후에 외쳐요.' },
          { en: '"Where did you last see it?" I ask.', ko: '"마지막으로 어디서 봤어?"라고 내가 물어요.' },
          { en: '"I put it under the tree during P.E.," she says.', ko: '"체육 시간에 나무 아래에 뒀어,"라고 미나가 말해요.' },
          { en: 'We run to the school yard and look around.', ko: '우리는 학교 운동장으로 달려가 주위를 둘러봐요.' },
          { en: '"Look! There are footprints in the mud," says Junho.', ko: '"봐! 진흙에 발자국이 있어,"라고 준호가 말해요.' },
          { en: 'The footprints lead to the old gym.', ko: '발자국은 오래된 체육관으로 이어져요.' },
          { en: '"The door is open. Let\'s look inside," I whisper.', ko: '"문이 열려 있어. 안을 들여다보자,"라고 내가 속삭여요.' },
          { en: 'In a corner, we find a small yellow notebook.', ko: '구석에서 우리는 작은 노란 공책을 발견해요.' },
          { en: '"Wait, this is my backpack\'s name tag!" says Mina.', ko: '"잠깐, 이건 내 가방에 달린 이름표야!"라고 미나가 말해요.' },
          { en: 'Suddenly, we hear a soft meow behind the gym.', ko: '갑자기 체육관 뒤에서 작은 야옹 소리가 들려요.' },
          { en: 'A tiny kitten is sleeping on Mina\'s backpack!', ko: '아기 고양이가 미나의 가방 위에서 자고 있었어요!' },
          { en: '"Mystery solved," we laugh. "The kitten just needed a warm bed."', ko: '"미스터리 해결!"이라고 우리는 웃어요. "아기 고양이는 따뜻한 잠자리가 필요했던 거야."' }
        ]
      },
      {
        id: 'y-story-secret-message', emoji: '🗝️', title: 'The Secret Message', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'On Monday morning, I find a folded note in my desk.', ko: '월요일 아침, 나는 책상 속에서 접힌 쪽지를 발견해요.' },
          { en: 'It says, "Meet me at the library after school. Come alone."', ko: '쪽지에는 "방과 후 도서관에서 만나. 혼자 와."라고 적혀 있어요.' },
          { en: '"Is this a joke?" I think.', ko: '"이거 장난인가?"라고 나는 생각해요.' },
          { en: 'After school, I walk to the library with a fast heartbeat.', ko: '방과 후, 나는 심장이 빨리 뛰는 채로 도서관에 가요.' },
          { en: 'Behind the last bookshelf, someone is waiting.', ko: '마지막 책장 뒤에서 누군가가 기다리고 있어요.' },
          { en: '"Surprise!" says my best friend Hyun, holding a box.', ko: '"짜잔!"이라고 내 가장 친한 친구 현이가 상자를 들고 말해요.' },
          { en: '"What is this?" I ask.', ko: '"이게 뭐야?"라고 내가 물어요.' },
          { en: '"Happy birthday! I wanted to give you a mystery to solve," he says.', ko: '"생일 축하해! 너한테 풀어 볼 미스터리를 선물하고 싶었어,"라고 현이가 말해요.' },
          { en: 'Inside the box is a puzzle and two tickets to the science museum.', ko: '상자 안에는 퍼즐과 과학관 입장권 두 장이 들어 있어요.' },
          { en: '"You have to solve the puzzle to find the tickets," Hyun smiles.', ko: '"입장권을 찾으려면 퍼즐을 풀어야 해,"라고 현이가 웃어요.' },
          { en: 'It takes me ten minutes, but I finally solve it.', ko: '10분이 걸렸지만, 나는 마침내 퍼즐을 풀어요.' },
          { en: '"Best birthday mystery ever!" I say.', ko: '"최고의 생일 미스터리야!"라고 내가 말해요.' }
        ]
      },
      {
        id: 'y-story-school-play', emoji: '🏫', title: 'The Big School Play', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'Our class is going to put on a school play next week.', ko: '우리 반은 다음 주에 학교 연극을 선보일 거예요.' },
          { en: '"Yun, would you like to play the detective?" asks Ms. Kim.', ko: '"윤아, 탐정 역할을 맡아 볼래?"라고 김 선생님이 물어요.' },
          { en: '"Me? I have never acted before," I say.', ko: '"저요? 저는 연기를 해 본 적이 없어요,"라고 내가 말해요.' },
          { en: '"That\'s okay. You just need to be brave and loud," she says.', ko: '"괜찮아. 용감하고 큰 목소리로 말하면 된단다,"라고 선생님이 말해요.' },
          { en: 'Every afternoon, we practice in the auditorium.', ko: '매일 오후, 우리는 강당에서 연습해요.' },
          { en: 'My friend Sora is the narrator, and Junho is the thief.', ko: '내 친구 소라는 해설을 맡고, 준호는 도둑을 맡아요.' },
          { en: '"I forgot my line again!" Junho groans.', ko: '"또 대사를 까먹었어!"라고 준호가 신음해요.' },
          { en: '"Don\'t worry. Say it with me," I tell him.', ko: '"걱정 마. 나랑 같이 말해 봐,"라고 내가 말해요.' },
          { en: 'On the day of the show, my hands are shaking.', ko: '공연 당일, 내 손이 떨려요.' },
          { en: 'Then the lights turn on, and I walk onto the stage.', ko: '그때 조명이 켜지고, 나는 무대 위로 걸어 나가요.' },
          { en: '"Who stole the golden key?" I shout clearly.', ko: '"누가 황금 열쇠를 훔쳤을까?"라고 나는 또렷하게 외쳐요.' },
          { en: 'Everyone claps loudly, and I feel like a real star.', ko: '모두가 크게 박수를 쳐 주고, 나는 진짜 배우가 된 기분이에요.' }
        ]
      },
      {
        id: 'y-story-midnight-clock', emoji: '🕰️', title: 'The Midnight Clock', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'One rainy evening, our old clock stops at twelve.', ko: '비 오는 어느 저녁, 우리 집 낡은 시계가 12시에 멈춰요.' },
          { en: '"Why does it always stop at this exact time?" asks my little sister.', ko: '"왜 항상 딱 이 시간에 멈추지?"라고 여동생이 물어요.' },
          { en: '"Maybe there is something inside," I say.', ko: '"어쩌면 안에 뭔가 있을지도 몰라,"라고 내가 말해요.' },
          { en: 'We carefully open the back of the clock.', ko: '우리는 조심조심 시계의 뒷면을 열어요.' },
          { en: 'A tiny key and a piece of paper fall out.', ko: '작은 열쇠와 종이 한 장이 떨어져요.' },
          { en: 'The paper says, "Open the small box under the stairs."', ko: '종이에는 "계단 아래 작은 상자를 열어 봐"라고 적혀 있어요.' },
          { en: '"Do you think this is a treasure hunt?" she whispers.', ko: '"이거 보물찾기인 것 같아?"라고 동생이 속삭여요.' },
          { en: 'Under the stairs, we find a dusty wooden box.', ko: '계단 아래에서 우리는 먼지 쌓인 나무 상자를 발견해요.' },
          { en: 'The tiny key fits the lock perfectly!', ko: '작은 열쇠가 자물쇠에 딱 맞아요!' },
          { en: 'Inside the box is a photo of our grandparents smiling.', ko: '상자 안에는 웃고 있는 할아버지와 할머니의 사진이 있어요.' },
          { en: 'On the back of the photo is a message: "Time brings good memories."', ko: '사진 뒷면에는 이렇게 적혀 있어요. "시간은 좋은 추억을 가져다준단다."' },
          { en: 'We put the photo in our living room and smile.', ko: '우리는 그 사진을 거실에 두고 미소를 지어요.' }
        ]
      },
      {
        id: 'y-story-library-map', emoji: '🗺️', title: 'The Map in the Library', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: '"Look at this old map inside the book," says Junho.', ko: '"이 책 안에 든 오래된 지도를 봐,"라고 준호가 말해요.' },
          { en: '"What\'s that red mark?" I ask.', ko: '"저 빨간 표시는 뭐야?"라고 내가 물어요.' },
          { en: '"It says, \'Under the third stone of the big oak tree,\'" Junho reads.', ko: '"커다란 참나무의 세 번째 돌 아래라고 적혀 있어,"라고 준호가 읽어요.' },
          { en: 'After school, we go to the park and find the big oak tree.', ko: '방과 후, 우리는 공원에 가서 커다란 참나무를 찾아요.' },
          { en: '"One, two, three," I count and move the third stone.', ko: '"하나, 둘, 셋,"이라고 세며 세 번째 돌을 옮겨요.' },
          { en: 'Under the stone is a rusty tin box!', ko: '돌 아래에는 녹슨 양철 상자가 있어요!' },
          { en: '"Open it slowly," says Junho.', ko: '"천천히 열어 봐,"라고 준호가 말해요.' },
          { en: 'Inside, there is a compass, a whistle, and a note.', ko: '안에는 나침반, 호루라기, 그리고 쪽지가 들어 있어요.' },
          { en: 'The note says, "Keep exploring, young detectives."', ko: '쪽지에는 "계속 탐험해라, 어린 탐정들아"라고 적혀 있어요.' },
          { en: '"Whose box is this?" I wonder.', ko: '"이 상자는 누구 거지?"라고 나는 궁금해해요.' },
          { en: 'Just then, the park keeper walks by and laughs.', ko: '바로 그때, 공원 관리인이 지나가다 웃어요.' },
          { en: '"I have been hiding that box for ten years! You are the first to find it."', ko: '"내가 10년 동안 그 상자를 숨겨 뒀는데! 너희가 처음으로 찾았구나."' }
        ]
      },
      {
        id: 'y-story-camping-mystery', emoji: '⛺', title: 'The Camping Mystery', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'Last weekend, our family went camping in the mountains.', ko: '지난 주말, 우리 가족은 산으로 캠핑을 갔어요.' },
          { en: 'At night, we heard a strange sound outside the tent.', ko: '밤에 텐트 밖에서 이상한 소리가 들렸어요.' },
          { en: '"Shh! Did you hear that?" whispers my sister.', ko: '"쉿! 방금 그 소리 들었어?"라고 여동생이 속삭여요.' },
          { en: '"It sounds like crunch, crunch," I say.', ko: '"바스락, 바스락 소리 같아,"라고 내가 말해요.' },
          { en: 'I turn on my flashlight and slowly open the tent.', ko: '나는 손전등을 켜고 천천히 텐트를 열어요.' },
          { en: 'Two glowing eyes look at us from the bushes!', ko: '덤불 속에서 빛나는 두 눈이 우리를 바라봐요!' },
          { en: '"Is it a bear?" she whispers.', ko: '"곰인 거야?"라고 동생이 속삭여요.' },
          { en: 'Then a small deer steps out into the light.', ko: '그때 작은 사슴이 빛 속으로 걸어 나와요.' },
          { en: 'It is holding a bag of apples in its mouth!', ko: '사슴이 입에 사과 봉지를 물고 있어요!' },
          { en: '"It\'s just a hungry deer," I laugh.', ko: '"그냥 배고픈 사슴이었네,"라고 나는 웃어요.' },
          { en: 'We leave a few apples on a log and go back to sleep.', ko: '우리는 통나무 위에 사과 몇 개를 두고 다시 잠자리에 들어요.' },
          { en: 'In the morning, the apples are gone and the mystery is solved!', ko: '아침이 되자 사과는 사라졌고, 미스터리는 풀렸어요!' }
        ]
      }
    ],

    /* 봄 (초1 기초 6편 + 초2 일상·동화 6편) */
    k2: [
      {
        id: 'b1-hello-sunny', emoji: '☀️', title: 'Hello, Sunny!', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'Hello, Sunny! Good morning!', ko: '안녕, 써니! 좋은 아침이야!' },
          { en: 'The sky is blue today.', ko: '오늘 하늘은 파래요.' },
          { en: 'Sunny is yellow and warm.', ko: '써니는 노랗고 따뜻해요.' },
          { en: 'I say, "Hello, Sunny!"', ko: '나는 "안녕, 써니!"라고 말해요.' },
          { en: 'Sunny smiles at me. What a happy day!', ko: '써니가 나에게 웃어요. 정말 행복한 날이에요!' }
        ]
      },
      {
        id: 'b1-red-apple', emoji: '🍎', title: 'Red Apple, Green Apple', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'I see a red apple.', ko: '나는 빨간 사과를 봐요.' },
          { en: 'I see a green apple.', ko: '나는 초록 사과를 봐요.' },
          { en: 'The red apple is sweet.', ko: '빨간 사과는 달아요.' },
          { en: 'The green apple is sour.', ko: '초록 사과는 시어요.' },
          { en: 'I like the red apple best!', ko: '나는 빨간 사과가 제일 좋아요!' }
        ]
      },
      {
        id: 'b1-my-cat-coco', emoji: '🐱', title: 'My Cat Coco', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'This is my cat, Coco.', ko: '이건 내 고양이 코코예요.' },
          { en: 'Coco is white and soft.', ko: '코코는 하얗고 부드러워요.' },
          { en: 'Coco has big blue eyes.', ko: '코코는 커다란 파란 눈을 가졌어요.' },
          { en: 'Coco likes to sleep in a box.', ko: '코코는 상자 안에서 자는 걸 좋아해요.' },
          { en: 'I love my cat Coco!', ko: '나는 내 고양이 코코를 사랑해요!' }
        ]
      },
      {
        id: 'b1-three-ducks', emoji: '🦆', title: 'One, Two, Three Ducks', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'One duck says, "Quack, quack!"', ko: '오리 한 마리가 "꽥꽥!" 하고 울어요.' },
          { en: 'Two ducks swim in the pond.', ko: '오리 두 마리가 연못에서 헤엄쳐요.' },
          { en: 'Three ducks play in the water.', ko: '오리 세 마리가 물에서 놀아요.' },
          { en: 'One, two, three ducks!', ko: '하나, 둘, 셋, 오리!' },
          { en: 'They are happy little ducks.', ko: '모두 행복한 아기 오리들이에요.' }
        ]
      },
      {
        id: 'b1-time-for-bed', emoji: '🌙', title: 'Time for Bed', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'It is time for bed.', ko: '이제 잠잘 시간이에요.' },
          { en: 'I brush my teeth.', ko: '나는 이를 닦아요.' },
          { en: 'I put on my pajamas.', ko: '나는 잠옷을 입어요.' },
          { en: 'Mom reads me a book.', ko: '엄마가 나에게 책을 읽어 줘요.' },
          { en: 'Good night, Mom! Good night, moon!', ko: '안녕히 주무세요, 엄마! 안녕, 달님!' }
        ]
      },
      {
        id: 'b1-i-like-milk', emoji: '🥛', title: 'I Like Milk', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'I like milk.', ko: '나는 우유를 좋아해요.' },
          { en: 'Milk is white and cold.', ko: '우유는 하얗고 차가워요.' },
          { en: 'I drink milk every morning.', ko: '나는 아침마다 우유를 마셔요.' },
          { en: 'I drink milk with my bread.', ko: '나는 빵과 함께 우유를 마셔요.' },
          { en: 'Yum! Milk makes me strong.', ko: '냠! 우유는 나를 튼튼하게 해 줘요.' }
        ]
      },
      {
        id: 'b2-hungry-puppy', emoji: '🐶', title: 'A Hungry Puppy', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'A little puppy woke up in the morning.', ko: '작은 강아지가 아침에 일어났어요.' },
          { en: 'His tummy was very, very hungry.', ko: '배가 몹시, 아주 고팠어요.' },
          { en: 'He looked in the kitchen, but there was no food.', ko: '부엌을 둘러보았지만 먹을 것이 없었어요.' },
          { en: 'Then he smelled something sweet in a box.', ko: '그때 상자에서 달콤한 냄새가 났어요.' },
          { en: 'It was a big bone-shaped cookie!', ko: '그건 커다란 뼈 모양 쿠키였어요!' },
          { en: 'The puppy wagged his tail and ate it up.', ko: '강아지는 꼬리를 흔들며 쿠키를 냠냠 먹었어요.' },
          { en: 'Now his tummy was happy and full!', ko: '이제 배가 든든하고 행복해졌어요!' }
        ]
      },
      {
        id: 'b2-at-the-bakery', emoji: '🥐', title: 'At the Bakery', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'Mina and Dad go to the bakery.', ko: '미나와 아빠는 빵집에 가요.' },
          { en: 'The bakery smells so good!', ko: '빵집에서는 정말 좋은 냄새가 나요!' },
          { en: '"I want a warm croissant," says Mina.', ko: '"따뜻한 크루아상이 먹고 싶어요,"라고 미나가 말해요.' },
          { en: 'Dad buys two croissants and one loaf of bread.', ko: '아빠는 크루아상 두 개와 빵 한 덩어리를 사요.' },
          { en: 'The baker smiles and gives Mina a cookie.', ko: '빵집 아저씨가 웃으며 미나에게 쿠키를 줘요.' },
          { en: '"Thank you, Mr. Baker!"', ko: '"고마워요, 빵집 아저씨!"' },
          { en: 'Mina eats the cookie on the way home.', ko: '미나는 집에 가는 길에 쿠키를 먹어요.' }
        ]
      },
      {
        id: 'b2-rainy-day', emoji: '☔', title: 'My Rainy Day', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'I look out the window. It is raining!', ko: '나는 창밖을 봐요. 비가 와요!' },
          { en: 'I put on my yellow raincoat.', ko: '나는 노란 우비를 입어요.' },
          { en: 'I put on my red boots.', ko: '나는 빨간 장화를 신어요.' },
          { en: 'I jump in the puddles with my umbrella.', ko: '나는 우산을 쓰고 물웅덩이에 폴짝 뛰어요.' },
          { en: 'Splash! Splash! The water is cold.', ko: '첨벙! 첨벙! 물이 차가워요.' },
          { en: 'When I come home, Mom makes hot soup.', ko: '집에 돌아오면 엄마가 따뜻한 수프를 만들어 줘요.' },
          { en: 'I love rainy days!', ko: '나는 비 오는 날이 정말 좋아요!' }
        ]
      },
      {
        id: 'b2-sleepy-cat', emoji: '🐱', title: 'The Sleepy Cat', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'There is a sleepy cat on the sofa.', ko: '소파 위에 잠꾸러기 고양이가 있어요.' },
          { en: 'The cat\'s name is Miso.', ko: '고양이 이름은 미소예요.' },
          { en: 'Miso sleeps all day long.', ko: '미소는 하루 종일 자요.' },
          { en: 'In the morning, she sleeps in the sun.', ko: '아침에는 햇살 아래에서 자요.' },
          { en: 'In the afternoon, she sleeps on my bed.', ko: '오후에는 내 침대 위에서 자요.' },
          { en: 'At night, Miso opens one eye. "Meow?"', ko: '밤이 되면 미소는 한쪽 눈을 떠요. "야옹?"' },
          { en: 'Then she goes back to sleep!', ko: '그리고는 다시 잠이 들어요!' }
        ]
      },
      {
        id: 'b2-go-to-the-park', emoji: '🛝', title: "Let's Go to the Park", lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'It is a sunny Saturday.', ko: '햇볕이 좋은 토요일이에요.' },
          { en: '"Let\'s go to the park!" says Jun.', ko: '"공원에 가자!"라고 준이가 말해요.' },
          { en: 'Jun and Sun take a ball and a kite.', ko: '준과 순이는 공과 연을 가져가요.' },
          { en: 'They run on the green grass.', ko: '둘은 초록 잔디 위를 달려요.' },
          { en: 'They fly the kite high in the sky.', ko: '둘은 하늘 높이 연을 날려요.' },
          { en: 'Then they eat sandwiches under a big tree.', ko: '그리고 커다란 나무 아래에서 샌드위치를 먹어요.' },
          { en: 'What a fun day at the park!', ko: '공원에서 정말 신나는 하루를 보냈어요!' }
        ]
      },
      {
        id: 'b2-moms-birthday-cake', emoji: '🎂', title: "Mom's Birthday Cake", lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'Today is Mom\'s birthday.', ko: '오늘은 엄마 생일이에요.' },
          { en: 'Dad and I make a cake for Mom.', ko: '아빠와 나는 엄마를 위해 케이크를 만들어요.' },
          { en: 'We mix flour, eggs, and milk.', ko: '우리는 밀가루와 달걀과 우유를 섞어요.' },
          { en: 'I put sweet strawberries on top.', ko: '나는 위에 달콤한 딸기를 올려요.' },
          { en: 'Dad lights the candles.', ko: '아빠가 촛불을 켜요.' },
          { en: 'We sing "Happy Birthday" to Mom.', ko: '우리는 엄마에게 "생일 축하합니다" 노래를 불러요.' },
          { en: 'Mom smiles and says, "Thank you! I love you!"', ko: '엄마는 웃으며 "고마워! 사랑해!"라고 말해요.' }
        ]
      }
    ]
  };

  /* ---------- 화면 상태 (저장되지 않음) ---------- */
  var LS = {
    kid: null, tab: 'listen',
    speed: 1, showKo: true,
    current: { k1: null, k2: null },
    filter: { k1: 'all', k2: 'all' },
    unread: { k1: false, k2: false }
  };
  try {
    if (localStorage.getItem('agit.ls.speed') === '0.8') LS.speed = 0.8;
    if (localStorage.getItem('agit.ls.ko') === '0') LS.showKo = false;
  } catch (e) { }

  /* ---------- 날짜 · 숫자 도구 ---------- */
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function todayS() { return ymd(new Date()); }
  function parseD(s) { var p = String(s).split('-'); return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2])); }
  function addDaysS(s, n) { var d = parseD(s); d.setDate(d.getDate() + n); return ymd(d); }
  function mmdd(s) { var p = String(s).split('-'); return p[1] + '-' + p[2]; }
  function lblDate(s) {
    var d = parseD(s);
    return Number(String(s).split('-')[1]) + '월 ' + Number(String(s).split('-')[2]) + '일 ' + WC[d.getDay()] + '요일';
  }
  function weekDates() {
    var now = new Date();
    var dow = now.getDay();
    var diff = (dow === 0 ? -6 : 1 - dow);
    var mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff);
    var out = [];
    for (var i = 0; i < 7; i++) out.push(ymd(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i)));
    return out;
  }
  function minsOf(sec) {
    sec = Number(sec) || 0;
    if (sec <= 0) return 0;
    return Math.max(1, Math.round(sec / 60));
  }
  function e2(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function logArr(l) {
    if (!l) return [];
    if (Array.isArray(l)) return l.slice();
    var out = [];
    Object.keys(l).sort(function (a, b) { return Number(a) - Number(b); }).forEach(function (k) { out.push(l[k]); });
    return out;
  }

  /* ---------- 문장 길이에 비례한 예상 시간 ---------- */
  function wordsOf(t) { return String(t).trim().split(/\s+/).filter(Boolean).length; }
  function secOfSent(t) { return Math.max(1.1, wordsOf(t) * 0.42 + 0.35); }
  function secOfStory(st) {
    var s = 0;
    st.sents.forEach(function (x) { s += secOfSent(x.en); });
    return Math.max(5, Math.round(s));
  }
  function fmtDur(sec) {
    sec = Math.max(0, Math.round(Number(sec) || 0));
    if (sec < 60) return sec + '초';
    var m = Math.floor(sec / 60), r = sec % 60;
    return m + '분' + (r ? ' ' + r + '초' : '');
  }
  function clock(sec) {
    sec = Math.max(0, Math.floor(Number(sec) || 0));
    return p2(Math.floor(sec / 60)) + ':' + p2(sec % 60);
  }

  /* ---------- 이야기 목록 도구 ---------- */
  function listOf(kid) { return STORIES[kid] || []; }
  function storyById(kid, id) {
    var list = listOf(kid);
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function colorOf(kid, st) {
    var list = listOf(kid);
    for (var i = 0; i < list.length; i++) if (list[i].id === st.id) return COLORS[i % COLORS.length];
    return COLORS[0];
  }
  function curStory(kid) {
    var list = listOf(kid);
    if (!list.length) return null;
    var id = LS.current[kid], hit = null;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) { hit = list[i]; break; }
    if (!hit) { hit = list[0]; LS.current[kid] = hit.id; }
    return hit;
  }

  /* ---------- 저장된 기록 읽기 (k1|k2/listening 잎 경로만) ---------- */
  function lsOf(kid) { var k = window.S && S.root && S.root[kid]; return (k && k.listening) || {}; }
  function itemRec(kid, id) {
    var items = lsOf(kid).items || {};
    var r = items[id];
    if (!r) return null;
    var n = Number(r.n) || 0;
    if (n <= 0) return null;
    var log = logArr(r.log);
    return { n: n, last: r.last || (log.length ? log[log.length - 1] : null), log: log };
  }
  function timeMap(kid) {
    var t = lsOf(kid).time || {}, out = {};
    Object.keys(t).forEach(function (d) { var v = Number(t[d]); if (v > 0) out[d] = v; });
    return out;
  }
  function goalOf(kid) {
    var v = parseInt(lsOf(kid).goal, 10);
    return (v >= 1 && v <= 999) ? v : 100;
  }
  function summary(kid) {
    var list = listOf(kid);
    var t = timeMap(kid);
    var today = todayS();
    var pieceDates = {}, totalPieces = 0, todayPieces = 0;
    list.forEach(function (s) {
      var rec = itemRec(kid, s.id);
      if (!rec) return;
      rec.log.forEach(function (d) {
        totalPieces++;
        pieceDates[d] = (pieceDates[d] || 0) + 1;
        if (d === today) todayPieces++;
      });
    });
    var dateSet = {};
    Object.keys(pieceDates).forEach(function (d) { dateSet[d] = 1; });
    Object.keys(t).forEach(function (d) { if (t[d] > 0) dateSet[d] = 1; });
    var cursor = dateSet[today] ? today : addDaysS(today, -1);
    var streak = 0;
    while (dateSet[cursor]) { streak++; cursor = addDaysS(cursor, -1); }
    var totalSec = 0;
    Object.keys(t).forEach(function (d) { totalSec += t[d]; });
    return {
      todayPieces: todayPieces,
      todaySec: t[today] || 0,
      todayMin: minsOf(t[today] || 0),
      totalPieces: totalPieces,
      totalSec: totalSec,
      totalMin: minsOf(totalSec),
      streak: streak
    };
  }

  /* ---------- 쓰기 (잎 경로만) ---------- */
  function bump(storyId, auto) {
    var kid = S.who;
    var st = storyById(kid, storyId);
    if (!st) return;
    var d = todayS();
    var rec = itemRec(kid, storyId) || { n: 0, last: null, log: [] };
    rec.n += 1; rec.last = d; rec.log.push(d);
    var t = timeMap(kid);
    var sec = (t[d] || 0) + secOfStory(st);
    var upd = {};
    upd[kid + '/listening/items/' + storyId] = { n: rec.n, last: rec.last, log: rec.log };
    upd[kid + '/listening/time/' + d] = sec;
    if (window.writeMany) writeMany(upd);
    toast((auto ? '🎧 끝까지 들었어요! ' : '✓ ') + st.title + ' · ' + rec.n + '회');
  }
  function undo(storyId) {
    var kid = S.who;
    var st = storyById(kid, storyId);
    if (!st) return;
    var rec = itemRec(kid, storyId);
    if (!rec) { toast('되돌릴 기록이 없어요'); return; }
    var log = rec.log.slice();
    var lastDate = log.pop() || todayS();
    var n = rec.n - 1;
    var upd = {};
    if (n <= 0) upd[kid + '/listening/items/' + storyId] = null;
    else upd[kid + '/listening/items/' + storyId] = { n: n, last: log.length ? log[log.length - 1] : null, log: log };
    var t = timeMap(kid);
    var cur = t[lastDate] || 0;
    var next = Math.max(0, cur - secOfStory(st));
    upd[kid + '/listening/time/' + lastDate] = next > 0 ? next : null;
    if (window.writeMany) writeMany(upd);
    toast('⏪ ' + st.title + ' 한 번 되돌렸어요');
  }
  function setGoal(v) {
    var n = parseInt(v, 10);
    if (isNaN(n) || n < 1 || n > 999) { toast('1~999분 사이로 넣어 주세요'); enter(); return; }
    var m = {};
    m[S.who + '/listening/goal'] = n;
    if (window.writeMany) writeMany(m);
    toast('이번 주 목표를 ' + n + '분으로 바꿨어요');
  }

  /* ---------- 원어민 목소리 (speechSynthesis · en-US 우선) ---------- */
  var SPEAK_OK = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
  var VOICES = [];
  function refreshVoices() {
    if (!SPEAK_OK) return;
    try { VOICES = speechSynthesis.getVoices() || []; } catch (e) { VOICES = []; }
  }
  function pickVoice() {
    if (!VOICES.length) refreshVoices();
    var i, list = VOICES || [];
    for (i = 0; i < list.length; i++) if (/^en[-_]US/i.test(list[i].lang || '') && /google|samantha|natural/i.test(list[i].name || '')) return list[i];
    for (i = 0; i < list.length; i++) if (/^en[-_]US/i.test(list[i].lang || '')) return list[i];
    for (i = 0; i < list.length; i++) if (/^en/i.test(list[i].lang || '')) return list[i];
    return null;
  }
  if (SPEAK_OK) {
    try {
      speechSynthesis.onvoiceschanged = function () { refreshVoices(); };
      refreshVoices();
    } catch (e) { }
  }

  /* ---------- 재생 상태 ----------
     utteranceId(PLAY.uid)로 늦게 오는 onend·안전 타이머를 막는다.
     안드로이드 크롬/웹뷰는 onend가 가끔 안 오므로 문장 길이에 비례한 안전 타이머가 대신 다음 문장으로 넘긴다. */
  var GUARD_MS = 2000;
  var PLAY = {
    uid: 0, mode: null, kid: null, story: null, idx: -1,
    playing: false, paused: false, finished: false, finishedStory: null,
    startedAt: 0, timer: null, speakDelay: null, utt: null, tick: null
  };
  function stopTick() { if (PLAY.tick) { clearInterval(PLAY.tick); PLAY.tick = null; } }
  function startTick() {
    stopTick();
    PLAY.tick = setInterval(function () {
      var v = document.getElementById('view-listening');
      if (!v || !v.classList.contains('on')) { stopTick(); return; }
      paintTime();
    }, 250);
  }
  function stopPlay() {
    PLAY.uid++;
    if (PLAY.timer) { clearTimeout(PLAY.timer); PLAY.timer = null; }
    if (PLAY.speakDelay) { clearTimeout(PLAY.speakDelay); PLAY.speakDelay = null; }
    if (SPEAK_OK) { try { speechSynthesis.cancel(); } catch (e) { } }
    PLAY.playing = false; PLAY.paused = false; PLAY.mode = null;
    PLAY.kid = null; PLAY.story = null; PLAY.idx = -1;
    PLAY.finished = false; PLAY.finishedStory = null; PLAY.utt = null;
    stopTick();
  }
  function finishFull() {
    var kid = PLAY.kid, storyId = PLAY.story;
    PLAY.uid++;
    if (PLAY.timer) { clearTimeout(PLAY.timer); PLAY.timer = null; }
    if (PLAY.speakDelay) { clearTimeout(PLAY.speakDelay); PLAY.speakDelay = null; }
    if (SPEAK_OK) { try { speechSynthesis.cancel(); } catch (e) { } }
    PLAY.playing = false; PLAY.paused = false; PLAY.mode = null; PLAY.idx = -1;
    PLAY.finished = true; PLAY.finishedStory = storyId; PLAY.kid = kid; PLAY.story = null;
    stopTick();
    bump(storyId, true);
  }
  function speakAt(idx) {
    var kid = PLAY.kid, st = storyById(kid, PLAY.story);
    if (!st) { stopPlay(); return; }
    if (idx < 0) idx = 0;
    if (idx >= st.sents.length) { finishFull(); return; }
    PLAY.idx = idx;
    PLAY.playing = true;
    PLAY.paused = false;
    PLAY.startedAt = Date.now();
    var myId = ++PLAY.uid;
    if (PLAY.timer) { clearTimeout(PLAY.timer); PLAY.timer = null; }
    if (PLAY.speakDelay) { clearTimeout(PLAY.speakDelay); PLAY.speakDelay = null; }
    if (SPEAK_OK) { try { speechSynthesis.cancel(); } catch (e) { } }
    var text = st.sents[idx].en;
    var u;
    try { u = new SpeechSynthesisUtterance(text); } catch (e) { setTimeout(function () { if (myId === PLAY.uid) next(); }, 0); return; }

    function next() {
      if (myId !== PLAY.uid) return;        /* 늦게 온 onend · 안전 타이머 무시 (utteranceId 가드) */
      done = true;
      PLAY.uid++;
      if (PLAY.timer) { clearTimeout(PLAY.timer); PLAY.timer = null; }
      if (PLAY.speakDelay) { clearTimeout(PLAY.speakDelay); PLAY.speakDelay = null; }
      if (PLAY.mode === 'full' && PLAY.playing) {
        if (PLAY.idx + 1 < st.sents.length) speakAt(PLAY.idx + 1);
        else finishFull();
      } else if (PLAY.mode === 'single') {
        PLAY.playing = false; PLAY.paused = false; PLAY.mode = null;
        PLAY.kid = null; PLAY.story = null; PLAY.idx = -1;
        stopTick();
        updatePlayUI();
        paintTime();
      }
    }
    var done = false;
    u.lang = 'en-US';
    u.rate = LS.speed === 0.8 ? 0.8 : 1;
    u.pitch = 1.02;
    var v = pickVoice();
    if (v) { try { u.voice = v; } catch (e) { } }
    PLAY.utt = u;                    /* 크롬에서 가비지 컬렉션으로 끊기지 않게 붙잡아 둔다 */
    u.onend = function () { next(); };
    u.onerror = function (ev) {
      if (myId !== PLAY.uid) return;
      var err = ev && ev.error;
      if (err === 'interrupted' || err === 'canceled') return;
      next();
    };
    var rate = u.rate || 1;
    var durMs = (secOfSent(text) * 1000) / rate;
    PLAY.timer = setTimeout(function () {          /* 안전 타이머 — 문장 길이 + 여유 */
      if (myId !== PLAY.uid) return;
      next();
    }, Math.round(durMs) + GUARD_MS);
    PLAY.speakDelay = setTimeout(function () {
      if (myId !== PLAY.uid) return;
      try { speechSynthesis.speak(u); } catch (e) { next(); }
    }, 40);
    startTick();
    updatePlayUI();
  }
  function startFull(id) {
    var kid = S.who;
    var st = storyById(kid, id);
    if (!st) return;
    stopPlay();
    if (!SPEAK_OK) { toast('이 기기에서는 영어 소리가 나오지 않아요'); return; }
    PLAY.mode = 'full'; PLAY.kid = kid; PLAY.story = id; PLAY.idx = 0;
    PLAY.playing = true; PLAY.paused = false; PLAY.finished = false; PLAY.finishedStory = null;
    enter();
    speakAt(0);
  }
  function pausePlay() {
    if (!PLAY.playing) return;
    PLAY.uid++;
    if (PLAY.timer) { clearTimeout(PLAY.timer); PLAY.timer = null; }
    if (PLAY.speakDelay) { clearTimeout(PLAY.speakDelay); PLAY.speakDelay = null; }
    if (SPEAK_OK) { try { speechSynthesis.cancel(); } catch (e) { } }
    PLAY.playing = false; PLAY.paused = true;
    stopTick();
    updatePlayUI();
    paintTime();
  }
  function resumePlay() {
    if (!PLAY.paused) return;
    PLAY.paused = false; PLAY.playing = true;
    speakAt(PLAY.idx < 0 ? 0 : PLAY.idx);
  }
  function togglePlay() {
    var kid = S.who, st = curStory(kid);
    if (!st) return;
    if (PLAY.playing && PLAY.mode === 'full' && PLAY.kid === kid && PLAY.story === st.id) { pausePlay(); return; }
    if (PLAY.paused && PLAY.kid === kid && PLAY.story === st.id) { resumePlay(); return; }
    startFull(st.id);
  }
  function tapSent(i) {
    var kid = S.who, st = curStory(kid);
    if (!st || !st.sents[i]) return;
    if (!SPEAK_OK) { toast('이 기기에서는 영어 소리가 나오지 않아요'); return; }
    stopPlay();
    PLAY.mode = 'single'; PLAY.kid = kid; PLAY.story = st.id; PLAY.idx = i;
    PLAY.playing = true; PLAY.paused = false;
    speakAt(i);
  }
  function pickStory(id) {
    var kid = S.who;
    var st = storyById(kid, id);
    if (!st) return;
    LS.current[kid] = id;
    LS.tab = 'listen';
    startFull(id);
    try {
      var pl = document.querySelector('#lsBody .ls-player');
      if (pl && pl.scrollIntoView) pl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (e) { }
  }
  function manualDone() {
    var st = curStory(S.who);
    if (!st) return;
    if (PLAY.playing || PLAY.paused) stopPlay();
    bump(st.id, false);
  }
  function setSpeed(v) {
    var s = v === 0.8 ? 0.8 : 1;
    if (LS.speed === s) return;
    LS.speed = s;
    try { localStorage.setItem('agit.ls.speed', String(s)); } catch (e) { }
    if (PLAY.playing && PLAY.idx >= 0) speakAt(PLAY.idx);
    else enter();
  }
  function toggleKo() {
    LS.showKo = !LS.showKo;
    try { localStorage.setItem('agit.ls.ko', LS.showKo ? '1' : '0'); } catch (e) { }
    enter();
  }
  function switchKid(kid) {
    if (!window.KIDS || !KIDS[kid] || kid === S.who) return;
    stopPlay();
    S.who = kid;
    try { localStorage.setItem(window.WHO_KEY || 'agit.who.v1', kid); } catch (e) { }
    enter();
  }

  /* ---------- 재생 상태를 화면에 반영 ---------- */
  function sentState(kid, st, i) {
    var finished = PLAY.finished && PLAY.kid === kid && PLAY.finishedStory === st.id;
    if (finished) return { done: true, now: false };
    var isThis = PLAY.kid === kid && PLAY.story === st.id;
    var active = isThis && (PLAY.playing || PLAY.paused);
    if (!active) return { done: false, now: false };
    if (PLAY.idx === i) return { done: false, now: true };
    if (PLAY.mode === 'full' && PLAY.idx >= 0 && i < PLAY.idx) return { done: true, now: false };
    return { done: false, now: false };
  }
  function updatePlayUI() {
    var box = document.getElementById('lsBody');
    if (!box) return;
    var kid = S.who, st = curStory(kid);
    if (!st) return;
    var isThis = PLAY.kid === kid && PLAY.story === st.id;
    var playing = PLAY.playing && isThis;
    var paused = PLAY.paused && isThis;
    var fullMode = PLAY.mode === 'full';

    var pb = box.querySelector('.ls-playbtn');
    if (pb) {
      var fullPlaying = playing && fullMode;
      pb.textContent = fullPlaying ? '⏸ 일시정지' : (paused ? '▶ 이어 듣기' : '▶ 전체 듣기');
      pb.classList.toggle('on', fullPlaying);
    }
    var live = box.querySelector('.ls-live');
    if (live) {
      if (playing || paused) {
        live.style.display = '';
        live.textContent = playing ? '🎧 지금 재생 중' : '⏸ 일시정지';
      } else {
        live.style.display = 'none';
        live.textContent = '';
      }
    }
    var spds = box.querySelectorAll('.ls-spd');
    for (var s = 0; s < spds.length; s++) {
      spds[s].classList.toggle('on', Number(spds[s].getAttribute('data-v')) === LS.speed);
    }
    var sents = box.querySelectorAll('.ls-sent');
    for (var i = 0; i < sents.length; i++) {
      var el = sents[i];
      var stt = sentState(kid, st, i);
      el.classList.toggle('done', stt.done);
      el.classList.toggle('now', stt.now);
      var right = el.querySelector('.ls-sright');
      if (right) right.innerHTML = stt.now ? '<span>🔊</span>' : (stt.done ? '✓' : '');
    }
  }
  function elapsedNow(st) {
    var kid = S.who;
    var isThis = PLAY.kid === kid && PLAY.story === st.id;
    if (PLAY.finished && PLAY.kid === kid && PLAY.finishedStory === st.id) return secOfStory(st);
    if (isThis && (PLAY.playing || PLAY.paused) && PLAY.idx >= 0) {
      var base = 0;
      for (var i = 0; i < PLAY.idx; i++) base += secOfSent(st.sents[i].en);
      if (PLAY.playing) {
        var d = secOfSent(st.sents[PLAY.idx].en) / (LS.speed === 0.8 ? 0.8 : 1);
        var e = (Date.now() - (PLAY.startedAt || Date.now())) / 1000;
        return base + Math.min(d, Math.max(0, e));
      }
      return base;
    }
    return 0;
  }
  function paintTime() {
    var box = document.getElementById('lsBody');
    if (!box) return;
    var kid = S.who, st = curStory(kid);
    if (!st) return;
    var total = secOfStory(st);
    var el = Math.min(total, Math.max(0, elapsedNow(st)));
    var nowEl = box.querySelector('.ls-now'), totEl = box.querySelector('.ls-total'), barEl = box.querySelector('.ls-bar i');
    if (nowEl) nowEl.textContent = clock(el);
    if (totEl) totEl.textContent = clock(total);
    if (barEl) barEl.style.width = (total ? Math.round((el / total) * 100) : 0) + '%';
  }

  /* ---------- 그리기 : 요약 & 이번 주 목표 ---------- */
  function summaryHtml(kid) {
    var sm = summary(kid);
    var goal = goalOf(kid);
    var wk = weekDates();
    var t = timeMap(kid);
    var wkSec = 0;
    wk.forEach(function (d) { wkSec += t[d] || 0; });
    var wkMin = Math.round(wkSec / 60);
    var pct = goal > 0 ? Math.min(100, Math.round((wkMin / goal) * 100)) : 0;
    return '<section class="ls-card ls-summary" aria-label="오늘 요약과 이번 주 목표">' +
      '<div class="ls-sumrow">' +
        '<span class="ls-sumi">🎧 오늘 <b>' + sm.todayPieces + '편 · ' + sm.todayMin + '분</b></span>' +
        '<span class="ls-sumi hot">🔥 연속 <b>' + sm.streak + '일</b></span>' +
        '<span class="ls-goal">이번 주 목표 <b>' + wkMin + '</b> / <input class="ls-goalin" id="lsGoalIn" type="number" inputmode="numeric" min="1" max="999" step="5" value="' + goal + '" aria-label="이번 주 목표 분">분</span>' +
      '</div>' +
      '<div class="ls-goalbar"><i style="width:' + pct + '%"></i></div>' +
    '</section>';
  }

  /* ---------- 그리기 : 플레이어 ---------- */
  function playerHtml(kid) {
    var st = curStory(kid);
    if (!st) return '';
    var rec = itemRec(kid, st.id);
    var cnt = rec ? rec.n : 0;
    var total = secOfStory(st);
    var isThis = PLAY.kid === kid && PLAY.story === st.id;
    var playing = PLAY.playing && isThis;
    var paused = PLAY.paused && isThis;
    var finished = PLAY.finished && PLAY.kid === kid && PLAY.finishedStory === st.id;
    var fullMode = PLAY.mode === 'full';
    var fullPlaying = playing && fullMode;
    var showLive = playing || paused;
    var liveTxt = playing ? '🎧 지금 재생 중' : '⏸ 일시정지';
    var el = Math.min(total, Math.max(0, elapsedNow(st)));
    var pct = total ? Math.round((el / total) * 100) : 0;

    var rows = st.sents.map(function (s, i) {
      var stt = sentState(kid, st, i);
      var cls = 'ls-sent' + (stt.done ? ' done' : '') + (stt.now ? ' now' : '');
      var right = stt.now ? '<span>🔊</span>' : (stt.done ? '✓' : '');
      return '<button class="' + cls + '" type="button" data-ls="sent" data-i="' + i + '" aria-label="' + e2((i + 1) + '번 문장: ' + s.en) + '">' +
        '<span class="ls-sn">' + (i + 1) + '</span>' +
        '<span class="ls-stext"><span class="ls-en">' + e2(s.en) + '</span><span class="ls-ko">' + e2(s.ko) + '</span></span>' +
        '<span class="ls-sright">' + right + '</span>' +
        '</button>';
    }).join('');

    var btnTxt = fullPlaying ? '⏸ 일시정지' : (paused ? '▶ 이어 듣기' : '▶ 전체 듣기');

    return '<section class="ls-card ls-player" aria-label="지금 재생 중인 스토리">' +
      '<div class="ls-pl-head">' +
        '<div class="ls-pl-info">' +
          '<h2 class="ls-pl-title">' + st.emoji + ' ' + e2(st.title) + '</h2>' +
          '<div class="ls-pl-meta">' +
            '<span class="ls-mchip lv">Lv' + st.lv + '</span>' +
            '<span class="ls-mchip">' + e2(st.cat) + '</span>' +
            '<span class="ls-mchip time">⏱ 약 ' + fmtDur(total) + '</span>' +
          '</div>' +
        '</div>' +
        '<span class="ls-live"' + (showLive ? '' : ' style="display:none"') + '>' + (showLive ? liveTxt : '🎧 지금 재생 중') + '</span>' +
      '</div>' +
      '<div class="ls-pl-time">' +
        '<span class="ls-now">' + clock(el) + '</span>' +
        '<span class="ls-bar"><i style="width:' + pct + '%"></i></span>' +
        '<span class="ls-total">' + clock(total) + '</span>' +
      '</div>' +
      '<div class="ls-controls">' +
        '<button class="ls-playbtn' + (fullPlaying ? ' on' : '') + '" type="button" data-ls="play">' + btnTxt + '</button>' +
        '<button class="ls-spd' + (LS.speed === 0.8 ? ' on' : '') + '" type="button" data-ls="spd" data-v="0.8">0.8x 천천히</button>' +
        '<button class="ls-spd' + (LS.speed === 1 ? ' on' : '') + '" type="button" data-ls="spd" data-v="1">1.0x 보통</button>' +
      '</div>' +
      '<div class="ls-opts">' +
        '<span class="ls-hint">문장을 누르면 그 문장만 들어요</span>' +
        '<span class="ls-lab">한글 뜻 보기</span>' +
        '<button class="ls-switch' + (LS.showKo ? ' on' : '') + '" type="button" role="switch" aria-checked="' + (LS.showKo ? 'true' : 'false') + '" aria-label="한글 뜻 보기" data-ls="ko"></button>' +
      '</div>' +
      '<div class="ls-sents' + (LS.showKo ? '' : ' noko') + '">' + rows + '</div>' +
      '<button class="ls-donebtn" type="button" data-ls="done">✓ 다 들었어요 <small>(+1회 체크)</small></button>' +
      '<div class="ls-under">' +
        (cnt > 0
          ? '<span>이 이야기를 <b>' + cnt + '회</b> 들었어요</span><button type="button" class="ls-undo" data-ls="minus" data-id="' + e2(st.id) + '">− 1회 되돌리기</button>'
          : '<span>아직 듣지 않았어요</span>') +
      '</div>' +
    '</section>';
  }

  /* ---------- 그리기 : 스토리 목록 ---------- */
  function storyCard(kid, s) {
    var rec = itemRec(kid, s.id);
    var n = rec ? rec.n : 0;
    var isRead = n > 0;
    var col = colorOf(kid, s);
    var meta = 'Lv' + s.lv + ' · ' + e2(s.cat);
    var top = '<span class="ls-st-top"><span class="ls-st-meta">' + meta + '</span>' +
      (isRead ? '<span class="ls-times">' + n + '회</span>' : '') + '</span>';
    var title = '<span class="ls-st-title">' + s.emoji + ' ' + e2(s.title) + '</span>';
    if (isRead) {
      return '<div class="ls-story ' + col + '" role="button" tabindex="0" data-ls="story" data-id="' + e2(s.id) + '" aria-label="' + e2(s.title) + ' — 지금 ' + n + '회 들음. 누르면 처음부터 듣기">' +
        top + title +
        '<span class="ls-st-bot"><span class="ls-dur">약 ' + fmtDur(secOfStory(s)) + '</span><span class="ls-listen">▶ 듣기</span>' +
        '<button class="ls-minus" type="button" data-ls="minus" data-id="' + e2(s.id) + '" aria-label="' + e2(s.title) + ' 한 번 되돌리기">−</button></span></div>';
    }
    return '<div class="ls-story unread ' + col + '" role="button" tabindex="0" data-ls="story" data-id="' + e2(s.id) + '" aria-label="' + e2(s.title) + ' — 눌러서 듣기">' +
      top + title +
      '<span class="ls-st-bot"><span class="ls-unread-t">안 들음</span><span class="ls-listen">▶ 듣기</span></span></div>';
  }
  function listHtml(kid) {
    var list = listOf(kid);
    var cats = [];
    list.forEach(function (s) { if (cats.indexOf(s.cat) < 0) cats.push(s.cat); });
    var filter = LS.filter[kid] || 'all';
    var un = !!LS.unread[kid];
    var h = '<section class="ls-list">';
    h += '<div class="ls-sechead"><b>🎧 스토리 목록</b><span>총 ' + list.length + '편</span></div>';
    h += '<div class="ls-filters">';
    h += '<button class="ls-fchip' + (filter === 'all' ? ' on' : '') + '" type="button" data-ls="filter" data-f="all">전체 (' + list.length + ')</button>';
    cats.forEach(function (c) {
      var n = 0;
      list.forEach(function (s) { if (s.cat === c) n++; });
      h += '<button class="ls-fchip' + (filter === c ? ' on' : '') + '" type="button" data-ls="filter" data-f="' + e2(c) + '">' + e2(c) + ' (' + n + ')</button>';
    });
    h += '<button class="ls-unread' + (un ? ' on' : '') + '" type="button" role="switch" aria-checked="' + (un ? 'true' : 'false') + '" data-ls="unread"><span class="ls-cb">' + (un ? '✓' : '') + '</span>안 들은 것만</button>';
    h += '</div>';
    var shown = list.filter(function (s) {
      if (filter !== 'all' && s.cat !== filter) return false;
      if (un && itemRec(kid, s.id)) return false;
      return true;
    });
    if (!shown.length) {
      h += '<div class="ls-empty"><b>안 들은 이야기가 없어요!</b><span>이 목록을 다 들었어요. ‘안 들은 것만’을 끄면 전체 이야기가 보여요.</span></div>';
    } else {
      h += '<div class="ls-grid">' + shown.map(function (s) { return storyCard(kid, s); }).join('') + '</div>';
    }
    h += '</section>';
    return h;
  }

  /* ---------- 그리기 : 날짜별 리딩 기록 탭 ---------- */
  function historyHtml(kid) {
    var list = listOf(kid);
    var t = timeMap(kid);
    var byDate = {};
    list.forEach(function (s) {
      var rec = itemRec(kid, s.id);
      if (!rec) return;
      rec.log.forEach(function (d) {
        if (!byDate[d]) byDate[d] = { pieces: 0, items: [], map: {} };
        byDate[d].pieces++;
        if (!byDate[d].map[s.id]) {
          var it = { id: s.id, title: s.emoji + ' ' + s.title, count: 0, color: colorOf(kid, s) };
          byDate[d].map[s.id] = it;
          byDate[d].items.push(it);
        }
        byDate[d].map[s.id].count++;
      });
    });
    var dateSet = {};
    Object.keys(byDate).forEach(function (d) { if (byDate[d].pieces > 0) dateSet[d] = 1; });
    Object.keys(t).forEach(function (d) { if (t[d] > 0) dateSet[d] = 1; });
    var dates = Object.keys(dateSet).sort().reverse();
    var today = todayS();
    var cursor = dateSet[today] ? today : addDaysS(today, -1);
    var streak = 0;
    while (dateSet[cursor]) { streak++; cursor = addDaysS(cursor, -1); }
    var totalPieces = 0;
    Object.keys(byDate).forEach(function (d) { totalPieces += byDate[d].pieces; });
    var totalSec = 0;
    Object.keys(t).forEach(function (d) { totalSec += t[d]; });
    var KID = (window.KIDS && KIDS[kid]) || { name: '' };

    var h = '';
    h += '<div class="ls-stats">' +
      '<div class="ls-stat"><span class="ls-st-ic">🔥</span><span class="ls-st-lb">연속 일수</span><b>' + streak + '일</b></div>' +
      '<div class="ls-stat"><span class="ls-st-ic">📚</span><span class="ls-st-lb">총 들은 편수</span><b>' + totalPieces + '편</b></div>' +
      '<div class="ls-stat"><span class="ls-st-ic">⏱️</span><span class="ls-st-lb">총 들은 시간</span><b>' + minsOf(totalSec) + '분</b></div>' +
      '</div>';
    h += '<div class="ls-streak"><b>' + (streak > 0 ? '🔥 ' + streak + '일 연속' : '아직 연속 기록이 없어요') + '</b><span>' +
      (streak > 0 ? e2(KID.name) + '의 영어 듣기가 ' + streak + '일째 이어지고 있어요' : '이야기를 끝까지 들으면 날짜별 기록이 쌓여요') +
      '</span></div>';
    h += '<h2 class="ls-histtitle">📅 날짜별 리딩 기록 <small>' + e2(KID.name) + ' · 누적 ' + totalPieces + '편</small></h2>';
    if (!dates.length) {
      h += '<div class="ls-empty"><b>아직 기록이 없어요</b><span>이야기를 끝까지 듣거나 ‘다 들었어요’를 누르면 날짜별 기록이 여기에 모여요.</span></div>';
      return h;
    }
    dates.forEach(function (d) {
      var rec = byDate[d];
      var daySec = t[d] || 0;
      var isToday = d === today;
      var pieces = rec ? rec.pieces : 0;
      h += '<article class="ls-day' + (isToday ? ' today' : '') + '" data-date="' + d + '">' +
        '<div class="ls-dayhead"><div class="ls-daydate"><b>' + lblDate(d) + '</b>' + (isToday ? '<em>오늘</em>' : '') + '</div>' +
        '<div class="ls-daymeta">' + (pieces ? '<span>' + pieces + '편</span>' : '') + (daySec ? '<span>' + minsOf(daySec) + '분</span>' : '') + '</div></div>';
      if (rec && rec.items.length) {
        h += '<div class="ls-chips">' + rec.items.map(function (it) {
          return '<span class="ls-chip"><i class="ls-cdot ' + it.color + '"></i><b>' + e2(it.title) + '</b><em>×' + it.count + '</em></span>';
        }).join('') + '</div>';
      }
      h += '</article>';
    });
    return h;
  }

  /* ---------- 전체 그리기 ---------- */
  function enter() {
    var box = document.getElementById('lsBody');
    if (!box || !window.S || !S.root) return;
    var kid = S.who || 'k1';
    LS.kid = kid;

    var h = '';
    h += '<div class="ls-wrap">';
    h += '<div class="ls-toprow">' +
      '<button class="ls-back" type="button" data-ls="back" aria-label="아지트로"><i>‹</i> 아지트로</button>' +
      '<div class="ls-who" role="tablist" aria-label="아이 선택">' +
        '<button class="ls-wbt yun' + (kid === 'k1' ? ' on' : '') + '" type="button" data-ls="who" data-kid="k1" role="tab" aria-selected="' + (kid === 'k1') + '">윤</button>' +
        '<button class="ls-wbt bom' + (kid === 'k2' ? ' on' : '') + '" type="button" data-ls="who" data-kid="k2" role="tab" aria-selected="' + (kid === 'k2') + '">봄</button>' +
      '</div></div>';
    h += '<div class="ls-titlerow"><h1>🎧 윤·봄 영어 듣기</h1></div>';
    h += '<p class="ls-sub">원어민 목소리로 듣고 따라 읽어요</p>';
    h += '<div class="ls-tabs" role="tablist">' +
      '<button class="ls-tab' + (LS.tab === 'listen' ? ' on' : '') + '" type="button" data-ls="tab" data-tab="listen" role="tab" aria-selected="' + (LS.tab === 'listen') + '">🎧 스토리 듣기</button>' +
      '<button class="ls-tab' + (LS.tab === 'history' ? ' on' : '') + '" type="button" data-ls="tab" data-tab="history" role="tab" aria-selected="' + (LS.tab === 'history') + '">📅 날짜별 리딩 기록</button>' +
      '</div>';

    if (LS.tab === 'history') {
      h += '<div class="ls-tabbody">' + historyHtml(kid) + '</div>';
    } else {
      h += summaryHtml(kid);
      h += '<div class="ls-main">' + playerHtml(kid) + listHtml(kid) + '</div>';
    }
    h += '</div>';
    box.innerHTML = h;
    if (PLAY.playing) startTick(); else { stopTick(); paintTime(); }
  }

  function pop() { return false; }
  function leave() { stopPlay(); }

  /* ---------- 클릭 / 키보드 ---------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-ls]') : null;
    if (!el) return;
    var a = el.getAttribute('data-ls');
    if (a === 'back') { stopPlay(); if (window.go) go('map'); }
    else if (a === 'who') { switchKid(el.getAttribute('data-kid')); }
    else if (a === 'tab') { stopPlay(); LS.tab = el.getAttribute('data-tab'); enter(); }
    else if (a === 'filter') { if (S.who) { LS.filter[S.who] = el.getAttribute('data-f'); enter(); } }
    else if (a === 'unread') { if (S.who) { LS.unread[S.who] = !LS.unread[S.who]; enter(); } }
    else if (a === 'story') { pickStory(el.getAttribute('data-id')); }
    else if (a === 'minus') { undo(el.getAttribute('data-id')); }
    else if (a === 'play') { togglePlay(); }
    else if (a === 'spd') { setSpeed(Number(el.getAttribute('data-v'))); }
    else if (a === 'ko') { toggleKo(); }
    else if (a === 'sent') { tapSent(Number(el.getAttribute('data-i'))); }
    else if (a === 'done') { manualDone(); }
  });
  document.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'lsGoalIn') setGoal(ev.target.value);
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter') return;
    if (ev.target && ev.target.id === 'lsGoalIn') { ev.target.blur(); return; }
    if (ev.target && ev.target.getAttribute && ev.target.getAttribute('data-ls') === 'story') {
      pickStory(ev.target.getAttribute('data-id'));
    }
  });

  window.LS = {
    enter: enter, pop: pop, leave: leave, summary: summary,
    stop: stopPlay,
    /* 테스트용 상태 읽기 */
    state: function () { return { tab: LS.tab, kid: LS.kid, speed: LS.speed, showKo: LS.showKo, play: { mode: PLAY.mode, idx: PLAY.idx, playing: PLAY.playing, paused: PLAY.paused, finished: PLAY.finished } }; },
    stories: STORIES
  };
})();
