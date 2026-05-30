/* src/context/AppContext.jsx */
import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

// 1. Initial Mock Data for Projects
const initialProjects = [
  {
    id: 'proj_1',
    category: 'capstone', // capstone, beginner, contest, assignment
    title: '딥러닝 기반 헬스케어 웹 캡스톤 디자인 (디자이너 구함)',
    description: '심박수 및 생체 신호 데이터를 실시간으로 모니터링하여 예측하는 헬스케어 캡스톤입니다. 현재 프론트/백 개발진은 완비되었으나, 세련된 웹 대시보드 UI/UX 디자인을 담당할 디자이너 한 분이 필요합니다. 대신, 시디과 분들의 졸업전시회 사이트나 개인 포트폴리오 웹사이트를 고퀄리티로 개발 및 호스팅해 드리는 품앗이를 약속합니다!',
    authorName: '김컴공',
    authorDept: '컴퓨터공학과',
    authorLevel: 'master', // master = 🔥, baby = 🌱
    school: '동아대학교',
    skills: ['#React', '#Node.js', '#Python', '#AI'],
    roles: [
      { name: '개발', current: 2, target: 2 },
      { name: '디자인', current: 0, target: 1 },
      { name: '기획', current: 1, target: 1 }
    ],
    views: 142,
    chatRequestCount: 12,
    createdAt: '2시간 전'
  },
  {
    id: 'proj_2',
    category: 'beginner',
    title: '🐾 유기동물 입양 매칭 브랜드 굿즈 샵 (기획/개발 초보 대환영!)',
    description: '유기동물 매칭을 지원하는 따뜻한 사이드 프로젝트입니다. 브랜드 굿즈(키링, 스티커 등) 웹샵 디자인을 기획 중입니다. 프로젝트가 처음이신 개발자, 기획자 삐약이분들과 함께 천천히 공부하며 포트폴리오를 만들고 싶습니다. 피그마나 일러스트레이터 기초 가이드를 친절히 알려드릴게요!',
    authorName: '이디잔',
    authorDept: '시각디자인학과',
    authorLevel: 'baby',
    school: '동아대학교',
    skills: ['#Figma', '#UI_UX', '#일러스트', '#브랜딩'],
    roles: [
      { name: '개발', current: 0, target: 2 },
      { name: '디자인', current: 1, target: 1 },
      { name: '기획', current: 0, target: 1 }
    ],
    views: 95,
    chatRequestCount: 4,
    createdAt: '5시간 전'
  },
  {
    id: 'proj_3',
    category: 'contest',
    title: '🏆 네이버 소셜벤처 경진대회 기획자/마케터 구함 (개발자 확보)',
    description: '사회적 가치를 지닌 IT 서비스 창업을 주제로 네이버 소셜벤처 공모전에 도전합니다. 현재 프로토타입 구현이 가능한 풀스택 개발자 2명이 합류한 상태이며, 시장성 검증, 비즈니스 모델(BM) 수립 및 고퀄리티 발표 PPT 장표 제작을 담당해 주실 경영/마케팅 전공자를 모십니다. 수상 이력 2회 있으며, 팀에 기획 분야만 채워지면 바로 예선 접수 준비 완료입니다!',
    authorName: '박경영',
    authorDept: '경영학과',
    authorLevel: 'master',
    school: '동아대학교',
    skills: ['#시장분석', '#PPT제작', '#서비스기획', '#마케팅'],
    roles: [
      { name: '개발', current: 2, target: 2 },
      { name: '디자인', current: 0, target: 1 },
      { name: '기획', current: 0, target: 1 }
    ],
    views: 210,
    chatRequestCount: 18,
    createdAt: '1일 전'
  },
  {
    id: 'proj_4',
    category: 'assignment',
    title: '🎬 전공 연합 숏폼 영상 제작 품앗이하실 분 (개발/디자인 도움 필요)',
    description: '교양/전공 과제로 나가는 숏폼 마케팅 영상 제작 팀빌딩입니다. 영상 촬영 및 편집, 연출은 미디어 전공인 제가 풀케어 해드립니다! 대신에 저희 기획 내용을 뒷받침해 줄 간단한 랜딩 페이지 제작이나 카드뉴스 템플릿 디자인 품앗이를 교환하고 싶습니다. 편하게 대화 나눠요!',
    authorName: '최미디',
    authorDept: '미디어커뮤니케이션학과',
    authorLevel: 'baby',
    school: '부산대학교',
    skills: ['#영상편집', '#유튜브', '#콘텐츠기획', '#PR'],
    roles: [
      { name: '개발', current: 0, target: 1 },
      { name: '디자인', current: 0, target: 1 },
      { name: '기획', current: 1, target: 1 }
    ],
    views: 64,
    chatRequestCount: 2,
    createdAt: '2일 전'
  }
];

// 2. Initial Mock Data for Talents (Talent Pool)
const initialTalents = [
  {
    id: 'user_1',
    name: '김컴공',
    dept: '컴퓨터공학과',
    level: 'master',
    school: '동아대학교',
    bio: '실제 런칭 경험 1회 있는 웹 개발자입니다. 졸작 및 캡스톤 위주로 품앗이 구합니다!',
    skills: ['#React', '#Node.js', '#Python', '#AI'],
    portfolioUrl: 'https://notion.so/kimcomg-portfolio',
    welcomeMsg: '안녕하세요! 컴퓨터공학과 김컴공입니다. 제 품앗이 캡스톤 글을 보셨거나 협업하고 싶어 연락주셨군요! 캡스톤 디자인 디자인 작업이나 사이드 프로젝트 같이 조율해 봐요. 💻 언제든 커피챗 가능합니다!'
  },
  {
    id: 'user_2',
    name: '이디잔',
    dept: '시각디자인학과',
    level: 'baby',
    school: '동아대학교',
    bio: 'Figma를 다루며 힙하고 실용적인 UI/UX를 그립니다. 성장하는 기쁨을 나누고 싶어요.',
    skills: ['#Figma', '#UI_UX', '#일러스트', '#브랜딩'],
    portfolioUrl: 'https://behance.net/leedesign',
    welcomeMsg: '반갑습니다! 시각디자인과 이디잔입니다. 🌱 아직 협업 프로젝트 경험은 적지만 피그마 툴을 능숙하게 쓸 수 있어요! 텀프로젝트 품앗이나 사이드 프로젝트에 함께 부딪혀 봐요. 답장 주셔서 기쁩니다!'
  },
  {
    id: 'user_3',
    name: '박경영',
    dept: '경영학과',
    level: 'master',
    school: '동아대학교',
    bio: '공모전 수상 2회 보유자입니다. 시장분석 및 비즈니스 모델 설계, 발표 PPT 장표 제작을 책임집니다.',
    skills: ['#시장분석', '#PPT제작', '#서비스기획', '#마케팅'],
    portfolioUrl: 'https://notion.so/parkbiz-portfolio',
    welcomeMsg: '안녕하세요! 경영학과 박경영입니다. 🔥 확실하게 1인분 책임지는 협업 파트너를 찾고 계셨군요! 공모전 전략 수립이나 서비스 기획서 완벽하게 장표로 빼드리겠습니다. 구체적인 아이디어가 있다면 공유해주세요!'
  },
  {
    id: 'user_4',
    name: '최미디',
    dept: '미디어커뮤니케이션학과',
    level: 'baby',
    school: '부산대학교',
    bio: '숏폼 콘텐츠 기획 및 프리미어/애프터이펙트 영상 전문. 고퀄리티 홍보 영상 제작해 드립니다!',
    skills: ['#영상편집', '#유튜브', '#콘텐츠기획', '#영상촬영'],
    portfolioUrl: 'https://youtube.com/ch-mymedia',
    welcomeMsg: '반갑습니당 미디어전공 최미디에요! 🎬 팀 소개 영상이나 홍보 숏폼 고퀄리티로 뽑아드릴 자신 있습니다. 대신 웹 랜딩페이지 구축이나 프로토타입 디자인 품앗이 해주실 든든한 컴공/디자인 파트너분 연락 기다립니다!'
  },
  {
    id: 'user_5',
    name: '정기계',
    dept: '기계공학과',
    level: 'master',
    school: '동아대학교',
    bio: 'SolidWorks, AutoCAD 3D 모델링 숙련자. 회로 설계 및 하드웨어 메이커 캡스톤 관심 많습니다.',
    skills: ['#3D모델링', '#CAD', '#기계설계', '#하드웨어'],
    portfolioUrl: '',
    welcomeMsg: '안녕하세요. 기계공학과 정기계입니다. IoT 하드웨어 융합 캡스톤이나 기구 설계를 동반한 캡스톤 팀빌딩을 찾고 있습니다. 기계 부품 설계 및 프린팅 프로토타이핑 서포트해 드립니다. 커피챗에서 뵙겠습니다!'
  }
];

export const AppProvider = ({ children }) => {
  // 1. Auth States
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('vibe_auth') === 'true';
  });
  const [userEmail, setUserEmail] = useState(() => {
    return localStorage.getItem('vibe_email') || '';
  });
  const [userSchool, setUserSchool] = useState(() => {
    return localStorage.getItem('vibe_school') || '';
  });

  // 2. Profile States
  const [currentUserProfile, setCurrentUserProfile] = useState(() => {
    const saved = localStorage.getItem('vibe_profile');
    if (saved) return JSON.parse(saved);
    return {
      name: '나삐약',
      dept: '컴퓨터공학과',
      level: 'baby',
      school: '동아대학교',
      bio: '새내기 개발자입니다. 이번 학기에 품앗이로 멋진 웹 서비스 하나 만들어보고 싶어요! 🌱',
      skills: ['#React', '#HTML', '#CSS'],
      portfolioUrl: ''
    };
  });

  // 3. UI Navigation State
  const [activeTab, setActiveTab] = useState('feed'); // feed, talent, chat, profile

  // 4. Data States (LocalStorage Sync)
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('vibe_projects');
    return saved ? JSON.parse(saved) : initialProjects;
  });

  const [talents] = useState(initialTalents);

  const [chatRooms, setChatRooms] = useState(() => {
    const saved = localStorage.getItem('vibe_chatrooms');
    return saved ? JSON.parse(saved) : [];
  });

  const [toasts, setToasts] = useState([]);

  // Sync to LocalStorage on changes
  useEffect(() => {
    localStorage.setItem('vibe_auth', isAuthenticated);
    localStorage.setItem('vibe_email', userEmail);
    localStorage.setItem('vibe_school', userSchool);
  }, [isAuthenticated, userEmail, userSchool]);

  useEffect(() => {
    localStorage.setItem('vibe_profile', JSON.stringify(currentUserProfile));
  }, [currentUserProfile]);

  useEffect(() => {
    localStorage.setItem('vibe_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('vibe_chatrooms', JSON.stringify(chatRooms));
  }, [chatRooms]);

  // Toast Helper
  const showToast = (message, duration = 4000) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  };

  // Auth Operations
  const login = (email) => {
    const domain = email.split('@')[1];
    let detectedSchool = '대학교';
    if (domain.includes('donga.ac.kr')) detectedSchool = '동아대학교';
    else if (domain.includes('pusan.ac.kr')) detectedSchool = '부산대학교';
    else if (domain.includes('snu.ac.kr')) detectedSchool = '서울대학교';
    else if (domain.includes('ac.kr')) {
      const parts = domain.split('.');
      detectedSchool = parts[0].toUpperCase() + '대학교';
    } else {
      detectedSchool = '캠퍼스';
    }

    setIsAuthenticated(true);
    setUserEmail(email);
    setUserSchool(detectedSchool);
    setCurrentUserProfile(prev => ({
      ...prev,
      school: detectedSchool
    }));
    showToast(`🔑 ${detectedSchool} 인증에 성공했습니다! 환영합니다.`);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserEmail('');
    setUserSchool('');
    localStorage.removeItem('vibe_auth');
    localStorage.removeItem('vibe_email');
    localStorage.removeItem('vibe_school');
    localStorage.removeItem('vibe_chatrooms');
    setChatRooms([]);
    showToast('로그아웃 되었습니다.');
  };

  // Profile Edit
  const updateProfile = (updated) => {
    setCurrentUserProfile(updated);
    showToast('👤 프로필 카드가 성공적으로 업데이트되었습니다.');
  };

  // Post new Project Board
  const addProject = (newProj) => {
    const project = {
      id: `proj_${Date.now()}`,
      authorName: currentUserProfile.name,
      authorDept: currentUserProfile.dept,
      authorLevel: currentUserProfile.level,
      school: userSchool,
      views: 1,
      chatRequestCount: 0,
      createdAt: '방금 전',
      ...newProj
    };
    setProjects((prev) => [project, ...prev]);
    showToast('🚀 새로운 팀 빌딩 구인 글이 등록되었습니다!');
  };

  // Simulation: Trigger Auto-Accept after 3 seconds
  const sendCoffeeChat = (targetId, targetName, sourceTitle) => {
    // Check if room already exists
    const existing = chatRooms.find((r) => r.targetId === targetId);
    if (existing) {
      setActiveTab('chat');
      showToast(`☕️ ${targetName}님과의 커피챗이 이미 활성화되어 있습니다.`);
      return;
    }

    // Find the talent welcome message
    const targetTalent = talents.find(t => t.id === targetId || t.name === targetName);
    const welcome = targetTalent ? targetTalent.welcomeMsg : '안녕하세요! 대화 나누게 되어 기쁩니다.';

    // Create a room with 'pending' status
    const newRoom = {
      id: `room_${Date.now()}`,
      targetId: targetId || `user_${Date.now()}`,
      targetName,
      targetDept: targetTalent ? targetTalent.dept : '타 학과',
      targetLevel: targetTalent ? targetTalent.level : 'baby',
      sourceTitle: sourceTitle || '인재 풀 탐색',
      status: 'pending', // pending -> active
      messages: []
    };

    setChatRooms((prev) => [newRoom, ...prev]);
    showToast(`✉️ ${targetName}님에게 커피챗 신청을 전송했습니다.`);

    // 3 Second simulation timer
    setTimeout(() => {
      setChatRooms((currentRooms) => {
        return currentRooms.map((room) => {
          if (room.targetName === targetName) {
            // Toast when accepted
            showToast(`🎉 ${targetName}님이 커피챗 신청을 수락했습니다! 대화가 열렸습니다.`);
            return {
              ...room,
              status: 'active',
              messages: [
                {
                  id: `msg_welcome_${Date.now()}`,
                  sender: 'target',
                  text: welcome,
                  time: '방금 전'
                }
              ]
            };
          }
          return room;
        });
      });
    }, 3000);
  };

  // Send message inside chat room
  const sendChatMessage = (roomId, text) => {
    setChatRooms((currentRooms) => {
      return currentRooms.map((room) => {
        if (room.id === roomId) {
          return {
            ...room,
            messages: [
              ...room.messages,
              {
                id: `msg_user_${Date.now()}`,
                sender: 'me',
                text,
                time: '방금 전'
              }
            ]
          };
        }
        return room;
      });
    });
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        userEmail,
        userSchool,
        currentUserProfile,
        activeTab,
        setActiveTab,
        projects,
        talents,
        chatRooms,
        toasts,
        login,
        logout,
        updateProfile,
        addProject,
        sendCoffeeChat,
        sendChatMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
