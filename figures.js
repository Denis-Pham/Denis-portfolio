// ===========================================
// Illustrations of the internal Hasaki systems, drawn in HTML so the text stays
// readable on a phone and follows the EN/VI choice. Used by index.html and
// case-study.html; styles are the .art-* rules in style.css.
// Every store, score and status here is made up. Never put company data in.
// ===========================================
function figureArt(name, lang) {
  const L = (en, vi) => lang === 'vi' ? vi : en;
  const store = x => L('Store ', 'Cửa hàng ') + x;

  if (name === 'kpi') {
    // [store, height %, kind]: C is negative, H has a mismatched formula source
    const bars = [['A', 82], ['B', 94], ['C', -24, 'neg'], ['D', 88], ['E', 70], ['F', 91], ['G', 79], ['H', 97, 'mix']];
    return `<div class="art art-kpi" role="img" aria-label="${L('Sample KPI dashboard: eight stores, two flagged for checking', 'Dashboard KPI mẫu: tám cửa hàng, hai cửa hàng bị đánh dấu cần kiểm tra')}">
      <p class="art-head"><b>${L('KPI score by store', 'Điểm KPI theo cửa hàng')}</b><span>${L('Refreshed daily', 'Cập nhật hằng ngày')}</span></p>
      <div class="art-bars">${bars.map(([n, h, k]) => `<div class="${k || ''}"><i style="--h:${Math.abs(h)}%"></i><b>${n}</b></div>`).join('')}</div>
      <ul class="art-flags">
        <li class="neg"><b>${store('C')}</b>${L('Negative KPI', 'KPI âm')}</li>
        <li class="mix"><b>${store('H')}</b>${L('Formula source mismatch', 'Lệch nguồn công thức')}</li>
      </ul>
    </div>`;
  }

  if (name === 'tasks') {
    const stores = [['A', '111111'], ['B', '111111'], ['C', '110110']];
    return `<div class="art art-tasks" role="img" aria-label="${L('One SOP becomes six tasks a day for every store; store C has two left', 'Một SOP thành sáu việc mỗi ngày cho từng cửa hàng; cửa hàng C còn hai việc')}">
      <span class="node sop">${L('SOP: opening shift', 'SOP: mở ca sáng')}</span>
      <span class="node day">${L('6 tasks today', '6 việc hôm nay')}</span>
      <div class="art-tree">${stores.map(([n, d]) => {
        const left = d.split('0').length - 1;
        return `<div><b>${store(n)}</b><span class="ticks">${[...d].map(x => `<i class="${x === '1' ? 'done' : ''}"></i>`).join('')}</span><span class="${left ? 'left' : ''}">${left ? L(`${left} left`, `Còn ${left} việc`) : L('Done', 'Xong')}</span></div>`;
      }).join('')}</div>
    </div>`;
  }

  if (name === 'monitor') {
    const rows = [
      ['kpi', L('KPI anomaly', 'KPI bất thường'), L('Fix the data or ask the area manager', 'Sửa số hoặc hỏi quản lý khu vực')],
      ['sop', L('Task setup', 'Cấu hình task'), L('Close the gap in the workflow', 'Vá chỗ hở trong workflow')],
      ['day', L('Late tasks', 'Task trễ'), L('Clear the bottleneck step', 'Gỡ bước đang nghẽn')]
    ];
    return `<div class="art art-monitor" role="img" aria-label="${L('Three kinds of problem, each with the action to take', 'Ba loại bất thường, mỗi loại kèm việc cần làm')}">
      <p class="art-head"><b>${L('What looks wrong', 'Chỗ bất thường')}</b><b>${L('What to do', 'Việc cần làm')}</b></p>
      ${rows.map(([c, a, b]) => `<div class="mon"><b class="${c}">${a}</b><span>${b}</span></div>`).join('')}
    </div>`;
  }
  if (name === 'sales') {
    // [sales %, KPI %]; the first three are the low-sales, high-KPI stores
    const dots = [[9, 70], [22, 63], [15, 55], [34, 16], [42, 24], [52, 34], [50, 52], [60, 42], [66, 58], [72, 50], [76, 70], [84, 64], [88, 82], [95, 90]];
    return `<div class="art art-sales" role="img" aria-label="${L('Sample scatter of stores by sales and KPI score; three stores have low sales but a high KPI score', 'Biểu đồ chấm mẫu theo doanh số và điểm KPI; ba cửa hàng doanh số thấp mà KPI cao')}">
      <p class="art-head"><b>${L('KPI score', 'Điểm KPI')}</b></p>
      <div class="art-plot"><em>${L('Low sales, high KPI', 'Doanh số thấp, KPI cao')}</em>${dots.map(([x, y], i) => `<i class="${i < 3 ? 'odd' : ''}" style="left:${x}%;bottom:${y}%"></i>`).join('')}</div>
      <p class="art-axis"><b>${L('Sales', 'Doanh số')}</b></p>
    </div>`;
  }

  if (name === 'flows') {
    const flows = [['sop', L('New store opening', 'Khai trương')], ['day', L('Closure and liquidation', 'Thanh lý mặt bằng')], ['sop', L('Admin procurement', 'Mua hàng hành chính')], ['day', L('Vendor evaluation', 'Đánh giá nhà cung cấp')]];
    return `<div class="art art-flows" role="img" aria-label="${L('Four recurring workflows, each a chain of steps', 'Bốn quy trình lặp lại, mỗi quy trình là một chuỗi bước')}">
      ${flows.map(([c, n]) => `<div class="flow ${c}"><b>${n}</b><span><i></i><i></i><i></i><i></i></span></div>`).join('')}
    </div>`;
  }
  return '';
}
