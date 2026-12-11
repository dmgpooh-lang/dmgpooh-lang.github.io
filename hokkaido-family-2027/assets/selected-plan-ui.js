'use strict';
// Keep user-entered records; add current reference information without replacing them.
(()=>{
const oldTasks=new Set(['1/17 버스투어 4인 예약 검토','1/18 대게뷔페 식당 선택·예약 검토']);
const currentTasks=[
 ['하루하루투어 결제·바우처 집결 확인','결제・정확한 위치・모이는 시각 확인 대기. 상품표 오도리공원07:30 출발.'],
 ['난다 정식 예약 회신 확인','1/18 18:00 신청 접수 · 성인3+11세1 · 70분 · 같은 테이블 요청.'],
 ['아빠가 딸에게 펭귄 산책 희망 물어보기','1/17 투표·이날 메모에 의견 남기기. 운영・관람 가능 별도.'],
 ['1/16 저녁 후 투어 아침거리 구매','샌드위치·주먹밥·물·컵라면.']
];
const statusHTML=`<article class="card"><h3>가족 선택 · 확인 상태</h3><p><strong>숙소 예약·결제 완료 / P5 예약완료</strong><br>P5 1/15 13:00 입차 · 1/19 15:00 출차. 1/15 터미널 도착은 12:35까지.</p><p>하루하루투어: 4인 상품 금액395,540원 · 결제·바우처 확인 대기 · 상품표 오도리공원07:30 출발.<br>난다: 1/18 18:00 예약 신청 접수 · 정식 회신 대기.</p><button class="btn" id="addCurrentTasks">현재 확인할 준비 항목 추가</button><p class="photo-note">기존 체크·수정 기록을 지우지 않아요. 같은 문구가 있는 항목은 중복 추가하지 않습니다.</p></article>`;
$('#view-check').insertAdjacentHTML('afterbegin',statusHTML);
$('#addCurrentTasks').onclick=()=>{let added=0;for(const [text,note] of currentTasks){if(!state.booking.some(t=>t.text===text)&&state.booking.length<200){state.booking.push({id:uid(),text,note,done:false});added++}}if(added){persist();renderCheck('booking')}toast(added?'현재 준비 항목을 추가했어요.':'현재 준비 항목이 이미 있어요.')};
const original=renderCheck;
renderCheck=function(type){original(type);if(type!=='booking')return;const list=$('#bookingList');const rows=[...list.querySelectorAll('.checkrow')].filter(row=>oldTasks.has(state.booking.find(t=>t.id===row.dataset.id)?.text));if(!rows.length)return;const fold=document.createElement('details');fold.className='previous-records';fold.innerHTML='<summary>이전 계획의 준비 기록 · 보존</summary><p class="photo-note">식당·상품 선택 전 기록입니다. 현재 확인 상태는 위 안내와 새 준비 항목을 기준으로 보세요. 체크·문구·삭제 기능과 백업 기록은 유지합니다.</p>';for(const row of rows)fold.append(row);list.append(fold)};
$('#view-budget').insertAdjacentHTML('afterbegin',`<article class="card"><h3>예약·상품 금액 기준</h3><p>숙소 4박 <strong>739,324원 · 결제 완료</strong><br>하루하루투어 <strong>395,540원 · 4인 상품 금액</strong> (결제 여부 확인 대기)<br>두 금액의 합계 1,134,864원은 비용 참고이며 총 결제액이 아닙니다.</p><p>기존 입력한 예산은 그대로 유지했어요. 아래 합계는 직접 입력한 값만 계산합니다. 난다 요금과 항공·주차·식비는 실제 내역 확인 후 입력하세요.</p><button class="btn" id="applyTourQuote">투어 예산이 비어 있으면 395,540원 반영</button></article>`);
$('#applyTourQuote').onclick=()=>{if(state.budget.tour!==''){toast('입력한 투어 예산을 유지했어요. 변경하려면 아래에서 직접 수정하세요.');return}state.budget.tour='395540';persist();renderBudgetFields();toast('상품 금액을 예상 예산에 반영했어요. 결제 완료 표시가 아닙니다.')};
const refresh=window.GuideUI.refresh;window.GuideUI.refresh=function(){refresh();renderCheck('booking')};
renderCheck('booking');
})();
