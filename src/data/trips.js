/**
 * Travel blog. One object per finished trip; order does not matter, pages sort by date.
 *
 * Adding a trip:
 *   1. Put the original photos in assets/trips/<id>/
 *   2. Run: python3 scripts/trip-photos.py <id>
 *   3. Copy the block below, fill it in, paste the printed photo lines
 *   4. Run: npm test -- trips.test.js    (catches wrong dates and photo names)
 *   5. Add the page to public/sitemap.xml
 *
 * {
 *   id: 'da-lat-mua-mua',            // page address: /blog/da-lat-mua-mua, and the photo folder
 *   title: 'Đà Lạt mùa mưa',
 *   place: 'Đà Lạt',
 *   country: 'Việt Nam',
 *   start: '2027-07-01',             // YYYY-MM-DD
 *   end: '2027-07-03',
 *   companions: 'ba mẹ',             // optional
 *   cover: '01-ho-xuan-huong',       // `file` of one of the photos below
 *   intro: 'Vì sao đi, và điều nhớ nhất.',
 *   stops: [
 *     {
 *       date: '2027-07-01',          // optional
 *       title: 'Ngày đầu tiên',
 *       text: `Đoạn một.
 *
 * Để một dòng trống để sang đoạn mới.`,
 *       video: 'https://youtu.be/…', // optional
 *       photos: [                    // optional
 *         { file: '01-ho-xuan-huong', w: 2000, h: 1333, alt: 'Hồ Xuân Hương buổi sớm' },
 *       ],
 *     },
 *   ],
 * },
 */
export const trips = [
  {
    id: 'ta-nang-phan-dung',
    title: 'Tà Năng Phan Dũng, mùa cỏ cháy',
    place: 'Tà Năng Phan Dũng',
    country: 'Việt Nam',
    start: '2026-11-23',
    end: '2026-11-24',
    cover: '03-cay-don-tren-doi-co',
    intro:
      'Cuối tháng 11, Tà Năng khoác lên mình tấm áo giao mùa: cỏ vừa chớm cháy vàng, còn đan lẫn những vệt xanh chưa kịp phai. Trời không một giọt mưa, chỉ có mây, gió và những triền đồi nối nhau đến tận chân trời.',
    stops: [
      {
        date: '2026-11-23',
        title: 'Qua những triền đồi',
        text: `Mình không đi thẳng từ TP.HCM mà ghé Đà Lạt rong chơi trước ba ngày. Sáng khởi hành, mình bắt xe tới ngã ba Tà Hine, nhập đoàn rồi cùng vào xã Tà Năng. Một tô phở bò hoặc bún bò nóng hổi để lấy sức, vài động tác khởi động cùng anh guide, và chuyến đi bắt đầu.

Đường dài cứ thế mở ra, hết ngọn đồi này lại gọi ngọn đồi khác. Dốc không quá gắt, chỉ cần bước đều và để mắt mình đi hoang theo màu cỏ. Tầm 10 giờ, cả đoàn chạm chóp Tà Năng Phan Dũng, nơi ba tỉnh cũ gặp nhau. 52Hz trao huy chương, tụi mình chụp hình lưu niệm giữa lộng gió. Bữa trưa được các anh porter và guide nấu ngay tại chỗ: cơm, chả lụa, thịt kho và trái cây.

Tới bãi trại, đêm xuống với cháo, gà quay và heo quay thơm lừng. Mọi người quây lại chơi trò chơi, rồi tiếng đàn acoustic ngân lên giữa núi rừng. Khoảng 9 giờ, cả trại chìm vào giấc ngủ.`,
        photos: [
          { file: '01-duong-mon-tren-doi', w: 2000, h: 1334, alt: 'Đường mòn đất đỏ chạy dọc triền đồi cỏ' },
          { file: '02-nui-xanh-noi-nhau', w: 2000, h: 1333, alt: 'Những dãy núi xanh nối nhau phía sau rừng thông' },
          { file: '03-cay-don-tren-doi-co', w: 2000, h: 1333, alt: 'Một cây đứng đơn độc trên triền đồi cỏ cháy vàng' },
          { file: '04-huy-chuong-tren-chop', w: 1500, h: 2000, alt: 'Cầm huy chương cùng anh 52Hz trên chóp Tà Năng Phan Dũng' },
          { file: '05-giua-trien-doi', w: 1500, h: 2000, alt: 'Chụp hình lưu niệm giữa triền đồi lộng gió' },
          { file: '06-nam-giua-co-chay', w: 2000, h: 1333, alt: 'Nằm giữa đám cỏ cháy, trùm kín mũ áo khoác' },
          { file: '07-cay-thong', w: 2000, h: 1333, alt: 'Cây thông lớn xòe tán dưới trời xanh' },
          { file: '08-rung-thong', w: 2000, h: 1333, alt: 'Rừng thông và núi nhìn qua những cành thông' },
          { file: '09-hoang-hon', w: 2000, h: 1333, alt: 'Chân trời đỏ rực sau hàng cây sẫm tối' },
        ],
      },
      {
        date: '2026-11-24',
        title: 'Xuôi về rừng Phan Dũng',
        text: `5 giờ 30, anh guide gọi cả đoàn dậy. Tô nui sườn buổi sáng làm ấm bụng, rồi con đường đổ dốc, băng qua rừng Phan Dũng. Giữa chặng có dòng suối mát, mình ngâm chân cho tan mỏi, để đàn cá nhỏ kéo đến rỉa chân nhồn nhột mà bật cười.

10 km cuối, chuyến đi khép lại trên yên "grab rừng", xóc nảy, bụi bặm và vui khó tả. Về tới Liên Hương, cả đoàn ăn trưa rồi lên xe xuôi về TP.HCM.`,
      },
      {
        title: 'Thông tin chuyến đi',
        text: `Nhà tour: 52Hz, chu đáo từ cách chăm khách, đồ ăn, lều trại tới đêm nhạc, chẳng có gì để chê.

Lượt đi: TP.HCM, Đà Lạt (chơi 3 ngày), ngã ba Tà Hine, xã Tà Năng.

Lượt về: rừng Phan Dũng, grab rừng tới Liên Hương, xe về TP.HCM.

Thời gian: 2 ngày 1 đêm, cuối tháng 11.`,
      },
    ],
  },
];
