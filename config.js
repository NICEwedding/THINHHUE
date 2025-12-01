/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Văn Thinh ",
  brideName: "Lê Huệ",

  weddingDate: "12/28/2025  10:00:00",
  location: "Số nhà 16, Ngõ Đồng Tâm, Thôn Văn Quán 2, Xã Mê Linh, Hà Nội",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/AhiKEpG3TeEiT9qg6",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1765.7268395736473!2d105.72385693291875!3d21.15862696940896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134ff000ad38c39%3A0x47b7f37fd462aa8a!2zQ-G7lW5nIGNow6BvIHRow7RuIFbEg24gUXXDoW4gMg!5e1!3m2!1svi!2s!4v1764617249566!5m2!1svi!2s",
  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/TWz6QcUNgb4",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: " Văn Thinh",
      parents: "Bố: Nguyễn Văn Thìn<br>Mẹ: Đỗ Thị Nhâm",
      address: "Địa chỉ: Số 8, ngõ 1, ngách 2, xóm Âm, thôn Vĩ, xã Bình Minh, TP Hà Nội"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Lê Huệ",
      parents: "Bố: Lê Văn Sơn<br>Mẹ: Lê Thị Tươi ",
      address: "Địa chỉ: Số nhà 16, Ngõ Đồng Tâm, thôn Văn Quán 2, xã Mê Linh, TP Hà Nội "
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "NGUYEN VAN THINH ", info: "Chân thành cảm ơn"},
    {src: "assets/QR02.jpg", title: "LE THI HUE", info: "Chân thành cảm ơn"}
  ],
};
