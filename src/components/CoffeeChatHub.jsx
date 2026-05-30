/* src/components/CoffeeChatHub.jsx */
import React, { useContext, useState, useEffect, useRef } from 'react';
import { AppContext } from '../context/AppContext';
import './CoffeeChatHub.css';

export default function CoffeeChatHub() {
  const { chatRooms, sendChatMessage } = useContext(AppContext);
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef(null);

  // Auto-select first room if available and none selected
  useEffect(() => {
    if (chatRooms.length > 0 && !selectedRoomId) {
      setSelectedRoomId(chatRooms[0].id);
    }
  }, [chatRooms, selectedRoomId]);

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatRooms, selectedRoomId]);

  const activeRoom = chatRooms.find((r) => r.id === selectedRoomId);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedRoomId) return;

    sendChatMessage(selectedRoomId, inputText);
    setInputText('');
  };

  return (
    <div className="tab-panel coffeechat-tab">
      <div className="coffeechat-header">
        <h2>☕️ 커피챗 허브</h2>
        <p className="coffeechat-subtitle">매칭 신청 현황을 관리하고 타 학과 파트너와 1:1 대화를 나눠보세요.</p>
      </div>

      <div className="coffeechat-container glass-panel">
        {/* 1. Left Panel: Rooms List */}
        <div className={`rooms-list-panel ${selectedRoomId ? 'has-selection' : ''}`}>
          <div className="panel-title-bar">
            <h3>대화방 목록</h3>
            <span className="room-count">{chatRooms.length}개</span>
          </div>

          <div className="rooms-scroll-list">
            {chatRooms.length === 0 ? (
              <div className="empty-rooms">
                <span className="empty-rooms-icon">✉️</span>
                <p>활성화된 커피챗이 없습니다.</p>
                <p className="hint">피드나 인재 풀에서 마음에 드는 상대에게 커피챗을 신청해 보세요!</p>
              </div>
            ) : (
              chatRooms.map((room) => {
                const isActive = room.id === selectedRoomId;
                const isPending = room.status === 'pending';
                const lastMessage = room.messages[room.messages.length - 1];

                return (
                  <button
                    key={room.id}
                    className={`room-card-btn ${isActive ? 'active' : ''} ${isPending ? 'pending' : ''}`}
                    onClick={() => setSelectedRoomId(room.id)}
                  >
                    <div className="room-avatar">
                      {room.targetLevel === 'master' ? '🔥' : '🌱'}
                    </div>
                    <div className="room-meta">
                      <div className="room-meta-top">
                        <span className="room-target-name">{room.targetName}</span>
                        <span className="room-target-dept">{room.targetDept}</span>
                      </div>
                      <p className="room-last-msg">
                        {isPending ? '⏳ 상대방이 수락을 고려 중입니다...' : lastMessage?.text || '대화가 시작되었습니다.'}
                      </p>
                      <span className="room-source-badge">🔗 {room.sourceTitle}</span>
                    </div>

                    {isPending ? (
                      <span className="pending-indicator-pill">대기 중</span>
                    ) : (
                      <span className="active-indicator-dot"></span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* 2. Right Panel: Active Chat Room */}
        <div className={`chat-window-panel ${selectedRoomId ? 'is-open' : ''}`}>
          {activeRoom ? (
            <div className="chat-window-wrapper">
              {/* Chat Header */}
              <div className="chat-window-header">
                <button className="back-to-list-btn" onClick={() => setSelectedRoomId(null)}>
                  ◀ 목록
                </button>
                <div className="chat-header-profile">
                  <div className="chat-header-avatar">
                    {activeRoom.targetLevel === 'master' ? '🔥' : '🌱'}
                  </div>
                  <div className="chat-header-info">
                    <h4>{activeRoom.targetName}</h4>
                    <p className="chat-header-sub">{activeRoom.targetDept} • {activeRoom.sourceTitle}</p>
                  </div>
                </div>
              </div>

              {/* Chat Content Body */}
              <div className="chat-messages-area">
                {activeRoom.status === 'pending' ? (
                  <div className="pending-placeholder">
                    <div className="pulse-icon">⏳</div>
                    <h3>커피챗 수락 대기 중</h3>
                    <p>{activeRoom.targetName}님에게 커피챗 신청 알림이 전송되었습니다.</p>
                    <p className="tip-highlight">💡 <strong>데모 시뮬레이션</strong>: 잠시만 기다리시면(약 3초) 자동으로 상대방이 수락하여 대화창이 오픈됩니다!</p>
                    <div className="pulse-loader">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="system-msg">
                      🎉 {activeRoom.targetName}님과 매칭이 성사되어 1:1 품앗이 커피챗이 개설되었습니다.
                    </div>

                    {activeRoom.messages.map((msg) => {
                      const isMe = msg.sender === 'me';
                      return (
                        <div key={msg.id} className={`message-bubble-wrapper ${isMe ? 'me' : 'target'}`}>
                          {!isMe && (
                            <div className="msg-avatar">
                              {activeRoom.targetLevel === 'master' ? '🔥' : '🌱'}
                            </div>
                          )}
                          <div className="msg-bubble-content">
                            {!isMe && <span className="msg-sender-name">{activeRoom.targetName}</span>}
                            <div className="msg-bubble">
                              <p className="msg-text">{msg.text}</p>
                              <span className="msg-time">{msg.time}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    <div ref={chatEndRef} />
                  </>
                )}
              </div>

              {/* Chat Input Footer */}
              {activeRoom.status === 'active' && (
                <form onSubmit={handleSendMessage} className="chat-input-bar">
                  <input
                    type="text"
                    placeholder="메시지를 입력해 주세요 (예: 동아대 근처에서 볼까요?)"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    required
                    className="message-input"
                  />
                  <button type="submit" className="glow-btn send-btn">
                    전송
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="no-chat-selected">
              <span className="no-chat-icon">☕️</span>
              <h3>품앗이 커피챗 대화</h3>
              <p>대화방 목록에서 활성화된 대화를 선택하거나 새롭게 커피챗을 제안해 보세요.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
