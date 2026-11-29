export interface ScriptKo {
  label?: string;
  title: string;
  character: string;
  situation: string;
  range?: string;
  /** Language of the script text itself, for screen readers. */
  lang: 'en' | 'es';
}

/** Korean display text for 01-monologue-scripts entries, keyed by file name. The script text stays in its original language. */
export const scriptsKo: Record<string, ScriptKo> = {
  'as-you-like-it-stage': { label: '뜻대로 하세요', title: '온 세상은 무대', character: '제이퀴즈, 우울한 귀족', situation: '아든 숲에서, 올랜도가 음식을 달라며 뛰어든 뒤 추방된 공작에게 말한다.', lang: 'en' },
  'cold-restraint-sample': { label: '샘플', title: '차가운 절제', character: '미리암, 50대, 병원 행정가', situation: '다 큰 아들에게 그가 자란 집을 팔기로 이미 서류에 서명했다고 말한다. 아들은 따지러 왔다. 그녀는 차분하고 정확하며, 누가 손대는 것을 원하지 않는다.', range: '낮은 감정, 높은 통제. 감정은 틈 사이에 있다.', lang: 'en' },
  'coriolanus-volumnia': { label: '코리올레이너스', title: '이대로 우리를 떠나지 마라', character: '볼럼니아, 코리올레이너스의 어머니', situation: '아들이 적군을 이끌고 로마로 진격한다. 그녀는 아들의 아내와 아이를 데리고 진영으로 찾아가 그를 막으려 한다.', lang: 'en' },
  'don-juan-tenorio-panteon': { label: '돈 후안 테노리오', title: '나의 선한 아버지는 이곳에', character: '돈 후안 테노리오', situation: '밤에 몰래 세비야로 돌아와, 아버지가 그의 결투 희생자들을 위해 세운 묘당을 찾고 평생의 단 하나뿐인 사랑 도냐 이네스의 석상에게 말을 건다.', lang: 'es' },
  'el-burlador-de-sevilla-carta': { label: '세비야의 난봉꾼', title: '그리고 목소리는 사라졌다 (도냐 아나의 편지)', character: '돈 후안 테노리오', situation: '밤의 세비야 거리에서, 베일을 쓴 여인에게 모타 후작에게 편지를 전하겠다고 약속한 직후다. 혼자 남자 편지를 뜯어 도냐 아나의 간청을 소리 내어 읽고, 벌써 새 유혹을 음미한다.', lang: 'es' },
  'el-si-de-las-ninas-don-diego': { label: '처녀들의 승낙', title: '나는 그들을 갈라놓을 수 있었다', character: '돈 디에고, 젊은 프란시스카와 약혼한 나이 든 남자', situation: '프란시스카가 자기 조카 카를로스를 사랑한다는 것을 알고 혼인을 포기하며, 진짜 원흉으로 부모와 후견인이 강요하는 정략결혼을 지목한다.', lang: 'es' },
  'explosive-confrontation-sample': { label: '샘플', title: '폭발하는 대립', character: '레나타, 30대, 소송 변호사', situation: '오빠가 2년 동안 가족 회사의 손실을 숨겨 왔다는 것을 알고 그의 사무실에 와 있다. 그녀가 절대 보지 못할 거라 그가 믿었던 장부를 방금 읽었다.', range: '큰 소리, 빠른 속도. 통제가 단계적으로 무너지고, 분노는 겨눠져 있다.', lang: 'en' },
  'faustus-final-hour': { label: '포스터스 박사', title: '아, 포스터스, 이제 네게 남은 건 단 한 시간뿐', character: '포스터스 박사', situation: '자정 전 마지막 한 시간, 24년 전 맺은 계약의 대가를 악마가 받으러 올 시각이다.', lang: 'en' },
  'faustus-helen': { label: '포스터스 박사', title: '이것이 천 척의 배를 띄운 얼굴인가', character: '포스터스 박사', situation: '극의 후반, 트로이의 헬레네 모습을 한 혼령을 불러내 자신을 불멸로 만들어 달라고 청한다.', lang: 'en' },
  'fuenteovejuna-laurencia': { label: '푸엔테오베후나', title: '여러 이유로', character: '라우렌시아, 마을 여인', situation: '기사단장이 그녀를 납치해 폭행했는데도 마을 회의의 남자들은 아무것도 하지 않았다. 그녀는 그들을 부끄럽게 만들어 봉기하게 한다.', lang: 'es' },
  'hamlet-rogue': { label: '햄릿', title: '아, 나는 얼마나 비열한 노예인가', character: '햄릿, 덴마크 왕자', situation: '유랑 배우들이 떠난 뒤 혼자 남아, 한 배우가 헤큐바를 위해 우는 모습을 본 직후다.', lang: 'en' },
  'hamlet-to-be': { label: '햄릿', title: '사느냐, 죽느냐', character: '햄릿, 덴마크 왕자', situation: '홀로, 혹은 홀로라고 믿으며, 성에서 오필리아를 만나기 직전이다.', lang: 'en' },
  'henry-iv-honour': { label: '헨리 4세 1부', title: '명예가 나를 부추긴다', character: '존 폴스타프 경', situation: '전투 직전, 왕자가 그에게 왕에게 목숨 하나를 빚졌다고 일깨운 뒤 혼자 남는다.', lang: 'en' },
  'henry-v-crispin': { label: '헨리 5세', title: '그렇게 바라는 자가 누구냐?', character: '헨리 5세', situation: '아쟁쿠르 전투 아침, 수적으로 열세인 가운데 웨스트모어랜드가 병사가 더 있었으면 하고 바랄 때다.', lang: 'en' },
  'henry-viii-wolsey': { label: '헨리 8세', title: '안녕, 길고 긴 안녕', character: '울지 추기경', situation: '왕에게 관직을 박탈당하고 혼자 남아, 자신이 잃은 것에 대해 혼잣말을 한다.', lang: 'en' },
  'julius-caesar-antony': { label: '줄리어스 시저', title: '친구들이여, 로마인들이여, 동포들이여', character: '마크 안토니', situation: '시저의 장례식에서 암살자들이 듣는 가운데, 그들을 공격하지 않는다는 조건으로 연설을 허락받았다.', lang: 'en' },
  'julius-caesar-brutus': { label: '줄리어스 시저', title: '로마인들이여, 동포들이여, 사랑하는 이들이여', character: '마커스 브루투스', situation: '암살 직후, 로마 군중 앞에서 그 일을 정당화한다.', lang: 'en' },
  'king-john-constance': { label: '존 왕', title: '슬픔이 떠난 아이의 방을 채운다', character: '콘스턴스, 아서 왕자의 어머니', situation: '아들이 존 왕에게 포로로 잡혀갔고, 곁에 있던 이가 그녀에게 진정하라고 말한다.', lang: 'en' },
  'la-purpura-de-la-rosa-venus': { label: '장미의 진홍', title: '이 무슨 갈망인가?', character: '비너스, 인간 아도니스를 사랑하는 여신', situation: '숲에서 아도니스를 찾다가 잠든 그를 발견하고 질투와 그리움 사이에서 스스로와 다툰다. 스페인 최초의 사르수엘라(음악 후안 이달고, 1660년 초연)에 나오는 노래 아리아다.', lang: 'es' },
  'la-verdad-sospechosa-salamanca': { label: '의심스러운 진실', title: '살라망카에서, 아버지 (돈 가르시아의 이야기)', character: '돈 가르시아', situation: '아버지 돈 벨트란이 마드리드에서 혼처를 정해 두었다. 이를 피하려고 이미 결혼했다고 주장하며 살라망카에서의 정교한 비밀 연애를 즉석에서 지어낸다. 아버지가 믿어 버릴 만큼 생생한 거짓말, 이 극의 유명한 "이야기"다.', lang: 'es' },
  'la-vida-es-sueno-ay-misero': { label: '인생은 꿈', title: '아, 가련한 나여!', character: '세히스문도, 태어날 때부터 갇힌 왕자', situation: '탑에 사슬로 묶인 채, 태어난 것이 무슨 죄냐고 하늘에 따지며 자신을 새, 짐승, 물고기, 시냇물과 견준다.', lang: 'es' },
  'la-vida-es-sueno-rosaura': { label: '인생은 꿈', title: '사나운 히포그리프여', character: '로사우라, 남장한 귀족 여성', situation: '해 질 녘 날뛰는 말을 타고 산을 넘어 폴란드로 들어오다 땅에 내동댕이쳐지고, 자신을 이토록 험하게 맞는 땅을 저주한다.', lang: 'es' },
  'la-vida-es-sueno-suena-el-rey': { label: '인생은 꿈', title: '왕은 자신이 왕인 꿈을 꾼다', character: '세히스문도', situation: '하루 동안 왕자로 다스린 뒤 다시 탑 속에 사슬로 묶인 자신을 발견하고, 인생 자체가 꿈이라고 결론짓는다.', lang: 'es' },
  'lear-edmund': { label: '리어 왕', title: '너, 자연이여, 나의 여신이여', character: '에드먼드, 글로스터 백작의 서자', situation: '위조한 편지를 들고 무대에 홀로 서서, 적자인 형 에드거를 파멸시키기로 결심한다.', lang: 'en' },
  'lear-storm': { label: '리어 왕', title: '불어라, 바람아, 네 뺨이 터지도록', character: '리어 왕', situation: '딸들에게 쫓겨나 밤의 폭풍 속 황야에 광대 하나만 곁에 두고 서 있다.', lang: 'en' },
  'macbeth-dagger': { label: '맥베스', title: '이것이 단검인가', character: '맥베스, 글래미스의 영주', situation: '밤에 인버네스 성에서 홀로, 잠든 왕을 죽이러 가는 길이다.', lang: 'en' },
  'macbeth-raven': { label: '맥베스', title: '까마귀조차 목이 쉬었다', character: '맥베스 부인', situation: '남편의 편지로 마녀들의 예언과 덩컨이 그날 밤 온다는 소식을 들은 뒤 혼자 있다.', lang: 'en' },
  'macbeth-tomorrow': { label: '맥베스', title: '내일, 또 내일', character: '맥베스, 글래미스의 영주이자 스코틀랜드 왕', situation: '적군이 성을 포위해 오는 가운데 맥베스 부인이 죽었다는 소식을 막 들었다.', lang: 'en' },
  'merchant-portia-mercy': { label: '베니스의 상인', title: '자비의 본질은', character: '포셔, 변호사로 변장', situation: '베니스 법정에서 판결 전에 샤일록에게 안토니오를 살려 달라고 호소한다.', lang: 'en' },
  'merchant-shylock': { label: '베니스의 상인', title: '유대인은 눈이 없는가', character: '샤일록, 베니스의 고리대금업자', situation: '딸이 그의 돈을 들고 달아난 뒤 그를 조롱하는 살라리노와 솔라니오에게 말한다.', lang: 'en' },
  'midsummer-helena': { label: '한여름 밤의 꿈', title: '어떤 이는 남보다 얼마나 행복한가', character: '헬레나', situation: '디미트리어스가 그녀를 두고 허미아에게 달려간 뒤, 밤의 아테네 숲에 홀로 있다.', lang: 'en' },
  'mikado-sun-whose-rays': { label: '미카도', title: '그 빛살의 태양은', character: '염염', situation: '결혼식 날 아침, 거울 속 자신에게 감탄하며 자신을 해와 달에 견준다. 완전히 진지하게 부르는 자기애의 아리아.', lang: 'en' },
  'mikado-tit-willow': { label: '미카도', title: '버들, 버들새', character: '코코, 대사형집행관', situation: '제 목숨을 구하려면 무시무시한 카티샤와 결혼해야 해서, 상사병으로 죽은 새에 관한 노래로 그녀에게 구애한다.', lang: 'en' },
  'othello-cause': { label: '오셀로', title: '그것이 이유다', character: '오셀로, 베니스의 장군', situation: '밤의 침실에서 잠든 데스데모나를 내려다보며, 그녀를 죽이기 직전이다.', lang: 'en' },
  'richard-ii-ground': { label: '리처드 2세', title: '땅바닥에 앉자', character: '리처드 2세', situation: '군대가 적 볼링브로크에게 넘어갔다는 소식을 막 듣고, 친구들이 그를 위로하려 한다.', lang: 'en' },
  'richard-iii-winter': { label: '리처드 3세', title: '이제 우리 불만의 겨울은', character: '리처드, 글로스터 공작', situation: '전쟁이 끝나고 형 에드워드가 왕이 된 뒤, 런던 거리에 홀로 있다.', lang: 'en' },
  'romeo-juliet-gallop': { label: '로미오와 줄리엣', title: '어서 달려라, 불타는 발굽의 말들아', character: '줄리엣', situation: '비밀 결혼 뒤 아버지의 집에 홀로, 밤과 로미오를 기다린다.', lang: 'en' },
  'tempest-revels': { label: '템페스트', title: '이제 우리의 잔치는 끝났다', character: '프로스페로, 밀라노의 정당한 공작', situation: '자신의 섬에서, 캘리번의 음모 때문에 퍼디낸드와 미란다를 위해 불러낸 가면극을 중단한다.', lang: 'en' },
  'troilus-ulysses-time': { label: '트로일러스와 크레시다', title: '시간은, 장군, 자루를 메고 있소', character: '율리시스, 그리스군 지휘관', situation: '싸움을 그만둔 아킬레스에게, 명성이 얼마나 빨리 잊히는지 깨닫게 하려고 말한다.', lang: 'en' },
  'twelfth-night-ring': { label: '십이야', title: '나는 그녀에게 반지를 두고 오지 않았다', character: '바이올라, 시동 세자리오로 변장', situation: '올리비아가 몰래 보낸 반지를 말볼리오가 돌려주고 간 뒤 혼자 남아, 올리비아가 변장한 자신을 사랑한다는 것을 깨닫는다.', lang: 'en' },
  'vulnerable-breakdown-sample': { label: '샘플', title: '무너지는 취약함', character: '테오, 20대, 온전히 자기 잘못만은 아닌 실수로 막 해고된 라인 쿡', situation: '영업이 끝난 뒤 워크인 냉장고 안에서 혼자, 처음엔 혼잣말을 하다가 남아 있던 단 한 명의 동료에게 말한다.', range: '높은 취약함. 감정이 문장을 부순다.', lang: 'en' },
};
