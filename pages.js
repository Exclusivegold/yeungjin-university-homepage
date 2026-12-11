
// ================= Menu pages (대학소개 / 입학안내 / ...) =================
const PAGES = (() => {
  const view = document.getElementById('pageView');
  const home = document.getElementById('homeView');
  const board = document.getElementById('boardView');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const T = (title, ...p) => ({ title, p });
  const DATA = {
    about: { name: '대학소개', subs: {
      greeting: T('총장 인사말', '영진전문대학교 홈페이지를 방문해 주셔서 감사합니다.', '우리 대학은 산업 현장이 필요로 하는 실무형 인재를 길러 학생의 꿈이 취업과 성공으로 이어지도록 최선을 다하겠습니다.'),
      history: T('연혁', '2026  신입생 모집 및 산학협력 확대', '2020  글로벌 현장학습 프로그램 도입', '2010  산학협력 전담 조직 출범', '1990  전문대학 인가 (예시 자료)'),
      vision: T('비전 · 교육목표', '비전: 꿈을 현실로 만드는 실무 중심 대학', '교육목표: 현장 실무 역량, 창의 융합 사고, 글로벌 감각, 성숙한 인성'),
      campus: T('캠퍼스 안내', '대구광역시 북구 복현로 (예시 주소)', '대표전화 053-000-0000', '도서관, 학생회관, 실습관, 기숙사 등의 시설을 갖추고 있습니다.') } },
    admission: { name: '입학안내', subs: {
      schedule: T('모집일정', '수시 모집: 9월 ~ 11월', '정시 모집: 12월 ~ 1월', '추가 모집: 2월 (정확한 일정은 모집요강을 확인하세요)'),
      guide: T('모집요강', '2027학년도 신입생 모집요강이 공지사항에 게시되어 있습니다.', '지원자격, 전형방법, 제출서류, 등록금 안내를 포함합니다.'),
      scholarship: T('장학제도', '성적우수장학, 가계곤란장학, 근로장학, 산학협력장학 등을 운영합니다.', '자세한 기준은 학생지원팀에 문의하세요.'),
      faq: T('입학 FAQ', 'Q. 복수지원이 가능한가요? A. 모집 시기별 규정에 따라 가능합니다.', 'Q. 입학상담은 어디서 하나요? A. 입학처(053-000-0000)로 문의하세요.') } },
    dept: { name: '학과안내', subs: {
      computer: T('컴퓨터정보계열', '소프트웨어, 인공지능, 정보보안 등 IT 분야 실무 인재를 양성합니다.'),
      electronic: T('전자정보계열', '반도체, 임베디드, 로봇 제어 분야의 실습 중심 교육을 제공합니다.'),
      mechanical: T('기계자동차계열', '기계설계, 스마트팩토리, 미래 자동차 기술을 배웁니다.'),
      health: T('보건계열', '간호, 물리치료 등 보건의료 전문 인력을 양성합니다.'),
      beauty: T('뷰티·디자인계열', '뷰티, 시각디자인, 콘텐츠 디자인 분야의 창의 인재를 키웁니다.'),
      business: T('경영·사회복지계열', '경영, 회계, 사회복지 분야의 실무 교육을 진행합니다.'),
      aviation: T('항공·관광계열', '항공서비스와 관광 분야 현장 중심 교육을 운영합니다.'),
      architecture: T('건축·토목계열', '건축, 토목, 안전 분야의 설계·시공 실무 능력을 기릅니다.') } },
    academic: { name: '학사정보', subs: {
      calendar: T('학사일정', '2026.12.22  동계 계절학기 개강', '2027.01.15  동계 계절학기 종강', '2027.03.02  1학기 개강 (예시 일정)'),
      register: T('수강신청', '수강신청은 학사 일정에 따라 학생 포털에서 진행합니다.', '동계 계절학기 수강신청 안내는 공지사항을 확인하세요.'),
      grade: T('성적 · 졸업', '성적 확인, 성적 이의신청, 졸업요건 안내를 제공합니다.'),
      library: T('도서관', '평일 09:00 ~ 18:00 운영 (방학 중 운영시간은 공지 참고)') } },
    career: { name: '취업·산학', subs: {
      support: T('취업지원센터', '이력서·면접 컨설팅, 취업 특강, 기업 매칭을 지원합니다.'),
      industry: T('산학협력', '500여 개 협약 기업과 현장실습, 공동 연구, 채용 연계를 운영합니다. (예시 수치)'),
      startup: T('창업지원', '창업 동아리, 창업 경진대회, 멘토링을 지원합니다.'),
      job: T('채용정보', '최신 채용 정보는 커뮤니티 게시판의 Job info 분류에서 확인하세요.') } },
    sitemap: { name: '사이트맵', subs: {} }
  };

  function render(path){
    const [key, sub] = path.split('/');
    const sec = DATA[key];
    if(!sec){ view.innerHTML = '<h2>페이지를 찾을 수 없습니다</h2><a class="btn" href="#home">홈으로</a>'; return; }
    if(key === 'sitemap'){
      view.innerHTML = '<h2>사이트맵</h2>' + Object.entries(DATA).filter(([k]) => k !== 'sitemap').map(([k, s]) =>
        `<h3 style="margin:18px 0 6px"><a href="#page/${k}">${s.name}</a></h3><div class="tabs">${Object.entries(s.subs).map(([sk, sv]) => `<a href="#page/${k}/${sk}">${esc(sv.title)}</a>`).join('')}</div>`).join('')
        + '<h3 style="margin:18px 0 6px"><a href="#board">커뮤니티</a></h3><div class="tabs"><a href="#board">게시판</a></div>';
      return;
    }
    const subKey = sub && sec.subs[sub] ? sub : Object.keys(sec.subs)[0];
    const cur = sec.subs[subKey];
    view.innerHTML = `<h2>${sec.name}</h2>
      <div class="tabs">${Object.entries(sec.subs).map(([k, s]) => `<a href="#page/${key}/${k}" class="${k === subKey ? 'on' : ''}">${esc(s.title)}</a>`).join('')}</div>
      <h3 style="font-size:22px;margin:10px 0 14px;color:#0b3a7a">${esc(cur.title)}</h3>
      ${cur.p.map(t => `<p style="margin-bottom:10px">${esc(t)}</p>`).join('')}
      <p style="margin-top:24px;color:#999;font-size:13px">※ 예시용 샘플 내용입니다. 실제 내용으로 교체해 주세요.</p>`;
  }

  function route(){
    const h = location.hash.slice(1);
    if(h.startsWith('page/')){
      home.style.display = 'none'; board.style.display = 'none'; view.style.display = '';
      render(h.slice(5)); window.scrollTo(0, 0);
    } else {
      view.style.display = 'none';
      if(h === '' || h === 'home') window.scrollTo(0, 0);
    }
  }
  window.addEventListener('hashchange', route);
  route();

  // hero search -> board search
  const hs = document.getElementById('heroSearch');
  if(hs) hs.onsubmit = e => { e.preventDefault(); const v = document.getElementById('heroQ').value.trim(); location.hash = '#board' + (v ? '?q=' + encodeURIComponent(v) : ''); };
  // language buttons
  document.querySelectorAll('[data-lang]').forEach(a => a.onclick = e => {
    e.preventDefault();
    if(a.dataset.lang === 'kor') location.hash = '#home';
    else alert('영문 페이지는 준비 중입니다. (English site coming soon)');
  });
})();
