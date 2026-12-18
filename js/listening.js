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

  /* ---------- 수록 이야기 (봄 30편 · 윤 30편 = 총 60편) ---------- */
  var STORIES = {
    /* 윤 (초5) — 학교·일상 회화 15편 + 모험·미스터리 15편 (각 11~12문장, 대화문 포함) */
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
      },
      {
        id: 'y-dialog-art-class', emoji: '🎨', title: 'Art Class', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: '"Today we are going to draw our favorite animal," says Mr. Park.', ko: '"오늘은 좋아하는 동물을 그려 볼 거예요,"라고 박 선생님이 말해요.' },
          { en: '"What are you going to draw, Yun?" asks my friend Sora.', ko: '"윤아, 너는 뭘 그릴 거야?"라고 내 친구 소라가 물어요.' },
          { en: '"I think I\'ll draw a turtle," I say.', ko: '"나는 거북이를 그릴 것 같아,"라고 내가 말해요.' },
          { en: '"Why a turtle?" she asks.', ko: '"왜 거북이?"라고 소라가 물어요.' },
          { en: '"Because turtles are slow and calm, like me," I laugh.', ko: '"거북이는 나처럼 느긋하고 차분하니까,"라고 나는 웃어요.' },
          { en: 'Sora draws a colorful parrot with bright green wings.', ko: '소라는 밝은 초록 날개를 가진 알록달록한 앵무새를 그려요.' },
          { en: '"Wow, your parrot looks real!" I say.', ko: '"와, 네 앵무새 진짜 같다!"라고 내가 말해요.' },
          { en: '"Thanks. I want it to look like it is flying," she says.', ko: '"고마워. 날아가는 것처럼 보였으면 좋겠어,"라고 소라가 말해요.' },
          { en: 'Mr. Park puts our drawings on the wall.', ko: '박 선생님이 우리 그림을 벽에 붙여요.' },
          { en: '"Look at Yun\'s turtle. It looks so peaceful," he says.', ko: '"윤이의 거북이를 봐. 정말 평화로워 보인다,"라고 선생님이 말해요.' },
          { en: 'Everyone claps, and I feel proud.', ko: '모두가 박수를 쳐 주고, 나는 뿌듯해요.' },
          { en: 'Art class is always too short!', ko: '미술 시간은 항상 너무 짧아요!' }
        ]
      },
      {
        id: 'y-dialog-music-class', emoji: '🎵', title: 'Music Class', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: 'The music teacher, Ms. Lee, brings out a small drum.', ko: '음악 선생님인 이 선생님이 작은 북을 꺼내요.' },
          { en: '"Let\'s learn a new song today," she says.', ko: '"오늘은 새 노래를 배워 볼게요,"라고 선생님이 말해요.' },
          { en: '"Can we play the instruments, too?" asks Junho.', ko: '"악기도 연주해 봐도 돼요?"라고 준호가 물어요.' },
          { en: '"Yes, after we practice singing," she says.', ko: '"그래, 노래 연습을 한 뒤에 하자,"라고 선생님이 말해요.' },
          { en: 'We sing a song about the four seasons.', ko: '우리는 사계절에 관한 노래를 불러요.' },
          { en: '"Please sing louder and smile," says Ms. Lee.', ko: '"더 크게 웃으면서 불러 보세요,"라고 이 선생님이 말해요.' },
          { en: 'Then she gives me a tambourine and gives Sora some bells.', ko: '그다음 선생님은 나에게 탬버린을, 소라에게 방울을 주세요.' },
          { en: '"One, two, three, start!" she says.', ko: '"하나, 둘, 셋, 시작!"이라고 선생님이 말해요.' },
          { en: 'We shake, tap, and sing together.', ko: '우리는 함께 흔들고 두드리며 노래해요.' },
          { en: '"That was great! You are a wonderful band," says Ms. Lee.', ko: '"정말 잘했어요! 멋진 밴드네요,"라고 이 선생님이 말해요.' },
          { en: 'I want to join the school music club next year.', ko: '나는 내년에 학교 음악 동아리에 들어가고 싶어요.' }
        ]
      },
      {
        id: 'y-dialog-rainy-recess', emoji: '🌧️', title: 'Rainy Day Recess', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: '"It\'s raining! We have to stay inside," says our teacher.', ko: '"비가 와요! 안에 있어야 해요,"라고 선생님이 말해요.' },
          { en: '"Oh no, I wanted to play outside," says Mina.', ko: '"아, 밖에서 놀고 싶었는데,"라고 미나가 말해요.' },
          { en: '"Don\'t worry. We can play games in the classroom," I say.', ko: '"걱정 마. 교실에서 놀이할 수 있어,"라고 내가 말해요.' },
          { en: '"Let\'s play a quiz game," says Junho.', ko: '"퀴즈 놀이 하자,"라고 준호가 말해요.' },
          { en: '"Okay! I\'ll be the quiz master," I say.', ko: '"좋아! 내가 퀴즈 진행자 할게,"라고 내가 말해요.' },
          { en: '"What is the biggest animal in the world?" I ask.', ko: '"세상에서 가장 큰 동물은 뭐야?"라고 내가 물어요.' },
          { en: '"An elephant!" shouts Minho.', ko: '"코끼리!"라고 민호가 외쳐요.' },
          { en: '"No, it\'s the blue whale," says Sora.', ko: '"아니야, 대왕고래야,"라고 소라가 말해요.' },
          { en: '"Correct! Sora gets a point," I say.', ko: '"정답! 소라가 1점 얻었어,"라고 내가 말해요.' },
          { en: 'We play until the bell rings.', ko: '우리는 종이 울릴 때까지 놀이해요.' },
          { en: '"The rain stopped! Look outside," says Mina.', ko: '"비가 그쳤어! 밖을 봐,"라고 미나가 말해요.' },
          { en: '"Let\'s go out and jump in the puddles," I laugh.', ko: '"나가서 물웅덩이에 폴짝 뛰자,"라고 나는 웃어요.' }
        ]
      },
      {
        id: 'y-dialog-class-president', emoji: '🗳️', title: 'Class President Election', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: '"Tomorrow we will choose our class president," says Ms. Kim.', ko: '"내일 우리 반 회장을 뽑을 거예요,"라고 김 선생님이 말해요.' },
          { en: '"Who wants to run for president?" she asks.', ko: '"반장에 나가고 싶은 사람 있나요?"라고 선생님이 물어요.' },
          { en: 'My friend Hyun raises his hand. "I want to try!"', ko: '내 친구 현이가 손을 들어요. "저 해 보고 싶어요!"' },
          { en: '"What will you do if you are elected?" Ms. Kim asks.', ko: '"당선되면 무엇을 할 건가요?"라고 김 선생님이 물어요.' },
          { en: '"I will help keep our classroom clean," says Hyun.', ko: '"우리 교실을 깨끗하게 지키도록 도울게요,"라고 현이가 말해요.' },
          { en: '"I will also make a reading corner," he adds.', ko: '"작은 독서 코너도 만들 거예요,"라고 현이가 덧붙여요.' },
          { en: 'Everyone listens to the other candidates, too.', ko: '우리는 다른 후보들의 이야기도 들어요.' },
          { en: 'On voting day, we write a name on a small paper.', ko: '투표하는 날, 우리는 작은 종이에 이름을 적어요.' },
          { en: '"The new class president is Hyun!" Ms. Kim announces.', ko: '"새 회장은 현이입니다!"라고 김 선생님이 발표해요.' },
          { en: 'We all clap and cheer for him.', ko: '우리는 모두 박수를 치며 현이를 응원해요.' },
          { en: '"Thank you! I will do my best," says Hyun with a big smile.', ko: '"고마워! 최선을 다할게,"라고 현이가 활짝 웃으며 말해요.' },
          { en: 'I think I might run next time.', ko: '나는 다음번에는 나도 나가 볼까 생각해요.' }
        ]
      },
      {
        id: 'y-dialog-science-museum', emoji: '🔬', title: 'A Trip to the Science Museum', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: '"Everyone, get on the bus carefully," says Ms. Kim.', ko: '"여러분, 조심해서 버스에 타세요,"라고 김 선생님이 말해요.' },
          { en: 'We are going to the science museum today.', ko: '오늘 우리는 과학관에 가요.' },
          { en: '"Look at this giant dinosaur," says Junho.', ko: '"이 거대한 공룡 좀 봐,"라고 준호가 말해요.' },
          { en: '"Its teeth are as long as my arm," I say.', ko: '"이빨이 내 팔만큼 길어,"라고 내가 말해요.' },
          { en: 'Next, we see a room full of planets.', ko: '다음으로 우리는 행성으로 가득한 방을 봐요.' },
          { en: '"Which planet is the closest to the sun?" asks the guide.', ko: '"태양에 가장 가까운 행성은 어디일까요?"라고 안내 선생님이 물어요.' },
          { en: '"Mercury!" Sora shouts.', ko: '"수성!"이라고 소라가 외쳐요.' },
          { en: '"Correct! Would you like to touch a real meteorite?" the guide asks.', ko: '"정답! 진짜 운석을 만져 보고 싶나요?"라고 안내 선생님이 물어요.' },
          { en: 'We all raise our hands at once.', ko: '우리는 모두 한꺼번에 손을 들어요.' },
          { en: 'After lunch, we watch a fun science show.', ko: '점심을 먹고 우리는 신나는 과학 공연을 봐요.' },
          { en: '"Who wants to try the magic volcano experiment?" the guide asks.', ko: '"마법 화산 실험을 해 볼 사람?"이라고 안내 선생님이 물어요.' },
          { en: '"Me! Me!" we all shout together.', ko: '"저요! 저요!"라고 우리는 다 같이 외쳐요.' }
        ]
      },
      {
        id: 'y-dialog-dentist', emoji: '🦷', title: 'A Visit to the Dentist', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: '"Yun, you have a dentist appointment today," says Mom.', ko: '"윤아, 오늘 치과 예약이 있어,"라고 엄마가 말해요.' },
          { en: '"I don\'t want to go. I\'m scared," I say.', ko: '"가기 싫어요. 무서워요,"라고 내가 말해요.' },
          { en: '"It doesn\'t hurt. The doctor is very kind," she says.', ko: '"아프지 않아. 선생님이 아주 친절하시단다,"라고 엄마가 말해요.' },
          { en: 'At the clinic, a friendly dentist greets me.', ko: '치과에 도착하자 친절한 선생님이 나를 반겨요.' },
          { en: '"Hello, I\'m Dr. Han. Please sit in this big chair," she says.', ko: '"안녕, 나는 한 선생님이란다. 이 커다란 의자에 앉아 볼까?"라고 선생님이 말해요.' },
          { en: '"Is it going to hurt?" I ask.', ko: '"아프지는 않아요?"라고 내가 물어요.' },
          { en: '"No, I\'ll just check your teeth," she answers.', ko: '"아니, 그냥 이만 검사해 볼게,"라고 선생님이 대답해요.' },
          { en: '"Wow, you have clean teeth! Do you brush twice a day?" she asks.', ko: '"와, 이가 아주 깨끗하구나! 하루에 두 번씩 닦니?"라고 선생님이 물어요.' },
          { en: '"Yes, every morning and night," I say.', ko: '"네, 아침저녁으로요,"라고 내가 말해요.' },
          { en: '"Great job. Keep it up," she says and gives me a sticker.', ko: '"잘했어. 계속 그렇게 하렴,"이라고 선생님이 말하며 스티커를 줘요.' },
          { en: '"Actually, that was not scary at all!" I say to Mom.', ko: '"사실 하나도 안 무서웠어요!"라고 나는 엄마에게 말해요.' }
        ]
      },
      {
        id: 'y-dialog-gimbap', emoji: '🍙', title: 'Making Gimbap with Mom', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: '"Mom, can you teach me how to make gimbap?" I ask.', ko: '"엄마, 김밥 만드는 법 가르쳐 줄 수 있어요?"라고 내가 물어요.' },
          { en: '"Sure. First, we wash the vegetables," Mom says.', ko: '"그럼. 먼저 채소를 씻어야 해,"라고 엄마가 말해요.' },
          { en: '"Now what?" I ask.', ko: '"이제 뭘 해요?"라고 내가 물어요.' },
          { en: '"Slice them into long, thin pieces," she says.', ko: '"길고 가늘게 썰어야 한단다,"라고 엄마가 말해요.' },
          { en: 'We roll the rice, egg, carrot, and spinach on the seaweed.', ko: '우리는 김 위에 밥과 달걀, 당근, 시금치를 올려 말아요.' },
          { en: '"Roll it tight, like this," Mom says.', ko: '"이렇게 단단하게 말아야 해,"라고 엄마가 말해요.' },
          { en: '"Oops, mine is a little bigger than yours," I laugh.', ko: '"앗, 내 게 엄마 것보다 조금 더 커요,"라고 나는 웃어요.' },
          { en: '"That\'s okay. A big gimbap is fine for a growing kid," she says.', ko: '"괜찮아. 크게 자라는 아이에겐 큰 김밥이 좋지,"라고 엄마가 말해요.' },
          { en: 'Mom cuts the gimbap into small pieces.', ko: '엄마가 김밥을 먹기 좋게 잘라요.' },
          { en: '"Can I take some to school for lunch tomorrow?" I ask.', ko: '"내일 학교 점심으로 좀 가져가도 돼요?"라고 내가 물어요.' },
          { en: '"Of course. Your friends will like it," she says.', ko: '"물론이지. 친구들이 좋아할 거야,"라고 엄마가 말해요.' },
          { en: 'I put the first piece in my mouth. "Mmm, delicious!"', ko: '나는 첫 조각을 입에 넣어요. "음, 맛있다!"' }
        ]
      },
      {
        id: 'y-dialog-cleaning-day', emoji: '🧹', title: 'Cleaning Day at Home', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: '"Kids, it\'s time to clean the house," says Dad.', ko: '"얘들아, 집 청소할 시간이야,"라고 아빠가 말해요.' },
          { en: '"I\'ll clean the living room," I say.', ko: '"나는 거실을 치울게요,"라고 내가 말해요.' },
          { en: '"I\'ll clean my bedroom," says my little sister.', ko: '"나는 내 방을 치울래요,"라고 여동생이 말해요.' },
          { en: '"Great. I\'ll clean the kitchen," says Dad.', ko: '"좋아. 나는 부엌을 치울게,"라고 아빠가 말해요.' },
          { en: 'I pick up all the toys and put them in the box.', ko: '나는 장난감을 모두 주워 상자에 담아요.' },
          { en: 'Then I find a lost pair of socks under the sofa.', ko: '그때 소파 밑에서 잃어버린 양말 한 켤레를 찾아요.' },
          { en: '"Dad, look! These socks were missing for a month!" I say.', ko: '"아빠, 봐요! 이 양말 한 달 동안 없어졌던 거예요!"라고 내가 말해요.' },
          { en: '"Fantastic! Now the living room looks so clean," Dad laughs.', ko: '"신난다! 이제 거실이 정말 깨끗해 보이네,"라고 아빠가 웃어요.' },
          { en: 'My sister comes out with a big box of old toys.', ko: '여동생이 오래된 장난감이 든 큰 상자를 들고 나와요.' },
          { en: '"Can we give these to someone who needs them?" she asks.', ko: '"이거 필요한 사람에게 줄 수 있나요?"라고 여동생이 물어요.' },
          { en: '"That is a wonderful idea," says Dad.', ko: '"정말 좋은 생각이야,"라고 아빠가 말해요.' }
        ]
      },
      {
        id: 'y-dialog-video-call', emoji: '📱', title: 'A Video Call with Grandma', lv: 3, cat: '학교·일상 회화',
        sents: [
          { en: 'On Sunday evening, my phone rings.', ko: '일요일 저녁, 내 전화가 울려요.' },
          { en: '"Grandma is calling!" I shout.', ko: '"할머니 전화다!"라고 나는 외쳐요.' },
          { en: 'I press the green button and see her smiling face.', ko: '나는 초록 버튼을 누르고 할머니의 웃는 얼굴을 봐요.' },
          { en: '"Hello, my dear! How is school these days?" she asks.', ko: '"안녕, 우리 강아지! 요즘 학교는 어떠니?"라고 할머니가 물어요.' },
          { en: '"It\'s busy but fun. We are learning fractions in math," I say.', ko: '"바쁘지만 재미있어요. 수학 시간에 분수를 배워요,"라고 내가 말해요.' },
          { en: '"Fractions? When I was young, that was hard for me, too," she laughs.', ko: '"분수? 내가 어렸을 때도 그게 어려웠단다,"이라고 할머니가 웃어요.' },
          { en: '"Grandma, did you eat dinner?" I ask.', ko: '"할머니, 저녁 드셨어요?"라고 내가 물어요.' },
          { en: '"Yes, I made your favorite soup. I wish you were here," she says.', ko: '"응, 네가 좋아하는 국을 끓였어. 네가 여기 있으면 좋겠다,"라고 할머니가 말해요.' },
          { en: '"Me too. I\'ll visit you next weekend," I say.', ko: '"저도요. 다음 주말에 놀러 갈게요,"라고 내가 말해요.' },
          { en: '"Bring your friends if you want," she says.', ko: '"친구들 데려와도 좋아,"라고 할머니가 말해요.' },
          { en: '"Okay! I will bring my new drawing, too," I say.', ko: '"네! 새로 그린 그림도 가져갈게요,"라고 내가 말해요.' },
          { en: '"I can\'t wait! Good night, Yun," she says.', ko: '"기다릴게! 잘 자렴, 윤아,"라고 할머니가 말해요.' }
        ]
      },
      {
        id: 'y-story-missing-trophy', emoji: '🏆', title: 'The Missing Trophy', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'Every year, our school displays the golden sports trophy in the front hall.', ko: '해마다 우리 학교는 금빛 운동회 트로피를 현관 홀에 전시해요.' },
          { en: 'But on Monday morning, the glass case was empty!', ko: '그런데 월요일 아침, 유리 진열장이 텅 비어 있었어요!' },
          { en: '"Someone took the trophy!" the principal announced.', ko: '"누군가 트로피를 가져갔어요!"라고 교장 선생님이 알리셨어요.' },
          { en: '"We need to find it before the school sports day on Friday."', ko: '"금요일 학교 운동회 전에 꼭 찾아야 해요."' },
          { en: 'My friends and I decided to investigate.', ko: '나와 친구들은 직접 조사하기로 했어요.' },
          { en: 'Under the glass case, we found a small trail of white powder.', ko: '유리 진열장 아래에서 우리는 하얀 가루가 이어진 작은 자국을 발견했어요.' },
          { en: '"This looks like chalk dust," said Sora.', ko: '"이거 분필 가루 같아,"라고 소라가 말했어요.' },
          { en: 'The trail led to the art room, where a giant banner was being painted.', ko: '그 자국은 커다란 현수막을 그리고 있던 미술실로 이어졌어요.' },
          { en: 'On a shelf, we spotted the trophy, wrapped in a blue cloth.', ko: '선반 위에서 우리는 파란 천에 싸인 트로피를 발견했어요.' },
          { en: '"I just borrowed it to draw it for the banner," said a surprised art teacher.', ko: '"현수막에 그리려고 잠깐 빌려 간 거예요,"라고 미술 선생님이 놀라 말했어요.' },
          { en: '"I was going to return it tonight!"', ko: '"오늘 밤에 돌려놓으려고 했는데!"' },
          { en: 'Everyone laughed, and the trophy was back in its place before lunch.', ko: '모두가 웃었고, 트로피는 점심 전에 제자리로 돌아왔어요.' }
        ]
      },
      {
        id: 'y-story-whispering-cave', emoji: '🕳️', title: 'The Whispering Cave', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'During summer vacation, my family visited a small seaside village.', ko: '여름방학에 우리 가족은 작은 바닷가 마을에 갔어요.' },
          { en: 'An old fisherman told me about a cave that whispers at night.', ko: '한 노인 어부가 밤에 속삭이는 동굴 이야기를 해 주셨어요.' },
          { en: '"When the wind blows, the cave calls people\'s names," he said.', ko: '"바람이 불면 동굴이 사람 이름을 부른단다,"라고 하셨어요.' },
          { en: 'That evening, I walked to the cave with my flashlight.', ko: '그날 저녁, 나는 손전등을 들고 동굴로 걸어갔어요.' },
          { en: 'Inside, I heard a soft sound like "Whoo... Whoo..."', ko: '동굴 안에서 나는 "후우… 후우…" 같은 작은 소리를 들었어요.' },
          { en: '"Hello? Is anyone here?" I called.', ko: '"안녕? 여기 누구 있어요?"라고 나는 외쳤어요.' },
          { en: 'The answer came back: "Hello... hello..."', ko: '메아리가 돌아왔어요. "안녕… 안녕…"' },
          { en: 'Then I realized it was just my own voice echoing.', ko: '그때 그것이 그냥 내 목소리의 메아리라는 걸 깨달았어요.' },
          { en: 'Suddenly, a cool wind blew through a hole in the rock.', ko: '갑자기 바위 구멍으로 시원한 바람이 불어왔어요.' },
          { en: 'The hole made a whistling sound, just like a flute.', ko: '구멍이 마치 피리처럼 휘파람 소리를 냈어요.' },
          { en: 'I put my hand inside and found an old message in a bottle.', ko: '나는 구멍에 손을 넣어 오래된 병 속 쪽지를 찾았어요.' },
          { en: 'The note said, "The sea always keeps a secret." I smiled and took it home.', ko: '쪽지에는 "바다는 언제나 비밀을 간직한단다"라고 적혀 있었어요. 나는 웃으며 집으로 가져왔어요.' }
        ]
      },
      {
        id: 'y-story-lighthouse-light', emoji: '💡', title: 'The Lighthouse Light', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'My grandfather lives in a small house near an old lighthouse.', ko: '할아버지는 오래된 등대 옆 작은 집에 사세요.' },
          { en: 'One night, he looked up and said, "The light is shining again."', ko: '어느 밤, 할아버지는 위를 올려다보며 "불빛이 다시 켜졌네"라고 말씀하셨어요.' },
          { en: '"Isn\'t that a good thing?" I asked.', ko: '"좋은 일 아니에요?"라고 내가 물었어요.' },
          { en: '"The lighthouse has been broken for ten years," he said.', ko: '"저 등대는 10년째 고장 나 있단다,"라고 하셨어요.' },
          { en: 'That night, we walked up the hill to see what was happening.', ko: '그날 밤, 우리는 무슨 일인지 보려고 언덕 위로 올라갔어요.' },
          { en: 'At the top, we saw a tiny light moving back and forth.', ko: '꼭대기에서 우리는 이리저리 움직이는 작은 불빛을 보았어요.' },
          { en: 'It was not a lamp. It was an old woman with a flashlight.', ko: '그건 등대 불이 아니라, 손전등을 든 할머니였어요.' },
          { en: '"I\'m sorry. I\'m looking for my lost cat," she said.', ko: '"죄송해요. 잃어버린 고양이를 찾고 있어요,"라고 하셨어요.' },
          { en: '"She ran into the lighthouse when it started to rain."', ko: '"비가 오기 시작할 때 등대 안으로 뛰어들어 갔어요."' },
          { en: 'We helped her search each floor until we heard a soft "Meow."', ko: '우리는 할머니와 함께 층층이 찾아다니다가 작은 "야옹" 소리를 들었어요.' },
          { en: 'The cat was sleeping in the old lamp room.', ko: '고양이는 오래된 등대 불을 밝히던 방에서 자고 있었어요.' },
          { en: 'The next morning, the village repaired the lighthouse, and the old woman became our new neighbor.', ko: '다음 날 아침, 마을 사람들은 등대를 고쳤고, 그 할머니는 우리의 새 이웃이 되었어요.' }
        ]
      },
      {
        id: 'y-story-robot-lab', emoji: '🤖', title: 'The Robot Lab Mystery', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'Our science club received a strange letter from the old robot lab.', ko: '우리 과학 동아리에 오래된 로봇 연구소에서 이상한 편지가 왔어요.' },
          { en: '"Our robot moves at midnight, but no one knows why."', ko: '"우리 로봇이 한밤중에 움직이는데, 아무도 이유를 모릅니다."' },
          { en: 'My friend Junho and I went there on Friday night.', ko: '친구 준호와 나는 금요일 밤 그곳에 갔어요.' },
          { en: 'We hid behind a big machine and waited quietly.', ko: '우리는 커다란 기계 뒤에 숨어 조용히 기다렸어요.' },
          { en: 'At exactly twelve o\'clock, a small robot rolled across the floor.', ko: '정확히 12시가 되자, 작은 로봇이 바닥을 가로질러 굴러왔어요.' },
          { en: 'It stopped in front of a dusty computer and turned on.', ko: '로봇은 먼지 쌓인 컴퓨터 앞에 멈춰 서서 전원을 켰어요.' },
          { en: '"What is it doing?" Junho whispered.', ko: '"저게 뭐 하는 거지?"라고 준호가 속삭였어요.' },
          { en: 'The robot typed a message on the screen: "Please charge me."', ko: '로봇은 화면에 이렇게 적었어요. "충전해 주세요."' },
          { en: 'We looked at the manual and found a hidden power switch.', ko: '우리는 설명서를 보고 숨겨진 전원 스위치를 찾았어요.' },
          { en: 'The robot\'s battery was almost empty.', ko: '로봇의 배터리가 거의 다 떨어져 있었어요.' },
          { en: 'When we plugged it in, its eyes lit up and it said, "Thank you, friends!"', ko: '우리가 전원을 꽂자 로봇의 눈이 반짝이며 "고마워요, 친구들!"이라고 말했어요.' },
          { en: 'The lab director laughed and gave us a tiny robot as a gift.', ko: '연구소장님은 웃으시며 우리에게 작은 로봇을 선물로 주셨어요.' }
        ]
      },
      {
        id: 'y-story-time-capsule', emoji: '📦', title: 'The Time Capsule', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'Our school was going to knock down the old playground wall.', ko: '우리 학교는 오래된 운동장 담장을 허물 예정이었어요.' },
          { en: 'Before it was gone, we found a metal box hidden in the corner.', ko: '담장이 사라지기 전에, 우리는 구석에 숨겨진 금속 상자를 발견했어요.' },
          { en: 'The box was covered in dust and had a date from thirty years ago.', ko: '상자는 먼지투성이였고 30년 전 날짜가 적혀 있었어요.' },
          { en: 'Inside were letters, photos, and a small key.', ko: '안에는 편지와 사진, 그리고 작은 열쇠가 들어 있었어요.' },
          { en: 'The first letter said, "To the children of the future, find the key\'s lock."', ko: '첫 번째 편지에는 "미래의 아이들에게, 이 열쇠의 자물쇠를 찾아라"라고 적혀 있었어요.' },
          { en: 'We looked all around the playground, but nothing fit.', ko: '우리는 운동장을 샅샅이 뒤졌지만 맞는 자물쇠가 없었어요.' },
          { en: '"Look at the old photo. There is a tree in front of the school," said Mina.', ko: '"이 오래된 사진을 봐. 학교 앞에 나무가 있어,"라고 미나가 말했어요.' },
          { en: 'We ran to the big tree and found a small lockbox at its roots.', ko: '우리는 큰 나무로 달려가 뿌리에서 작은 자물쇠 상자를 찾았어요.' },
          { en: 'The key opened it perfectly.', ko: '열쇠로 상자를 딱 열었어요.' },
          { en: 'Inside was a note and two old coins.', ko: '안에는 쪽지와 오래된 동전 두 개가 있었어요.' },
          { en: 'The note said, "We wished for a library for our school. Did it come true?"', ko: '쪽지에는 "우리는 우리 학교에 도서관이 생기길 바랐어. 그 소원이 이루어졌니?"라고 적혀 있었어요.' },
          { en: 'We laughed and wrote back: "Yes, and it is our favorite place!"', ko: '우리는 웃으며 답장을 썼어요. "응, 그리고 우리가 제일 좋아하는 곳이야!"' }
        ]
      },
      {
        id: 'y-story-silent-piano', emoji: '🎹', title: 'The Silent Piano', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'There is an old piano in the corner of our music room.', ko: '우리 음악실 구석에는 오래된 피아노가 있어요.' },
          { en: 'Nobody plays it because one of its keys is missing.', ko: '건반 하나가 없어서 아무도 그 피아노를 치지 않아요.' },
          { en: 'One morning, I heard music coming from the music room.', ko: '어느 아침, 음악실에서 음악 소리가 들려왔어요.' },
          { en: '"Who is playing?" I wondered.', ko: '"누가 치고 있지?"라고 나는 궁금해졌어요.' },
          { en: 'The music room was empty, but the lid of the piano was open.', ko: '음악실은 비어 있었지만 피아노 뚜껑은 열려 있었어요.' },
          { en: 'I looked inside and saw a small bird caught between the strings.', ko: '안을 들여다보니 작은 새 한 마리가 줄 사이에 끼어 있었어요.' },
          { en: 'It was the bird\'s wings that made the piano strings ring!', ko: '피아노 줄을 울린 건 바로 그 새의 날개였어요!' },
          { en: 'I carefully opened the little door and let it out.', ko: '나는 조심조심 작은 문을 열어 새를 꺼내 줬어요.' },
          { en: 'The bird flew around the room and landed on my shoulder.', ko: '새는 방 안을 한 바퀴 날더니 내 어깨에 앉았어요.' },
          { en: 'Its leg was hurt, so I took it to the nurse\'s office.', ko: '다리가 다쳐서 나는 새를 보건실로 데려갔어요.' },
          { en: 'Two days later, the bird flew back to the window and sang.', ko: '이틀 뒤, 새는 창문으로 돌아와 노래를 불렀어요.' },
          { en: 'Ms. Lee fixed the missing key, and the piano sounded beautiful again.', ko: '이 선생님이 빠진 건반을 고쳐 주셨고, 피아노는 다시 아름다운 소리를 냈어요.' }
        ]
      },
      {
        id: 'y-story-bamboo-forest', emoji: '🎋', title: 'The Bamboo Forest Trail', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'Our family went on a trip to a bamboo forest.', ko: '우리 가족은 대나무 숲으로 여행을 갔어요.' },
          { en: 'The trees were so tall that they touched the sky.', ko: '대나무는 하늘에 닿을 만큼 아주 높았어요.' },
          { en: 'A sign said, "Follow the green trail to the hidden spring."', ko: '안내판에는 "초록 길을 따라 숨겨진 샘으로 가세요"라고 적혀 있었어요.' },
          { en: 'My little sister and I ran ahead along the trail.', ko: '나와 여동생은 길을 따라 먼저 달려갔어요.' },
          { en: '"Wait! Where is the trail?" she asked.', ko: '"잠깐! 길이 어디로 갔지?"라고 여동생이 물었어요.' },
          { en: 'The path had disappeared under a pile of leaves.', ko: '오솔길은 낙엽 더미 아래로 사라져 있었어요.' },
          { en: '"Let\'s look for clues," I said.', ko: '"단서를 찾아보자,"라고 내가 말했어요.' },
          { en: 'We found small white stones placed every few steps.', ko: '우리는 몇 걸음마다 놓인 작은 흰 돌들을 발견했어요.' },
          { en: 'We followed the stones until we heard water.', ko: '우리는 물소리가 들릴 때까지 돌을 따라갔어요.' },
          { en: 'A cool blue spring was shining behind a wall of bamboo.', ko: '대나무 벽 뒤에서 시원한 파란 샘이 반짝이고 있었어요.' },
          { en: 'An old man with a bamboo hat sat beside it.', ko: '대나무 삿갓을 쓴 노인이 그 옆에 앉아 계셨어요.' },
          { en: '"You found it! Would you like a cup of bamboo tea?" he smiled.', ko: '"찾았구나! 대나무 차 한 잔 마실래?"라고 노인이 웃으며 말했어요.' }
        ]
      },
      {
        id: 'y-story-old-harbor', emoji: '⚓', title: 'The Treasure of the Old Harbor', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'I helped my uncle clean his boat at the old harbor.', ko: '나는 오래된 항구에서 삼촌의 배를 청소해 드렸어요.' },
          { en: 'In the corner of the dock, we found an ancient wooden chest.', ko: '부두 구석에서 우리는 오래된 나무 상자를 발견했어요.' },
          { en: 'The lock was broken, but the chest would not open.', ko: '자물쇠는 망가졌는데도 상자는 열리지 않았어요.' },
          { en: '"Maybe it belongs to the old captain who lived here," said my uncle.', ko: '"여기 살았던 옛 선장님 물건일지도 모르지,"라고 삼촌이 말했어요.' },
          { en: 'I looked at an old painting on the wall.', ko: '나는 벽에 걸린 오래된 그림을 바라보았어요.' },
          { en: 'In it, the captain held a small silver fish.', ko: '그림 속 선장은 작은 은빛 물고기를 들고 있었어요.' },
          { en: 'We found a metal fish on the chest\'s lid and turned it.', ko: '우리는 상자 뚜껑에서 금속 물고기를 찾아 돌렸어요.' },
          { en: 'Click! The chest opened slowly.', ko: '딸깍! 상자가 천천히 열렸어요.' },
          { en: 'Inside were a compass, an old map, and a captain\'s diary.', ko: '안에는 나침반과 오래된 지도, 그리고 선장의 일기가 있었어요.' },
          { en: 'The map marked a tiny island near our town.', ko: '지도에는 우리 동네 근처의 작은 섬이 표시되어 있었어요.' },
          { en: '"We can use this map to find the spot," my uncle said excitedly.', ko: '"이 지도로 그곳을 찾아갈 수 있겠어,"라고 삼촌이 신나게 말했어요.' },
          { en: 'We sailed there and found nothing but a beautiful view. Sometimes the real treasure is the adventure.', ko: '우리는 배를 타고 가서 아름다운 풍경 말고는 아무것도 찾지 못했어요. 진짜 보물은 모험이라는 걸 알았어요.' }
        ]
      },
      {
        id: 'y-story-rooftop-signal', emoji: '📡', title: 'The Signal from the Rooftop', lv: 4, cat: '모험·미스터리',
        sents: [
          { en: 'Last night, I noticed a flashing light on the roof of our school.', ko: '어젯밤, 나는 우리 학교 옥상에서 반짝이는 불빛을 보았어요.' },
          { en: 'It was blinking red, green, and blue in a strange rhythm.', ko: '그 불빛은 이상한 박자로 빨강, 초록, 파랑으로 깜빡였어요.' },
          { en: '"Is someone sending a message?" I thought.', ko: '"누가 신호를 보내는 걸까?"라고 나는 생각했어요.' },
          { en: 'The next day, I told my friends about the light.', ko: '다음 날, 나는 친구들에게 그 불빛 이야기를 했어요.' },
          { en: 'That evening, we waited behind the fence with a notebook.', ko: '그날 저녁, 우리는 공책을 들고 울타리 뒤에서 기다렸어요.' },
          { en: 'Long... two short lights... long... short...', ko: '길게… 짧게 두 번… 길게… 짧게…' },
          { en: '"It\'s Morse code!" Sora shouted.', ko: '"모스 부호야!"라고 소라가 외쳤어요.' },
          { en: 'We wrote down the letters: "S-O-S."', ko: '우리는 글자를 적었어요. "S-O-S."' },
          { en: '"Someone needs help!" said Junho.', ko: '"누군가 도움이 필요해!"라고 준호가 말했어요.' },
          { en: 'We ran to the roof and found a boy from our school.', ko: '우리는 옥상으로 달려 올라가 우리 학교 남자아이를 발견했어요.' },
          { en: '"I wanted to see if anyone was clever enough to find me," he grinned.', ko: '"나를 찾아낼 만큼 똑똑한 친구가 있는지 보고 싶었어,"라고 그 아이가 씩 웃었어요.' },
          { en: 'He turned out to be the president of our science club, and he wanted to invite us to join.', ko: '그 아이는 우리 과학 동아리 회장이었고, 우리를 동아리에 초대하고 싶었다고 했어요.' }
        ]
      }
    ],

    /* 봄 — 초1 기초 15편(4~5문장) + 초2 일상·동화 15편(7문장) */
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
      },
      {
        id: 'b1-my-puppy-max', emoji: '🐕', title: 'My Puppy Max', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'I have a puppy.', ko: '나는 강아지가 있어요.' },
          { en: 'His name is Max.', ko: '강아지 이름은 맥스예요.' },
          { en: 'Max is brown and small.', ko: '맥스는 갈색이고 작아요.' },
          { en: 'He wags his tail when he sees me.', ko: '맥스는 나를 보면 꼬리를 흔들어요.' },
          { en: 'I love my puppy Max!', ko: '나는 내 강아지 맥스를 사랑해요!' }
        ]
      },
      {
        id: 'b1-blue-car', emoji: '🚗', title: 'My Blue Car', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'Look at my blue car.', ko: '내 파란 자동차를 봐요.' },
          { en: 'It is small and fast.', ko: '작고 빨라요.' },
          { en: 'I push it on the floor.', ko: '나는 바닥에서 자동차를 밀어요.' },
          { en: 'Vroom, vroom! Go, blue car!', ko: '부릉부릉! 가라, 파란 자동차!' }
        ]
      },
      {
        id: 'b1-little-bird', emoji: '🐦', title: 'A Little Bird', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'I see a little bird.', ko: '나는 작은 새를 봐요.' },
          { en: 'It is on the green tree.', ko: '새는 초록 나무 위에 있어요.' },
          { en: 'The bird is yellow and brown.', ko: '새는 노랗고 갈색이에요.' },
          { en: 'It sings, "Tweet, tweet!"', ko: '새가 "짹짹!" 하고 노래해요.' },
          { en: 'Hello, little bird!', ko: '안녕, 작은 새야!' }
        ]
      },
      {
        id: 'b1-yellow-banana', emoji: '🍌', title: 'Yellow Banana', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'This is a yellow banana.', ko: '이건 노란 바나나예요.' },
          { en: 'It is long and soft.', ko: '길고 부드러워요.' },
          { en: 'I peel the banana.', ko: '나는 바나나 껍질을 벗겨요.' },
          { en: 'I take a big bite.', ko: '크게 한 입 베어 물어요.' },
          { en: 'Mmm, it is sweet!', ko: '음, 달콤해요!' }
        ]
      },
      {
        id: 'b1-good-morning-mom', emoji: '👩', title: 'Good Morning, Mom', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'Good morning, Mom!', ko: '좋은 아침이에요, 엄마!' },
          { en: 'I wash my face.', ko: '나는 세수를 해요.' },
          { en: 'Mom gives me warm milk.', ko: '엄마가 따뜻한 우유를 줘요.' },
          { en: 'Thank you, Mom!', ko: '고마워요, 엄마!' }
        ]
      },
      {
        id: 'b1-red-ball', emoji: '⚽', title: 'My Red Ball', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'I have a red ball.', ko: '나는 빨간 공이 있어요.' },
          { en: 'I throw the ball up.', ko: '나는 공을 위로 던져요.' },
          { en: 'The ball bounces on the floor.', ko: '공이 바닥에서 통통 튀어요.' },
          { en: 'I catch the ball with both hands.', ko: '나는 두 손으로 공을 받아요.' },
          { en: 'Catch, throw, catch! So fun!', ko: '받고, 던지고, 받고! 정말 재미있어요!' }
        ]
      },
      {
        id: 'b1-i-can-jump', emoji: '🐰', title: 'I Can Jump', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'Look! I can jump.', ko: '봐요! 나는 뛸 수 있어요.' },
          { en: 'I jump like a rabbit.', ko: '나는 토끼처럼 폴짝 뛰어요.' },
          { en: 'Up, up, high in the air!', ko: '위로, 위로, 하늘 높이!' },
          { en: 'Jump, jump, jump with me!', ko: '나랑 같이 폴짝, 폴짝, 뛰어요!' }
        ]
      },
      {
        id: 'b1-big-and-small', emoji: '🐘', title: 'Big and Small', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'The elephant is big.', ko: '코끼리는 커요.' },
          { en: 'The mouse is small.', ko: '쥐는 작아요.' },
          { en: 'The tree is tall.', ko: '나무는 높아요.' },
          { en: 'The flower is short.', ko: '꽃은 낮아요.' },
          { en: 'Big and small, tall and short!', ko: '크고 작고, 높고 낮아요!' }
        ]
      },
      {
        id: 'b1-bye-bye-birds', emoji: '👋', title: 'Bye-Bye, Birds', lv: 1, cat: '초1 기초',
        sents: [
          { en: 'The sun is going down.', ko: '해가 지고 있어요.' },
          { en: 'The birds fly to their home.', ko: '새들이 집으로 날아가요.' },
          { en: 'I wave my hand to them.', ko: '나는 새들에게 손을 흔들어요.' },
          { en: 'Bye-bye, birds! See you tomorrow!', ko: '안녕, 새들아! 내일 또 봐!' }
        ]
      },
      {
        id: 'b2-new-bicycle', emoji: '🚲', title: 'My New Bicycle', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'Today is a very special day.', ko: '오늘은 아주 특별한 날이에요.' },
          { en: 'I got a new bicycle from Grandma.', ko: '나는 할머니에게 새 자전거를 받았어요.' },
          { en: 'It is pink with a white basket.', ko: '자전거는 하얀 바구니가 달린 분홍색이에요.' },
          { en: 'At first, I was afraid to ride it.', ko: '처음에는 타는 게 무서웠어요.' },
          { en: 'Dad held the back of my seat and ran with me.', ko: '아빠가 내 안장 뒤를 잡고 같이 달려 줬어요.' },
          { en: '"You can do it! Keep going!" he said.', ko: '"할 수 있어! 계속 가 봐!"라고 아빠가 말했어요.' },
          { en: 'Now I can ride all by myself!', ko: '이제 나는 혼자서도 탈 수 있어요!' }
        ]
      },
      {
        id: 'b2-grandmas-garden', emoji: '🌷', title: 'Grandma\'s Garden', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'On Sunday, I visit Grandma\'s garden.', ko: '일요일마다 나는 할머니의 정원에 가요.' },
          { en: 'There are many pretty flowers in it.', ko: '정원에는 예쁜 꽃이 아주 많아요.' },
          { en: 'The roses are red and the tulips are yellow.', ko: '장미는 빨갛고 튤립은 노래요.' },
          { en: 'Grandma gives me a small watering can.', ko: '할머니가 나에게 작은 물뿌리개를 주세요.' },
          { en: 'I water the flowers one by one.', ko: '나는 꽃들에 하나씩 물을 줘요.' },
          { en: 'A butterfly lands on a pink flower.', ko: '나비 한 마리가 분홍 꽃 위에 앉아요.' },
          { en: 'Grandma smiles and says, "You are a good helper!"', ko: '할머니는 웃으며 "너는 좋은 도우미구나!"라고 말해요.' }
        ]
      },
      {
        id: 'b2-lost-mitten', emoji: '🧤', title: 'The Lost Mitten', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'It is a cold winter morning.', ko: '추운 겨울 아침이에요.' },
          { en: 'I put on my hat, scarf, and mittens.', ko: '나는 모자와 목도리, 장갑을 껴요.' },
          { en: 'At school, I look at my hands. Oh no! One mitten is gone!', ko: '학교에서 손을 보았어요. 어머나! 장갑 한 짝이 없어졌어요!' },
          { en: 'My friend Jina helps me look for it.', ko: '내 친구 지나가 같이 찾아 줘요.' },
          { en: 'We find it under the slide in the playground.', ko: '우리는 운동장 미끄럼틀 밑에서 장갑을 찾았어요.' },
          { en: 'A little sparrow is sitting next to it.', ko: '작은 참새 한 마리가 그 옆에 앉아 있어요.' },
          { en: '"Maybe the sparrow wanted to keep warm," Jina laughs.', ko: '"참새가 따뜻하게 있고 싶었나 봐,"라고 지나가 웃어요.' }
        ]
      },
      {
        id: 'b2-breakfast-time', emoji: '🥞', title: 'Breakfast Time', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'I wake up to a yummy smell.', ko: '나는 맛있는 냄새에 잠이 깨요.' },
          { en: 'Mom is making pancakes in the kitchen.', ko: '엄마가 부엌에서 팬케이크를 만들어요.' },
          { en: 'The pancakes are round and golden.', ko: '팬케이크는 동글동글하고 노릇해요.' },
          { en: 'I put honey and strawberries on top.', ko: '나는 위에 꿀과 딸기를 올려요.' },
          { en: 'Dad pours a glass of orange juice for me.', ko: '아빠가 나에게 오렌지 주스 한 잔을 따라 줘요.' },
          { en: 'My little brother eats three pancakes!', ko: '내 남동생은 팬케이크를 세 개나 먹어요!' },
          { en: 'Breakfast with my family is the best.', ko: '가족과 함께하는 아침이 제일 좋아요.' }
        ]
      },
      {
        id: 'b2-little-frog', emoji: '🐸', title: 'The Little Frog', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'One rainy morning, I find a little frog.', ko: '비 오는 어느 아침, 나는 작은 개구리를 발견해요.' },
          { en: 'It is sitting on the wet road.', ko: '개구리는 젖은 길 위에 앉아 있어요.' },
          { en: '"Are you lost?" I ask.', ko: '"길을 잃었니?"라고 내가 물어요.' },
          { en: 'The frog jumps into my hands.', ko: '개구리가 내 손 안으로 폴짝 뛰어들어요.' },
          { en: 'I take it to the pond near my house.', ko: '나는 개구리를 집 근처 연못으로 데려가요.' },
          { en: 'It says, "Croak, croak!" and jumps into the water.', ko: '개구리는 "개굴개굴!" 하고 울며 물속으로 뛰어들어요.' },
          { en: '"Goodbye, little frog! Be happy!" I say.', ko: '"안녕, 작은 개구리야! 행복해!"라고 내가 말해요.' }
        ]
      },
      {
        id: 'b2-snowy-morning', emoji: '❄️', title: 'Snowy Morning', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'I open my eyes and look outside.', ko: '나는 눈을 뜨고 밖을 내다봐요.' },
          { en: 'Everything is white! It snowed last night.', ko: '모든 게 하얘요! 어젯밤에 눈이 왔어요.' },
          { en: 'I put on my warm coat and boots.', ko: '나는 따뜻한 코트와 장화를 신어요.' },
          { en: 'My sister and I run to the yard.', ko: '나와 여동생은 마당으로 달려가요.' },
          { en: 'We make a big snowman with a carrot nose.', ko: '우리는 당근 코를 가진 커다란 눈사람을 만들어요.' },
          { en: 'Then we throw soft snowballs at each other.', ko: '그리고는 서로에게 폭신한 눈덩이를 던져요.' },
          { en: 'Inside, Mom gives us hot chocolate.', ko: '집 안에서 엄마가 따뜻한 초콜릿을 줘요.' }
        ]
      },
      {
        id: 'b2-friends-birthday', emoji: '🎈', title: 'My Friend\'s Birthday Party', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'Today is my friend Mina\'s birthday.', ko: '오늘은 내 친구 미나의 생일이에요.' },
          { en: 'I go to her house with a present.', ko: '나는 선물을 들고 미나의 집에 가요.' },
          { en: 'The house is full of colorful balloons.', ko: '집 안은 알록달록한 풍선으로 가득해요.' },
          { en: 'We eat cake and play fun games.', ko: '우리는 케이크를 먹고 재미있는 놀이를 해요.' },
          { en: 'Mina opens her presents one by one.', ko: '미나는 선물을 하나씩 열어요.' },
          { en: 'She loves the drawing I made for her.', ko: '미나는 내가 그려 준 그림을 아주 좋아해요.' },
          { en: '"Thank you! You are my best friend," she says.', ko: '"고마워! 너는 내 가장 친한 친구야,"라고 미나가 말해요.' }
        ]
      },
      {
        id: 'b2-at-the-supermarket', emoji: '🛒', title: 'At the Supermarket', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'My mom and I go to the supermarket.', ko: '나와 엄마는 슈퍼마켓에 가요.' },
          { en: 'Mom takes a red shopping cart.', ko: '엄마는 빨간 쇼핑 카트를 끌고 와요.' },
          { en: 'We need eggs, apples, and bread.', ko: '우리는 달걀과 사과, 빵이 필요해요.' },
          { en: 'I find the apples and put them in the cart.', ko: '나는 사과를 찾아 카트에 담아요.' },
          { en: 'At the end, Mom buys me a small treat.', ko: '마지막에 엄마가 나에게 작은 간식을 사 줘요.' },
          { en: 'I choose a box of chocolate milk.', ko: '나는 초콜릿 우유 한 개를 골라요.' },
          { en: '"Thank you for helping me!" Mom says.', ko: '"도와줘서 고마워!"라고 엄마가 말해요.' }
        ]
      },
      {
        id: 'b2-trip-to-the-zoo', emoji: '🦁', title: 'A Trip to the Zoo', lv: 2, cat: '초2 일상·동화',
        sents: [
          { en: 'On Saturday, my family goes to the zoo.', ko: '토요일에 우리 가족은 동물원에 가요.' },
          { en: 'First, we see two big lions sleeping.', ko: '먼저 우리는 커다란 사자 두 마리가 자는 걸 봐요.' },
          { en: 'Next, I feed leaves to a hungry giraffe.', ko: '다음으로 나는 배고픈 기린에게 나뭇잎을 줘요.' },
          { en: 'The giraffe\'s neck is very, very long.', ko: '기린의 목은 정말 정말 길어요.' },
          { en: 'A funny monkey waves at us from a tree.', ko: '웃기는 원숭이 한 마리가 나무 위에서 우리에게 손을 흔들어요.' },
          { en: 'My favorite is the little baby elephant.', ko: '내가 제일 좋아하는 건 아기 코끼리예요.' },
          { en: 'We take many pictures and go home smiling.', ko: '우리는 사진을 많이 찍고 웃으며 집에 돌아와요.' }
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
