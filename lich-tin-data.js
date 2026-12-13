/* Học viện Trader – lịch tin kinh tế Mỹ quan trọng với vàng.
   Cập nhật mỗi cuối tuần: sửa "updated" và thêm tuần mới vào cuối danh sách "weeks" (xóa tuần đã qua ở đầu danh sách).
   Giờ ghi theo giờ Việt Nam. impact: 'cao' hoặc 'vua'. forecast/previous để trống '' nếu chưa có. */
window.HVT_LICHTIN = {
  updated: '13/12/2026',
  source: 'TradingView, chỉ lấy tin Mỹ mức ảnh hưởng cao',
  weeks: [
    {
      label: 'Tuần 14/12 – 18/12/2026',
      days: [
        { day: 'Thứ Ba 15/12', events: [
          { time: '20:30', name: 'Chỉ số giá sản xuất PPI tháng 11 (so với tháng trước)', impact: 'cao', forecast: '-0,2%', previous: '0,3%', note: 'PPI phản ánh giá đầu vào của doanh nghiệp, thường được xem là tín hiệu sớm của lạm phát. Số cao hơn dự báo thường gây áp lực lên vàng.' },
          { time: '20:30', name: 'PPI lõi tháng 11 (so với tháng trước)', impact: 'vua', forecast: '0,2%', previous: '0,3%', note: 'Bỏ giá thực phẩm và năng lượng, ra cùng lúc với PPI chung.' }
        ] },
        { day: 'Thứ Tư 16/12', events: [
          { time: '20:30', name: 'Doanh số bán lẻ tháng 11 (so với tháng trước)', impact: 'cao', forecast: '0%', previous: '0,2%', note: 'Cho thấy sức chi tiêu của người dân Mỹ. Bán lẻ mạnh thường củng cố đồng USD, vàng hay biến động trong vài phút đầu sau tin.' },
          { time: '20:30', name: 'Doanh số bán lẻ trừ ô tô (tháng 11)', impact: 'vua', forecast: '-0,1%', previous: '0,6%', note: 'Ra cùng lúc với doanh số bán lẻ chung.' }
        ] },
        { day: 'Thứ Năm 17/12', events: [
          { time: '20:30', name: 'Số nhà khởi công mới (tháng 11)', impact: 'cao', forecast: '1,253 triệu', previous: '1,309 triệu', note: 'Tin về thị trường nhà ở, thường ít tác động lên vàng hơn các tin lạm phát và việc làm.' },
          { time: '20:30', name: 'Giấy phép xây dựng sơ bộ (tháng 11)', impact: 'cao', forecast: '1,315 triệu', previous: '1,295 triệu', note: 'Ra cùng lúc với số nhà khởi công mới.' },
          { time: '20:30', name: 'Đơn xin trợ cấp thất nghiệp lần đầu (tuần)', impact: 'vua', forecast: '194 nghìn', previous: '193 nghìn', note: 'Số đơn tăng mạnh thường cho thấy thị trường lao động yếu đi, vàng thường được hỗ trợ trong trường hợp này.' },
          { time: '20:30', name: 'Chỉ số sản xuất Fed Philadelphia (tháng 12)', impact: 'vua', forecast: '12', previous: '6,3', note: 'Trên 0 là khu vực sản xuất mở rộng, dưới 0 là thu hẹp.' }
        ] },
        { day: 'Thứ Sáu 18/12', events: [
          { time: '22:00', name: 'Niềm tin người tiêu dùng ĐH Michigan (tháng 12, chính thức)', impact: 'vua', forecast: '55,8', previous: '51,5', note: 'Bản chính thức thường ít bất ngờ hơn bản sơ bộ, nhưng phần kỳ vọng lạm phát đi kèm vẫn được thị trường để ý.' }
        ] }
      ]
    }
  ]
};
