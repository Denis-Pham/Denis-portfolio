/* Bản demo: máy chủ giả ngay trong trình duyệt. Không có lượt gọi nào ra ngoài, không lưu gì. */
(function () {
  'use strict';
  const H = window.HUB, MAU = window.DEMO_NHAP; let ban = 1;
  const tra = (o, ma) => new Response(JSON.stringify(o), { status: ma || 200, headers: { 'Content-Type': 'application/json' } });
  const cham = o => new Promise(ok => setTimeout(() => ok(tra(o)), 800));
  // Tệp nào cũng đọc ra bản mẫu; buổi đã có trong Lịch thì đếm là trùng như máy chủ thật.
  const nhap = nguon => {
    const co = new Set(H.buoiDay().map(b => [b.lop, b.ngay, b.bat_dau].join('|'))), moi = MAU.xem_truoc.filter(x => !co.has([x.lop, x.ngay, x.bat_dau].join('|')));
    return Object.assign(H.sao(MAU), { nguon, xem_truoc: H.sao(moi), lop_moi: MAU.lop_moi.filter(l => !H.lopTheo(l.ma)), so_trung: MAU.xem_truoc.length - moi.length });
  };
  const muc = cau => {
    const r = H.hieuCau(cau), so = (cau.match(/(\d+)\s*(tiết|ca)/i) || [])[1], coGio = /\d\s*(:|h|giờ)/i.test(cau);
    if (r.lop && /dạy|học|buổi|tiết|\bca\b/i.test(cau)) return { loai: 'buoi', lop: r.lop, ten_lop: '', mon: '', ngay: r.ngay, bat_dau: r.gio, so: +so || 3, phong: (cau.match(/phòng\s+(\S+)/i) || [])[1] || '', lap_den: '', xem_lai: coGio ? [] : ['bat_dau'] };
    if (r.loai === 'viec') return { loai: 'viec', ten: r.ten, han: r.ngay, lop: r.lop, nhac: r.nhac, xem_lai: [] };
    return { loai: 'lich', ten: r.ten, loai_lich: r.loai, ngay: r.ngay, gio: r.gio, xem_lai: coGio ? [] : ['gio'] };
  };
  const chu = html => { const d = document.createElement('div'); d.innerHTML = html; d.querySelectorAll('li').forEach(l => l.prepend('\n• ')); d.querySelectorAll('svg').forEach(s => s.remove()); return d.textContent.trim(); };
  window.fetch = async (url, o) => {
    const u = new URL(url, 'https://demo.invalid'), p = u.pathname;
    if (p === '/api/du-lieu') return tra({ ban: ++ban });
    if (p === '/api/nhap/excel') return cham(nhap('excel'));
    if (p === '/api/nhap/anh') return cham(nhap('anh'));
    if (p === '/api/ghi-lich') {
      const m = u.searchParams.get('loai') ? nhap('anh').xem_truoc.map(x => Object.assign({ loai: 'buoi', ten_lop: (MAU.lop_moi.find(l => l.ma === x.lop) || {}).ten || '', mon: '', lop: x.lop, ngay: x.ngay, bat_dau: x.bat_dau, so: x.so, phong: x.phong, lap_den: '', xem_lai: [] }))
        : JSON.parse(o.body).chu.split(/[\n;]+/).map(s => s.trim()).filter(Boolean).slice(0, 30).map(muc);
      return cham({ muc: m, bo: 0, thieu_ngay: 0, vuot: 0, hom_nay: H.HOM_NAY });
    }
    if (p === '/api/hoi-ai') {
      const cau = JSON.parse(o.body).cau;
      if (/^\s*(thêm|nhắc|ghi|đặt)\b/iu.test(cau)) { const r = H.hieuCau(cau); return cham(r.loai === 'viec' ? { loai: 'them_viec', ten: r.ten.replace(/^(thêm việc|thêm|ghi)\s+/iu, ''), han: r.ngay, lop: r.lop, nhac: r.nhac } : { loai: 'them_lich', ten: r.ten.replace(/^(thêm|ghi|đặt)\s+/iu, ''), loai_lich: r.loai, ngay: r.ngay, gio: r.gio }); }
      return cham({ loai: 'tra_loi', chu: chu(H.traLoiAI(cau)) });
    }
    return tra({ loi: 'Bản demo không có phần này.' }, 404);
  };
  // Người xem không có sẵn tệp kế hoạch ⇒ một nút thả tệp mẫu vào đúng ô chọn tệp.
  H.man.push(() => {
    const t = document.querySelector('[data-tha-file]'); if (!t || t.querySelector('[data-tep-mau]')) return;
    t.insertAdjacentHTML('beforeend', '<button type="button" class="nut nut-nhat" data-tep-mau>Thử với tệp mẫu</button>');
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-tep-mau]')) return;
    const o = document.querySelector('[data-tha-file] [data-o="tep"]'), d = new DataTransfer();
    d.items.add(new File(['mau'], 'ke-hoach-mau.xlsx')); o.files = d.files; o.dispatchEvent(new Event('change', { bubbles: true }));
  });
})();
