/* src/components/TalentTab.jsx */
import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import './TalentTab.css';

export default function TalentTab() {
  const { talents, sendCoffeeChat, currentUserProfile } = useContext(AppContext);
  const [deptFilter, setDeptFilter] = useState('all'); // all, computer, design, business, others
  const [levelFilter, setLevelFilter] = useState('all'); // all, baby, master

  // Filtering Logic
  const filteredTalents = talents.filter((t) => {
    // 1. Dept filter
    let deptMatch = true;
    if (deptFilter === 'computer') deptMatch = t.dept.includes('컴퓨터');
    else if (deptFilter === 'design') deptMatch = t.dept.includes('디자인');
    else if (deptFilter === 'business') deptMatch = t.dept.includes('경영');
    else if (deptFilter === 'others') {
      deptMatch = !t.dept.includes('컴퓨터') && !t.dept.includes('디자인') && !t.dept.includes('경영');
    }

    // 2. Level filter
    let levelMatch = true;
    if (levelFilter === 'baby') levelMatch = t.level === 'baby';
    else if (levelFilter === 'master') levelMatch = t.level === 'master';

    // 3. Prevent rendering yourself in the talent pool
    const isSelf = t.name === currentUserProfile.name;

    return deptMatch && levelMatch && !isSelf;
  });

  return (
    <div className="tab-panel talent-tab">
      {/* Talent Header */}
      <div className="talent-header">
        <h2>👥 크로스 인재 풀</h2>
        <p className="talent-subtitle">
          타 학과의 핵심 역량을 가진 인재들을 직접 발굴하고 가벼운 커피챗을 신청해 보세요.
        </p>
      </div>

      {/* Filters Area */}
      <div className="talent-filters glass-panel">
        <div className="filter-group">
          <span className="filter-group-label">🎓 전공 분야</span>
          <div className="filter-buttons">
            <button 
              className={`filter-btn-sm ${deptFilter === 'all' ? 'active' : ''}`}
              onClick={() => setDeptFilter('all')}
            >
              전체
            </button>
            <button 
              className={`filter-btn-sm ${deptFilter === 'computer' ? 'active' : ''}`}
              onClick={() => setDeptFilter('computer')}
            >
              💻 개발/컴공
            </button>
            <button 
              className={`filter-btn-sm ${deptFilter === 'design' ? 'active' : ''}`}
              onClick={() => setDeptFilter('design')}
            >
              🎨 디자인
            </button>
            <button 
              className={`filter-btn-sm ${deptFilter === 'business' ? 'active' : ''}`}
              onClick={() => setDeptFilter('business')}
            >
              📊 경영/기획
            </button>
            <button 
              className={`filter-btn-sm ${deptFilter === 'others' ? 'active' : ''}`}
              onClick={() => setDeptFilter('others')}
            >
              🎒 기타 학과
            </button>
          </div>
        </div>

        <div className="filter-divider"></div>

        <div className="filter-group">
          <span className="filter-group-label">🌱 숙련도 레벨</span>
          <div className="filter-buttons">
            <button 
              className={`filter-btn-sm ${levelFilter === 'all' ? 'active' : ''}`}
              onClick={() => setLevelFilter('all')}
            >
              전체 보기
            </button>
            <button 
              className={`filter-btn-sm ${levelFilter === 'baby' ? 'active' : ''}`}
              onClick={() => setLevelFilter('baby')}
            >
              🌱 초보 환영
            </button>
            <button 
              className={`filter-btn-sm ${levelFilter === 'master' ? 'active' : ''}`}
              onClick={() => setLevelFilter('master')}
            >
              🔥 1인분 가능
            </button>
          </div>
        </div>
      </div>

      {/* Talent Cards Grid */}
      <div className="talent-grid">
        {filteredTalents.length === 0 ? (
          <div className="empty-state glass-panel">
            <span className="empty-emoji">👥</span>
            <h3>일치하는 인재가 없습니다.</h3>
            <p>필터 조건을 변경하여 더 다양한 인재를 찾아보세요!</p>
          </div>
        ) : (
          filteredTalents.map((talent) => (
            <div key={talent.id} className="talent-card glass-panel">
              {/* Card Top Avatar & Badges */}
              <div className="talent-card-header">
                <div className="talent-avatar">
                  {talent.level === 'master' ? '🔥' : '🌱'}
                </div>
                <div className="talent-meta">
                  <span className="talent-school">🏫 {talent.school}</span>
                  <h3 className="talent-name">{talent.name}</h3>
                  <span className="talent-dept">{talent.dept}</span>
                </div>
              </div>

              {/* Bio & Intro */}
              <p className="talent-bio">{talent.bio}</p>

              {/* Skills Tags */}
              <div className="talent-skills">
                {talent.skills.map((skill, idx) => (
                  <span key={idx} className="talent-skill-tag">{skill}</span>
                ))}
              </div>

              {/* Portfolio and Action Panel */}
              <div className="talent-card-footer">
                {talent.portfolioUrl ? (
                  <a 
                    href={talent.portfolioUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="portfolio-link-btn"
                    title="포트폴리오 보러가기"
                  >
                    <span>🔗</span> 포트폴리오
                  </a>
                ) : (
                  <span className="no-portfolio">노션/포폴 없음</span>
                )}

                <button 
                  className="glow-btn chat-request-btn"
                  onClick={() => sendCoffeeChat(talent.id, talent.name, '인재 풀 Direct')}
                >
                  ☕️ 커피챗 제안
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
