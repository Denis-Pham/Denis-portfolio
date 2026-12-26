/* Bản demo: máy chủ giả ngay trong trình duyệt. Không có lượt gọi nào ra ngoài, không lưu gì. */
(function () {
  'use strict';
  var BC = window.DEMO_BAO_CAO, anh = {}, D = window.DU_LIEU;
  function tra(o, ma) { return new Response(JSON.stringify(o), { status: ma || 200, headers: { 'Content-Type': 'application/json' } }); }
  function cham(o) { return new Promise(function (ok) { setTimeout(function () { ok(tra(o)); }, 900); }); }
  function cong(s, n) { var t = new Date(s + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); }
  window.DEMO_ANH = function (ma) { return anh[ma] || ''; };
  window.fetch = function (url, o) {
    var u = new URL(url, 'https://demo.invalid'), q = u.searchParams, p = u.pathname;
    var co = function (kho, k) { return Promise.resolve(Object.prototype.hasOwnProperty.call(kho, k) ? tra(kho[k]) : tra({ loi: 'khong_co' }, 400)); };
    if (p === '/api/chi-thang') return co(BC.chi, q.get('thang'));
    if (p === '/api/bao-cao-thang') return co(BC.thang, q.get('thang'));
    if (p === '/api/bao-cao-nam') return co(BC.nam, q.get('nam'));
    if (p === '/api/anh-o') return Promise.resolve(tra({ gan: true }));
    if (p === '/api/anh') { var ma = crypto.randomUUID().replace(/-/g, ''); anh[ma] = URL.createObjectURL(o.body); return Promise.resolve(tra({ ma: ma })); }
    if (p === '/api/ban-tin') return cham({ ban_tin: Object.assign({}, D.ban_tin, { luc: new Date().toISOString() }) });
    if (p === '/api/bua-an/doc-mon') return cham({ mon: { ten: 'Cá kho tộ', loai: 'man', nhom: 'ca', co_rau: false, nguyen_lieu: ['Cá basa 500 g', 'Hành lá 1 nhúm', 'Ớt 2 trái'], gia_vi: ['Nước mắm 2 muỗng canh', 'Đường 1 muỗng canh', 'Tiêu'], cach_lam: ['Ướp cá với nước mắm, đường, tiêu 15 phút', 'Thắng nước màu, cho cá vào kho lửa nhỏ 25 phút', 'Rắc hành lá, ớt rồi tắt bếp'] } });
    if (p === '/api/du-lich/nhap') {
      var v = JSON.parse(o.body), lt = [], n = v.tu, i = 1;
      for (; n <= v.den; n = cong(n, 1), i++) lt.push({ ngay: n, viec: i === 1 ? ['Tới ' + v.noi_den + ', nhận phòng', 'Chiều đi dạo gần chỗ ở'] : n === v.den ? ['Mua quà', 'Về nhà'] : ['Sáng: tham quan ' + v.noi_den, 'Trưa nghỉ, chiều ăn món địa phương'] });
      return cham({ nhap: { noi_den: v.noi_den, tu: v.tu, den: v.den, lich_trinh: lt, chuan_bi: ['Giấy tờ tuỳ thân', 'Thuốc thường dùng', 'Áo khoác mỏng'], ngan_sach: [{ ten: 'Đi lại', so_tien: 3000000 }, { ten: 'Chỗ ở', so_tien: 900000 * lt.length }, { ten: 'Ăn uống', so_tien: 700000 * lt.length }], ghi_chu: 'Nháp mẫu của bản demo.', tra_web: false, nguon: [] } });
    }
    return Promise.resolve(tra({ loi: 'khong_co' }, 404));
  };
})();
