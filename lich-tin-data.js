/* Học viện Trader – lịch tin kinh tế Mỹ quan trọng với vàng.
   Cập nhật mỗi cuối tuần: sửa "updated" và thêm tuần mới vào cuối danh sách "weeks" (xóa tuần đã qua ở đầu danh sách).
   Giờ ghi theo giờ Việt Nam. impact: 'cao' hoặc 'vua'. forecast/previous để trống '' nếu chưa có. */
window.HVT_LICHTIN = {
  updated: '19/12/2026',
  source: 'TradingView, chỉ lấy tin Mỹ mức ảnh hưởng cao',
  weeks: [
    {
      label: 'Tuần 21/12 – 25/12/2026',
      days: [
        { day: 'Thứ Ba 22/12', events: [
          { time: '22:00', name: 'Niềm tin người tiêu dùng Conference Board (tháng 12)', impact: 'vua', forecast: '101,9', previous: '103,3', note: 'Cho thấy người dân Mỹ lạc quan hay bi quan về kinh tế. Tin này thường ít tác động lên vàng hơn các tin lạm phát và việc làm.' }
        ] },
        { day: 'Thứ Tư 23/12', events: [
          { time: '20:30', name: 'Tăng trưởng GDP quý 3 (bản cuối cùng)', impact: 'cao', forecast: '4,3%', previous: '2,2%', note: 'Đây là lần công bố thứ ba của GDP quý 3, thường ít bất ngờ hơn bản đầu tiên. Vẫn nên để ý vì ra cùng giờ với nhiều tin khác.' },
          { time: '20:30', name: 'Chỉ số giá PCE lõi tháng 11 (so với tháng trước)', impact: 'cao', forecast: '0,2%', previous: '0,3%', note: 'Thước đo lạm phát Fed theo dõi sát nhất. PCE lõi cao hơn dự báo thường gây áp lực lên vàng, thấp hơn thường hỗ trợ vàng.' },
          { time: '20:30', name: 'Chỉ số giá PCE tháng 11 (so với cùng kỳ)', impact: 'vua', forecast: '3,7%', previous: '3,8%', note: 'Ra cùng lúc với PCE lõi, cho cái nhìn tổng thể về lạm phát theo năm.' },
          { time: '20:30', name: 'Thu nhập cá nhân tháng 11 (so với tháng trước)', impact: 'cao', forecast: '0,3%', previous: '0,7%', note: 'Thu nhập tăng giúp người dân có thêm tiền chi tiêu, ra cùng lúc với số liệu PCE.' },
          { time: '20:30', name: 'Chi tiêu cá nhân tháng 11 (so với tháng trước)', impact: 'cao', forecast: '0,3%', previous: '0,3%', note: 'Chi tiêu chiếm phần lớn nền kinh tế Mỹ. Chi tiêu mạnh thường củng cố đồng USD.' },
          { time: '20:30', name: 'Đơn đặt hàng hàng hóa lâu bền (tháng 11)', impact: 'cao', forecast: '-0,5%', previous: '0,2%', note: 'Đơn hàng cho máy móc, thiết bị, ô tô… Số liệu này hay dao động mạnh từ tháng này sang tháng khác.' },
          { time: '20:30', name: 'Đơn xin trợ cấp thất nghiệp lần đầu (tuần)', impact: 'vua', forecast: '190 nghìn', previous: '181 nghìn', note: 'Tuần này ra sớm vào thứ Tư vì nghỉ lễ: thứ Năm 24/12 thị trường Mỹ đóng cửa sớm, thứ Sáu 25/12 nghỉ Giáng sinh, thanh khoản thường mỏng. Số đơn tăng mạnh thường cho thấy thị trường lao động yếu đi, vàng thường được hỗ trợ trong trường hợp này.' }
        ] }
      ]
    }
  ]
};
