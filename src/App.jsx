import { useState } from 'react'
import { content } from './content.js'

const baseUrl = import.meta.env.BASE_URL

function Header({ valuePage = false }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="wordmark" href={`${baseUrl}#top`} aria-label="홀키친 홈">
        <span className="wordmark-icon" aria-hidden="true">ㅎ</span>
        <span>{content.brand}<small>가칭</small></span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? '닫기' : '메뉴'}
      </button>
      <nav
        id="primary-navigation"
        className={`main-nav${menuOpen ? ' is-open' : ''}`}
        aria-label="주요 메뉴"
      >
        {valuePage ? (
          <a href={`${baseUrl}#preview`}>제품 미리보기</a>
        ) : (
          content.nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))
        )}
        {valuePage ? (
          <a className="nav-cta" href={`${baseUrl}#waitlist`}>관심 등록</a>
        ) : (
          <a className="nav-cta" href="#waitlist" onClick={() => setMenuOpen(false)}>
            관심 등록
          </a>
        )}
      </nav>
    </header>
  )
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' is-centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function ProductPreview() {
  const [screen, setScreen] = useState('guest')
  const [submitted, setSubmitted] = useState(false)
  const [approved, setApproved] = useState(false)

  const screenContent = {
    guest: (
      <div className="phone-shell">
        <div className="phone-topline"><span>12:08</span><span>● ● ●</span></div>
        <div className="shop-heading">
          <span className="shop-avatar">밥</span>
          <div><strong>오늘의 한상</strong><small>테이블 04 · 메뉴 예시</small></div>
        </div>
        <div className="menu-category"><span>추천 메뉴</span><span>전체 메뉴</span></div>
        <article className="menu-item">
          <div className="dish-art dish-art-rice" aria-hidden="true"><span>🍚</span></div>
          <div className="menu-item-copy"><strong>오늘의 덮밥</strong><small>따뜻하게 준비해 드려요</small><b>₩9,500</b></div>
          <span className="item-plus" aria-hidden="true">+</span>
        </article>
        <article className="menu-item">
          <div className="dish-art dish-art-drink" aria-hidden="true"><span>🥤</span></div>
          <div className="menu-item-copy"><strong>매실 에이드</strong><small>상큼한 홈메이드 음료</small><b>₩4,000</b></div>
          <span className="item-plus" aria-hidden="true">+</span>
        </article>
        <div className="demo-cart">
          <div><strong>주문 내용을 확인해 주세요</strong><small>주문 후 직원이 내용을 확인합니다.</small></div>
          <button type="button" onClick={() => setSubmitted(true)}>
            {submitted ? '확인 요청 완료' : '직원에게 확인 요청'}
          </button>
        </div>
        <p className="phone-caption" aria-live="polite">
          {submitted ? '데모: 직원에게 확인 요청을 보냈습니다.' : '메뉴를 살펴보고 주문을 요청하는 화면'}
        </p>
      </div>
    ),
    staff: (
      <div className="staff-screen">
        <div className="staff-topbar"><span className="mini-logo">ㅎ</span><span>홀 주문함</span><span className="open-pill">운영 중</span></div>
        <div className="staff-summary"><span>오늘의 주문</span><strong>{submitted ? '01' : '00'}<small> 건</small></strong></div>
        {submitted ? (
          <article className="order-card">
            <div className="order-head"><span className="table-pill">테이블 04</span><time>방금 전</time></div>
            <h3>새 주문 확인</h3>
            <ul><li><span>오늘의 덮밥</span><b>1</b></li><li><span>매실 에이드</span><b>1</b></li></ul>
            <div className="order-total"><span>합계</span><strong>₩13,500</strong></div>
            <button
              type="button"
              className="approve-button"
              onClick={() => setApproved(true)}
            >
              {approved ? '주방 전달 완료 (데모)' : '주문 확인 후 주방에 전달'}
            </button>
          </article>
        ) : (
          <div className="empty-kitchen staff-empty"><span aria-hidden="true">⌁</span><strong>새 주문을 기다리고 있어요</strong><small>손님 화면에서 주문 확인을 요청해 보세요.</small></div>
        )}
        <p className="screen-note" aria-live="polite">
          {approved ? '데모: 확인된 주문이 주방 화면에 표시됩니다.' : '직원이 주문 내용을 확인하고 접수 여부를 결정합니다.'}
        </p>
      </div>
    ),
    kitchen: (
      <div className="kitchen-screen">
        <div className="kitchen-heading"><div><p className="eyebrow">KITCHEN DISPLAY</p><h3>주방 주문</h3></div><span className="kitchen-clock">12:08</span></div>
        {approved ? (
          <article className="kitchen-ticket">
            <div className="ticket-head"><strong>테이블 04</strong><span>방금 접수</span></div>
            <div className="ticket-item"><span>오늘의 덮밥</span><b>1</b></div>
            <div className="ticket-item"><span>매실 에이드</span><b>1</b></div>
            <p>홀 직원 확인 완료 · 데모 화면</p>
          </article>
        ) : (
          <div className="empty-kitchen"><span aria-hidden="true">⌁</span><strong>확인된 주문을 기다리고 있어요</strong><small>직원이 승인한 주문이 이 화면에 표시됩니다.</small></div>
        )}
        <div className="kitchen-status"><span className={approved ? 'status-dot is-ready' : 'status-dot'} />{approved ? '새 주문 1건 · 데모' : '대기 중'}</div>
      </div>
    ),
  }

  return (
    <div className="preview-card">
      <div className="preview-controls">
        <span className="preview-label">주문 화면을 선택해 보세요</span>
        <div className="screen-tabs" role="group" aria-label="제품 화면 선택">
          {content.preview.modes.map((mode) => (
            <button
              key={mode.id}
              type="button"
              aria-pressed={screen === mode.id}
              className={screen === mode.id ? 'is-selected' : ''}
              onClick={() => setScreen(mode.id)}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>
      <div className={`preview-stage preview-stage-${screen}`} aria-live="polite">
        {screenContent[screen]}
      </div>
      <p className="prototype-disclaimer">
        화면 시연용 예시입니다. 주문·주방·POS·결제가 실제로 연결되거나 전송되지 않습니다.
      </p>
    </div>
  )
}

function Waitlist() {
  const [email, setEmail] = useState('')
  const [initialState] = useState(() => {
    try {
      const entries = JSON.parse(window.localStorage.getItem('holkitchen-interest') || '[]')
      if (!Array.isArray(entries)) throw new Error('Stored interest data is not a list')
      return { count: entries.length, status: '' }
    } catch {
      return { count: 0, status: content.waitlist.storageError }
    }
  })
  const [status, setStatus] = useState(initialState.status)
  const [count, setCount] = useState(initialState.count)

  function handleSubmit(event) {
    event.preventDefault()
    const value = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus(content.waitlist.invalid)
      return
    }

    try {
      const saved = window.localStorage.getItem('holkitchen-interest')
      const entries = saved ? JSON.parse(saved) : []
      if (!Array.isArray(entries)) throw new Error('Stored interest data is not a list')
      if (entries.includes(value)) {
        setStatus(content.waitlist.duplicate)
        return
      }
      const updated = [...entries, value]
      window.localStorage.setItem('holkitchen-interest', JSON.stringify(updated))
      setCount(updated.length)
      setStatus(content.waitlist.saved)
      setEmail('')
    } catch {
      setStatus(content.waitlist.storageError)
    }
  }

  return (
    <section className="waitlist-section section" id="waitlist">
      <div className="waitlist-orbit orbit-one" />
      <div className="waitlist-orbit orbit-two" />
      <div className="waitlist-content">
        <p className="eyebrow">{content.waitlist.eyebrow}</p>
        <h2>{content.waitlist.title}</h2>
        <p>{content.waitlist.description}</p>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label className="sr-only" htmlFor="interest-email">이메일 주소</label>
          <input
            id="interest-email"
            type="email"
            autoComplete="email"
            placeholder={content.waitlist.placeholder}
            value={email}
            onChange={(event) => { setEmail(event.target.value); setStatus('') }}
            aria-describedby="waitlist-status storage-notice"
          />
          <button type="submit">{content.waitlist.button}<span aria-hidden="true">→</span></button>
        </form>
        <p className="form-status" id="waitlist-status" role="status" aria-live="polite">{status}</p>
        <p className="waitlist-count">{content.waitlist.count}: {count}명</p>
        <p className="storage-notice" id="storage-notice">입력한 내용은 이 브라우저에만 저장되며, 서버로 전송되지 않습니다.</p>
      </div>
    </section>
  )
}

function Footer({ valuePage = false }) {
  return (
    <footer className="site-footer">
      <a className="wordmark footer-wordmark" href={`${baseUrl}#top`}>
        <span className="wordmark-icon" aria-hidden="true">ㅎ</span>
        <span>{content.brand}<small>가칭</small></span>
      </a>
      <p>매장의 주문 흐름을 더 편하게 만드는 방법을 고민합니다.</p>
      {valuePage && <a className="footer-link" href={`${baseUrl}#top`}>랜딩 페이지로 돌아가기 ↑</a>}
      <small>아이디어 검증용 프로토타입 · 실제 주문·결제 기능은 제공하지 않습니다.</small>
    </footer>
  )
}

function LandingPage() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />{content.hero.eyebrow}</p>
            <h1>{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#preview">{content.hero.primaryCta}<span aria-hidden="true">↓</span></a>
              <a className="button button-secondary" href="#waitlist">{content.hero.secondaryCta}<span aria-hidden="true">→</span></a>
            </div>
            <p className="hero-note"><span aria-hidden="true">✳</span>{content.hero.note}</p>
          </div>
          <div className="hero-visual" aria-label="손님, 홀 직원, 주방을 잇는 주문 흐름">
            <div className="hero-blob" />
            <div className="hero-order-card">
              <div className="card-overline"><span>TABLE 04</span><span className="live-indicator">주문 흐름 예시</span></div>
              <div className="hero-order-title"><span className="order-icon">↗</span><div><strong>오늘의 주문</strong><small>직원 확인 후 주방으로</small></div></div>
              <div className="flow-track">
                <div className="flow-node is-done"><span>01</span><small>손님</small></div><div className="flow-line" />
                <div className="flow-node is-current"><span>02</span><small>홀 확인</small></div><div className="flow-line" />
                <div className="flow-node"><span>03</span><small>주방</small></div>
              </div>
              <div className="hero-order-foot"><span className="status-dot" />직원 확인을 기다리는 중 <span>예시</span></div>
            </div>
            <div className="hero-menu-card">
              <span className="menu-art" aria-hidden="true">🍲</span>
              <span><strong>오늘의 메뉴</strong><small>보기 쉬운 메뉴 화면</small></span>
              <span className="menu-card-arrow" aria-hidden="true">↗</span>
            </div>
            <div className="hero-sticker" aria-hidden="true">메뉴<br />확인부터<br /><b>주방까지</b></div>
            <div className="hero-sparkle sparkle-one" aria-hidden="true">✳</div>
            <div className="hero-sparkle sparkle-two" aria-hidden="true">✳</div>
          </div>
          <a className="scroll-cue" href="#preview"><span />아래로 스크롤</a>
        </section>

        <section className="preview-section section" id="preview">
          <div className="section-shell">
            <SectionHeading {...content.preview} />
            <div className="preview-layout">
              <div className="preview-intro">
                <div className="mini-step"><span>01</span><div><strong>손님이 메뉴를 보고</strong><small>가격과 구성을 확인해 주문을 요청합니다.</small></div></div>
                <div className="mini-step"><span>02</span><div><strong>직원이 내용을 확인하고</strong><small>매장 상황에 맞게 주문을 접수합니다.</small></div></div>
                <div className="mini-step"><span>03</span><div><strong>주방에 필요한 정보만 전달</strong><small>홀과 주방이 주문 상태를 같은 흐름으로 봅니다.</small></div></div>
                <p className="preview-hint"><span aria-hidden="true">↳</span> 오른쪽 화면에서 손님·직원·주방을 전환해 보세요.</p>
              </div>
              <ProductPreview />
            </div>
          </div>
        </section>

        <section className="flow-section section" id="flow">
          <div className="section-shell">
            <SectionHeading {...content.flow} centered />
            <div className="flow-cards">
              {content.flow.steps.map((step) => (
                <article className="flow-card" key={step.number}>
                  <span className="flow-number">{step.number}</span>
                  <div className="flow-card-icon" aria-hidden="true">{step.number === '01' ? '⌕' : step.number === '02' ? '✓' : '↗'}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="options-section section">
          <div className="section-shell">
            <SectionHeading {...content.options} centered />
            <div className="option-cards">
              {content.options.items.map((item, index) => (
                <article className={`option-card${index === 1 ? ' option-card-dark' : ''}`} key={item.label}>
                  <span className="option-label">{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="option-tag">{item.tag}</span>
                  <span className="option-watermark" aria-hidden="true">{index === 0 ? '01' : '02'}</span>
                </article>
              ))}
            </div>
            <p className="section-footnote"><span aria-hidden="true">ⓘ</span>{content.options.note}</p>
          </div>
        </section>

        <section className="temporary-section section">
          <div className="section-shell temporary-layout">
            <div className="temporary-illustration" aria-hidden="true">
              <div className="event-ticket"><span>오늘만 열어요</span><strong>축제<br />주점</strong><small>주문 흐름 예시</small><i>✳</i></div>
              <span className="temporary-spark spark-a">✳</span>
              <span className="temporary-spark spark-b">·</span>
              <span className="temporary-caption">짧게 열어도<br />메뉴는 한눈에</span>
            </div>
            <div className="temporary-copy">
              <SectionHeading {...content.temporary} />
              <ul className="check-list">
                {content.temporary.bullets.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
              </ul>
              <p className="section-footnote">시간 단위·일회성 과금은 아이디어 단계이며, 요금은 아직 정해지지 않았습니다.</p>
            </div>
          </div>
        </section>

        <section className="faq-section section" id="faq">
          <div className="section-shell faq-layout">
            <SectionHeading {...content.faq} />
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}<span aria-hidden="true">+</span></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Waitlist />

        <section className="value-bridge">
          <div>
            <p className="eyebrow">WHY HOLKITCHEN</p>
            <h2>왜 이런 주문 흐름이<br />필요할까요?</h2>
            <p>매장의 운영 방식에 맞춘 두 가지 선택지와 기대 가치를 더 자세히 살펴보세요.</p>
          </div>
          <a className="button button-light" href={`${baseUrl}value.html`}>
            가치 제안 자세히 보기 <span aria-hidden="true">↗</span>
          </a>
          <span className="bridge-decoration" aria-hidden="true">ㅎ</span>
        </section>
      </main>
      <Footer />
    </>
  )
}

function ValuePropositionPage() {
  return (
    <>
      <Header valuePage />
      <main id="top" className="value-page">
        <section className="value-hero section">
          <div className="section-shell">
            <a className="back-link" href={`${baseUrl}#top`}>← 랜딩 페이지</a>
            <SectionHeading {...content.valuePage} />
            <div className="value-hero-visual">
              <div className="value-orbit value-orbit-a" />
              <div className="value-orbit value-orbit-b" />
              <div className="value-core"><span>한 번의 주문</span><strong>홀 · 주방</strong><small>연결되는 흐름</small></div>
              <span className="value-node value-node-one">메뉴 확인</span>
              <span className="value-node value-node-two">직원 승인</span>
              <span className="value-node value-node-three">주방 전달</span>
            </div>
          </div>
        </section>

        <section className="value-principles section">
          <div className="section-shell">
            <SectionHeading
              eyebrow="가치의 출발점"
              title="직원을 없애는 것이 아니라,\n반복되는 주문 응대를 덜어내는 것"
              description="직원 확인 단계를 두어 매장 운영자가 주문 흐름을 통제하면서, 손님에게는 메뉴를 편하게 살펴볼 수 있는 경험을 제공하는 방향입니다."
              centered
            />
            <div className="principle-grid">
              <article><span>01</span><h3>손님은 메뉴에 집중</h3><p>종이 메뉴에서 놓치기 쉬운 메뉴와 가격을 휴대폰 화면에서 확인하고 주문 내용을 살펴보는 경험을 목표로 합니다.</p></article>
              <article><span>02</span><h3>직원은 흐름을 확인</h3><p>주문 요청을 곧바로 주방에 보내지 않고 직원이 먼저 확인하도록 설계해, 매장의 운영 판단을 남겨 둡니다.</p></article>
              <article><span>03</span><h3>주방은 필요한 정보만</h3><p>승인된 주문을 읽기 쉬운 화면으로 전달해 홀과 주방 사이의 전달 단계를 단순하게 만들고자 합니다.</p></article>
            </div>
          </div>
        </section>

        <section className="value-modes section">
          <div className="section-shell">
            <SectionHeading
              eyebrow="운영 선택지"
              title="매장이 이미 가진 환경을\n기준으로 고릅니다"
              description="포스기를 쓰는 매장과 그렇지 않은 매장의 상황은 다릅니다. 한 가지 방식을 모든 매장에 강요하지 않는 것이 출발점입니다."
            />
            <div className="value-mode-list">
              <article className="value-mode-card">
                <div className="mode-number">A</div>
                <div className="mode-copy">
                  <span className="option-label">POS 연동형</span>
                  <h3>현재 POS를 유지하며<br />주문 접점을 넓혀요</h3>
                  <p>손님이 메뉴를 확인하고 주문을 요청하면 직원이 검토합니다. 승인된 주문이 기존 POS로 전달되는 흐름을 목표로 합니다.</p>
                  <ul><li>POS 구매·교체 없이 시작할 수 있는지 검토</li><li>메뉴·가격 변경 작업을 한곳에서 관리하는 방향</li><li>기종별 연동 가능 여부와 공급사 협의가 선행</li></ul>
                </div>
                <div className="mode-visual pos-visual"><span className="device device-phone">메뉴<br /><b>주문 요청</b></span><span className="mode-connector">→</span><span className="device device-pos">POS<br /><b>주문 전달</b></span><span className="device device-kitchen">주방<br /><b>접수 확인</b></span></div>
              </article>
              <article className="value-mode-card value-mode-reverse">
                <div className="mode-number">B</div>
                <div className="mode-copy">
                  <span className="option-label">POS 없이 운영</span>
                  <h3>주문 데이터는 서버에서,<br />결제는 카드 단말기에서</h3>
                  <p>POS 장비 대신 서버에서 메뉴와 주문 데이터를 관리하고, 결제는 매장에서 사용하는 카드 단말기로 처리하는 운영 모델을 검토합니다.</p>
                  <ul><li>초기 POS 장비 도입 부담을 줄일 수 있는지 탐색</li><li>메뉴·주문·운영 데이터를 한 흐름으로 관리하는 구상</li><li>실제 결제·정산 절차와 단말기 연동 범위 확인 필요</li></ul>
                </div>
                <div className="mode-visual server-visual"><span className="device device-phone">메뉴<br /><b>주문 요청</b></span><span className="mode-connector">→</span><span className="device device-server">서버<br /><b>주문 관리</b></span><span className="mode-connector">→</span><span className="device device-card">카드<br /><b>단말기 결제</b></span></div>
              </article>
            </div>
          </div>
        </section>

        <section className="value-temporary section">
          <div className="section-shell value-temporary-card">
            <div className="value-temporary-copy">
              <p className="eyebrow">짧은 운영 기간도 고려</p>
              <h2>한 달 구독이 부담스러운<br />하루 매장과 축제 주점까지</h2>
              <p>대학 축제나 일일호프처럼 며칠 또는 몇 시간만 운영하는 매장을 위해 일회성·시간 단위 요금 모델을 검증할 수 있습니다. 적정 요금과 필요한 기능은 운영자 의견을 바탕으로 정해야 합니다.</p>
              <a className="text-link" href={`${baseUrl}#waitlist`}>운영 경험 나누기 <span aria-hidden="true">→</span></a>
            </div>
            <div className="time-card" aria-label="운영 시간 단위 과금 구상 예시">
              <span>단기 매장 이용 모델</span><strong>필요한 기간만</strong><div><i /><i /><i /><i /><i /><i /><i /><i /></div><small>시간 단위 요금은 검증 중</small>
            </div>
          </div>
        </section>

        <section className="value-caveat section">
          <div className="section-shell caveat-inner">
            <span className="caveat-icon" aria-hidden="true">i</span>
            <div><h2>아직 검증이 필요한 점</h2><p>이 페이지는 사업 아이디어를 설명하는 프로토타입입니다. 실제 POS·카드 단말기 연동, 실결제, 운영 데이터 저장, 지원 기종과 요금은 구현·확정되지 않았습니다. 비용 절감도 매장별 도입 조건을 확인한 뒤 검증해야 합니다.</p></div>
          </div>
        </section>

        <section className="value-bottom-cta">
          <p className="eyebrow">YOUR STORE, YOUR FLOW</p>
          <h2>매장에서는 주문이<br />어떻게 흐르고 있나요?</h2>
          <p>매장 운영자와 함께 필요한 기능과 운영 방식을 검증하고 싶습니다.</p>
          <a className="button button-primary" href={`${baseUrl}#waitlist`}>관심 등록하고 의견 나누기 <span aria-hidden="true">→</span></a>
        </section>
      </main>
      <Footer valuePage />
    </>
  )
}

export default function App() {
  const isValuePage = window.location.pathname.endsWith('/value.html')
  return isValuePage ? <ValuePropositionPage /> : <LandingPage />
}
