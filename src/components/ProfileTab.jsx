/* src/components/ProfileTab.jsx */
import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import './ProfileTab.css';

// Default recommended skill tags by department
const deptRecommendTags = {
  '컴퓨터공학과': ['#React', '#Node.js', '#Python', '#AI', '#Next.js', '#Swift', '#Java', '#TypeScript'],
  '시각디자인학과': ['#Figma', '#UI_UX', '#일러스트', '#브랜딩', '#Photoshop', '#Indesign', '#3D그래픽'],
  '경영학과': ['#시장분석', '#PPT제작', '#서비스기획', '#마케팅', '#비즈니스모델', '#데이터분석', '#IR피칭'],
  '미디어커뮤니케이션학과': ['#영상편집', '#유튜브', '#콘텐츠기획', '#영상촬영', '#PR', '#카피라이팅'],
  '기계공학과': ['#3D모델링', '#CAD', '#기계설계', '#하드웨어', '#Arduino', '#로보틱스']
};

export default function ProfileTab() {
  const { currentUserProfile, updateProfile, userSchool } = useContext(AppContext);

  // Local state initialized with context
  const [name, setName] = useState(currentUserProfile.name);
  const [dept, setDept] = useState(currentUserProfile.dept);
  const [level, setLevel] = useState(currentUserProfile.level);
  const [bio, setBio] = useState(currentUserProfile.bio);
  const [skills, setSkills] = useState(currentUserProfile.skills);
  const [portfolioUrl, setPortfolioUrl] = useState(currentUserProfile.portfolioUrl);

  // Auto-recommend tags when department changes
  const [recommendedTags, setRecommendedTags] = useState([]);

  useEffect(() => {
    if (deptRecommendTags[dept]) {
      setRecommendedTags(deptRecommendTags[dept]);
    } else {
      setRecommendedTags(['#팀빌딩', '#열정', '#성실함', '#커뮤니케이션']);
    }
  }, [dept]);

  const handleToggleTag = (tag) => {
    if (skills.includes(tag)) {
      setSkills(skills.filter((s) => s !== tag));
    } else {
      if (skills.length >= 5) {
        alert('역량 태그는 최대 5개까지만 선택 가능합니다.');
        return;
      }
      setSkills([...skills, tag]);
    }
  };

  const handleCustomTagAdd = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      e.preventDefault();
      let newTag = e.target.value.trim();
      if (!newTag.startsWith('#')) newTag = `#${newTag}`;

      if (skills.includes(newTag)) return;
      if (skills.length >= 5) {
        alert('역량 태그는 최대 5개까지만 선택 가능합니다.');
        return;
      }

      setSkills([...skills, newTag]);
      e.target.value = '';
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    updateProfile({
      name,
      dept,
      level,
      bio,
      skills,
      portfolioUrl,
      school: userSchool
    });
  };

  return (
    <div className="tab-panel profile-tab">
      <div className="profile-header-title">
        <h2>👤 내 프로필 카드 편집</h2>
        <p className="profile-subtitle">학과 맞춤형 자동 태그 추천을 활용해 힙하고 직관적인 전공 카드를 완성해 보세요.</p>
      </div>

      <div className="profile-content-layout">
        {/* Left Side: Live Preview Card */}
        <div className="preview-column">
          <h3 className="section-title">✨ 카드 실시간 미리보기</h3>
          <div className="live-card-wrapper">
            <div className="preview-talent-card glass-panel">
              <div className="preview-card-header">
                <div className="preview-avatar">
                  {level === 'master' ? '🔥' : '🌱'}
                </div>
                <div className="preview-meta">
                  <span className="preview-school">🏫 {userSchool}</span>
                  <h3 className="preview-name">{name || '이름 없음'}</h3>
                  <span className="preview-dept">{dept}</span>
                </div>
              </div>

              <p className="preview-bio">{bio || '등록된 소개말이 없습니다. 자신을 돋보이게 하는 멋진 글을 적어보세요.'}</p>

              <div className="preview-skills">
                {skills.length === 0 ? (
                  <span className="skill-placeholder">태그를 추가해주세요</span>
                ) : (
                  skills.map((skill, idx) => (
                    <span key={idx} className="preview-skill-tag">{skill}</span>
                  ))
                )}
              </div>

              <div className="preview-card-footer">
                {portfolioUrl ? (
                  <span className="portfolio-tag-active">🔗 포트폴리오 연동완료</span>
                ) : (
                  <span className="portfolio-tag-none">노션/포폴 미등록</span>
                )}
                <span className={`badge-level ${level === 'master' ? 'master' : 'baby'}`}>
                  {level === 'master' ? '🔥 경험자' : '🌱 초보'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Configuration Form */}
        <div className="config-column glass-panel">
          <h3 className="section-title">⚙️ 세부 프로필 세팅</h3>
          <form onSubmit={handleSave} className="profile-form">
            <div className="form-row-half">
              <div className="form-group-item">
                <label>👤 닉네임 / 실명</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required
                  placeholder="예: 김컴공"
                  className="profile-input"
                />
              </div>

              <div className="form-group-item">
                <label>🏫 내 소속 대학</label>
                <input 
                  type="text" 
                  value={userSchool} 
                  disabled
                  className="profile-input disabled"
                />
              </div>
            </div>

            <div className="form-group-item">
              <label>🎓 소속 학과</label>
              <select 
                value={dept} 
                onChange={(e) => {
                  setDept(e.target.value);
                  setSkills([]); // Reset skills on dept change to trigger recommendation
                }}
                className="profile-select"
              >
                <option value="컴퓨터공학과">컴퓨터공학과</option>
                <option value="시각디자인학과">시각디자인학과</option>
                <option value="경영학과">경영학과</option>
                <option value="미디어커뮤니케이션학과">미디어커뮤니케이션학과</option>
                <option value="기계공학과">기계공학과</option>
              </select>
            </div>

            <div className="form-group-item">
              <label>🌱 나의 숙련도 레벨 설정</label>
              <div className="level-radio-group">
                <label className={`level-radio-label ${level === 'baby' ? 'active baby' : ''}`}>
                  <input 
                    type="radio" 
                    name="level" 
                    value="baby" 
                    checked={level === 'baby'} 
                    onChange={() => setLevel('baby')}
                  />
                  <div className="radio-btn-content">
                    <span className="radio-emoji">🌱</span>
                    <div className="radio-text">
                      <strong>초보</strong>
                      <p>배우면서 하고 싶어요</p>
                    </div>
                  </div>
                </label>

                <label className={`level-radio-label ${level === 'master' ? 'active master' : ''}`}>
                  <input 
                    type="radio" 
                    name="level" 
                    value="master" 
                    checked={level === 'master'} 
                    onChange={() => setLevel('master')}
                  />
                  <div className="radio-btn-content">
                    <span className="radio-emoji">🔥</span>
                    <div className="radio-text">
                      <strong>경험자</strong>
                      <p>1인분 역할 가능해요</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <div className="form-group-item">
              <label>🏷️ 대표 역량 태그 선택 (최대 5개)</label>
              <p className="helper-label">학과의 시그니처 역량 태그를 즉시 탭해 보세요.</p>
              
              <div className="recommended-tags-pool">
                {recommendedTags.map((tag) => {
                  const isSelected = skills.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleToggleTag(tag)}
                      className={`recommend-tag-btn ${isSelected ? 'selected' : ''}`}
                    >
                      {tag} {isSelected && '✓'}
                    </button>
                  );
                })}
              </div>

              {/* Custom tag input */}
              <div className="custom-tag-adder">
                <input 
                  type="text" 
                  placeholder="직접 태그를 추가하려면 작성 후 Enter (예: AI, 3D)" 
                  onKeyDown={handleCustomTagAdd}
                  className="profile-input-sm"
                />
              </div>
            </div>

            <div className="form-group-item">
              <label>💬 내 한 줄 소개</label>
              <textarea 
                value={bio} 
                onChange={(e) => setBio(e.target.value)} 
                rows={3}
                placeholder="내 강점과 프로젝트 구직 희망 목표를 간결하게 적어주세요."
                className="profile-textarea"
              />
            </div>

            <div className="form-group-item">
              <label>🔗 포트폴리오 링크 (노션, 비핸스 등)</label>
              <input 
                type="url" 
                value={portfolioUrl} 
                onChange={(e) => setPortfolioUrl(e.target.value)} 
                placeholder="https://notion.so/..."
                className="profile-input"
              />
            </div>

            <button type="submit" className="glow-btn save-profile-btn">
              💾 프로필 정보 업데이트
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
