/* src/components/FeedTab.jsx */
import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import './FeedTab.css';

export default function FeedTab() {
  const { 
    projects, 
    addProject, 
    sendCoffeeChat, 
    userSchool,
    currentUserProfile 
  } = useContext(AppContext);

  const [filter, setFilter] = useState('all'); // all, school, beginner, capstone, contest, assignment
  const [showWriteModal, setShowWriteModal] = useState(false);

  // New project form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('capstone');
  const [description, setDescription] = useState('');
  const [skillsText, setSkillsText] = useState('');
  
  // Dynamic role targets
  const [devTarget, setDevTarget] = useState(1);
  const [devCurrent, setDevCurrent] = useState(1);
  const [designTarget, setDesignTarget] = useState(1);
  const [designCurrent, setDesignCurrent] = useState(0);
  const [pmTarget, setPmTarget] = useState(1);
  const [pmCurrent, setPmCurrent] = useState(0);

  // Filter project cards
  const filteredProjects = projects.filter((proj) => {
    if (filter === 'all') return true;
    if (filter === 'school') return proj.school === userSchool;
    if (filter === 'beginner') return proj.category === 'beginner';
    if (filter === 'capstone') return proj.category === 'capstone';
    if (filter === 'contest') return proj.category === 'contest';
    if (filter === 'assignment') return proj.category === 'assignment';
    return true;
  });

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!title || !description) return;

    // Process skills hashtags
    const skills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map((s) => (s.startsWith('#') ? s : `#${s}`));

    const newProj = {
      category,
      title,
      description,
      skills: skills.length > 0 ? skills : ['#팀빌딩'],
      roles: [
        { name: '개발', current: parseInt(devCurrent), target: parseInt(devTarget) },
        { name: '디자인', current: parseInt(designCurrent), target: parseInt(designTarget) },
        { name: '기획', current: parseInt(pmCurrent), target: parseInt(pmTarget) }
      ]
    };

    addProject(newProj);
    
    // Reset fields & close
    setTitle('');
    setDescription('');
    setSkillsText('');
    setDevTarget(1);
    setDevCurrent(1);
    setDesignTarget(1);
    setDesignCurrent(0);
    setPmTarget(1);
    setPmCurrent(0);
    setShowWriteModal(false);
  };

  const getCategoryEmojiAndLabel = (cat) => {
    switch (cat) {
      case 'capstone': return { emoji: '🎓', label: '캡스톤/졸작' };
      case 'beginner': return { emoji: '🌱', label: '초보환영' };
      case 'contest': return { emoji: '🏆', label: '공모전/대외활동' };
      case 'assignment': return { emoji: '🎒', label: '학기과제' };
      default: return { emoji: '🚀', label: '사이드 프로젝트' };
    }
  };

  return (
    <div className="tab-panel feed-tab">
      {/* Feed Header */}
      <div className="feed-header">
        <div className="header-text">
          <h2>🎯 매칭 피드 목록</h2>
          <p className="campus-indicator">
            📍 현재 배정 피드: <span className="indicator-badge">{userSchool}</span>
          </p>
        </div>
        <button className="glow-btn write-trigger-btn" onClick={() => setShowWriteModal(true)}>
          <span>✍️</span> 품앗이 구인글 쓰기
        </button>
      </div>

      {/* Categories Filter Bar */}
      <div className="filter-scroll-container">
        <div className="filter-bar">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            전체 보기
          </button>
          <button 
            className={`filter-btn ${filter === 'school' ? 'active' : ''}`}
            onClick={() => setFilter('school')}
          >
            🏫 우리 학교만
          </button>
          <button 
            className={`filter-btn ${filter === 'beginner' ? 'active' : ''}`}
            onClick={() => setFilter('beginner')}
          >
            🌱 초보 환영
          </button>
          <button 
            className={`filter-btn ${filter === 'capstone' ? 'active' : ''}`}
            onClick={() => setFilter('capstone')}
          >
            🎓 캡스톤/졸작
          </button>
          <button 
            className={`filter-btn ${filter === 'contest' ? 'active' : ''}`}
            onClick={() => setFilter('contest')}
          >
            🏆 공모전
          </button>
          <button 
            className={`filter-btn ${filter === 'assignment' ? 'active' : ''}`}
            onClick={() => setFilter('assignment')}
          >
            🎒 학기과제/품앗이
          </button>
        </div>
      </div>

      {/* Project Cards Grid */}
      <div className="projects-grid">
        {filteredProjects.length === 0 ? (
          <div className="empty-state glass-panel">
            <span className="empty-emoji">🔍</span>
            <h3>해당 카테고리의 모집글이 없습니다.</h3>
            <p>직접 첫 번째 구인글을 등록하고 타 학과 팀원을 매칭받아 보세요!</p>
          </div>
        ) : (
          filteredProjects.map((project) => {
            const catInfo = getCategoryEmojiAndLabel(project.category);
            
            return (
              <div key={project.id} className="project-card glass-panel">
                {/* Card Top */}
                <div className="card-top">
                  <span className="card-tag">
                    {catInfo.emoji} {catInfo.label}
                  </span>
                  <span className="card-school">🏫 {project.school}</span>
                </div>

                {/* Card Title & Desc */}
                <h3 className="card-title">{project.title}</h3>
                <p className="card-desc">{project.description}</p>

                {/* Dynamic Skills tags */}
                <div className="card-skills">
                  {project.skills.map((skill, idx) => (
                    <span key={idx} className="skill-tag-pill">{skill}</span>
                  ))}
                </div>

                {/* 구인 현황 인디케이터 (Role Indicators) */}
                <div className="roles-section">
                  <h4 className="roles-title">👥 구인 현황</h4>
                  <div className="roles-list">
                    {project.roles.map((role, idx) => {
                      const isFull = role.current >= role.target;
                      const percent = (role.current / role.target) * 100;
                      
                      return (
                        <div key={idx} className="role-item">
                          <div className="role-header">
                            <span className="role-name">{role.name}</span>
                            <span className={`role-ratio ${isFull ? 'completed' : ''}`}>
                              {role.current} / {role.target} 명
                            </span>
                          </div>
                          <div className="role-progress-bar">
                            <div 
                              className={`role-progress-fill ${isFull ? 'full' : ''}`}
                              style={{ width: `${Math.min(percent, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Card Footer Author Profile & Action */}
                <div className="card-footer">
                  <div className="author-info">
                    <span className={`badge-level ${project.authorLevel === 'master' ? 'master' : 'baby'}`}>
                      {project.authorLevel === 'master' ? '🔥' : '🌱'}
                    </span>
                    <div className="author-details">
                      <span className="author-name">{project.authorName}</span>
                      <span className="author-dept">{project.authorDept}</span>
                    </div>
                  </div>

                  {project.authorName !== currentUserProfile.name ? (
                    <button 
                      className="glow-btn coffeechat-trigger-btn"
                      onClick={() => sendCoffeeChat(project.id, project.authorName, project.title)}
                    >
                      ☕️ 커피챗 신청
                    </button>
                  ) : (
                    <span className="my-post-tag">내 작성글</span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 3. New Post Modal (Glassmorphic) */}
      {showWriteModal && (
        <div className="write-modal-overlay">
          <div className="write-modal-card glass-panel">
            <div className="modal-header">
              <h2>✍️ 품앗이 팀원 구인글 작성</h2>
              <button className="close-btn" onClick={() => setShowWriteModal(false)}>×</button>
            </div>

            <form onSubmit={handleCreateProject} className="write-form">
              <div className="form-group">
                <label>📌 모집 카테고리</label>
                <select 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)}
                  className="modal-select"
                >
                  <option value="capstone">🎓 캡스톤 디자인 / 졸업 작품</option>
                  <option value="beginner">🌱 초보 대환영 사이드 프로젝트</option>
                  <option value="contest">🏆 공모전 / 대외 활동</option>
                  <option value="assignment">🎒 일반 학기 중 과제 품앗이</option>
                </select>
              </div>

              <div className="form-group">
                <label>📝 프로젝트 제목</label>
                <input 
                  type="text" 
                  placeholder="예: 캡스톤 디자인 웹 UI 구함 (디자인과 졸작 품앗이 연계)" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="modal-input"
                />
              </div>

              <div className="form-group">
                <label>💬 상세 설명 및 품앗이 조건</label>
                <textarea 
                  placeholder="프로젝트 목표와 필요한 인재상, 그리고 자신이 보답할 수 있는 품앗이 역량(예: 영상 편집 해드림, 웹 개발 해드림 등)을 상세히 기재해 주세요." 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={4}
                  className="modal-textarea"
                />
              </div>

              <div className="form-group">
                <label>🏷️ 대표 역량 태그 (쉼표로 구분)</label>
                <input 
                  type="text" 
                  placeholder="예: React, Figma, 서비스기획" 
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  className="modal-input"
                />
              </div>

              {/* Roles configuration */}
              <div className="form-group">
                <label>👥 직군별 구인 인원 구성</label>
                <div className="roles-setting-grid">
                  <div className="role-setting-col">
                    <span className="role-setting-title">💻 개발자</span>
                    <div className="number-pickers">
                      <div className="picker-item">
                        <span>현재:</span>
                        <input type="number" min="0" max="5" value={devCurrent} onChange={(e) => setDevCurrent(e.target.value)} />
                      </div>
                      <div className="picker-item">
                        <span>목표:</span>
                        <input type="number" min="1" max="10" value={devTarget} onChange={(e) => setDevTarget(e.target.value)} />
                      </div>
                    </div>
                  </div>

                  <div className="role-setting-col">
                    <span className="role-setting-title">🎨 디자이너</span>
                    <div className="number-pickers">
                      <div className="picker-item">
                        <span>현재:</span>
                        <input type="number" min="0" max="5" value={designCurrent} onChange={(e) => setDesignCurrent(e.target.value)} />
                      </div>
                      <div className="picker-item">
                        <span>목표:</span>
                        <input type="number" min="1" max="10" value={designTarget} onChange={(e) => setDesignTarget(e.target.value)} />
                      </div>
                    </div>
                  </div>

                  <div className="role-setting-col">
                    <span className="role-setting-title">💡 기획자</span>
                    <div className="number-pickers">
                      <div className="picker-item">
                        <span>현재:</span>
                        <input type="number" min="0" max="5" value={pmCurrent} onChange={(e) => setPmCurrent(e.target.value)} />
                      </div>
                      <div className="picker-item">
                        <span>목표:</span>
                        <input type="number" min="1" max="10" value={pmTarget} onChange={(e) => setPmTarget(e.target.value)} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowWriteModal(false)}>취소</button>
                <button type="submit" className="glow-btn post-btn">🚀 품앗이 보드 게시하기</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
