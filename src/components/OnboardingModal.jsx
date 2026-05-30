/* src/components/OnboardingModal.jsx */
import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import './OnboardingModal.css';

export default function OnboardingModal() {
  const { isAuthenticated, login, showToast } = useContext(AppContext);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Basic university email format check (*.ac.kr)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.ac\.kr$/;
    
    if (!email) {
      setError('이메일 주소를 입력해 주세요.');
      return;
    }

    if (!emailRegex.test(email)) {
      setError('대학 메일 형식 (*.ac.kr)만 인증 가능합니다.');
      return;
    }

    setLoading(true);
    
    // Simulate email verification loading
    setTimeout(() => {
      setLoading(false);
      login(email);
    }, 1500);
  };

  return (
    <div className="onboarding-overlay">
      <div className="onboarding-card glass-panel">
        <div className="onboarding-header">
          <div className="logo-badge">
            <span className="logo-spark">✨</span> CROSS-MATCHING
          </div>
          <h1>크로스 매칭</h1>
          <p className="subtitle">대학생 타 학과 팀 빌딩 및 품앗이 플랫폼</p>
        </div>

        <div className="welcome-box">
          <p className="welcome-desc">
            안전하고 신뢰할 수 있는 소속 대학 기반의 매칭 환경을 위해 
            <strong> 대학 이메일 인증</strong>을 진행해 주세요.
          </p>
          <div className="demo-tip">
            💡 <strong>데모 팁</strong>: <code>test@donga.ac.kr</code>, <code>test@pusan.ac.kr</code> 등 임의의 대학 메일 형식으로 바로 테스트 가능합니다.
          </div>
        </div>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="input-group">
            <label htmlFor="univ-email">소속 대학교 이메일</label>
            <input
              id="univ-email"
              type="email"
              placeholder="yourname@university.ac.kr"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              disabled={loading}
              className={error ? 'input-error' : ''}
              autoFocus
            />
            {error && <span className="error-message">⚠️ {error}</span>}
          </div>

          <button type="submit" className="glow-btn submit-btn" disabled={loading}>
            {loading ? (
              <span className="spinner-wrapper">
                <span className="spinner"></span> 인증 메일 확인 중...
              </span>
            ) : (
              <>인증 완료하고 시작하기 🚀</>
            )}
          </button>
        </form>

        <div className="onboarding-footer">
          대학 메일 인증 시 해당 소속 대학의 피드로 자동 매칭됩니다.
        </div>
      </div>
    </div>
  );
}
